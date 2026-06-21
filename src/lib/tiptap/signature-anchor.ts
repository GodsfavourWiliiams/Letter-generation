import { mergeAttributes, Node } from "@tiptap/core";

export const SIGNATURE_ANCHOR_ID = "primary-signature";

export const SignatureAnchorNode = Node.create({
  name: "signatureAnchor",
  group: "block",
  atom: true,
  selectable: false,

  addAttributes() {
    return {
      anchorId: {
        default: SIGNATURE_ANCHOR_ID,
        parseHTML: (element) => element.getAttribute("data-signature-anchor") ?? SIGNATURE_ANCHOR_ID,
        renderHTML: (attributes) => ({ "data-signature-anchor": attributes.anchorId ?? SIGNATURE_ANCHOR_ID }),
      },
    };
  },

  parseHTML() {
    return [{ tag: "div[data-signature-anchor]" }];
  },

  renderHTML({ HTMLAttributes }) {
    return [
      "div",
      mergeAttributes(HTMLAttributes, {
        class: "signature-anchor",
        contenteditable: "false",
      }),
    ];
  },
});
