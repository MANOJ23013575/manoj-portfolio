import type { ProjectTechLogoKey } from '../../config/projectsConfig';
import { TechLogo } from '../skills/TechLogos';

export function ProjectTechLogo({
  logo,
  size = 20,
}: {
  logo: ProjectTechLogoKey;
  size?: number;
}) {
  if (logo === 'vision') {
    return (
      <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
        <rect x="2.5" y="4.5" width="27" height="23" rx="6" fill="#0F2C22" stroke="#C9A66B" strokeWidth="1.6" />
        <circle cx="16" cy="16" r="6.2" fill="#082E20" stroke="#38BDF8" strokeWidth="2" />
        <circle cx="16" cy="16" r="2.4" fill="#F59E0B" />
        <path
          d="M6.5 10.5V8.5h2M23.5 8.5h2v2M6.5 21.5v2h2M23.5 23.5h2v-2"
          stroke="#C9A66B"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  return <TechLogo logo={logo} size={size} />;
}
