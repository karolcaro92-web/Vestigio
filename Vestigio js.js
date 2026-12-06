document.addEventListener('DOMContentLoaded', () => {

  /* ==================================
1. RESALTADO AUTOMÁTICO DEL MENÚ 
     ================================== */
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  const observerOptions = {
    root: null,
    rootMargin: '-35% 0px -55% 0px',
    threshold: 0
  };

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const currentId = entry.target.getAttribute('id');
        const matchingLink = document.querySelector(`.nav-link[data-section="${currentId}"]`);

        if (matchingLink) {
          navLinks.forEach((link) => link.classList.remove('active'));
          matchingLink.classList.add('active');
        }
      }
    });
  }, observerOptions);

  sections.forEach((section) => sectionObserver.observe(section));

  const hamburgerBtn = document.getElementById('hamburger-btn');
  const navMenu = document.getElementById('nav-menu');

  hamburgerBtn.addEventListener('click', () => {
    navMenu.classList.toggle('open');
  });

  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('open');
    });
  });

  /* ==================================
2. CONTROL DE VIDEOS Y AUDIO BAJO DEMANDA
     ================================== */
  const workVideos = document.querySelectorAll('.work-video');
  const audioToggles = document.querySelectorAll('.video-audio-toggle');

  workVideos.forEach((video) => {
    video.muted = true;
    video.addEventListener('play', () => {
      workVideos.forEach((other) => {
        if (other !== video) other.pause();
      });
    });

    video.addEventListener('volumechange', () => {
      const btn = document.querySelector(`.video-audio-toggle[data-video="${video.id}"]`);
      if (!btn) return;
      if (video.muted || video.volume === 0) {
        btn.textContent = '🔇 Activar audio';
        btn.classList.remove('unmuted');
      } else {
        btn.textContent = '🔊 Con audio';
        btn.classList.add('unmuted');
      }
    });
  });

  audioToggles.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-video');
      const video = document.getElementById(targetId);
      if (!video) return;

      video.muted = !video.muted;
      if (!video.muted && video.paused) {
        video.play().catch(() => {});
      }
    });
  });

  /* ===============================
3. LÍNEA DE TIEMPO INTERACTIVA
     =============================== */
  const coffeeStages = [
    {
      badge: 'ETAPA 01 • ORIGEN',
      title: 'La Siembra y el Germinador',
      desc: 'Todo empieza en las montañas colombianas. Se seleccionan semillas sanas que germinan bajo sombra controlada, absorbiendo los nutrientes de suelos volcánicos y el clima de nuestros pisos térmicos.',
      fact: 'Un cafeto tarda cerca de 3 años en dar su primera cosecha comercial.'
    },
    {
      badge: 'ETAPA 02 • RECOLECCIÓN SELECTIVA',
      title: 'Cosecha Manual Grano a Grano',
      desc: 'En Colombia, la cosecha se hace a mano en laderas empinadas. Los caficultores recolectan únicamente las cerezas maduras de color rojo o amarillo intenso, asegurando dulzor natural.',
      fact: 'Un recolector experto puede recoger hasta 80 kg de cerezas maduras en un día.'
    },
    {
      badge: 'ETAPA 03 • FERMENTACIÓN Y SECADO',
      title: 'Beneficio y Secado al Sol',
      desc: 'Se retira la pulpa de la cereza, se fermenta el mucílago para desarrollar notas frutales y se seca el grano al sol hasta alcanzar la humedad ideal del 10% al 12%.',
      fact: 'Los procesos Lavado, Honey y Natural cambian por completo el sabor final en taza.'
    },
    {
      badge: 'ETAPA 04 • TRANSFORMACIÓN',
      title: 'Tostión Artesanal',
      desc: 'El grano verde entra al horno tostador. Con calor y tiempo precisos ocurre el "primer crack", donde los azúcares se caramelizan y nacen los aromas a chocolate, nuez y frutas.',
      fact: 'Un tueste medio resalta el origen del cultivador sin quemar el grano.'
    },
    {
      badge: 'ETAPA 05 • EL RITUAL',
      title: 'Molienda, Extracción y Encuentro',
      desc: 'Se muele justo antes de preparar. El agua caliente extrae los aceites esenciales en tu método favorito listo para compartir sin afán.',
      fact: 'El café es 98.5% agua: usa agua filtrada a 92°C para lograr una taza limpia.'
    }
  ];

  let currentStep = 0;

  const stepBtns = document.querySelectorAll('.step-btn');
  const stageImages = document.querySelectorAll('#process-visual .process-stage-img');
  const progressFill = document.getElementById('progress-fill');
  const badgeEl = document.getElementById('step-badge');
  const titleEl = document.getElementById('step-title');
  const descEl = document.getElementById('step-desc');
  const factEl = document.getElementById('step-fact');
  const prevBtn = document.getElementById('prev-step');
  const nextBtn = document.getElementById('next-step');

  function renderStage(index) {
    currentStep = index;
    const data = coffeeStages[index];

    stepBtns.forEach((btn, idx) => {
      btn.classList.toggle('active', idx === index);
    });

    stageImages.forEach((img) => {
      img.classList.toggle('active', Number(img.getAttribute('data-step')) === index);
    });

    progressFill.style.width = `${(index + 1) * 20}%`;
    badgeEl.textContent = data.badge;
    titleEl.textContent = data.title;
    descEl.textContent = data.desc;
    factEl.textContent = data.fact;
  }

  renderStage(0);

  stepBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const stepIndex = Number(btn.getAttribute('data-step'));
      renderStage(stepIndex);
    });
  });

  prevBtn.addEventListener('click', () => {
    const newIndex = currentStep > 0 ? currentStep - 1 : coffeeStages.length - 1;
    renderStage(newIndex);
  });

  nextBtn.addEventListener('click', () => {
    const newIndex = currentStep < coffeeStages.length - 1 ? currentStep + 1 : 0;
    renderStage(newIndex);
  });

  /* ========================================================================
4. TIPOS DE PREPARACIÓN (IMAGEN EN HTML + QUÉ ES Y CÓMO ES)
     ======================================================================== */
  const brewMethods = {
    presurizado: {
      name: 'Método Presurizado (Espresso / Moka Italiana)',
      tagline: 'EXTRACCIÓN POR PRESIÓN',
      profile: '«Cuerpo concentrado, crema avellanada y notas a cacao oscuro»',
      what: 'Es un método de extracción rápida donde el agua caliente atraviesa una pastilla compacta de café finamente molido gracias a la presión del vapor o de una bomba mecánica.',
      how: 'Se prepara en 25 a 30 segundos con molienda fina y nivelada. Produce una bebida corta, intensa y aromática, coronada por una crema densa y persistente.'
    },
    infusion: {
      name: 'Método de Infusión (Prensa Francesa / Cold Brew)',
      tagline: 'INMERSIÓN TOTAL',
      profile: '«Cuerpo pleno, notas a panela, chocolate con leche y frutos secos»',
      what: 'Es una técnica de inmersión en la que el café molido grueso permanece sumergido en contacto directo con el agua durante varios minutos sin filtros de papel.',
      how: 'Se deja reposar alrededor de 4 minutos antes de presionar el émbolo o filtrar. Conserva los aceites naturales del grano, logrando una taza sedosa, dulce y de cuerpo completo.'
    },
    ebullicion: {
      name: 'Método por Ebullición (Café de Olla / Ibrik)',
      tagline: 'PREPARACIÓN TRADICIONAL AL FUEGO',
      profile: '«Sensación espesa en boca, aromas especiados y caramelo tostado»',
      what: 'Es el método clásico en el que el café molido muy fino se calienta directamente junto con el agua hasta alcanzar el punto de hervor.',
      how: 'Se lleva a fuego lento hasta que sube una espuma densa, se retira antes de hervir con fuerza y se deja decantar. Entrega una bebida profunda, especiada y con mucha textura.'
    },
    filtracion: {
      name: 'Método de Filtración o Goteo (V60 / Chemex)',
      tagline: 'FILTRACIÓN POR GRAVEDAD',
      profile: '«Taza brillante, acidez viva, notas cítricas y final limpio»',
      what: 'Es un método artesanal donde el agua caliente desciende lentamente por gravedad a través de una cama de café y un filtro de papel o tela.',
      how: 'Se vierte el agua en círculos suaves durante unos 3 minutos con molienda media. Retiene sedimentos y aceites pesados para resaltar aromas florales, cítricos y gran claridad.'
    }
  };

  const brewChips = document.querySelectorAll('.brew-method-chip');
  const brewImages = document.querySelectorAll('#brew-visual .brew-stage-img');
  const brewProfile = document.getElementById('brew-profile');
  const brewTagline = document.getElementById('brew-tagline');
  const brewName = document.getElementById('brew-name');
  const brewWhat = document.getElementById('brew-what');
  const brewHow = document.getElementById('brew-how');

  function renderBrewMethod(key) {
    const data = brewMethods[key];
    if (!data) return;

    brewChips.forEach((chip) => {
      chip.classList.toggle('active', chip.getAttribute('data-method') === key);
    });

    brewImages.forEach((img) => {
      img.classList.toggle('active', img.getAttribute('data-method') === key);
    });

    if (brewProfile) brewProfile.textContent = data.profile;
    if (brewTagline) brewTagline.textContent = data.tagline;
    if (brewName) brewName.textContent = data.name;
    if (brewWhat) brewWhat.textContent = data.what;
    if (brewHow) brewHow.textContent = data.how;
  }

  renderBrewMethod('presurizado');

  brewChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      const methodKey = chip.getAttribute('data-method');
      renderBrewMethod(methodKey);
    });
  });

  /* ========================================================================
5. GALERÍA VISUAL (LIGHTBOX SOLO IMAGEN AL HACER CLIC)
     ======================================================================== */
  const galleryCards = document.querySelectorAll('.gallery-card');
  const lightboxModal = document.getElementById('gallery-lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxClose = document.getElementById('lightbox-close');

  function closeLightbox() {
    if (!lightboxModal) return;
    lightboxModal.classList.remove('open');
    lightboxModal.setAttribute('aria-hidden', 'true');
  }

  galleryCards.forEach((card) => {
    card.addEventListener('click', () => {
      const img = card.querySelector('img');
      if (!img || !lightboxModal) return;

      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      lightboxModal.classList.add('open');
      lightboxModal.setAttribute('aria-hidden', 'false');
    });
  });

  if (lightboxClose) {
    lightboxClose.addEventListener('click', closeLightbox);
  }

  if (lightboxModal) {
    lightboxModal.addEventListener('click', (e) => {
      if (e.target === lightboxModal) closeLightbox();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightbox();
  });

  /* ========================================================================
6. INTERACCIÓN DINÁMICA DE DECORACIONES
     ======================================================================== */
  const decorElements = document.querySelectorAll('.decor-item[data-speed]');
  if (decorElements.length > 0 && window.matchMedia('(prefers-reduced-motion: no-preference)').matches) {
    let ticking = false;
    window.addEventListener('mousemove', (e) => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const mouseX = (e.clientX / window.innerWidth) - 0.5;
          const mouseY = (e.clientY / window.innerHeight) - 0.5;
          decorElements.forEach((el) => {
            const speed = parseFloat(el.getAttribute('data-speed')) || 12;
            const x = mouseX * speed;
            const y = mouseY * speed;
            el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
          });
          ticking = false;
        });
        ticking = true;
      }
    }, { passive: true });
  }

  /* ========================================================================
7. FILTRO DE CAFETERÍAS Y ESPACIOS 
     ======================================================================== */
  const filterChips = document.querySelectorAll('.filter-chip');
  const placeCards = document.querySelectorAll('.place-card');

  filterChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      filterChips.forEach((c) => c.classList.remove('active'));
      chip.classList.add('active');

      const category = chip.getAttribute('data-filter');

      placeCards.forEach((card) => {
        const cardCategories = card.getAttribute('data-category');
        if (category === 'todos' || cardCategories.includes(category)) {
          card.style.display = 'flex';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  /* ========================================================================
8. CARRITO DE COMPRAS DE CULTIVADORES INDEPENDIENTES
     ======================================================================== */
  let cart = [];

  const cartDrawer = document.getElementById('cart-drawer');
  const overlay = document.getElementById('overlay');
  const openCartBtn = document.getElementById('open-cart-btn');
  const closeCartBtn = document.getElementById('close-cart-btn');
  const cartItemsContainer = document.getElementById('cart-items');
  const cartCountEl = document.getElementById('cart-count');
  const cartTotalEl = document.getElementById('cart-total');
  const addButtons = document.querySelectorAll('.add-to-cart');
  const checkoutBtn = document.getElementById('checkout-btn');

  function toggleCart(open) {
    cartDrawer.classList.toggle('open', open);
    overlay.classList.toggle('active', open);
  }

  openCartBtn.addEventListener('click', () => toggleCart(true));
  closeCartBtn.addEventListener('click', () => toggleCart(false));
  overlay.addEventListener('click', () => toggleCart(false));

  function updateCartUI() {
    cartCountEl.textContent = cart.reduce((acc, item) => acc + item.qty, 0);

    if (cart.length === 0) {
      cartItemsContainer.innerHTML = '<p class="empty-msg">Aún no has elegido ningún café de origen.</p>';
      cartTotalEl.textContent = '$0 COP';
      return;
    }

    let total = 0;
    cartItemsContainer.innerHTML = '';

    cart.forEach((item, idx) => {
      total += item.price * item.qty;
      const row = document.createElement('div');
      row.className = 'cart-item-row';
      row.innerHTML = `
        <div>
          <strong>${item.name}</strong><br>
          <small>${item.qty} x $${item.price.toLocaleString('es-CO')} COP</small>
        </div>
        <button class="remove-item-btn" data-index="${idx}">Quitar</button>
      `;
      cartItemsContainer.appendChild(row);
    });

    cartTotalEl.textContent = `$${total.toLocaleString('es-CO')} COP`;

    document.querySelectorAll('.remove-item-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.getAttribute('data-index'));
        cart.splice(idx, 1);
        updateCartUI();
      });
    });
  }

  addButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-id');
      const name = btn.getAttribute('data-name');
      const price = Number(btn.getAttribute('data-price'));

      const existing = cart.find((item) => item.id === id);
      if (existing) {
        existing.qty += 1;
      } else {
        cart.push({ id, name, price, qty: 1 });
      }

      updateCartUI();
      toggleCart(true);
    });
  });

  checkoutBtn.addEventListener('click', () => {
    if (cart.length === 0) {
      alert('Tu bolsa está vacía. Agrega un café de nuestros cultivadores primero.');
      return;
    }
    alert('¡Gracias por apoyar a los caficultores independientes con Vestigio! Tu pedido ha sido registrado.');
    cart = [];
    updateCartUI();
    toggleCart(false);
  });

});