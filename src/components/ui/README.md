# UI Primitives Layer

This directory acts as the proxy layer between the application and headless accessibility libraries (such as Radix UI and shadcn/ui patterns).

## Rules
- Features must never import `@radix-ui/*` directly.
- All interactive primitives (Buttons, Dialogs, Dropdowns, Tooltips, Selects, Inputs) must be exported through this directory.
- Styling, tokens, and accessibility enhancements are applied here.
