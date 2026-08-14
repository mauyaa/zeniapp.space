# Brand assets

## zeni-mark

Drop the master logo file here as **`zeni-mark.svg`** (preferred) or
`zeni-mark.png` at 512×512 with a transparent background.

Once the file is present, point `src/components/brand/ZeniMark.tsx` at it. Until
then that component draws a vector reconstruction of the mark, which is a close
stand-in but is not the original artwork.

Prefer SVG: it stays sharp at every size, recolours with `currentColor`, and is
a fraction of the weight of a PNG at the sizes used in the nav and on the
auth screens.
