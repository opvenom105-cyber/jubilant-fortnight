# AI Video Studio

A starter workspace for planning vertical, realistic-cinematic short videos.

## Current features
- Topic-to-script starter template
- Scene-by-scene visual prompt drafts
- Title and description draft
- 9:16 vertical production target
- 1080p output target
- Copy buttons for generated text

## Run locally
1. Install Node.js (LTS).
2. In this folder, run `npm install`.
3. Run `npm run dev`.
4. Open the local URL printed by Vite.

## Important: video rendering is not connected yet
This starter generates a production plan, not a finished MP4. To render actual video, connect a legitimate video-generation provider through a server-side API route. Keep provider API keys in environment secrets; never place them in browser JavaScript or commit them to GitHub.

## Suggested next build stages
1. Add a server-side script-generation endpoint.
2. Add a provider adapter for a video-generation service.
3. Add job status polling and secure result delivery.
4. Add optional voiceover, captions, and final MP4 assembly.
5. Add rate limits, upload validation, usage limits, and error handling before public deployment.

## Defaults
- Resolution target: 1080p
- Aspect ratio: 9:16
- Visual direction: realistic cinematic
- Intended outputs: Instagram Reels and YouTube Shorts
