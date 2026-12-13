import Image from "next/image";

type LogoProps = {
    size?: number;
    showWordmark?: boolean;
    className?: string;
};

export function Logo({ size = 32, showWordmark = true, className = "" }: LogoProps) {
    return (
        <span className={``}>
            <Image 
              src="/bearable-logo.svg"
              width={size}
              height={size}
              alt={showWordmark ? "" : "Bearable"}
              preload
            />
            {showWordmark && (
                <span className="font-display text-2xl font-semibold tracking-tight text-brand">
                  Bearable
                </span>
            )}
        </span>
    )
}