# Adding Your Podcast Logo and Links

## Step 1: Add Your Podcast Logo

1. **Get your podcast logo image** (square format works best, like 1000x1000px)
2. **Save it to** `/public/podcast-logo.png` (or .jpg)
3. The image will automatically be accessible

## Step 2: Find Your Podcast IDs

### For Spotify:
1. Go to your podcast on Spotify web: https://open.spotify.com/
2. Your URL will look like: `https://open.spotify.com/show/ABC123XYZ`
3. Copy the part after `/show/` - that's your **SPOTIFY_SHOW_ID**: `ABC123XYZ`

### For Apple Podcasts:
1. Go to your podcast on Apple Podcasts: https://podcasts.apple.com/
2. Your URL will look like: `https://podcasts.apple.com/us/podcast/podcast-name/id1234567890`
3. Copy the numbers after `/id` - that's your **APPLE_PODCAST_ID**: `1234567890`

### For YouTube:
1. Go to your YouTube channel or podcast playlist
2. Your URL will look like:
   - Channel: `https://youtube.com/@YourChannelName` → use `@YourChannelName`
   - Or specific playlist: Copy the playlist ID after `?list=`

## Step 3: Update the Podcast Page

Open the file: `/home/vibecode/workspace/src/app/podcast/page.tsx`

Find lines 11-13 and replace with your actual IDs:

```typescript
  // Replace these with your actual podcast IDs/URLs
  const SPOTIFY_SHOW_ID = 'ABC123XYZ'; // Your Spotify show ID
  const APPLE_PODCAST_ID = '1234567890'; // Your Apple podcast ID
  const YOUTUBE_CHANNEL_ID = '@YourChannelName'; // Or playlist ID
```

## Step 4: Add Logo to the Page (Optional - for hero section)

If you want to display your podcast logo on the page, I can add it to the header section.

---

## Quick Reference: Where Each ID Goes

**Spotify Show URL:**
`https://open.spotify.com/show/[SPOTIFY_SHOW_ID]`

**Apple Podcasts URL:**
`https://podcasts.apple.com/podcast/id[APPLE_PODCAST_ID]`

**YouTube URL:**
`https://youtube.com/@[YOUTUBE_CHANNEL_ID]`

---

Would you like me to:
1. Update the page to display your podcast logo?
2. Add a section for episode artwork?
3. Show you how to embed a Spotify player once you have the ID?
