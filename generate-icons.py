#!/usr/bin/env python3
"""
Generate simple icons for the Better Timeline Chrome extension
Creates PNG icons in three sizes: 16x16, 48x48, and 128x128
"""

try:
    from PIL import Image, ImageDraw
except ImportError:
    print("Error: Pillow library not found.")
    print("Install it with: pip install Pillow")
    exit(1)

import os

def create_timeline_icon(size):
    """
    Create a simple timeline icon with horizontal lines
    representing a list/timeline view
    """
    # Create image with transparent background
    img = Image.new('RGBA', (size, size), (0, 0, 0, 0))
    draw = ImageDraw.Draw(img)

    # Background circle (Twitter blue)
    bg_color = (29, 155, 240, 255)  # Twitter blue
    margin = size // 8
    draw.ellipse([margin, margin, size - margin, size - margin], fill=bg_color)

    # Draw horizontal lines (timeline representation)
    line_color = (255, 255, 255, 255)  # White
    line_margin = size // 4
    line_spacing = size // 6
    line_thickness = max(2, size // 24)

    # Draw 3 horizontal lines
    for i in range(3):
        y = line_margin + (i * line_spacing)
        draw.rectangle(
            [line_margin, y, size - line_margin, y + line_thickness],
            fill=line_color
        )

    return img

def main():
    """Generate all icon sizes"""
    sizes = [16, 48, 128]
    script_dir = os.path.dirname(os.path.abspath(__file__))
    icons_dir = os.path.join(script_dir, 'icons')

    # Create icons directory if it doesn't exist
    os.makedirs(icons_dir, exist_ok=True)

    print("Generating Better Timeline icons...")

    for size in sizes:
        icon = create_timeline_icon(size)
        output_path = os.path.join(icons_dir, f'icon{size}.png')
        icon.save(output_path, 'PNG')
        print(f"✓ Created {output_path}")

    print("\nAll icons generated successfully!")
    print("Icons are located in the 'icons' directory.")

if __name__ == '__main__':
    main()
