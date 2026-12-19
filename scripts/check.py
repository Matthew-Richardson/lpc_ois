#!/usr/bin/env python3
"""Run reproducible application-model checks with Node 18+ (no npm install)."""
import os
from pathlib import Path
import shutil
import subprocess
import sys

root = Path(__file__).resolve().parents[1]
node = os.environ.get('LPC_NODE') or shutil.which('node')
if not node:
    bundled = Path.home() / '.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin/node'
    if bundled.is_file():
        node = str(bundled)
if not node:
    sys.exit('Node 18+ is required for tests. Install Node or set LPC_NODE to its executable. Preview only needs Python.')
result = subprocess.run([node, '--test', 'tests/model.test.cjs'], cwd=root)
if result.returncode:
    sys.exit(result.returncode)
sys.exit(subprocess.run(['git', 'diff', '--check'], cwd=root).returncode)
