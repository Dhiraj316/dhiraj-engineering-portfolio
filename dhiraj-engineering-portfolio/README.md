# Dhiraj Tribhuvan — Engineering Portfolio

A React + TypeScript portfolio starter for Embedded Systems, IoT, Firmware Development and Drone Technology.

## Run locally

1. Install Node.js LTS from https://nodejs.org/
2. Open this folder in VS Code.
3. Open Terminal → New Terminal.
4. Run:

```bash
npm install
npm run dev
```

5. Open the local URL printed by Vite (usually http://localhost:5173).

## Add your resume

Copy your PDF into the `public` folder and name it exactly:

`Resume_All.pdf`

The resume button already points to `/Resume_All.pdf`.

## Add project demonstration videos

Put MP4 files in `public/videos` with these exact names:

- `drone-demo.mp4`
- `accident-demo.mp4`
- `health-demo.mp4`

The Watch demo buttons open the native video player. If a video is not added yet, the player will show an unavailable-media message.

## Update social links

Edit the GitHub and LinkedIn URLs in `src/App.tsx` after confirming the correct profile URLs.

## Next development phases

- Supabase Storage for persistent video and image uploads.
- Secure admin dashboard.
- Database-backed project management.
- Server-backed contact form.
- GitHub repository API integration.
- Vercel deployment.


## Add real project photos

Copy your own photographs into `public/images` using these exact filenames:
- `drone-project.jpg`
- `accident-project.jpg`
- `health-project.jpg`

Use landscape photos, ideally around 1200 × 800 px.

## Add project demonstration videos

Copy MP4 videos into `public/videos` with these exact filenames:
- `drone-demo.mp4`
- `accident-demo.mp4`
- `health-demo.mp4`

Open the Projects section and click **Watch demo**. The video plays in an on-page player. Recommended format: MP4 (H.264 video + AAC audio). Compress large files so the portfolio loads quickly.

## Contact form status

The current form opens the visitor's default email app with a pre-filled message. It does not yet submit directly to a database. We can connect a secure backend in a later phase.
