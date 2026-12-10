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
  "Calzado de seguridad":      "Zapatos seguridad",
  "Guantes":                   "Guantes",
  "Gafas":                     "Gafas",
  "Casco":                     "Casco",
  "Protección auditiva":       "Protección Auditiva",
  "Protección respiratoria":   "Proteccion respiratoria",
  "Protección para soldadura": "Soldadura",
  "Protección estrés térmico": "Estrés térmico"
};

// Súbalo (2, 3, 4…) cada vez que cambie o sustituya fotos,
// para que los móviles carguen las nuevas y no las guardadas
const VERSION_FOTOS = "1";


// ------------------------------------------------------
// MODELOS
// ------------------------------------------------------

// Cada modelo puede ser:
//   - un texto: "Modelo 1"  → vale para todas las áreas, sin foto
//   - un objeto: { nombre, foto, areas }
//       foto  → nombre del archivo dentro de la carpeta de su EPI (opcional)
//       areas → lista de áreas que pueden pedirlo (si no se pone, todas)
//
// Un EPI sin modelos ([]) se muestra a todas las áreas.
// Un EPI con modelos solo se muestra a las áreas que tengan al menos uno.

const modelosEPI = {

  "Guantes": [
    "Modelo 1",
    "Modelo 2",
    "Modelo 3"
  ],

   "Calzado de seguridad": [

    { nombre: "Zapato Sumun Panter S3",               foto: "SUMUN PANTER S3.png",               areas: ["Taller metálico", "Inyección"] },
    { nombre: "Zapato Guepardo Adeepi S1",            foto: "GUEPARDO ADEEPI S1.png",           areas: ["Taller metálico", "Inyección"] },
    { nombre: "Zapato Tigre Adeepi S1",               foto: "TIGRE ADEEPI S1.png",               areas: ["Taller metálico", "Inyección"] },
    { nombre: "Zapato Naos Upower S3",                foto: "NAOS UPOWER S3.png",                areas: ["Instalaciones"] },
    { nombre: "Zapato Run Net Airbox Low Diadora S3", foto: "RUN NET AIRBOX LOW DIADORA S3.png", areas: ["Instalaciones"] },
    { nombre: "Bota electricista Voltio Panter SBP",  foto: "VOLTIO PANTER SBP.png",             areas: ["Mantenimiento"] },
    { nombre: "Bota de goma para agua",                                                          areas: ["Mantenimiento"] },
    { nombre: "Zapato Leo Würth S1",                  foto: "LEO WURTH S1.png",                  areas: ["Oficina"] },
    { nombre: "Bota Fragua Plus Panter S3",           foto: "FRAGUA PLUS PANTER S3.png",         areas: ["Taller metálico", "Inyección"] }

  ],


  "Casco": [],

  "Gafas": [
    "Modelo 1"
  ],

    "Protección auditiva": [
    { nombre: "Orejeras (UNE-EN 352-1)",                     foto: "Protectores tipo orejeras.png" },
    { nombre: "Orejeras de cogida a la nuca (UNE-EN 352-1)", foto: "PROTECTORES AUDITIVOS COGIDA NUCA.png", areas: ["Instalaciones"] },
    { nombre: "Tapones desechables (EN 352-2)",              foto: "TAPONES AUDITIVOS DESECHABLES.png" },
    { nombre: "Diadema de protección auditiva 3M (EN 352-2)", foto: "DIADEMA PROTECCIÓN AUDITIVA.png" }
  ],

  "Protección para soldadura": [
    { nombre: "Mandil de soldador",    foto: "Mandil Soldador.png",    areas: ["Taller metálico"] },
    { nombre: "Manguitos de soldador", foto: "MANGUITOS SOLDADOR.png",  areas: ["Taller metálico"] },
    { nombre: "Polainas de soldador",  foto: "POLAINAS SOLDADOR.png",  areas: ["Taller metálico"] },
    { nombre: "Bandana de soldador",   foto: "BANDANA SOLDADOR.png",   areas: ["Taller metálico"] }
  ],

  "Protección estrés térmico": [
    { nombre: "Cubrecuello refrigerante Inuteq", foto: "Cubre cuello refrigerante INUTEQ.png", areas: ["Instalaciones", "Almacén"] },
    { nombre: "Gorra refrigerante",              foto: "GORRA REFRIGERANTE.png",               areas: ["Instalaciones", "Almacén"] }
  ],

  "Protección respiratoria": []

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

    language: "es"

  });


  iniciarSelectModelo(
    modeloSelect,
    "Seleccione un modelo"
  );


  $(modeloSelect).on(
    "change",
    () => actualizarVistaPrevia(epiBox)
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
      new Option(modelo.nombre, modelo.nombre);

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
    modelos.some(m => m.nombre === anterior);

  $(modeloSelect)
    .val(sigueValido ? anterior : "")
    .trigger("change");


  modeloGroup.style.display =
    "flex";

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
      // AÑADIR EPI
      // ==========================================

      epis.push({

        EPI: epi,

        Modelo:
          modelo || "",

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
