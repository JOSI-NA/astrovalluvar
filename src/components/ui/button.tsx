import { cn } from "@/lib/utils";

const buttonVariants = ({
  variant = "default",
  size = "default",
}: {
  variant?: "default" | "outline" | "whatsapp" | "ghost";
  size?: "default" | "sm" | "lg";
}) => {
  const base = "inline-flex items-center justify-center rounded-[1rem] border text-sm font-semibold tracking-wide transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60 disabled:pointer-events-none disabled:opacity-50";
  const variants = {
    default: "border-transparent bg-primary text-primary-foreground hover:bg-[#c8a12f]",
    outline: "border-primary/40 bg-transparent text-primary hover:bg-primary/10",
    whatsapp: "border-transparent bg-[#25D366] text-white hover:bg-[#1fb857]",
    ghost: "border-transparent bg-transparent text-foreground hover:bg-white/5",
  } as const;
  const sizes = {
    default: "h-11 px-5",
    sm: "h-10 px-4 text-sm",
    lg: "h-12 px-6 text-base",
  } as const;

  return cn(base, variants[variant], sizes[size]);
};

function Button({
  className,
  variant = "default",
  size = "default",
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "default" | "outline" | "whatsapp" | "ghost";
  size?: "default" | "sm" | "lg";
}) {
  return <button className={cn(buttonVariants({ variant, size }), className)} {...props} />;
}

export { Button, buttonVariants };
