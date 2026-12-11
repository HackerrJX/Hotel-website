/* ==========================================================================
   LOHARKAR'S FAMILY HOTEL — NAGPUR
   Shared Frontend Interactions (Vanilla JS — Zero Dependencies)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------------
     0. HERO AUTO-SLIDING SCENES + SYNCED TEXT & DIRECT BOOKING BAR
     ------------------------------------------------------------------------ */
  const heroSlides = document.querySelectorAll('[data-hero-slide]');
  const heroContent = document.querySelector('#hero-content');
  const heroEyebrow = document.querySelector('#hero-eyebrow');
  const heroLine1 = document.querySelector('#hero-line-1');
  const heroLine2 = document.querySelector('#hero-line-2');
  const heroSubtext = document.querySelector('#hero-subtext');
  const heroWhisper = document.querySelector('#hero-whisper');

  if (heroSlides.length) {
    const heroScenes = [
      {
        eyebrow: 'Nagpur · India',
        line1: 'Experience Indian Hospitality.',
        line2: '<em>Discover Nagpur.</em>',
        subtext: '48 rooms · Pure vegetarian · Green building sanctuary.',
        whisper: '',
      },
      {
        eyebrow: 'Inside Loharkar’s',
        line1: 'Thoughtfully Built.',
        line2: '<em>Naturally Welcoming.</em>',
        subtext: 'Sunlit green-building courtyards and calm family lounges.',
        whisper: 'Step inside the courtyard…',
      },
      {
        eyebrow: '48 Guest Rooms',
        line1: 'Comfort for',
        line2: '<em>Every Journey.</em>',
        subtext: 'Normal, Class, Upper Class & Executive stays in Nagpur.',
        whisper: 'Quiet rooms designed for rest…',
      },
      {
        eyebrow: '100% Pure Vegetarian',
        line1: 'Pure Vegetarian.',
        line2: '<em>Full of Flavour.</em>',
        subtext: 'General-purpose family dining · Zero non-veg · Zero alcohol.',
        whisper: 'Wholesome Indian flavours…',
      },
    ];

    let activeSlideIndex = 0;

    const switchHeroScene = (nextIndex) => {
      if (nextIndex === activeSlideIndex || !heroScenes[nextIndex]) return;

      const prevSlide = heroSlides[activeSlideIndex];
      const nextSlide = heroSlides[nextIndex];
      const scene = heroScenes[nextIndex];

      heroSlides.forEach((slide) => slide.classList.remove('is-exiting'));
      if (prevSlide) {
        prevSlide.classList.remove('is-active');
        prevSlide.classList.add('is-exiting');
      }
      if (nextSlide) {
        nextSlide.classList.add('is-active');
      }

      if (heroContent) {
        heroContent.classList.add('is-transitioning');
      }
      if (heroWhisper && scene.whisper && !prefersReducedMotion) {
        heroWhisper.textContent = scene.whisper;
        heroWhisper.classList.add('is-visible');
      }

      window.setTimeout(() => {
        if (heroEyebrow) heroEyebrow.textContent = scene.eyebrow;
        if (heroLine1) heroLine1.textContent = scene.line1;
        if (heroLine2) heroLine2.innerHTML = scene.line2;
        if (heroSubtext) heroSubtext.textContent = scene.subtext;

        if (heroWhisper) {
          heroWhisper.classList.remove('is-visible');
        }
        if (heroContent) {
          heroContent.classList.remove('is-transitioning');
        }
      }, prefersReducedMotion ? 10 : 480);

      activeSlideIndex = nextIndex;
    };

    if (!prefersReducedMotion) {
      window.setTimeout(() => {
        if (window.scrollY < 180) {
          switchHeroScene(1);
        }
      }, 3600);

      window.setInterval(() => {
        if (window.scrollY > 240) return;
        const nextIdx = (activeSlideIndex + 1) % heroSlides.length;
        switchHeroScene(nextIdx);
      }, 5400);
    }
  }

  /* Hero Direct Booking Bar Interactions */
  const heroBookingBar = document.querySelector('#hero-booking-bar');
  if (heroBookingBar) {
    const modeToggle = document.querySelector('#stay-mode-toggle');
    const overnightLabel = document.querySelector('#mode-label-overnight');
    const dayuseLabel = document.querySelector('#mode-label-dayuse');
    const tierSelect = document.querySelector('#hb-tier');
    const checkinInput = document.querySelector('#hb-checkin');
    const checkoutInput = document.querySelector('#hb-checkout');
    const promoInput = document.querySelector('#hb-promo');
    const travelersTrigger = document.querySelector('#hb-travelers-trigger');
    const travelersPopover = document.querySelector('#hb-travelers-popover');
    const drawer = document.querySelector('#hb-drawer');
    const drawerClose = document.querySelector('#hb-drawer-close');
    const drawerSummary = document.querySelector('#hb-drawer-summary');
    const fullFormLink = document.querySelector('#hb-full-form-link');

    const adultsValEl = document.querySelector('#hb-adults-val');
    const childrenValEl = document.querySelector('#hb-children-val');
    const roomsValEl = document.querySelector('#hb-rooms-val');

    const state = {
      dayUse: false,
      adults: 2,
      children: 0,
      rooms: 1,
    };

    const checkinDisplay = document.querySelector('#hb-checkin-display');
    const checkoutDisplay = document.querySelector('#hb-checkout-display');

    const formatISODate = (dateObj) => {
      const y = dateObj.getFullYear();
      const m = String(dateObj.getMonth() + 1).padStart(2, '0');
      const d = String(dateObj.getDate()).padStart(2, '0');
      return `${y}-${m}-${d}`;
    };

    const formatDDMMYYYY = (isoStr) => {
      if (!isoStr || !isoStr.includes('-')) return '--/--/----';
      const [y, m, d] = isoStr.split('-');
      return `${d}/${m}/${y}`;
    };

    const syncDateDisplays = () => {
      if (checkinInput && checkinDisplay) {
        checkinDisplay.textContent = formatDDMMYYYY(checkinInput.value);
      }
      if (checkoutInput && checkoutDisplay) {
        checkoutDisplay.textContent = formatDDMMYYYY(checkoutInput.value);
        checkoutDisplay.classList.toggle('is-disabled', Boolean(checkoutInput.disabled));
      }
    };

    const todayDate = new Date();
    const tomorrowDate = new Date(todayDate);
    tomorrowDate.setDate(todayDate.getDate() + 1);

    if (checkinInput && checkoutInput) {
      const todayStr = formatISODate(todayDate);
      const tomorrowStr = formatISODate(tomorrowDate);
      checkinInput.min = todayStr;
      checkinInput.value = todayStr;
      checkoutInput.min = tomorrowStr;
      checkoutInput.value = tomorrowStr;
      syncDateDisplays();

      checkinInput.addEventListener('change', () => {
        if (!checkinInput.value) return;
        if (state.dayUse) {
          checkoutInput.value = checkinInput.value;
          checkoutInput.min = checkinInput.value;
        } else {
          const nextDay = new Date(checkinInput.value + 'T00:00:00');
          nextDay.setDate(nextDay.getDate() + 1);
          const nextDayStr = formatISODate(nextDay);
          checkoutInput.min = nextDayStr;
          if (!checkoutInput.value || checkoutInput.value <= checkinInput.value) {
            checkoutInput.value = nextDayStr;
          }
        }
        syncDateDisplays();
      });

      checkoutInput.addEventListener('change', syncDateDisplays);

      document.querySelectorAll('[data-date-wrap]').forEach((wrap) => {
        const inputId = wrap.getAttribute('data-date-wrap');
        const inputEl = document.getElementById(inputId);
        if (!inputEl) return;
        wrap.addEventListener('click', () => {
          if (!inputEl.disabled && typeof inputEl.showPicker === 'function') {
            try {
              inputEl.showPicker();
            } catch (_) {
              inputEl.focus();
            }
          }
        });
      });
    }

    if (modeToggle) {
      modeToggle.addEventListener('click', () => {
        state.dayUse = !state.dayUse;
        modeToggle.setAttribute('aria-checked', state.dayUse ? 'true' : 'false');
        if (overnightLabel) overnightLabel.classList.toggle('is-selected', !state.dayUse);
        if (dayuseLabel) dayuseLabel.classList.toggle('is-selected', state.dayUse);

        if (checkinInput && checkoutInput && checkinInput.value) {
          if (state.dayUse) {
            checkoutInput.value = checkinInput.value;
            checkoutInput.min = checkinInput.value;
            checkoutInput.disabled = true;
          } else {
            checkoutInput.disabled = false;
            const nextDay = new Date(checkinInput.value + 'T00:00:00');
            nextDay.setDate(nextDay.getDate() + 1);
            const nextDayStr = formatISODate(nextDay);
            checkoutInput.min = nextDayStr;
            if (checkoutInput.value <= checkinInput.value) {
              checkoutInput.value = nextDayStr;
            }
          }
          syncDateDisplays();
        }
      });
    }

    const updateTravelersLabel = () => {
      if (adultsValEl) adultsValEl.textContent = String(state.adults);
      if (childrenValEl) childrenValEl.textContent = String(state.children);
      if (roomsValEl) roomsValEl.textContent = String(state.rooms);
      if (travelersTrigger) {
        const aTxt = `${state.adults} ${state.adults === 1 ? 'Adult' : 'Adults'}`;
        const cTxt = `${state.children} ${state.children === 1 ? 'Child' : 'Children'}`;
        const rTxt = `${state.rooms} ${state.rooms === 1 ? 'Room' : 'Rooms'}`;
        travelersTrigger.textContent = `${aTxt}, ${cTxt} - ${rTxt}`;
      }
    };

    if (travelersTrigger && travelersPopover) {
      travelersTrigger.addEventListener('click', (event) => {
        event.stopPropagation();
        const isOpen = travelersPopover.classList.toggle('is-open');
        travelersTrigger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      });

      travelersPopover.addEventListener('click', (event) => {
        event.stopPropagation();
      });

      document.addEventListener('click', () => {
        travelersPopover.classList.remove('is-open');
        travelersTrigger.setAttribute('aria-expanded', 'false');
      });
    }

    document.querySelectorAll('[data-step]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [field, deltaStr] = btn.getAttribute('data-step').split(':');
        const delta = Number(deltaStr);
        if (field === 'adults') {
          state.adults = Math.min(12, Math.max(1, state.adults + delta));
        } else if (field === 'children') {
          state.children = Math.min(8, Math.max(0, state.children + delta));
        } else if (field === 'rooms') {
          state.rooms = Math.min(48, Math.max(1, state.rooms + delta));
        }
        updateTravelersLabel();
      });
    });

    if (drawerClose && drawer) {
      drawerClose.addEventListener('click', () => {
        drawer.classList.remove('is-open');
      });
    }

    heroBookingBar.addEventListener('submit', (event) => {
      event.preventDefault();
      if (travelersPopover) {
        travelersPopover.classList.remove('is-open');
        if (travelersTrigger) travelersTrigger.setAttribute('aria-expanded', 'false');
      }

      const tier = tierSelect ? tierSelect.value : 'Any of 48 Rooms';
      const checkin = checkinInput ? checkinInput.value : '';
      const checkout = checkoutInput ? checkoutInput.value : '';
      const promo = promoInput ? promoInput.value.trim() : '';
      const modeText = state.dayUse ? 'Day Use' : 'Overnight Stay';
      const totalGuests = state.adults + state.children;

      let nightsText = state.dayUse ? 'Same-day use' : '1 night';
      if (!state.dayUse && checkin && checkout) {
        const diffMs = new Date(checkout) - new Date(checkin);
        const nights = Math.max(1, Math.round(diffMs / 86400000));
        nightsText = `${nights} ${nights === 1 ? 'night' : 'nights'}`;
      }

      if (drawerSummary) {
        drawerSummary.textContent = `${tier} · ${modeText} (${nightsText}) · ${formatDDMMYYYY(checkin)} → ${formatDDMMYYYY(checkout)} · ${state.adults} Adults, ${state.children} Children, ${state.rooms} ${state.rooms === 1 ? 'Room' : 'Rooms'}`;
      }

      const hiddenCheckin = document.querySelector('#hb-hidden-checkin');
      const hiddenCheckout = document.querySelector('#hb-hidden-checkout');
      const hiddenGuests = document.querySelector('#hb-hidden-guests');
      const hiddenTier = document.querySelector('#hb-hidden-tier');
      const hiddenMessage = document.querySelector('#hb-hidden-message');

      // Ensure quick form validates Check-out > Check-in cleanly even for Day Use by storing descriptive note
      if (hiddenCheckin) hiddenCheckin.value = checkin;
      if (hiddenCheckout) {
        if (state.dayUse && checkin) {
          const nextDay = new Date(checkin + 'T00:00:00');
          nextDay.setDate(nextDay.getDate() + 1);
          hiddenCheckout.value = formatISODate(nextDay);
        } else {
          hiddenCheckout.value = checkout;
        }
      }
      if (hiddenGuests) hiddenGuests.value = String(totalGuests);
      if (hiddenTier) hiddenTier.value = tier;
      if (hiddenMessage) {
        hiddenMessage.value = `${modeText} | ${formatDDMMYYYY(checkin)} to ${formatDDMMYYYY(checkout)} | ${state.adults} Adults, ${state.children} Children, ${state.rooms} Room(s)` + (promo ? ` | Occasion/Code: ${promo}` : '');
      }

      if (fullFormLink) {
        const params = new URLSearchParams({
          tier,
          checkin,
          checkout: hiddenCheckout ? hiddenCheckout.value : checkout,
          guests: String(totalGuests),
          note: hiddenMessage ? hiddenMessage.value : '',
        });
        fullFormLink.href = `contact.html?${params.toString()}#booking`;
      }

      // Launch 3D Double-Door Transition into Selected Room Tier's 360-Degree View
      if (typeof window.openLoharkarDoorTour === 'function') {
        const bookingDetailsText = `${formatDDMMYYYY(checkin)} → ${formatDDMMYYYY(checkout)} · ${state.adults} Adults, ${state.children} Children · ${state.rooms} ${state.rooms === 1 ? 'Room' : 'Rooms'}`;
        window.openLoharkarDoorTour(tier, bookingDetailsText);
      } else if (drawer) {
        drawer.classList.add('is-open');
      }
    });
  }

  /* ------------------------------------------------------------------------
     0B. 3D HOTEL DOOR PORTAL & LIVE 360-DEGREE ROOM VIEWER
     ------------------------------------------------------------------------ */
  const doorTourOverlay = document.querySelector('#door-tour-overlay');
  if (doorTourOverlay) {
    const panoStage = document.querySelector('#pano-stage');
    const panoViewport = document.querySelector('#pano-viewport');
    const panoTrack = document.querySelector('#pano-track');
    const panoTiles = document.querySelectorAll('[data-pano-tile]');
    const panoTierBtns = document.querySelectorAll('[data-pano-tier]');
    const doorCrestTitle = document.querySelector('#door-crest-title');
    const panoEyebrow = document.querySelector('#pano-eyebrow');
    const panoRoomTitle = document.querySelector('#pano-room-title');
    const panoRoomMeta = document.querySelector('#pano-room-meta');
    const panoCompass = document.querySelector('#pano-compass');
    const panoCloseBtn = document.querySelector('#pano-close-btn');
    const panoLeftBtn = document.querySelector('#pano-left-btn');
    const panoRightBtn = document.querySelector('#pano-right-btn');
    const panoZoomIn = document.querySelector('#pano-zoom-in');
    const panoZoomOut = document.querySelector('#pano-zoom-out');
    const panoEnquireBtn = document.querySelector('#pano-enquire-btn');
    const hbDrawer = document.querySelector('#hb-drawer');
    const hbTierSelect = document.querySelector('#hb-tier');

    const room360Catalog = {
      normal: {
        key: 'normal',
        selectValue: 'Normal Room',
        title: '01 · Normal Room',
        eyebrow: 'Demo 360° Room View · Essential Comfort',
        image: 'images/room-360-normal.jpg',
        fallbackImage: 'images/rooms.jpg',
        notes: 'Drag to look 360° around this cozy, restful room · Pure vegetarian & alcohol-free sanctuary.',
      },
      class: {
        key: 'class',
        selectValue: 'Class Room',
        title: '02 · Class Room',
        eyebrow: 'Demo 360° Room View · Refined Everyday Stay',
        image: 'images/rooms.jpg',
        fallbackImage: 'images/rooms.jpg',
        notes: 'Drag to look 360° around this warm teakwood & ivory room · Calm family comfort.',
      },
      'upper-class': {
        key: 'upper-class',
        selectValue: 'Upper Class Room',
        title: '03 · Upper Class Room',
        eyebrow: 'Demo 360° Room View · Spacious Family Living',
        image: 'images/room-360-upper-class.jpg',
        fallbackImage: 'images/hotel.jpg',
        notes: 'Drag to look 360° around this spacious family room · Ideal for multi-day Nagpur stays.',
      },
      executive: {
        key: 'executive',
        selectValue: 'Executive Room',
        title: '04 · Executive Room',
        eyebrow: 'Demo 360° Room View · Premier Sanctuary',
        image: 'images/room-360-executive.jpg',
        fallbackImage: 'images/room-360-executive.jpg',
        notes: 'Drag to look 360° around this Executive Room with lounge seating, study desk & green views.',
      },
    };

    const mapTierValueToKey = (val) => {
      const lower = (val || '').toLowerCase();
      if (lower.includes('executive')) return 'executive';
      if (lower.includes('upper')) return 'upper-class';
      if (lower.includes('class')) return 'class';
      return 'normal';
    };

    let currentTierKey = 'normal';
    let currentBookingContext = '';
    let panX = 0;
    let zoomScale = 1;
    let tileWidth = 1600;
    let isDragging = false;
    let dragStartX = 0;
    let dragStartPanX = 0;
    let doorTimerId = null;

    const layoutTiles = () => {
      tileWidth = Math.max(window.innerWidth * 1.35, window.innerHeight * 2.15);
      panoTiles.forEach((tile) => {
        tile.style.width = `${tileWidth}px`;
      });
      if (panoTrack) {
        panoTrack.style.width = `${tileWidth * 4}px`;
      }
    };

    const applyPanoramaTransform = () => {
      if (!panoTrack) return;
      const loopSpan = tileWidth * 2;
      const wrapped = ((panX % loopSpan) + loopSpan) % loopSpan;
      panoTrack.style.transform = `translate3d(${-wrapped}px, 0, 0)`;

      if (panoCompass) {
        const deg = Math.round((wrapped / loopSpan) * 360) % 360;
        panoCompass.textContent = `360° View · ${deg}°`;
      }
    };

    const loadRoomTier = (tierKey) => {
      const room = room360Catalog[tierKey] || room360Catalog.normal;
      currentTierKey = room.key;

      if (panoStage) panoStage.setAttribute('data-tier', room.key);
      if (panoEyebrow) panoEyebrow.textContent = room.eyebrow;
      if (panoRoomTitle) panoRoomTitle.textContent = room.title;
      if (panoRoomMeta) {
        panoRoomMeta.textContent = currentBookingContext
          ? `${currentBookingContext} · ${room.notes}`
          : room.notes;
      }

      panoTierBtns.forEach((btn) => {
        btn.classList.toggle('is-active', btn.getAttribute('data-pano-tier') === room.key);
      });

      // Load image safely with fallback so local preview never shows a broken tile
      const tester = new Image();
      tester.onload = () => {
        panoTiles.forEach((tile) => {
          tile.style.backgroundImage = `url("${room.image}")`;
        });
      };
      tester.onerror = () => {
        panoTiles.forEach((tile) => {
          tile.style.backgroundImage = `url("${room.fallbackImage}")`;
        });
      };
      tester.src = room.image;

      panX = tileWidth * 0.25;
      zoomScale = 1;
      if (panoViewport) panoViewport.style.transform = 'scale(1)';
      applyPanoramaTransform();
    };

    const closeDoorTour = () => {
      if (doorTimerId) window.clearTimeout(doorTimerId);
      doorTourOverlay.classList.remove('is-doors-open');
      doorTourOverlay.classList.remove('is-active');
      doorTourOverlay.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    };

    window.openLoharkarDoorTour = (selectedTierVal, bookingDetailsText) => {
      const tierKey = mapTierValueToKey(selectedTierVal);
      const room = room360Catalog[tierKey];
      currentBookingContext = bookingDetailsText || '';

      layoutTiles();
      loadRoomTier(tierKey);

      if (doorCrestTitle) {
        doorCrestTitle.textContent = `Opening ${room.title}…`;
      }

      // Step 1: Close curtains over the screen first, then part smoothly from the middle into 360 room
      doorTourOverlay.classList.remove('is-doors-open');
      doorTourOverlay.classList.add('is-active');
      doorTourOverlay.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';

      if (doorTimerId) window.clearTimeout(doorTimerId);
      doorTimerId = window.setTimeout(() => {
        doorTourOverlay.classList.add('is-doors-open');
      }, prefersReducedMotion ? 50 : 650);
    };

    panoTierBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.getAttribute('data-pano-tier');
        loadRoomTier(key);
      });
    });

    if (panoLeftBtn) {
      panoLeftBtn.addEventListener('click', () => {
        panX -= 160;
        applyPanoramaTransform();
      });
    }

    if (panoRightBtn) {
      panoRightBtn.addEventListener('click', () => {
        panX += 160;
        applyPanoramaTransform();
      });
    }

    if (panoZoomIn && panoViewport) {
      panoZoomIn.addEventListener('click', () => {
        zoomScale = Math.min(1.42, Number((zoomScale + 0.14).toFixed(2)));
        panoViewport.style.transform = `scale(${zoomScale})`;
      });
    }

    if (panoZoomOut && panoViewport) {
      panoZoomOut.addEventListener('click', () => {
        zoomScale = Math.max(1, Number((zoomScale - 0.14).toFixed(2)));
        panoViewport.style.transform = `scale(${zoomScale})`;
      });
    }

    if (panoStage) {
      panoStage.addEventListener('pointerdown', (event) => {
        isDragging = true;
        dragStartX = event.clientX;
        dragStartPanX = panX;
        panoStage.setPointerCapture(event.pointerId);
      });

      panoStage.addEventListener('pointermove', (event) => {
        if (!isDragging) return;
        const dx = event.clientX - dragStartX;
        panX = dragStartPanX - dx * 1.15;
        applyPanoramaTransform();
      });

      const stopDrag = () => {
        isDragging = false;
      };
      panoStage.addEventListener('pointerup', stopDrag);
      panoStage.addEventListener('pointercancel', stopDrag);
    }

    if (panoEnquireBtn) {
      panoEnquireBtn.addEventListener('click', () => {
        const activeRoom = room360Catalog[currentTierKey];
        if (hbTierSelect && activeRoom) {
          hbTierSelect.value = activeRoom.selectValue;
        }
        const hiddenTier = document.querySelector('#hb-hidden-tier');
        if (hiddenTier && activeRoom) {
          hiddenTier.value = activeRoom.selectValue;
        }
        closeDoorTour();
        if (hbDrawer) {
          hbDrawer.classList.add('is-open');
          const quickFeedback = hbDrawer.querySelector('.form-feedback');
          if (quickFeedback) quickFeedback.classList.remove('is-visible');
          hbDrawer.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
      });
    }

    if (panoCloseBtn) {
      panoCloseBtn.addEventListener('click', closeDoorTour);
    }

    window.addEventListener('resize', () => {
      if (doorTourOverlay.classList.contains('is-active')) {
        layoutTiles();
        applyPanoramaTransform();
      }
    });

    window.addEventListener('keydown', (event) => {
      if (!doorTourOverlay.classList.contains('is-active')) return;
      if (event.key === 'Escape') {
        closeDoorTour();
      } else if (event.key === 'ArrowLeft') {
        panX -= 120;
        applyPanoramaTransform();
      } else if (event.key === 'ArrowRight') {
        panX += 120;
        applyPanoramaTransform();
      }
    });
  }

  /* Prefill Contact Stay Form when arriving from Hero Booking Bar */
  const contactParams = new URLSearchParams(window.location.search);
  if (contactParams.has('checkin') || contactParams.has('tier')) {
    const bkCheckin = document.querySelector('#bk-checkin');
    const bkCheckout = document.querySelector('#bk-checkout');
    const bkGuests = document.querySelector('#bk-guests');
    const bkRooms = document.querySelector('#bk-rooms');
    const bkMsg = document.querySelector('#bk-message');

    if (bkCheckin && contactParams.get('checkin')) bkCheckin.value = contactParams.get('checkin');
    if (bkCheckout && contactParams.get('checkout')) bkCheckout.value = contactParams.get('checkout');
    if (bkGuests && contactParams.get('guests')) bkGuests.value = contactParams.get('guests');
    if (bkRooms && contactParams.get('tier')) {
      const targetTier = contactParams.get('tier');
      Array.from(bkRooms.options).forEach((opt) => {
        if (opt.value === targetTier) bkRooms.value = targetTier;
      });
    }
    if (bkMsg && contactParams.get('note')) bkMsg.value = contactParams.get('note');
  }

  /* ------------------------------------------------------------------------
     1. STICKY NAVBAR SCROLL STATE & ACTIVE LINK HIGHLIGHTING
     ------------------------------------------------------------------------ */
  const header = document.querySelector('.site-header');
  const SCROLL_THRESHOLD = 48;

  const updateHeaderOnScroll = () => {
    if (!header) return;
    if (window.scrollY > SCROLL_THRESHOLD) {
      header.classList.add('is-scrolled');
    } else {
      header.classList.remove('is-scrolled');
    }
  };

  updateHeaderOnScroll();
  window.addEventListener('scroll', updateHeaderOnScroll, { passive: true });

  /* ------------------------------------------------------------------------
     2. MOBILE NAVIGATION DRAWER
     ------------------------------------------------------------------------ */
  const menuToggle = document.querySelector('.nav-toggle');
  const mobileDrawer = document.querySelector('#mobile-drawer');
  const drawerClose = document.querySelector('.mobile-drawer__close');
  const drawerLinks = document.querySelectorAll('.mobile-drawer a');

  const openDrawer = () => {
    if (!mobileDrawer) return;
    mobileDrawer.classList.add('is-open');
    mobileDrawer.setAttribute('aria-hidden', 'false');
    if (menuToggle) menuToggle.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
    if (drawerClose) drawerClose.focus();
  };

  const closeDrawer = () => {
    if (!mobileDrawer) return;
    mobileDrawer.classList.remove('is-open');
    mobileDrawer.setAttribute('aria-hidden', 'true');
    if (menuToggle) menuToggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  };

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener('click', () => {
      const isOpen = mobileDrawer.classList.contains('is-open');
      if (isOpen) {
        closeDrawer();
      } else {
        openDrawer();
      }
    });
  }

  if (drawerClose) {
    drawerClose.addEventListener('click', () => {
      closeDrawer();
      if (menuToggle) menuToggle.focus();
    });
  }

  drawerLinks.forEach((link) => {
    link.addEventListener('click', closeDrawer);
  });

  window.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && mobileDrawer && mobileDrawer.classList.contains('is-open')) {
      closeDrawer();
      if (menuToggle) menuToggle.focus();
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth >= 1120 && mobileDrawer && mobileDrawer.classList.contains('is-open')) {
      closeDrawer();
    }
  });

  /* ------------------------------------------------------------------------
     3. SMOOTH SCROLLING FOR SAME-PAGE ANCHOR LINKS
     ------------------------------------------------------------------------ */
  const anchorLinks = document.querySelectorAll('a[href^="#"]');
  anchorLinks.forEach((anchor) => {
    anchor.addEventListener('click', (event) => {
      const targetId = anchor.getAttribute('href');
      if (!targetId || targetId === '#') return;
      const targetEl = document.querySelector(targetId);
      if (!targetEl) return;

      event.preventDefault();
      const headerOffset = header ? header.offsetHeight : 0;
      const targetTop = targetEl.getBoundingClientRect().top + window.scrollY - headerOffset;

      window.scrollTo({
        top: Math.max(targetTop, 0),
        behavior: 'smooth',
      });
    });
  });

  /* ------------------------------------------------------------------------
     4. SUBTLE SECTION REVEAL ANIMATIONS (IntersectionObserver)
     ------------------------------------------------------------------------ */
  const revealElements = document.querySelectorAll('.reveal');

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealElements.forEach((el) => el.classList.add('is-visible'));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -36px 0px',
      }
    );

    revealElements.forEach((el) => revealObserver.observe(el));
  }

  /* ------------------------------------------------------------------------
     5. INTERACTIVE TABS (Dining Menu & Contact Enquiries)
     ------------------------------------------------------------------------ */
  const tabContainers = document.querySelectorAll('[data-tabs]');
  tabContainers.forEach((container) => {
    const buttons = container.querySelectorAll('[data-tab-target]');
    const panels = container.querySelectorAll('[data-tab-panel]');

    buttons.forEach((button) => {
      button.addEventListener('click', () => {
        const target = button.getAttribute('data-tab-target');

        buttons.forEach((btn) => {
          btn.classList.remove('is-active');
          btn.setAttribute('aria-selected', 'false');
        });
        panels.forEach((panel) => {
          const isMatch = panel.getAttribute('data-tab-panel') === target;
          panel.classList.toggle('is-active', isMatch);
          panel.hidden = !isMatch;
        });

        button.classList.add('is-active');
        button.setAttribute('aria-selected', 'true');
      });
    });
  });

  /* ------------------------------------------------------------------------
     6. EXPLORE NAGPUR CATEGORY FILTERING
     ------------------------------------------------------------------------ */
  const filterButtons = document.querySelectorAll('[data-filter-category]');
  const destinationCards = document.querySelectorAll('[data-destination-category]');
  const filterCountEl = document.querySelector('#destination-count');

  if (filterButtons.length && destinationCards.length) {
    filterButtons.forEach((button) => {
      button.addEventListener('click', () => {
        const selected = button.getAttribute('data-filter-category');

        filterButtons.forEach((btn) => btn.classList.remove('is-active'));
        button.classList.add('is-active');

        let visibleCount = 0;
        destinationCards.forEach((card) => {
          const cardCat = card.getAttribute('data-destination-category');
          const matches = selected === 'all' || cardCat === selected;
          card.classList.toggle('is-hidden', !matches);
          if (matches) visibleCount += 1;
        });

        if (filterCountEl) {
          filterCountEl.textContent = `Showing ${visibleCount} ${visibleCount === 1 ? 'destination' : 'destinations'}`;
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     7. GALLERY LIGHTBOX MODAL
     ------------------------------------------------------------------------ */
  const galleryTiles = document.querySelectorAll('[data-lightbox-src]');
  const lightbox = document.querySelector('#image-lightbox');

  if (galleryTiles.length && lightbox) {
    const lightboxImg = lightbox.querySelector('.lightbox__img');
    const lightboxCaption = lightbox.querySelector('.lightbox__caption');
    const lightboxClose = lightbox.querySelector('.lightbox__close');
    let lastTrigger = null;

    const closeLightbox = () => {
      lightbox.classList.remove('is-open');
      lightbox.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      if (lastTrigger) lastTrigger.focus();
    };

    galleryTiles.forEach((tile) => {
      tile.addEventListener('click', () => {
        const src = tile.getAttribute('data-lightbox-src');
        const alt = tile.getAttribute('data-lightbox-alt') || '';
        const caption = tile.getAttribute('data-lightbox-caption') || alt;

        if (lightboxImg) {
          lightboxImg.src = src;
          lightboxImg.alt = alt;
        }
        if (lightboxCaption) {
          lightboxCaption.textContent = caption;
        }

        lastTrigger = tile;
        lightbox.classList.add('is-open');
        lightbox.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
        if (lightboxClose) lightboxClose.focus();
      });
    });

    if (lightboxClose) {
      lightboxClose.addEventListener('click', closeLightbox);
    }

    lightbox.addEventListener('click', (event) => {
      if (event.target === lightbox) {
        closeLightbox();
      }
    });

    window.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && lightbox.classList.contains('is-open')) {
        closeLightbox();
      }
    });
  }

  /* ------------------------------------------------------------------------
     8. FRONTEND ENQUIRY FORMS (STAY BOOKING, BANQUET, GENERAL CONTACT)
     Note: No backend database yet — validates input and provides clear
     non-binding enquiry confirmation feedback without claiming a booking is
     confirmed.
     ------------------------------------------------------------------------ */
  const enquiryForms = document.querySelectorAll('form[data-enquiry-form]');

  const setMinBookingDates = () => {
    const today = new Date().toISOString().split('T')[0];
    document.querySelectorAll('input[name="checkin"], input[name="checkout"], input[name="eventDate"]').forEach((input) => {
      if (!input.getAttribute('min')) {
        input.setAttribute('min', today);
      }
    });
  };
  setMinBookingDates();

  const showFieldError = (field, message) => {
    field.classList.add('is-invalid');
    const wrapper = field.closest('.form-field');
    const errorEl = wrapper ? wrapper.querySelector('.form-error') : null;
    if (errorEl) errorEl.textContent = message;
  };

  const clearFieldError = (field) => {
    field.classList.remove('is-invalid');
    const wrapper = field.closest('.form-field');
    const errorEl = wrapper ? wrapper.querySelector('.form-error') : null;
    if (errorEl) errorEl.textContent = '';
  };

  enquiryForms.forEach((form) => {
    const feedbackBox = form.querySelector('.form-feedback');

    // Clear error state as the user types or changes fields
    form.querySelectorAll('input, select, textarea').forEach((input) => {
      input.addEventListener('input', () => clearFieldError(input));
      input.addEventListener('change', () => clearFieldError(input));
    });

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      let isValid = true;

      const fields = form.querySelectorAll('input, select, textarea');
      fields.forEach((field) => clearFieldError(field));

      // Required checks
      fields.forEach((field) => {
        if (field.hasAttribute('required') && !field.value.trim()) {
          showFieldError(field, 'This field is required.');
          isValid = false;
        }
      });

      // Email validation
      const emailField = form.querySelector('input[type="email"]');
      if (emailField && emailField.value.trim()) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(emailField.value.trim())) {
          showFieldError(emailField, 'Please enter a valid email address.');
          isValid = false;
        }
      }

      // Phone validation (digits, spaces, +, -, parentheses; at least 7 digits)
      const phoneField = form.querySelector('input[type="tel"]');
      if (phoneField && phoneField.value.trim()) {
        const digitsOnly = phoneField.value.replace(/\D/g, '');
        if (digitsOnly.length < 7 || digitsOnly.length > 15) {
          showFieldError(phoneField, 'Please enter a valid phone number (7–15 digits).');
          isValid = false;
        }
      }

      // Check-in / Check-out date ordering for stay booking forms
      const checkinField = form.querySelector('input[name="checkin"]');
      const checkoutField = form.querySelector('input[name="checkout"]');
      if (checkinField && checkoutField && checkinField.value && checkoutField.value) {
        if (checkoutField.value <= checkinField.value) {
          showFieldError(checkoutField, 'Check-out date must be after the check-in date.');
          isValid = false;
        }
      }

      // Guest count check
      const guestsField = form.querySelector('input[name="guests"]');
      if (guestsField && guestsField.value.trim()) {
        const guestNum = Number(guestsField.value);
        if (Number.isNaN(guestNum) || guestNum < 1) {
          showFieldError(guestsField, 'Please enter at least 1 guest.');
          isValid = false;
        }
      }

      if (!isValid) {
        if (feedbackBox) {
          feedbackBox.classList.add('is-visible', 'form-feedback--error');
          feedbackBox.innerHTML =
            '<h4 class="form-feedback__title">Please Review Highlighted Fields</h4>' +
            '<p>One or more required details need attention before your enquiry can be prepared.</p>';
        }
        return;
      }

      // Prepare human-readable non-binding enquiry confirmation
      const formType = form.getAttribute('data-enquiry-form');
      const guestName = (form.querySelector('input[name="name"]')?.value || 'Guest').trim();
      const refCode = `LFH-${Math.floor(100000 + Math.random() * 900000)}`;

      let summaryText = '';
      if (formType === 'booking') {
        summaryText =
          `Thank you, ${guestName}. Your stay enquiry (Reference: ${refCode}) has been recorded locally in this preview. ` +
          `Please note: this is an enquiry request only and does not represent a confirmed room reservation. ` +
          `Our front desk team will confirm availability, tariffs, and exact check-in details once online reservations are active.`;
      } else if (formType === 'banquet') {
        summaryText =
          `Thank you, ${guestName}. Your banquet and celebration enquiry (Reference: ${refCode}) has been prepared. ` +
          `All banquet catering at Loharkar's Family Hotel is strictly 100% pure vegetarian and alcohol-free. ` +
          `Please note: date availability and hall capacity are confirmed only after direct consultation with our events desk.`;
      } else {
        summaryText =
          `Thank you, ${guestName}. Your message (Reference: ${refCode}) has been captured in this browser preview. ` +
          `Because no backend mail server is connected yet, please also reach out via our telephone or email desk once published.`;
      }

      if (feedbackBox) {
        feedbackBox.classList.remove('form-feedback--error');
        feedbackBox.classList.add('is-visible');
        feedbackBox.innerHTML = `
          <h4 class="form-feedback__title">Enquiry Prepared — Not Yet a Confirmed Booking</h4>
          <p>${summaryText}</p>
        `;
        feedbackBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }

      form.reset();
      setMinBookingDates();
    });
  });

  /* ------------------------------------------------------------------------
     9. AUTOMATIC EDITORIAL SHOWCASE SLIDERS (About, Rooms & Banquet Pages)
     ------------------------------------------------------------------------ */
  const sliders = document.querySelectorAll('[data-showcase-slider]');
  sliders.forEach((slider) => {
    const slides = slider.querySelectorAll('[data-slide]');
    const dots = slider.querySelectorAll('[data-slide-to]');
    const counterEl = slider.querySelector('[data-slide-counter]');
    const progressFill = slider.querySelector('[data-slide-progress]');

    if (!slides.length) return;

    let currentIndex = 0;
    let autoTimer = null;
    let touchStartX = 0;

    const total = slides.length;
    const formatNum = (n) => String(n + 1).padStart(2, '0');

    const goToSlide = (index) => {
      const nextIndex = (index + total) % total;
      currentIndex = nextIndex;

      slides.forEach((slide, idx) => {
        const active = idx === nextIndex;
        slide.classList.toggle('is-active', active);
        slide.setAttribute('aria-hidden', active ? 'false' : 'true');
      });

      dots.forEach((dot, idx) => {
        const active = idx === nextIndex;
        dot.classList.toggle('is-active', active);
        dot.setAttribute('aria-selected', active ? 'true' : 'false');
      });

      if (counterEl) {
        counterEl.textContent = `${formatNum(nextIndex)} / ${formatNum(total - 1)}`;
      }
      if (progressFill) {
        progressFill.style.width = `${((nextIndex + 1) / total) * 100}%`;
      }
    };

    const startAutoSlide = () => {
      if (prefersReducedMotion) return;
      if (autoTimer) window.clearInterval(autoTimer);
      autoTimer = window.setInterval(() => {
        goToSlide(currentIndex + 1);
      }, 4500);
    };

    dots.forEach((dot) => {
      dot.addEventListener('click', () => {
        const idx = Number(dot.getAttribute('data-slide-to'));
        goToSlide(idx);
        startAutoSlide();
      });
    });

    slider.addEventListener('touchstart', (event) => {
      touchStartX = event.changedTouches[0].clientX;
    }, { passive: true });

    slider.addEventListener('touchend', (event) => {
      const deltaX = event.changedTouches[0].clientX - touchStartX;
      if (Math.abs(deltaX) > 45) {
        goToSlide(deltaX < 0 ? currentIndex + 1 : currentIndex - 1);
        startAutoSlide();
      }
    }, { passive: true });

    goToSlide(0);
    startAutoSlide();
  });

  /* ------------------------------------------------------------------------
     10. INTERACTIVE NAGPUR GOOGLE MAPS & PLACE PHOTO SPOTLIGHT
     ------------------------------------------------------------------------ */
  const mapExplorer = document.querySelector('#nagpur-map-explorer');
  if (mapExplorer) {
    const mapIframe = document.querySelector('#nagpur-map-iframe');
    const placeItems = mapExplorer.querySelectorAll('[data-map-place]');
    const placeImg = document.querySelector('#map-place-img');
    const placeTag = document.querySelector('#map-place-tag');
    const placeTitle = document.querySelector('#map-place-title');
    const placeDesc = document.querySelector('#map-place-desc');
    const placeNote = document.querySelector('#map-place-note');
    const openMapsBtn = document.querySelector('#map-open-external');
    const directionsBtn = document.querySelector('#map-directions-external');

    const selectMapPlace = (button) => {
      if (!button) return;

      const query = button.getAttribute('data-map-query') || 'Nagpur, Maharashtra, India';
      const zoom = button.getAttribute('data-map-zoom') || '14';
      const title = button.getAttribute('data-map-title') || '';
      const tag = button.getAttribute('data-map-tag') || '';
      const desc = button.getAttribute('data-map-desc') || '';
      const note = button.getAttribute('data-map-note') || 'Distance & travel time from hotel: [Pending Confirmed Hotel Address]';
      const photo = button.getAttribute('data-map-photo') || 'images/tourism.jpg';
      const fallback = button.getAttribute('data-map-fallback') || 'images/tourism.jpg';

      placeItems.forEach((item) => {
        const isCurrent = item === button;
        item.classList.toggle('is-active', isCurrent);
        item.setAttribute('aria-pressed', isCurrent ? 'true' : 'false');
      });

      const encodedQuery = encodeURIComponent(query);
      if (mapIframe) {
        mapIframe.src = `https://www.google.com/maps?q=${encodedQuery}&z=${zoom}&output=embed`;
        mapIframe.title = `Google Map showing ${title}`;
      }

      if (placeImg) {
        placeImg.onerror = () => {
          if (placeImg.getAttribute('src') !== fallback) {
            placeImg.src = fallback;
          }
        };
        placeImg.src = photo;
        placeImg.alt = `${title} — Nagpur landmark photograph`;
      }

      if (placeTag) placeTag.textContent = tag;
      if (placeTitle) placeTitle.textContent = title;
      if (placeDesc) placeDesc.textContent = desc;
      if (placeNote) placeNote.textContent = note;

      if (openMapsBtn) {
        openMapsBtn.href = `https://www.google.com/maps/search/?api=1&query=${encodedQuery}`;
      }
      if (directionsBtn) {
        directionsBtn.href = `https://www.google.com/maps/dir/?api=1&destination=${encodedQuery}`;
      }
    };

    placeItems.forEach((btn) => {
      btn.addEventListener('click', () => selectMapPlace(btn));
    });

    // Initialize with first place selected
    const initialPlace = mapExplorer.querySelector('[data-map-place].is-active') || placeItems[0];
    if (initialPlace) {
      selectMapPlace(initialPlace);
    }
  }

  /* ------------------------------------------------------------------------
     11. DYNAMIC FOOTER YEAR
     ------------------------------------------------------------------------ */
  const yearSpan = document.querySelector('#current-year');
  if (yearSpan) {
    yearSpan.textContent = String(new Date().getFullYear());
  }
});
