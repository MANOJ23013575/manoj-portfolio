import { ArrowUpRight, Globe, Instagram } from 'lucide-react';
import { M2V_BRAND } from '../../config/contactConfig';

export function M2VTeamPanel() {
  return (
    <div className="m2v-brand-bar" aria-label="M2V Technology">
      <div className="m2v-brand-identity">
        <span className="m2v-logo-badge">
          <img
            src={M2V_BRAND.logoSrc}
            alt="M2V Technology logo"
            className="m2v-logo-img"
            draggable={false}
          />
        </span>
        <span className="m2v-brand-name">{M2V_BRAND.name}</span>
      </div>

      <div className="m2v-brand-links">
        {M2V_BRAND.links.map((link) => (
          <a
            key={link.id}
            href={link.href}
            target="_blank"
            rel="noreferrer noopener"
            className="m2v-ext-link"
          >
            {link.id === 'website' ? (
              <Globe size={13} aria-hidden="true" />
            ) : (
              <Instagram size={13} aria-hidden="true" />
            )}
            <span>{link.label}</span>
            <ArrowUpRight size={11} aria-hidden="true" />
          </a>
        ))}
      </div>
    </div>
  );
}
