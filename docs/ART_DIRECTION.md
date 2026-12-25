# Art direction

**A surf contest on a loud holiday: packed beaches, clear bright water, glassy faces.** Round 9 changed the beaches, the barrel and the interface. Its section at the end wins over what stands above it.

The first beach: The water and the light carry the picture. The surfer stands out in front of them in a coral top over dark shorts.

## Light and color

- The sun is 19° up and 24° to seaward of the line, so the lip is lit from behind and the beachfront from the front.
- Water: turquoise where light comes through the lip, teal in the shade, never black.
- Sky: blue overhead, warm gold low down toward the sun. Fog takes the sky color in the same direction, so sea and sky meet without a line.
- Foam is near white in light and blue grey in shade. It stays the brightest thing near the rider.
- One accent, amber (`#FFB36B`), marks points and the primary button. Coral marks a wipeout and the closeout zone. Teal marks the lip on the pump meter.

## The beach

- From the sea inward: moving surf line, wet sand, dry sand with umbrellas and lifeguard towers, sea wall, boardwalk, palms, pastel stepped hotels, beachfront towers, and a hazy skyline. A pier stands out toward the wave.
- It is on the left, the side the wave runs toward, and never behind the lip or the foam. Haze and distance keep its contrast below the rider's.
- Props stand still along the shore, so they pass as the rider travels. The whole beach comes closer at the speed of the wave, from 150 m to never less than 88 m, and is far away again after the cut to the next wave.
- Props repeat every 2.4 km. They change places 300 m behind the camera and grow out of the haze at the far end.
- One mesh, one draw call, no textures. Sunlight is baked into the colors, windows are drawn from wall coordinates, and palms sway in the vertex shader. Low and potato have fewer props.
- Everything is invented: no real hotel, tower or logo.

## The wave

- One continuous sheet runs from the back, over the crest, out along the lip, back inside the tube, down the face and into the trough. There are no joins to hide.
- The lip follows a ballistic arc and lands as whitewater. Behind the break the wave collapses into rolling foam.
- The edge of the lip is torn: a narrow curtain of threads wraps it and falls off it, on every tier. The mesh always has a row on the tip, so a coarse wave does not fold.
- Foam streaks stretch up the face, as water is drawn up into the lip.

## Motion

- Chase camera behind and above, looking down the line. It widens with speed and rolls a little with a carve while the horizon stays calm.
- First person inside the barrel, with a dark edge. The exit stays bright so there is always somewhere to aim.
- Moves push back: a jump in field of view for a clean lip, late drop or barrel exit, a short tilt for a snap or carve, and spray scaled by the combo.
- Big airs slow down for a moment. Wipeouts detach the camera.
- `prefers-reduced-motion` removes shake, tilt, speed widening, jumps in field of view and slow motion.

## Rider

Coral short-sleeved top over dark shorts, off-white board, one painted red stripe, no logos. A skinned figure posed by inverse kinematics from physics: lean, crouch, compression on a pump, arms for balance. A soft blob shadow in the water shader ties the board to the face.

## Interface

System fonts, DOM and CSS. Numbers are large, labels small. On touch, the buttons sit in the two lower corners. The center stays clear apart from the pump meter. Callouts sit in the sky on the left. Every readout sits on a dark plate that keeps text above 4.5:1 even over white foam.

## What each tier keeps

| | High | Mid | Low | Potato |
|---|---|---|---|---|
| Swell waves summed | 8 | 6 | 4 | 4 |
| Chop normals | per pixel | per pixel | per vertex | per vertex |
| Sky reflection | 256 px cube | 128 px cube | analytic | analytic |
| Tone and edges | ACES, FXAA, bloom | ACES, FXAA | ACES in material, MSAA | Soft shoulder in material, MSAA |
| Surfer material | Standard | Standard | Lambert | Lambert |

Avoid: lens effects, film grain, depth of field, and outlines in the 3D picture.

## Round 6 additions

- **Shoreline.** The sea turns shallow over the last 70 m: paler, greener and less of a mirror, with two broken lines of small surf. Before, sand-coloured sky reflections ran into the sand.
- **Grounding.** Palms, umbrellas and lifeguard towers on the sand, and the pier, have a shadow away from the sun, drawn as flat quads in the same mesh.
- **Palms in threes**, one tall and two leaning out. Towers have white balcony slabs with blue glass between them.
- **HUD places.** Callouts: one big and one small line in the sky on the left. Meter: left of the rider, word above it. Prompt and one line of numbers: bottom centre. The middle stays open. `npm run hud:audit` measures it.

## Round 9: five beaches and a new interface

| Beach | Light | Accents | What stands there |
|---|---|---|---|
| Flamingo Beach | Bright day | Pink, mango | Pastel hotels, a stage, lifeguard towers, a blimp, floating flamingos |
| Neon Strip | Night, moon and stars | Cyan, pink | Lit towers, neon signs, fireworks, a DJ and dancers |
| Volcano Cove | Golden haze | Orange, lime | A volcano with lava, a waterfall, huts, torches, canoes |
| Carnival Pier | Lilac and peach dusk | Orange, violet | Two big wheels, a coaster, tents, a long pier full of people |
| Penguin Point | Cold, with aurora | Ice blue, pink | Icebergs, igloos, a lighthouse, penguins and seals |

- **People come first.** Everything else on the sand leaves a view of them. They face the water, and a level from 0 to 1 decides how high they jump and how loud they are.
- **One palette per beach** drives sky, fog, water, foam, props, rider light and the two accents of the interface. It is in `src/config/places.ts`.
- **Barrel.** The camera sits close behind the crouched rider. Daylight gets stronger toward the way out.
- **Interface.** Violet ink `#2B1055`, foam `#FFF8EC`, mango `#FFB21E`, pink `#FF4F7B`, lagoon `#12C9C0`. The Bombora letters are for names, numbers and buttons, the rounded face of the device for sentences. Buttons are surfboards. An air or a barrel exit is a sticker with a white edge, a little crooked, and nothing else is.
- **Thumb buttons** have one colour each: lagoon steers, mango flies, pink hides in the barrel, violet pumps.
