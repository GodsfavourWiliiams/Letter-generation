import type { JSONContent } from "@tiptap/react";

export type EditorMode = "edit" | "preview";

export type SignatureSource = "typed" | "drawn" | "uploaded";

export type SignatureAsset = {
  id: string;
  source: SignatureSource;
  src: string;
  label: string;
  createdAt: string;
};

export type SignaturePlacement = {
  assetId: string;
  x: number;
  y: number;
  width: number;
  height: number;
};

export type SignatureState = {
  asset: SignatureAsset;
  placement: SignaturePlacement;
};

export type LetterDesignId = "classic" | "branded" | "modern";

export type LetterDesign = {
  id: LetterDesignId;
  name: string;
  description: string;
  pageClassName: string;
  contentClassName: string;
  previewThumbnailClassName: string;
  chrome: {
    header: "none" | "brand";
    sideAccent: boolean;
    footer: "none" | "regulatory" | "minimal";
    statusBadge?: string;
  };
};

export type LetterTemplate = {
  id: string;
  title: string;
  status: "draft" | "shared" | "signed" | "downloaded";
  content: JSONContent;
  designId: LetterDesignId;
};

export type MockRecipient = Record<string, string>;
