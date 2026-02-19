#!/bin/bash
# Bundle script: Tüm dosyaları tek bir HTML dosyasına birleştirir
# Arkadaşınıza WhatsApp/email ile gönderebilirsiniz

cd "$(dirname "$0")"

OUTPUT="radyoloji-soru-bankasi-portable.html"

# Get the HTML content and replace script/link tags with inline content
echo "🔨 Bundling started..."

# Read index.html
HTML=$(cat index.html)

# Read CSS
CSS=$(cat style.css)

# Read all JS files in order
JS=""
for file in questions.js questions_extra.js questions_batch2.js questions_batch3.js questions_batch4.js questions_batch5.js questions_batch6.js questions_batch7.js questions_batch8.js questions_batch9.js questions_meta.js app.js; do
    if [ -f "$file" ]; then
        JS="$JS
// ===== $file =====
$(cat "$file")
"
    fi
done

# Create the bundled HTML
cat > "$OUTPUT" << 'HTMLSTART'
<!DOCTYPE html>
<html lang="tr">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
    <title>Radyoloji Yeterlilik Sınavı Soru Bankası</title>
    <meta name="description" content="TRD yeterlilik sınavına hazırlık - 234+ soru">
    <meta name="apple-mobile-web-app-capable" content="yes">
    <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
    <meta name="theme-color" content="#0a0e1a">
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet">
    <style>
HTMLSTART

echo "$CSS" >> "$OUTPUT"

cat >> "$OUTPUT" << 'HTMLMID1'
    </style>
</head>
HTMLMID1

# Extract the body content from index.html (between <body> and the script tags)
sed -n '/<body>/,/<script/p' index.html | head -n -1 >> "$OUTPUT"

cat >> "$OUTPUT" << 'HTMLMID2'
    <script>
HTMLMID2

echo "$JS" >> "$OUTPUT"

cat >> "$OUTPUT" << 'HTMLEND'
    </script>
</body>
</html>
HTMLEND

# Get file size
SIZE=$(du -h "$OUTPUT" | cut -f1)
echo "✅ Bundle created: $OUTPUT ($SIZE)"
echo "📱 Bu dosyayı arkadaşınıza WhatsApp, Telegram, email veya AirDrop ile gönderebilirsiniz."
echo "📱 Telefondan açmak için herhangi bir tarayıcıda dosyayı açın."
