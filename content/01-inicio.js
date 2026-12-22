"use strict";
/* ============================================================
   SECCIÓN 1 · INICIO  (pantallas 1 y 2 · PPT diapositivas 1 y 2)
   Cada pantalla: id, menu (sección), tema (apartado de la tabla
   de contenido), title, narr (audios), render (HTML).
   Aparición sincronizada con el audio: G(grupo, "frase del guion").
   Contenido sin sincronizar: contenedor con clase "stagger".
   Íconos a color: cic("nombre") → lista en js/icons-color.js
   ============================================================ */
SLIDES.push(

/* ---------- 1 · Portada (PPT 1) ----------
   Sin botón «Iniciar»: el audio se reproduce con ▶ del reproductor. */
{ id: "01", menu: "inicio", tema: "Bienvenida", cardClass: "hero", nextLabel: "Comenzar", title: "Política de Antisoborno y Anticorrupción",
  narr: [{ k: "01-bienvenida", t: "Bienvenido a la capacitación sobre la Política de Antisoborno y Anticorrupción. Conoceremos qué es la corrupción, cómo reconocer un soborno, qué situaciones pueden presentarse en nuestras actividades y cómo actuar para proteger a las personas y a la empresa." }],
  render: function (s) {
    return '<div><h1 class="t sq">Política de Antisoborno<br>y Anticorrupción</h1><div class="tbar sq"></div>' +
      '<p class="sub sq" style="font-size:clamp(16px,1.7vw,19px);margin-bottom:14px">Hacer negocios de manera honesta, sin sobornos ni ventajas indebidas.</p>' +
      '<div class="meta sq"><span class="chip">' + svg("target", 15) + " Reconocer los riesgos · Actuar correctamente · Comunicar</span></div></div>" +
      '<figure class="media heroimg sq"><img src="assets/img/portada.jpg" alt="Colaboradora rechaza un sobre con dinero"></figure>';
  }
},

/* ---------- 1A · Responsable del contenido (nueva) · sin audio ---------- */
{ id: "01A", menu: "inicio", tema: "Responsable del contenido", title: "Responsable del contenido", cardClass: "resp",
  render: function () {
    return '<div class="respcard sq"><span class="rk">Responsable del contenido</span><h1>Juan Antonio<br>Castro Hucharo</h1>' +
      '<p class="rpol">Política de Antisoborno y Anticorrupción</p><p class="rnote">Para consultas sobre los temas tratados, puedes comunicarte con él.</p></div>';
  }
},

/* ---------- 2 · ¿Qué aprenderemos hoy? (PPT 2) · cuatro tarjetas sincronizadas ---------- */
{ id: "02", menu: "inicio", tema: "¿Qué aprenderemos hoy?", title: "¿Qué aprenderemos hoy?",
  narr: [{ k: "02-que-aprenderemos", t: "Al terminar esta capacitación podrás explicar qué es la corrupción, reconocer situaciones de soborno, actuar de manera preventiva y comunicar hechos sospechosos. No necesitas conocimientos jurídicos: utilizaremos ejemplos cotidianos." }],
  render: function (s) {
    var c = [["book", "Comprender", "Qué son la corrupción y el soborno.", "explicar qué es"],
      ["search", "Reconocer", "Qué regalos, favores o pagos pueden generar riesgos.", "reconocer situaciones"],
      ["shield", "Prevenir", "Cómo actuar correctamente en el trabajo.", "actuar de manera preventiva"],
      ["megaphone", "Comunicar", "A quién informar una situación sospechosa.", "comunicar hechos"]];
    return head(s) + '<div class="seq5 s4">' + c.map(function (x, k) {
      return '<div class="seqstep"' + G(0, x[3]) + '><span class="sqn">' + (k + 1) + '</span><span class="sqi cc">' + cic(x[0], 34) + "</span><h3>" + x[1] + "</h3><p>" + x[2] + "</p></div>";
    }).join("") + "</div>";
  }
}

);
