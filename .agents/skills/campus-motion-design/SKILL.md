---
name: campus-motion-design
description: Specify and verify purpose-driven Motion for React interactions, gestures, and reduced motion.
---

# Motion design

1. Identify what changed and what motion should explain. Describe trigger, origin, affected elements, end state and cancellation. Use shared layout only when connecting the same identifiable item across states.
2. Use concise easing for navigational feedback and tune springs for direct manipulation. Keep bottom-sheet gestures, snap behavior and close actions predictable and offer a non-gesture alternative. Support keyboard focus, Escape and restoration on dismissal.
3. Connect cart feedback to a confirmed state. Use the fixture clock for countdown and progress so reloads and recordings can replay the same state. Avoid per-tick announcements and animations that cause reflow.
4. Honor reduced motion with immediate position changes or restrained opacity feedback and equivalent focus and status semantics. Prefer opacity and transforms where possible. Check interruption, dropped frames and resulting layout shifts on a short representative interaction.
5. Review in an isolated browser with motion on and reduced, rapid repeated input and a clean recording run. Capture settings and fixture timing with the result.
