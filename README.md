# Glowback

Free glow-ups for old photos. Brings back faded color and repairs scratches and tears.

**Try it: https://avery-feynman.github.io/glowback/**

No account, no ads. Photos are worked on inside your own device and never uploaded.

![Before and after](share.jpg)

## Use it

1. Lay the print flat near a window and take a photo of it, or choose one you already have.
2. Tap **Add prints**. It finds the print, straightens it, corrects the fading and repairs the damage it can find.
3. Drag the line to compare.
4. Tap **Save photo**.

Want to adjust it? **Tap a white** fixes the color from something that used to be white. **Touch up** repairs a spot it missed or puts the original back. **Fix damage** turns the automatic repair on or off.

To keep it as an app on iPhone, open the link in Safari, tap Share, then **Add to Home Screen**. On Android, choose **Install** or **Add to Home screen** in the browser menu. After that it works offline.

## How it works

Color prints are made of three dyes that fade at different speeds. Glowback estimates how much of each is left and reverses the loss. A small detector, trained for this app and running on your device, marks scratches, cracks and tears. Each one is then filled by copying nearby parts of the same photo. Nothing generates new faces.

## Limits

- Photos with no clear white in them can come out too bright or too cool.
- The detector can miss damage, or mark something that isn't damage. Look twice at faces and hands.
- Large tears look good at normal size and smudgy up close.
- Deblur helps soft focus, not motion blur.
- Saved copies leave out the date and location, and very large photos are saved slightly smaller. Keep your originals.

## Help test it

Report problems under [Issues](https://github.com/Avery-Feynman/glowback/issues), with your phone model and browser. Issues are public, so only attach photos you're happy for anyone to see.

## Files

Plain HTML and JavaScript with no build step: `index.html` is the whole app and `sw.js` makes it work offline. When you change a file, also change the version in both.

## Credits

Example photo: Luquillo Beach, Puerto Rico, 1970s, from the EPA's Documerica project. Public domain, US National Archives, via [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:LUGUILLO_BEACH_-_NARA_-_546413.jpg). Fonts: Caveat and Figtree, under the SIL Open Font License (`FONT-LICENSES.txt`).
