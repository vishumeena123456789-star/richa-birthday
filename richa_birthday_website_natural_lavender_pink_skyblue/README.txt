BIRTHDAY WEBSITE — FIRST VERSION

Files:
- index.html: the interactive birthday website
- netlify/functions/gallery.mjs: secure server-side connection to your Supabase Edge Function
- netlify.toml: Netlify configuration

IMPORTANT:
1. Do not put GALLERY_TOKEN in index.html or any browser-side JavaScript.
2. In Netlify site settings, add environment variables:
   SUPABASE_URL = https://dwebvzkyudzmwskbpani.supabase.co
   GALLERY_TOKEN = the same secret value saved in Supabase Edge Function Secrets
3. Redeploy after adding environment variables.

The gallery calls /.netlify/functions/gallery. That Netlify Function adds the secret header on the server, so the token is not exposed to visitors.

This is a starter design. Replace the sample birthday text and gift notes with your own words before sharing the site.
