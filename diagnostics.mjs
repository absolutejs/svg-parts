// Package-owned offline checks. Only static call metadata is inspected.
const targets = [{ from: "@absolutejs/svg-parts", name: "parseSvg" }];
function inspect(input, { absent, unknown }) {
  function svgParts(r) {
    validate(r, arg(r, 0), "SVG markup", nonblank);
    const markup = arg(r, 0);
    if (typeof markup === "string" && !/<svg(?:\s|\/?>)/i.test(markup))
      r.warnings.add("Confirm this fragment has an SVG root before rendering");
  }
  function validate(r, v, label, valid) {
    if (v === unknown) r.pending.add(label);
    else if (!valid(v)) r.errors.add("Provide " + label);
  }
  function arg(r, index, key) {
    return r.call.argumentLiteral
      ? r.call.argumentLiteral(index, key)
      : unknown;
  }
  const nonblank = (v) => typeof v === "string" && !!v.trim();
  svgParts(input);
}
export default {
  contract: 1,
  check(context) {
    if (!context.reviewSource)
      return [
        {
          id: "source",
          label: "svg-parts diagnostics",
          status: "skip",
          detail: "Use Doctor 0.147.0 or later for package source checks.",
        },
      ];
    return context.reviewSource(targets, inspect);
  },
};
