// Parsed CMS > Contact Page content, for the header menu. Null if unavailable.
const API = (
  process.env.NODE_ENV === "development"
    ? process.env.NEXT_PUBLIC_API_DEV_URL
    : process.env.NEXT_PUBLIC_API_BASE_URL
)?.replace(/\/$/, "");

export async function getContactContent() {
  try {
    const res = await fetch(`${API}/cms-content/contact_page`, { next: { revalidate: 60 } });
    if (!res.ok) return null;
    const data = await res.json();
    let parsed = (Array.isArray(data) ? data[0] : data)?.json_content;
    if (typeof parsed === "string") parsed = JSON.parse(parsed);
    return parsed && typeof parsed === "object" ? parsed : null;
  } catch {
    return null;
  }
}
