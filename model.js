function compare(a, x, b, y, target) {
  if (
    ![a, b, x, y].every((i) => Number.isInteger(i) && i >= 0 && i <= 1e8) ||
    x > a ||
    y > b
  )
    return {
      error:
        "Enter whole counts up to 100 million. Purchases cannot exceed visitors.",
    };
  if (Math.min(x, y, a - x, b - y) < 10)
    return {
      error:
        "Too little data. Each group needs ten purchases and ten non-purchases.",
    };
  const p = x / a,
    q = y / b,
    d = q - p,
    m = 1.96 * Math.sqrt((p * (1 - p)) / a + (q * (1 - q)) / b);
  return {
    p,
    q,
    d,
    low: d - m,
    high: d + m,
    decision:
      d - m > target
        ? "Review for rollout"
        : d + m < 0
          ? "Conversion harm"
          : d + m < target
            ? "Below target"
            : "Inconclusive",
  };
}
if (typeof module !== "undefined") module.exports = { compare };
