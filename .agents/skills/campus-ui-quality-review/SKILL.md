---
name: campus-ui-quality-review
description: Independently critique actual rendered mobile screenshots, interactions and accessibility.
---

# Ui quality review

1. Start the actual local app with a named synthetic fixture. Capture untouched screenshots at 360, 390 and 430 CSS pixels plus meaningful loading, empty, error and success states. Record browser, viewport, device scale and motion setting.
2. Inspect hierarchy and cross-screen consistency, safe area, horizontal overflow, clipping, long strings, touch targets, food imagery, usage rights and originality relative to the supplied reference.
3. Test keyboard and touch paths, focus transitions and restoration, labels, reduced motion and cancellation. Run axe and inspect console warnings, errors and unexpected network traffic. Verify reset and replay for recording.
4. File severity, evidence path, reproduction steps, expected behavior and a focused recommendation. Give candid independent critique even when the author prefers the current result. Keep the review read-only and rerun affected checks after the implementation owner addresses findings.
