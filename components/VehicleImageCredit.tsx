import { cn } from "@/lib/utils";

const JOLYBEE_SOURCE_URL = "https://nutsrv.co.jp/lineup/jolybee/";

type VehicleImageCreditProps = {
  className?: string;
  overlay?: boolean;
};

export default function VehicleImageCredit({
  className,
  overlay = false,
}: VehicleImageCreditProps) {
  return (
    <p
      className={cn(
        "text-xs",
        overlay
          ? "absolute bottom-3 right-3 z-20 max-w-[calc(100%-1.5rem)] rounded-md bg-black/65 px-2.5 py-1.5 text-right text-white/90 backdrop-blur-sm"
          : "text-text-sub",
        className
      )}
    >
      画像出典：
      <a
        href={JOLYBEE_SOURCE_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="underline underline-offset-2 hover:no-underline"
      >
        ナッツRV「ジョリビー」公式サイト
      </a>
    </p>
  );
}
