# Audora

Independent music platform focused on **paid downloads** and short free previews.

## Features in this starter
- 10-second free previews
- Individual track purchase buttons
- Monthly membership option
- Supabase authentication ready
- Warm, clean design
- Licensing notice on every track

## Setup

1. Create a new public GitHub repository named `audora`.
2. Upload these files to the root:
   - `index.html`
   - `styles.css`
   - `app.js`
   - `README.md`
3. Go to **Settings → Pages** and enable GitHub Pages from the `main` branch.
4. Open `app.js` and replace:
   ```js
   const SUPABASE_URL = "YOUR_SUPABASE_URL";
   const SUPABASE_KEY = "YOUR_SUPABASE_ANON_KEY";
   ```
   with your real Supabase project URL and anon key.

## Next steps you will need
- Connect real audio files for the 10-second previews
- Add payment provider (Stripe recommended) for track purchases and membership
- Store purchased tracks in Supabase so users can re-download them
- Add real licensed tracks from artists you work with

## Important
This is a frontend starter. Full downloads and payments require a backend and proper licensing agreements with artists.

## License notice
Only upload and sell tracks you have clear rights to distribute for download.
