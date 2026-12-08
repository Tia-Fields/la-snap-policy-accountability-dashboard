"""Apply one fixed Louisiana update time to marked, reviewed release files."""
import argparse
from datetime import datetime
from pathlib import Path
from zoneinfo import ZoneInfo


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("files", nargs="+", type=Path, help="Reviewed UTF-8 files containing release markers")
    args = parser.parse_args()
    now = datetime.now(ZoneInfo("America/Chicago")).replace(microsecond=0)
    hour = now.hour % 12 or 12
    period = "a.m." if now.hour < 12 else "p.m."
    label = f"{now:%B} {now.day}, {now.year} at {hour}:{now:%M} {period} {now:%Z}"
    markers = {
        "@@UPDATED_ISO@@": now.isoformat(),
        "@@UPDATED_LABEL@@": label,
        "@@UPDATED_DATE@@": now.date().isoformat(),
    }
    edits = {}
    for path in args.files:
        before = path.read_bytes()
        text = before.decode("utf-8")
        for marker, value in markers.items():
            text = text.replace(marker, value)
        if text.encode("utf-8") != before:
            edits[path] = text
    if not edits:
        parser.error("No release markers found in the specified files.")
    for path, text in edits.items():
        path.write_bytes(text.encode("utf-8"))
    print(f"{now.isoformat()} | {label} | {len(edits)} files")


if __name__ == "__main__":
    main()
