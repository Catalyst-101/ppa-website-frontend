const paths = {
  phone: <path d="M6.6 2.5 9.8 5.7 8 8.2c1.5 3 3.1 4.6 6.1 6.1l2.5-1.8 3.2 3.2-1.7 3.8c-.4.8-1.3 1.2-2.2 1-7.5-1.6-12.8-6.9-14.4-14.4-.2-.9.2-1.8 1-2.2z" />,
  email: <><rect x="2" y="4" width="20" height="16" rx="2" /><path d="m3 6 9 7 9-7" /></>,
  facebook: <path d="M14.5 21v-8h2.7l.5-3.4h-3.2V7.5c0-1 .4-1.5 1.6-1.5H18V3a24 24 0 0 0-2.6-.2c-2.6 0-4.4 1.6-4.4 4.5v2.3H8V13h3v8z" />,
  instagram: <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r=".7" fill="currentColor" stroke="none" /></>,
  tiktok: <path d="M14 3v11.3a3.6 3.6 0 1 1-3-3.55v3.3a.6.6 0 1 0 .5.6V3h2.5c.3 2.8 2 4.5 5 4.7v2.9c-2.1-.1-3.8-.8-5-2z" />,
  linkedin: <><rect x="2" y="2" width="20" height="20" rx="2" /><path d="M7 10v8m0-11v.1M11 18v-8m0 3a3 3 0 0 1 6 0v5" /></>,
  whatsapp: <><path d="M20.3 11.8a8.3 8.3 0 0 1-12.1 7.3L3 20.5l1.4-5.1a8.3 8.3 0 1 1 15.9-3.6Z" /><path d="M8.1 8.2c-.6.3-.8 1-.6 1.7.8 2.5 3.3 5 5.8 5.8.7.2 1.4 0 1.7-.6l.4-.9-2.2-1.1-.8.8a7.5 7.5 0 0 1-2.3-2.3l.8-.8-1.1-2.2z" /></>,
  arrowUp: <path d="m12 19 0-14m-6 6 6-6 6 6" />,
};

export default function ContactIcon({ name, className = "" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill={name === "facebook" || name === "tiktok" ? "currentColor" : "none"} stroke={name === "facebook" || name === "tiktok" ? "none" : "currentColor"} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[name]}
    </svg>
  );
}
