/* The packages' diagrams are drawn 1232 wide with a corner of 24, on a full-bleed ground: the site cuts them on that
   same corner at any size. The two percentages (of the width, of the height) make a round corner, not an oval one. */
const CORNER = (24 / 1232) * 100;
export const figureRadius = (width: number, height: number) =>
  `${CORNER.toFixed(3)}% / ${((CORNER * width) / height).toFixed(3)}%`;
