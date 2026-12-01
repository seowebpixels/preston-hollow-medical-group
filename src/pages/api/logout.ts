import type { APIRoute } from "astro";

export const POST: APIRoute = async ({ cookies, redirect }) => {
  cookies.delete("session_token", {
    path: "/",
  });
  return new Response(JSON.stringify({ success: true }), { status: 200 });
};