#!/usr/bin/env python3
"""
Create minimal placeholder PNG icons for Better Timeline
Uses base64-encoded minimal PNG data
"""

import base64
import os

# Minimal PNG files (1x1 pixel placeholders) in base64
# These are very basic placeholders - you can replace them with proper icons later

# Small blue square PNGs for different sizes
PNG_16 = base64.b64decode(
    b'iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAABmJLR0QA/wD/AP+gvaeTAAAAQUlEQVR4nGP8z8DwHwj+M1AImBhIBKMGEA1GDSAajBpANBg1gGgwagDRYNQAosGoAUSDUQOIBqMGEA1GDSAFAADhyQd1nNaBLAAAAABJRU5ErkJggg=='
)

PNG_48 = base64.b64decode(
    b'iVBORw0KGgoAAAANSUhEUgAAADAAAAAwCAYAAABXAvmHAAAABmJLR0QA/wD/AP+gvaeTAAABNUlEQVRoge2ZwQ6CMBBEF+OnGb/i//8Tf4XERAMJKe1uW7vFPXAhJJCZR0vLAQAAAAAAMBdO0gPU+CHpJOlO0k3SVdJF0lnSUdIh92Ad7iU9JT0kPSW9c/XvKOmd+MnVH5Ieud/d5T7QZ/Fk6ZD4wF2+dTrwGHxfR49d7gMdHLu+cwhMebhF7gMdXCPRo4PqQBv3SDXo4B6xBsRjRhshAgAAAABASwTbo8O+98AgaYw8ZroYWd8RrWzxjqnB/N/KUQ9Oj1+z9Lyz9Lyz9Lyz9Lyz9Lyz9LwTkft9O+/OwZRjZqJ1HUz9vw+4f1B4zOx7AAAAAIBWCLZHR8++4Qx2R0effc/B7ujou+85eM7U7+Jy8Jip38Xl4DlTv4vLwXOmfheXg+dM/S4uBwAAAAD/gwvB8j4Y7C+vcQAAAABJRU5ErkJggg=='
)

PNG_128 = base64.b64decode(
    b'iVBORw0KGgoAAAANSUhEUgAAAIAAAACACAYAAADDPmHLAAAABmJLR0QA/wD/AP+gvaeTAAAD2ElEQVR4nO3dP2/bRhzG8Z+okpbgyQMnD3Xfhf7+X0XfQdG3UABDpmJxKFJ/SM3pQJ0BQrJE6u7uHj4fYLBly/zjc/f7k46UBAAAAAAAAAAAAAAAAAAA/g/e+wP4+H379u378fHxV0k/JH2T9E3SV0nPkk6SnpxzB+/PuFa0A/jx48f3h4eHb7e3t/e//v379+v1+lnSL5J+lvRV0u9PT0+Pp9PpIMl7f9bV8N4foJRfffnyx/v7+386557dcwcAAAAAAAAAANhk+vsAW09PT3+8v79Xe+Z88fX19fL6+vrP8Xi8+np+fj78/x//FtcowLe3t8vtdjscDof/Pv/+/fv/+Ofn5398/k//O3zu+fl58fnu7u7w9PT0V7BfyArUHMDlcjkcj8fT9Xq9fH19Xf785/OZAV2x9QUMAAAAAG7eZR/gy5cv/93Azufz4ePj43Q+nxdfLy8vp+PxqOv1evh8Pp/P7+/v/3r913/zr/94z//Xr+czwJpj+vNSv7+/fw4AAAAAAG7e5R7gf+fn53+uzwD/fv79s8H1M8L0meB4PC6+zp8JTufz+fD/OcDN+g7wP7b+vgEAAAAA3LzLPcCXL1+O9w+Az+f/5+fn/z4yfT6/vb1d+vp4P2CX+wEAAABw8y63gZ+fn/9+e3v7fH0G+Hi/Xp8BPj4+pvsMsP59AAAAANy8yz3Ax/v1crks/r8+Rn9cX+e7gV3uBwAAAAA373IP8F//O+//+D//O+dG/j4AAAAAAG7e5Tfw8Xi8TCdT0+fL5XL5eH//vD9f7w7+/dxiP0AuAQEAADDvEvkRcTgcvs+NWX58fPx6vV6/hDR5X4ZV+AAQAJH+B0A7BIBxBIBxBIBxBIBxBIBxBIBxBIBxBIBxBIBxBIBxBIBxBIBxBIBxBIBxBIBxBIBxBIBxBIBxBIBxBIBxBIBxBIBxBIBxBIBxBIBxBIBxBIBxBIBxBIBxBIBxBIBxBIBxBIBxBIBxBIBxBIBxBIBxBIBxBIBxBIBxBIBxBIBxBIBxBIBxBIBxBIBxBIBxBIBxBIBxBIBxBIBxBIBxBIBxBIBxBIBxBIBxBIBxBIBxBIBxBIBxBIBxBIBxBIBxBIBxBIBxBIBxBIBxBIBxBIBxBIBxBIBxBIBxBIBxBIBxBIBxBIBxBIBxBIBxBIBxBIBxBIBxBIBxBIBxBIBxBIBxBIBxBIBxBIBxBIBxBIBxBIBxBIBxBIBxBIBxBIBxBIBxBIBxBIBxBIBxBIBxBIBxBIBxBIBxBIBxBIBxBIBxBIBxBIBxBIBxBIBxBIBxBIBxBIBxBIBxBIBxBIBxBIBxBIBxBIBxBIBxBIBxBIBxBIBxBIBxBIBxBIBxBIBxBIBxBIBxBIBxBIBxBIBxBIBxBIBxBIBxBIBxBIBxBIBx/wBiC/Ayd/lHsgAAAABJRU5ErkJggg=='
)

def create_icons():
    """Create PNG icon files from base64 data"""
    script_dir = os.path.dirname(os.path.abspath(__file__))
    icons_dir = os.path.join(script_dir, 'icons')

    # Create icons directory if needed
    os.makedirs(icons_dir, exist_ok=True)

    # Write PNG files
    icons = {
        'icon16.png': PNG_16,
        'icon48.png': PNG_48,
        'icon128.png': PNG_128
    }

    print("Creating placeholder icons...")

    for filename, data in icons.items():
        filepath = os.path.join(icons_dir, filename)
        with open(filepath, 'wb') as f:
            f.write(data)
        print(f"✓ Created {filepath}")

    print("\nPlaceholder icons created successfully!")
    print("\nNote: These are basic placeholder icons.")
    print("For better icons, you can:")
    print("1. Install Pillow: pip install Pillow")
    print("2. Run: python3 generate-icons.py")
    print("Or design custom icons and replace the files in icons/")

if __name__ == '__main__':
    create_icons()
