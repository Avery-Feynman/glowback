# Glowback

**Restore the photograph. Preserve the memory. For free.**

Brings back faded color, adds color to black and white photos, and repairs scratches and tears.

**Try it: https://glowback.feynmanstudio.com/**

No account, no ads. Restoration happens on your own device, and photos are never uploaded. The page tells your browser to block connections to other sites, with one exception: Cloudflare's visitor count, which sees page visits, not photos. The trained helpers for finding damage, adding color and enlarging come from this site.

![Before and after](share.jpg)

## Use it

1. Lay the print flat near a window and take a photo of it, or choose one you already have. On a computer you can also drop photos anywhere on the page.
2. Tap **Restore a photo**. It finds the print, straightens it, corrects the fading and repairs the damage it can find.
3. Drag the line to compare.
4. Tap **Export**, then **Save photo**. You can pick JPEG or PNG, and the size: enlarged to twice the size (for photos up to 4 megapixels), original, or a smaller copy for sharing. The exact size is shown before you save.

Want to adjust it? The tools are in four groups. **Crop** straightens and rotates, or pulls another print out of the same photo. **Restore** holds Strength, Add color, Tap a white and black and white. **Repair** turns the automatic repair on or off, cleans up fine scratches, shows what it changed, and lets you touch up by hand. **Adjust** holds Warmth, Light, Sharpen with AI, Deblur and Clarity. Undo and redo are at the top, and cover cropping and rotating too. **Reset this photo** puts everything back to how the photo opened, repairs by hand included.

To keep it as an app on iPhone, open the link in Safari, tap Share, then **Add to Home Screen**. On Android, choose **Install** or **Add to Home screen** in the browser menu. After that it works offline. Adding color downloads about 60 MB the first time, then that works offline too.

The first page is a slideshow of the examples. It stops as soon as you touch anything, and the round button starts it again. It doesn't start by itself if your device asks for less motion or less data.

## How it works

Color prints are made of three dyes that fade at different speeds. Glowback estimates how much of each is left from the photo itself, judges how sure it is that the print has faded, and reverses the loss to match. The percentages it shows are rough estimates, not measurements. A small detector, trained for this app and running on your device, marks bare paper, cracks, scratches and ink. It was trained on public domain photos from the Library of Congress with damage drawn on them. Each mark then has to pass a few plain rules before anything is repaired: a lone dot is left alone, and a dark line has to be as black as anything in the photo, or lie on a perfectly even spot. The rules are strict on purpose, because a missed scratch is easy to fix by hand and a wrongly repaired face is not. When several clear creases cross the print, it has been folded, so fainter ones count too, and each fold is followed along its own line to the edge. A second, simpler check looks for dust specks, but only on large calm areas such as sky, because on a face the same dot could be an eye or a mole. Each one is then filled by copying nearby parts of the same photo. Nothing generates new faces.

**Clean up**, under Fine scratches, is for prints that are scratched and dusty all over. It takes every thin mark that is paler than what surrounds it, and fills it from the pixels right beside it. Snow, leaves and lace look just the same to it, so it only runs when you press it. It softens fine detail a little; pressing it again takes more.

**Add color** runs [DDColor](https://github.com/piddnad/DDColor) (the tiny model) on your device. It looks at a small gray copy of the photo and suggests a likely color for each spot. The detail and brightness stay the photo's own. It looks four times: at the whole photo, at a brighter copy, and at each half up close, so that small faces and hands get color too. The color appears after the first look and improves from there. When a photo is so rough that the model sees almost no color in it, the app looks again at softened copies, plain and mirrored, averages them, removes the overall tint and keeps the result muted. Its weights are stored in 8 bits and its last stage is reordered, which takes it from 220 MB to 56 MB and gives nearly the same colors.

**Sharpen with AI** is off until you turn it on. It runs [Real-ESRGAN](https://github.com/xinntao/Real-ESRGAN) (the small general model, realesr-general-x4v3) on your device, for small, soft photos that were saved as JPEG too many times. The model draws the repaired photo again at four times the size, without the JPEG blocks and with cleaner edges, and that is brought straight back to the size on screen. A soft photo is shown to it smaller, about two thirds of the size, because it learned to remove blur of about a pixel. It adds fine detail it infers, so it can look smooth and a little painted on very rough photos. It is a general model: no faces are looked for or redrawn. Deblur and Clarity then work from its result. It is worked out once for the size on screen, in pieces, and a repair only redoes the pieces it touches. It downloads 2.4 MB the first time, then works offline. It runs on the processor, so it takes a while: about 25 seconds for an 836 × 494 photo on an ordinary computer, up to about a minute for large photos, and longer on most phones. The progress shows under the switch.

**Enlarged** doubles small photos. A very small model, trained for this app on public domain photos, cleans up the edges. It was trained only to match real detail, not to make any up, so the effect is gentle. It practised on grainy, sharpened and heavily compressed pictures too, so it doesn't make those look harsher.

## Limits

- Added color is a guess. Black and white film never recorded color, so a dress it paints blue may have been green. Please say so when you share one.
- Color appears in roughly 10 to 30 seconds and takes two or three times as long to finish. It needs about 350 MB of free memory, so it may not work on older phones.
- It works best on prints that have turned pink or red. Yellowed prints are harder, because it can look the same as warm light: use Warmth, Strength or Tap a white.
- Photos that haven't faded don't need this, and it will still change them a little.
- Small, heavily compressed copies, such as photos saved from social media, have lost detail that nothing here can bring back. A fresh scan or photo of the print itself gives a much better result.
- The detector can miss damage, above all faint scratches, creases on pale areas and large torn corners. Use **Touch up** for those.
- It can also mark something that isn't damage. Chalk drawings look like scratches to it, and so can a ski pole or the shiny edge of a picture frame. On a badly folded print it can take a thin pale edge with it. Look twice at faces and hands.
- Large tears look good at normal size and smudgy up close.
- Deblur helps soft focus, not motion blur.
- Sharpen with AI can't bring back a face that isn't there: on a very blurry photo it makes edges clean, not features sharp. Bigger photos are worked on at the size on screen and the difference is scaled up when saving, like Deblur, so it does most for photos of up to about 1.7 megapixels.
- Visits are counted with [Cloudflare Web Analytics](https://developers.cloudflare.com/web-analytics/), without cookies. It sees that the page was opened, from which country, site and kind of device, and how fast it loaded. Photos and their names are never sent. A visit made offline isn't counted.
- Saved copies leave out the date and location, and very large photos are saved smaller: up to 16 megapixels, or 12 when something was repaired or deblurred. Keep your originals.

## Help test it

Email hello@feynmanstudio.com about photos that look wrong, or that won't open or save, with your phone model and browser.

## Files

Plain HTML and JavaScript, no frameworks. `index.html` holds all the code, `detector.js` holds only the damage detector's trained numbers, and `sw.js` makes it work offline. `color-1.bin` to `color-3.bin` are the color model cut in three, `enlarge.onnx` is the enlarging model, `sharpen.onnx` is the sharpening model, and `ort.*` is [ONNX Runtime Web](https://onnxruntime.ai/) 1.31.1, which runs all three. The `-color.webp` files are the colors this app gave the black and white examples. `repairs.bin` holds the repairs it found in the examples, so if the detector or an example photo changes, it has to be made again.

If you edit it yourself:

- Change the version in both `index.html` and `sw.js`.
- The photos, fonts, models, `ort.*` and `detector.js` are linked with `?h=` and the first 12 characters of the file's SHA-256, so updates only download what changed. Change one of these files, and its `?h=` must change in both places.
- The security policy at the top of `index.html` lists a SHA-256 for each script in the page. Change a script and its hash must change too, or the browser won't run it.

## Credits

Example photos, all public domain:

- [School bus, Rupert, Idaho, July 1942](https://www.loc.gov/pictures/item/2017819579/), by Russell Lee for the Farm Security Administration, Library of Congress. Cropped to leave out the film edge.
- Also for the Farm Security Administration and Office of War Information, Library of Congress, each cropped to leave out the film edge: [grandmother and her quilt](https://www.loc.gov/pictures/item/2017759614/), Kern County, California, February 1936, by Dorothea Lange; [boys at the carnival](https://www.loc.gov/pictures/item/2017759991/), Roswell, New Mexico, April 1936, [Sergeant Franklin Williams with his family](https://www.loc.gov/pictures/item/2017829596/), Baltimore, March 1942, and [a singing game](https://www.loc.gov/pictures/item/2017774954/), West Virginia, December 1941, by Arthur Rothstein; [young couple dancing](https://www.loc.gov/pictures/item/2017785620/), San Angelo, Texas, March 1940, and [doll buggies](https://www.loc.gov/pictures/item/2017743925/), Caldwell, Idaho, summer 1941, by Russell Lee
- [Homestead family, New Mexico, October 1940](https://commons.wikimedia.org/wiki/File:Jack_Whinery,_homesteader,_and_his_family,_Pie_Town,_New_Mexico,_1a34098u.tif), by Russell Lee for the Farm Security Administration, Library of Congress. Cropped to leave out the slide mount.
- Puerto Rico in the 1970s, from the EPA's Documerica project, US National Archives: [Luquillo Beach](https://commons.wikimedia.org/wiki/File:LUGUILLO_BEACH_-_NARA_-_546413.jpg), [boat launch](https://commons.wikimedia.org/wiki/File:BOAT_LAUNCHING_FROM_LUGUILLO_BEACH_-_NARA_-_546397.jpg), [beachfront](https://commons.wikimedia.org/wiki/File:LUGUILLO_BEACH_-_NARA_-_546408.jpg)
- [Studio portrait, 1920s](https://commons.wikimedia.org/wiki/File:Woman_in_Pongee_clothes_1920s.jpg), by Chang Tsai (張才)

Color model: DDColor by Xiaoyang Kang and others, Apache License 2.0. Sharpening model: Real-ESRGAN by Xintao Wang and others, BSD 3-Clause License. Runtime: ONNX Runtime by Microsoft, MIT License. All three licenses are in `MODEL-LICENSES.txt`.

Font: Figtree, under the SIL Open Font License (`FONT-LICENSES.txt`).
