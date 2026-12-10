export default async (request) => {
  if (request.method !== "GET") {
    return new Response(JSON.stringify({ error: "Method not allowed" }), {
      status: 405, headers: { "Content-Type": "application/json" }
    });
  }
  const supabaseUrl = process.env.SUPABASE_URL;
  const galleryToken = process.env.GALLERY_TOKEN;
  if (!supabaseUrl || !galleryToken) {
    return new Response(JSON.stringify({ error: "Missing server configuration" }), {
      status: 500, headers: { "Content-Type": "application/json" }
    });
  }
  try {
    const response = await fetch(`${supabaseUrl}/functions/v1/cute-memories`, {
      method: "GET",
      headers: { "x-gallery-token": galleryToken }
    });
    const body = await response.text();
    return new Response(body, {
      status: response.status,
      headers: { "Content-Type": "application/json", "Cache-Control": "no-store" }
    });
  } catch {
    return new Response(JSON.stringify({ error: "Unable to reach memories service" }), {
      status: 502, headers: { "Content-Type": "application/json" }
    });
  }
};