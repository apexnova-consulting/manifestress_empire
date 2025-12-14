# Deployment Instructions

## Video File Setup

The `intro-video.mp4` file is too large for GitHub (198.53 MB > 100 MB limit). It has been excluded from git but is still in the `public/` folder locally.

### Option 1: Upload to Vercel via Dashboard (Recommended)
1. After connecting your GitHub repo to Vercel, go to your project settings
2. Navigate to the "Files" or "Storage" section
3. Upload `public/intro-video.mp4` directly to the `public/` folder
4. Redeploy your site

### Option 2: Use Vercel CLI
```bash
# Install Vercel CLI if you haven't
npm i -g vercel

# Deploy (this will include the video file from your local public folder)
vercel --prod
```

### Option 3: Host Video Externally
If you prefer to host the video on a CDN (like Cloudinary, AWS S3, or Vimeo):
1. Upload the video to your preferred service
2. Update the video source in `src/App.jsx` to use the external URL
3. This reduces your Vercel deployment size

## Vercel Deployment Steps

1. Go to [vercel.com](https://vercel.com) and sign in
2. Click "Add New Project"
3. Import your GitHub repository: `apexnova-consulting/manifestress_empire`
4. Vercel will auto-detect Vite settings
5. Click "Deploy"
6. After deployment, upload the video file using one of the methods above

The site will be live at a URL like: `https://manifestress-empire.vercel.app`

