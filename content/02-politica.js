"use strict";
/* ============================================================
   SECCIÓN 2 · POLÍTICA DE ANTISOBORNO Y ANTICORRUPCIÓN
   (pantallas 3 a 17 · PPT diapositivas 3 a 17)
   Regla de sincronía: un grupo de elementos aparece con el audio
   solo si el guion los menciona en el mismo orden. Si no, el grupo
   lleva la clase "stagger" y se muestra completo al abrir.
   ============================================================ */

/** Tarjeta con ícono a color, título opcional y texto.
 *  cue = frase del guion que la hace aparecer (vacío = sin sincronizar). */
function ccard(icon, title, text, cue, cls) {
  return '<div class="stepcard' + (cls ? " " + cls : "") + '"' + (cue ? G(0, cue) : "") + '><span class="sic cc">' + cic(icon, 34) + "</span>" +
    (title ? "<h3>" + title + "</h3>" : "") + (text ? (title ? "<p>" : '<p class="big">') + text + "</p>" : "") + "</div>";
}
/** Ítem de lista con ícono a color (sin sincronizar si cue está vacío). */
function citem(icon, html, cue, cls) {
  return '<div class="citem' + (cls ? " " + cls : "") + '"' + (cue ? G(0, cue) : "") + '><span class="cii">' + cic(icon, 30) + "</span><p>" + html + "</p></div>";
}

SLIDES.push(

/* ---------- 3 · ¿Qué es la corrupción? (PPT 3) · definición + 3 ideas (sincronizado) ---------- */
{ id: "03", menu: "politica", tema: "¿Qué es la corrupción?", title: "¿Qué es la corrupción?",
  narr: [{ k: "03-que-es-corrupcion", t: "La corrupción ocurre cuando alguien aprovecha indebidamente su cargo, función o relación de confianza para obtener un beneficio. Puede presentarse en una entidad pública, pero también en relaciones comerciales privadas. Por ejemplo, favorecer a un proveedor a cambio de una ventaja personal. No toda conducta incorrecta constituye automáticamente un delito, pero debemos prevenir las situaciones que comprometen decisiones honestas." }],
  render: function (s) {
    return head(s) + '<div class="defill"' + G(0, "la corrupción ocurre") + '><span class="dfi">' + cic("scale", 64) + "</span><p>La corrupción ocurre cuando se utiliza <b>indebidamente</b> un cargo, una función o una relación de confianza para obtener un beneficio.</p></div>" +
      '<div class="grid g3">' +
      ccard("moneyBag", "", "Puede buscar dinero, favores, ventajas o beneficios para otra persona.", "para obtener un beneficio") +
      ccard("gov", "", "Puede presentarse en entidades públicas o en relaciones privadas.", "puede presentarse") +
      ccard("help", "", "No toda falta ética es un delito: cada situación debe evaluarse según sus hechos.", "no toda conducta incorrecta", "accent") + "</div>";
  }
},

/* ---------- 4 · ¿Qué es un soborno? (PPT 4) · ofrecer, prometer, solicitar, recibir (sincronizado) ---------- */
{ id: "04", menu: "politica", tema: "¿Qué es un soborno?", title: "¿Qué es un soborno?",
  narr: [{ k: "04-que-es-soborno", t: "Un soborno consiste en ofrecer, prometer, solicitar o recibir una ventaja indebida para influir en una decisión. Puede tratarse de dinero, regalos, favores u otros beneficios para la propia persona o para personas cercanas, como familiares, pareja o amistades. El soborno puede darse tanto en el sector público como en el privado. Lo importante no es solo el valor del beneficio, sino su propósito y las circunstancias." }],
  render: function (s) {
    var c = [["moneyWings", "Ofrecer", "«Te daré dinero si favoreces mi propuesta».", "consiste en ofrecer"],
      ["gift", "Prometer", "«Te conseguiré un regalo si aceleras el trámite».", "prometer"],
      ["hand", "Solicitar", "«Si quieres que lo apruebe, debes darme algo».", "solicitar"],
      ["moneyBag", "Recibir", "Aceptar un beneficio a cambio de favorecer una decisión.", "o recibir"]];
    return head(s) + '<div class="grid g4">' + c.map(function (x) { return ccard(x[0], x[1], x[2], x[3], "qcard"); }).join("") + "</div>";
  }
},

/* ---------- 5 · Corrupción y soborno: ¿cuál es la diferencia? (PPT 5) ----------
   Según el PPT: primero los dos ejemplos (uno después del otro), luego la diferencia y el mensaje final. */
{ id: "05", menu: "politica", tema: "Corrupción y soborno: la diferencia", title: "Corrupción y soborno: ¿cuál es la diferencia?",
  narr: [{ k: "05-diferencia", t: "La corrupción y el soborno están relacionados, pero no significan exactamente lo mismo. Imaginemos que una persona encargada de elegir proveedores favorece a un familiar, a su pareja o a una amistad, ocultando esa relación y dejando de lado las reglas de selección. Esa situación puede constituir una conducta corrupta, aunque no se haya entregado dinero. Ahora imaginemos que un proveedor ofrece trescientos soles a quien decide una compra para que lo elija. Eso es un ejemplo de soborno: ofrecer un beneficio para influir indebidamente en una decisión. En resumen, la corrupción es un concepto más amplio y el soborno es una de sus formas. No toda conducta incorrecta constituye automáticamente un delito; debe analizarse según sus circunstancias." }],
  render: function (s) {
    function ex(cls, title, scene, text, cue) { return '<div class="excard ' + cls + '"' + G(0, cue) + '><div class="exh">' + title + "</div>" + scene + "<p>" + text + "</p></div>"; }
    return head(s) + '<div class="grid g2">' +
      ex("c1", "Corrupción · ejemplo", ILL.corrupcion(), "Una persona encargada de elegir proveedores favorece a un familiar, a su pareja o a una amistad, ocultando esa relación y dejando de lado las reglas de selección.", "imaginemos que una persona") +
      ex("c2", "Soborno · ejemplo", ILL.soborno(), "Un proveedor ofrece S/ 300 a quien decide la compra para que elija su propuesta.", "ahora imaginemos") + "</div>" +
      '<div class="grid g2" style="margin-top:12px">' +
      note("info", "help", "<b>¿Qué los diferencia?</b> La corrupción es un concepto más amplio: incluye abusar de una función para obtener ventajas indebidas.", { g: 0, cue: "en resumen" }) +
      note("ok", "check", "<b>Recuerda:</b> el soborno es una forma de corrupción: se ofrece, solicita o recibe un beneficio para influir indebidamente en una decisión.", { g: 0, cue: "y el soborno es una de sus formas" }) + "</div>";
  }
},

/* ---------- 6 · ¿Por qué debemos prevenirlo? (PPT 6) · SIN sincronizar ----------
   El audio nombra los beneficios en otro orden y no menciona «Protegemos el negocio». */
{ id: "06", menu: "politica", audioAfter: true, tema: "¿Por qué debemos prevenirlo?", title: "¿Por qué debemos prevenirlo?",
  narr: [{ k: "06-por-que-prevenir", t: "Prevenir la corrupción no es solo cumplir una obligación. También permite cuidar los recursos de la empresa, tomar mejores decisiones, generar confianza y proteger a los trabajadores. Cuando se acepta un favor indebido, la decisión puede dejar de responder a la calidad, al precio o a las necesidades reales del negocio." }],
  render: function (s) {
    return head(s) + '<div class="grid g4 stagger">' +
      ccard("personHeart", "Protegemos a las personas", "Evitamos presiones, conflictos y posibles responsabilidades.") +
      ccard("coins", "Cuidamos los recursos", "Reducimos pérdidas, pagos indebidos y decisiones perjudiciales.") +
      ccard("handshake", "Generamos confianza", "Fortalecemos relaciones honestas con clientes y proveedores.") +
      ccard("shield", "Protegemos el negocio", "Disminuimos riesgos legales, comerciales y reputacionales.") + "</div>";
  }
},

/* ---------- 7 · Nuestro compromiso (PPT 7) · SIN sincronizar ----------
   El audio menciona los compromisos en otro orden. */
{ id: "07", menu: "politica", audioAfter: true, tema: "Nuestro compromiso", title: "Nuestro compromiso",
  narr: [{ k: "07-compromiso", t: "El compromiso antisoborno y anticorrupción exige actuar con honestidad en todas nuestras relaciones. No debemos ofrecer, pedir o aceptar beneficios indebidos, alterar registros ni utilizar nuestro trabajo para obtener favores personales. Esta responsabilidad corresponde a todo el personal, independientemente del puesto que desempeñe." }],
  render: function (s) {
    return head(s) + '<div class="stagger">' +
      '<div class="defill"><span class="dfi">' + cic("shield", 64) + "</span><p>La empresa <b>no tolera</b> actos de soborno ni corrupción en sus actividades y relaciones comerciales.</p></div>" +
      '<div class="grid g2">' +
      citem("ban", "No ofrecemos ni aceptamos beneficios para obtener ventajas indebidas.") +
      citem("briefcase", "Tomamos decisiones por razones de trabajo, no por favores personales.") +
      citem("file", "Respetamos las autorizaciones y registramos las operaciones con veracidad.") +
      citem("megaphone", "Comunicamos oportunamente las situaciones sospechosas.") + "</div></div>";
  }
},

/* ---------- 8 · ¿A quiénes se aplica? (PPT 8) · SIN sincronizar ----------
   El audio menciona primero a la gerencia y luego a las demás áreas. */
{ id: "08", menu: "politica", audioAfter: true, tema: "¿A quiénes se aplica?", title: "¿A quiénes se aplica?",
  narr: [{ k: "08-a-quienes", t: "La prevención no es responsabilidad exclusiva de la gerencia ni de quienes participan en contrataciones públicas. También involucra a quienes reciben productos, registran entregas, tramitan pagos, negocian ventas o se relacionan con proveedores. La regla se aplica en operaciones con clientes públicos y privados." }],
  render: function (s) {
    return head(s) + '<div class="grid g4 stagger">' +
      ccard("truck", "Personal operativo", "Almacén, reparto, despacho y otras tareas de apoyo.") +
      ccard("laptop", "Personal administrativo", "Compras, ventas, finanzas, recursos humanos y sistemas.") +
      ccard("boss", "Jefaturas y gerencia", "Decisiones, supervisión y autorizaciones.") +
      ccard("globe", "Relaciones externas", "Clientes, proveedores, intermediarios y entidades públicas.") + "</div>";
  }
},

/* ---------- 9 · ¿Cómo puede presentarse una ventaja indebida? (PPT 9) · SIN sincronizar ----------
   El audio menciona viajes antes que favores (orden distinto al PPT). */
{ id: "09", menu: "politica", audioAfter: true, tema: "¿Cómo puede presentarse una ventaja indebida?", title: "¿Cómo puede presentarse una ventaja indebida?",
  narr: [{ k: "09-ventaja-indebida", t: "Una ventaja indebida no siempre es dinero. Puede ser un regalo, un viaje, una invitación, una comisión escondida o un favor para la propia persona o para personas cercanas, como familiares, pareja o amistades. No toda atención comercial constituye un soborno; deben evaluarse su finalidad, oportunidad, valor y las reglas de la empresa. Si existe duda, consulta antes de aceptar u ofrecer algo." }],
  render: function (s) {
    return head(s) + '<div class="grid g4 stagger">' +
      ccard("money", "Dinero", "Un pago personal para aprobar una compra.") +
      ccard("gift", "Regalos", "Un equipo costoso entregado para favorecer una propuesta.") +
      ccard("family", "Favores", "Ofrecer empleo a una persona cercana para conseguir un contrato.") +
      ccard("plane", "Viajes o invitaciones", "Una atención costosa para influir en una decisión.") + "</div>";
  }
},

/* ---------- 10 · Regalos y atenciones (PPT 10) ----------
   Ejemplos SIN sincronizar (el audio solo menciona el primero); la consulta aparece con «si hay dudas». */
{ id: "10", menu: "politica", audioAfter: true, tema: "Regalos y atenciones", title: "Regalos y atenciones: ¿cuándo debemos tener cuidado?",
  narr: [{ k: "10-regalos-atenciones", t: "Los regalos y atenciones comerciales requieren especial cuidado. Por ejemplo, recibir un regalo costoso mientras evaluamos una propuesta puede comprometer nuestra imparcialidad. La existencia de una cortesía no significa por sí sola que exista un delito; por eso debemos revisar las reglas internas, el contexto y la finalidad del ofrecimiento. Si hay dudas, consulta previamente." }],
  render: function (s) {
    return head(s, "Una cortesía puede convertirse en un riesgo si busca influir en una decisión.") +
      '<div class="grid g3 stagger">' +
      ccard("gift", "", "Un proveedor ofrece un regalo mientras se evalúa su cotización.") +
      ccard("moneyWings", "", "Un cliente solicita una comisión personal para cerrar una venta.") +
      ccard("dinner", "", "Un intermediario promete una invitación costosa si se le favorece.") + "</div>" +
      note("warn", "alert", "<b>Ante la duda,</b> no aceptes ni ofrezcas el beneficio hasta consultar a tu Jefe Inmediato o, según corresponda, a Gerencia General.", { g: 0, cue: "si hay dudas" });
  }
},

/* ---------- 11 · Conflictos de interés y favoritismo (PPT 11) ----------
   Según el PPT: dos bloques horizontales, uno encima del otro. El segundo («¿Cómo actuar?»)
   aparece al comenzar su fragmento del audio. En pantalla se usan las siglas GH y GG. */
{ id: "11", menu: "politica", audioAfter: true, tema: "Conflictos de interés y favoritismo", title: "Conflictos de interés y favoritismo",
  narr: [{ k: "11-conflictos-interes", t: "Un conflicto de interés puede presentarse cuando una relación familiar, de pareja, de amistad o económica influye, puede influir o puede parecer que influye en una decisión de trabajo. Tener como proveedor a una persona cercana no significa automáticamente que exista corrupción. El posible conflicto puede existir aunque la relación sea conocida y aún no hayas favorecido a nadie. Lo correcto es comunicarlo oportunamente a tu Jefe Inmediato, a Gestión Humana o a Gerencia General, según corresponda, y abstenerte de intervenir en la decisión relacionada con ese interés personal. Solicita orientación para que se determine cómo gestionar la situación." }],
  render: function (s) {
    function blockx(cls, icon, title, text, items, cue) {
      return '<div class="cblock ' + cls + '"' + G(0, cue) + '><div class="cbh"><span class="cbi">' + cic(icon, 34) + "</span><div><h3>" + title + "</h3><p>" + text + "</p></div></div>" +
        '<div class="cbl">' + items.map(function (x) { return '<div class="cbit"><span>' + cic(x[0], 26) + "</span><p>" + x[1] + "</p></div>"; }).join("") + "</div></div>";
    }
    return head(s) +
      blockx("b1", "personWarn", "¿Qué es?", "Un conflicto de interés surge cuando un interés personal puede afectar —o parecer afectar— una decisión de trabajo.",
        [["family", "Tu familiar o pareja participa como proveedor en una compra que debes evaluar."], ["peopleChat", "Un amigo te pide favorecer su cotización frente a otras."], ["coins", "Tienes un beneficio económico personal ligado a una decisión laboral."]], "un conflicto de interés") +
      blockx("b2", "check", "¿Cómo actuar?", "El posible conflicto puede existir aunque la relación sea conocida y aún no hayas favorecido a nadie.",
        [["megaphone", "Comunícalo oportunamente a tu Jefe Inmediato, GH o GG."], ["hand", "Abstente de decidir cuando exista un interés personal."], ["help", "Solicita orientación para gestionar el conflicto."]], "el posible conflicto");
  }
},

/* ---------- 12 · Situaciones que pueden ocurrir en el trabajo (PPT 12) · sincronizado por área ---------- */
{ id: "12", menu: "politica", tema: "Situaciones en el trabajo", title: "Situaciones que pueden ocurrir en el trabajo",
  narr: [{ k: "12-situaciones", t: "Los riesgos pueden aparecer en cualquier área. En logística, un proveedor puede ofrecer una ventaja para ser seleccionado. En ventas, un cliente puede solicitar una comisión personal. En almacén, alguien puede pedir registrar una entrega inexistente. Y durante un trámite, un intermediario puede pedir un pago oculto. Todos debemos reconocer estas señales y actuar de acuerdo con las reglas de la empresa." }],
  render: function (s) {
    return head(s) + '<div class="grid g4">' +
      ccard("box", "Logística", "Un proveedor ofrece dinero para que lo elijan.", "en logística") +
      ccard("chart", "Ventas", "Un cliente pide una comisión personal para comprar.", "en ventas") +
      ccard("truck", "Almacén", "Alguien ofrece un regalo para registrar una entrega que no ocurrió.", "en almacén") +
      ccard("gov", "Trámites", "Un intermediario pide dinero sin sustento para «agilizar» una gestión.", "durante un trámite") + "</div>";
  }
},

/* ---------- 13 · Pagos y documentos (PPT 13) · SIN sincronizar ----------
   El audio no sigue uno a uno los cuatro puntos de la diapositiva. */
{ id: "13", menu: "politica", audioAfter: true, tema: "Pagos y documentos", title: "Pagos y documentos: deben reflejar la realidad",
  narr: [{ k: "13-pagos-documentos", t: "Los registros contables y documentos deben mostrar lo que realmente ocurrió. No debemos inventar conceptos para ocultar pagos, firmar conformidades falsas ni registrar operaciones inexistentes. Estas conductas pueden facilitar o encubrir irregularidades. Si alguien te pide alterar un documento, no lo hagas y comunica lo sucedido." }],
  render: function (s) {
    return head(s) + '<div class="stagger">' +
      '<div class="defill"><span class="dfi">' + cic("receipt", 64) + "</span><p>Ningún pago indebido debe <b>ocultarse</b> mediante facturas, conceptos o registros falsos.</p></div>" +
      '<div class="grid g2">' +
      citem("ban", "No registres como «movilidad» un pago entregado para favorecer una decisión.", "", "no") +
      citem("clipboard", "No firmes conformidades de entregas o servicios que no ocurrieron.", "", "no") +
      citem("calEdit", "No tramites pagos sin sustento ni alteres fechas o beneficiarios.", "", "no") +
      citem("megaphone", "Si detectas una irregularidad, no la encubras y comunícala.", "", "ok") + "</div></div>";
  }
},

/* ---------- 14 · Señales de alerta (PPT 14) · sincronizado (mismo orden que el audio) ---------- */
{ id: "14", menu: "politica", tema: "Señales de alerta", title: "Señales de alerta",
  narr: [{ k: "14-senales-alerta", t: "Algunas frases deben hacernos prestar atención: que nos pidan mantener un pago en secreto, saltarnos autorizaciones, actuar sin documentos o recibir una recompensa personal. Una señal de alerta no prueba por sí sola un delito, pero sí indica que debemos detenernos, verificar y consultar." }],
  render: function (s) {
    var c = [["lockC", "Secreto", "«No se lo cuentes a nadie».", "en secreto"],
      ["alarm", "Urgencia injustificada", "«Haz el pago hoy y luego regularizamos».", "saltarnos autorizaciones"],
      ["docLock", "Sin documentos", "«No hace falta factura ni contrato».", "sin documentos"],
      ["gift", "Favor personal", "«Ayúdame y te recompenso por fuera».", "recompensa personal"]];
    return head(s) + '<div class="grid g4">' + c.map(function (x) { return ccard(x[0], x[1], x[2], x[3], "qcard alertc"); }).join("") + "</div>";
  }
},

/* ---------- 15 · ¿Qué hacer si detectas una situación sospechosa? (PPT 15) · pasos sincronizados ---------- */
{ id: "15", menu: "politica", tema: "¿Qué hacer ante una situación sospechosa?", title: "¿Qué hacer si detectas una situación sospechosa?",
  narr: [{ k: "15-que-hacer", t: "Si recibes una propuesta sospechosa, recházala con claridad y no participes. Conserva los mensajes o documentos que ya tengas, sin modificarlos. Comunica los hechos por los canales internos indicados. Si tu Jefe Inmediato está involucrado, acude a otro de esos canales. No necesitas probar un delito antes de informar una preocupación de buena fe." }],
  render: function (s) {
    var st = [["hand", "Rechaza", "el beneficio o la solicitud indebida.", "recházala"],
      ["ban", "No participes", "ni busques alternativas para realizarla.", "no participes"],
      ["docFolder", "Conserva", "los mensajes o documentos relacionados; no los alteres.", "conserva los mensajes"],
      ["megaphone", "Comunica", "a tu jefe inmediato, a Gestión Humana o a Gerencia General, según corresponda.", "comunica los hechos"]];
    return head(s, "No necesitas demostrar que existe un delito. Debes actuar con prudencia y comunicar los hechos.") +
      '<div class="numseq">' + st.map(function (x, k) {
        return '<div class="nstep"' + G(0, x[3]) + '><div class="nrow"><span class="nn">' + (k + 1) + '</span><span class="nimg">' + cic(x[0], 40) + "</span></div><b>" + x[1] + '</b><p class="nsub">' + x[2] + "</p></div>";
      }).join("") + "</div>";
  }
},

/* ---------- 16 · ¿Qué información debemos comunicar? (PPT 16) · sincronizado ---------- */
{ id: "16", menu: "politica", tema: "¿Qué información debemos comunicar?", title: "¿Qué información debemos comunicar?",
  narr: [{ k: "16-que-comunicar", t: "Cuando comuniques una situación, explica qué ocurrió, cuándo y dónde sucedió, quiénes participaron y qué información tienes disponible. No necesitas investigar por tu cuenta ni afirmar que alguien cometió un delito. Es suficiente comunicar de buena fe los hechos que conoces. Tu comunicación debe tratarse con la debida reserva. La Organización no adoptará represalias contra quienes formulen consultas o comuniquen posibles incumplimientos de buena fe." }],
  render: function (s) {
    return head(s, "Describe lo que sabes de manera clara y sin inventar conclusiones.") + '<div class="grid g2">' +
      citem("help", "Qué ocurrió o qué te solicitaron.", "explica qué ocurrió") +
      citem("calClock", "Cuándo y dónde sucedió.", "cuándo y dónde") +
      citem("people", "Quiénes estuvieron involucrados, si los conoces.", "quiénes participaron") +
      citem("docFolder", "Qué mensajes o documentos relacionados existen.", "qué información tienes") + "</div>";
  }
},

/* ---------- 17 · ¿Qué consecuencias puede generar? (PPT 17) · SIN sincronizar ----------
   El audio no menciona «Para el negocio» ni «Para todos» por separado. */
{ id: "17", menu: "politica", audioAfter: true, tema: "¿Qué consecuencias puede generar?", title: "¿Qué consecuencias puede generar?",
  narr: [{ k: "17-consecuencias", t: "Los actos de corrupción pueden traer consecuencias importantes. Dependiendo del caso, las personas involucradas pueden enfrentar medidas laborales y responsabilidades legales. La empresa puede sufrir investigaciones, sanciones, pérdidas y daños a su reputación. Por eso prevenir, consultar y comunicar oportunamente es una responsabilidad compartida." }],
  render: function (s) {
    return head(s) + '<div class="grid g4 stagger">' +
      ccard("person2", "Para las personas", "Medidas laborales y posibles responsabilidades legales, según los hechos.") +
      ccard("office", "Para la empresa", "Investigaciones, sanciones y pérdidas económicas.") +
      ccard("handshake", "Para el negocio", "Pérdida de confianza y afectación de relaciones comerciales.") +
      ccard("team", "Para todos", "Deterioro del ambiente de trabajo y de la reputación.") + "</div>";
  }
}

);
