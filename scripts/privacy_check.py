#!/usr/bin/env python3
"""Automated privacy, credential, and writing-style verification gate.

Fails fast if any tracked text file in the repository contains private LAN IPs,
local user paths, credentials, GPU UUIDs, em/en dashes, disallowed phrasing, or
optional extra site-specific terms passed via PRIVACY_DENYLIST (comma-separated).
"""

from __future__ import annotations

import os
import pathlib
import re
import sys

REPO_ROOT = pathlib.Path(__file__).resolve().parent.parent

TEXT_EXTS = {
    ".json",
    ".js",
    ".csv",
    ".md",
    ".html",
    ".css",
    ".py",
    ".sh",
    ".txt",
    ".yml",
    ".yaml",
}

SKIP_DIRS = {".git", "__pycache__", "node_modules"}

# Literal tool/repo names where the word is strictly required
ALLOWED_HONEST_CONTEXT = re.compile(r"vllm-honest-bench(?:-speed-and-quality-tests)?", re.IGNORECASE)

FORBIDDEN_PATTERNS: list[tuple[str, re.Pattern[str]]] = [
    ("private LAN IP (192.168.x.x)", re.compile(r"\b192\.168\.\d+\.\d+\b")),
    ("private LAN IP (172.16-31.x.x)", re.compile(r"\b172\.(?:1[6-9]|2\d|3[01])\.\d+\.\d+\b")),
    ("private LAN IP (10.0.x.x)", re.compile(r"\b10\.0\.\d+\.\d+\b")),
    ("Windows local user path", re.compile(r"[A-Za-z]:\\Users\\(?!<user>|example|placeholder)[A-Za-z0-9._-]+", re.IGNORECASE)),
    ("Linux local user path", re.compile(r"/home/(?!<user>|example|placeholder|ubuntu)[A-Za-z0-9._-]+", re.IGNORECASE)),
    ("OpenAI-style secret", re.compile(r"\bsk-[A-Za-z0-9]{16,}\b")),
    ("Hugging Face token", re.compile(r"\bhf_[A-Za-z0-9]{16,}\b")),
    ("GitHub OAuth token", re.compile(r"\bgho_[A-Za-z0-9]{16,}\b")),
    ("Bearer header", re.compile(r"Bearer\s+[A-Za-z0-9._-]{12,}")),
    ("GPU hardware UUID", re.compile(r"GPU-[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}", re.IGNORECASE)),
    ("em dash (U+2014)", re.compile("\u2014")),
    ("en dash (U+2013)", re.compile("\u2013")),
]

_extra = os.environ.get("PRIVACY_DENYLIST", "").strip()
if _extra:
    for term in [t.strip() for t in _extra.split(",") if t.strip()]:
        FORBIDDEN_PATTERNS.append((f"denylist term ({term})", re.compile(rf"\b{re.escape(term)}\b", re.IGNORECASE)))


def scan_file(path: pathlib.Path) -> list[str]:
    issues: list[str] = []
    if path.resolve() == pathlib.Path(__file__).resolve():
        return issues
    try:
        text = path.read_text(encoding="utf-8")
    except UnicodeDecodeError:
        return issues

    rel = path.relative_to(REPO_ROOT).as_posix()
    for lineno, line in enumerate(text.splitlines(), start=1):
        for label, pat in FORBIDDEN_PATTERNS:
            if pat.search(line):
                issues.append(f"{rel}:{lineno}: forbidden {label}")

        scrubbed = ALLOWED_HONEST_CONTEXT.sub("", line)
        if re.search(r"\bhonest(?:ly)?\b", scrubbed, re.IGNORECASE):
            issues.append(f"{rel}:{lineno}: disallowed wording outside literal tool name")

    return issues


def main() -> int:
    all_issues: list[str] = []
    files_scanned = 0
    for path in sorted(REPO_ROOT.rglob("*")):
        if any(part in SKIP_DIRS for part in path.parts):
            continue
        if not path.is_file() or path.suffix.lower() not in TEXT_EXTS:
            continue
        files_scanned += 1
        all_issues.extend(scan_file(path))

    if all_issues:
        print(f"PRIVACY/STYLE GATE FAILED ({len(all_issues)} issues across {files_scanned} files):", file=sys.stderr)
        for item in all_issues:
            print(f"  - {item}", file=sys.stderr)
        return 1

    print(f"PRIVACY/STYLE GATE PASSED ({files_scanned} files clean).")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
