import { Heart, Wallet, Brain } from "lucide-react";

const footerLinks = [
  { label: "Home", href: "#hero" },
  { label: "Speaking", href: "#talks" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
  { label: "Privacy", href: "#" },
];

export function Footer() {
  const scrollToSection = (href: string) => {
    if (href === "#") return;
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="py-12 border-t border-border/50">
      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="flex items-center gap-6">
              <span className="font-serif text-lg font-semibold text-foreground">
                Bending the Baseline
              </span>
              <div className="flex items-center gap-2">
                <Heart className="h-4 w-4 text-primary/60" />
                <Wallet className="h-4 w-4 text-primary/60" />
                <Brain className="h-4 w-4 text-primary/60" />
              </div>
            </div>

            <nav className="flex flex-wrap items-center justify-center gap-6">
              {footerLinks.map((link) => (
                <button
                  key={link.label}
                  onClick={() => scrollToSection(link.href)}
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  {link.label}
                </button>
              ))}
            </nav>
          </div>

          <div className="mt-8 pt-8 border-t border-border/30 text-center">
            <p className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} Bending the Baseline. All rights
              reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

