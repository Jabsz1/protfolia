# Fathima Rummanah Rishan | Business & IT Portfolio

Run `npm start` from the repository root with Node.js 24 or newer, then visit [the local site](http://127.0.0.1:3000). Choose **Admin** in the footer. The local development password is `1234`.

Choose a category and add a title, description, and either a file or project link. Publish the work, then open **View works** on the matching skill card to see what visitors can access. Use **Edit** to update it or replace an attachment. Files can be up to 10 MB. Images display inline. Other attachments download.

## Public preview

The GitHub Actions workflow builds the public preview for [Fathima’s portfolio](https://jabsz1.github.io/protfolia/). The preview presents the portfolio and category views. The Node service provides shared work publishing and storage.

## Deploy with shared uploads

The included [Render Blueprint](render.yaml) defines a web service named `fathima-portfolio` and a 1 GB persistent disk. Render requires a paid plan for persistent disks. The service runs the public portfolio and its admin under one HTTPS address. Set `ADMIN_PASSWORD` to a private password of at least 12 characters when provisioning the service. Render will show the exact public URL when it deploys.

On another Node host, set `NODE_ENV=production`, `ADMIN_PASSWORD`, `PUBLIC_ORIGIN` to the HTTPS site origin, and `PORTFOLIO_DATA_DIR` to a directory on persistent storage. The application binds to the host's `PORT`. Attachments and work records are stored together in SQLite. Local development stores them in `.data/`.

To build the static preview locally, run `node scripts/build-preview.mjs`.
