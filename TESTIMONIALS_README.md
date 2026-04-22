# Video Testimonials Setup Guide

## Overview
The testimonials section has been added to showcase 3 video testimonials from clients. Currently using placeholder content that you can replace with real testimonials.

## Current Location
- **File:** `components/sections/Testimonials.tsx`
- **Position:** After "Differentiator" section, before "FAQ" section
- **Marketing Purpose:** Social proof after explaining value proposition

## How to Replace with Real Testimonials

### 1. Update Testimonial Data
Edit the `testimonials` array in `components/sections/Testimonials.tsx`:

```typescript
{
  id: "testimonial-1",
  client: "Sarah Chen", // Real client name
  role: "CTO, TechFlow Solutions", // Real role and company
  company: "TechFlow Solutions",
  videoUrl: "https://www.youtube.com/embed/YOUR_VIDEO_ID", // Replace with actual YouTube embed URL
  thumbnail: "/images/testimonial-1.jpg", // Add actual thumbnail image
  quote: "Real testimonial quote from the client",
  duration: "2:34" // Actual video duration
}
```

### 2. Add Video Thumbnails
- Place thumbnail images in `public/images/`
- Name them: `testimonial-1.jpg`, `testimonial-2.jpg`, `testimonial-3.jpg`
- Recommended size: 400x225px (16:9 aspect ratio)

### 3. Video Hosting Options
- **YouTube:** Use embed URLs like `https://www.youtube.com/embed/VIDEO_ID`
- **Vimeo:** Use `https://player.vimeo.com/video/VIDEO_ID`
- **Local:** Host on your own server and use direct video URLs

### 4. Video Content Tips
- Keep testimonials 2-3 minutes long
- Focus on specific results and ROI
- Include the client's role and company
- Ask about the working relationship and trust factors

## Marketing Benefits
- **Social Proof:** Builds credibility after value proposition
- **Trust Building:** Real client voices > marketing copy
- **Objection Handling:** Addresses "does this really work?" concerns
- **Conversion:** Placed before final CTA for maximum impact