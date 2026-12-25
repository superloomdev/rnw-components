#!/usr/bin/env python3
"""The fire manifest after new comment lines.

`_test/fixtures/assertion-integrity.json` has one row for each planted edit: `file`, `find`,
`replace`. `fire.js` needs `find` as a literal part of the file. A step comment or a blank line
between two lines of a `find` breaks the row.

Usage (Cwd anywhere):
  python3 fire-find.py selftest
  python3 fire-find.py check <repository>
  python3 fire-find.py fix <repository>

`check` prints `BROKEN <id> <file>` for each row whose `find` is not in its file, then
`FIRE-FIND: PASS <n> rows` or `FIRE-FIND: FAIL <k> of <n>`. Exit 0 or 1.
`fix` corrects each broken row: the new `find` is the same code of the file with the comment
lines and the blank lines that are now between its lines, and `replace` gets the same lines at
the same places. It changes a row only when the code of the old `find`, with comment lines and
blank lines left out, is in the file exactly one time. It writes only the two strings of a
changed row. It prints `FIXED <id> <file> +<lines>` or `MANUAL <id> <file>: <reason>`, then
`FIRE-FIX: PASS <k> rows changed` or `FIRE-FIX: FAIL <m> rows need the lead`. Exit 0 or 1.
It never stages and never commits.
"""

# ---- Imports ----

import difflib
import json
import os
import re
import shutil
import sys
import tempfile

MANIFEST = os.path.join("_test", "fixtures", "assertion-integrity.json")
NOISE = re.compile(r"^\s*(//.*)?$")


# ---- Public API ----


def is_noise(line):
    """True for a blank line and for a line that is only a `//` comment."""

    # A line of code never matches
    return NOISE.match(line) is not None


def find_new(text, find):
    """Returns (new find, groups) or raises ValueError. groups maps the index of a code line of
    the old find to the noise lines that the file now has after that line."""

    # Split the old find. Its first line can be the end of a line, its last line the start of one
    old = find.split("\n")
    code = [i for i, line in enumerate(old) if i in (0, len(old) - 1) or not is_noise(line)]
    if len(code) < 2:
        raise ValueError("the find has one line of code: a new line cannot break it")

    # Index the code lines of the file
    lines = text.split("\n")
    kept = [i for i, line in enumerate(lines) if not is_noise(line)]

    # Find each place where the code lines of the find are in a row
    wanted = [old[i] for i in code]
    matches = []
    for start in range(len(kept) - len(wanted) + 1):
        window = [lines[kept[start + k]] for k in range(len(wanted))]
        if not window[0].endswith(wanted[0]) or not window[-1].startswith(wanted[-1]):
            continue
        if window[1:-1] == wanted[1:-1]:
            matches.append(start)
    if len(matches) != 1:
        raise ValueError(f"the code of the find is in the file {len(matches)} times")

    # Build the new find from the lines of the file, with each line between the code lines
    start = matches[0]
    first, last = kept[start], kept[start + len(wanted) - 1]
    body = lines[first:last + 1]
    body[0] = wanted[0]
    body[-1] = wanted[-1]
    new = "\n".join(body)
    if new not in text:
        raise ValueError("the new find is not a part of the file")

    # Record the noise lines of the file after each code line of the old find
    groups = {}
    for k in range(len(wanted) - 1):
        between = lines[kept[start + k] + 1:kept[start + k + 1]]
        groups[code[k]] = between
    return new, groups


def replace_new(find, replace, groups):
    """Returns the new replace: the old replace with the noise lines of the file after the same lines."""

    # Map each line of the old find to its line of the old replace, where the two are equal
    old = find.split("\n")
    rep = replace.split("\n")
    same = {}
    for tag, a0, a1, b0, _ in difflib.SequenceMatcher(None, old, rep, autojunk=False).get_opcodes():
        if tag == "equal":
            for offset in range(a1 - a0):
                same[a0 + offset] = b0 + offset

    # The noise lines that the old find already had between two code lines are not added twice
    inserts = {}
    for index, between in groups.items():
        nxt = index + 1
        had = []
        while nxt < len(old) - 1 and is_noise(old[nxt]):
            had.append(old[nxt])
            nxt += 1
        if between == had:
            continue

        # A comment is for the statement below it. Put the lines before the same next line of the
        # replace. When the replace has no such line, put them after the same line above, or at its start
        mapped = all((index + 1 + h) in same for h in range(len(had)))
        if nxt in same and mapped:
            at, drop = same[nxt], len(had)
        elif nxt in same:
            at, drop = same[nxt], 0
        elif index in same:
            at, drop = same[index] + 1, 0
        else:
            at, drop = (1 if len(rep) > 1 else 0), 0
        inserts[at] = (between, drop)

    # Build the new replace from its end, so that each index stays right
    for at in sorted(inserts, reverse=True):
        between, drop = inserts[at]
        rep[at - drop:at] = between
    return "\n".join(rep)


def load_rows(repo):
    """Returns (path, raw text, rows) of the manifest."""

    # Read the manifest one time
    path = os.path.join(repo, MANIFEST)
    raw = open(path, encoding="utf-8").read()
    return path, raw, json.loads(raw)["rows"]


def check(repo):
    """Prints each broken row. Returns (broken rows, count of rows)."""

    # Read each file one time
    _, _, rows = load_rows(repo)
    texts, broken = {}, []
    for row in rows:
        if row["file"] not in texts:
            texts[row["file"]] = open(os.path.join(repo, row["file"]), encoding="utf-8").read()
        if row["find"] not in texts[row["file"]]:
            broken.append(row)
            print("BROKEN", row["id"], row["file"])
    return broken, len(rows)


def fix(repo):
    """Corrects each broken row in the manifest. Returns (count changed, count manual)."""

    # Find the broken rows
    path, raw, _ = load_rows(repo)
    broken, _ = check(repo)
    changed, manual = 0, 0
    for row in broken:
        text = open(os.path.join(repo, row["file"]), encoding="utf-8").read()

        # Compute the two new strings
        try:
            new_find, groups = find_new(text, row["find"])
            new_replace = replace_new(row["find"], row["replace"], groups)
            if new_replace == new_find:
                raise ValueError("the new replace is equal to the new find")
        except ValueError as error:
            manual += 1
            print("MANUAL", row["id"], row["file"] + ":", error)
            continue

        # Change the two strings in the raw text of the manifest, so that no other byte moves
        old_f, old_r = json.dumps(row["find"], ensure_ascii=False), json.dumps(row["replace"], ensure_ascii=False)
        pair = re.compile(re.escape('"id": ' + json.dumps(row["id"])) + r"[^{}]*?" + re.escape('"find": ' + old_f)
                          + r"[^{}]*?" + re.escape('"replace": ' + old_r), re.S)
        found = pair.findall(raw)
        if len(found) != 1:
            manual += 1
            print("MANUAL", row["id"], row["file"] + ": the row is not in the manifest in the form that json.dumps writes")
            continue
        block = found[0].replace('"find": ' + old_f, '"find": ' + json.dumps(new_find, ensure_ascii=False))
        block = block.replace('"replace": ' + old_r, '"replace": ' + json.dumps(new_replace, ensure_ascii=False))
        raw = raw.replace(found[0], block)
        changed += 1
        print("FIXED", row["id"], row["file"], "+" + str(new_find.count("\n") - row["find"].count("\n")))

    # Write the manifest when a row changed, and read it back
    if changed:
        json.loads(raw)
        open(path, "w", encoding="utf-8").write(raw)
    return changed, manual


def run_selftest():
    """Proves check and fix on a small repository."""

    # Build a repository with one file and four rows
    root = tempfile.mkdtemp(prefix="fire-find-selftest-")
    os.makedirs(os.path.join(root, "_test", "fixtures"))
    source = "function a (x) {\n  const before = x.value;\n  if (!x.ok) {\n    x.value = 1;\n  }\n  return before;\n}\nconst twin = 1;\nif (twin) {\n  go();\n}\nconst twin = 1;\nif (twin) {\n  go();\n}\n"
    rows = [
        {"id": "r1", "file": "a.js", "find": "const before = x.value;\n  if (!x.ok) {\n    x.value = 1;", "replace": "const before = x.value;\n  if (x.ok) {\n    x.value = 1;"},
        {"id": "r2", "file": "a.js", "find": "return before;", "replace": "return null;"},
        {"id": "r3", "file": "a.js", "find": "x.value = 1;\n  }\n  return before;", "replace": "x.value = 1;\n  }"},
        {"id": "r4", "file": "a.js", "find": "const twin = 1;\nif (twin) {", "replace": "const twin = 2;\nif (twin) {"},
        {"id": "r5", "file": "a.js", "find": "  const before = x.value;\n  if (!x.ok) {", "replace": "  const before = x.value;\n  x.reset();\n  if (!x.ok) {"},
    ]
    manifest = os.path.join(root, MANIFEST)
    open(manifest, "w", encoding="utf-8").write(json.dumps({"info": ["x"], "rows": rows}, indent=2, ensure_ascii=False) + "\n")
    open(os.path.join(root, "a.js"), "w", encoding="utf-8").write(source)
    cases = []

    # Case 1: each find is in the file
    broken, count = check(root)
    cases.append(broken == [] and count == 5)

    # Add step comments and blank lines, as the retrofit does
    commented = source.replace("  if (!x.ok) {", "\n  // Set the value when the input is not ok\n  if (!x.ok) {")
    commented = commented.replace("  return before;", "\n  // Return the value of before\n  return before;")
    commented = commented.replace("if (twin) {", "\n// Go\nif (twin) {")
    open(os.path.join(root, "a.js"), "w", encoding="utf-8").write(commented)

    # Case 2: three rows are broken, the row of one line is not
    broken, _ = check(root)
    cases.append(sorted(row["id"] for row in broken) == ["r1", "r3", "r4", "r5"])

    # Case 3: fix corrects two rows and leaves the row with two places to the lead
    changed, manual = fix(root)
    cases.append((changed, manual) == (3, 1))
    after = {row["id"]: row for row in json.loads(open(manifest, encoding="utf-8").read())["rows"]}

    # Case 4: each new find is in the file, and each new replace has the same new lines
    cases.append(after["r1"]["find"] in commented and after["r3"]["find"] in commented)
    cases.append(after["r1"]["replace"] == "const before = x.value;\n\n  // Set the value when the input is not ok\n  if (x.ok) {\n    x.value = 1;")
    cases.append(after["r3"]["replace"] == "x.value = 1;\n  }\n\n  // Return the value of before")

    # The new lines stay above the statement that they are for, below a line that the replace adds
    cases.append(after["r5"]["replace"] == "  const before = x.value;\n  x.reset();\n\n  // Set the value when the input is not ok\n  if (!x.ok) {")

    # Case 5: the planted edit still changes only the code
    planted = commented.replace(after["r1"]["find"], after["r1"]["replace"])
    cases.append(planted == commented.replace("if (!x.ok)", "if (x.ok)"))

    # Case 6: the rows that fix did not change are equal to the rows of before
    cases.append(after["r2"] == rows[1] and after["r4"] == rows[3])

    # Case 7: a second fix changes nothing more
    changed, manual = fix(root)
    cases.append((changed, manual) == (0, 1))
    shutil.rmtree(root)
    print("SELFTEST: PASS %d cases" % len(cases) if all(cases) else "SELFTEST: FAIL " + str(cases))
    return 0 if all(cases) else 1


def main(argv):
    """Runs one command."""

    # The self-test needs no repository
    if argv[:1] == ["selftest"]:
        return run_selftest()
    if len(argv) != 2 or argv[0] not in ("check", "fix"):
        print(__doc__)
        return 2

    # Run the check or the fix
    if argv[0] == "check":
        broken, count = check(argv[1])
        print("FIRE-FIND: PASS %d rows" % count if not broken else "FIRE-FIND: FAIL %d of %d" % (len(broken), count))
        return 1 if broken else 0
    changed, manual = fix(argv[1])
    print("FIRE-FIX: PASS %d rows changed" % changed if not manual else "FIRE-FIX: FAIL %d rows need the lead" % manual)
    return 1 if manual else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
