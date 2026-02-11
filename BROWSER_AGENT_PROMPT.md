# Browser Agent Inspection Prompt

Copy and paste this to your browser agent while on Twitter/X with pinned timelines visible:

---

I need you to inspect the Twitter/X home page and identify the exact DOM structure and selectors for pinned timeline tabs.

**Context:** I'm on Twitter/X home page at x.com/home. At the top of my timeline, I can see tabs including "For You", "Following", and my pinned timelines (like "Design", etc.).

**What I need you to find:**

## 1. Navigation Bar Container
- What is the exact selector for the navigation bar that contains the timeline tabs?
- Check for: `[data-testid="TopNavBar"]` or `[role="navigation"]` or other selectors
- Provide the full HTML structure (outer 2-3 levels)

## 2. Tab Elements
For each tab you see (For You, Following, and any pinned timelines):
- What HTML element is each tab? (a, div, button, etc.)
- What attributes does it have?
  - `role` attribute (e.g., role="tab")
  - `href` attribute (if it's a link)
  - `aria-selected` attribute (which one is currently active?)
  - `data-testid` or other data attributes
- What is the exact href value for:
  - The "For You" tab
  - The "Following" tab
  - Each pinned timeline (e.g., "Design")

## 3. Tab Text/Label
For each tab:
- How is the visible text stored? (in a span, div, or other element?)
- What selector would I use to get the text "Design" from the Design tab?
- Are there any `dir` attributes (like `dir="ltr"`)?

## 4. Full Example
Please provide the complete HTML for at least one pinned timeline tab (like "Design"), including:
- All parent elements up to the navigation container
- All child elements down to the text content
- All attributes on each element

## 5. Key Question
**How can I reliably distinguish between:**
- The standard "For You" and "Following" tabs
- The pinned timeline tabs (custom lists)

Is it based on:
- The href pattern? (e.g., /home vs /i/lists/123 vs something else?)
- A specific class name?
- A data attribute?
- Position in the DOM?

## Example Output Format

Please provide your findings in this format:

```
NAVIGATION CONTAINER:
Selector: [your finding]
HTML: <div ...>...</div>

FOR YOU TAB:
Element: <a ...>
href: /home
role: tab
aria-selected: false
Text selector: [how to get "For You" text]

FOLLOWING TAB:
Element: <a ...>
href: [what's the href?]
role: tab
aria-selected: false
Text selector: [how to get "Following" text]

PINNED TIMELINE TAB (e.g., "Design"):
Element: <a ...>
href: [what's the href?]
role: tab
aria-selected: true
Text selector: [how to get "Design" text]
Full HTML: [complete HTML structure]

DIFFERENCE/PATTERN:
[How to distinguish pinned timelines from standard tabs]
```

---

**Important:** Please inspect the actual DOM in the browser developer tools (F12 → Elements/Inspector) and give me the real, current values you see - not what you think they should be.
