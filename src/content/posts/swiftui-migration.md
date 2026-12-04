---
title: "Migrating to SwiftUI, one boundary at a time"
slug: swiftui-migration
date: 2026-12-04
excerpt: "A small, testable approach to modernizing UIKit without a big-bang rewrite."
tags: [Swift, SwiftUI, Architecture]
published: true
---

Modernization does not need to begin with a rewrite. A small screen with a clear data boundary is often a better place to start.

## Pick the right first screen

- Prefer a self-contained flow with a stable interface.
- Keep navigation ownership explicit.
- Capture existing behavior in tests before changing the view layer.

> A migration is successful when users barely notice it, but the next change becomes easier to ship.

## Bridge UIKit and SwiftUI

This illustrative example keeps the hosting boundary small:

```swift
import SwiftUI
import UIKit

struct StatusView: View {
    let message: String

    var body: some View {
        Text(message)
            .padding()
            .accessibilityAddTraits(.isHeader)
    }
}

let controller = UIHostingController(
    rootView: StatusView(message: "Ready to ship")
)
```

### Review before expanding

1. Check Dynamic Type and VoiceOver.
2. Exercise loading, empty, and failure states.
3. Confirm navigation and lifecycle behavior.

| Boundary | Keep explicit |
| --- | --- |
| State | One owner for each source of truth |
| Navigation | A deliberate UIKit / SwiftUI handoff |
| Dependencies | Small interfaces that can be replaced in tests |

Read more in [Apple’s SwiftUI documentation](https://developer.apple.com/documentation/swiftui).

The code here is a standalone demonstration, not a client implementation.