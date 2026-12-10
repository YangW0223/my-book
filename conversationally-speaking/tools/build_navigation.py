#!/usr/bin/env python3
"""Compatibility entry point. Shared reader source lives at repository root."""
from pathlib import Path
import sys

BOOK = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(BOOK.parent / 'tools'))
from build_reader import build_book

if __name__ == '__main__':
    build_book(BOOK)
