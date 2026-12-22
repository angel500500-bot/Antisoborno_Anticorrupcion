"use strict";
/* ============================================================
   SECCIÓN 3 · CASOS  (pantallas 18 a 22 · PPT diapositivas 18 a 22)
   Casos SIN NOTA: retroalimentación inmediata, se puede reintentar,
   nunca bloquean. Lógica en js/interactions.js (caseSlide).
   Alternativas y retroalimentación: textos exactos del PPT.
   Ilustración de cada caso: ILL.caso1…caso3 (js/illustrations.js)
   ============================================================ */
SLIDES.push(

/* ---------- 18 · Comprobemos lo aprendido (PPT 18) · sincronizado ---------- */
{ id: "18", menu: "casos", tema: "Casos prácticos", title: "Comprobemos lo aprendido",
  narr: [{ k: "18-comprobemos", t: "Ahora comprobaremos lo aprendido mediante tres situaciones que pueden ocurrir en nuestras actividades. Lee cada caso con atención, elige una alternativa y revisa la explicación de la respuesta." }],
  render: function (s) {
    function c(icon, text, cue) { return '<div class="stepcard"' + G(0, cue) + '><span class="sic cc">' + cic(icon, 34) + '</span><p class="big">' + text + "</p></div>"; }
    return head(s) + '<div class="bigstat"' + G(0, "tres situaciones") + '><span class="bn">3</span><p>situaciones reales<br>para poner en práctica lo aprendido</p></div>' +
      '<div class="grid g3">' +
      c("clipboard", "Lee cada caso con atención.", "lee cada caso") +
      c("check", "Elige una alternativa.", "elige una alternativa") +
      c("chat", "Revisa la explicación de cada caso.", "revisa la explicación") + "</div>";
  }
},

/* ---------- 19 · Caso 1 (PPT 19) · correcta C ---------- */
caseSlide({ id: "19", tema: "Casos prácticos", title: "Caso 1: Un regalo durante una evaluación", scene: ILL.caso1,
  consigna: "Lee el siguiente caso y selecciona la alternativa que consideres correcta.",
  situation: "Un proveedor que participa en una compra te invita a una cena costosa. Dice que es una muestra de agradecimiento y que no espera nada a cambio.",
  opts: ["Acepto porque asegura que no quiere influir en mí.", "Acepto si luego elijo al mejor proveedor.", "No acepto de inmediato; informo la invitación y consulto las reglas internas antes de actuar.", "Le pido que me invite después de terminar la evaluación."],
  correct: 2,
  okText: "¡Correcto! La invitación ocurre durante una decisión comercial y puede comprometer la imparcialidad. Lo adecuado es no aceptarla de inmediato, informar y consultar las reglas internas sobre regalos y atenciones.",
  noText: "Esa alternativa no es la adecuada. La invitación ocurre durante una decisión comercial y puede comprometer la imparcialidad. Lo adecuado es no aceptarla de inmediato, informar y consultar las reglas internas sobre regalos y atenciones." }),

/* ---------- 20 · Caso 2 (PPT 20) · correcta B ---------- */
caseSlide({ id: "20", tema: "Casos prácticos", title: "Caso 2: Un pago para acelerar un trámite", scene: ILL.caso2,
  consigna: "Lee el siguiente caso y selecciona la alternativa que consideres correcta.",
  situation: "Un intermediario asegura que puede obtener una aprobación más rápida si se realiza un pago adicional que no aparecerá en los documentos.",
  opts: ["Solicito una factura con otro concepto para justificar el pago.", "Rechazo el pago oculto y comunico la propuesta por el canal interno.", "Acepto si el trámite es urgente y la gerencia está informada.", "Pido que el pago se haga después de obtener la aprobación."],
  correct: 1,
  okText: "¡Correcto! Un pago oculto para influir indebidamente en un trámite no se vuelve correcto por su urgencia, autorización informal o fecha de pago. Debe rechazarse y comunicarse.",
  noText: "Esa alternativa no es la adecuada. Un pago oculto para influir indebidamente en un trámite no se vuelve correcto por su urgencia, autorización informal o fecha de pago. Debe rechazarse y comunicarse." }),

/* ---------- 21 · Caso 3 (PPT 21) · correcta D ---------- */
caseSlide({ id: "21", tema: "Casos prácticos", title: "Caso 3: Un documento que no refleja lo ocurrido", scene: ILL.caso3,
  consigna: "Lee el siguiente caso y selecciona la alternativa que consideres correcta.",
  situation: "Un compañero te pide firmar que se recibieron todos los productos, aunque sabes que una parte todavía no ha llegado. Dice que luego lo regularizarán.",
  opts: ["Firmo porque el producto llegará pronto.", "Firmo si el compañero asume la responsabilidad.", "Firmo solo si no afecta el pago del proveedor.", "No firmo información falsa y comunico la solicitud."],
  correct: 3,
  okText: "¡Correcto! Los documentos deben reflejar operaciones reales. Firmar una recepción inexistente o incompleta puede ocultar irregularidades. Lo correcto es no falsear registros y comunicar lo sucedido.",
  noText: "Esa alternativa no es la adecuada. Los documentos deben reflejar operaciones reales. Firmar una recepción inexistente o incompleta puede ocultar irregularidades. Lo correcto es no falsear registros y comunicar lo sucedido." }),

/* ---------- 22 · Cinco reglas para recordar (PPT 22) · una a una (sincronizado) ---------- */
{ id: "22", menu: "casos", tema: "Cinco reglas para recordar", title: "Cinco reglas para recordar",
  narr: [{ k: "22-cinco-reglas", t: "Para terminar, recuerda cinco reglas: no ofrezcas beneficios indebidos, no aceptes ventajas personales para favorecer decisiones, no ocultes pagos, no falsees documentos y comunica las situaciones sospechosas. La integridad se demuestra en nuestras decisiones de todos los días." }],
  render: function (s) {
    var it = [["moneyWings", "No ofrezcas", "Beneficios indebidos para obtener ventajas.", "no ofrezcas"],
      ["ban", "No aceptes", "Pagos, regalos o favores para favorecer decisiones.", "no aceptes"],
      ["lockC", "No ocultes", "Pagos o acuerdos fuera de los procedimientos.", "no ocultes"],
      ["file", "No falsees", "Documentos, registros o entregas.", "no falsees"],
      ["megaphone", "Comunica", "Situaciones sospechosas a los responsables internos.", "y comunica"]];
    return head(s) + '<div class="seq5">' + it.map(function (x, k) {
      return '<div class="seqstep"' + G(0, x[3]) + '><span class="sqn">' + (k + 1) + '</span><span class="sqi cc">' + cic(x[0], 34) + "</span><h3>" + x[1] + "</h3><p>" + x[2] + "</p></div>";
    }).join("") + "</div>";
  }
}

);
