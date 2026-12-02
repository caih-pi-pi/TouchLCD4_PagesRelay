export default {
  fetch(request, env) {
    const { pathname } = new URL(request.url);
    if (pathname === "/mqtt" || pathname.startsWith("/api/")) {
      return env.TOUCHLCD4.fetch(request);
    }
    return env.ASSETS.fetch(request);
  },
};
