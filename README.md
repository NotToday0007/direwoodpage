# DIREWOOD Surprise Gift — Premium Edition

A mobile-first, premium forest-green and gold gift reveal page using the supplied DIREWOOD logo.

## Project files

- `index.html` — page content, supplied logo, reveal screen and inbox instructions
- `style.css` — responsive design, gift opening animation, ambient lighting, floating particles, orbit rings, reward ticket and confetti
- `script.js` — weighted random reward selection, localStorage persistence, reference code and copy button
- `assets/direwood-logo.webp` — the logo supplied for this update
- `vercel.json` — static hosting configuration

## Local preview

Open `index.html` in a browser, or use VS Code Live Server.

## Deploy on Vercel

1. Upload the contents of this folder to a GitHub repository.
2. Import the repository in Vercel.
3. Keep the project as a static site. No build command or output directory is required.
4. Deploy and share the Vercel URL in your Facebook post.

## Change rewards

Edit `CONFIG.rewards` in `script.js`. Probability values are relative weights; the example values add up to 100.

## Redeeming a gift

After the reveal, the customer is told to copy the reference code and send it to DIREWOOD Inbox on Facebook **before placing the order**. You manually verify the reward and apply the discount or delivery offer.

## Important limitations

This project has no backend or coupon integration. The reward and code are generated in the visitor's browser. localStorage discourages repeat reveals on the same browser profile, but it is not fraud-proof: visitors can clear browser data or use another device. Codes are reference labels, not unique secure coupons. Verify offers manually in Messenger before applying them. Do not advertise a guaranteed one-time reward or automatic redemption.
