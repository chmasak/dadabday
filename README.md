# Hey, big brother.

A small, interactive birthday website. Open `index.html` locally or publish the folder with GitHub Pages.

## Customise
- **`script.js` (top):** password (default `changeme`), hint, nickname, music path, secret message, sound files, vending-machine letters and the vending emoji confetti list (`vendingConfettiEmojis`). Add the emojis you want inside that array.
- **`index.html`:** edit the other text, dates, captions and the three-day memories. Replace the bracketed placeholders with your own words.
- **Unsaid section:** edit the three reveal fragments and the final note in `index.html`.
- **Photos:** replace files in `assets/` with the same names: `cover.jpg`, `day-01.jpg`, `day-02.jpg`, `day-02b.jpg`, `day-03.jpg`, `final.jpg`. Keep images reasonably compressed (ideally under 500 KB each).
- **Music:** add your own `assets/music.mp3`. It starts after the correct password is submitted; browsers allow this because the password submission is a user interaction. If no music file is present, the site still opens normally.
- **Fonts:** the design loads Fraunces, DM Sans and Kalam from Google Fonts; system fallbacks are included.

## Preview
Open `index.html`, or run `python -m http.server` in this folder and visit `http://localhost:8000`.

## GitHub Pages
1. Create a repository and upload the contents of this folder (`index.html` at the top level).
2. Go to **Settings → Pages → Deploy from a branch**, select `main` and `/ (root)`, then save.

## Privacy
The password is a playful entrance, **not real security**. Anyone can inspect a static website's source code and access its content and images. Do not include information you need to keep private.

\n## Final-chapter treasure hunt
- The final chapter now has a three-round hunt. He follows one clue at a time and collects the star, film strip and key hidden in the Day 01, Day 02 and Day 03 sections.
- To move a keepsake, move its matching `<button class="hunt-token" data-token="...">` in `index.html`. Keep the token names `star`, `film` and `key` aligned with the rounds in `script.js`.
- Edit the clue wording and optional hints in the `huntRounds` array in `script.js`.
- The existing final birthday message has been kept intact. It unlocks after all three keepsakes are collected.
