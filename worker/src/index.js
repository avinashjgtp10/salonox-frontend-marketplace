// Routes <domain>/marketplace/* to the Cloudflare Pages project that hosts the
// marketplace build. Everything else on the domain is untouched because the
// Worker routes only match /marketplace and /marketplace/*.
export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/marketplace") {
      return Response.redirect(`${url.origin}/marketplace/`, 301);
    }

    const target = new URL(url.pathname + url.search, env.PAGES_ORIGIN);
    return fetch(new Request(target, request));
  },
};
