// Small fetch client for public pages (get and post only).
// utils/api.js (axios + cookies + CMS logic) stays for the CMS.
const BASE_URL =
  process.env.NODE_ENV === "development"
    ? process.env.NEXT_PUBLIC_API_DEV_URL
    : process.env.NEXT_PUBLIC_API_BASE_URL;

async function request(path, { params, body, method = "GET" } = {}) {
  let url = `${BASE_URL}${path}`;
  const query = new URLSearchParams(
    Object.entries(params || {}).filter(([, value]) => value != null)
  ).toString();
  if (query) url += `${url.includes("?") ? "&" : "?"}${query}`;

  const options = { method, credentials: "include" };
  if (body !== undefined) {
    const isForm = typeof FormData !== "undefined" && body instanceof FormData;
    options.body = isForm ? body : JSON.stringify(body);
    if (!isForm) options.headers = { "Content-Type": "application/json" };
  }

  const response = await fetch(url, options);
  const text = await response.text();
  let data = text;
  try {
    data = JSON.parse(text);
  } catch {
    // not JSON: keep the text, as axios does
  }
  if (!response.ok) {
    const error = new Error(`Request failed with status code ${response.status}`);
    error.response = { status: response.status, data };
    throw error;
  }
  return { data, status: response.status };
}

const publicApi = {
  get: (path, config) => request(path, config),
  post: (path, body) => request(path, { method: "POST", body }),
};
export default publicApi;
