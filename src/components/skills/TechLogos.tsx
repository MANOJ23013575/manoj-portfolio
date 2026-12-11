import type { SkillLogoKey } from '../../config/skillsConfig';

export function TechLogo({ logo, size = 24 }: { logo: SkillLogoKey; size?: number }) {
  switch (logo) {
    case 'c':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
          <path d="M16 2 28 9v14l-12 7-12-7V9l12-7Z" fill="#00599C" />
          <path d="M16 2 28 9v14l-12 7V2Z" fill="#004482" />
          <path
            d="M21.5 19.6A7.2 7.2 0 1 1 21.5 12.4l-2.6 1.5a4.2 4.2 0 1 0 0 4.2l2.6 1.5Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'java':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
          <path
            d="M12.2 22.8s-1.2.7.9.9c2.5.3 3.8.3 6.6-.2 0 0 .7.5 1.8.9-6.3 2.7-14.3-.2-9.3-1.6ZM11.4 19.4s-1.4 1 .7 1.2c2.7.3 4.8.3 8.5-.4 0 0 .5.5 1.3.8-7.6 2.2-16 .2-10.5-1.6Z"
            fill="#5382A1"
          />
          <path
            d="M17.3 14c1.5 1.8-.4 3.4-.4 3.4s3.8-2 2.1-4.5c-1.7-2.4-2.9-3.6 3.9-7.6 0 0-10.7 2.7-5.6 8.7Z"
            fill="#E76F00"
          />
          <path
            d="M24.2 25.1s.9.7-1 1.3c-3.6 1.1-14.9 1.4-18 0-1.1-.5 1-1.2 1.7-1.3.7-.1 1.1-.1 1.1-.1-1.3-.9-8.3 1.8-3.6 2.5 13 2.1 23.6-.9 19.8-2.4Z"
            fill="#5382A1"
          />
          <path d="M12.9 16.4s-5.7 1.4-2 1.9c1.5.2 4.6.2 7.5-.1 2.3-.2 4.7-.7 4.7-.7l-.8.6c-3.4.9-10 .5-11.2-.2-.9-.5-.1-1.2 1.8-1.5Z" fill="#5382A1" />
          <path d="M16.1 4.2s3.1 3.1-3 7.8c-4.9 3.8-1.1 6 0 8.5-2.9-2.6-5-4.8-3.6-6.9 2.1-3.1 7.9-4.6 6.6-9.4Z" fill="#E76F00" />
        </svg>
      );

    case 'python':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
          <path
            d="M15.8 3.5c-6.3 0-5.9 2.7-5.9 2.7v2.8h6v.9H7.6S3.5 9.4 3.5 16s3.6 6.3 3.6 6.3h2.1v-3.1s-.1-3.6 3.5-3.6h6.1s3.4.1 3.4-3.3V6.9s.5-3.4-6.4-3.4Zm-3.3 2a1.1 1.1 0 1 1 0 2.2 1.1 1.1 0 0 1 0-2.2Z"
            fill="#3776AB"
          />
          <path
            d="M16.2 28.5c6.3 0 5.9-2.7 5.9-2.7V23h-6v-.9h8.3s4.1.5 4.1-6.1-3.6-6.3-3.6-6.3h-2.1v3.1s.1 3.6-3.5 3.6h-6.1s-3.4-.1-3.4 3.3v5.4s-.5 3.4 6.4 3.4Zm3.3-2a1.1 1.1 0 1 1 0-2.2 1.1 1.1 0 0 1 0 2.2Z"
            fill="#FFD43B"
          />
        </svg>
      );

    case 'javascript':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
          <rect x="3" y="3" width="26" height="26" rx="4" fill="#F7DF1E" />
          <path
            d="M17.8 24.4c0 1.8-.9 2.9-2.7 2.9-1.4 0-2.3-.7-2.8-1.6l1.9-1.1c.3.6.7.9 1.2.9.6 0 1-.3 1-1.3v-7h2.4v7.2Zm4.7 2.9c-2 0-3.3-.9-4-2.2l1.9-1.1c.5.8 1.2 1.4 2.2 1.4 1 0 1.6-.5 1.6-1.1 0-.8-.6-1.1-1.8-1.6l-.6-.3c-1.8-.7-3-1.7-3-3.7 0-1.8 1.4-3.2 3.6-3.2 1.6 0 2.7.5 3.5 1.9l-1.9 1.2c-.4-.8-.9-1.1-1.6-1.1s-1.2.4-1.2 1c0 .7.4 1 1.5 1.5l.6.3c2.1.9 3.3 1.8 3.3 3.9 0 2.2-1.7 3.4-4.1 3.4Z"
            fill="#1D1D1B"
          />
        </svg>
      );

    case 'html5':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
          <path d="M5 3h22l-2 22.5-9 2.5-9-2.5L5 3Z" fill="#E34F26" />
          <path d="M16 5v21.1l7.3-2L25 5H16Z" fill="#EF652A" />
          <path
            d="M16 14h-4.6l-.3-3.2H16V7.7H7.7l.9 9.5H16V14Zm0 8.2-3.4-.9-.2-2.4H9.3l.4 4.8 6.3 1.7v-3.2Z"
            fill="#EBEBEB"
          />
          <path d="M16 14v3.2h4.1l-.4 4.1-3.7 1v3.2l6.4-1.7.8-9.8H16Zm0-6.3v3.1h7.9l.3-3.1H16Z" fill="#FFFFFF" />
        </svg>
      );

    case 'css3':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
          <path d="M5 3h22l-2 22.5-9 2.5-9-2.5L5 3Z" fill="#1572B6" />
          <path d="M16 5v21.1l7.3-2L25 5H16Z" fill="#33A9DC" />
          <path d="M16 14H8.9l.3 3.2H16V14Zm0-6.3H8l.3 3.1H16V7.7Zm0 14.5-3.4-.9-.2-2.4H9.3l.4 4.8 6.3 1.7v-3.2Z" fill="#EBEBEB" />
          <path d="M20.3 14H16v3.2h4l-.4 4.1-3.6 1v3.2l6.4-1.7 1.1-13H16v3.2h4.3Z" fill="#FFFFFF" />
        </svg>
      );

    case 'react':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
          <circle cx="16" cy="16" r="2.7" fill="#61DAFB" />
          <g fill="none" stroke="#61DAFB" strokeWidth="1.5">
            <ellipse cx="16" cy="16" rx="12.5" ry="4.8" />
            <ellipse cx="16" cy="16" rx="12.5" ry="4.8" transform="rotate(60 16 16)" />
            <ellipse cx="16" cy="16" rx="12.5" ry="4.8" transform="rotate(120 16 16)" />
          </g>
        </svg>
      );

    case 'flutter':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
          <path d="M18.2 3 6.2 15l3.7 3.7L25.6 3h-7.4Z" fill="#47C5FB" />
          <path d="M18.1 14.4 11.7 20.8l3.7 3.8 3.7-3.7 6.5-6.5h-7.5Z" fill="#47C5FB" />
          <path d="m15.4 24.6 2.8 2.8h7.4l-6.5-6.5-3.7 3.7Z" fill="#00569E" />
          <path d="m11.7 20.8 3.7-3.7 3.7 3.7-3.7 3.8-3.7-3.8Z" fill="#00B5F8" />
        </svg>
      );

    case 'responsive':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
          <rect x="3" y="6" width="19" height="14" rx="2.2" fill="#0D9488" />
          <rect x="5" y="8" width="15" height="9" rx="1" fill="#F0FDFA" />
          <path d="M9.5 23h6" stroke="#0D9488" strokeWidth="2.4" strokeLinecap="round" />
          <rect x="19" y="12" width="10" height="15" rx="2" fill="#D65A24" />
          <rect x="20.7" y="14.2" width="6.6" height="10" rx="0.8" fill="#FFF7ED" />
          <circle cx="24" cy="25.5" r="0.8" fill="#FFF7ED" />
        </svg>
      );

    case 'springboot':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
          <path d="M16 3 27 9.5v13L16 29 5 22.5v-13L16 3Z" fill="#6DB33F" />
          <path
            d="M22.5 11.2c-2.8 0-8.6 1.5-10.3 6.2-.5 1.4.2 3.1 1.6 3.7 2.4 1 6.7-.3 8.1-4.8.7-2.2.9-3.9.6-5.1Z"
            fill="#FFFFFF"
          />
          <path d="M11 22c1.8-2.3 4.8-4.8 8.7-6.3" stroke="#6DB33F" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );

    case 'hibernate':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
          <path d="M10 4h11l-4 7.5H6L10 4Z" fill="#BCAE79" />
          <path d="M6 11.5h11l-4 8.5H2l4-8.5Z" fill="#59666C" />
          <path d="M15 20h11l-4 8H11l4-8Z" fill="#BCAE79" />
          <path d="M21 12.5h9l-4 7.5h-9l4-7.5Z" fill="#59666C" />
        </svg>
      );

    case 'restapi':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
          <rect x="3" y="5" width="26" height="22" rx="5" fill="#2563EB" />
          <path d="M9 12h14M9 16h10M9 20h14" stroke="#93C5FD" strokeWidth="2" strokeLinecap="round" />
          <circle cx="23" cy="16" r="2.3" fill="#FDE047" />
        </svg>
      );

    case 'json':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
          <rect x="3" y="3" width="26" height="26" rx="6" fill="#27272A" />
          <path
            d="M12.5 9c-1.8 0-2.5.9-2.5 2.4v2.3c0 1.1-.6 1.7-1.6 1.9v.8c1 .2 1.6.8 1.6 1.9v2.3c0 1.5.7 2.4 2.5 2.4m7-14c1.8 0 2.5.9 2.5 2.4v2.3c0 1.1.6 1.7 1.6 1.9v.8c-1 .2-1.6.8-1.6 1.9v2.3c0 1.5-.7 2.4-2.5 2.4"
            fill="none"
            stroke="#F59E0B"
            strokeWidth="2.3"
            strokeLinecap="round"
          />
          <circle cx="16" cy="16" r="1.8" fill="#F8EBDD" />
        </svg>
      );

    case 'sql':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
          <ellipse cx="16" cy="7.5" rx="10" ry="3.8" fill="#38BDF8" />
          <path d="M6 7.5v16c0 2.1 4.5 3.8 10 3.8s10-1.7 10-3.8v-16" fill="#0284C7" />
          <ellipse cx="16" cy="7.5" rx="10" ry="3.8" fill="#7DD3FC" />
          <path d="M6 13.5c0 2.1 4.5 3.8 10 3.8s10-1.7 10-3.8M6 19c0 2.1 4.5 3.8 10 3.8s10-1.7 10-3.8" fill="none" stroke="#E0F2FE" strokeWidth="1.4" />
        </svg>
      );

    case 'mysql':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
          <rect x="3" y="3" width="26" height="26" rx="6" fill="#00758F" />
          <path
            d="M7.5 20.5c2.2-5 5.4-8.8 10.5-9.5 2.2-.3 4.3.7 5.2 2.4-2 .4-3.7 1.7-4.5 3.6 1.8.4 3.5 1.3 4.8 2.6-2-.3-4 .1-5.8 1-1.3-.9-2.8-1-4.3-.4-1.7.6-3.7.7-5.9.3Z"
            fill="#F29111"
          />
        </svg>
      );

    case 'firebase':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
          <path d="m6.5 23.8 3.6-19c.2-.8 1.2-1 1.6-.3l3.6 6.8-8.8 12.5Z" fill="#FFA000" />
          <path d="m6.5 23.8 13-13c.5-.5 1.4-.3 1.6.4l4.4 12.6-9.5 5.3-9.5-5.3Z" fill="#FFCA28" />
          <path d="m6.5 23.8 9.2-9 3.6-3.5-3.4-6.4-9.4 18.9Z" fill="#F57C00" opacity="0.65" />
        </svg>
      );

    case 'mongodb':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
          <path d="M16 3c0 0-6.8 6.4-6.8 13.7 0 5.4 3.8 9.1 6.1 10.2l.7 2.6.7-2.6c2.3-1.1 6.1-4.8 6.1-10.2C22.8 9.4 16 3 16 3Z" fill="#47A248" />
          <path d="M16 3v23.9c2.3-1.1 6.1-4.8 6.1-10.2C22.1 9.4 16 3 16 3Z" fill="#3F8E40" />
          <path d="M16 14v12.5" stroke="#B6E1B7" strokeWidth="1.3" strokeLinecap="round" />
        </svg>
      );

    case 'vscode':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
          <path d="M22.5 3.5 11.5 14 6.2 9.9 4 11.1v9.8l2.2 1.2 5.3-4.1 11 10.5 5.5-2.6V6.1l-5.5-2.6Z" fill="#007ACC" />
          <path d="m22.5 9.2-8.2 6.8 8.2 6.8V9.2Z" fill="#1F9CF0" />
          <path d="m22.5 3.5 5.5 2.6v19.8l-5.5 2.6V3.5Z" fill="#0065A9" />
        </svg>
      );

    case 'git':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
          <rect x="6" y="6" width="20" height="20" rx="3" transform="rotate(45 16 16)" fill="#F05032" />
          <path d="M12.5 9.5 16 13v9M16 13l4.2 4.2" stroke="#FFFFFF" strokeWidth="2.1" strokeLinecap="round" />
          <circle cx="16" cy="13" r="2" fill="#FFFFFF" />
          <circle cx="16" cy="22" r="2" fill="#FFFFFF" />
          <circle cx="20.4" cy="17.4" r="2" fill="#FFFFFF" />
        </svg>
      );

    case 'github':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
          <circle cx="16" cy="16" r="13" fill="#181717" />
          <path
            d="M16 7.5c-4.9 0-8.8 3.9-8.8 8.8 0 3.9 2.5 7.2 6 8.4.4.1.6-.2.6-.4v-1.6c-2.4.5-2.9-1-2.9-1-.4-1-1-1.3-1-1.3-.8-.5.1-.5.1-.5.9.1 1.4.9 1.4.9.8 1.4 2.1 1 2.6.8.1-.6.3-1 .6-1.2-1.9-.2-4-1-4-4.3 0-1 .3-1.8.9-2.4-.1-.2-.4-1.1.1-2.3 0 0 .7-.2 2.4.9a8.3 8.3 0 0 1 4.4 0c1.7-1.1 2.4-.9 2.4-.9.5 1.2.2 2.1.1 2.3.6.6.9 1.4.9 2.4 0 3.3-2.1 4.1-4 4.3.3.3.6.8.6 1.7v2.5c0 .2.2.5.6.4 3.5-1.2 6-4.5 6-8.4 0-4.9-3.9-8.8-8.8-8.8Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'docker':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
          <path
            d="M18 11h3v3h-3v-3Zm-4 0h3v3h-3v-3Zm-4 0h3v3h-3v-3Zm4-4h3v3h-3V7Zm4 0h3v3h-3V7ZM4 15.5h20.5s1.4-2 2.9-1.5c.8.3.9 1.7.4 2.8 1.1.5 1.7 1.3 1.4 2.2-.3.9-1.3 1.3-2.5 1.3-1.4 2.8-4.8 4.9-9.5 4.9-6.6 0-11.2-3.4-13.2-9.7Z"
            fill="#2496ED"
          />
        </svg>
      );

    case 'figma':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
          <path d="M11.5 11.5A3.75 3.75 0 0 1 11.5 4H16v7.5h-4.5Z" fill="#F24E1E" />
          <path d="M16 4h4.5a3.75 3.75 0 0 1 0 7.5H16V4Z" fill="#FF7262" />
          <path d="M16 11.5h4.5a3.75 3.75 0 1 1 0 7.5H16v-7.5Z" fill="#1ABCFE" />
          <path d="M7.75 15.25A3.75 3.75 0 0 1 11.5 11.5H16V19h-4.5a3.75 3.75 0 0 1-3.75-3.75Z" fill="#A259FF" />
          <path d="M7.75 22.75A3.75 3.75 0 0 1 11.5 19H16v3.75a3.75 3.75 0 1 1-8.25 0Z" fill="#0ACF83" />
        </svg>
      );

    case 'stitch':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
          <rect x="3" y="3" width="26" height="26" rx="7" fill="#1E293B" />
          <path d="M9 11c3.5-4 10.5 4 14 0" fill="none" stroke="#4285F4" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M9 16.5c3.5-4 10.5 4 14 0" fill="none" stroke="#34A853" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M9 22c3.5-4 10.5 4 14 0" fill="none" stroke="#EA4335" strokeWidth="2.6" strokeLinecap="round" />
        </svg>
      );

    case 'uiux':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
          <rect x="4" y="4" width="24" height="24" rx="6" fill="#D65A24" />
          <rect x="8.5" y="9" width="6.5" height="6.5" rx="1.5" fill="#FFF7ED" />
          <circle cx="20.5" cy="12.2" r="3.2" fill="#FDE68A" />
          <rect x="8.5" y="18.5" width="15" height="4.5" rx="2" fill="#FFF7ED" />
        </svg>
      );

    case 'wireframing':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
          <rect x="4" y="5" width="24" height="22" rx="3" fill="#334155" stroke="#94A3B8" strokeWidth="1.5" />
          <path d="M4 11h24M12 11v16" stroke="#94A3B8" strokeWidth="1.5" />
          <rect x="15" y="14" width="10" height="4" rx="1" fill="#38BDF8" />
          <rect x="15" y="20" width="6" height="4" rx="1" fill="#F59E0B" />
        </svg>
      );

    case 'prototyping':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
          <rect x="4" y="6" width="10" height="12" rx="2" fill="#8B5CF6" />
          <rect x="18" y="14" width="10" height="12" rx="2" fill="#10B981" />
          <path d="M14 12c3.5 0 1.5 8 4 8" fill="none" stroke="#FBBF24" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="14" cy="12" r="1.8" fill="#FBBF24" />
          <circle cx="18" cy="20" r="1.8" fill="#FBBF24" />
        </svg>
      );

    case 'antigravity':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
          <rect x="3" y="3" width="26" height="26" rx="7" fill="#0F172A" />
          <path d="M16 6.5 23.5 23h-3.4l-4.1-9.4L11.9 23H8.5L16 6.5Z" fill="#38BDF8" />
          <path d="M11 20.5c3.2-2.8 6.8-2.8 10 0" fill="none" stroke="#F59E0B" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );

    case 'prompt':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
          <rect x="3" y="4" width="26" height="24" rx="6" fill="#065F46" />
          <path d="m9 12 4.5 4L9 20m6.5 0H23" stroke="#A7F3D0" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'aicode':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
          <rect x="3" y="4" width="26" height="24" rx="6" fill="#1D4ED8" />
          <path d="M11.5 11.5 7 16l4.5 4.5M20.5 11.5 25 16l-4.5 4.5" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="m16 9 1.3 4.2L21.5 14l-4.2 1.3L16 19.5l-1.3-4.2L10.5 14l4.2-1.3L16 9Z" fill="#FDE047" />
        </svg>
      );

    case 'aiintegration':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
          <circle cx="9" cy="16" r="4" fill="#F97316" />
          <circle cx="23" cy="9" r="4" fill="#38BDF8" />
          <circle cx="23" cy="23" r="4" fill="#22C55E" />
          <path d="M12.6 14.3 19.4 10.7m-6.8 7 6.8 3.6" stroke="#C9A66B" strokeWidth="2.1" strokeLinecap="round" />
        </svg>
      );

    case 'arduino':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
          <rect x="2" y="5" width="28" height="22" rx="11" fill="#00979D" />
          <circle cx="11" cy="16" r="4.5" fill="none" stroke="#FFFFFF" strokeWidth="2.3" />
          <circle cx="21" cy="16" r="4.5" fill="none" stroke="#FFFFFF" strokeWidth="2.3" />
          <path d="M9.4 16h3.2M19.4 16h3.2M21 14.4v3.2" stroke="#FFFFFF" strokeWidth="1.9" strokeLinecap="round" />
        </svg>
      );

    case 'esp32':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
          <rect x="7" y="7" width="18" height="18" rx="3" fill="#B91C1C" />
          <rect x="11" y="11" width="10" height="10" rx="1.5" fill="#1E293B" />
          <path d="M11 3v4M16 3v4M21 3v4M11 25v4M16 25v4M21 25v4M3 11h4M3 16h4M3 21h4M25 11h4M25 16h4M25 21h4" stroke="#C9A66B" strokeWidth="2" strokeLinecap="round" />
          <path d="M13.5 16.5a3.5 3.5 0 0 1 5 0" fill="none" stroke="#38BDF8" strokeWidth="1.7" strokeLinecap="round" />
          <circle cx="16" cy="18.2" r="1" fill="#38BDF8" />
        </svg>
      );

    case 'oop':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
          <rect x="4" y="4" width="10" height="10" rx="2.5" fill="#D97706" />
          <rect x="18" y="4" width="10" height="10" rx="2.5" fill="#059669" />
          <rect x="11" y="18" width="10" height="10" rx="2.5" fill="#2563EB" />
          <path d="M9 14v4h14v-4" fill="none" stroke="#C9A66B" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    case 'debugging':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
          <rect x="4" y="4" width="24" height="24" rx="6" fill="#065F46" />
          <ellipse cx="16" cy="17" rx="5" ry="6" fill="#F97316" />
          <circle cx="16" cy="10.5" r="2.8" fill="#FDE047" />
          <path d="M8.5 13.5 11.5 15M8 18h3M9 22.5l2.5-1.5M23.5 13.5 20.5 15M24 18h-3M23 22.5l-2.5-1.5" stroke="#FFF7ED" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );

    case 'db_fundamentals':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
          <rect x="4" y="5" width="24" height="22" rx="4" fill="#1E3A2F" stroke="#C9A66B" strokeWidth="1.5" />
          <path d="M9 12h14M9 17h14M9 22h9" stroke="#7DD3FC" strokeWidth="2" strokeLinecap="round" />
          <circle cx="22.5" cy="22" r="2.2" fill="#4ADE80" />
        </svg>
      );

    case 'iot':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
          <circle cx="16" cy="16" r="13" fill="#0F2E23" stroke="#C9A66B" strokeWidth="1.4" />
          <path d="M9.5 14a9.2 9.2 0 0 1 13 0M12 17.2a5.8 5.8 0 0 1 8 0" fill="none" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" />
          <circle cx="16" cy="21" r="2.3" fill="#F59E0B" />
        </svg>
      );

    case 'embedded':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
          <rect x="8" y="8" width="16" height="16" rx="3" fill="#065F46" stroke="#C9A66B" strokeWidth="1.6" />
          <rect x="12" y="12" width="8" height="8" rx="1.5" fill="#1E293B" />
          <path d="M12 4v4M20 4v4M12 24v4M20 24v4M4 12h4M4 20h4M24 12h4M24 20h4" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    case 'eee':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
          <rect x="3" y="4" width="26" height="24" rx="6" fill="#70492F" />
          <path d="M17.5 7 10 17.5h6l-1.5 7.5 7.5-10.5h-6L17.5 7Z" fill="#FDE047" />
        </svg>
      );
  }
}
