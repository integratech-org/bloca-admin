export const getInitials = (name: string): string => {
  const rgx = /(\p{L})\p{L}+/gu
  const matches = [...name.matchAll(rgx)]

  return (
    (matches.shift()?.[1] || "") + (matches.pop()?.[1] || "")
  ).toUpperCase()
}
