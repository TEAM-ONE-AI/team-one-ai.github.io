/* Renders projects.js into the page. Content lives in projects.js; edit that file, not this one. */
(function () {
  "use strict";

  var projects = (window.PROJECTS || []).filter(function (p) {
    return p && !p.hidden && p.title;
  });
  var team = window.TEAM || {};

  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (key) {
      if (attrs[key] === undefined || attrs[key] === null || attrs[key] === false) return;
      if (key === "text") node.textContent = attrs[key];
      else if (key === "className") node.className = attrs[key];
      else node.setAttribute(key, attrs[key]);
    });
    (children || []).forEach(function (child) {
      if (child) node.appendChild(typeof child === "string" ? document.createTextNode(child) : child);
    });
    return node;
  }

  function pad(n) {
    return n < 10 ? "0" + n : String(n);
  }

  function slug(p, i) {
    return p.id || "project-" + (i + 1);
  }

  /* Video: return an embeddable player element for a URL, or null to keep it a plain link. */
  function playerFor(url, title, poster) {
    var yt = url.match(/(?:youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{11})/);
    var vimeo = url.match(/vimeo\.com\/(?:video\/)?(\d+)/);
    var src = null;
    if (yt) src = "https://www.youtube-nocookie.com/embed/" + yt[1] + "?autoplay=1&rel=0";
    else if (vimeo) src = "https://player.vimeo.com/video/" + vimeo[1] + "?autoplay=1&dnt=1";
    if (src) {
      return el("iframe", {
        src: src,
        title: title + ": video",
        allow: "autoplay; encrypted-media; picture-in-picture; fullscreen",
        allowfullscreen: "",
        referrerpolicy: "strict-origin-when-cross-origin",
      });
    }
    if (/\.(mp4|webm|m4v)(\?|#|$)/i.test(url)) {
      return el("video", { src: url, controls: "", autoplay: "", playsinline: "", preload: "metadata", poster: poster, "aria-label": title + ": video" });
    }
    return null;
  }

  var LINKS = [
    { key: "code", label: "Code" },
    { key: "report", label: "Report" },
    { key: "video", label: "Video" },
    { key: "demo", label: "Demo" },
  ];

  var figureCount = 0;

  function renderProject(p, i) {
    var id = slug(p, i);
    var article = el("article", { className: "project reveal", id: id, "aria-labelledby": id + "-title" });

    var label = el("p", { className: "section-label" }, [
      el("span", { className: "corner", "aria-hidden": "true" }),
      el("span", { className: "section-label__num", text: pad(i + 1) }),
      p.challenge ? el("span", { text: "— " + p.challenge }) : null,
    ]);

    var main = el("div", { className: "project__main" }, [
      label,
      el("h3", { className: "project__title", id: id + "-title", text: p.title }),
      p.tagline ? el("p", { className: "project__tagline", text: p.tagline }) : null,
      p.summary ? el("p", { className: "project__summary", text: p.summary }) : null,
      p.note ? el("p", { className: "project__note", text: p.note }) : null,
    ]);

    var aside = el("div", { className: "project__aside" });
    if (p.result && (p.result.value || p.result.text)) {
      aside.appendChild(
        el("p", { className: "key-result" }, [
          el("span", { className: "key-result__label", text: "Key result" }),
          p.result.value ? el("span", { className: "key-result__value", text: p.result.value }) : null,
          p.result.text ? el("span", { className: "key-result__text", text: p.result.text }) : null,
        ])
      );
    }

    var links = p.links || {};
    var media = null; // filled below when there is a figure
    var list = el("ul", { className: "links", "aria-label": p.title + " links" });
    LINKS.forEach(function (item) {
      var url = links[item.key];
      if (!url) return;
      var poster = p.poster;
      var embeddable = item.key === "video" && playerFor(url, p.title, poster) !== null;
      var isExternal = /^https?:/i.test(url) && !embeddable;
      var a = el("a", { href: url, "data-kind": item.key }, [
        item.label,
        isExternal ? el("span", { className: "arrow", "aria-hidden": "true", text: "↗" }) : null,
      ]);
      if (item.key === "report" && /\.pdf($|[?#])/i.test(url)) a.insertBefore(document.createTextNode(" (PDF)"), a.childNodes[1] || null);
      if (embeddable) {
        a.firstChild.textContent = "Play video";
        a.addEventListener("click", function (event) {
          if (event.metaKey || event.ctrlKey || event.shiftKey) return; // let new-tab clicks through
          event.preventDefault();
          var existing = document.getElementById(id + "-player");
          if (existing) { existing.focus(); return; }
          var player = el("div", { className: "player", id: id + "-player", tabindex: "-1", role: "region", "aria-label": p.title + " video" }, [
            el("div", { className: "player__frame" }, [playerFor(url, p.title, poster)]),
          ]);
          article.insertBefore(player, media); // above the figure, or at the end when there is none
          player.focus();
        });
      }
      list.appendChild(el("li", {}, [a]));
    });
    if (list.children.length) aside.appendChild(list);

    article.appendChild(main);
    if (aside.children.length) article.appendChild(aside);
    if (p.uses && p.uses.length) {
      article.appendChild(el("ul", { className: "project__uses" }, p.uses.map(function (u) {
        return el("li", {}, [el("strong", { text: u.title }), el("span", { text: u.text })]);
      })));
    }

    (p.figures || [p.figure]).forEach(function (f) {
      if (!f || !f.src) return;
      figureCount += 1;
      var img = el("img", {
        src: f.src,
        alt: f.alt || "",
        width: f.width,
        height: f.height,
        loading: i === 0 ? "eager" : "lazy",
        decoding: "async",
      });
      if (f.width && f.height) img.style.maxWidth = "min(100%, " + (26 * f.width / f.height).toFixed(2) + "rem)";
      var frame = el("a", { className: "figure__frame", href: f.src }, [
        img,
        el("span", { className: "visually-hidden", text: " (figure " + figureCount + ", open full size)" }),
      ]);
      var wide = f.width && f.height && f.width / f.height > 2.2; // multi-panel strips scroll sideways on phones
      var figure = el("figure", { className: wide ? "figure figure--wide" : "figure" }, [
        frame,
        wide ? el("p", { className: "figure__hint", "aria-hidden": "true", text: "Swipe sideways to see every panel →" }) : null,
        f.caption
          ? el("figcaption", {}, [el("span", { className: "figure__num", text: "FIG. " + figureCount }), f.caption])
          : null,
      ]);
      media = media || figure; // the video player goes before the first figure
      article.appendChild(figure);
    });
    return article;
  }

  function renderContents(target) {
    projects.forEach(function (p, i) {
      target.appendChild(
        el("li", {}, [
          el("a", { href: "#" + slug(p, i) }, [
            el("span", { className: "contents__num", text: pad(i + 1) }),
            el("span", { className: "contents__title", text: p.title }),
            p.challenge ? el("span", { className: "contents__meta", text: p.challenge }) : null,
          ]),
        ])
      );
    });
  }

  function renderTeam() {
    var members = (team.members || []).filter(function (m) { return m && m.name; });
    var social = (team.social || []).filter(function (s) { return s && s.label && s.url; });
    var mList = document.getElementById("team-members");
    var sList = document.getElementById("team-social");
    if (mList && members.length) {
      members.forEach(function (m) {
        var name = m.url ? el("a", { href: m.url, className: "team__member-name", text: m.name }) : el("span", { className: "team__member-name", text: m.name });
        var links = (m.links || []).filter(function (l) { return l && l.label && l.url; }).map(function (l) {
          return el("li", {}, [el("a", { href: l.url, rel: "me", text: l.label })]);
        });
        mList.appendChild(el("li", {}, [name, m.role ? el("span", { className: "team__member-role", text: m.role }) : null, links.length ? el("ul", { className: "team__social team__member-links", "aria-label": m.name + " elsewhere" }, links) : null]));
      });
      mList.hidden = false;
    }
    if (sList && social.length) {
      social.forEach(function (s) {
        sList.appendChild(el("li", {}, [el("a", { href: s.url, rel: "me", text: s.label })]));
      });
      sList.hidden = false;
    }
  }

  function revealOnScroll() {
    if (!("IntersectionObserver" in window)) return;
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var items = document.querySelectorAll(".reveal");
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.05 });
    items.forEach(function (item) { io.observe(item); });
    document.documentElement.classList.add("reveal-ready");
  }

  var listEl = document.getElementById("project-list");
  if (listEl) projects.forEach(function (p, i) { listEl.appendChild(renderProject(p, i)); });
  var contentsEl = document.getElementById("contents-list");
  if (contentsEl) renderContents(contentsEl);
  renderTeam();
  revealOnScroll();

  // Projects are rendered after load, so honour a #project link in the URL now that the target exists.
  if (location.hash.length > 1) {
    var target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (target) {
      var root = document.documentElement;
      root.style.scrollBehavior = "auto"; // jump, don't animate, on first load
      target.scrollIntoView();
      root.style.scrollBehavior = "";
    }
  }
})();
