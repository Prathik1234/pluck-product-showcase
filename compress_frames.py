#!/usr/bin/env python3
"""Compress all video frame images for faster web loading."""

import os
from PIL import Image

FOLDERS = [
    {
        "path": "/Users/prathikshowry/Desktop/pluck/public/images/chocolate/photos",
        "max_width": 960,
        "quality": 60,
        "label": "Chocolate (960px, q60)"
    },
    {
        "path": "/Users/prathikshowry/Desktop/pluck/public/images/pomegranate/photos",
        "max_width": 854,
        "quality": 60,
        "label": "Pomegranate (854px, q60)"
    },
    {
        "path": "/Users/prathikshowry/Desktop/pluck/public/images/mango",
        "max_width": 854,
        "quality": 60,
        "label": "Mango (854px, q60)",
        "pattern": "ezgif-frame-"
    },
]

def compress_folder(folder_path, max_width, quality, label, pattern=None):
    files = sorted([
        f for f in os.listdir(folder_path)
        if f.lower().endswith(".jpg") and (pattern is None or f.startswith(pattern))
    ])

    total_before = 0
    total_after = 0

    print(f"\n🔄 Processing {label} ({len(files)} frames)...")

    for i, fname in enumerate(files):
        fpath = os.path.join(folder_path, fname)
        before = os.path.getsize(fpath)
        total_before += before

        with Image.open(fpath) as img:
            # Convert to RGB (in case of RGBA/palette images)
            img = img.convert("RGB")

            # Resize if wider than max_width
            if img.width > max_width:
                ratio = max_width / img.width
                new_h = int(img.height * ratio)
                img = img.resize((max_width, new_h), Image.LANCZOS)

            # Save with optimized quality, strip all metadata
            img.save(fpath, "JPEG", quality=quality, optimize=True, progressive=True)

        after = os.path.getsize(fpath)
        total_after += after

        if (i + 1) % 50 == 0:
            print(f"  {i+1}/{len(files)} done...")

    reduction = (1 - total_after / total_before) * 100 if total_before > 0 else 0
    print(f"  ✅ {label}: {total_before/1024/1024:.1f}MB → {total_after/1024/1024:.1f}MB ({reduction:.0f}% reduction)")


for folder in FOLDERS:
    compress_folder(
        folder["path"],
        folder["max_width"],
        folder["quality"],
        folder["label"],
        folder.get("pattern")
    )

print("\n🎉 All done!")
