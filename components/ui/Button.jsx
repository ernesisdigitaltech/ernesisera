import Link from "next/link";

export default function Button({ href, children, variant = "primary", className = "", ...props }) {
  const baseStyle = "inline-flex items-center justify-center px-6 py-3 rounded-xl font-semibold transition-all duration-300 transform active:scale-95";
  
  const variants = {
    primary: "bg-primary text-white shadow-glow hover:bg-indigo-700 hover:-translate-y-0.5",
    accent: "bg-accent text-ink shadow-glow-accent hover:bg-lime-400 hover:-translate-y-0.5",
    outline: "border-2 border-primary text-primary hover:bg-primary hover:text-white",
    ghost: "text-slate-600 hover:text-primary hover:bg-primary/5",
  };

  const combinedClass = `${baseStyle} ${variants[variant]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={combinedClass} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <button className={combinedClass} {...props}>
      {children}
    </button>
  );
}