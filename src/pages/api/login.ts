import type { APIRoute } from "astro";

export const POST: APIRoute = async ({ request, cookies }) => {
  const data = await request.formData();
  const username = data.get("username");
  const password = data.get("password");

  if (username === "demo" && password === "demo1") {
    cookies.set("session_token", "valid-demo-token", {
      path: "/",
      httpOnly: true,
      secure: false,
      sameSite: "strict",
    });
    return new Response(JSON.stringify({ success: true }), { status: 200 });
  }

  return new Response(JSON.stringify({ error: "Invalid credentials" }), {
    status: 401,
  });
};