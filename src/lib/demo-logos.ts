// Neutral placeholder marks for the LOCAL logo-strip preview (npm run dev:logos).
// They are made-up shapes labelled "לוגו לדוגמה" and resemble no real brand.
// Testimonials.astro uses them only when import.meta.env.DEV is true, so a
// production build never contains them.
const shapes = [
  '<circle cx="20" cy="20" r="13" fill="none" stroke="#6b7180" stroke-width="5"/>',
  '<rect x="8" y="8" width="24" height="24" fill="#6b7180"/>',
  '<path d="M20 6 34 34H6Z" fill="#6b7180"/>',
  '<rect x="6" y="8" width="7" height="24" fill="#6b7180"/><rect x="17" y="14" width="7" height="18" fill="#6b7180"/><rect x="28" y="4" width="7" height="28" fill="#6b7180"/>',
  '<path d="M6 20h28M20 6v28" stroke="#6b7180" stroke-width="6"/>',
  '<circle cx="14" cy="20" r="9" fill="#6b7180"/><circle cx="27" cy="20" r="9" fill="none" stroke="#6b7180" stroke-width="4"/>',
];
const labels = ["לוגו לדוגמה א", "לוגו לדוגמה ב", "לוגו לדוגמה ג", "לוגו לדוגמה ד", "לוגו לדוגמה ה", "לוגו לדוגמה ו"];

export const demoLogos = shapes.map((shape, i) => {
  const w = 150 + (i % 3) * 20;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="40" viewBox="0 0 ${w} 40"><g>${shape}</g><text x="${w - 4}" y="27" text-anchor="end" font-family="Arial, sans-serif" font-size="15" font-weight="700" fill="#6b7180" direction="rtl">${labels[i]}</text></svg>`;
  return { name: labels[i], logo: `data:image/svg+xml,${encodeURIComponent(svg)}`, width: w, height: 40 };
});
