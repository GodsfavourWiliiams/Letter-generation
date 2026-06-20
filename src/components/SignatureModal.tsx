"use client";

import { ChangeEvent, PointerEvent, useEffect, useMemo, useRef, useState } from "react";
import { Check, ImageIcon, PenLine, Type, Upload, X } from "lucide-react";
import type { SignatureAsset, SignatureSource } from "@/types/letter-editor";

type SignatureModalProps = {
  open: boolean;
  onClose: () => void;
  onApply: (asset: SignatureAsset) => void;
};

type SignatureTab = "type" | "draw" | "image";

const typedStyles = [
  { id: "classic", fontFamily: "Brush Script MT, Segoe Script, cursive", size: 62 },
  { id: "calm", fontFamily: "Snell Roundhand, Apple Chancery, cursive", size: 58 },
  { id: "formal", fontFamily: "Georgia, serif", size: 48, italic: true },
  { id: "sharp", fontFamily: "Palatino, serif", size: 50, italic: true },
];

const makeSignatureSvg = (name: string, styleIndex: number) => {
  const style = typedStyles[styleIndex] ?? typedStyles[0];
  const safeName = name.trim() || "Mina Murray";
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="520" height="160" viewBox="0 0 520 160">
      <rect width="520" height="160" fill="transparent"/>
      <text x="260" y="92" text-anchor="middle"
        font-family="${style.fontFamily}"
        font-size="${style.size}"
        font-style="${style.italic ? "italic" : "normal"}"
        fill="#243247">${safeName}</text>
    </svg>
  `;

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
};

export function SignatureModal({ open, onClose, onApply }: SignatureModalProps) {
  const [tab, setTab] = useState<SignatureTab>("type");
  const [typedName, setTypedName] = useState("Mina Murray");
  const [selectedStyle, setSelectedStyle] = useState(0);
  const [saveForLater, setSaveForLater] = useState(false);
  const [uploadedSrc, setUploadedSrc] = useState<string | null>(null);
  const [uploadedName, setUploadedName] = useState("");
  const [isDrawing, setIsDrawing] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);

  const typedPreviewSrc = useMemo(() => makeSignatureSvg(typedName, selectedStyle), [typedName, selectedStyle]);

  useEffect(() => {
    if (!open) {
      return;
    }

    const canvas = canvasRef.current;

    if (!canvas || tab !== "draw") {
      return;
    }

    const context = canvas.getContext("2d");

    if (!context) {
      return;
    }

    context.lineCap = "round";
    context.lineJoin = "round";
    context.lineWidth = 4;
    context.strokeStyle = "#233047";
  }, [open, tab]);

  if (!open) {
    return null;
  }

  const createAsset = (src: string, source: SignatureSource, label: string): SignatureAsset => ({
    id: `${source}-${Date.now()}`,
    source,
    src,
    label,
    createdAt: new Date().toISOString(),
  });

  const applySignature = () => {
    if (tab === "image" && uploadedSrc) {
      onApply(createAsset(uploadedSrc, "uploaded", uploadedName || "Uploaded signature"));
      onClose();
      return;
    }

    if (tab === "draw") {
      const drawn = canvasRef.current?.toDataURL("image/png");

      if (drawn) {
        onApply(createAsset(drawn, "drawn", "Drawn signature"));
        onClose();
      }

      return;
    }

    onApply(createAsset(typedPreviewSrc, "typed", typedName.trim() || "Typed signature"));
    onClose();
  };

  const handleImageUpload = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    if (!file) {
      return;
    }

    if (uploadedSrc?.startsWith("blob:")) {
      URL.revokeObjectURL(uploadedSrc);
    }

    setUploadedSrc(URL.createObjectURL(file));
    setUploadedName(file.name);
    event.target.value = "";
  };

  const drawPoint = (event: PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");

    if (!canvas || !context || !isDrawing) {
      return;
    }

    const rect = canvas.getBoundingClientRect();
    const point = {
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
    };

    if (!lastPointRef.current) {
      lastPointRef.current = point;
      return;
    }

    context.beginPath();
    context.moveTo(lastPointRef.current.x, lastPointRef.current.y);
    context.lineTo(point.x, point.y);
    context.stroke();
    lastPointRef.current = point;
  };

  const clearDrawing = () => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");

    if (canvas && context) {
      context.clearRect(0, 0, canvas.width, canvas.height);
    }
  };

  const tabs: Array<{ id: SignatureTab; label: string; icon: typeof Type }> = [
    { id: "type", label: "Type", icon: Type },
    { id: "draw", label: "Draw", icon: PenLine },
    { id: "image", label: "Image", icon: ImageIcon },
  ];

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-slate-950/45 p-4 backdrop-blur-sm">
      <div className="w-full max-w-3xl overflow-hidden rounded-[28px] bg-white shadow-2xl">
        <div className="flex items-center justify-between px-8 py-6">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-ink">Add Signature</h2>
            <p className="mt-1 text-sm text-slate-500">Create a local signature asset for this document.</p>
          </div>
          <button
            className="grid size-10 place-items-center rounded-full text-slate-500 transition hover:bg-slate-100 hover:text-ink"
            onClick={onClose}
            aria-label="Close signature modal"
          >
            <X size={22} />
          </button>
        </div>

        <div className="px-8">
          <div className="grid grid-cols-3 gap-1 rounded-2xl bg-slate-100 p-1">
            {tabs.map((item) => {
              const Icon = item.icon;
              const active = tab === item.id;

              return (
                <button
                  key={item.id}
                  className={[
                    "inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-bold transition",
                    active ? "bg-flame text-white shadow-sm" : "text-slate-500 hover:bg-white hover:text-ink",
                  ].join(" ")}
                  onClick={() => setTab(item.id)}
                >
                  <Icon size={18} />
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="min-h-[430px] px-8 py-6">
          {tab === "type" ? (
            <div>
              <label className="text-sm font-semibold text-slate-600" htmlFor="signature-name">
                Type your name
              </label>
              <input
                id="signature-name"
                className="mt-2 h-16 w-full rounded-2xl border border-orange-200 px-5 text-xl font-semibold outline-none transition focus:border-flame focus:ring-4 focus:ring-orange-100"
                value={typedName}
                onChange={(event) => setTypedName(event.target.value)}
              />

              <h3 className="mb-3 mt-6 text-xs font-bold uppercase tracking-[0.18em] text-slate-500">Select style</h3>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {typedStyles.map((style, index) => (
                  <button
                    key={style.id}
                    className={[
                      "flex h-28 items-center justify-center rounded-2xl border bg-white px-4 transition",
                      selectedStyle === index
                        ? "border-flame bg-orange-50 ring-2 ring-orange-100"
                        : "border-slate-200 hover:border-orange-200",
                    ].join(" ")}
                    onClick={() => setSelectedStyle(index)}
                  >
                    <span
                      className="truncate text-4xl text-slate-700"
                      style={{ fontFamily: style.fontFamily, fontStyle: style.italic ? "italic" : "normal" }}
                    >
                      {typedName || "Mina Murray"}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          ) : null}

          {tab === "draw" ? (
            <div>
              <div className="mb-3 flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-ink">Draw your signature</h3>
                  <p className="text-sm text-slate-500">Use your mouse or trackpad. This stays local in the browser.</p>
                </div>
                <button className="rounded-lg px-3 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-100" onClick={clearDrawing}>
                  Clear
                </button>
              </div>
              <canvas
                ref={canvasRef}
                width={900}
                height={260}
                className="h-[260px] w-full touch-none rounded-2xl border border-slate-200 bg-slate-50"
                onPointerDown={(event) => {
                  event.currentTarget.setPointerCapture(event.pointerId);
                  setIsDrawing(true);
                  lastPointRef.current = null;
                  drawPoint(event);
                }}
                onPointerMove={drawPoint}
                onPointerUp={(event) => {
                  event.currentTarget.releasePointerCapture(event.pointerId);
                  setIsDrawing(false);
                  lastPointRef.current = null;
                }}
                onPointerCancel={() => {
                  setIsDrawing(false);
                  lastPointRef.current = null;
                }}
              />
            </div>
          ) : null}

          {tab === "image" ? (
            <div>
              <label className="flex min-h-[260px] cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed border-orange-200 bg-orange-50/50 px-6 text-center transition hover:bg-orange-50">
                {uploadedSrc ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={uploadedSrc} alt="Uploaded signature preview" className="max-h-40 max-w-full object-contain" />
                ) : (
                  <>
                    <span className="grid size-14 place-items-center rounded-2xl bg-white text-flame shadow-sm">
                      <Upload size={24} />
                    </span>
                    <span className="mt-4 text-base font-bold text-ink">Upload signature image</span>
                    <span className="mt-1 text-sm text-slate-500">PNG, JPG, or transparent signature image.</span>
                  </>
                )}
                <input type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
              </label>
              {uploadedName ? <p className="mt-3 text-sm font-medium text-slate-500">{uploadedName}</p> : null}
            </div>
          ) : null}

          <label className="mt-6 inline-flex items-center gap-3 text-sm font-semibold text-slate-600">
            <button
              type="button"
              className={[
                "grid size-6 place-items-center rounded-md border transition",
                saveForLater ? "border-flame bg-flame text-white" : "border-slate-300 bg-white text-transparent",
              ].join(" ")}
              onClick={() => setSaveForLater((value) => !value)}
              aria-pressed={saveForLater}
            >
              <Check size={16} />
            </button>
            Save signature for future use
          </label>
        </div>

        <div className="flex justify-end gap-3 bg-slate-50 px-8 py-5">
          <button className="rounded-xl px-5 py-3 text-sm font-bold text-slate-600 hover:bg-white" onClick={onClose}>
            Cancel
          </button>
          <button
            className="rounded-xl bg-flame px-7 py-3 text-sm font-bold text-white shadow-lg shadow-orange-200 transition hover:brightness-105"
            onClick={applySignature}
          >
            Apply
          </button>
        </div>
      </div>
    </div>
  );
}
