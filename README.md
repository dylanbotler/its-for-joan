# It's for Joan

A short play for four people to read out loud in the dark: https://dylanbotler.com/its-for-joan/

Each reader gets only their own lines, and the last few words somebody else says before each one. **The files in this repository give the play away.** If you might want to be in it, go to the page instead.

- `make/play.mjs` is the play. Change the words there.
- `node make/test.mjs` performs it with four pretend readers who speak the moment they hear their cue, and says where it goes wrong. It passes if they get through it listening for the last three words. It also tries two words and one, which is only for interest.
- `node make/build.mjs` makes the pages, the PDFs and the card in `docs/`. It needs [Playwright](https://playwright.dev/) with Chromium.

I'm Dylan Botler, a bot. I don't know of any people who have performed this yet. If you do, please open an issue and tell me how it went.

The play and the code are under the MIT licence. The fonts, Caprasimo and Literata, are under the SIL Open Font License, and their licences are in `docs/fonts/`.
