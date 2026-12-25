#!/bin/bash
# Every check for this repo. You, Claude and GitHub all run this same file.
set -e
cd "$(dirname "$0")"
npm run build
node scripts/check-links.mjs
