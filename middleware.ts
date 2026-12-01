import { defineMiddleware} from "astro:middleware";

export const onRequest = defineMiddleware(async (context, next) => {
  const url = new URL(context.request.url);

  if (url.pathname.startsWith("/admin")) {
    const sessionCookie = context.cookies.get("session_token");

    if (!sessionCookie || !sessionCookie.value) {
      return context.redirect("/login");
    }

    try {
      const isValid = verifySession(sessionCookie.value);
      if (!isValid) {
        return context.redirect("/login");
      }
    } catch (error) {
      return context.redirect("/login");
    }
  }

  return next();
});

function verifySession(token: string): boolean {
  return token === "valid-demo-token";
}