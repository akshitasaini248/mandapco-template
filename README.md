# MandapCo - Wedding Decorator Website Template

A mobile-friendly one-page website template for wedding decorators and event planners.
Built with Next.js, React and Tailwind CSS.

## What's included
- Hero section with WhatsApp "Get Free Quote" button
- Services, Gallery, Packages, Testimonials and FAQ sections
- Floating WhatsApp button
- All text, prices, photos and contact details in ONE file: `content.ts`

## 1. Run it on your computer
1. Install Node.js (v18 or newer): https://nodejs.org
2. Open this folder in a terminal and run:

```
npm install
npm run dev
```

3. Open http://localhost:3000

## 2. Customize it (important)
Open `content.ts` and change:
- `businessName`, `tagline`, `city`
- `whatsappNumber`: put your WhatsApp number (country code + number, no + or spaces, e.g. 91xxxxxxxxxx)
- `whatsappMessage`, `services`, `packages`, `faqs`
- `testimonials`: the included ones are SAMPLES. Replace them with your real reviews

## 3. Replace the photos
The demo photos are AI-generated. Put your own photos in `public/gallery/`
and update the file names and captions in `content.ts`.
Tip: compress each image to under 400 KB (squoosh.app).

## 4. Put it online (free)
1. Run `npm run build`
2. Drag and drop the `out` folder to https://app.netlify.com/drop

Or push to GitHub and import on Netlify or Vercel.

## Support
Questions or custom work? Contact: aurexem_studio
