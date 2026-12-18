import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { whatsappLink } from "@/lib/business";

/** Opens WhatsApp with a pre-filled order message; shows "coming soon" until a number is configured. */
export function WhatsAppButton({
  message,
  label,
  disabled,
}: {
  message: string;
  label: string;
  disabled?: boolean;
}) {
  const href = whatsappLink(message);
  if (!href) {
    return (
      <Button size="lg" disabled>
        <MessageCircle className="mr-1 h-4 w-4" /> Jald shuru · Coming soon
      </Button>
    );
  }
  return (
    <Button asChild size="lg" className={disabled ? "pointer-events-none opacity-50" : undefined}>
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-disabled={disabled}
        onClick={(e) => {
          if (disabled) e.preventDefault();
        }}
      >
        <MessageCircle className="mr-1 h-4 w-4" /> {label}
      </a>
    </Button>
  );
}
