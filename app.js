if (!window.SITE || !window.ARTICLES) {
  document.body.innerHTML = '<div style="font-family:sans-serif;padding:32px;max-width:560px;margin:auto"><h2>Stories file did not load</h2><p>Make sure <b>articles.js</b> is in the same place as index.html (not inside a folder), then refresh.</p></div>';
  throw new Error("articles.js missing");
}
(function () {
  var CATS = ["South Africa", "World", "Business", "Technology", "Sport", "Culture", "Lifestyle"];
  var S = window.SITE, A = window.ARTICLES;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var esc = function (t) { return String(t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var slugCat = function (c) { return c.toLowerCase().replace(/\s+/g, "-"); };
  var catUrl = function (c) { return "index.html?cat=" + slugCat(c); };
  var artUrl = function (a) { return "article.html?slug=" + a.slug; };
  var mins = function (a) { return Math.max(1, Math.ceil(a.content.join(" ").split(/\s+/).length / 220)); };
  var fmt = function (d) { return new Date(d).toLocaleDateString("en-ZA", { day: "numeric", month: "short", year: "numeric" }); };
  var params = new URLSearchParams(location.search);

  var I = function (p) { return '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + p + "</svg>"; };
  var ICON = {
    up: I('<path d="M7 17 17 7M7 7h10v10"/>'),
    right: I('<path d="M5 12h14M12 5l7 7-7 7"/>'),
    left: I('<path d="M19 12H5M12 19l-7-7 7-7"/>'),
    search: I('<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>'),
    menu: I('<path d="M4 6h16M4 12h16M4 18h16"/>'),
    x: I('<path d="M18 6 6 18M6 6l12 12"/>'),
    mark: I('<path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>'),
    share: I('<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/>'),
    mail: I('<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>'),
    trend: I('<path d="m22 7-8.5 8.5-5-5L2 17M16 7h6v6"/>')
  };

  var saved = [];
  try { saved = JSON.parse(localStorage.getItem("cv-saved") || "[]"); } catch (e) {}
  function toggleSave(id) {
    saved = saved.indexOf(id) > -1 ? saved.filter(function (x) { return x !== id; }) : saved.concat(id);
    try { localStorage.setItem("cv-saved", JSON.stringify(saved)); } catch (e) {}
    toast(saved.indexOf(id) > -1 ? "Story added to your reading list" : "Story removed from your reading list");
    render();
  }
  function toast(msg) {
    var t = document.createElement("div");
    t.textContent = msg;
    t.style.cssText = "position:fixed;left:50%;bottom:24px;transform:translateX(-50%);background:#171717;color:#fff;padding:12px 18px;border-radius:6px;z-index:200;font-size:14px";
    document.body.appendChild(t);
    setTimeout(function () { t.remove(); }, 2200);
  }
  var saveBtn = function (id, labeled) {
    var on = saved.indexOf(id) > -1;
    return '<button class="save-button ' + (on ? "is-saved" : "") + '" data-save="' + id + '" aria-pressed="' + on + '" aria-label="Save story">' + ICON.mark.replace('fill="none"', on ? 'fill="currentColor"' : 'fill="none"') + (labeled ? (on ? " Saved" : " Save story") : "") + "</button>";
  };
  var card = function (a, lead) {
    return '<article class="story-card ' + (lead ? "lead-story" : "") + '"><a href="' + artUrl(a) + '" class="story-image"><img src="' + a.coverImage + '" alt="' + esc(a.title) + '" loading="' + (lead ? "eager" : "lazy") + '">' + (lead ? '<span class="image-label">IN FOCUS</span>' : "") + '</a><div class="story-category"><a href="' + catUrl(a.category) + '">' + a.category + "</a>" + (a.sample ? '<span class="sample-tag">Sample story</span>' : "") + '</div><h2><a href="' + artUrl(a) + '">' + esc(a.title) + "</a></h2>" + (lead ? '<p class="story-summary">' + esc(a.summary) + "</p>" : "") + '<div class="story-meta"><span>' + fmt(a.date) + '</span><span class="meta-dot">·</span><span>' + mins(a) + " min read</span>" + saveBtn(a.id) + "</div></article>";
  };
  var fbHref = /^\[/.test(S.facebook) ? "#" : S.facebook;
  var mailHref = "mailto:" + S.email + "?subject=Subscribe%20to%20Clearview%20News24";
  var newsletter = function (compact) {
    return '<section ' + (compact ? "" : 'id="newsletter"') + ' class="newsletter ' + (compact ? "compact" : "") + '"><div class="newsletter-symbol">' + ICON.mail + '</div><span class="eyebrow">THE DAILY DROP</span><h2>A little perspective.<br>In your inbox.</h2><p>Join our mailing list for news and fresh perspectives from Clearview News24.</p><div class="subscribed" style="display:block"><a class="primary-button" href="' + mailHref + '" style="display:inline-flex;gap:8px;align-items:center">Count me in ' + ICON.right + '</a></div></section>';
  };

  function layout(main) {
    var cur = params.get("cat"), pg = location.pathname;
    var date = new Date().toLocaleDateString("en-ZA", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
    var nav = '<a href="index.html" class="' + (!cur && !params.get("saved") && /index|\/$/.test(pg) ? "active" : "") + '">Latest</a>' + CATS.map(function (c) { return '<a href="' + catUrl(c) + '" class="' + (cur === slugCat(c) ? "active" : "") + '">' + c + "</a>"; }).join("");
    var ticker = A.slice(0, 5).map(function (a) { return '<a href="' + artUrl(a) + '" class="top-stories-link"><span class="top-stories-dot"></span>' + esc(a.title) + "</a>"; }).join("");
    var logo = '<a href="index.html" class="wordmark" aria-label="Clearview News24 home"><img class="brand-logo" src="clearview-news24-logo.png" alt=""><span class="wordmark-label">Clearview News24</span></a>';
    document.body.innerHTML =
      '<a href="#main-content" class="skip-link">Skip to content</a>' +
      '<header class="site-header"><div class="masthead wrap"><div class="utility-row"><span>' + date + '</span><span class="independent"><i></i> INDEPENDENT. INQUISITIVE. INFORMED.</span><a href="' + fbHref + '" class="newsroom-link">Follow us ' + ICON.up + '</a></div><div class="brand-row">' + logo + '<p class="brand-tagline">The stories that matter.<br>The perspective you need.</p><div class="header-actions"><a class="subscribe-button" href="#newsletter">Subscribe ' + ICON.up + '</a><button class="header-icon" id="sbtn" aria-label="Search stories">' + ICON.search + '</button><button class="header-icon mobile-menu" id="mbtn" aria-label="Open navigation">' + ICON.menu + "</button></div></div></div></header>" +
      '<div class="nav-shell"><nav aria-label="News categories" class="category-nav wrap" id="nav"><div class="category-links">' + nav + '</div><a href="index.html?saved=1" class="reading-link ' + (params.get("saved") ? "active" : "") + '">' + ICON.mark + " My reading list" + (saved.length ? '<span class="saved-count">' + saved.length + "</span>" : "") + "</a></nav></div>" +
      '<section class="top-stories-shell"><div class="top-stories-wrap"><span class="top-stories-label">TOP STORIES</span><div class="top-stories-viewport"><div class="top-stories-track"><div class="top-stories-group">' + ticker + '</div><div class="top-stories-group" aria-hidden="true">' + ticker + "</div></div></div></div></section>" +
      '<div class="search-panel" id="spanel" style="display:none"><form class="wrap" id="sform">' + ICON.search + '<input id="sinput" aria-label="Search news" placeholder="Search stories, topics, and ideas…"><button class="primary-button">Search ' + ICON.right + "</button></form></div>" +
      '<main id="main-content">' + main + "</main>" +
      '<footer class="site-footer"><div class="wrap footer-main"><div class="footer-brand">' + logo + '<p>Independent voices. Meaningful stories.<br>A fresh perspective on the world around us.</p><a href="about.html" class="text-link">About Clearview News24 ' + ICON.up + '</a></div><div class="footer-links"><span class="eyebrow">EXPLORE</span>' + CATS.slice(0, 5).map(function (c) { return '<a href="' + catUrl(c) + '">' + c + "</a>"; }).join("") + "</div>" + newsletter(false) + '</div><div class="wrap footer-bottom"><span>© ' + new Date().getFullYear() + " Clearview News24. All rights reserved.</span><span>Made for curious minds.</span></div></footer>";
    $("#mbtn").onclick = function () { $("#nav").classList.toggle("menu-open"); };
    $("#sbtn").onclick = function () { var p = $("#spanel"); p.style.display = p.style.display === "none" ? "block" : "none"; $("#sinput").focus(); };
    $("#sform").onsubmit = function (e) { e.preventDefault(); location.href = "index.html?q=" + encodeURIComponent($("#sinput").value.trim()); };
    document.querySelectorAll("[data-save]").forEach(function (b) { b.onclick = function () { toggleSave(Number(b.dataset.save)); }; });
    var sh = $("#share"); if (sh) sh.onclick = function () { navigator.clipboard.writeText(location.href).then(function () { toast("Story link copied"); }, function () { toast("Copy the link from your address bar"); }); };
    var lm = $("#more"); if (lm) lm.onclick = function () { limit += 6; render(); };
  }

  var limit = 6;
  var page = document.body.dataset.page;

  function home() {
    var q = params.get("q") || "", cs = params.get("cat"), sv = params.get("saved");
    var cat = cs && CATS.filter(function (c) { return slugCat(c) === cs; })[0];
    var list = A.filter(function (a) {
      return (!cat || a.category === cat) && (!sv || saved.indexOf(a.id) > -1) && (!q || (a.title + a.summary + a.content.join(" ") + a.category).toLowerCase().indexOf(q.toLowerCase()) > -1);
    });
    var listing = cat || q || sv;
    document.title = (cat ? cat + " | " : q ? "Search: " + q + " | " : "") + "Clearview News24";
    var h1 = q ? "Search results for “" + esc(q) + "”" : sv ? "My reading list" : cat || "The stories that matter.";
    var head = '<div class="brief-strip"><span class="brief-label">THE BRIEF</span><p>Local voices. Global stories. A little more perspective.</p><a href="about.html">A different kind of daily ' + ICON.up + '</a></div><div class="edition-heading"><div><span class="eyebrow">' + (listing ? "EXPLORE THE STORIES" : "YOUR DAILY PERSPECTIVE") + "</span><h1>" + h1 + '</h1></div><span class="edition-status"><i></i> ' + (listing ? list.length + (list.length === 1 ? " story" : " stories") : "Selected for you") + "</span></div>" + (A.some(function (a) { return a.sample; }) && !listing ? '<div class="sample-notice"><span>EXAMPLE EDITION</span>Sample stories show how your publication will look. Replace them with your own reporting in articles.js.</div>' : "");
    var body;
    if (!list.length) {
      body = '<div class="empty-state"><h2>' + (sv ? "Good stories are worth keeping." : q ? "No stories found." : "The next story starts here.") + "</h2><p>" + (sv ? "Tap the bookmark on any story to save it here." : "Try a different keyword or explore a category.") + '</p><a href="index.html" class="primary-button">Explore the news ' + ICON.right + "</a></div>";
    } else if (listing) {
      body = '<div class="listing-grid">' + list.slice(0, limit).map(function (a) { return card(a); }).join("") + "</div>" + (limit < list.length ? '<button class="load-more" id="more">Load more stories ' + ICON.right + "</button>" : "");
    } else {
      var lead = A.filter(function (a) { return a.featured; })[0] || A[0];
      var sup = A.filter(function (a) { return a.id !== lead.id; }).slice(0, 2);
      var latest = A.filter(function (a) { return a.id !== lead.id && sup.indexOf(a) < 0; });
      body = '<div class="front-page"><div class="front-main"><div class="top-stories">' + card(lead, true) + '<div class="supporting-stories">' + sup.map(function (a) { return card(a); }).join("") + '</div></div><section class="latest-section"><div class="section-heading"><h2>Fresh off the press<span>.</span></h2></div><div id="latest-stories" class="latest-grid">' + latest.slice(0, limit).map(function (a) { return card(a); }).join("") + "</div>" + (limit < latest.length ? '<button class="load-more" id="more">More stories ' + ICON.right + "</button>" : "") + '</section></div><aside class="front-sidebar"><div class="sidebar-title">' + ICON.trend + '<h2>Worth your time</h2></div><p class="sidebar-intro">A few stories to get you thinking.</p><ol class="trending-list">' + A.slice(3, 7).map(function (a, i) { return '<li><span class="trending-number">0' + (i + 1) + '</span><div><a href="' + catUrl(a.category) + '" class="story-category">' + a.category + '</a><h3><a href="' + artUrl(a) + '">' + esc(a.title) + "</a></h3></div></li>"; }).join("") + "</ol>" + newsletter(true) + '<div class="editor-note"><span class="eyebrow">FROM THE EDITOR</span><h3>There’s always more<br>to the story.</h3><p>We believe in asking better questions, listening to local voices, and looking beyond the headline.</p><a href="about.html">What we’re about ' + ICON.up + '</a></div></aside></div><section class="explore-strip"><div><span class="eyebrow">FOLLOW YOUR CURIOSITY</span><h2>Your world. Your perspective.</h2></div><div class="topic-pills">' + CATS.map(function (c) { return '<a href="' + catUrl(c) + '">' + c + " " + ICON.up + "</a>"; }).join("") + "</div></section>";
    }
    layout('<div class="wrap">' + head + body + "</div>");
  }

  function article() {
    var a = A.filter(function (x) { return x.slug === params.get("slug"); })[0];
    if (!a) { layout('<div class="wrap"><div class="empty-state"><h2>Story not found.</h2><p>It may have been moved or removed.</p><a href="index.html" class="primary-button">Back to the news ' + ICON.right + "</a></div></div>"); return; }
    document.title = a.title + " | Clearview News24";
    var related = A.filter(function (x) { return x.id !== a.id; }).sort(function (x, y) { return Number(y.category === a.category) - Number(x.category === a.category); }).slice(0, 3);
    layout('<div class="wrap article-page"><a href="' + catUrl(a.category) + '" class="back-link">' + ICON.left + " Back to " + a.category + '</a><div class="article-heading"><a href="' + catUrl(a.category) + '" class="story-category">' + a.category + "</a><h1>" + esc(a.title) + '</h1><p class="article-deck">' + esc(a.summary) + '</p><div class="article-byline"><div><span class="byline-avatar">' + esc(a.author.charAt(0)) + "</span><div><strong>By " + esc(a.author) + "</strong><span>" + fmt(a.date) + ' <span class="meta-dot">·</span> ' + mins(a) + ' min read</span></div></div><div class="article-actions">' + saveBtn(a.id, true) + '<button id="share">' + ICON.share + " Share</button></div></div></div>" + (a.coverImage ? '<figure class="article-cover"><img src="' + a.coverImage + '" alt="' + esc(a.title) + '">' + (a.caption ? "<figcaption>" + esc(a.caption) + "</figcaption>" : "") + "</figure>" : "") + '<div class="article-body">' + (a.sample ? '<div class="article-sample"><strong>Sample story</strong><p>This is example content, not verified news. Replace it with your original reporting in articles.js.</p></div>' : "") + a.content.map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("") + '<div class="article-end"><span>Clearview News24<span class="green-dot">.</span></span>' + saveBtn(a.id, true) + '</div></div><section class="related-stories"><div class="section-heading"><h2>There’s more to the story<span>.</span></h2><a href="' + catUrl(a.category) + '">Explore ' + a.category + " " + ICON.up + '</a></div><div class="latest-grid">' + related.map(function (x) { return card(x); }).join("") + "</div></section></div>");
    window.scrollTo(0, 0);
  }

  function about() {
    document.title = "About Clearview News24";
    layout('<div class="wrap about-page"><div class="about-intro"><span class="eyebrow">A DIFFERENT KIND OF DAILY</span><h1>There’s always more<br>to the story<span>.</span></h1><p>Clearview News24 is a home for independent voices, thoughtful reporting, and the stories that connect us.</p></div><div class="about-photo"><img src="waterfront.jpg" alt="Cape Town waterfront"></div><div class="about-copy"><span class="eyebrow">OUR PERSPECTIVE</span><h2>Local roots.<br>An open-minded outlook.</h2><div><p>We believe a good publication should help you understand the world, not just keep up with it. This is a space for stories from South Africa and beyond, with room for business, technology, sport, culture, and everyday life.</p><p>Our aim is simple: ask better questions, make room for different perspectives, and bring you closer to the people behind the headlines.</p></div></div></div>');
  }

  function render() { (page === "article" ? article : page === "about" ? about : home)(); }
  render();
})();
