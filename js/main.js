/* =========================================================
   MICHAEL CAMACHO | PORTAFOLIO PROFESIONAL
   Funcionalidades e interacciones
========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  /* =====================================================
       1. MENÚ RESPONSIVE
    ===================================================== */

  const menuToggle = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector(".nav-links");

  if (menuToggle && navLinks) {
    function cerrarMenu() {
      navLinks.classList.remove("open");

      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Abrir menú");
    }

    menuToggle.addEventListener("click", () => {
      const abierto = navLinks.classList.toggle("open");

      menuToggle.setAttribute("aria-expanded", String(abierto));

      menuToggle.setAttribute(
        "aria-label",
        abierto ? "Cerrar menú" : "Abrir menú"
      );
    });

    navLinks.querySelectorAll("a").forEach((enlace) => {
      enlace.addEventListener("click", cerrarMenu);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        cerrarMenu();
      }
    });

    document.addEventListener("click", (event) => {
      if (
        !navLinks.contains(event.target) &&
        !menuToggle.contains(event.target)
      ) {
        cerrarMenu();
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 768) {
        cerrarMenu();
      }
    });
  }

  /* =====================================================
       2. RELOJ ANALÓGICO
    ===================================================== */

  const hourHand = document.querySelector(".hour");
  const minuteHand = document.querySelector(".minute");
  const secondHand = document.querySelector(".second");

  function actualizarReloj() {
    if (!hourHand || !minuteHand || !secondHand) {
      return;
    }

    const ahora = new Date();

    const horas = ahora.getHours() % 12;
    const minutos = ahora.getMinutes();
    const segundos = ahora.getSeconds();
    const milisegundos = ahora.getMilliseconds();

    const segundosExactos = segundos + milisegundos / 1000;

    const gradosSegundos = segundosExactos * 6;

    const gradosMinutos = minutos * 6 + segundosExactos * 0.1;

    const gradosHoras = horas * 30 + minutos * 0.5;

    hourHand.style.transform = `rotate(${gradosHoras}deg)`;

    minuteHand.style.transform = `rotate(${gradosMinutos}deg)`;

    secondHand.style.transform = `rotate(${gradosSegundos}deg)`;
  }

  actualizarReloj();

  if (hourHand && minuteHand && secondHand) {
    setInterval(actualizarReloj, 1000);
  }

  /* =====================================================
       3. DESCARGA ANIMADA DEL CV
    ===================================================== */

  const cvDownload = document.querySelector(".cv-download");

  if (cvDownload) {
    const cvStatus = cvDownload.querySelector(".cv-status");
    const cvLabel = cvDownload.querySelector(".cv-label");
    const cvIcon = cvDownload.querySelector(".cv-icon svg");

    let descargando = false;

    cvDownload.addEventListener("click", (event) => {
      event.preventDefault();

      if (descargando) {
        return;
      }

      descargando = true;

      const archivo = cvDownload.getAttribute("href");
      const nombreArchivo =
        cvDownload.getAttribute("download") || "CV_Michael_Camacho.pdf";

      cvDownload.classList.remove("success");
      cvDownload.classList.add("loading");

      cvDownload.setAttribute("aria-disabled", "true");

      if (cvStatus) {
        cvStatus.textContent = "Preparando descarga...";
      }

      if (cvLabel) {
        cvLabel.textContent = "Descargando";
      }

      if (cvIcon) {
        cvIcon.innerHTML = `
                    <path
                        d="M12 3v12m-5-5 5 5 5-5M5 20h14"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                    />
                `;
      }

      setTimeout(() => {
        const enlaceTemporal = document.createElement("a");

        enlaceTemporal.href = archivo;
        enlaceTemporal.download = nombreArchivo;

        document.body.appendChild(enlaceTemporal);
        enlaceTemporal.click();
        enlaceTemporal.remove();

        cvDownload.classList.remove("loading");
        cvDownload.classList.add("success");

        if (cvLabel) {
          cvLabel.textContent = "Descarga iniciada";
        }

        if (cvStatus) {
          cvStatus.textContent = "Archivo solicitado";
        }

        if (cvIcon) {
          cvIcon.innerHTML = `
                        <path
                            d="M4 12l5 5L20 6"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="2.5"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                        />
                    `;
        }

        setTimeout(() => {
          cvDownload.classList.remove("success");

          cvDownload.removeAttribute("aria-disabled");

          if (cvLabel) {
            cvLabel.textContent = "Descargar CV";
          }

          if (cvStatus) {
            cvStatus.textContent = "";
          }

          if (cvIcon) {
            cvIcon.innerHTML = `
                            <path
                                d="M12 3v12m-5-5 5 5 5-5M5 20h14"
                                fill="none"
                                stroke="currentColor"
                                stroke-width="2"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                            />
                        `;
          }

          descargando = false;
        }, 2500);
      }, 1500);
    });
  }

  /* =====================================================
       4. MOSTRAR MÁS CERTIFICACIONES
    ===================================================== */

  const toggleCertifications = document.getElementById("toggle-certifications");

  const extraCertifications = document.getElementById("extra-certifications");

  if (toggleCertifications && extraCertifications) {
    toggleCertifications.addEventListener("click", () => {
      const mostrar = extraCertifications.hidden;

      extraCertifications.hidden = !mostrar;

      toggleCertifications.setAttribute("aria-expanded", String(mostrar));

      toggleCertifications.textContent = mostrar
        ? "Ver menos formación"
        : "Ver más formación";
    });
  }

  /* =====================================================
       5. AÑO AUTOMÁTICO DEL FOOTER
    ===================================================== */

  const currentYear = document.getElementById("current-year");

  if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
  }

  /* =====================================================
       6. NAVEGACIÓN ACTIVA
    ===================================================== */

  const secciones = document.querySelectorAll("main section[id]");

  const enlacesNavegacion = document.querySelectorAll(
    ".nav-links a[href^='#']"
  );

  function actualizarNavegacion() {
    const posicion = window.scrollY + 150;

    let seccionActual = "inicio";

    secciones.forEach((seccion) => {
      if (posicion >= seccion.offsetTop) {
        seccionActual = seccion.id;
      }
    });

    enlacesNavegacion.forEach((enlace) => {
      const destino = enlace.getAttribute("href");

      enlace.classList.toggle("active", destino === `#${seccionActual}`);
    });
  }

  actualizarNavegacion();

  let scrollPendiente = false;

  window.addEventListener(
    "scroll",
    () => {
      if (scrollPendiente) {
        return;
      }

      scrollPendiente = true;

      requestAnimationFrame(() => {
        actualizarNavegacion();

        scrollPendiente = false;
      });
    },
    { passive: true }
  );

  /* =====================================================
   7. SCROLL REVEAL
===================================================== */

  const elementosReveal = document.querySelectorAll(
    ".section-heading, " +
      ".about-text, " +
      ".about-card, " +
      ".experience-card, " +
      ".tech-category, " +
      ".time-section, " +
      ".timeline-item, " +
      ".certification-card, " +
      ".work-card, " +
      ".contact-buttons"
  );

  const movimientoReducido = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (!movimientoReducido && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Mostrar suavemente al entrar en pantalla
            entry.target.classList.add("visible");
          } else {
            // Preparar para una nueva animación
            entry.target.classList.remove("visible");
          }
        });
      },
      {
        threshold: 0.08,
        rootMargin: "0px 0px -30px 0px",
      }
    );

    elementosReveal.forEach((elemento, index) => {
      elemento.classList.add("reveal");

      /*
       * Evitamos ocultar elementos que ya son
       * visibles cuando se inicializa la página.
       */

      const posicion = elemento.getBoundingClientRect();

      const visibleInicialmente =
        posicion.top < window.innerHeight && posicion.bottom > 0;

      elemento.classList.add("reveal-ready");

      if (visibleInicialmente) {
        elemento.classList.add("visible");
        return;
      }

      // Retrasos discretos para las tarjetas.
      if (
        elemento.classList.contains("experience-card") ||
        elemento.classList.contains("tech-category") ||
        elemento.classList.contains("certification-card") ||
        elemento.classList.contains("work-card")
      ) {
        elemento.style.transitionDelay = `${(index % 3) * 0.08}s`;
      }

      observer.observe(elemento);
    });

    /* =====================================================
   8. PROGRESO DE LECTURA Y BOTÓN VOLVER ARRIBA
===================================================== */

    const scrollProgress = document.getElementById("scroll-progress");

    const backToTopFloating = document.getElementById("back-to-top-floating");

    function actualizarProgresoLectura() {
      const scrollActual = window.scrollY;

      const alturaDocumento =
        document.documentElement.scrollHeight - window.innerHeight;

      const progreso =
        alturaDocumento > 0
          ? Math.min(100, Math.max(0, (scrollActual / alturaDocumento) * 100))
          : 0;

      // Actualizar barra de progreso
      if (scrollProgress) {
        scrollProgress.style.width = `${progreso}%`;

        scrollProgress.setAttribute(
          "aria-valuenow",
          String(Math.round(progreso))
        );
      }

      // Mostrar botón después de bajar 400 píxeles
      if (backToTopFloating) {
        const mostrar = scrollActual > 400;

        backToTopFloating.classList.toggle("visible", mostrar);

        backToTopFloating.setAttribute("aria-hidden", String(!mostrar));

        backToTopFloating.tabIndex = mostrar ? 0 : -1;
      }
    }

    // Calcular estado inicial
    actualizarProgresoLectura();

    // Actualizar al desplazarse
    window.addEventListener("scroll", actualizarProgresoLectura, {
      passive: true,
    });

    // Actualizar al cambiar el tamaño de pantalla
    window.addEventListener("resize", actualizarProgresoLectura);
  }
});
