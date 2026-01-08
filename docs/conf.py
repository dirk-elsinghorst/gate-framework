import os
import shutil
import sys
from pathlib import Path
from datetime import datetime

# -- Dynamic Resource Management ---------------------------------------------
# We copy ../spec into ./spec at runtime so sphinx-multiversion can find it
# regardless of where it checks out the code.

ROOT_DIR = Path(__file__).parents[1]
DOCS_DIR = Path(__file__).parent
SPEC_SRC = ROOT_DIR / "spec"
SPEC_DEST = DOCS_DIR / "spec"

# Clean up previous artifacts to ensure fresh state
if SPEC_DEST.exists():
    shutil.rmtree(SPEC_DEST)

# Copy the authoritative specs into the rendering layer
# ignore_dangling_symlinks=True helps avoid issues on some CI environments
shutil.copytree(SPEC_SRC, SPEC_DEST, dirs_exist_ok=True)

# Also copy other root files for inclusion
for file in ["CHANGELOG.md", "LICENSE", "AUTHORS"]:
    src = ROOT_DIR / file
    if src.exists():
        shutil.copy(src, DOCS_DIR)

# -- Project information -----------------------------------------------------
project = 'GATE Framework'
copyright = f'{datetime.now().year}, Dirk Elsinghorst'
author = 'Dirk Elsinghorst'

# Read version from root VERSION file
version_file = ROOT_DIR / "VERSION"
if version_file.exists():
    with open(version_file, "r") as f:
        release = f.read().strip()
else:
    release = "draft"
version = release

# -- General configuration ---------------------------------------------------
extensions = [
    'myst_parser',           # Essential for .md support
    'sphinx_multiversion',   # Versioning support
    'sphinx.ext.autosectionlabel',
    'sphinxcontrib.mermaid',
]
autosectionlabel_prefix_document = True

source_suffix = {
    '.rst': 'restructuredtext',
    '.md': 'markdown',
}

# -- MyST Parser Settings ----------------------------------------------------
myst_enable_extensions = [
    "colon_fence",
    "deflist",
    "substitution",
]
# Treat ```mermaid code blocks as the .. mermaid:: directive
myst_fence_as_directive = ["mermaid"]
myst_heading_anchors = 3
myst_substitutions = {
    "version": version,
    "release": release,
}

# -- Mermaid Settings --------------------------------------------------------
# Enable d3.js based zooming for all diagrams
mermaid_d3_zoom = True

# -- Multiversion Settings ---------------------------------------------------
# Whitelist pattern for tags (refs/tags/v...)
smv_tag_whitelist = r'^v\d+\.\d+\.\d+$'
# Whitelist pattern for branches (only 'main')
smv_branch_whitelist = r'^main$'
# Remote name (usually 'origin')
smv_remote_whitelist = r'^origin$' 

# -- Options for HTML output -------------------------------------------------
html_theme = 'sphinx_rtd_theme'
html_static_path = ['_static']

# Add the version selector to the sidebar
html_sidebars = {
    '**': [
        'versioning.html',
    ],
}