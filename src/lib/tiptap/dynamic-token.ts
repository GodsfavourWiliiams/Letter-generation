import { mergeAttributes, Node } from "@tiptap/core";

declare module "@tiptap/core" {
  interface Commands<ReturnType> {
    dynamicToken: {
      insertToken: (attrs: { value: string; kind?: "default" | "compliance" }) => ReturnType;
    };
  }
}

export const DynamicTokenNode = Node.create({
  name: "dynamicToken",
  group: "inline",
  inline: true,
  atom: true,
  selectable: true,

  addAttributes() {
    return {
      value: {
        default: "",
        parseHTML: (element) => element.getAttribute("data-token") ?? "",
        renderHTML: (attributes) => ({ "data-token": attributes.value }),
      },
      kind: {
        default: "default",
        parseHTML: (element) => element.getAttribute("data-token-kind") ?? "default",
        renderHTML: (attributes) => ({ "data-token-kind": attributes.kind ?? "default" }),
      },
    };
  },

  parseHTML() {
    return [{ tag: "span[data-token]" }];
  },

  renderHTML({ HTMLAttributes }) {
    const value = HTMLAttributes["data-token"] || HTMLAttributes.value || "";

    return [
      "span",
      mergeAttributes(HTMLAttributes, {
        class: "token-pill",
        contenteditable: "false",
      }),
      `{${value}}`,
    ];
  },

  addCommands() {
    return {
      insertToken:
        (attrs) =>
        ({ chain }) =>
          chain()
            .focus()
            .insertContent([
              {
                type: this.name,
                attrs: { value: attrs.value, kind: attrs.kind ?? "default" },
              },
              { type: "text", text: " " },
            ])
            .run(),
    };
  },
});
