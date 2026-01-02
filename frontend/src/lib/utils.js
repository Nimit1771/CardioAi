// simple className join helper used by NavBar
export function cn(...parts) {
  return parts.filter(Boolean).join(" ");
}
