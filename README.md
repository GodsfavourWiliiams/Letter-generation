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
- Local signature image import with `URL.createObjectURL`.
- Draggable and resizable absolute-positioned signature overlay using x/y coordinates.
- Optional inline signature insertion into the Tiptap editor as an image.

## Prototype Boundaries

This app intentionally has no backend API, auth, database, sending, or upload service. Backend integration would later replace local signature object URLs with persisted asset URLs and would resolve template tokens only when generating an employee-specific letter.
