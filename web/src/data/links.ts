// Social media profiles and the donation link, in one place.
// Paste a profile address into `url` and it goes live in the header "Follow" menu, the phone menu and the footer
// on the next build. While `url` is empty, the item shows as "Coming soon" and isn't clickable.
export type Social = { id: "xhs" | "instagram" | "facebook"; url: string };
export const SOCIAL: Social[] = [
  { id: "xhs", url: "" },        // 小红书 / RedNote (Xiaohongshu), e.g. https://www.xiaohongshu.com/user/profile/…
  { id: "instagram", url: "" },  // e.g. https://www.instagram.com/pathforwardedu/
  { id: "facebook", url: "https://www.facebook.com/people/PathForward/61597756163393/" }
];

// Donation page (for example an HCB, Ko-fi or PayPal donation link). Empty = the Support page says donations are being set up.
export const DONATE_URL = "";

// Sponsorship and donation questions go to the whole team
export const TEAM_EMAILS = ["yliupathforwardchina@gmail.com", "ldopathforwardvn@gmail.com", "xgongpathforwardchina@gmail.com"];

// Small icons (24 × 24). Instagram and Facebook are drawn with currentColor; 小红书 uses its official logo
// from public/brand/xiaohongshu.svg (the app icon, rounded).
const XHS_LOGO = `${import.meta.env.BASE_URL.replace(/\/?$/, "/")}brand/xiaohongshu.svg`;
export const SOCIAL_ICON: Record<Social["id"], string> = {
  xhs: `<image href="${XHS_LOGO}" x="1.5" y="1.5" width="21" height="21"/>`,
  instagram: '<rect x="3" y="3" width="18" height="18" rx="5.5" fill="none" stroke="currentColor" stroke-width="1.9"/><circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" stroke-width="1.9"/><circle cx="17.4" cy="6.6" r="1.2" fill="currentColor"/>',
  facebook: '<circle cx="12" cy="12" r="9.5" fill="currentColor"/><path d="M13.3 20.6v-6.4h2.2l.35-2.6H13.3V10c0-.75.25-1.3 1.3-1.3h1.35V6.4c-.25 0-1-.1-1.95-.1-1.95 0-3.25 1.2-3.25 3.35v1.95H8.6v2.6h2.15v6.4z" fill="#fff"/>'
};
