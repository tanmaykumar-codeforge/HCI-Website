// Returns "" for an empty or bare "#" link, so callers can skip the <a> instead of linking nowhere.
export const realHref = (value) => {
  const href = String(value ?? "").trim();
  return href === "#" ? "" : href;
};
