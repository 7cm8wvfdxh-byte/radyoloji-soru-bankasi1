
import os
import re

print("🚀 Starting bundle process...")

# Paths
base_dir = '/Users/tugcesonmez/.gemini/antigravity/scratch/radyoloji-soru-bankasi'
index_path = os.path.join(base_dir, 'index.html')
css_path = os.path.join(base_dir, 'style.css')
output_path = os.path.join(base_dir, 'radyoloji-soru-bankasi-portable.html')

# JS files in correct order
js_files = [
    'questions.js', 'questions_extra.js', 'questions_batch2.js', 'questions_batch3.js',
    'questions_batch4.js', 'questions_batch5.js', 'questions_batch6.js', 'questions_batch7.js',
    'questions_batch8.js', 'questions_batch9.js', 'questions_meta.js', 'app.js'
]

# Read HTML
with open(index_path, 'r', encoding='utf-8') as f:
    html = f.read()

# Read CSS
with open(css_path, 'r', encoding='utf-8') as f:
    css = f.read()

# Read and merge JS
js_content = ''
for js_file in js_files:
    path = os.path.join(base_dir, js_file)
    if os.path.exists(path):
        with open(path, 'r', encoding='utf-8') as f:
            js_content += f'\n// ===== {js_file} =====\n' + f.read() + '\n'
    else:
        print(f"⚠️ Warning: {js_file} not found!")

# === Perform Replacements ===

# 1. CSS
# Replace <link rel="stylesheet" href="style.css"> with <style>...</style>
# Use regex to be flexible about whitespace and attributes
# Matches <link ... href="style.css" ...>
css_pattern = r'<link[^>]*href=["\']style\.css["\'][^>]*>'
html = re.sub(css_pattern, f'<style>\n{css}\n</style>', html)

# 2. JS
# Remove individual script tags
for js_file in js_files:
    # Regex to match <script src="filename"></script> allowing for whitespace and attributes
    pattern = r'<script[^>]*src=["\']' + re.escape(js_file) + r'["\'][^>]*>\s*</script>'
    html = re.sub(pattern, '', html)

# Clean up empty lines left by script tags if possible (optional but nice)
html = re.sub(r'\n\s*\n', '\n', html)

# Inject the big script before </body>
if '</body>' in html:
    html = html.replace('</body>', f'<script>\n{js_content}\n</script>\n</body>')
else:
    print("❌ Error: </body> tag not found in index.html!")
    exit(1)

# Write output
with open(output_path, 'w', encoding='utf-8') as f:
    f.write(html)

size_kb = os.path.getsize(output_path) / 1024
print(f"✅ Bundle created successfully: {output_path}")
print(f"📦 Size: {size_kb:.1f} KB")
