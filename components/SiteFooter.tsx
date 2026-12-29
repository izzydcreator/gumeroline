import { Instagram, Mail, MessageCircle } from 'lucide-react';
import { brandConfig } from '@/lib/brand-config';

export default function SiteFooter() {
  const { whatsappNumber, whatsappMessage, email, instagramUrl } = brandConfig.contact;
  const whatsappHref = whatsappNumber
    ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage ?? '')}`
    : null;
  const emailHref = email
    ? `mailto:${email}?subject=${encodeURIComponent(`${brandConfig.name} enquiry`)}`
    : null;

  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <small className="site-footer-copyright">
          © {new Date().getFullYear()} {brandConfig.name}. All rights reserved.
        </small>
        <nav className="site-footer-socials" aria-label="Contact and social links">
          {whatsappHref && (
            <a href={whatsappHref} target="_blank" rel="noopener noreferrer" aria-label={`Chat with ${brandConfig.name} on WhatsApp`} title="WhatsApp">
              <MessageCircle aria-hidden="true" />
            </a>
          )}
          {emailHref && (
            <a href={emailHref} aria-label={`Email ${brandConfig.name}`} title="Email">
              <Mail aria-hidden="true" />
            </a>
          )}
          {instagramUrl ? (
            <a href={instagramUrl} target="_blank" rel="noopener noreferrer" aria-label={`${brandConfig.name} on Instagram`} title="Instagram">
              <Instagram aria-hidden="true" />
            </a>
          ) : (
            <a aria-label="Instagram link to be added" aria-disabled="true" title="Instagram link will be added when the store is purchased">
              <Instagram aria-hidden="true" />
            </a>
          )}
        </nav>
      </div>
    </footer>
  );
}
