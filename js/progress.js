"use strict";
/* ============================================================
   SEGUIMIENTO DEL PROGRESO Y FINALIZACIÓN
   ------------------------------------------------------------
   · Una pantalla se completa solo cuando se escucharon todos sus
     audios y se cumplió su actividad (p. ej. responder el caso).
   · Acceso: con restricciones, solo se puede ir a pantallas ya
     completadas o a la primera pendiente ("frontera").
   · Se guarda en el LMS: ubicación, pantallas completadas,
     pantallas vistas y casos respondidos.
   · FINALIZACIÓN (cmi.core.lesson_status = "completed"):
       CON restricciones → todas las pantallas completadas
                           (audios escuchados y 4 casos respondidos).
       SIN restricciones → todas las pantallas vistas y los 4 casos
                           respondidos.
     Nunca se marca al abrir el curso ni solo por llegar al final.
     Los casos NO se califican: no se envía nota ni passed/failed.
   ============================================================ */
var idx = 0;          // pantalla actual
var maxReached = 0;   // pantalla más avanzada visitada
var slideDone = [];   // true = pantalla completada
var seen = [];        // true = pantalla vista al menos una vez
var completed = false;

/** ¿Se cumplieron los requisitos de la pantalla i? */
function requirementsMet(i) {
  var s = SLIDES[i];
  if (!narrHeard(i)) return false;
  return s.ready ? !!s.ready(scenes[i], s) : true;
}
/** ¿Se puede avanzar desde la pantalla i? */
function isReady(i) { if (!RESTRICT) return true; return slideDone[i] || requirementsMet(i); }
/** Revisa si la pantalla i quedó completa y actualiza indicadores. */
function tryComplete(i) {
  if (i == null || i < 0) return;
  if (!slideDone[i] && requirementsMet(i)) markSlide(i);
  checkCourseComplete();
  if (i === idx) refreshNav();
}
function markSlide(i) { slideDone[i] = true; refreshProgressUI(); save(); }

/** Casos respondidos (al menos una vez). */
function casesAnswered() { return SLIDES.every(function (s) { return s.type !== "case" || !!s.answered; }); }
/** ¿Se cumplen las condiciones de finalización del curso? */
function courseCompleteMet() {
  if (RESTRICT) return slideDone.every(Boolean);
  return SLIDES.every(function (s, i) { return seen[i]; }) && casesAnswered();
}
/** Registra la finalización en el LMS (una sola vez). */
function checkCourseComplete() {
  if (completed || !courseCompleteMet()) return false;
  completed = true;
  SCORM.set("cmi.core.lesson_status", "completed");
  save(); SCORM.commit();
  if (typeof onCourseComplete === "function") onCourseComplete();
  return true;
}

/** Primera pantalla no completada (punto en el que debe continuar). */
function frontier() { for (var i = 0; i < SLIDES.length; i++) if (!slideDone[i]) return i; return SLIDES.length - 1; }
/** ¿Se puede navegar directamente a la pantalla i? */
function canAccess(i) { if (!RESTRICT) return true; return slideDone[i] || i <= frontier(); }
function overallPct() { return Math.round(slideDone.filter(Boolean).length / SLIDES.length * 100); }
/** Pantallas de una sección del menú. */
function secSlides(key) { var a = []; SLIDES.forEach(function (s, i) { if (s.menu === key) a.push(i); }); return a; }
/** Estado de un grupo de pantallas: done | current | next | pending | locked */
function groupState(list) {
  var done = list.every(function (i) { return slideDone[i]; }), f = frontier();
  if (list.indexOf(idx) >= 0) return { st: "current", done: done };
  if (done) return { st: "done", done: true };
  if (!canAccess(list[0])) return { st: "locked", done: false };
  if (list.indexOf(f) >= 0) return { st: "next", done: false };
  return { st: "pending", done: false };
}
/** Primera pantalla a la que conviene ir dentro de un grupo. */
function groupTarget(list) {
  for (var k = 0; k < list.length; k++) if (!slideDone[list[k]] && canAccess(list[k])) return list[k];
  return list[0];
}

/** Actualiza todos los indicadores de progreso (barra, menú, tabla de contenido). */
function refreshProgressUI() {
  $("#cprogFill").style.width = overallPct() + "%";
  if (typeof refreshMenu === "function") refreshMenu();
  if (typeof refreshToc === "function") refreshToc();
}

/* ---------- Guardado y recuperación en el LMS (cmi.suspend_data, máx. 4096 caracteres) ---------- */
function bits(a) { return SLIDES.map(function (s, i) { return a[i] ? 1 : 0; }).join(""); }
function saveNow() {
  var d = { v: 1, i: idx, m: maxReached, d: bits(slideDone), s: bits(seen),
    c: SLIDES.filter(function (s) { return s.type === "case" && s.answered; }).map(function (s) { return s.id; }) };
  SCORM.set("cmi.core.lesson_location", String(idx));
  SCORM.set("cmi.suspend_data", JSON.stringify(d));
  SCORM.set("cmi.core.exit", completed ? "" : "suspend");
  SCORM.commit();
}
var _saveT = null, holdSave = false;
function save() { if (holdSave) return; clearTimeout(_saveT); _saveT = setTimeout(saveNow, 250); }

/** Recupera el avance guardado. Devuelve la pantalla donde se quedó (o null). */
function load() {
  completed = SCORM.get("cmi.core.lesson_status") === "completed";
  var raw = SCORM.get("cmi.suspend_data"); if (!raw) return null;
  try {
    var d = JSON.parse(raw); if (!d || d.v !== 1) return null;
    (d.d || "").split("").forEach(function (c, k) { if (k < slideDone.length) slideDone[k] = c === "1"; });
    (d.s || "").split("").forEach(function (c, k) { if (k < SLIDES.length) seen[k] = c === "1"; });
    (d.c || []).forEach(function (id) { SLIDES.forEach(function (s) { if (s.id === id && s.type === "case") s.answered = true; }); });
    maxReached = Math.min(d.m || 0, SLIDES.length - 1);
    var at = Math.min(d.i || 0, SLIDES.length - 1);
    return canAccess(at) ? at : frontier();
  } catch (e) { return null; }
}

/* ---------- Cierre de la sesión: se guarda antes de salir o recargar ---------- */
function endSession() { clearTimeout(_saveT); if (!holdSave) saveNow(); SCORM.finish(); }
window.addEventListener("pagehide", endSession);
window.addEventListener("beforeunload", endSession);
