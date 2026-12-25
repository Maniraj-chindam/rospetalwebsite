# Hostinger deployment

`rosepetalboutique.com` is served from the Hostinger VPS, not Firebase Hosting. The site is the static export (`npm run build`, output `out/`)
served by nginx from `/data/rosepetal/website/html`. It reads products from `https://crm.rosepetalboutique.com/api/catalog` in the browser on each
page load, so publishing, editing or unticking a product in the CRM needs no website deployment.

Release: run `npm run release:check`, copy the current `html` folder to `/data/rosepetal/backups`, then copy `out/` over `html` in place
(assets first, HTML last). Do not replace the folder itself, because the container mounts it. `npm run deploy:hosting` only updates the old Firebase copy.
