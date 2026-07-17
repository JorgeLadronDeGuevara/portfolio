import { ArrowRight } from "lucide-react";

type ButtonProps = {
  children: React.ReactNode;
  href: string;
  variant?: "primary" | "secondary";
};

export default function Button({
  children,
  href,
  variant = "primary",
}: ButtonProps) {
  const styles =
    variant === "primary"
      ? "bg-blue-600 text-white hover:bg-blue-500"
      : "border border-white/15 text-white hover:bg-white/10";

  return (
    <a
      href={href}
      className={`inline-flex items-center gap-2 rounded-xl px-6 py-4 text-sm font-bold transition ${styles}`}
    >
      {children}
      <ArrowRight size={18} />
    </a>
  );
}