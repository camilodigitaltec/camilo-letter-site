/* Camilo Letter - upload.js - prepara a imagem no navegador e sobe ao Storage (bucket PRIVADO cl-midia).
   Regras (BLUEPRINT 6): jpg/png/webp/heic ate 10 MB brutos; redimensiona para <= 2000 px; sobe SEMPRE JPEG (<= 5 MB);
   caminho leads/<lead_id>/{referencias|local}/{1-4}.jpg; POST REST /storage/v1/object/<bucket>/<path> com a anon key. */
(function (root) {
  "use strict";
  var MAX_BRUTO = 10 * 1024 * 1024;
  var MAX_FINAL = 5 * 1024 * 1024;
  var MAX_LADO = 2000;
  var TIPOS = ["image/jpeg", "image/png", "image/webp", "image/heic", "image/heif"];

  function tipoOk(f) {
    if (TIPOS.indexOf((f.type || "").toLowerCase()) >= 0) return true;
    return /\.(jpe?g|png|webp|heic|heif)$/i.test(f.name || "");
  }
  function ehHeic(f) { return /heic|heif/i.test(f.type || "") || /\.(heic|heif)$/i.test(f.name || ""); }
  function caminho(leadId, pasta, n) { return "leads/" + leadId + "/" + pasta + "/" + n + ".jpg"; }

  function viaImg(file) {
    return new Promise(function (ok, no) {
      var u = URL.createObjectURL(file);
      var im = new Image();
      im.onload = function () { URL.revokeObjectURL(u); ok(im); };
      im.onerror = function () { URL.revokeObjectURL(u); no(new Error("decode")); };
      im.src = u;
    });
  }
  function decodificar(file) {
    if (typeof createImageBitmap === "function") {
      return createImageBitmap(file).catch(function () { return viaImg(file); });
    }
    return viaImg(file);
  }
  function toBlob(canvas, q) {
    return new Promise(function (ok, no) {
      canvas.toBlob(function (b) { b ? ok(b) : no(new Error("blob")); }, "image/jpeg", q);
    });
  }

  // Devolve {blob(JPEG), w, h}. Rejeita com Error("decode") se o navegador nao decodificar (ex.: HEIC fora do Safari).
  function preparar(file) {
    return decodificar(file).then(function (img) {
      var w = img.width, h = img.height;
      var k = Math.min(1, MAX_LADO / Math.max(w, h));
      var cw = Math.max(1, Math.round(w * k)), ch = Math.max(1, Math.round(h * k));
      var c = document.createElement("canvas");
      c.width = cw; c.height = ch;
      var g = c.getContext("2d");
      g.fillStyle = "#ffffff"; g.fillRect(0, 0, cw, ch); // PNG transparente vira fundo branco no JPEG
      g.drawImage(img, 0, 0, cw, ch);
      if (img.close) img.close();
      var qs = [0.85, 0.7, 0.55], i = 0;
      function tenta() {
        return toBlob(c, qs[i]).then(function (b) {
          if (b.size <= MAX_FINAL) return { blob: b, w: cw, h: ch };
          if (i >= qs.length - 1) throw new Error("grande");
          i++; return tenta();
        });
      }
      return tenta();
    });
  }

  // Sobe o blob. Resolve {ok:true} | {ok:false, conflito:bool}. Nunca loga a chave.
  function enviar(blob, path, cfg) {
    var url = String(cfg.SUPABASE_URL).replace(/\/+$/, "") + "/storage/v1/object/" + cfg.BUCKET + "/" + path;
    var ctl = typeof AbortController !== "undefined" ? new AbortController() : null;
    var t = setTimeout(function () { if (ctl) ctl.abort(); }, 45000);
    return fetch(url, {
      method: "POST",
      headers: {
        "Authorization": "Bearer " + cfg.SUPABASE_ANON_KEY,
        "apikey": cfg.SUPABASE_ANON_KEY,
        "Content-Type": "image/jpeg",
        "x-upsert": "false",
        "Cache-Control": "max-age=3600"
      },
      body: blob,
      signal: ctl ? ctl.signal : undefined
    }).then(function (r) {
      clearTimeout(t);
      if (r.ok) return { ok: true };
      return { ok: false, conflito: r.status === 409 };
    }).catch(function () { clearTimeout(t); return { ok: false, conflito: false }; });
  }

  var API = { MAX_BRUTO: MAX_BRUTO, MAX_FINAL: MAX_FINAL, MAX_LADO: MAX_LADO, tipoOk: tipoOk, ehHeic: ehHeic, caminho: caminho, preparar: preparar, enviar: enviar };
  if (typeof module !== "undefined" && module.exports) module.exports = API;
  root.CL_UPLOAD = API;
})(typeof window !== "undefined" ? window : globalThis);
