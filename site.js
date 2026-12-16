// Preserve old links from invitations, the guide and the hosted signup flow.
const isFile = location.protocol === "file:";
const home = document.querySelector(".products");
function forwardSection() {
  const sections = {
    how:"how", see:"see", safety:"safety", ways:"try", needs:"try",
    progress:"join", about:"about", questions:"questions", join:"join"
  };
  const section = location.hash.slice(1);
  if (!Object.hasOwn(sections, section)) return;
  const destination = new URL(isFile ? "assistant/index.html" : "assistant/", location.href);
  destination.search = location.search;
  destination.hash = sections[section];
  location.replace(destination);
}
if (home) {
  forwardSection();
  window.addEventListener("hashchange", forwardSection);
}

// A local file preview has no directory index. Hosted services keep their public URLs.
if (isFile) {
  for (const link of document.querySelectorAll("a[href]")) {
    const href = link.getAttribute("href");
    if (link.protocol !== "file:" || href.startsWith("#")) continue;
    if (href === "../try/") {
      link.href = "../try/demo.html#form";
      link.firstChild.textContent = "Preview the free week form ";
    } else if (/^(\.\.\/)?guide\//.test(href)) {
      link.href = "https://tugboat.bot/" + href.replace(/^\.\.\//,"");
    } else if (link.pathname.endsWith("/")) {
      link.pathname += "index.html";
    }
  }
}
