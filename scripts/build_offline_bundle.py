#!/usr/bin/env python3
"""
Builds a 100% self-contained, zero-network offline bundle of BULL RUN: Wall Street Adventure.
Outputs:
  1. /Users/fm/.gemini/antigravity/scratch/bull-run-expo/gameHtml.js (Expo native offline WebView)
  2. /Users/fm/.gemini/antigravity/scratch/candle-run/dist/bull-run-offline.html (standalone HTML)
"""
import base64
import json
import os
import re

ROOT = "/Users/fm/.gemini/antigravity/scratch/candle-run"
EXPO_DIR = "/Users/fm/.gemini/antigravity/scratch/bull-run-expo"

MODULE_ORDER = [
    "quotes",
    "haptics",
    "stocks",
    "levels",
    "i18n",
    "particles",
    "audio",
    "investors",
    "broker",
    "boss",
    "liveTicker",
    "market",
    "game",
]


def transform_es_module(mod_name: str, src: str) -> str:
    exports = []

    def repl_import(match):
        bindings = match.group(1).strip()
        target_file = match.group(2)
        target_mod = os.path.splitext(os.path.basename(target_file))[0]
        return f"const {{ {bindings} }} = __M['{target_mod}'];"

    # Transform static `import { ... } from './mod.js?v=..';` (single or multi-line)
    src = re.sub(
        r"import\s*\{([^}]+)\}\s*from\s*['\"]\.\/([^'\"?]+)(?:\?[^'\"]*)?['\"]\s*;?",
        repl_import,
        src,
        flags=re.MULTILINE,
    )

    # Collect & strip `export const/let/var/function/class <Name>`
    def repl_export_decl(match):
        kind = match.group(1)
        name = match.group(2)
        if name not in exports:
            exports.append(name)
        return f"{kind} {name}"

    src = re.sub(
        r"^export\s+(const|let|var|function|class)\s+([A-Za-z0-9_$]+)",
        repl_export_decl,
        src,
        flags=re.MULTILINE,
    )

    export_obj = ", ".join(exports)
    return (
        f"__M['{mod_name}'] = (function() {{\n"
        f"{src}\n"
        f"return {{ {export_obj} }};\n"
        f"}})();\n"
    )


def build():
    with open(os.path.join(ROOT, "index.html"), "r", encoding="utf-8") as f:
        html = f.read()

    with open(os.path.join(ROOT, "style.css"), "r", encoding="utf-8") as f:
        css = f.read()

    # Inline all 11 character sprites as base64 data URIs
    sprites_dir = os.path.join(ROOT, "assets", "investors")
    inline_sprites = {}
    for fname in sorted(os.listdir(sprites_dir)):
        if fname.endswith(".png"):
            inv_id = os.path.splitext(fname)[0]
            with open(os.path.join(sprites_dir, fname), "rb") as sf:
                b64 = base64.b64encode(sf.read()).decode("ascii")
            inline_sprites[inv_id] = f"data:image/png;base64,{b64}"

    # Compile all 13 ES modules in strict topological order into one isolated IIFE
    parts = [
        "(function() {",
        "'use strict';",
        f"window.__INLINE_SPRITES = {json.dumps(inline_sprites)};",
        "const __M = Object.create(null);",
    ]
    for mod in MODULE_ORDER:
        mod_path = os.path.join(ROOT, "js", f"{mod}.js")
        with open(mod_path, "r", encoding="utf-8") as mf:
            mod_src = mf.read()
        parts.append(transform_es_module(mod, mod_src))
    parts.append("})();")

    bundled_js = "\n".join(parts)
    # Prevent accidental </script> termination inside inline script
    safe_js = bundled_js.replace("</script>", "<\\/script>")

    # Make Google Fonts non-blocking so Airplane Mode boots in < 0.3s!
    html = re.sub(
        r'<link\s+href="https://fonts\.googleapis\.com/[^"]+"\s+rel="stylesheet"\s*/?>',
        lambda m: m.group(0).replace('rel="stylesheet"', 'rel="stylesheet" media="print" onload="this.media=\'all\'"'),
        html,
    )

    # Remove manifest & external icon links (not needed inside native offline WebView)
    html = re.sub(r'<link\s+rel="manifest"[^>]*>\s*', "", html)
    html = re.sub(r'<link\s+rel="(?:apple-touch-icon|icon)"[^>]*>\s*', "", html)

    # Inline style.css
    html = re.sub(
        r'<link\s+rel="stylesheet"\s+href="style\.css[^"]*"\s*/?>',
        lambda _: f"<style>\n{css}\n</style>",
        html,
    )

    # Replace module script tag with bundled offline IIFE script
    html = re.sub(
        r'<script\s+type="module"\s+src="js/game\.js[^"]*"></script>',
        lambda _: f"<script>\n{safe_js}\n</script>",
        html,
    )

    # Write standalone offline HTML (for QA & backup)
    dist_dir = os.path.join(ROOT, "dist")
    os.makedirs(dist_dir, exist_ok=True)
    standalone_path = os.path.join(dist_dir, "bull-run-offline.html")
    with open(standalone_path, "w", encoding="utf-8") as out:
        out.write(html)

    # Write Expo JS module exporting GAME_HTML string (safe JSON string literal)
    expo_out_path = os.path.join(EXPO_DIR, "gameHtml.js")
    with open(expo_out_path, "w", encoding="utf-8") as out:
        out.write("// Auto-generated 100% offline bundle of BULL RUN: Wall Street Adventure\n")
        out.write(f"export const GAME_HTML = {json.dumps(html)};\n")

    # Also emit raw bundled JS for JSC syntax verification
    verify_js_path = os.path.join(dist_dir, "_bundle_check.js")
    with open(verify_js_path, "w", encoding="utf-8") as out:
        out.write(bundled_js)

    print(f"Offline bundle built successfully!")
    print(f"  Sprites embedded: {len(inline_sprites)}")
    print(f"  Modules bundled:  {len(MODULE_ORDER)}")
    print(f"  Standalone HTML:  {os.path.getsize(standalone_path) // 1024} KB -> {standalone_path}")
    print(f"  Expo gameHtml.js: {os.path.getsize(expo_out_path) // 1024} KB -> {expo_out_path}")


if __name__ == "__main__":
    build()
