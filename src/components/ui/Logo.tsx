import Image from "next/image";
import { cn } from "@/lib/cn";

type LogoProps = {
    size?: number;
    showWordmark?: boolean;
    className?: string;
};

export function Logo({ size = 32, showWordmark = true, className = "" }: LogoProps) {
    return (
        <span className={cn("inline-flex items-center gap-2", className)}>
            <Image 
              src="/bearable-logo.svg"
              width={size}
              height={size}
              alt={showWordmark ? "" : "Bearable"}
              preload
            />
            {showWordmark && (
                <span className="font-display text-2xl font-semibold leading-none tracking-tight text-tricolor animate-brush-in motion-reduce:animate-none">
                  Bearable
                </span>
            )}
        </span>
    )
}