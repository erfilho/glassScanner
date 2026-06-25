export function parseGlassLabel(text: string) {
  const sizeRegex = /(\d+)\s*x\s*(\d+)/i;

  const colorRegex = /(INCOLOR|VERDE|FUME|BRONZE)\s*(\d+)MM/i;

  const sizeMatch = text.match(sizeRegex);

  const colorMatch = text.match(colorRegex);

  if (!sizeMatch || !colorMatch) {
    return null;
  }

  return {
    width: Number(sizeMatch[1]),
    height: Number(sizeMatch[2]),

    color: colorMatch[1],

    thickness: Number(colorMatch[2]),
  };
}
