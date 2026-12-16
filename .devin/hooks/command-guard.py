#!/usr/bin/env python3
"""PreToolUse tripwire for unguarded Node and Playwright commands.

Shell commands are read individually, including substitutions and shell bodies.
Quoted file content and comments are not commands. This is not a sandbox.
Run `python3 .devin/hooks/command-guard.py selftest` to check the parser.
"""
# ---- Imports ----

import json
import os
import re
import sys

BARE = {'node', 'npx', 'playwright', 'nodejs'}
SHELLS = {'bash', 'sh', 'zsh', 'dash', 'ksh'}
PREFIX = {'exec', 'time', 'nohup', 'env', 'sudo', 'caffeinate', 'cd', 'command',
          'do', 'then', 'else', 'elif', 'if', 'while', 'until', '!', '{'}
GUARDED = {'guard.js'}
ASSIGNMENT = re.compile(r'^[A-Za-z_][A-Za-z0-9_]*\+?=')
SHELL_COMMAND_FLAG = re.compile(r'^-[A-Za-z]*c[A-Za-z]*$')
DIRECTORY_CHANGE = re.compile(r'\b(?:cd|pushd|popd|chdir)\b')
MAX_DEPTH = 6
LIBRARY_ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.realpath(__file__))))
GUARDED_ROOTS = (LIBRARY_ROOT, os.path.realpath(os.path.join(os.path.dirname(LIBRARY_ROOT), 'codebase-demo-client-rnw')))


# ---- Public API ----


def find_bare_run(command):
    """Returns the first bare node / npx / playwright run in a shell command, or None."""

    # Read the command as the shell would; fall back to the plain reading if the reader fails
    try:
        hits = Reader(command, 0).run()
    except Exception:
        hits = read_plainly(command)

    # Report the first run found
    return hits[0] if hits else None


class Reader:
    """Walks shell text once and judges each simple command it would run."""

    def __init__(self, text, depth):
        # The text, the read position, the runs found and the heredocs that wait for their body
        self.text = text
        self.at = 0
        self.depth = depth
        self.hits = []
        self.pending = []

    def run(self):
        """Reads the whole text and returns every bare run found."""

        # Stop a runaway nesting
        if self.depth > MAX_DEPTH:
            return []

        # Read the top-level command list
        self.read_commands(None)
        return self.hits

    def read_commands(self, terminator):
        """Reads commands until the terminator (`)` or a backtick) or the end of the text."""

        text = self.text
        words = []
        word = None

        # Walk the text one character at a time
        while self.at < len(text):
            char = text[self.at]
            following = text[self.at + 1] if self.at + 1 < len(text) else ''

            # The end of this nested command list
            if terminator is not None and char == terminator:
                self.at += 1
                break

            # An escaped character is literal; an escaped newline joins two lines
            if char == '\\':
                if following != '\n':
                    word = (word or '') + following
                self.at += 2
                continue

            # A single-quoted string is literal text
            if char == "'":
                end = text.find("'", self.at + 1)
                end = len(text) if end == -1 else end
                word = (word or '') + text[self.at + 1:end]
                self.at = end + 1
                continue

            # A double-quoted string is text, except the substitutions inside it
            if char == '"':
                self.at += 1
                word = (word or '') + self.read_double_quoted()
                continue

            # An ANSI-C string is literal text
            if char == '$' and following == "'":
                self.at += 2
                word = (word or '') + self.read_ansi_quoted()
                continue

            # Arithmetic holds no command
            if char == '$' and text.startswith('$((', self.at):
                end = text.find('))', self.at)
                self.at = len(text) if end == -1 else end + 2
                word = (word or '') + '0'
                continue

            # A command substitution runs its own command list
            if char == '$' and following == '(':
                self.at += 2
                self.read_commands(')')
                word = (word or '') + '_'
                continue

            # A backtick substitution runs its own command list
            if char == '`':
                self.at += 1
                self.read_commands('`')
                word = (word or '') + '_'
                continue

            # A heredoc: remember it, its body starts after this line
            if char == '<' and following == '<':
                if text.startswith('<<<', self.at):
                    self.at += 3
                    continue
                words_now = words + ([word] if word is not None else [])
                self.read_heredoc_start(head_of(words_now))
                continue

            # A redirection that joins two streams is not a separator
            if char == '&' and (following == '>' or (self.at > 0 and text[self.at - 1] in '<>')):
                word = (word or '') + char
                self.at += 1
                continue

            # A comment runs to the end of its line
            if char == '#' and word is None:
                end = text.find('\n', self.at)
                self.at = len(text) if end == -1 else end
                continue

            # A separator ends the command; a group or a subshell starts a new one
            if char in ';|&\n()':
                if word is not None:
                    words.append(word)
                self.judge(words)
                words, word = [], None
                self.at += 1
                if char == '\n':
                    self.read_heredoc_bodies()
                if char == '(':
                    self.read_commands(')')
                continue

            # Blank space ends the word
            if char in ' \t':
                if word is not None:
                    words.append(word)
                word = None
                self.at += 1
                continue

            # Any other character belongs to the word
            word = (word or '') + char
            self.at += 1

        # Judge the last command of the list
        if word is not None:
            words.append(word)
        self.judge(words)

    def read_double_quoted(self):
        """Reads to the closing double quote; runs the substitutions inside. Returns the text."""

        text = self.text
        out = []

        # Walk to the closing quote
        while self.at < len(text):
            char = text[self.at]
            following = text[self.at + 1] if self.at + 1 < len(text) else ''

            # The closing quote
            if char == '"':
                self.at += 1
                break

            # An escaped character is literal
            if char == '\\':
                out.append(following)
                self.at += 2
                continue

            # Arithmetic holds no command
            if char == '$' and text.startswith('$((', self.at):
                end = text.find('))', self.at)
                self.at = len(text) if end == -1 else end + 2
                continue

            # A substitution inside the string still runs
            if char == '$' and following == '(':
                self.at += 2
                self.read_commands(')')
                continue
            if char == '`':
                self.at += 1
                self.read_commands('`')
                continue

            # Any other character is text
            out.append(char)
            self.at += 1

        # Return the literal text for a caller that hands it to a shell
        return ''.join(out)

    def read_ansi_quoted(self):
        """Reads an ANSI-C string to its closing quote and returns the text."""

        text = self.text
        out = []

        # Walk to the closing quote, keeping escaped characters
        while self.at < len(text):
            char = text[self.at]
            if char == "'":
                self.at += 1
                break
            if char == '\\' and self.at + 1 < len(text):
                out.append(text[self.at + 1])
                self.at += 2
                continue
            out.append(char)
            self.at += 1
        return ''.join(out)

    def read_heredoc_start(self, owner):
        """Reads `<<[-] DELIMITER` and queues the heredoc for the next line break."""

        text = self.text
        self.at += 2

        # A dash strips the leading tabs of the body and of the delimiter line
        strip_tabs = self.at < len(text) and text[self.at] == '-'
        if strip_tabs:
            self.at += 1
        while self.at < len(text) and text[self.at] in ' \t':
            self.at += 1

        # Read the delimiter; a quote or a backslash makes the body literal
        literal = False
        delimiter = []
        while self.at < len(text) and text[self.at] not in ' \t\n;|&<>()':
            char = text[self.at]
            if char in '\'"':
                literal = True
                end = text.find(char, self.at + 1)
                end = len(text) if end == -1 else end
                delimiter.append(text[self.at + 1:end])
                self.at = end + 1
                continue
            if char == '\\':
                literal = True
                self.at += 1
                continue
            delimiter.append(char)
            self.at += 1

        # Queue it; the body is read at the next line break
        self.pending.append((''.join(delimiter), strip_tabs, literal, owner))

    def read_heredoc_bodies(self):
        """Consumes the body of every queued heredoc, in order."""

        text = self.text

        # Read each body up to its delimiter line
        for delimiter, strip_tabs, literal, owner in self.pending:
            lines = []
            while self.at < len(text):
                end = text.find('\n', self.at)
                end = len(text) if end == -1 else end
                line = text[self.at:end]
                self.at = min(end + 1, len(text))
                if (line.lstrip('\t') if strip_tabs else line) == delimiter:
                    break
                lines.append(line)
            body = '\n'.join(lines)

            # A body that feeds a shell is a command list
            if owner in SHELLS:
                self.hits.extend(Reader(body, self.depth + 1).run())
                continue

            # An unquoted delimiter leaves the substitutions of the body live
            if not literal:
                self.hits.extend(Reader('"' + body.replace('"', ' ') + '"', self.depth + 1).run())

            # Any other body is text: nothing to judge

        # Every queued heredoc is consumed
        self.pending = []

    def judge(self, words):
        """Judges one simple command: a bare run is recorded; shell text is read in turn."""

        # Drop assignments and the words that only introduce a command
        tokens = strip_introducers(words)
        if not tokens:
            return
        head = os.path.basename(tokens[0])

        # A bare run, unless it is the guard itself or a version check
        if head in BARE:
            if not is_allowed(head, tokens[1:]):
                self.hits.append(' '.join(tokens[:4])[:160])
            return

        # `npm exec` and `npm x` are npx
        if head == 'npm' and len(tokens) > 1 and tokens[1] in ('exec', 'x'):
            self.hits.append(' '.join(tokens[:4])[:160])
            return

        # Text handed to a shell is read as commands
        if head in SHELLS:
            for index, token in enumerate(tokens[1:], 1):
                if SHELL_COMMAND_FLAG.match(token) and index + 1 < len(tokens):
                    self.hits.extend(Reader(tokens[index + 1], self.depth + 1).run())
                    break
            return
        if head == 'eval':
            self.hits.extend(Reader(' '.join(tokens[1:]), self.depth + 1).run())


def run_selftest():
    """Proves that each known case is judged as written; prints every wrong one."""

    wrong = 0

    # Judge every case
    for expected, command in SELFTEST_CASES:
        found = find_bare_run(command)
        if (found is not None) != expected:
            wrong += 1
            print('WRONG (expected ' + ('BLOCK' if expected else 'PASS') + ', read: ' + repr(found) + '): ' + repr(command[:140]))

    # Prove the plain reading still blocks the plain cases, since it is the fallback
    for command in ('node x.js', 'cd a && npx tsc', 'echo ok; node b.js'):
        if not read_plainly(command):
            wrong += 1
            print('WRONG (fallback passed): ' + repr(command))

    # Check scope without executing any of the planted commands
    library, demo = GUARDED_ROOTS
    workspace = os.path.dirname(library)
    sibling = os.path.join(workspace, 'codebase-js-helper-modules')
    framework = os.path.join(workspace, 'codebase-superloom')
    command = 'node x.js'
    scopes = [
        (library, {}, command, (library,)),
        (os.path.join(library, '_test'), {}, command, (library,)),
        (demo, {}, command, (demo,)),
        (os.path.join(demo, 'hosts', 'web'), {}, command, (demo,)),
        (sibling, {}, command, ()),
        (framework, {}, command, ()),
        (workspace, {}, command, ()),
        (library + '-other', {}, command, ()),
        (library, {'workdir': sibling}, command, ()),
        (sibling, {'workdir': demo}, command, (demo,)),
        (sibling, {'workdir': 'relative'}, command, GUARDED_ROOTS),
        (None, {}, command, GUARDED_ROOTS),
        (workspace, {}, 'cd codebase-rnw-components && node x.js', GUARDED_ROOTS),
        (sibling, {}, 'pushd ../codebase-demo-client-rnw && npx playwright test', GUARDED_ROOTS),
    ]
    for cwd, inputs, command, expected in scopes:
        if guard_scope({'cwd': cwd}, inputs, command) != expected:
            wrong += 1
            print('WRONG (scope): ' + repr((cwd, inputs, command)))

    # Report the result
    count = len(SELFTEST_CASES) + len(scopes)
    print('selftest: ' + ('PASS' if wrong == 0 else 'FAIL') + ' (' + str(count) + ' cases, ' + str(wrong) + ' wrong)')
    return 0 if wrong == 0 else 1


# ---- Private helpers ----


def strip_introducers(words):
    # Drop leading assignments and the words that only introduce a command (`cd <dir>` takes its folder with it)
    tokens = list(words)
    while tokens and (ASSIGNMENT.match(tokens[0]) or tokens[0] in PREFIX):
        tokens = tokens[2:] if tokens[0] == 'cd' else tokens[1:]
    return tokens


def head_of(words):
    # The program a command starts, by its file name
    tokens = strip_introducers(words)
    return os.path.basename(tokens[0]) if tokens else ''


def is_allowed(head, arguments):
    # The guard is the only script launched directly
    if head in ('node', 'nodejs') and arguments and os.path.basename(arguments[0]) in GUARDED:
        return True

    # A version check starts nothing
    return arguments in (['--version'], ['-v'])


def read_plainly(command):
    # The fallback reading: split on separators, judge the first word of each part
    hits = []
    for segment in re.split(r'(?:\|\||&&|;|\||\n|\(|`)', command):
        tokens = strip_introducers(segment.strip().split())
        if not tokens:
            continue
        head = os.path.basename(tokens[0])
        if head in BARE and not is_allowed(head, tokens[1:]):
            hits.append(' '.join(tokens[:4])[:160])
        if head == 'npm' and len(tokens) > 1 and tokens[1] in ('exec', 'x'):
            hits.append(' '.join(tokens[:4])[:160])
    return hits


def guard_scope(data, inputs, command):
    # Retain enforcement if the command can change its effective directory
    cwd = inputs.get('workdir', inputs.get('cwd', data.get('cwd')))
    if not isinstance(cwd, str) or not os.path.isabs(cwd) or DIRECTORY_CHANGE.search(command):
        return GUARDED_ROOTS

    # Compare path components after resolving symlinks
    try:
        directory = os.path.realpath(cwd)
        return tuple(root for root in GUARDED_ROOTS if os.path.commonpath((root, directory)) == root)
    except (OSError, ValueError):
        return GUARDED_ROOTS


def main():
    if sys.argv[1:] == ['selftest']:
        return run_selftest()

    try:
        data = json.load(sys.stdin)
    except ValueError:
        return 0
    if not isinstance(data, dict) or data.get('tool_name') != 'exec':
        return 0
    if data.get('hook_event_name', 'PreToolUse') != 'PreToolUse':
        return 0
    inputs = data.get('tool_input')
    if not isinstance(inputs, dict) or not isinstance(inputs.get('command'), str):
        return 0

    # Run the existing parser only for a guarded or ambiguous working directory
    command = inputs['command']
    scope = guard_scope(data, inputs, command)
    if not scope:
        return 0

    # Point the caller at the wrapper in the project that runs the command
    hit = find_bare_run(command)
    if hit:
        wrappers = ' or '.join('`' + os.path.join(root, 'scripts', 'guard.js') + '`' for root in scope)
        print(json.dumps({
            'decision': 'block',
            'reason': (
                'SUPERLOOM HOOK - project command guard: unguarded run `' + hit + '`. '
                'Use the project wrapper ' + wrappers + ' with `node <guard-path> -- <command>`, '
                'or use a documented npm script that runs the wrapper.'
            ),
        }))
    return 0


# ---- Self-test cases: (True = must block, the command) ----

GUARD_PATH = '/workspace/codebase-rnw-components/scripts/guard.js'

SELFTEST_CASES = [
    # Guarded runs and plain tools pass
    (False, 'cd codebase-rnw-components/_test && npm test'),
    (False, 'npm run check -- DatePicker'),
    (False, 'node scripts/guard.js --seconds 600 -- node fire.js --only date-picker-day-grid'),
    (False, 'node ../scripts/guard.js --seconds 3600 -- npx playwright test --grep "structural|(fidelity|perceptual) (A|B)[ :/]|measure: primary reference (A|B)[ :/]" --workers=1'),
    (False, 'node ' + GUARD_PATH + ' --seconds 300 -- node scripts/walk-assert.js --platform ios --dir test-results/ios-walk'),
    (False, 'G="node ' + GUARD_PATH + '"; $G --seconds 900 -- npx playwright install chromium'),
    (False, 'EXPO_PUBLIC_WALK_SERVER=http://localhost:8787 node ' + GUARD_PATH + ' --seconds 5400 -- npx expo run:ios --configuration Release'),
    (False, 'node --version'),
    (False, 'npx --version && node -v'),
    (False, 'command -v node; which npx; ls node_modules/.bin/playwright'),
    (False, "bash -c 'set -o pipefail; npm run verify 2>&1 | tee /tmp/verify-full.log'"),
    (False, 'for n in Row Grid; do npm run check -- $n; done'),
    (False, 'pkill -f walk-server.js; gh run watch 123 --exit-status'),
    (False, 'grep -n "node " notes.md | grep -v npx | head -5'),
    (False, 'rg -n "npx playwright" docs; find . -name "node*"'),
    (False, 'python3 -c "print(\'node x.js\')"'),
    (False, 'echo "npx is blocked" # node comment'),
    (False, 'sed -n "1,5p" file.md  # node fire.js is a recipe'),
    (False, 'npm run verify 2>&1 | tee /tmp/verify-full.log'),
    # File text is text: the two false blocks of 2026-11-16 and their relatives
    (False, "cd component; python3 - <<'EOF'\ns = \"\"\"\n  React.useEffect(function () {\n    if (node === null) {\n      return undefined;\n    }\n\"\"\"\nEOF"),
    (False, "cat > /tmp/split.py <<'EOF'\nimport re\nif re.search(r\"\\bnpm (run|test)\\b|guard\\.js|playwright|gh run watch|expo \", c):\n    pass\nEOF\npython3 /tmp/split.py"),
    (False, "cat >> notes.md <<'EOF'\nnode fire.js is run by the sidekick\n- `npx playwright test` is a recipe\n| node | npx |\nEOF"),
    (False, 'cat > notes.md <<EOF\nnode and npx run through the guard\nEOF'),
    (False, 'git commit -m "fix(guard): node runs through the guard (npx too); playwright | node"'),
    (False, "git commit -m \"$(cat <<'EOF'\nfeat: x\n\nnode and npx don't run bare; (node) | npx\nEOF\n)\""),
    (False, "printf '%s\\n' 'node x.js' > /tmp/list.txt"),
    # Bare runs block: the three real blocks of 2026-11-16
    (True, 'cd /Users/sj/Projects/x\nnode --input-type=module -e "\nimport(\'/a/light.js\').then(m=>{ console.log(1) });"'),
    (True, 'cd /Users/sj/Projects/x\nnpx eslint component/a.js component/b.js 2>&1 | head -40'),
    (True, 'cd T && for p in a b; do s=$(cd "$p" && npm pack --dry-run --json 2>/dev/null | grep \'"shasum"\'); v=$(node -e "console.log(require(\'./$p/package.json\').version)" 2>/dev/null || grep v "$p/package.json"); echo "$p $v $s"; done'),
    # The two runs the old word list let through
    (True, 'cd H\nsed -n \'10120,10130p\' data/light.js\ngrep -n "x" data/light.js | grep -vE "^a" | head -15\nnode -e "const m=require(\'data:text/javascript,export default 1\')" 2>/dev/null'),
    (True, 'grep -v skipped list.txt; ./node_modules/.bin/playwright test'),
    (True, 'node scripts/guard.js -- true; node x.js'),
    (True, 'node x.js # guard.js'),
    (True, 'node tools/notguard.js'),
    # Every way a shell starts a program
    (True, 'node -e "console.log(1)"'),
    (True, "bash -c 'node x.js'"),
    (True, 'sh -c "npx tsc"'),
    (True, 'bash -lc "cd a && node b.js"'),
    (True, 'eval "node x.js"'),
    (True, 'for f in a b; do node $f; done'),
    (True, 'if true; then npx x; fi'),
    (True, '(cd T && npx playwright test)'),
    (True, 'v=`node -p 1`'),
    (True, 'echo "$(npx which x)"'),
    (True, 'npm exec playwright test'),
    (True, 'npm x eslint .'),
    (True, 'time node x.js'),
    (True, 'nohup node x.js &'),
    (True, 'FOO=1 node x.js'),
    (True, 'env FOO=1 node x.js'),
    (True, 'true & node x.js'),
    (True, 'true || node x.js'),
    (True, "bash <<'EOF'\nnode x.js\nEOF"),
    (True, 'cat <<EOF > out.txt\n$(node -p 1)\nEOF'),
    (True, "python3 - <<'EOF'\nprint(1)\nEOF\nnode after.js"),
    (True, '/usr/local/bin/node x.js'),
    (True, 'playwright test'),
]


if __name__ == '__main__':
    sys.exit(main())
