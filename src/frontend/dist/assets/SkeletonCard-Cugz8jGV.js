import { c as createLucideIcon, j as jsxRuntimeExports, a as cn } from "./index-Du2f8b4d.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "m21 21-4.34-4.34", key: "14j7rj" }],
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }]
];
const Search = createLucideIcon("search", __iconNode);
function SkeletonCard({ className }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: cn("card-elevated overflow-hidden", className),
      "aria-hidden": "true",
      "data-ocid": "skeleton-card",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "skeleton aspect-[16/9] rounded-none" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 space-y-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "skeleton h-5 w-20 rounded-full" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "skeleton-text w-full" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "skeleton-text w-3/4" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "skeleton-text w-full opacity-60" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "skeleton-text w-2/3 opacity-60" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between pt-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "skeleton h-6 w-16 rounded" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "skeleton h-8 w-20 rounded-lg" })
          ] })
        ] })
      ]
    }
  );
}
function SkeletonGrid({ count = 4, className }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: cn(
        "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4",
        className
      ),
      children: Array.from({ length: count }, (_, i) => `skeleton-${i}`).map((key) => /* @__PURE__ */ jsxRuntimeExports.jsx(SkeletonCard, {}, key))
    }
  );
}
export {
  Search as S,
  SkeletonGrid as a
};
