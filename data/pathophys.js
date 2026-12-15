/*
  Pathophysiology section (Anna, 2026-12-15): every disease or condition each GU lecture talks about,
  listed lecture by lecture in class-schedule order. Inclusive on purpose: injuries, external causes
  (hair tourniquet, zipper injury), congenital findings, complications and the named causes a lecture
  lists all count. For now it is names only; each name opens its own page, which says "coming soon"
  until that condition's pathophysiology is written.

  One file per syllabus lecture, data/pathophys-<lecture id>.js (lecture ids = data/lectures-index.js,
  so the Urology Disorders class is four lectures: incontinence, neurogenic-bladder, bph,
  chronic-urinary-retention). Script tags go between this file and pathophys.js.

    Pathophys.lecture("<lecture id>", { by: "Professor", deck: "short deck note", groups: [
      Pathophys.G("Group heading", [ "Name", ["Name", "short note"], ["Name", "note", "explicit-id"] ])
    ] })

  Item ids are "<lecture id>|<slug of name>" (or the explicit id). They will become progress keys
  and detail-page keys, so once content exists never rename an id: if a name changes, give the old
  slug as the explicit id. The same condition in two lectures is matched by slug and cross-linked
  ("Also in"); give an explicit `same` slug in a note-object if the names differ (see `alias` below).

  Detail pages (next step, not built yet): Pathophys.detail("<item id>", { html: "..." }) in
  data/pathophys-detail-<lecture id>.js. Until then the engine shows a "coming soon" page.
*/
(function () {
  "use strict";
  var reg = window.GU_PATHOPHYS = window.GU_PATHOPHYS || { lectures: [], details: {}, alias: {} };

  function slug(name) {
    return String(name).toLowerCase()
      .replace(/['’]/g, "")
      .replace(/ö/g, "o").replace(/é/g, "e")
      .replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
  }

  window.Pathophys = {
    slug: slug,
    G: function (name, items) {
      return {
        name: name,
        items: items.map(function (it) {
          var a = Array.isArray(it) ? it : [it];
          return { name: a[0], note: a[1] || "", slug: a[2] || slug(a[0]) };
        })
      };
    },
    lecture: function (id, opts) {
      opts = opts || {};
      var L = { id: id, by: opts.by || "", deck: opts.deck || "", groups: opts.groups || [] };
      L.groups.forEach(function (g) {
        g.items.forEach(function (it) { it.id = id + "|" + it.slug; it.lecture = id; it.group = g.name; });
      });
      reg.lectures.push(L);
      return L;
    },
    // Same condition under different names in two lectures: Pathophys.same("slug-a", "slug-b", ...)
    same: function () {
      var list = Array.prototype.slice.call(arguments);
      list.forEach(function (s) { reg.alias[s] = list[0]; });
    },
    detail: function (itemId, content) { reg.details[itemId] = content; }
  };
}());
