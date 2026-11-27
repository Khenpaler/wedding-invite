# Google Flow prompts: intro video and flower decorations

The phone screen is 393 x 852 (iPhone 15). Flow makes 9:16 video, so the page crops about
9% off each side: keep everything important in the central 80% of the width.

The monogram ending picture and the Flow clip are in the owner's Downloads folder; the final video is `public/intro.mp4` (the clip reversed).

## Order of work

1. The monogram video (section C): Flow takes the finished monogram apart; Claude reverses it.
2. Flowers: generate each decoration separately (D1-D5).
3. Send the files to Claude: the video becomes `public/intro.mp4`; the white is cut out of the flowers.

The envelope-opening video was dropped: the intro is the monogram only.

## C. The monogram video (about 8 s)

Flow morphs when it has to reach a fixed end frame: rings turned into a drawn heart and back, and
flowers grew then shrank to match the end picture. So it is made backwards: Flow starts FROM the
finished monogram and takes it apart; Claude reverses the clip, so it plays as building up and ends
on the exact picture.

Frames to Video, portrait 9:16: START frame = the monogram on linen (the ending picture), no end frame.
The word "heart" is left out on purpose: it makes Flow draw one.

```
Vertical 9:16 video. Animate this exact image; keep the same linen cloth, gold circle, wreath, letters and rings. Static camera, no zoom, front view. The linen cloth never moves or changes. One slow, continuous, flowing movement from start to end; each step begins while the previous one is finishing, with no pauses.
0-0.5 s: hold still.
0.5-2.5 s: the two interlocked gold rings slowly unlink: the right ring glides out of the left ring and both turn to stand upright side by side, touching, in the same centre spot. They stay solid gold rings the whole time.
2-3.5 s: the letters "M" and "F" softly fade away while the rings stay.
3-5.5 s: the wreath gently shrinks back into the gold circle piece by piece: the blossoms close and shrink to nothing, the palm-leaf fans and olive leaves fold and retract into the circle, the pampas grass shrinks away. The gold circle and the two rings stay.
5-6.5 s: the two rings rise slightly and fade away.
6-8 s: the gold circle erases itself counter-clockwise, ending on the empty linen cloth.
Things only disappear; nothing new ever appears or grows. No shapes drawn, no text, no people, no phone, no device, no mockup, no border.
```

## D. Flower decorations (images, pure white background)

Flow cannot make transparent images: the white is cut out afterwards, so keep it pure white.

### D1. Corner cluster (1:1), for section corners and the RSVP card

```
Elegant dried-flower botanical illustration in a soft, realistic watercolor style. Palette: terracotta rust (#a6633c), warm cream, beige pampas, muted sage eucalyptus, touches of dried orange and dusty blush. Flowers: rust garden rose, cream rose, baby's breath, eucalyptus leaves, pampas grass, dried orange slice. Isolated on a pure flat white background, no shadow on the background, no text, no frame, no border. Clean edges, high detail, plenty of empty white margin around the subject. A flowing corner arrangement that grows from the top-left corner and trails toward the right and downward, like a bouquet tucked into a corner. Square 1:1 image.
```

### D2. Divider (16:9), between sections

```
Elegant dried-flower botanical illustration in a soft, realistic watercolor style. Palette: terracotta rust (#a6633c), warm cream, beige pampas, muted sage eucalyptus, touches of dried orange and dusty blush. Flowers: rust garden rose, cream rose, baby's breath, eucalyptus leaves, pampas grass, dried orange slice. Isolated on a pure flat white background, no shadow on the background, no text, no frame, no border. Clean edges, high detail, plenty of empty white margin around the subject. A slim, horizontal floral garland: a small rust rose and cream rose in the centre with eucalyptus, baby's breath and pampas trailing out evenly to the left and right, tapering to thin stems at both ends. The garland fills the width but only a narrow middle band of the height. Wide 16:9 image.
```

### D3. Small heading sprig (16:9), above section titles

```
Elegant dried-flower botanical illustration in a soft, realistic watercolor style. Palette: terracotta rust (#a6633c), warm cream, beige pampas, muted sage eucalyptus, touches of dusty blush. Isolated on a pure flat white background, no shadow on the background, no text, no frame, no border. Clean edges, high detail, centred, plenty of empty white margin around the subject. A tiny, minimal sprig: one small rust rose bud with two eucalyptus leaves and a wisp of baby's breath, lying horizontally. Simple and delicate. Wide 16:9 image.
```

### D4. Single tall stem (9:16), beside the schedule timeline

```
Elegant dried-flower botanical illustration in a soft, realistic watercolor style. Palette: terracotta rust (#a6633c), warm cream, beige pampas, muted sage eucalyptus, touches of dusty blush. Isolated on a pure flat white background, no shadow on the background, no text, no frame, no border. Clean edges, high detail, centred, plenty of empty white margin around the subject. A single tall, slender stem of pampas grass with a cream rose and eucalyptus leaves at the base, standing vertically. Portrait 9:16 image.
```

### D5. Wreath (1:1), around the countdown or the names

```
Elegant dried-flower botanical illustration in a soft, realistic watercolor style. Palette: terracotta rust (#a6633c), warm cream, beige pampas, muted sage eucalyptus, touches of dried orange and dusty blush. Flowers: rust garden rose, cream rose, baby's breath, eucalyptus leaves, pampas grass, dried orange slice. Isolated on a pure flat white background, no shadow on the background, no text, no frame, no border. Clean edges, high detail, centred, plenty of empty white margin around the subject. A light, open circular wreath of eucalyptus, baby's breath and pampas with a small cluster of rust and cream roses at the bottom-left and a smaller one at the top-right, leaving the centre completely empty. Square 1:1 image.
```
