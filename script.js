// ======================================================
// CONFIGURACIÓN
// ======================================================


const POWER_AUTOMATE_URL = "https://default9057cb6da67347c7b025e86c6b54bd.2d.environment.api.powerplatform.com:443/powerautomate/automations/direct/cu/30/workflows/57ddabc7c70b4881b8794603f5c52371/triggers/manual/paths/invoke?api-version=1&sp=%2Ftriggers%2Fmanual%2Frun&sv=1.0&sig=oOXsvgwnB9X38XfDQUqN3o1iK5h-L02rHiTonvmyr7A";


// ======================================================
// MODELOS DE EPI
// ======================================================

// ------------------------------------------------------
// FOTOS
// ------------------------------------------------------

// Carpeta raíz de las fotos en el repositorio
const RAIZ_FOTOS = "Fotos/";

// Subcarpeta de fotos de cada tipo de EPI (dentro de RAIZ_FOTOS)
const CARPETAS_FOTOS = {
  "Calzado de seguridad":     "Zapatos seguridad",
  "Guantes":                  "Guantes",
  "Protección auditiva":      "Protección Auditiva",
  "Protección ocular/facial": "Protección ocular",
  "Protección respiratoria":  "Protección respiratoria",
  "Protección de la cabeza":  "Protección cabeza",
  "Otros":         "Otros",
  "Protección para soldadura": "Soldadura",
  "Protección estrés térmico": "Estrés térmico",
  "Ropa de trabajo":           "Ropa trabajo"
};

// Súbalo (2, 3, 4…) cada vez que cambie o sustituya fotos,
// para que los móviles carguen las nuevas y no las guardadas
const VERSION_FOTOS = "3";


// ------------------------------------------------------
// MODELOS
// ------------------------------------------------------

// Cada modelo puede ser:
//   - un texto: "Modelo 1"  → vale para todas las áreas, sin foto
//   - un objeto: { nombre, foto, areas, tallas, valor }
//       foto   → nombre del archivo dentro de la carpeta de su EPI (opcional)
//       areas  → lista de áreas que pueden pedirlo (si no se pone, todas)
//       tallas → tallas de ESTE modelo; [] = sin talla
//                (si no se pone, usa las de su EPI en TALLAS_EPI)
//       valor  → texto que se guarda en el Excel si debe ser distinto
//                del que ve el trabajador (si no se pone, el nombre)
//
// Un EPI sin modelos ([]) se muestra a todas las áreas.
// Un EPI con modelos solo se muestra a las áreas que tengan al menos uno.

// Áreas de producción (para los EPIs marcados como "PRODUCCIÓN")
const PRODUCCION = ["Taller metálico", "Inyección"];

// Tallas de ropa
const TALLAS_S_3XL = ["S", "M", "L", "XL", "2XL", "3XL"];
const TALLAS_M_3XL = ["M", "L", "XL", "2XL", "3XL"];
const TALLAS_M_2XL = ["M", "L", "XL", "2XL"];
const TALLAS_M_XL  = ["M", "L", "XL"];

const modelosEPI = {

  "Calzado de seguridad": [
    { nombre: "Zapato Sumun Panter S3",               foto: "SUMUN PANTER S3.png",               areas: ["Taller metálico", "Inyección"] },
    { nombre: "Zapato Guepardo Adeepi S1",            foto: "GUEPARDO ADEEPI S1.png",            areas: ["Taller metálico", "Inyección"] },
    { nombre: "Zapato Tigre Adeepi S1",               foto: "TIGRE ADEEPI S1.png",               areas: ["Taller metálico", "Inyección"] },
    { nombre: "Bota Fragua Plus Panter S3",           foto: "FRAGUA PLUS PANTER S3.png",         areas: ["Taller metálico", "Inyección"] },
    { nombre: "Zapato Naos Upower S3",                foto: "NAOS UPOWER S3.png",                areas: ["Instalaciones"] },
    { nombre: "Zapato Run Net Airbox Low Diadora S3", foto: "RUN NET AIRBOX LOW DIADORA S3.png", areas: ["Instalaciones"] },
    { nombre: "Bota electricista Voltio Panter SBP",  foto: "VOLTIO PANTER SBP.png",             areas: ["Mantenimiento"] },
    { nombre: "Bota de goma para agua",                                                          areas: ["Mantenimiento"] },
    { nombre: "Zapato Leo Würth S1",                  foto: "LEO WURTH S1.png",                  areas: ["Oficina"] }
  ],

  "Guantes": [
    { nombre: "Guantes piel vacuno",                  foto: "GUANTES PIEL VACUNO.png" },
    { nombre: "Guantes anticorte",                    foto: "GUANTES ANTICORTE.png" },
    { nombre: "Guantes nitrilo (Agility Touch Juba)", foto: "GUANTES NITRILO AGILITY TOUCH JUBA.png" },
    { nombre: "Guantes nitrilón",                     foto: "GUANTES NITRILON.png" },
    { nombre: "Guantes nitrilo",                      foto: "GUANTES NITRILO.png" },
    { nombre: "Guantes polinylon",                    foto: "GUANTES POLINYLON.png" },
    { nombre: "Guantes soldador",                    foto: "GUANTES SOLDADOR.png" },
    { nombre: "Guantes impermeables frío y lluvia",   foto: "GUANTES IMPERMEABLES FRIO Y LLUVIA.png", areas: ["Instalaciones"], tallas: [] },

    // Mismo texto para el trabajador; "valor" es lo que llega al Excel para distinguirlos
    { nombre: "Guante térmico anticalor", valor: "Guante térmico anticalor (modelo 1)", foto: "GUANTE ANTICALOR 1.png", tallas: [] },
    { nombre: "Guante térmico anticalor", valor: "Guante térmico anticalor (modelo 2)", foto: "GUANTE ANTICALOR 2.png", tallas: [] }
  ],

  "Protección auditiva": [
    { nombre: "Orejeras (UNE-EN 352-1)",                      foto: "Protectores tipo orejeras.png" },
    { nombre: "Orejeras de cogida a la nuca (UNE-EN 352-1)",  foto: "PROTECTORES AUDITIVOS COGIDA NUCA.png", areas: ["Instalaciones"] },
    { nombre: "Tapones desechables (EN 352-2)",               foto: "TAPONES AUDITIVOS DESECHABLES.png" },
    { nombre: "Diadema de protección auditiva 3M (EN 352-2)", foto: "DIADEMA PROTECCIÓN AUDITIVA.png" }
  ],

  "Protección ocular/facial": [
    { nombre: "Gafas de montura universal (UNE-EN ISO 16321-1)", foto: "GAFAS MONTURA UNIVERSAL.png", areas: PRODUCCION },
    { nombre: "Gafas de montura integral (UNE-EN ISO 16321-1)",  foto: "GAFAS MONTURA INTEGRAL.png",  areas: PRODUCCION },
    { nombre: "Pantalla de protección facial",                   foto: "PANTALLA PROTECCION FACIAL.png", areas: PRODUCCION }
  ],

  "Protección respiratoria": [
    { nombre: "Mascarilla FFP2 contra partículas (UNE-EN 149)",            foto: "MASCARILLA FFP2.png",                    areas: PRODUCCION },
    { nombre: "Mascarilla FFP3 contra partículas (UNE-EN 149)",            foto: "MASCARILLA FFP3.png",                    areas: PRODUCCION },
    { nombre: "Mascarilla de soldadura con carbón activo (UNE-EN 149)",    foto: "MASCARILLA SOLDADURA CARBON ACTIVO.png", areas: PRODUCCION }
  ],

  "Protección de la cabeza": [
    { nombre: "Casco con barboquejo - Blanco (UNE-EN 397)",   foto: "CASCO BLANCO.png" },
    { nombre: "Casco con barboquejo - Amarillo (UNE-EN 397)", foto: "CASCO AMARILLO.png" },
    { nombre: "Casco con barboquejo - Negro (UNE-EN 397)",    foto: "CASCO NEGRO.png" }
  ],

  "Protección para soldadura": [
    { nombre: "Mandil de soldador",    foto: "Mandil Soldador.png",   areas: ["Taller metálico"] },
    { nombre: "Manguitos de soldador", foto: "MANGUITOS SOLDADOR.png", areas: ["Taller metálico"] },
    { nombre: "Polainas de soldador",  foto: "POLAINAS SOLDADOR.png", areas: ["Taller metálico"] },
    { nombre: "Bandana de soldador",   foto: "BANDANA SOLDADOR.png",  areas: ["Taller metálico"] }
  ],

  "Protección estrés térmico": [
    { nombre: "Cubrecuello refrigerante Inuteq", foto: "Cubre cuello refrigerante INUTEQ.png", areas: ["Instalaciones", "Almacén"] },
    { nombre: "Gorra refrigerante",              foto: "GORRA REFRIGERANTE.png",               areas: ["Instalaciones", "Almacén"] },
    { nombre: "Tirantes de alta visibilidad",    foto: "TIRANTES ALTA VISIBILIDAD.png",        areas: ["Instalaciones", "Almacén"] }
  ],

  "Ropa de trabajo": [
    { nombre: "Pantalón gris clásico alta visibilidad",                  foto: "PANTALON GRIS CLASICO.png", tallas: TALLAS_S_3XL },
    { nombre: "Pantalón gris instalaciones alta visibilidad",            foto: "PANTALON GRIS INSTALACIONES.png", tallas: TALLAS_S_3XL, areas: ["Instalaciones"] },
    { nombre: "Pantalón ignífugo soldadura alta visibilidad",            foto: "PANTALON IGNIFUGO SOLDADURA.png", tallas: TALLAS_M_2XL, areas: ["Taller metálico"] },
    { nombre: "Camiseta gris alta visibilidad",                          tallas: TALLAS_M_3XL },
    { nombre: "Polo alta visibilidad",                                   foto: "POLO ALTA VISIBILIDAD.png", tallas: TALLAS_M_XL,  areas: ["Instalaciones", "Almacén"] },
    { nombre: "Chaqueta gris classic alta visibilidad",                  foto: "CHAQUETA GRIS CLASSIC.png", tallas: TALLAS_S_3XL },
    { nombre: "Camisa ignífuga soldadura alta visibilidad",              foto: "CAMISA IGNIFUGA SOLDADURA.png", tallas: TALLAS_M_2XL, areas: ["Taller metálico"] },
    { nombre: "Chaqueta ignífuga soldadura alta visibilidad",            foto: "CHAQUETA IGNIFUGA SOLDADURA.png", tallas: TALLAS_M_2XL, areas: ["Taller metálico"] },
    { nombre: "Chaqueta soft shell bicolor con mangas alta visibilidad", foto: "CHAQUETA SOFT SHELL BICOLOR.png", tallas: TALLAS_M_2XL, areas: ["Instalaciones"] },
    { nombre: "Buzo ignífugo soldador Würth",                            foto: "BUZO IGNIFUGO SOLDADOR WURTH.png", tallas: TALLAS_M_2XL, areas: ["Taller metálico"] }
  ],

  "Otros": [
    { nombre: "Chaleco reflectante serigrafiado", foto: "CHALECO REFLECTANTE.png" }
  ]

};


// ------------------------------------------------------
// TALLAS
// ------------------------------------------------------

// EPIs que piden talla y tallas disponibles (obligatoria si el EPI aparece aquí)
const TALLAS_EPI = {
  "Calzado de seguridad": ["38", "39", "40", "41", "42", "43", "44", "45", "46"],
  "Guantes":              ["7", "8", "9", "10"]
};


// ======================================================
// INICIALIZACIÓN
// ======================================================

document.addEventListener("DOMContentLoaded", () => {


  // Motivo

  document
    .getElementById("motivo")
    .addEventListener(
      "change",
      cambiarMotivo
    );


  // Añadir EPI

  document
    .getElementById("btnAgregarEPI")
    .addEventListener(
      "click",
      agregarEPI
    );


  // Crear solicitud

  document
    .getElementById("btnCrearSolicitud")
    .addEventListener(
      "click",
      crearSolicitud
    );


  // Nueva solicitud

  document
    .getElementById("btnNuevaSolicitud")
    .addEventListener(
      "click",
      nuevaSolicitud
    );


  // Cambio de área → recalcular EPIs y modelos de los ya añadidos

  document
    .getElementById("area")
    .addEventListener(
      "change",
      () => {

        document
          .querySelectorAll(".epi-box")
          .forEach(box => {

            const epiSelect =
              box.querySelector(".epi-select");

            rellenarEPIs(epiSelect);

            actualizarModelos(box, epiSelect.value);

            actualizarTallas(box, epiSelect.value);

          });

      }
    );


  // Primer EPI automáticamente

  agregarEPI();

});


// ======================================================
// MOTIVO
// ======================================================

function cambiarMotivo() {


  const motivo =
    document
      .getElementById("motivo")
      .value;


  const bloque =
    document
      .getElementById("bloqueOtroMotivo");


  if (motivo === "Otros") {

    bloque.style.display = "flex";

  } else {

    bloque.style.display = "none";

    document
      .getElementById("otroMotivo")
      .value = "";

  }

}


// ======================================================
// AÑADIR EPI
// ======================================================

function agregarEPI() {


  const container =
    document
      .getElementById("epis-container");


  const epiBox =
    document.createElement("div");


  epiBox.className =
    "epi-box";


  // ================================================
  // OPCIONES DE EPI
  // ================================================

  // Se rellenan más abajo con rellenarEPIs(), según el área elegida
  const opcionesEPI = "";


  // ================================================
  // HTML DEL EPI
  // ================================================

  epiBox.innerHTML = `

    <div class="epi-header">

      <div class="epi-title">
        Equipo de protección
      </div>

      <button
        type="button"
        class="remove-btn"
        title="Eliminar EPI"
      >
        🗑️
      </button>

    </div>


    <div class="form-row">


      <!-- EPI -->

      <div class="form-group">

        <label>
          EPI
          <span class="required">*</span>
        </label>


        <select class="epi-select">

          ${opcionesEPI}

        </select>

      </div>


      <!-- MODELO -->

      <div
        class="form-group modelo-group"
        style="display:none;"
      >

        <label>
          Modelo
        </label>


        <select class="modelo-select">

          <option value="">
            Seleccione un modelo
          </option>

        </select>

      </div>


      <!-- TALLA -->

      <div
        class="form-group talla-group"
        style="display:none;"
      >

        <label>
          Talla
          <span class="required">*</span>
        </label>

        <select class="talla-select">
          <option value="">Seleccione talla</option>
        </select>

      </div>


      <!-- CANTIDAD -->

      <div class="form-group">

        <label>

          Cantidad

          <span class="required">
            *
          </span>

        </label>


        <input
          type="number"
          class="cantidad-input"
          min="1"
          step="1"
          value="1"
        >

      </div>


    </div>

  `;


  container.appendChild(
    epiBox
  );


  // ================================================
  // SELECT2
  // ================================================

  const epiSelect =
    epiBox.querySelector(
      ".epi-select"
    );


  const modeloSelect =
    epiBox.querySelector(
      ".modelo-select"
    );


  rellenarEPIs(epiSelect);


  $(epiSelect).select2({

    width: "100%",

    placeholder:
      "Seleccione un EPI",

    language: "es",

    // Sin caja de búsqueda: hay pocas opciones y en el móvil abre el teclado
    minimumResultsForSearch: Infinity

  });


  iniciarSelectModelo(
    modeloSelect,
    "Seleccione un modelo"
  );


  $(modeloSelect).on(
    "change",
    () => {
      actualizarVistaPrevia(epiBox);
      actualizarTallas(epiBox);
    }
  );


  // ================================================
  // CAMBIO DE EPI
  // ================================================

  $(epiSelect).on(
    "change",
    function () {

      actualizarModelos(
        epiBox,
        this.value
      );

      actualizarTallas(
        epiBox,
        this.value
      );

    }
  );


  // ================================================
  // ELIMINAR
  // ================================================

  epiBox
    .querySelector(".remove-btn")
    .addEventListener(
      "click",
      () => {

        epiBox.remove();

        actualizarNumeroEPIs();

      }
    );


  actualizarNumeroEPIs();

}


// ======================================================
// MODELOS: FILTRO POR ÁREA
// ======================================================

function normalizarModelo(modelo) {

  return typeof modelo === "string"
    ? { nombre: modelo }
    : modelo;

}


function valorModelo(modelo) {

  return modelo.valor || modelo.nombre;

}


// Tallas que corresponden a un EPI y (si ya está elegido) a su modelo
function tallasDe(epi, valor) {

  const modelo =
    (modelosEPI[epi] || [])
      .map(normalizarModelo)
      .find(m => valorModelo(m) === valor);

  if (modelo && Array.isArray(modelo.tallas)) {
    return modelo.tallas;
  }

  return TALLAS_EPI[epi] || [];

}


function tieneModelosPorArea(epi) {

  return (modelosEPI[epi] || [])
    .map(normalizarModelo)
    .some(m => Array.isArray(m.areas));

}


function modelosDisponibles(epi, area) {

  // Si el EPI depende del área y aún no se ha elegido, no se muestra nada
  if (!area && tieneModelosPorArea(epi)) {
    return [];
  }

  return (modelosEPI[epi] || [])
    .map(normalizarModelo)
    .filter(m => !m.areas || m.areas.includes(area));

}


// ======================================================
// EPIs: FILTRO POR ÁREA
// ======================================================

function epiDisponible(epi, area) {

  const modelos = modelosEPI[epi] || [];

  // Sin modelos (Casco, etc.) → para todas las áreas
  if (modelos.length === 0) {
    return true;
  }

  // Sin área elegida todavía → se muestran todos
  if (!area) {
    return true;
  }

  return modelosDisponibles(epi, area).length > 0;

}


function rellenarEPIs(epiSelect) {

  const area =
    document.getElementById("area").value;

  const anterior =
    epiSelect.value;

  const disponibles =
    Object.keys(modelosEPI)
      .filter(epi => epiDisponible(epi, area));

  $(epiSelect)
    .empty()
    .append(new Option("", ""));

  disponibles.forEach(epi => {
    epiSelect.appendChild(new Option(epi, epi));
  });

  // Mantener el EPI elegido si sigue disponible (solo refresca la vista)
  $(epiSelect)
    .val(disponibles.includes(anterior) ? anterior : "")
    .trigger("change.select2");

}


// ======================================================
// RUTAS DE FOTOS
// ======================================================

function rutaFoto(epi, archivo) {

  const carpeta =
    CARPETAS_FOTOS[epi] || epi;

  return RAIZ_FOTOS + carpeta + "/" + archivo;

}


function urlFoto(ruta) {

  return encodeURI(ruta) + "?v=" + encodeURIComponent(VERSION_FOTOS);

}


// ======================================================
// SELECT2 DE MODELO (CON FOTO)
// ======================================================

function plantillaModelo(opcion, tamano, ampliable) {

  if (!opcion.id) {
    return opcion.text;
  }

  const foto =
    opcion.element &&
    opcion.element.dataset.foto;

  if (!foto) {
    return opcion.text;
  }

  const contenedor =
    $("<span></span>").css({
      display: "flex",
      alignItems: "center",
      gap: "10px"
    });

  const img =
    $("<img>")
      .attr("src", urlFoto(foto))
      .attr("alt", "")
      .css({
        width: tamano + "px",
        height: tamano + "px",
        objectFit: "contain",
        background: "#fff",
        borderRadius: "4px",
        flex: "0 0 " + tamano + "px"
      })
      .on("error", function () {
        $(this).hide();
      });

  // En la lista desplegable, tocar la foto la amplía (sin seleccionar)
  if (ampliable) {

    img
      .css("cursor", "zoom-in")
      .attr("title", "Ampliar foto")
      .on("mousedown mouseup touchstart touchend", e => {
        e.stopPropagation();
      })
      .on("click", e => {
        e.preventDefault();
        e.stopPropagation();
        ampliarFoto(foto, opcion.text);
      });

  }

  return contenedor
    .append(img)
    .append($("<span></span>").text(opcion.text));

}


function iniciarSelectModelo(modeloSelect, placeholder) {

  if ($(modeloSelect).hasClass("select2-hidden-accessible")) {
    $(modeloSelect).select2("destroy");
  }

  $(modeloSelect).select2({

    width: "100%",

    placeholder: placeholder,

    language: "es",

    minimumResultsForSearch: Infinity,

    templateResult: opcion =>
      plantillaModelo(opcion, 90, true),

    templateSelection: opcion =>
      plantillaModelo(opcion, 24, false)

  });

}


// ======================================================
// VISTA PREVIA DEL MODELO ELEGIDO
// ======================================================

function actualizarVistaPrevia(epiBox) {

  const modeloGroup =
    epiBox.querySelector(".modelo-group");

  const modeloSelect =
    epiBox.querySelector(".modelo-select");

  let preview =
    modeloGroup.querySelector(".modelo-preview");

  if (!preview) {

    preview = document.createElement("img");
    preview.className = "modelo-preview";
    preview.alt = "";
    preview.title = "Ampliar foto";

    Object.assign(preview.style, {
      width: "160px",
      height: "160px",
      objectFit: "contain",
      background: "#fff",
      border: "1px solid #ddd",
      borderRadius: "8px",
      marginTop: "10px",
      cursor: "zoom-in",
      display: "none"
    });

    preview.addEventListener("error", () => {
      preview.style.display = "none";
    });

    preview.addEventListener("click", () => {
      ampliarFoto(preview.dataset.ruta, preview.dataset.nombre);
    });

    modeloGroup.appendChild(preview);

  }

  const opcion =
    modeloSelect.options[modeloSelect.selectedIndex];

  const foto =
    opcion && opcion.value && opcion.dataset.foto;

  if (!foto) {
    preview.style.display = "none";
    return;
  }

  preview.dataset.ruta = foto;
  preview.dataset.nombre = opcion.text;
  preview.src = urlFoto(foto);
  preview.style.display = "block";

}


// ======================================================
// VISOR DE FOTO AMPLIADA
// ======================================================

function ampliarFoto(ruta, nombre) {

  // Cerrar el desplegable si está abierto
  $(".modelo-select").select2("close");

  const fondo = document.createElement("div");

  Object.assign(fondo.style, {
    position: "fixed",
    inset: "0",
    background: "rgba(0,0,0,0.8)",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    padding: "20px",
    zIndex: "100000",
    cursor: "zoom-out"
  });

  const img = document.createElement("img");
  img.src = urlFoto(ruta);
  img.alt = nombre || "";

  Object.assign(img.style, {
    maxWidth: "95vw",
    maxHeight: "80vh",
    objectFit: "contain",
    background: "#fff",
    borderRadius: "10px",
    padding: "10px"
  });

  const texto = document.createElement("div");
  texto.textContent = (nombre || "") + "  ·  Toque para cerrar";

  Object.assign(texto.style, {
    color: "#fff",
    marginTop: "12px",
    fontSize: "15px",
    textAlign: "center"
  });

  fondo.appendChild(img);
  fondo.appendChild(texto);
  document.body.appendChild(fondo);

  function cerrar() {
    fondo.remove();
    document.removeEventListener("keydown", tecla);
  }

  function tecla(e) {
    if (e.key === "Escape") cerrar();
  }

  fondo.addEventListener("click", cerrar);
  document.addEventListener("keydown", tecla);

}


// ======================================================
// ACTUALIZAR MODELOS
// ======================================================

function actualizarModelos(
  epiBox,
  epiSeleccionado
) {


  const modeloGroup =
    epiBox.querySelector(
      ".modelo-group"
    );


  const modeloSelect =
    epiBox.querySelector(
      ".modelo-select"
    );


  const area =
    document.getElementById("area").value;


  const tieneModelos =
    (modelosEPI[epiSeleccionado] || []).length > 0;


  const modelos =
    modelosDisponibles(
      epiSeleccionado,
      area
    );


  const anterior =
    modeloSelect.value;


  // ================================================
  // NO TIENE MODELO
  // ================================================

  if (!tieneModelos) {

    $(modeloSelect).empty();

    modeloGroup.style.display =
      "none";

    $(modeloSelect)
      .val("")
      .trigger("change");

    return;

  }


  // ================================================
  // RELLENAR
  // ================================================

  $(modeloSelect)
    .empty()
    .append(new Option("", ""));


  modelos.forEach(modelo => {

    const opcion =
      new Option(modelo.nombre, valorModelo(modelo));

    if (modelo.foto) {
      opcion.dataset.foto = rutaFoto(epiSeleccionado, modelo.foto);
    }

    modeloSelect.appendChild(opcion);

  });


  iniciarSelectModelo(
    modeloSelect,
    !area && tieneModelosPorArea(epiSeleccionado)
      ? "Seleccione primero el área"
      : "Seleccione un modelo"
  );


  // Mantener el modelo elegido si sigue siendo válido
  const sigueValido =
    modelos.some(m => valorModelo(m) === anterior);

  $(modeloSelect)
    .val(sigueValido ? anterior : "")
    .trigger("change");


  modeloGroup.style.display =
    "flex";

}


// ======================================================
// ACTUALIZAR TALLAS
// ======================================================

function actualizarTallas(epiBox, epi) {

  epi =
    epi || epiBox.querySelector(".epi-select").value;

  const modeloElegido =
    epiBox.querySelector(".modelo-select").value;

  const grupo =
    epiBox.querySelector(".talla-group");

  const select =
    epiBox.querySelector(".talla-select");

  const tallas =
    tallasDe(epi, modeloElegido);

  const anterior =
    select.value;

  select.innerHTML = "";
  select.appendChild(new Option("Seleccione talla", ""));

  tallas.forEach(t => {
    select.appendChild(new Option(t, t));
  });

  select.value =
    tallas.includes(anterior) ? anterior : "";

  grupo.style.display =
    tallas.length > 0 ? "flex" : "none";

}


// ======================================================
// CONTADOR
// ======================================================

function actualizarNumeroEPIs() {


  const numero =
    document.querySelectorAll(
      ".epi-box"
    ).length;


  document.getElementById(
    "numeroEPIs"
  ).innerText =
    numero;

}


// ======================================================
// RECOGER DATOS
// ======================================================

function obtenerDatosFormulario() {


  const numeroOperario =
    document
      .getElementById(
        "numeroOperario"
      )
      .value
      .trim();


  const area =
    document
      .getElementById(
        "area"
      )
      .value
      .trim();


  const puesto =
    document
      .getElementById(
        "puesto"
      )
      .value
      .trim();


  const motivo =
    document
      .getElementById(
        "motivo"
      )
      .value;


  const otroMotivo =
    document
      .getElementById(
        "otroMotivo"
      )
      .value
      .trim();

const comentarios =
    document.getElementById("comentarios").value.trim();
  const epis = [];


  let error = false;


  document
    .querySelectorAll(
      ".epi-box"
    )
    .forEach(box => {


      const epi =
        box
          .querySelector(
            ".epi-select"
          )
          .value;


      const modelo =
        box
          .querySelector(
            ".modelo-select"
          )
          .value;


      const talla =
        box
          .querySelector(
            ".talla-select"
          )
          .value;


      const cantidad =
        parseInt(
          box
            .querySelector(
              ".cantidad-input"
            )
            .value
        ) || 0;


      // ==========================================
      // EPI OBLIGATORIO
      // ==========================================

      if (!epi) {


        alert(
          "Debe seleccionar todos los EPIs."
        );


        error = true;

        return;

      }


      // ==========================================
      // EPI VÁLIDO PARA EL ÁREA
      // ==========================================

      if (area && !epiDisponible(epi, area)) {

        alert(
          `${epi} no está disponible para el área ${area}.`
        );

        error = true;

        return;

      }


      // ==========================================
      // CANTIDAD
      // ==========================================

      if (cantidad <= 0) {


        alert(
          "La cantidad de cada EPI debe ser mayor que 0."
        );


        error = true;

        return;

      }


      // ==========================================
      // MODELO
      // ==========================================

      // (si falta el área, lo avisa validarFormulario)

      if (
        area &&
        modelosDisponibles(epi, area).length > 0 &&
        !modelo
      ) {


        alert(
          `Debe seleccionar el modelo de ${epi}.`
        );


        error = true;

        return;

      }


      // ==========================================
      // TALLA
      // ==========================================

      if (
        tallasDe(epi, modelo).length > 0 &&
        !talla
      ) {

        alert(
          `Debe seleccionar la talla de ${epi}.`
        );

        error = true;

        return;

      }


      // ==========================================
      // AÑADIR EPI
      // ==========================================

      epis.push({

        EPI: epi,

        Modelo:
          modelo || "",

        Talla:
          talla || "",

        Cantidad:
          cantidad

      });

    });


  if (error) {

    return null;

  }


  return {

    NumeroOperario:
      numeroOperario,

    Area:
      area,

    Puesto:
      puesto,

    Motivo:
      motivo,

    OtroMotivo:
      motivo === "Otros"
        ? otroMotivo
        : "",

    Comentarios:
      comentarios,

    EPIs:
      epis

};

}


// ======================================================
// VALIDACIÓN
// ======================================================

function validarFormulario(
  datos
) {


  if (!datos.NumeroOperario) {


    alert(
      "Debe introducir el número de operario."
    );


    return false;

  }



  if (!datos.Area) {


    alert(
      "Debe introducir el área o departamento."
    );


    return false;

  }


  if (!datos.Puesto) {


    alert(
      "Debe introducir el puesto de trabajo."
    );


    return false;

  }


  if (!datos.Motivo) {


    alert(
      "Debe seleccionar el motivo de la entrega."
    );


    return false;

  }


  if (
    datos.Motivo === "Otros" &&
    !datos.OtroMotivo
  ) {


    alert(
      "Debe especificar el motivo."
    );


    return false;

  }


  if (
    datos.EPIs.length === 0
  ) {


    alert(
      "Debe añadir al menos un EPI."
    );


    return false;

  }


  return true;

}


// ======================================================
// CREAR SOLICITUD
// ======================================================

async function crearSolicitud() {


  const datos =
    obtenerDatosFormulario();


  if (!datos) {

    return;

  }


  if (
    !validarFormulario(datos)
  ) {

    return;

  }


  // ================================================
  // RESUMEN PARA CONFIRMACIÓN
  // ================================================

  let resumen = "";


  datos.EPIs.forEach(
    epi => {


      resumen +=
        `\n- ${epi.EPI}`;


      if (epi.Modelo) {

        resumen +=
          ` (${epi.Modelo})`;

      }


      if (epi.Talla) {

        resumen +=
          ` - talla ${epi.Talla}`;

      }


      resumen +=
        ` x${epi.Cantidad}`;

    }
  );


  // ================================================
  // CONFIRMACIÓN
  // ================================================

  const confirmar =
    confirm(

      `¿Crear esta solicitud?\n\n` +

      `Operario: ` +
      `${datos.NumeroOperario}\n` +

      `Motivo: ` +
      `${datos.Motivo}\n\n` +

      `EPIs:` +
      `${resumen}`

    );


  if (!confirmar) {

    return;

  }


  // ================================================
  // COMPROBAR URL
  // ================================================

  if (
    !POWER_AUTOMATE_URL ||
    POWER_AUTOMATE_URL.includes(
      "PEGA_AQUI"
    )
  ) {


    alert(
      "No se ha configurado la conexión con Power Automate."
    );


    console.log(
      "Payload preparado:",
      datos
    );


    return;

  }


  // ================================================
  // ELEMENTOS
  // ================================================

  const boton =
    document.getElementById(
      "btnCrearSolicitud"
    );


  const spinner =
    document.getElementById(
      "spinner"
    );


  boton.disabled =
    true;


  spinner.style.display =
    "block";


  // ================================================
  // ENVÍO
  // ================================================

  try {


    const response =
      await fetch(
        POWER_AUTOMATE_URL,
        {

          method: "POST",

          headers: {

            "Content-Type":
              "application/json"

          },

          body:
            JSON.stringify(datos)

        }
      );


    // ============================================
    // LEER RESPUESTA COMO TEXTO
    // ============================================

    const textoRespuesta =
      await response.text();


    console.log(
      "Respuesta Power Automate:",
      textoRespuesta
    );


    // ============================================
    // INTENTAR JSON
    // ============================================

    let resultado =
      null;


    if (
      textoRespuesta &&
      textoRespuesta.trim() !== ""
    ) {


      try {

        resultado =
          JSON.parse(
            textoRespuesta
          );

      } catch (errorJSON) {


        console.warn(
          "La respuesta de Power Automate no es JSON:",
          textoRespuesta
        );

      }

    }


    // ============================================
    // OCULTAR SPINNER
    // ============================================

    spinner.style.display =
      "none";


    boton.disabled =
      false;


    // ============================================
    // RESPUESTA CORRECTA
    // ============================================

    if (
      response.ok &&
      resultado &&
      resultado.resultado === "ok"
    ) {


      mostrarResultado(
        resultado
      );


      return;

    }


    // ============================================
    // RESPUESTA HTTP CORRECTA PERO SIN JSON
    // ============================================

    if (
      response.ok &&
      !resultado
    ) {


      console.warn(
        "Power Automate respondió correctamente, pero no devolvió JSON."
      );


      alert(
        "La solicitud se ha enviado, pero no se ha podido obtener el número de solicitud."
      );


      return;

    }


    // ============================================
    // ERROR
    // ============================================

    console.error(

      "Respuesta inesperada de Power Automate:",

      {

        status:
          response.status,

        respuesta:
          textoRespuesta,

        resultado:
          resultado

      }

    );


    alert(
      "Se ha producido un error al crear la solicitud."
    );


  } catch (error) {


    // ============================================
    // ERROR DE CONEXIÓN
    // ============================================

    spinner.style.display =
      "none";


    boton.disabled =
      false;


    console.error(
      "Error de conexión:",
      error
    );


    alert(
      "No se ha podido conectar con Power Automate."
    );

  }

}


// ======================================================
// MOSTRAR RESULTADO
// ======================================================

function mostrarResultado(
  resultado
) {


  // ================================================
  // OCULTAR FORMULARIO
  // ================================================

  document
    .getElementById(
      "formularioSolicitud"
    )
    .style.display =
    "none";


  // ================================================
  // OBTENER NÚMERO
  // ================================================

  let numero =
    resultado.numeroSolicitud ||
    resultado.IDSolicitud ||
    resultado.idSolicitud ||
    "";


  // ================================================
  // CONVERTIR A TEXTO
  // ================================================

  numero =
    numero
      .toString()
      .trim();


  // ================================================
  // FORMATO EPI-2026-0003
  // ================================================

  if (
    numero &&
    !numero.startsWith("EPI-")
  ) {


    const año =
      new Date()
        .getFullYear();


    numero =

      `EPI-${año}-` +

      String(numero)
        .padStart(
          4,
          "0"
        );

  }


  // ================================================
  // MOSTRAR NÚMERO
  // ================================================

  document
    .getElementById(
      "numeroSolicitud"
    )
    .innerText =
    numero;


  // ================================================
  // MOSTRAR RESULTADO
  // ================================================

  document
    .getElementById(
      "resultado"
    )
    .style.display =
    "block";


  // ================================================
  // CAMBIAR TÍTULO
  // ================================================

  const titulo =
    document.querySelector(
      "h1"
    );


  if (titulo) {

    titulo.innerText =
      "Solicitud creada correctamente";

  }


  // ================================================
  // IR AL RESULTADO
  // ================================================

  document
    .getElementById(
      "resultado"
    )
    .scrollIntoView({

      behavior:
        "smooth",

      block:
        "start"

    });

}


// ======================================================
// NUEVA SOLICITUD
// ======================================================

function nuevaSolicitud() {

  window.location.reload();

}
