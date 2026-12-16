(function () {
  "use strict";

  var root = document.documentElement;
  var $ = function (q, el) { return (el || document).querySelector(q); };
  var $$ = function (q, el) { return Array.prototype.slice.call((el || document).querySelectorAll(q)); };
  var calm = window.matchMedia("(prefers-reduced-motion: reduce)");

  function make(tag, cls, text) {
    var el = document.createElement(tag);
    if (cls) el.className = cls;
    if (text) el.textContent = text;
    return el;
  }

  // light and dark

  function setPage(tone, keep) {
    root.dataset.page = tone;
    $$("[data-dark]").forEach(function (b) { b.setAttribute("aria-pressed", String(tone === "dark")); });
    if (keep) { try { localStorage.setItem("page", tone); } catch (e) {} }
  }

  setPage(root.dataset.page === "dark" ? "dark" : "light", false);
  $$("[data-dark]").forEach(function (b) {
    b.addEventListener("click", function () { setPage(root.dataset.page === "dark" ? "light" : "dark", true); });
  });

  // no right-click menu and no dragging away on the pictures and clips (Save video as, Open video in new tab)

  ["contextmenu", "dragstart"].forEach(function (type) {
    document.addEventListener(type, function (e) {
      if (e.target.closest && e.target.closest("video, img")) e.preventDefault();
    });
  });

  // visit counts, by Cloudflare Web Analytics (no cookies, nothing kept about who visits). Opening any page
  // with ?me stops this browser being counted; ?me=off counts it again

  (function () {
    var mine = false;
    try {
      var q = new URLSearchParams(location.search);
      if (q.has("me")) {
        if (q.get("me") === "off") localStorage.removeItem("me"); else localStorage.setItem("me", "1");
      }
      mine = localStorage.getItem("me") === "1";
    } catch (e) {}
    if (mine) return;
    var s = document.createElement("script");
    s.type = "module";
    s.src = "https://static.cloudflareinsights.com/beacon.min.js";
    s.setAttribute("data-cf-beacon", '{"token": "4f78a3e59497463e878b412216944529"}');
    document.head.appendChild(s);
  })();

  // email links: on a computer with no mail app a mailto click does nothing, so the address is copied as well

  var told = null, toldTimer = 0;
  function tell(text) {
    if (!told) {
      told = make("div", "told");
      told.setAttribute("role", "status");
      document.body.appendChild(told);
    }
    told.textContent = text;
    told.classList.add("on");
    clearTimeout(toldTimer);
    toldTimer = setTimeout(function () { told.classList.remove("on"); }, 2800);
  }
  function copy(text, done) {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(done, function () {});
      return;
    }
    var box = make("textarea");
    box.value = text;
    box.setAttribute("readonly", "");
    box.style.position = "fixed";
    box.style.opacity = "0";
    document.body.appendChild(box);
    box.select();
    try { if (document.execCommand("copy")) done(); } catch (e) {}
    document.body.removeChild(box);
  }
  $$('a[href^="mailto:"]').forEach(function (a) {
    a.addEventListener("click", function () {
      var address = a.getAttribute("href").slice(7);
      copy(address, function () { tell("Copied " + address); });
    });
  });

  // depth in the banner: the water lags behind the scroll and the pointer, the animal does not

  var hero = $(".hero");
  if (hero) {
    var planes = [[$(".plane.far"), 0.22, 5], [$(".plane.near"), 0.06, 20]];
    var px = 0, tx = 0, queued = false;
    var place = function () {
      queued = false;
      if (calm.matches) return;
      tx += (px - tx) * 0.12;
      var y = Math.max(0, Math.min(window.scrollY, hero.offsetTop + hero.offsetHeight));
      planes.forEach(function (p) {
        p[0].style.transform = "translate3d(" + (-tx * p[2]).toFixed(2) + "px," + (y * p[1]).toFixed(2) + "px,0)";
      });
      if (Math.abs(px - tx) > 0.004) ask();
    };
    var ask = function () { if (!queued) { queued = true; requestAnimationFrame(place); } };
    window.addEventListener("scroll", ask, { passive: true });
    window.addEventListener("resize", ask);
    if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      hero.addEventListener("pointermove", function (e) {
        var r = hero.getBoundingClientRect();
        px = (e.clientX - r.left) / r.width * 2 - 1;
        ask();
      });
      hero.addEventListener("pointerleave", function () { px = 0; ask(); });
    }
    place();

    // the clips start together, and only run while the banner is in view
    var clips = $$("video", hero), shape = window.matchMedia("(max-width: 700px)");
    var start = function () {
      clips.forEach(function (v) {
        v.classList.remove("on");
        v.src = "assets/img/" + (shape.matches ? "tall-" : "wide-") + v.dataset.clip + ".mp4";
        v.load();
      });
    };
    var inView = true;
    var run = function () {
      var ready = clips.every(function (v) { return v.readyState >= 3; });
      clips.forEach(function (v) {
        if (!inView) { v.pause(); return; }
        if (!ready) return;
        v.currentTime = clips[0].currentTime;
        var p = v.play();
        if (p) p.then(function () { v.classList.add("on"); }, function () {});
      });
    };
    if (!calm.matches) {
      clips.forEach(function (v) { v.muted = true; v.preload = "auto"; v.addEventListener("canplay", function () { if (v.paused) run(); }); });
      start();
      if (shape.addEventListener) shape.addEventListener("change", start);
      if ("IntersectionObserver" in window) new IntersectionObserver(function (e) {
        inView = e[e.length - 1].isIntersecting;
        run();
      }).observe(hero);
    }
  }

  // the shelf

  var all = (window.WALLPAPERS || []).filter(function (w) { return !w.hidden; });
  var money = function (n) { return "$" + (n % 1 ? n.toFixed(2) : n); };
  var price = function (w) { return w.price ? money(w.price) : "Free"; };
  // on sale: a lower price now, its usual price (`was`) shown struck through
  var onSale = function (w) { return w.price > 0 && w.was > w.price; };

  // each piece comes in the one shape it is drawn in, read from its size: "3840 x 2160"
  var dims = function (w) { var m = /(\d+)\s*[x×]\s*(\d+)/.exec(w.size || "") || [0, 16, 9]; return [+m[1], +m[2]]; };
  var is4k = function (w) { var d = dims(w); return Math.max(d[0], d[1]) >= 3840; };

  // the price, with a 4K mark before it when the file is that big
  function priceTag(w, cls, el) {
    var tag = make(el || "span", cls);
    if (is4k(w)) tag.appendChild(make("i", "q", "4K"));
    if (!onSale(w)) {
      tag.appendChild(document.createTextNode(price(w)));
      return tag;
    }
    tag.appendChild(make("span", "now", price(w)));
    var was = make("s", "was");
    was.appendChild(make("span", "hide", "usually "));
    was.appendChild(document.createTextNode(money(w.was)));
    tag.appendChild(was);
    return tag;
  }
  // the banner on every page: its prices come from the first piece on sale, and it goes once nothing is
  var bar = $(".bar"), sale = all.filter(onSale)[0];
  if (bar && sale) bar.textContent = "Launch sale: " + price(sale) + " for the first 100 orders, then " + money(sale.was);
  if (bar && !sale) bar.hidden = true;

  var ratio = function (w) { var d = dims(w); return d[0] / d[1]; };
  var shapeName = function (w) {
    var d = dims(w), a = d[0], b = d[1];
    while (b) { var r = a % b; a = b; b = r; }
    return d[0] / a + ":" + d[1] / a;
  };
  var query = new URLSearchParams(location.search);

  // a picture, or a clip of one that moves; clips only run while they are in view

  var watch = "IntersectionObserver" in window ? new IntersectionObserver(function (seen) {
    seen.forEach(function (e) {
      if (!e.isIntersecting) { e.target.pause(); return; }
      var run = e.target.play();
      if (run) run.catch(function () {});
    });
  }, { rootMargin: "80px" }) : null;

  function view(k, alt, cls) {
    var el = make(k.video ? "video" : "img", cls);
    if (!k.video) {
      el.src = k.image;
      el.alt = alt;
      el.loading = "lazy";
      return el;
    }
    el.muted = el.loop = el.playsInline = true;
    el.setAttribute("muted", "");
    el.setAttribute("playsinline", "");
    el.preload = "none";
    el.poster = k.image;
    el.src = k.video;
    if (alt) el.setAttribute("aria-label", alt); else el.setAttribute("aria-hidden", "true");
    if (watch && !calm.matches) watch.observe(el);
    return el;
  }

  function card(w) {
    var li = make("li");
    var a = make("a", "item");
    a.href = "wallpaper.html?id=" + encodeURIComponent(w.id);
    var shot = make("div", "shot"), shape = ratio(w);
    shot.appendChild(view(w, w.name));
    li.style.setProperty("--shape", shape);
    li.dataset.shape = shape;
    li.dataset.tags = (w.tags || []).join(" ");
    var line = make("div", "line");
    line.appendChild(make("b", "", w.name));
    line.appendChild(priceTag(w, "price"));
    a.appendChild(shot);
    a.appendChild(line);
    li.appendChild(a);
    return li;
  }

  var grid = $("#grid");
  if (grid) {
    var shows = {
      wide: ["Wide 4K wallpapers", function (w) { return ratio(w) > 1; }],
      tall: ["Tall wallpapers", function (w) { return ratio(w) <= 1; }],
      free: ["Free 4K wallpapers", function (w) { return !w.price || w.free; }]
    };
    var key = query.get("show");
    var list = all;
    if (Object.prototype.hasOwnProperty.call(shows, key)) {
      root.classList.add("no-hero");
      $(".banner").hidden = true;
      $("#shelf-title").textContent = shows[key][0];
      document.title = shows[key][0] + ", dwcminh.ascii";
      $('[data-nav="' + key + '"]').setAttribute("aria-current", "page");
      list = all.filter(shows[key][1]);
    }
    $(".empty").hidden = list.length > 0;
    root.classList.toggle("empty-shelf", !list.length && key === null);
    grid.hidden = !list.length;
    list.forEach(function (w) { grid.appendChild(card(w)); });
    if (key === null) filters(list);
    arrange();
  }

  // filters over the shelf, one at a time; the one picked stays in the address (?kind=nature), so a link can open on it

  function filters(list) {
    var box = $(".kinds"), said = $("#shown");
    if (!box) return;
    var has = function (w, k) { return (w.tags || []).indexOf(k) >= 0; };
    var groups = (window.GROUPS || []).map(function (g) {
      return g.filter(function (k) { return list.some(function (w) { return has(w, k[0]); }); });
    }).filter(function (g) { return g.length; });
    if (!groups.length) return;

    var buttons = [];
    var add = function (kind, label) {
      var b = make("button", "", label);
      b.type = "button";
      b.dataset.kind = kind;
      b.addEventListener("click", function () { pick(kind, true); });
      box.appendChild(b);
      buttons.push(b);
    };
    var pick = function (kind, clicked) {
      if (!buttons.some(function (b) { return b.dataset.kind === kind; })) kind = "";
      buttons.forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.kind === kind)); });
      var n = 0;
      $$("li", grid).forEach(function (li) {
        var on = !kind || li.dataset.tags.split(" ").indexOf(kind) >= 0;
        li.hidden = !on;
        if (on) n++;
      });
      arrange();
      if (!clicked) return;
      said.textContent = n + (n === 1 ? " wallpaper" : " wallpapers");
      if (!calm.matches && grid.animate) grid.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 220, easing: "ease-out" });
      try {
        var q = new URLSearchParams(location.search);
        if (kind) q.set("kind", kind); else q.delete("kind");
        var s = q.toString();
        history.replaceState(null, "", location.pathname + (s ? "?" + s : "") + location.hash);
      } catch (e) {}
    };

    add("", "All");
    groups.forEach(function (g) {
      box.appendChild(make("span", "sep")).setAttribute("aria-hidden", "true");
      g.forEach(function (k) { add(k[0], k[1]); });
    });
    box.hidden = false;
    pick(query.get("kind") || "", false);
  }

  // rows: as many pictures as fit, then the row is stretched to the full width at one height;
  // the last row, which may not fill it, keeps the height of the row above, never taller;
  // a shelf of one short row is as tall as a full row of pictures like its own, so it matches the longer shelves

  function rows(ul) {
    // the width to the fraction of a pixel (clientWidth rounds it, and a row a hair too wide breaks in two), less half a pixel
    var cs = getComputedStyle(ul), full = ul.getBoundingClientRect().width - 0.5, gap = parseFloat(cs.columnGap);
    if (full <= 0) return;
    var probe = make("li");
    probe.style.cssText = "position:absolute;visibility:hidden;--shape:1";
    ul.appendChild(probe);
    var tall = probe.offsetWidth;
    ul.removeChild(probe);
    // would a row of these shapes break here, with this one next
    var fills = function (shapes, next) {
      var sum = shapes.reduce(function (s, x) { return s + x * tall + gap; }, -gap);
      return sum >= full * 0.98 || (next && sum + gap + next * tall > full * 1.35);
    };
    var above = 0, row = [], lay = function (last) {
      var shape = 0, fixed = gap * (row.length - 1);
      row.forEach(function (li) {
        shape += +li.dataset.shape;
        fixed += 8 * ($$(".shot > *", li).length - 1);
      });
      var h = (full - fixed) / shape;
      if (last && !above) {
        var shapes = row.map(function (li) { return +li.dataset.shape; }), more = shapes[shapes.length - 1];
        for (var k = 0; k < 24 && !fills(shapes, more); k++) shapes.push(more);
        var sum = shapes.reduce(function (s, x) { return s + x; }, 0);
        above = (full - fixed - gap * (shapes.length - row.length)) / sum;
      }
      if (last) h = Math.min(h, above || tall);
      above = h;
      row.forEach(function (li) {
        li.style.width = Math.floor((li.dataset.shape * h + 8 * ($$(".shot > *", li).length - 1)) * 100) / 100 - 0.02 + "px";
      });
      row = [];
    };
    var list = $$("li", ul).filter(function (li) { return !li.hidden; });     // a filtered-out card takes no room
    list.forEach(function (li, i) {
      row.push(li);
      var next = list[i + 1];
      if (fills(row.map(function (x) { return +x.dataset.shape; }), next && +next.dataset.shape)) lay(false);
    });
    if (row.length) lay(true);
  }

  function arrange() { $$(".grid").forEach(rows); }
  window.addEventListener("resize", arrange);

  // one wallpaper

  var piece = $(".piece");
  if (piece) {
    var w = all.filter(function (x) { return x.id === query.get("id"); })[0];
    if (!w) {
      $(".missing").hidden = false;
      return;
    }
    piece.hidden = false;
    document.title = w.name + ", dwcminh.ascii";
    $(".about h1").textContent = w.name;
    $(".about .price").replaceWith(priceTag(w, "price", "p"));
    $(".about .note").textContent = w.note || "";
    $(".about .note").hidden = !w.note;

    var buy = $(".about .btn");
    if (w.link) {
      buy.href = w.link;
      buy.textContent = w.price ? "Buy" : "Download";
      // a Payhip link opens its checkout over the page; without the script it is a plain link
      var ph = /payhip\.com\/b\/(\w+)/.exec(w.link);
      if (ph) {
        buy.classList.add("payhip-buy-button");
        buy.setAttribute("data-product", ph[1]);
        buy.setAttribute("data-theme", "none");
        var s = make("script");
        s.src = "https://payhip.com/payhip.js";
        document.body.appendChild(s);
      } else if (w.price) {
        // any other paid link (a PayPal payment link): pay in a new tab, the file follows by email
        buy.target = "_blank";
        $(".about .mail").hidden = false;
      } else if (!/^https?:/.test(w.link)) {
        // a free file kept on this site: save it rather than play it in the tab
        buy.setAttribute("download", "");
      }
    } else {
      buy.textContent = "Not on sale yet";
      buy.removeAttribute("href");
      buy.setAttribute("aria-disabled", "true");
    }

    // a free piece can carry a PayPal link for a tip, under its Download button;
    // pressing Download starts the file and then asks, once, whether to leave one
    var tip = $(".about .tip");
    if (w.tip && !w.price) {
      tip.href = w.tip;
      tip.hidden = false;
      var ask = $("dialog.ask");
      if (ask && ask.showModal && w.link) {
        var leave = $(".choices .btn", ask);
        leave.href = w.tip;
        leave.addEventListener("click", function () { ask.close(); });
        ask.addEventListener("click", function (e) { if (e.target === ask) ask.close(); });     // a click on the dimmed page around it
        var asked = false;
        buy.addEventListener("click", function () {
          if (asked) return;
          asked = true;
          setTimeout(function () { ask.showModal(); }, 250);
        });
      }
    }

    var free = $(".about .free");
    if (w.free) free.href = w.free; else free.hidden = true;

    var frame = $(".frame");
    frame.style.setProperty("--shape", ratio(w));
    frame.appendChild(view(w, w.name));

    var sizes = $(".sizes tbody");
    [["Size", w.size && (w.size + (is4k(w) ? " (4K)" : ""))], ["Shape", shapeName(w)]].forEach(function (k) {
      if (!k[1]) return;
      var tr = make("tr"), th = make("th", "", k[0]);
      th.scope = "row";
      tr.appendChild(th);
      tr.appendChild(make("td", "", k[1]));
      sizes.appendChild(tr);
    });

    var rest = all.filter(function (x) { return x !== w; }).slice(0, 4);
    $(".more").hidden = !rest.length;
    rest.forEach(function (x) { $(".more .grid").appendChild(card(x)); });
    arrange();
  }
})();
