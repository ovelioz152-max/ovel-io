import { j as jsxRuntimeExports, a as cn } from "./index-Du2f8b4d.js";
import { A as Avatar, a as AvatarImage, b as AvatarFallback } from "./avatar-BdobGQx4.js";
const sizeClasses = {
  sm: "w-8 h-8 text-xs",
  md: "w-10 h-10 text-sm",
  lg: "w-14 h-14 text-base",
  xl: "w-20 h-20 text-xl"
};
function getInitials(name) {
  if (!name) return "?";
  return name.split(" ").slice(0, 2).map((n) => n[0]).join("").toUpperCase();
}
function CreatorAvatar({
  src,
  name,
  className,
  size = "md"
}) {
  const initials = getInitials(name);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Avatar, { className: cn(sizeClasses[size], className), children: [
    src && /* @__PURE__ */ jsxRuntimeExports.jsx(AvatarImage, { src, alt: name ?? "Creator avatar" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(AvatarFallback, { className: "bg-primary/10 text-primary font-semibold font-display", children: initials })
  ] });
}
export {
  CreatorAvatar as C
};
