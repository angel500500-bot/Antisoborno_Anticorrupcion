"use strict";
/* ============================================================
   CASOS PRÁCTICOS (formativos, SIN NOTA)
   ------------------------------------------------------------
   · Selección + Enviar + retroalimentación inmediata (texto y audio).
   · Se puede volver a intentar todas las veces que se quiera.
   · Nunca bloquea: basta responder una vez y escuchar la
     retroalimentación para continuar.
   · No se registra como evaluación calificable en el LMS.

   Uso en content/:
     caseSlide({ id, tema, title ("Caso n: …"), consigna (guion de audio),
                 situation, scene (ilustración, ver js/illustrations.js), opts[4], correct (0-3),
                 okText (feedback correcto), noText (feedback incorrecto) })
   Audios: <id>-consigna, <id>-correcta, <id>-incorrecta
   ============================================================ */

function caseSlide(o) {
  var pre = o.id;
  o.type = "case"; o.menu = o.menu || "casos";
  o.narr = [{ k: pre + "-consigna", t: o.consigna }];
  o.okA = { k: pre + "-correcta", t: o.okText };
  o.noA = { k: pre + "-incorrecta", t: o.noText };
  o.extraAudio = [o.okA, o.noA];
  o.hint = "Responde el caso y escucha la retroalimentación";
  o.render = function (s) {
    return head(s) + '<div class="casegrid">' +
      '<div class="sitbox"><div class="sithead">' + svg("eye", 17) + ' Situación</div>' + (s.scene ? s.scene() : "") + '<div class="sittext">' + s.situation + "</div></div>" +
      '<div><div class="qn">' + svg("help", 22) + ' ¿Cómo actuarías?</div><div class="opts" role="radiogroup" aria-label="Alternativas">' +
      s.opts.map(function (t, k) { return '<button type="button" class="opt" role="radio" aria-checked="false" data-opt="' + k + '"><span class="k">' + "ABCD"[k] + "</span><span>" + t + "</span></button>"; }).join("") +
      '</div><div class="submitrow"><button type="button" class="btn primary" data-submit disabled>Enviar ' + svg("arrowR", 16) + '</button>' +
      '<button type="button" class="btn ghost" data-retry style="display:none">' + svg("refresh", 16) + ' Volver a intentar</button><span class="status" data-status aria-live="polite"></span></div>' +
      '<div class="dorite" data-fb><span class="di" data-fbic></span><div><b data-fbt></b><p data-fbp></p></div></div></div></div>';
  };
  o.wire = function (sc, s) {
    var sub = $("[data-submit]", sc);
    $$("[data-opt]", sc).forEach(function (b) {
      b.addEventListener("click", function () {
        if (s.locked) return; s.sel = +b.dataset.opt;
        $$("[data-opt]", sc).forEach(function (x) { var on = x === b; x.classList.toggle("sel", on); x.setAttribute("aria-checked", on); });
        sub.disabled = false;
      });
    });
    sub.addEventListener("click", function () {
      if (s.sel == null || s.sel < 0 || s.locked) return;
      s.locked = true; s.answered = true; s.choice = s.sel;
      paintCase(sc, s); save(); checkCourseComplete();
      var a = s.choice === s.correct ? s.okA : s.noA;
      speak(a.k, a.t, function () { tryComplete(idx); });
    });
    $("[data-retry]", sc).addEventListener("click", function () { stopPlayback(); clearCase(sc, s); });
  };
  /* Al volver a la pantalla se muestra limpia para poder responder otra vez. */
  o.reset = function (sc, s) { clearCase(sc, s); };
  o.ready = function (sc, s) { return !!s.answered && (heard[s.okA.k] || heard[s.noA.k] || slideDone[s.i]); };
  return o;
}
function paintCase(sc, s) {
  var ok = s.choice === s.correct;
  $$("[data-opt]", sc).forEach(function (x) {
    var k = +x.dataset.opt; x.classList.add("locked"); x.classList.remove("sel");
    x.classList.toggle("correct", ok && k === s.correct); x.classList.toggle("wrong", !ok && k === s.choice);
  });
  var st = $("[data-status]", sc); st.className = "status show " + (ok ? "ok" : "no");
  st.innerHTML = '<span class="si">' + svg(ok ? "check" : "x", 14) + "</span>" + (ok ? "Respuesta correcta" : "Respuesta incorrecta");
  var fb = $("[data-fb]", sc); fb.className = "dorite show " + (ok ? "fbok" : "fbno");
  $("[data-fbic]", sc).innerHTML = svg(ok ? "thumb" : "alert", 22);
  $("[data-fbt]", sc).textContent = ok ? "¡Bien!" : "Revisa tu respuesta";
  $("[data-fbp]", sc).textContent = ok ? s.okText : s.noText;
  $("[data-submit]", sc).style.display = "none"; $("[data-retry]", sc).style.display = ""; fitScene(sc);
}
function clearCase(sc, s) {
  s.locked = false; s.sel = -1;
  $$("[data-opt]", sc).forEach(function (x) { x.classList.remove("locked", "sel", "correct", "wrong"); x.setAttribute("aria-checked", "false"); });
  var sub = $("[data-submit]", sc); sub.style.display = ""; sub.disabled = true;
  $("[data-retry]", sc).style.display = "none";
  $("[data-status]", sc).className = "status"; $("[data-status]", sc).innerHTML = "";
  $("[data-fb]", sc).className = "dorite"; fitScene(sc);
}
