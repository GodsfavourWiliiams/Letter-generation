"use client";

import Image from "next/image";
import { Rnd } from "react-rnd";
import type { SignatureState } from "@/components/LetterEditor";

type DraggableSignatureProps = {
  signature: SignatureState;
  onChange: (signature: SignatureState) => void;
};

export function DraggableSignature({ signature, onChange }: DraggableSignatureProps) {
  return (
    <Rnd
      bounds="parent"
      position={{ x: signature.x, y: signature.y }}
      size={{ width: signature.width, height: signature.height }}
      minWidth={120}
      minHeight={48}
      maxWidth={360}
      maxHeight={180}
      className="group z-20"
      onDragStop={(_, data) => {
        onChange({ ...signature, x: data.x, y: data.y });
      }}
      onResizeStop={(_, __, ref, ___, position) => {
        onChange({
          ...signature,
          x: position.x,
          y: position.y,
          width: ref.offsetWidth,
          height: ref.offsetHeight,
        });
      }}
    >
      <div className="flex h-full w-full cursor-move items-center justify-center rounded-md border border-orange-300/0 bg-white/5 p-1 transition group-hover:border-orange-300 group-hover:bg-orange-50/40">
        <Image
          src={signature.src}
          alt="Imported signature"
          fill
          unoptimized
          className="object-contain p-1"
          sizes="240px"
        />
      </div>
    </Rnd>
  );
}
