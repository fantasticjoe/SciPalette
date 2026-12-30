#!/usr/bin/env python3
"""Refresh only the Python bundle after running npm run build."""

from pathlib import Path
import subprocess


if __name__ == "__main__":
    repo = Path(__file__).resolve().parents[3]
    subprocess.run(["node", "scripts/sync-catalog.mjs", "python"], cwd=repo, check=True)
