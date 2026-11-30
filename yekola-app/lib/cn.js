// Assemble des classes CSS en ignorant les valeurs vides.
// cn("a", condition && "b", undefined) -> "a b"
export function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}
