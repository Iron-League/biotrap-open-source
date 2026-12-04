/* ==========================================================================
   BioTrap · Iron League — recursos interativos da documentação
   - Lista de materiais (progresso, custo, cópia, impressão, CSV)
   - Progresso da montagem por etapas
   - Visualizador 3D de peças (Three.js)
   - Gráfico comparativo entre versões (Chart.js)
   Todo o progresso fica no localStorage do navegador — sem cadastro.
   Licença: MIT
   ========================================================================== */
(function () {
  "use strict";

  var LANG = (document.documentElement.lang || "pt").slice(0, 2) === "en" ? "en" : "pt";
  var T = {
    pt: {
      tbc: "A confirmar", qty: "Quantidade", fn: "Função", specs: "Especificações", est: "Preço estimado",
      yourCost: "Seu custo (R$)", subtotal: "Subtotal", noPhoto: "Foto pendente", search: "busca",
      acquired: "Itens adquiridos", estTotal: "Custo estimado (dados da equipe)", yourTotal: "Seu custo total",
      pendingInfo: "Itens com dados a confirmar", unknownPrices: "itens sem preço confirmado",
      fromInputs: "soma dos valores que você digitou", copied: "Lista copiada para a área de transferência.",
      copyFail: "Não foi possível copiar automaticamente.", resetQ: "Apagar o progresso salvo neste navegador?",
      loadErr: "Não foi possível carregar os dados. Verifique sua conexão ou abra o arquivo no GitHub.",
      listHeader: "BioTrap — Lista de materiais", bought: "comprado", toBuy: "a comprar",
      noResults: "Nenhum item corresponde à busca.",
      filePending: "Arquivo 3D ainda não publicado pela equipe.",
      chooseLocal: "Você pode visualizar um STL do seu computador com o botão “Abrir STL local”.",
      loading3d: "Carregando visualizador 3D…", fail3d: "Não foi possível carregar o visualizador 3D.",
      hud: "Arraste para girar · role para aproximar · botão direito para mover",
      dims: "Dimensões", material: "Material", layer: "Altura de camada", infill: "Preenchimento",
      supports: "Suportes", orient: "Orientação", download: "Baixar STL", downloadStep: "Baixar STEP",
      units: "unid. do arquivo", mortality: "Mortalidade observada (%)", notMeasured: "sem medição publicada"
    },
    en: {
      tbc: "To be confirmed", qty: "Quantity", fn: "Function", specs: "Specifications", est: "Estimated price",
      yourCost: "Your cost (R$)", subtotal: "Subtotal", noPhoto: "Photo pending", search: "search",
      acquired: "Items acquired", estTotal: "Estimated cost (team data)", yourTotal: "Your total cost",
      pendingInfo: "Items with data to confirm", unknownPrices: "items without confirmed price",
      fromInputs: "sum of the values you typed", copied: "List copied to clipboard.",
      copyFail: "Could not copy automatically.", resetQ: "Erase the progress saved in this browser?",
      loadErr: "Could not load the data. Check your connection or open the file on GitHub.",
      listHeader: "BioTrap — Bill of materials", bought: "bought", toBuy: "to buy",
      noResults: "No item matches your search.",
      filePending: "3D file not yet published by the team.",
      chooseLocal: "You can preview an STL from your computer with the “Open local STL” button.",
      loading3d: "Loading 3D viewer…", fail3d: "Could not load the 3D viewer.",
      hud: "Drag to rotate · scroll to zoom · right-click to pan",
      dims: "Dimensions", material: "Material", layer: "Layer height", infill: "Infill",
      supports: "Supports", orient: "Orientation", download: "Download STL", downloadStep: "Download STEP",
      units: "file units", mortality: "Observed mortality (%)", notMeasured: "no published measurement"
    }
  }[LANG];

  /* ---------- utilidades ---------- */
  function siteBase() {
    var el = document.getElementById("__config");
    var base = ".";
    try { base = JSON.parse(el.textContent).base || "."; } catch (e) { /* noop */ }
    var url = new URL(base.replace(/\/?$/, "/"), location.href);
    // Os arquivos do repositório são publicados uma única vez na raiz do site.
    if (LANG === "en") url = new URL(url.pathname.replace(/\/en\/$/, "/"), url);
    return url;
  }
  function repoFile(path) { return new URL("files/" + path, siteBase()).href; }
  function tr(obj) { if (obj == null) return null; if (typeof obj === "string") return obj; return obj[LANG] || obj.pt || null; }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]; }); }
  function tbc() { return '<span class="bt-tbc">' + esc(T.tbc) + "</span>"; }
  function val(v, suffix) { return v == null || v === "" ? tbc() : esc(v) + (suffix || ""); }
  function brl(n) { return n.toLocaleString(LANG === "en" ? "en-US" : "pt-BR", { style: "currency", currency: "BRL" }); }
  function store(key) {
    return {
      get: function () { try { return JSON.parse(localStorage.getItem(key)) || {}; } catch (e) { return {}; } },
      set: function (v) { try { localStorage.setItem(key, JSON.stringify(v)); } catch (e) { /* armazenamento indisponível */ } },
      clear: function () { try { localStorage.removeItem(key); } catch (e) { /* noop */ } }
    };
  }
  function loadScript(src) {
    return new Promise(function (resolve, reject) {
      if (document.querySelector('script[src="' + src + '"]')) return resolve();
      var s = document.createElement("script"); s.src = src; s.async = false;
      s.onload = resolve; s.onerror = function () { reject(new Error(src)); };
      document.head.appendChild(s);
    });
  }
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text);
    return new Promise(function (resolve, reject) {
      var ta = document.createElement("textarea"); ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy") ? resolve() : reject(); } catch (e) { reject(e); }
      document.body.removeChild(ta);
    });
  }
  function toast(msg) {
    var t = document.createElement("div");
    t.textContent = msg; t.setAttribute("role", "status");
    t.style.cssText = "position:fixed;left:50%;bottom:1.5rem;transform:translateX(-50%);z-index:9;background:#0a1f44;color:#fff;border:1px solid #1e90ff;padding:.6rem 1rem;border-radius:10px;font-size:.75rem;box-shadow:0 10px 30px -10px #1e90ff";
    document.body.appendChild(t); setTimeout(function () { t.remove(); }, 2600);
  }

  /* ======================================================================
     1. Lista de materiais
     ====================================================================== */
  function initBOM(root) {
    var st = store("biotrap.bom.v1");
    var state = st.get();
    var data;

    fetch(repoFile("hardware/bom/bom.json")).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(function (d) { data = d; render(); })
      .catch(function () { root.innerHTML = '<div class="admonition failure"><p>' + esc(T.loadErr) + "</p></div>"; });

    function allItems() { var out = []; data.categories.forEach(function (c) { c.items.forEach(function (i) { out.push({ cat: c, item: i }); }); }); return out; }
    function hasPending(i) { return i.status !== "confirmed"; }

    function itemHTML(i) {
      var s = state[i.id] || {};
      var est = i.price_brl != null ? brl(i.price_brl) : tbc();
      var links = (i.suppliers || []).map(function (sp) {
        return '<a href="' + esc(sp.url) + '" target="_blank" rel="noopener">' + esc(tr(sp.label)) + (sp.search ? " ↗" : " ↗") + "</a>";
      }).join("");
      if (!links) links = '<span class="bt-tbc">' + esc(LANG === "en" ? "Purchase link to be confirmed" : "Link de compra a confirmar") + "</span>";
      var photo = i.photo ? '<img src="' + esc(repoFile(i.photo)) + '" alt="' + esc(tr(i.name)) + '" loading="lazy">' : esc(T.noPhoto);
      return '<div class="bt-item' + (s.done ? " is-done" : "") + '" data-id="' + esc(i.id) + '" data-text="' + esc((tr(i.name) + " " + tr(i.description) + " " + (tr(i.function) || "")).toLowerCase()) + '">' +
        '<input type="checkbox" aria-label="' + esc(tr(i.name)) + '" ' + (s.done ? "checked" : "") + ">" +
        '<div class="bt-item__photo">' + photo + "</div>" +
        "<div>" +
          '<div class="bt-item__name">' + esc(tr(i.name)) + (hasPending(i) ? " " + tbc() : "") + "</div>" +
          '<div class="bt-item__desc">' + esc(tr(i.description) || "") + "</div>" +
          "<dl><dt>" + esc(T.qty) + "</dt><dd>" + val(i.quantity) + "</dd>" +
          "<dt>" + esc(T.fn) + "</dt><dd>" + val(tr(i.function)) + "</dd>" +
          "<dt>" + esc(T.specs) + "</dt><dd>" + val(tr(i.specs)) + "</dd>" +
          "<dt>" + esc(T.est) + "</dt><dd>" + est + "</dd></dl>" +
          '<div class="bt-item__links">' + links + "</div>" +
        "</div>" +
        '<div class="bt-item__price"><label>' + esc(T.yourCost) + '<br><input type="number" min="0" step="0.01" inputmode="decimal" value="' + (s.cost != null ? esc(s.cost) : "") + '" placeholder="0,00"></label>' +
          '<span class="bt-sub"></span></div>' +
      "</div>";
    }

    function render() {
      var html = '<div class="bt-panel bt-sticky bt-no-print-bg">' +
        '<div class="bt-stats">' +
          '<div class="bt-stat"><div class="bt-stat__label">' + esc(T.acquired) + '</div><div class="bt-stat__value" data-k="acq">0</div><div class="bt-progress"><span data-k="bar"></span></div></div>' +
          '<div class="bt-stat"><div class="bt-stat__label">' + esc(T.estTotal) + '</div><div class="bt-stat__value" data-k="est">—</div><div class="bt-stat__hint" data-k="esthint"></div></div>' +
          '<div class="bt-stat"><div class="bt-stat__label">' + esc(T.yourTotal) + '</div><div class="bt-stat__value" data-k="your">—</div><div class="bt-stat__hint">' + esc(T.fromInputs) + "</div></div>" +
          '<div class="bt-stat"><div class="bt-stat__label">' + esc(T.pendingInfo) + '</div><div class="bt-stat__value" data-k="pend">0</div></div>' +
        "</div>" +
        '<div class="bt-toolbar">' +
          '<div class="bt-filter"><input type="search" placeholder="' + (LANG === "en" ? "Filter materials…" : "Filtrar materiais…") + '" aria-label="filter"></div>' +
          '<button class="bt-btn bt-btn--primary" data-act="copy">' + (LANG === "en" ? "Copy list" : "Copiar lista") + "</button>" +
          '<button class="bt-btn" data-act="print">' + (LANG === "en" ? "Print" : "Imprimir") + "</button>" +
          '<button class="bt-btn" data-act="csv">' + (LANG === "en" ? "Export my list (CSV)" : "Exportar minha lista (CSV)") + "</button>" +
          '<a class="bt-btn" href="' + repoFile("hardware/bom/bom.csv") + '" download>' + (LANG === "en" ? "Download official BOM (CSV)" : "Baixar BOM oficial (CSV)") + "</a>" +
          '<button class="bt-btn" data-act="reset">' + (LANG === "en" ? "Reset progress" : "Zerar progresso") + "</button>" +
        "</div></div>";
      data.categories.forEach(function (c, idx) {
        html += '<section class="bt-bom-cat" data-cat="' + esc(c.id) + '"><h3>' + (idx + 1) + ". " + esc(tr(c.name)) + " <small>(" + c.items.length + ")</small></h3>" +
          c.items.map(itemHTML).join("") + "</section>";
      });
      html += '<p class="bt-empty" hidden>' + esc(T.noResults) + "</p>";
      root.innerHTML = html;
      bind(); update();
    }

    function subtotalFor(i) {
      var s = state[i.id] || {};
      if (s.cost != null && s.cost !== "" && !isNaN(+s.cost)) return +s.cost;
      return null;
    }

    function update() {
      var items = allItems(), done = 0, est = 0, estUnknown = 0, your = 0, pend = 0;
      items.forEach(function (x) {
        var i = x.item;
        if ((state[i.id] || {}).done) done++;
        if (i.price_brl != null && i.quantity != null) est += i.price_brl * i.quantity; else estUnknown++;
        var sub = subtotalFor(i); if (sub != null) your += sub;
        if (hasPending(i)) pend++;
        var row = root.querySelector('.bt-item[data-id="' + i.id + '"] .bt-sub');
        if (row) row.textContent = sub != null ? T.subtotal + ": " + brl(sub) : "";
      });
      var q = function (k) { return root.querySelector('[data-k="' + k + '"]'); };
      q("acq").textContent = done + " / " + items.length;
      q("bar").style.width = (items.length ? (done / items.length) * 100 : 0) + "%";
      q("est").innerHTML = estUnknown === items.length ? tbc() : brl(est);
      q("esthint").textContent = estUnknown ? "+ " + estUnknown + " " + T.unknownPrices : "";
      q("your").textContent = brl(your);
      q("pend").textContent = pend;
    }

    function bind() {
      root.addEventListener("change", function (e) {
        var row = e.target.closest(".bt-item"); if (!row) return;
        var id = row.getAttribute("data-id"); var s = state[id] || (state[id] = {});
        if (e.target.type === "checkbox") { s.done = e.target.checked; row.classList.toggle("is-done", s.done); }
        st.set(state); update();
      });
      root.addEventListener("input", function (e) {
        if (e.target.type !== "number") return;
        var row = e.target.closest(".bt-item"); var id = row.getAttribute("data-id");
        var s = state[id] || (state[id] = {});
        s.cost = e.target.value === "" ? null : e.target.value;
        st.set(state); update();
      });
      root.querySelector('input[type="search"]').addEventListener("input", function (e) {
        var term = e.target.value.trim().toLowerCase(), any = false;
        root.querySelectorAll(".bt-item").forEach(function (r) { var ok = !term || r.getAttribute("data-text").indexOf(term) > -1; r.hidden = !ok; any = any || ok; });
        root.querySelectorAll(".bt-bom-cat").forEach(function (c) { c.hidden = !c.querySelector(".bt-item:not([hidden])"); });
        root.querySelector(".bt-empty").hidden = any;
      });
      root.querySelector(".bt-toolbar").addEventListener("click", function (e) {
        var act = e.target.getAttribute("data-act"); if (!act) return;
        if (act === "print") window.print();
        if (act === "reset" && confirmReset()) { st.clear(); state = {}; render(); }
        if (act === "copy") copyText(asText()).then(function () { toast(T.copied); }, function () { toast(T.copyFail); });
        if (act === "csv") downloadCSV();
      });
    }

    // Botão "zerar" sem diálogo nativo bloqueante: exige dois cliques.
    var armed = false;
    function confirmReset() {
      if (armed) { armed = false; return true; }
      armed = true; toast(T.resetQ + (LANG === "en" ? " Click again to confirm." : " Clique novamente para confirmar."));
      setTimeout(function () { armed = false; }, 4000); return false;
    }

    function asText() {
      var lines = [T.listHeader + " (" + (data.version || "") + ")", ""];
      data.categories.forEach(function (c) {
        lines.push("## " + tr(c.name));
        c.items.forEach(function (i) {
          var s = state[i.id] || {};
          lines.push("[" + (s.done ? "x" : " ") + "] " + tr(i.name) + " — " + T.qty + ": " + (i.quantity != null ? i.quantity : T.tbc) +
            " — " + T.est + ": " + (i.price_brl != null ? brl(i.price_brl) : T.tbc) +
            ((i.suppliers || []).length ? " — " + i.suppliers.map(function (x) { return x.url; }).join(" | ") : ""));
        });
        lines.push("");
      });
      lines.push(location.href);
      return lines.join("\n");
    }

    function downloadCSV() {
      var rows = [["category", "id", "name", "quantity", "estimated_price_brl", "my_cost_brl", "status", "links"]];
      allItems().forEach(function (x) {
        var s = state[x.item.id] || {};
        rows.push([tr(x.cat.name), x.item.id, tr(x.item.name), x.item.quantity != null ? x.item.quantity : T.tbc,
          x.item.price_brl != null ? x.item.price_brl : T.tbc, s.cost || "", s.done ? T.bought : T.toBuy,
          (x.item.suppliers || []).map(function (l) { return l.url; }).join(" ")]);
      });
      var csv = rows.map(function (r) { return r.map(function (c) { return '"' + String(c).replace(/"/g, '""') + '"'; }).join(","); }).join("\n");
      var a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob(["﻿" + csv], { type: "text/csv;charset=utf-8" }));
      a.download = "biotrap-minha-lista.csv"; document.body.appendChild(a); a.click(); a.remove();
    }
  }

  /* ======================================================================
     2. Progresso da montagem
     ====================================================================== */
  function initAssembly() {
    var blocks = document.querySelectorAll(".bt-step-check");
    if (!blocks.length) return;
    var st = store("biotrap.assembly.v1"), state = st.get();
    var bar = document.getElementById("bt-assembly-bar");
    var label = document.getElementById("bt-assembly-label");
    var map = document.getElementById("bt-step-map");

    blocks.forEach(function (b) {
      b.querySelectorAll("input[type=checkbox]").forEach(function (cb) {
        cb.checked = !!state[cb.dataset.id];
        cb.addEventListener("change", function () { state[cb.dataset.id] = cb.checked; st.set(state); refresh(); });
      });
    });
    if (map) {
      map.innerHTML = Array.prototype.map.call(blocks, function (b) {
        return '<a href="#' + b.dataset.anchor + '" data-step="' + b.dataset.step + '" title="' + esc(b.dataset.title || "") + '">' + b.dataset.step + "</a>";
      }).join("");
    }
    var reset = document.getElementById("bt-assembly-reset");
    if (reset) reset.addEventListener("click", function () {
      if (reset.dataset.armed) { st.clear(); state = {}; blocks.forEach(function (b) { b.querySelectorAll("input").forEach(function (c) { c.checked = false; }); }); refresh(); delete reset.dataset.armed; reset.textContent = reset.dataset.label; return; }
      reset.dataset.label = reset.textContent; reset.dataset.armed = "1"; reset.textContent = LANG === "en" ? "Click again to confirm" : "Clique de novo para confirmar";
      setTimeout(function () { if (reset.dataset.armed) { delete reset.dataset.armed; reset.textContent = reset.dataset.label; } }, 4000);
    });

    function refresh() {
      var total = 0, done = 0, stepsDone = 0;
      blocks.forEach(function (b) {
        var cbs = b.querySelectorAll("input[type=checkbox]"), d = 0;
        cbs.forEach(function (c) { total++; if (c.checked) { done++; d++; } });
        var complete = d === cbs.length && cbs.length > 0;
        if (complete) stepsDone++;
        b.classList.toggle("is-complete", complete);
        if (map) { var a = map.querySelector('[data-step="' + b.dataset.step + '"]'); if (a) a.classList.toggle("is-complete", complete); }
      });
      var pct = total ? Math.round((done / total) * 100) : 0;
      if (bar) bar.style.width = pct + "%";
      if (label) label.textContent = (LANG === "en" ? "Steps completed: " : "Etapas concluídas: ") + stepsDone + " / " + blocks.length + " · " + pct + "%";
    }
    refresh();
  }

  /* ======================================================================
     3. Visualizador 3D (Three.js r147 — build clássica com loaders globais)
     ====================================================================== */
  var THREE_BASE = "https://cdn.jsdelivr.net/npm/three@0.147.0/";
  function initViewer(root) {
    var list = root.querySelector(".bt-viewer__list");
    var stage = root.querySelector(".bt-viewer__stage");
    var msg = root.querySelector(".bt-viewer__msg");
    var info = root.querySelector(".bt-viewer__info");
    var fileInput = root.querySelector('input[type="file"]');
    var ctx = null, parts = [];

    fetch(repoFile("hardware/3d-models/parts.json")).then(function (r) { return r.json(); }).then(function (d) {
      parts = d.parts;
      list.innerHTML = parts.map(function (p, i) {
        return '<button class="bt-btn" data-i="' + i + '">' + esc(tr(p.name)) + (p.stl ? "" : " " + tbc()) + "</button>";
      }).join("");
      list.addEventListener("click", function (e) { var b = e.target.closest("button"); if (b) select(+b.dataset.i); });
      if (parts.length) select(0);
    }).catch(function () { msg.textContent = T.loadErr; });

    fileInput.addEventListener("change", function () {
      var f = fileInput.files[0]; if (!f) return;
      f.arrayBuffer().then(function (buf) { ensureThree().then(function () { showGeometry(new THREE.STLLoader().parse(buf), f.name); }); });
    });

    function select(i) {
      var p = parts[i];
      list.querySelectorAll("button").forEach(function (b) { b.classList.toggle("is-active", +b.dataset.i === i); });
      var s = p.settings || {};
      info.innerHTML = '<p><strong>' + esc(tr(p.name)) + "</strong> — " + val(tr(p.function)) + "</p>" +
        '<table><tbody>' +
        "<tr><td>" + esc(T.dims) + "</td><td>" + val(p.dimensions_mm, p.dimensions_mm ? " mm" : "") + "</td></tr>" +
        "<tr><td>" + esc(T.material) + "</td><td>" + val(p.material) + "</td></tr>" +
        "<tr><td>" + esc(T.qty) + "</td><td>" + val(p.quantity) + "</td></tr>" +
        "<tr><td>" + esc(T.layer) + "</td><td>" + val(s.layer_height_mm, s.layer_height_mm ? " mm" : "") + "</td></tr>" +
        "<tr><td>" + esc(T.infill) + "</td><td>" + val(s.infill_percent, s.infill_percent ? " %" : "") + "</td></tr>" +
        "<tr><td>" + esc(T.supports) + "</td><td>" + val(s.supports) + "</td></tr>" +
        "<tr><td>" + esc(T.orient) + "</td><td>" + val(tr(s.orientation)) + "</td></tr>" +
        "</tbody></table>" +
        (p.stl ? '<a class="md-button md-button--primary" href="' + repoFile("hardware/3d-models/stl/" + p.stl) + '" download>' + esc(T.download) + "</a> " : "") +
        (p.step ? '<a class="md-button" href="' + repoFile("hardware/3d-models/step/" + p.step) + '" download>' + esc(T.downloadStep) + "</a>" : "");
      if (!p.stl) { clearModel(); msg.hidden = false; msg.innerHTML = esc(T.filePending) + "<br><br>" + esc(T.chooseLocal); return; }
      msg.hidden = false; msg.textContent = T.loading3d;
      ensureThree().then(function () {
        new THREE.STLLoader().load(repoFile("hardware/3d-models/stl/" + p.stl), function (g) { showGeometry(g, p.stl); }, undefined, function () { msg.textContent = T.loadErr; });
      }).catch(function () { msg.textContent = T.fail3d; });
    }

    function ensureThree() {
      if (ctx) return Promise.resolve();
      return loadScript(THREE_BASE + "build/three.min.js")
        .then(function () { return loadScript(THREE_BASE + "examples/js/loaders/STLLoader.js"); })
        .then(function () { return loadScript(THREE_BASE + "examples/js/controls/OrbitControls.js"); })
        .then(function () {
          var w = stage.clientWidth, h = stage.clientHeight || 380;
          var renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
          renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2)); renderer.setSize(w, h);
          stage.insertBefore(renderer.domElement, stage.firstChild);
          var scene = new THREE.Scene();
          var camera = new THREE.PerspectiveCamera(45, w / h, 0.1, 10000);
          scene.add(new THREE.HemisphereLight(0xdbe9ff, 0x0a1f44, 0.9));
          var dl = new THREE.DirectionalLight(0xffffff, 0.8); dl.position.set(1, 2, 1.5); scene.add(dl);
          var grid = new THREE.GridHelper(400, 40, 0x1e90ff, 0x0f2c5c); grid.material.opacity = 0.35; grid.material.transparent = true; scene.add(grid);
          var controls = new THREE.OrbitControls(camera, renderer.domElement); controls.enableDamping = true;
          ctx = { renderer: renderer, scene: scene, camera: camera, controls: controls, grid: grid, mesh: null };
          (function loop() { requestAnimationFrame(loop); controls.update(); renderer.render(scene, camera); })();
          window.addEventListener("resize", function () {
            var W = stage.clientWidth, H = stage.clientHeight || 380;
            camera.aspect = W / H; camera.updateProjectionMatrix(); renderer.setSize(W, H);
          });
        });
    }
    function clearModel() { if (ctx && ctx.mesh) { ctx.scene.remove(ctx.mesh); ctx.mesh.geometry.dispose(); ctx.mesh = null; } }
    function showGeometry(geometry, name) {
      clearModel();
      geometry.computeVertexNormals(); geometry.center(); geometry.computeBoundingBox();
      var mesh = new THREE.Mesh(geometry, new THREE.MeshStandardMaterial({ color: 0x3aa0ff, metalness: 0.1, roughness: 0.55 }));
      mesh.rotation.x = -Math.PI / 2; ctx.scene.add(mesh); ctx.mesh = mesh;
      var bb = new THREE.Box3().setFromObject(mesh), size = bb.getSize(new THREE.Vector3()), r = Math.max(size.x, size.y, size.z) || 1;
      mesh.position.y -= bb.min.y; ctx.grid.scale.setScalar(r / 200);
      ctx.camera.position.set(r * 1.4, r * 1.1, r * 1.6); ctx.controls.target.set(0, size.y / 2, 0); ctx.controls.update();
      msg.hidden = true;
      var hud = root.querySelector(".bt-viewer__hud");
      hud.textContent = name + " · " + size.x.toFixed(1) + " × " + size.z.toFixed(1) + " × " + size.y.toFixed(1) + " (" + T.units + ") · " + T.hud;
    }
  }

  /* ======================================================================
     4. Gráfico de mortalidade por versão (dados da equipe)
     ====================================================================== */
  function initChart(canvas) {
    loadScript("https://cdn.jsdelivr.net/npm/chart.js@4.4.1/dist/chart.umd.js").then(function () {
      var dark = document.body.getAttribute("data-md-color-scheme") === "slate";
      var fg = dark ? "rgba(245,248,255,.85)" : "#0a1f44", grid = dark ? "rgba(120,160,255,.15)" : "rgba(10,31,68,.1)";
      new Chart(canvas, {
        type: "bar",
        data: {
          labels: ["V1", "V2", "V3"],
          datasets: [{ label: T.mortality, data: [16.9, 5.8, null], backgroundColor: ["#0f2c5c", "#1e90ff", "#00c2ff"], borderRadius: 8, maxBarThickness: 90 }]
        },
        options: {
          maintainAspectRatio: false,
          plugins: {
            legend: { display: false },
            tooltip: { callbacks: { label: function (c) { return c.raw == null ? T.notMeasured : "≈ " + c.raw.toLocaleString(LANG === "en" ? "en-US" : "pt-BR") + " %"; } } }
          },
          scales: {
            y: { beginAtZero: true, suggestedMax: 20, title: { display: true, text: T.mortality, color: fg }, ticks: { color: fg }, grid: { color: grid } },
            x: { ticks: { color: fg }, grid: { display: false } }
          }
        }
      });
    }).catch(function () { canvas.insertAdjacentHTML("afterend", "<p>" + esc(T.loadErr) + "</p>"); });
  }

  /* ======================================================================
     5. Pequenos utilitários de página
     ====================================================================== */
  function initCopyButtons() {
    document.querySelectorAll("[data-copy-from]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var src = document.querySelector(btn.getAttribute("data-copy-from"));
        if (src) copyText(src.innerText).then(function () { toast(T.copied); }, function () { toast(T.copyFail); });
      });
    });
  }
  function initReveal() {
    var els = document.querySelectorAll(".bt-card, .bt-version");
    if (!("IntersectionObserver" in window)) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("is-visible"); io.unobserve(e.target); } });
    }, { threshold: 0.1 });
    els.forEach(function (el) { el.classList.add("bt-reveal"); io.observe(el); });
  }

  function init() {
    var bom = document.getElementById("bt-bom"); if (bom) initBOM(bom);
    initAssembly();
    var viewer = document.getElementById("bt-viewer"); if (viewer) initViewer(viewer);
    var chart = document.getElementById("bt-mortality-chart"); if (chart) initChart(chart);
    initCopyButtons();
    initReveal();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
