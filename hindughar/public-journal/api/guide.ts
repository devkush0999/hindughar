// Only public paths are fetched. Never forward user cookies, query strings or headers.
export async function readGuide(request: Request): Promise<Response> {
  const path = new URL(request.url).pathname;
  if (
    !/^\/(?:(?:(?:hi|mr)\/)?(?:blog(?:\/(?:[a-z0-9-]{1,80}|page\/[1-9]\d{0,4}))?\/?|blog-feed\.xml)|blog-sitemap\.xml)$/.test(
      path,
    )
  )
    return new Response("Not found", { status: 404 });
  try {
    const result = await fetch(
      "https://admin.namobudh.com/read/hindughar" + path,
      {
        signal: AbortSignal.timeout(10000),
        redirect: "error",
        cache: "no-store",
      },
    );
    if (result.status === 404)
      return new Response("Page not found", {
        status: 404,
        headers: { "Cache-Control": "no-store" },
      });
    const mime = path.endsWith(".xml") ? "application/xml" : "text/html";
    if (!result.ok || !result.headers.get("Content-Type")?.startsWith(mime))
      throw Error("Reader offline");
    let body = await result.text();
    if (
      mime === "text/html" &&
      !body.includes('rel="canonical" href="https://hindughar.com/')
    )
      throw Error("Incorrect publication");
    if (mime === "application/xml" && !body.startsWith("<?xml"))
      throw Error("Invalid XML");
    if (mime === "text/html") {
      const [home, title, preview, notify] = path.startsWith("/hi/")
        ? ["/", "अपने ज़िले के मंदिरों से जुड़ें", "ऐप की झलक", "लॉन्च की सूचना पाएँ"]
        : path.startsWith("/mr/")
          ? [
              "/mr/",
              "आपल्या जिल्ह्यातील मंदिरांशी जोडलेले रहा",
              "अ‍ॅपची झलक",
              "लॉन्चची सूचना मिळवा",
            ]
          : [
              "/en/",
              "Stay connected to your local temples",
              "Preview the app",
              "Notify me at launch",
            ];
      const contribute =
        home === "/"
          ? "अपना मंदिर सुझाएँ"
          : home === "/mr/"
            ? "मंदिर सुचवा"
            : "Suggest a temple";
      const find =
        home === "/"
          ? "मंदिर खोजें"
          : home === "/mr/"
            ? "मंदिर शोधा"
            : "Find a temple";
      const promo = `<section class="hg-app"><strong>${title}</strong><div><a href="${home}#temples">${find} →</a><a href="${home}#community">${contribute} →</a><a href="${home}#app">${preview} →</a><a href="${home}#launch">${notify}</a></div></section>`;
      body = body
        .replace(
          '<header><a href="https://hindughar.com/">HinduGhar',
          '<header><a href="' + home + '">HinduGhar',
        )
        .replace('href="https://hindughar.com/">', 'href="' + home + '">')
        .replace(
          "</head>",
          '<link rel="stylesheet" href="/journal.css"><link rel="icon" href="/mark.svg"></head>',
        )
        .replace("</main>", promo + "</main>");
    }
    const token = process.env.MIXPANEL_PROJECT_TOKEN ?? "";
    const project = /^[a-zA-Z0-9]{32}$/.test(token) ? token : "";
    const content =
      mime === "text/html"
        ? body.replace(
            "</head>",
            `<script defer src="/visitor.js" data-project="${project}"></script></head>`,
          )
        : body;
    return new Response(content, {
      headers: {
        "Content-Type": mime + "; charset=utf-8",
        "Cache-Control": "public, max-age=0, s-maxage=60",
        "X-Content-Type-Options": "nosniff",
        "Referrer-Policy": "strict-origin-when-cross-origin",
        "Content-Security-Policy":
          "default-src 'none'; script-src 'self' https://static.cloudflareinsights.com; connect-src 'self' https://api.mixpanel.com https://cloudflareinsights.com; style-src 'self' 'unsafe-inline'; img-src 'self'; font-src 'self'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'",
      },
    });
  } catch {
    return new Response(
      "Guides temporarily unavailable. Please retry shortly.",
      {
        status: 503,
        headers: { "Cache-Control": "no-store", "Retry-After": "60" },
      },
    );
  }
}

export default {
  async fetch(request: Request) {
    const url = new URL(request.url);
    const route = url.searchParams.get("route") ?? "";
    if (
      !/^[a-z0-9./-]+$/.test(route) ||
      route.includes("..") ||
      route.startsWith("/")
    )
      return new Response(null, { status: 404 });
    return readGuide(new Request("https://hindughar.com/" + route));
  },
};
