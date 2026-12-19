import { contactLinks, siteConfig } from "@/config/site";
import { WhatsAppIcon } from "@/components/ui/icons";
import { cn } from "@/utils/cn";

/** Round WhatsApp shortcut for the header, so travellers can message Karma from any page. */
export function WhatsAppLink({ onDark = false }: { onDark?: boolean }) {
  return (
    <a
      href={contactLinks.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat with ${siteConfig.contact.name} on WhatsApp (opens in a new tab)`}
      title="Chat on WhatsApp"
      className={cn(
        "flex size-11 items-center justify-center rounded-full transition-colors",
        onDark
          ? "text-white ring-1 ring-white/40 hover:bg-white/15 focus-visible:outline-white"
          : "text-forest-700 ring-1 ring-sand-300 hover:bg-sand-100",
      )}
    >
      <WhatsAppIcon className="size-5" />
    </a>
  );
}
