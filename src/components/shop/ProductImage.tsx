import Image from "next/image";
import type { ImageKind } from "./shopData";

/**
 * Tiga gambar produk dipotong dari dua file sprite yang sudah dipakai di Home.
 * Ukuran potongan dinyatakan dalam persen sehingga tetap proporsional di semua
 * ukuran. Jika nanti ada foto produk sendiri, ganti komponen ini dengan
 * <Image fill className="object-contain" /> per produk.
 */
const KINDS: Record<
  ImageKind,
  {
    src: string;
    size: number;
    ratio: number;
    imgClass: string;
    boxWidth: string;
    shadow: string;
  }
> = {
  sink: {
    src: "/images/home/products-sink-cabinet-sheet.png",
    size: 500,
    ratio: 270 / 273,
    imgClass: "h-[199.2%] left-[-8.47%] top-0 w-[201.61%]",
    boxWidth: "w-[64%]",
    shadow: "drop-shadow-[5px_8px_10px_rgba(0,0,0,0.07)]",
  },
  chiller: {
    src: "/images/home/products-sink-cabinet-sheet.png",
    size: 500,
    ratio: 286 / 237,
    imgClass: "h-[242.8%] left-[-104.95%] top-[-20.29%] w-[201.61%]",
    boxWidth: "w-[74%]",
    shadow: "drop-shadow-[5px_8px_10px_rgba(0,0,0,0.07)]",
  },
  grill: {
    src: "/images/home/products-grill-sheet.png",
    size: 1280,
    ratio: 270 / 240,
    imgClass: "h-[368.88%] left-[-117.69%] top-[-261.96%] w-[328.21%]",
    boxWidth: "w-[70%]",
    shadow: "drop-shadow-[3px_3px_4px_rgba(0,0,0,0.25)]",
  },
};

interface ProductImageProps {
  kind: ImageKind;
  /** Kosongkan jika gambar hanya pelengkap teks di dekatnya. */
  alt?: string;
  className?: string;
}

export default function ProductImage({ kind, alt = "", className = "" }: ProductImageProps) {
  const k = KINDS[kind];
  return (
    <div className={`flex items-center justify-center ${className}`}>
      <div
        className={`relative overflow-hidden ${k.boxWidth} ${k.shadow}`}
        style={{ aspectRatio: k.ratio }}
      >
        <Image
          src={k.src}
          alt={alt}
          width={k.size}
          height={k.size}
          className={`pointer-events-none absolute max-w-none ${k.imgClass}`}
        />
      </div>
    </div>
  );
}
