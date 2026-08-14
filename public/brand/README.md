# Brand assets

## `zeni-mark.png`

This is the transparent master mark supplied for the product. Keep the file
name stable because it is used by the shared React logo component, the initial
HTML loading screen, the favicon, and the web app manifest.

`src/components/brand/ZeniMark.tsx` applies the PNG as a CSS mask. That keeps
the exact supplied silhouette while allowing each surface to recolour it with
`currentColor` for light and dark backgrounds.
