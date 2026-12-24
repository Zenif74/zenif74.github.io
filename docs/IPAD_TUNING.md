# iPad tuning

From one line off a real iPad to one change in [`src/config/quality.ts`](https://github.com/Zenif74/zenif74.github.io/blob/bombora-v1/src/config/quality.ts). Nothing here has been applied. No budget or setting was lowered in advance, because no real iPad has been measured.

## Get the line

1. On the iPad, in Safari, in landscape, not in Low Power Mode, with other apps closed: open the game, **Learn to Surf**, **Device report**.
2. Wait ten seconds, or twenty if it measures twice. Copy the line.
3. Do it a second time and use the second line. The first ride also warms up the graphics.

It looks like this:

```text
BOMBORA 1.1.0+abc, iPad, Safari 17.4, low quality, 30 fps, p50 33.3 ms, p95 34.1 ms, pacing ok, late frames 0.4%, longest 51 ms, graphics 1 behind, measured 10 s, screen 1080x810 @2, drawn 702x526, scale 0.65, ...
```

| Word | What it is |
|---|---|
| p50, p95 | The middle frame, and the slowest of 19 in 20, in ms. The target is 33.3 at 30 fps and 16.7 at 60 |
| late frames | Share of frames that took 1.5 times the target or longer. One missed refresh at 30 fps counts |
| longest | The longest wait for one frame |
| pacing | `degraded` when more than 5% are late, or one wait lasts four frames: 133 ms at 30 fps, 67 ms at 60 |
| graphics N behind | How many frames the graphics chip needs to finish one. 1 is keeping up. 2 or more means that the chip is the limit, and pixels are what it is short of |
| lowered from scale | Only on an iPad or iPhone. The first ride was uneven, so the game took one step off the render scale and rode again. Both results are in the line |

## The table

Go down the rows and stop at the first one that fits. Make that change, run `npm run verify`, push, and measure again on the same iPad. One row at a time.

| # | The line says | It means | Change | Now | To |
|---|---|---|---|---|---|
| 1 | `inside another app`, or a browser other than Safari | The app around the game may be the limit | None. Measure again in Safari | | |
| 2 | `pacing ok`, 28 fps or more, nothing lowered | It runs as designed | None. See "Room to spare" | | |
| 3 | `pacing ok` after `lowered from scale 0.65`, or at any scale under 0.65: the game had lowered it before the report | Too many pixels at the start, fine one step down | `low.scaleMax` | 0.65 | 0.55 |
| 4 | `degraded`, `graphics 2 behind` or more | Still too many pixels, also at the lower scale | `low.scaleMin`, the floor of the dynamic resolution, and `low.scaleMax` with it | 0.5 | 0.4, and 0.5 |
| 5 | The same after row 4 | The mist and spray cover the screen in layers | `low.mist` | 200 | 80 |
| 6 | `degraded`, late over 5%, `graphics 0 behind` or `1 behind` | The processor is the limit, not the pixels | `low.particles` | 520 | 260 |
| 7 | The same after row 6 | One draw call and a mesh less per frame | `low.tornLip` | true | false |
| 8 | Under 24 fps whatever was tried above | This iPad needs the lowest tier | `heuristicTier`: an iPad with 4 cores or fewer gets `potato` | `low` | `potato` |
| 9 | `degraded` with late under 5% and one long wait | A hitch, not a load. Smaller settings will not cure it | None. Note when it happens: the first barrel, the first sound, or a message on the iPad | | |

An iPad that says `mid quality` has 8 cores or more. For it:

| # | The line says | It means | Change | Now | To |
|---|---|---|---|---|---|
| 10 | 30 fps with p50 at 33.3 | Low Power Mode holds Safari at 30 | None. Charge it and measure again | | |
| 11 | `pacing ok` after `lowered from scale 1.00` | Too many pixels at the start | `mid.scaleMax` | 1 | 0.9 |
| 12 | `degraded`, 45 fps or more | Nearly 60, and uneven | `mid.scaleMin`, so the dynamic resolution may go further | 0.55 | 0.45 |
| 13 | `degraded`, under 45 fps | An even 30 looks better than an uneven 45 | `mid.fps` and `mid.fpsCap` | 60 and 0 | 30 and 30 |

## Room to spare

Low is held at 30 fps, so its line cannot show how much is left. To find out, open the address with `?quality=mid` and make a second report.

| The mid line says | Change | Now | To |
|---|---|---|---|
| 57 fps or more, `pacing ok` | `heuristicTier`: the cores an iPad needs for `mid` | 8 | what this iPad reports |
| Less than that, and low was `ok` with `graphics 1 behind` | `low.scaleMax`, for a sharper picture | 0.65 | 0.75 |

## What each setting is worth

Counted, not timed on an iPad.

| Setting | Effect on low |
|---|---|
| Render scale 0.65 to 0.55 | 28% fewer pixels. To 0.5, 41%. To 0.4, 62% |
| `particles` 520 to 260 | Half the spray that the processor moves each frame. The spray off the board gets thinner |
| `mist` 200 to 80 | Fewer large see-through sprites, which cost the most pixels each |
| `tornLip` off | One draw call less. The edge of the lip turns smooth again |

`npm test` fails when a "Now" value in this file is no longer the one in the code.
