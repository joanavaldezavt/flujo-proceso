/* ==========================================================================
   MANUAL DE USUARIO: INVENTARIO FÍSICO — LÓGICA INTERACTIVA
   ========================================================================== */

let currentSlide = 0;
let currentCase = 'a';
let currentReport = 'a';

function getTotalSlides() {
  return document.querySelectorAll('.slide-card').length;
}

function updateSlide() {
  const total = getTotalSlides();

  // Activar solo la diapositiva actual
  document.querySelectorAll('.slide-card').forEach((slide, idx) => {
    slide.classList.toggle('active', idx === currentSlide);
  });

  // Pausar y reiniciar videos de diapositivas inactivas
  document.querySelectorAll('.slide-card video').forEach(v => {
    v.pause();
    v.currentTime = 0;
  });

  // Reproducir automáticamente el video activo de la diapositiva actual si existe
  const activeSlideEl = document.querySelector('.slide-card.active');
  if (activeSlideEl) {
    if (currentSlide === 2) {
      // Diapositiva 3 (Casos A y B): reproducir según el caso seleccionado
      const activeCaseVideo = currentCase === 'a' 
        ? document.getElementById('video-caso-a')
        : document.getElementById('video-caso-b');
      if (activeCaseVideo) {
        activeCaseVideo.muted = true;
        activeCaseVideo.play().catch(() => {});
      }
    } else if (currentSlide === 4) {
      // Diapositiva 5 (Reportes A y B): reproducir según el reporte seleccionado
      const activeReportVideo = currentReport === 'a'
        ? document.getElementById('video-report-a')
        : document.getElementById('video-report-b');
      if (activeReportVideo) {
        activeReportVideo.muted = true;
        activeReportVideo.play().catch(() => {});
      }
    } else {
      const activeVideo = activeSlideEl.querySelector('video');
      if (activeVideo) {
        activeVideo.muted = true;
        activeVideo.play().catch(() => {});
      }
    }
  }

  // Actualizar pills de progreso en la barra superior
  document.querySelectorAll('.progress-pill').forEach((pill, idx) => {
    pill.classList.toggle('active', idx === currentSlide);
  });

  // Contador de sección (ej. 1 de 5)
  const progressText = document.getElementById('progressText');
  if (progressText) {
    progressText.textContent = `${currentSlide + 1} de ${total}`;
  }

  // Estado de botones Anterior / Siguiente
  const prevBtn = document.getElementById('btnPrevSlide');
  if (prevBtn) {
    prevBtn.disabled = currentSlide === 0;
  }

  const nextBtn = document.getElementById('btnNextSlide');
  if (nextBtn) {
    if (currentSlide === total - 1) {
      nextBtn.innerHTML = 'Finalizado <i class="mdi mdi-check"></i>';
      nextBtn.classList.add('finished');
    } else {
      nextBtn.innerHTML = 'Siguiente sección <i class="mdi mdi-arrow-right"></i>';
      nextBtn.classList.remove('finished');
    }
  }
}

function nextSlide() {
  const total = getTotalSlides();
  if (currentSlide < total - 1) {
    currentSlide++;
    updateSlide();
  }
}

function prevSlide() {
  if (currentSlide > 0) {
    currentSlide--;
    updateSlide();
  }
}

function goToSlide(idx) {
  const total = getTotalSlides();
  if (idx >= 0 && idx < total) {
    currentSlide = idx;
    updateSlide();
  }
}

/* --------------------------------------------------------------------------
   Selector de Casos (Caso A vs Caso B) en Sección 3
   -------------------------------------------------------------------------- */
function selectCase(c) {
  currentCase = c;
  const btnA = document.getElementById('btnCaseA');
  const btnB = document.getElementById('btnCaseB');
  const tabA = document.getElementById('tabCaseA');
  const tabB = document.getElementById('tabCaseB');
  const vidA = document.getElementById('video-caso-a');
  const vidB = document.getElementById('video-caso-b');

  if (c === 'a') {
    if (btnA) btnA.classList.add('active');
    if (btnB) btnB.classList.remove('active');
    if (tabA) tabA.classList.add('active');
    if (tabB) tabB.classList.remove('active');
    if (vidB) {
      vidB.pause();
      vidB.currentTime = 0;
    }
    if (vidA) {
      vidA.muted = true;
      vidA.play().catch(() => {});
    }
  } else {
    if (btnB) btnB.classList.add('active');
    if (btnA) btnA.classList.remove('active');
    if (tabB) tabB.classList.add('active');
    if (tabA) tabA.classList.remove('active');
    if (vidA) {
      vidA.pause();
      vidA.currentTime = 0;
    }
    if (vidB) {
      vidB.muted = true;
      vidB.play().catch(() => {});
    }
  }
}

/* --------------------------------------------------------------------------
   Selector de Reportes (Opción A vs Opción B) en Sección 5
   -------------------------------------------------------------------------- */
function selectReport(r) {
  currentReport = r;
  const btnA = document.getElementById('btnReportA');
  const btnB = document.getElementById('btnReportB');
  const tabA = document.getElementById('tabReportA');
  const tabB = document.getElementById('tabReportB');
  const vidA = document.getElementById('video-report-a');
  const vidB = document.getElementById('video-report-b');

  if (r === 'a') {
    if (btnA) btnA.classList.add('active');
    if (btnB) btnB.classList.remove('active');
    if (tabA) tabA.classList.add('active');
    if (tabB) tabB.classList.remove('active');
    if (vidB) {
      vidB.pause();
      vidB.currentTime = 0;
    }
    if (vidA) {
      vidA.muted = true;
      vidA.play().catch(() => {});
    }
  } else {
    if (btnB) btnB.classList.add('active');
    if (btnA) btnA.classList.remove('active');
    if (tabB) tabB.classList.add('active');
    if (tabA) tabA.classList.remove('active');
    if (vidA) {
      vidA.pause();
      vidA.currentTime = 0;
    }
    if (vidB) {
      vidB.muted = true;
      vidB.play().catch(() => {});
    }
  }
}

/* --------------------------------------------------------------------------
   Modal de Video Expandido
   -------------------------------------------------------------------------- */
function expandVideo(src, title) {
  const modal = document.getElementById('videoModal');
  const modalVid = document.getElementById('modalVideoPlayer');
  const titleEl = document.getElementById('videoModalTitle');

  if (!modal || !modalVid) return;

  if (title && titleEl) {
    titleEl.innerHTML = `<i class="mdi mdi-video-box"></i> ${title}`;
  }

  modalVid.src = src;
  modal.classList.add('active');
  modalVid.play().catch(() => {});
}

function closeExpandedVideo() {
  const modal = document.getElementById('videoModal');
  const modalVid = document.getElementById('modalVideoPlayer');

  if (!modal || !modalVid) return;

  modal.classList.remove('active');
  modalVid.pause();
  modalVid.removeAttribute('src');
  modalVid.load();

  // Reanudar video en la diapositiva activa
  const activeSlideEl = document.querySelector('.slide-card.active');
  if (activeSlideEl) {
    if (currentSlide === 2) {
      const activeCaseVideo = currentCase === 'a' 
        ? document.getElementById('video-caso-a')
        : document.getElementById('video-caso-b');
      if (activeCaseVideo) {
        activeCaseVideo.play().catch(() => {});
      }
    } else if (currentSlide === 4) {
      const activeReportVideo = currentReport === 'a'
        ? document.getElementById('video-report-a')
        : document.getElementById('video-report-b');
      if (activeReportVideo) {
        activeReportVideo.play().catch(() => {});
      }
    } else {
      const activeVideo = activeSlideEl.querySelector('video');
      if (activeVideo) {
        activeVideo.play().catch(() => {});
      }
    }
  }
}

// Detectar videos que fallan al cargar (ej. antes de colocar el archivo mp4)
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.video-media-wrap video').forEach(vid => {
    vid.addEventListener('error', () => {
      vid.style.display = 'none';
      const placeholder = vid.parentElement.querySelector('.video-placeholder');
      if (placeholder) {
        placeholder.style.display = 'flex';
      }
    });
  });

  updateSlide();
});

// Navegación con teclado (Flechas, Espacio y Esc para cerrar modal)
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    closeExpandedVideo();
    return;
  }

  const modal = document.getElementById('videoModal');
  if (modal && modal.classList.contains('active')) {
    return;
  }

  if (e.key === 'ArrowRight' || e.key === ' ') {
    nextSlide();
  } else if (e.key === 'ArrowLeft') {
    prevSlide();
  } else if (e.key === 'Home') {
    goToSlide(0);
  } else if (e.key === 'End') {
    goToSlide(getTotalSlides() - 1);
  }
});
