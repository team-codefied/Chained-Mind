import { ArrowUpRight } from "lucide-react";
import { BUY_URL } from "@/lib/site";

type Variant = "solid" | "ghost" | "light" | "dark";

const styles: Record<Variant, string> = {
  solid: "btn btn-solid",
  ghost: "btn btn-ghost",
  dark: "btn border-midnight bg-midnight text-ivory hover:bg-teal hover:border-teal",
  light: "btn border-midnight text-midnight hover:bg-midnight hover:text-ivory hover:border-midnight",
};

export function BuyButton({ className = "", variant = "solid", label = "Buy on Amazon" }: { className?: string; variant?: Variant; label?: string }) {
  return (
    <a href={BUY_URL} target="_blank" rel="noopener noreferrer" className={`${styles[variant]} ${className}`}>
      {label} <ArrowUpRight size={16} />
    </a>
  );
}
