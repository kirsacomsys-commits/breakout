import re
import os

def extract_css_js(html_path, css_out, js_out):
    with open(html_path, 'r', encoding='utf-8') as f:
        content = f.read()

    # Extract style
    style_match = re.search(r'<style>(.*?)</style>', content, re.DOTALL)
    if style_match:
        with open(css_out, 'w', encoding='utf-8') as f:
            f.write(style_match.group(1).strip())
        content = content.replace(style_match.group(0), f'<link rel="stylesheet" href="{os.path.basename(css_out)}">')

    # Extract script
    # We only want to extract script tags that DON'T have a src attribute
    scripts = re.findall(r'<script(?![^>]*src)(.*?)>(.*?)</script>', content, re.DOTALL)
    for attr, script_content in scripts:
        if script_content.strip():
            with open(js_out, 'w', encoding='utf-8') as f:
                f.write(script_content.strip())
            # Replace the first matching script tag without src
            full_tag = f'<script{attr}>{script_content}</script>'
            content = content.replace(full_tag, f'<script src="{os.path.basename(js_out)}"></script>')
            break # Assume only one main script block for now

    with open(html_path, 'w', encoding='utf-8') as f:
        f.write(content)

# Process AIPECT HUD.html
extract_css_js('c:/Users/sulta/Downloads/breakout/AIPECT HUD.html',
               'c:/Users/sulta/Downloads/breakout/AIPECT HUD.css',
               'c:/Users/sulta/Downloads/breakout/AIPECT HUD.js')

# Process verification.html
extract_css_js('c:/Users/sulta/Downloads/breakout/verification.html',
               'c:/Users/sulta/Downloads/breakout/verification.css',
               'c:/Users/sulta/Downloads/breakout/verification.js')

# Process index.html
extract_css_js('c:/Users/sulta/Downloads/breakout/index.html',
               'c:/Users/sulta/Downloads/breakout/index.css',
               'c:/Users/sulta/Downloads/breakout/index.js')

# Process login.html
extract_css_js('c:/Users/sulta/Downloads/breakout/login.html',
               'c:/Users/sulta/Downloads/breakout/login.css',
               'c:/Users/sulta/Downloads/breakout/login.js')
