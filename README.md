# Produce quiz

A phone-sized photo quiz for the Adelaide packing list. A real photo comes up, you pick the item, and the English name and the Khmer name are shown.

There are 78 fruits, vegetables, and herbs. Eggs were on some slips and are left out, because they are not plants.

Julienne carrots sit under carrot. Large tomatoes sit under tomato. Washed, large, and cocktail potatoes sit under potato. Red potato is its own card, because the skin looks different.

## Open it

The photos and the Khmer font are in this folder, so the quiz works offline.

Open `index.html` in a browser.

Or, from this folder:

```
python3 -m http.server
```

Then go to http://localhost:8000

## How to use it

Quiz is the main screen. Each round is 10 photos, with four choices. After you tap one, the English name and the Khmer name appear.

Flip is a card deck. Tap a photo to see the names, then go to the next card.

List shows all 78 items side by side, grouped by produce type (such as fruits, lettuce, herbs, and mushrooms), with search across English and Khmer names.

Groups and known items let you filter Quiz, Flip, and List to one produce group or only the items you still need to learn. Mark individual items or whole groups as known (saved locally in your browser) to focus on unfamiliar produce.

Where a Khmer name could not be checked in a dictionary, Wikipedia, or a named glossary, the card says "Khmer name not verified" instead of guessing.

Photo credits lists the Wikimedia Commons file, the photographer, and the licence for every picture. The Khmer typeface is Noto Sans Khmer (SIL Open Font License, see `fonts/OFL.txt`).
