import type { LetterDesign, LetterTemplate } from "@/types/letter-editor";
import { sampleLetterContent } from "@/data/sample-letter";

export const letterDesigns: LetterDesign[] = [
  {
    id: "classic",
    name: "Classic Offer",
    description: "Clean document page with generous margins for editing.",
    pageClassName: "bg-white",
    contentClassName: "px-[118px] py-[110px]",
    previewThumbnailClassName: "from-white to-white",
    chrome: {
      header: "none",
      sideAccent: false,
      footer: "none",
    },
  },
  {
    id: "branded",
    name: "Page Financial",
    description: "Branded letterhead, footer strip, and a light side accent.",
    pageClassName: "bg-white",
    contentClassName: "px-[118px] pb-[150px] pt-[230px]",
    previewThumbnailClassName: "from-orange-50 to-white",
    chrome: {
      header: "brand",
      sideAccent: true,
      footer: "regulatory",
    },
  },
  {
    id: "modern",
    name: "Modern Package",
    description: "Sparse layout inspired by generated employee previews.",
    pageClassName: "bg-white",
    contentClassName: "px-[104px] pb-[120px] pt-[150px]",
    previewThumbnailClassName: "from-slate-50 to-white",
    chrome: {
      header: "none",
      sideAccent: false,
      footer: "minimal",
      statusBadge: "Preview",
    },
  },
];

// Template content is stored as Tiptap JSON with token nodes.
// Later, backend integration would persist this template and resolve tokens only for generated employee letters.
export const initialTemplate: LetterTemplate = {
  id: "offer-template-q3",
  title: "Q3_Offer_Letter_Executive_Role.docx",
  status: "draft",
  content: sampleLetterContent,
  designId: "branded",
};

export const getDesignById = (id: string) => letterDesigns.find((design) => design.id === id) ?? letterDesigns[0];
