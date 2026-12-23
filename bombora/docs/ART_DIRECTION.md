# Art direction

**Late afternoon at a dark headland, offshore wind, glassy faces.** The water and the light carry the picture. The surfer is a readable shape in front of them.

## Light and color

- The sun is low, 12.5° up and nearly straight down the line, so the rider travels into the sun path and the face is lit from behind.
- Water: deep teal, brighter near the crest where light comes through the thin lip.
- Sky: warm at the horizon, cooler overhead. Fog takes the sky color in the same direction, so sea and sky meet without a line.
- Foam is warm white in light and grey violet in shade. It is never pure white.
- One accent, amber (`#FFB36B`), marks points and the primary button. Coral marks a wipeout and the closeout zone.

## The wave

- One continuous sheet runs from the back, over the crest, out along the lip, back inside the tube, down the face and into the trough. There are no joins to hide.
- The lip follows a ballistic arc and lands as whitewater. Behind the break the wave collapses into rolling foam.
- Foam streaks stretch up the face, as water is drawn up into the lip.

## Motion

- Chase camera behind and above, looking down the line. It widens with speed and rolls a little with a carve while the horizon stays calm.
- First person inside the barrel, with a dark edge. The exit stays bright so there is always somewhere to aim.
- Big airs slow down for a moment. Wipeouts detach the camera.
- `prefers-reduced-motion` removes shake, speed widening and slow motion.

## Rider

Black wetsuit, off-white board, one painted red stripe, no logos. A skinned figure posed by inverse kinematics from physics: lean, crouch, compression on a pump, arms for balance. A soft blob shadow in the water shader ties the board to the face.

## Interface

System fonts, DOM and CSS. Numbers are large, labels small. The center stays clear apart from short callouts. Text sits on shadows and gradients, and `backdrop-filter` is not used.

## What each tier keeps

| | High | Mid | Low | Potato |
|---|---|---|---|---|
| Swell waves summed | 8 | 6 | 4 | 4 |
| Chop normals | per pixel | per pixel | per vertex | per vertex |
| Sky reflection | 256 px cube | 128 px cube | analytic | analytic |
| Tone and edges | ACES, FXAA, bloom | ACES, FXAA | ACES in material, MSAA | MSAA only |
| Surfer material | Standard | Standard | Lambert | Lambert |

Avoid: outlines, toy colors, lens effects, film grain, depth of field.
