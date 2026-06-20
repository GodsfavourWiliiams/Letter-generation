# Letter Editor Tiptap Prototype

Prototype for testing a Google Docs-like offer letter editor with Tiptap, dynamic template tokens, and local signature placement.

## Run Locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## What This Tests

- Editable offer letter content using Tiptap.
- Basic formatting: undo, redo, bold, italic, underline, font size, alignment, and lists.
- Dynamic tokens as custom inline Tiptap nodes.
- Signature creation through a modal: typed, drawn, or image upload.
- Draggable and resizable absolute-positioned signature placement using x/y coordinates.
- Preview mode that resolves template tokens into mock employee-specific values.
- Multiple page designs that change document chrome without changing template content.
- Optional inline signature insertion into the Tiptap editor as an image for comparison.

## Frontend Structure

- `LetterTemplate`: owns the Tiptap JSON content and selected design id.
- `LetterDesign`: owns page-level presentation such as branded header, footer, accent, and margins.
- `SignatureAsset`: owns the local signature source, whether typed, drawn, or uploaded.
- `SignaturePlacement`: owns the per-document x/y/width/height for placing a signature on the page.
- `MockRecipient`: owns the values used by preview mode to resolve dynamic tokens.

## Prototype Boundaries

This app intentionally has no backend API, auth, database, sending, or upload service. Backend integration would later replace local signature object URLs with persisted asset URLs and would resolve template tokens only when generating an employee-specific letter.
