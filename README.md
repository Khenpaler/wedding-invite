# Wedding Invite

A one-couple wedding invitation, hard-coded. Guests open the link and see a cover with "Open Invitation". When they tap it, the music starts, an opening video plays if you set one, and the invitation scrolls in. On a desktop it shows inside a phone frame. Guests RSVP through an embedded Google Form.

Next.js 16 static export: `npm run build` writes plain files to `out/`, which you can host anywhere.

## Edit the invitation

Everything is in `src/invitation.ts`: names, date, schedule, entourage, venues, FAQ and so on.

- **Pictures:** every slot holds a free CC0 / public-domain stand-in from Wikimedia Commons (sources in `public/photos/CREDITS.md`). Replace each file in `public/photos/` with the couple's own, same name, or change the path. An empty `''` shows a blank frame where the picture goes.
- **Icons:** `public/icons/` holds the Google Maps and Google Forms marks (CC0 drawings, trademarks of Google; see `icons-credits.json`).
- **Cover:** `splash.image` is the still cover. `splash.video` is optional and plays once after the tap (mp4, muted). Leave both empty to use the drawn envelope.
- **Music:** `public/music/song.mp3`. It is a placeholder: Bach's "Air", a public-domain US Air Force Strings recording copied from wedding-rsvp. Replace it with a track you have the right to publish.
- **RSVP:** in Google Forms, press Send, open the `<>` tab and copy the `src` link (`…/viewform?embedded=true`) into `rsvp.formEmbedUrl`. Keep "Limit to 1 response" and verified email collection off, because both force guests to sign in to Google. Raise `rsvp.formHeight` if the form is cut off. Replies land in the form's Responses tab or its linked Sheet.

## Commands

```bash
npm install
npm run dev        # http://localhost:3000
npm run type-check && npm run lint && npm test && npm run build
```
