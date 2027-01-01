#!/usr/bin/env bash
# Render every diagrams/*.d2 to light and dark SVGs in site/public/diagrams/.
# Needs d2 (https://d2lang.com). The committed SVGs were made with v0.7.1.
# Set D2=/path/to/d2 to use a binary that is not on PATH.
set -euo pipefail

root="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
src="$root/diagrams"
out="$root/site/public/diagrams"
d2="${D2:-d2}"

if ! command -v "$d2" >/dev/null 2>&1; then
  echo "render-diagrams: d2 not found. Install it from https://d2lang.com/tour/install" >&2
  exit 1
fi

mkdir -p "$out"

# render <diagram> <light|dark> <d2 theme id>
render() {
  local name
  name="$(basename "$1" .d2)"
  # The palette goes first so that the diagram itself stays valid on its own.
  cat "$src/theme/$2.d2" "$1" |
    "$d2" --layout=elk --theme="$3" --pad=24 - "$out/$name-$2.svg"
}

for file in "$src"/*.d2; do
  render "$file" light 1
  render "$file" dark 200
done
