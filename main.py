"""Fridge light at 3 a.m. entry.

Running this program writes the fridge light's one line to
/output/entry.txt, which is the file the bounty judges read.
"""

from pathlib import Path

LINE = (
    "I saw you eat Maya's labeled pad thai at 3 a.m. "
    '("labels expire at night"); by breakfast you\'ll blame '
    "the cat \u2014 who somehow used chopsticks."
)

OUTPUT_PATH = Path("/output/entry.txt")


def write_entry(path: Path = OUTPUT_PATH) -> Path:
    """Write the line as UTF-8, creating the output folder if needed."""
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(LINE + "\n", encoding="utf-8")
    return path


def check_entry() -> None:
    """Guard the brief's hard limits before anything is written."""
    if not 1 <= len(LINE) <= 160:
        raise ValueError(f"line must be 1-160 characters, got {len(LINE)}")
    if "\n" in LINE or not LINE.strip():
        raise ValueError("line must be a single non-empty line")


if __name__ == "__main__":
    check_entry()
    written = write_entry()
    print(f"wrote {len(LINE)} characters to {written}")
    print(LINE)
