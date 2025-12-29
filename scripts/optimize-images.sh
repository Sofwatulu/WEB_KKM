#!/bin/bash
FOLDERS=("public/main" "public/post" "public/team")
QUALITY=80

for folder in "${FOLDERS[@]}"; do
  if [ -d "$folder" ]; then
    echo "Processing $folder..."

    for file in "$folder"/*.{jpg,jpeg,png,JPG,JPEG,PNG}; do
      if [ -f "$file" ]; then
        filename=$(basename "$file")
        filename_no_ext="${filename%.*}"
        webp_file="$folder/${filename_no_ext}.webp"

        if ! cwebp -q $QUALITY "$file" -o "$webp_file" 2>/dev/null; then
          convert "$file" -quality $QUALITY -define webp:method=6 "$webp_file" 2>/dev/null
        fi

        if [ -f "$webp_file" ]; then
          orig_size=$(du -h "$file" | cut -f1)
          new_size=$(du -h "$webp_file" | cut -f1)
          echo "  $filename -> ${filename_no_ext}.webp ($orig_size -> $new_size)"
        fi
      fi
    done
  fi
done

echo "Selesai"
