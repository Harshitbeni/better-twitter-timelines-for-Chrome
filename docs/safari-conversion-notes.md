# Safari Extension Conversion Notes

## Conversion Date
February 7, 2026

## Converter Command Used
```bash
xcrun safari-web-extension-converter better-timeline \
  --project-location "better-timeline-safari" \
  --app-name "Better Timeline" \
  --bundle-identifier "com.harshitbeni.better-timeline" \
  --swift
```

## Project Location
`/Users/harshitbeni/Repos/better-timeline-safari/Better Timeline/`

## Project Structure
The converter created:
- ✓ Xcode project file: `Better Timeline.xcodeproj`
- ✓ macOS app wrapper
- ✓ iOS app wrapper (bonus!)
- ✓ Shared extension code location

## Extension Files
Manually copied extension files to:
`Shared (Extension)/Resources/`

Files included:
- manifest.json
- content.js
- script.js
- popup.html, popup.js, popup.css
- background.js
- icons/ (all 3 sizes)

## Next Steps
1. Open Xcode project
2. Add extension files to Xcode project
3. Configure signing
4. Build and test

## Xcode Project Configuration

### Targets
- Better Timeline (macOS app wrapper)
- Better Timeline (iOS app wrapper)
- Better Timeline Extension (iOS)
- Better Timeline Extension (macOS)

### Extension Files Added
All extension files successfully added to both iOS and macOS extension targets:
- manifest.json
- content.js, script.js, background.js
- popup.html, popup.js, popup.css
- icons/ directory

### Deployment Targets
- macOS: 11.0+
- iOS: 15.4+

### Bundle Identifiers
- App: com.harshitbeni.better-timeline
- Extension: com.harshitbeni.better-timeline.Extension
