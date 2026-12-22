"use strict";
/* ============================================================
   ILUSTRACIONES DE ESCENA (composiciones con íconos a color)
   ------------------------------------------------------------
   illItem(icono, etiqueta, opciones) → figura con etiqueta
       opciones.badge = ícono pequeño superpuesto (p. ej. "ban")
       opciones.tag   = texto en globo (p. ej. "Mañana")
   illArrow()  → flecha entre figuras
   scenePanel(html, clase) → panel contenedor
   ILL.<nombre>  → escenas listas usadas en content/
   ============================================================ */
function illItem(icon, label, o) {
  o = o || {};
  return '<div class="ii' + (o.cls ? " " + o.cls : "") + '"><span class="iic">' + cic(icon, o.size || 60) +
    (o.badge ? '<i class="ibadge">' + cic(o.badge, 30) + "</i>" : "") + (o.tag ? '<i class="itag">' + o.tag + "</i>" : "") + "</span>" +
    (label ? "<small>" + label + "</small>" : "") + "</div>";
}
function illArrow() { return '<span class="iar">' + svg("arrowR", 22) + "</span>"; }
function scenePanel(html, cls) { return '<div class="scn' + (cls ? " " + cls : "") + '">' + html + "</div>"; }

var ILL = {
  /* Pantalla 5 · Ejemplo de corrupción: se favorece a un familiar en la selección */
  corrupcion: function () { return scenePanel(illItem("briefcase", "Elige proveedores", { size: 50 }) + illArrow() + illItem("family", "Persona cercana", { size: 50, badge: "lockC" }), "slim"); },
  /* Pantalla 5 · Ejemplo de soborno: S/ 300 para elegir una propuesta */
  soborno: function () { return scenePanel(illItem("user", "Proveedor", { size: 50 }) + illArrow() + illItem("moneyWings", "S/ 300", { size: 50, badge: "ban" }) + illArrow() + illItem("bizCase", "Decide la compra", { size: 50 }), "slim"); },
  /* Casos prácticos (pantallas 19 a 21) */
  caso1: function () { return scenePanel(illItem("user", "Proveedor en evaluación", { size: 52 }) + illArrow() + illItem("dinner", "Cena costosa", { size: 52, badge: "alert" }), "case"); },
  caso2: function () { return scenePanel(illItem("personWarn", "Intermediario", { size: 52 }) + illArrow() + illItem("moneyWings", "Pago adicional", { size: 46, badge: "docLock" }) + illArrow() + illItem("gov", "Aprobación más rápida", { size: 52 }), "case"); },
  caso3: function () { return scenePanel(illItem("box", "Entrega incompleta", { size: 52, tag: "Falta" }) + illArrow() + illItem("clipboard", "Firmar recepción total", { size: 52, badge: "alert" }), "case"); }
};
