(function () {
      // ================= DATA =================
      const PROJECTS = [
        {
          id: 'trxia-safety',
          title: 'TRXIA',
          role: 'My Startup · Deep-Tech Safety Ecosystem',
          category: 'startup-ai',
          year: '2026',
          location: 'Agartala, India',
          featured: true,
          isStartup: true,
          isPortraitVideo: true,
          bg: '#131830',
          image: './assets/trxia_logo.png',
          video: './assets/trxia_intro.mp4',
          tagline: 'TRXIA is an emerging deep-tech venture driven by the vision of transforming human connectivity, personal safety, and situational awareness. It aims to create an intelligent, privacy-first ecosystem that bridges the gap between people, devices, and their surroundings. By reimagining how individuals stay connected and access critical information, TRXIA envisions a future where technology makes everyday life more secure, seamless, and interconnected.',
          stack: ['Offline BLE Relay', 'ESP32 / Embedded', 'Health Context Layer', 'Privacy-First Ecosystem'],
          highlights: [
            'Offline-first emergency location relay over Bluetooth—staying connected even at 1% battery and zero cellular signal.',
            'Three-layer architecture uniting location intelligence, wearable health context, and dedicated next-gen safety hardware.',
            'Privacy-first ecosystem bridging people, devices, and their surroundings for instant situational awareness.'
          ],
          liveLabel: 'Flagship Startup · Founder'
        },
        {
          id: 'econova',
          title: 'Econova',
          role: '3D Solar EPC & WebGL',
          category: 'web',
          year: '2026',
          location: 'Maharashtra, India',
          featured: true,
          isStartup: false,
          isPortraitVideo: false,
          bg: '#15181C',
          image: './assets/econova_poster.jpg',
          video: './assets/econova.mp4',
          tagline: 'Powering Progress. Sustainably. — A 3D-animated solar EPC web experience engineered for industrial and commercial clean energy, featuring an interactive scroll-driven 3D solar panel architecture and ROI estimator.',
          stack: ['Three.js / WebGL', 'GSAP ScrollTrigger', 'Lenis', 'Interactive 3D Architecture'],
          highlights: [
            'Scroll-choreographed 3D solar array inspection highlighting structural engineering in real time.',
            'High-contrast industrial editorial UI tailored for enterprise solar EPC assessment leads.',
            'Smooth 60fps WebGL rendering paired with interactive solar plant and ROI estimation.'
          ],
          liveLabel: 'RAJ BUILDS · Client Build'
        },
        {
          id: 'moksha-x',
          title: 'Moksha X',
          role: '3D WebGL & Development',
          category: 'web',
          year: '2026',
          location: 'NIT Agartala, India',
          featured: true,
          isStartup: false,
          isPortraitVideo: false,
          bg: '#0B0907',
          image: './assets/moksha_poster.jpg',
          video: './assets/moksha.mp4',
          tagline: 'The 10th edition cultural fest experience for NIT Agartala—featuring an obsidian-and-gold 3D Phoenix hero, scroll-driven fiery tunnel sequence, and luxury editorial typography.',
          stack: ['React 19', 'TypeScript', 'Three.js (GLTF + Draco)', 'Custom Shaders'],
          highlights: [
            'Custom 3D obsidian Phoenix centerpiece framed by volumetric golden fire.',
            'Interactive "Rises From The Ashes" intro sequence and fluid scroll choreography.',
            'Crafted with minimal borderless HUD, liquid-glass sound controls, and responsive pass CTA.'
          ],
          liveLabel: 'GitHub · cryptic-code-house'
        },
        {
          id: 'digital-solutions',
          title: 'Digital Solutions',
          role: 'AI Agency & 3D Web',
          category: 'startup-ai',
          year: '2026',
          location: 'India',
          featured: true,
          isStartup: false,
          isPortraitVideo: false,
          bg: '#000000',
          image: './assets/digital_poster.jpg',
          video: './assets/digital_product.mp4',
          tagline: 'Building Digital Solutions That Matter — An AI-first digital agency experience powered by an interactive 3D particle sphere on a pure black canvas, crafted for AI automation, native apps, and 3D web experiences.',
          stack: ['Three.js Particles', 'WebGL', 'Lenis + GSAP', 'AI Automation'],
          highlights: [
            'Real-time reactive 3D particle sphere centerpiece on matte obsidian black.',
            'Bold editorial typography paired with conversion-focused metrics and service showcases.',
            'Built as the flagship digital experience for RAJ BUILDS.'
          ],
          liveLabel: 'RAJ BUILDS · Flagship'
        }
      ];

      const FEATURED = PROJECTS.filter(p => p.featured);
      let currentRoute = 'home';
      let currentFilter = 'all';
      let currentLayout = 'list';
      let currentCaseId = PROJECTS[0].id;
      let drawerOpen = false;

      // ================= ELEMENTS =================
      const preloader = document.getElementById('preloader');
      const preloaderWord = document.getElementById('preloader-word');
      const pageCurtain = document.getElementById('page-curtain');
      const curtainText = document.getElementById('curtain-text');
      const topNav = document.getElementById('top-nav');
      const menuFab = document.getElementById('menu-fab');
      const navDrawer = document.getElementById('nav-drawer');
      const drawerBackdrop = document.getElementById('drawer-backdrop');
      const hoverModal = document.getElementById('hover-modal');
      const hoverModalSlider = document.getElementById('hover-modal-slider');
      const hoverCursorBadge = document.getElementById('hover-cursor-badge');
      const toastEl = document.getElementById('toast');

      // ================= PRELOADER =================
      const greetings = ['Hello', 'নমস্কার', 'नमस्कार', 'Bonjour', 'Ciao', 'Olá', 'おい', 'Hallå', 'Guten tag', 'Hallo'];
      let gIdx = 0;
      let preloaderDone = false;

      function finishPreloader() {
        if (preloaderDone) return;
        preloaderDone = true;
        preloader.classList.add('exit');
      }

      const preloaderTimer = setInterval(() => {
        gIdx++;
        if (gIdx >= greetings.length) {
          clearInterval(preloaderTimer);
          setTimeout(finishPreloader, 180);
        } else {
          preloaderWord.textContent = greetings[gIdx];
        }
      }, 155);

      preloader.addEventListener('click', () => {
        clearInterval(preloaderTimer);
        finishPreloader();
      });

      // ================= TOAST & COPY =================
      let toastTimer = null;
      function showToast(msg) {
        toastEl.textContent = msg;
        toastEl.classList.add('show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2400);
      }

      function copyText(text, label) {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(() => showToast(label + ' copied')).catch(() => fallbackCopy(text, label));
        } else {
          fallbackCopy(text, label);
        }
      }
      function fallbackCopy(text, label) {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand('copy'); } catch (e) {}
        document.body.removeChild(ta);
        showToast(label + ' copied');
      }

      document.querySelectorAll('.copy-email-btn').forEach(btn => {
        btn.addEventListener('click', () => copyText('crypticsrj999@gmail.com', 'Email'));
      });
      document.querySelectorAll('.copy-phone-btn').forEach(btn => {
        btn.addEventListener('click', () => copyText('+91 6009966501', 'Phone & WhatsApp'));
      });
      const drawerEmailBtn = document.getElementById('drawer-copy-email');
      if (drawerEmailBtn) {
        drawerEmailBtn.addEventListener('click', () => {
          copyText('crypticsrj999@gmail.com', 'Email');
          closeDrawer();
        });
      }
      const mobileMenuBtn = document.getElementById('mobile-menu-btn');
      if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', openDrawer);
      }

      // ================= LIVE IST CLOCK =================
      function updateClock() {
        try {
          const now = new Date();
          const formatted = new Intl.DateTimeFormat('en-IN', {
            timeZone: 'Asia/Kolkata',
            hour: '2-digit',
            minute: '2-digit',
            hour12: true
          }).format(now).toUpperCase();
          document.getElementById('live-ist-clock').textContent = formatted + ' IST';
        } catch (e) {
          document.getElementById('live-ist-clock').textContent = 'GMT+5:30 IST';
        }
      }
      updateClock();
      setInterval(updateClock, 15000);

      // ================= DRAWER =================
      function openDrawer() {
        drawerOpen = true;
        menuFab.classList.add('open');
        navDrawer.classList.add('open');
        drawerBackdrop.classList.add('open');
      }
      function closeDrawer() {
        drawerOpen = false;
        menuFab.classList.remove('open');
        navDrawer.classList.remove('open');
        drawerBackdrop.classList.remove('open');
      }
      menuFab.addEventListener('click', () => (drawerOpen ? closeDrawer() : openDrawer()));
      drawerBackdrop.addEventListener('click', closeDrawer);

      function playWithSound(videoEl) {
        if (!videoEl) return;
        videoEl.muted = false;
        videoEl.volume = 1;
        const p = videoEl.play();
        if (p && typeof p.catch === 'function') {
          p.catch(() => {
            // Fallback if browser hasn't received a user gesture yet
            videoEl.muted = true;
            videoEl.play().catch(() => {});
          });
        }
      }

      function silenceVideo(videoEl) {
        if (!videoEl) return;
        videoEl.muted = true;
      }

      function renderMediaTag(p, extraClass, withControls, dataAttr) {
        if (p.video) {
          const ctrl = withControls ? 'controls' : '';
          const attr = dataAttr || '';
          return `<video src="${p.video}" poster="${p.image}" autoplay loop muted playsinline preload="auto" ${ctrl} ${attr} class="${extraClass || ''}"></video>`;
        }
        return `<img src="${p.image}" alt="${p.title}" loading="lazy" class="${extraClass || ''}" />`;
      }

      function forceAutoplayVideos(root) {
        const scope = root || document;
        scope.querySelectorAll('video').forEach(v => {
          v.muted = true;
          v.defaultMuted = true;
          v.loop = true;
          v.playsInline = true;
          v.setAttribute('muted', '');
          v.setAttribute('playsinline', '');
          const tryPlay = () => {
            const p = v.play();
            if (p && typeof p.catch === 'function') p.catch(() => {});
          };
          if (v.readyState >= 2) {
            tryPlay();
          } else {
            v.addEventListener('loadeddata', tryPlay, { once: true });
            v.addEventListener('canplay', tryPlay, { once: true });
            tryPlay();
          }
        });
      }

      // ================= RENDER HOME RECENT WORK + HOVER MODAL =================
      function renderHomeWork() {
        const listEl = document.getElementById('home-work-list');
        listEl.innerHTML = '';
        hoverModalSlider.innerHTML = '';

        FEATURED.forEach((p, idx) => {
          const row = document.createElement('button');
          row.type = 'button';
          row.className = p.isStartup ? 'work-row is-startup' : 'work-row';
          const badgeHtml = p.isStartup
            ? `<span class="startup-badge"><span class="beacon-dot"></span>My Startup</span>`
            : '';
          row.innerHTML = `
            <div class="mobile-work-thumb ${p.isStartup ? 'trxia-glow-card' : ''}" style="background-color:${p.bg}">
              ${renderMediaTag(p, '', false)}
            </div>
            <span class="flex flex-wrap items-center">
              <span class="work-row-title">${p.title}</span>
              ${badgeHtml}
            </span>
            <span class="work-row-meta">${p.role}</span>
          `;
          row.addEventListener('mouseenter', () => showHoverModal(idx));
          row.addEventListener('click', () => openCaseStudy(p.id));
          listEl.appendChild(row);

          const slide = document.createElement('div');
          slide.className = p.isStartup ? 'hover-modal-slide trxia-glow-card' : 'hover-modal-slide';
          slide.style.backgroundColor = p.bg;
          slide.innerHTML = renderMediaTag(p, '', false, p.isStartup ? 'data-trxia-hover="true"' : '');
          hoverModalSlider.appendChild(slide);
        });

        listEl.addEventListener('mouseleave', hideHoverModal);
        document.getElementById('more-work-count').textContent = String(PROJECTS.length);
        forceAutoplayVideos(listEl);
        forceAutoplayVideos(hoverModalSlider);
      }

      let modalActive = false;
      let mouseX = window.innerWidth / 2;
      let mouseY = window.innerHeight / 2;
      let modalX = mouseX, modalY = mouseY;
      let badgeX = mouseX, badgeY = mouseY;

      function showHoverModal(index) {
        modalActive = true;
        hoverModalSlider.style.transform = `translateY(-${index * 310}px)`;
        hoverModal.classList.add('active');
        hoverCursorBadge.classList.add('active');
        forceAutoplayVideos(hoverModalSlider);

        const trxiaVid = hoverModalSlider.querySelector('video[data-trxia-hover="true"]');
        if (trxiaVid) {
          const hoveredProject = FEATURED[index];
          if (hoveredProject && hoveredProject.isStartup) {
            playWithSound(trxiaVid);
          } else {
            silenceVideo(trxiaVid);
          }
        }
      }
      function hideHoverModal() {
        modalActive = false;
        hoverModal.classList.remove('active');
        hoverCursorBadge.classList.remove('active');
        const trxiaVid = hoverModalSlider.querySelector('video[data-trxia-hover="true"]');
        if (trxiaVid) silenceVideo(trxiaVid);
      }

      window.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
      });



      // ================= RENDER WORK ARCHIVE =================
      function renderWorkArchive() {
        const container = document.getElementById('archive-work-container');
        const filtered = currentFilter === 'all' ? PROJECTS : PROJECTS.filter(p => p.category === currentFilter);

        if (currentLayout === 'list') {
          container.innerHTML = `
            <div class="grid grid-cols-12 text-[0.72rem] uppercase tracking-[0.14em] text-[#76787D] pb-4 px-2 border-b border-black/15">
              <div class="col-span-6 md:col-span-5">Project</div>
              <div class="hidden md:block md:col-span-3">Location</div>
              <div class="col-span-4 md:col-span-3">Services</div>
              <div class="col-span-2 md:col-span-1 text-right">Year</div>
            </div>
            <div>
              ${filtered.map(p => `
                <button type="button" class="archive-row w-full text-left grid grid-cols-12 items-center py-7 px-2 border-b border-black/15 hover:bg-black/[0.02] transition group" data-case-id="${p.id}">
                  <div class="col-span-6 md:col-span-5 text-xl md:text-3xl font-normal tracking-[-0.02em] text-[#1C1D20] group-hover:translate-x-2 transition-transform flex flex-wrap items-center">${p.title}${p.isStartup ? '<span class="startup-badge"><span class="beacon-dot"></span>My Startup</span>' : ''}</div>
                  <div class="hidden md:block md:col-span-3 text-sm text-[#55575C]">${p.location}</div>
                  <div class="col-span-4 md:col-span-3 text-sm text-[#55575C]">${p.role}</div>
                  <div class="col-span-2 md:col-span-1 text-right text-sm text-[#55575C]">${p.year}</div>
                </button>
              `).join('')}
            </div>
          `;
        } else {
          container.innerHTML = `
            <div class="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-14">
              ${filtered.map(p => `
                <button type="button" class="archive-row text-left group" data-case-id="${p.id}">
                  <div class="aspect-[16/11] rounded-sm overflow-hidden p-5 md:p-7 mb-5 transition-transform duration-500 group-hover:-translate-y-1 ${p.isStartup ? 'trxia-glow-card' : ''}" style="background-color:${p.bg}">
                    ${renderMediaTag(p, p.isPortraitVideo ? 'h-full w-auto mx-auto object-contain rounded-xl shadow-lg transition-transform duration-500 group-hover:scale-[1.03]' : 'w-full h-full object-cover rounded-[2px] shadow-lg transition-transform duration-500 group-hover:scale-[1.03]', false, p.isStartup ? 'data-trxia-grid="true"' : '')}
                  </div>
                  <h3 class="text-2xl md:text-3xl font-normal tracking-[-0.02em] text-[#1C1D20] pb-3 border-b border-black/15">${p.title}</h3>
                  <div class="flex items-center justify-between pt-3 text-sm text-[#55575C]">
                    <span>${p.role}</span>
                    <span>${p.year}</span>
                  </div>
                </button>
              `).join('')}
            </div>
          `;
        }

        container.querySelectorAll('.archive-row').forEach(el => {
          el.addEventListener('click', () => openCaseStudy(el.dataset.caseId));
          const trxiaGridVid = el.querySelector('video[data-trxia-grid="true"]');
          if (trxiaGridVid) {
            el.addEventListener('mouseenter', () => playWithSound(trxiaGridVid));
            el.addEventListener('mouseleave', () => silenceVideo(trxiaGridVid));
          }
        });
        forceAutoplayVideos(container);
      }

      document.querySelectorAll('#work-filters .filter-pill').forEach(btn => {
        btn.addEventListener('click', () => {
          currentFilter = btn.dataset.filter;
          document.querySelectorAll('#work-filters .filter-pill').forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          renderWorkArchive();
        });
      });

      const listBtn = document.getElementById('layout-list-btn');
      const gridBtn = document.getElementById('layout-grid-btn');
      listBtn.addEventListener('click', () => {
        currentLayout = 'list';
        listBtn.className = 'w-12 h-12 rounded-full border border-black/15 flex items-center justify-center bg-[#1C1D20] text-white transition';
        gridBtn.className = 'w-12 h-12 rounded-full border border-black/15 flex items-center justify-center bg-transparent text-[#1C1D20] transition';
        renderWorkArchive();
      });
      gridBtn.addEventListener('click', () => {
        currentLayout = 'grid';
        gridBtn.className = 'w-12 h-12 rounded-full border border-black/15 flex items-center justify-center bg-[#1C1D20] text-white transition';
        listBtn.className = 'w-12 h-12 rounded-full border border-black/15 flex items-center justify-center bg-transparent text-[#1C1D20] transition';
        renderWorkArchive();
      });

      // ================= RENDER CASE STUDY =================
      function openCaseStudy(id) {
        currentCaseId = id;
        const idx = PROJECTS.findIndex(p => p.id === id);
        const p = PROJECTS[idx] || PROJECTS[0];
        const nextP = PROJECTS[(idx + 1) % PROJECTS.length];

        const el = document.getElementById('case-study-content');
        el.innerHTML = `
          <div class="mb-12">
            <button type="button" id="case-back-btn" class="text-sm text-[#76787D] hover:text-[#1C1D20] mb-6 inline-flex items-center gap-2 transition">
              ← Back to all work
            </button>
            <h1 class="text-[clamp(2.6rem,7vw,5.6rem)] leading-[1.03] tracking-[-0.03em] font-normal text-[#1C1D20]">
              ${p.title}
            </h1>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-3 gap-8 pb-14">
            <div class="border-t border-black/15 pt-5">
              <div class="text-[0.7rem] uppercase tracking-[0.14em] text-[#76787D] mb-2">Role / Services</div>
              <div class="text-base text-[#1C1D20]">${p.role}</div>
            </div>
            <div class="border-t border-black/15 pt-5">
              <div class="text-[0.7rem] uppercase tracking-[0.14em] text-[#76787D] mb-2">Tech Stack</div>
              <div class="text-base text-[#1C1D20]">${p.stack.join(' · ')}</div>
            </div>
            <div class="border-t border-black/15 pt-5">
              <div class="text-[0.7rem] uppercase tracking-[0.14em] text-[#76787D] mb-2">Location &amp; Year</div>
              <div class="text-base text-[#1C1D20]">${p.location} © ${p.year}</div>
            </div>
          </div>

          <div class="rounded-sm overflow-hidden p-5 md:p-10 mb-16 shadow-sm ${p.isStartup ? 'trxia-glow-card flex flex-col items-center justify-center gap-6 py-10 md:py-14' : ''}" style="background-color:${p.bg}">
            ${p.isPortraitVideo && p.video
              ? `<div class="w-full max-w-[320px] rounded-[28px] overflow-hidden border border-white/20 bg-white shadow-[0_0_60px_rgba(99,102,241,0.55)]">
                   <video id="trxia-case-video" src="${p.video}" poster="${p.image}" autoplay loop muted playsinline preload="auto" controls class="w-full h-auto block"></video>
                 </div>
                 <div class="flex items-center gap-3 text-xs uppercase tracking-[0.14em] text-indigo-200/90">
                   <span class="beacon-dot"></span>
                   <span>Animated Product Film · Audio Enabled</span>
                 </div>`
              : renderMediaTag(p, 'w-full h-auto rounded-[2px] shadow-2xl block', Boolean(p.video))
            }
          </div>

          <div class="grid grid-cols-1 md:grid-cols-12 gap-10 pb-20 border-b border-black/15">
            <div class="md:col-span-5">
              <div class="text-[0.7rem] uppercase tracking-[0.14em] text-[#76787D] mb-3">Overview</div>
              <p class="text-xl leading-relaxed text-[#1C1D20]">${p.tagline}</p>
            </div>
            <div class="md:col-span-7 md:pl-8">
              <div class="text-[0.7rem] uppercase tracking-[0.14em] text-[#76787D] mb-3">Key Engineering &amp; Design Highlights</div>
              <ul class="space-y-4 text-[#4B4D52] text-[0.98rem] leading-relaxed">
                ${p.highlights.map(h => `<li class="flex items-start gap-3"><span class="w-1.5 h-1.5 rounded-full bg-[#455CE9] mt-2.5 shrink-0"></span><span>${h}</span></li>`).join('')}
              </ul>
              <div class="pt-8">
                <span class="inline-flex items-center gap-2 text-xs uppercase tracking-[0.12em] px-4 py-2 rounded-full border border-black/15 text-[#1C1D20]">${p.liveLabel}</span>
              </div>
            </div>
          </div>

          <div class="pt-16 text-center">
            <div class="text-xs uppercase tracking-[0.14em] text-[#76787D] mb-3">Next Case</div>
            <button type="button" id="next-case-btn" class="text-[clamp(2.2rem,5.5vw,4.5rem)] tracking-[-0.03em] font-normal text-[#1C1D20] hover:text-[#455CE9] transition">
              ${nextP.title} →
            </button>
          </div>
        `;

        document.getElementById('case-back-btn').addEventListener('click', () => navigate('work'));
        document.getElementById('next-case-btn').addEventListener('click', () => openCaseStudy(nextP.id));
        forceAutoplayVideos(el);

        navigate('case', p.title);
        if (p.isStartup) {
          setTimeout(() => {
            const caseVid = document.getElementById('trxia-case-video');
            if (caseVid) playWithSound(caseVid);
          }, 420);
        }
      }

      // ================= ROUTING WITH CURTAIN TRANSITION =================
      const routeLabels = {
        home: 'Home',
        work: 'Work',
        about: 'About',
        contact: 'Contact',
        case: 'Case Study'
      };

      function navigate(route, customLabel) {
        if (route === currentRoute && route !== 'case') {
          closeDrawer();
          window.scrollTo({ top: 0, behavior: 'smooth' });
          return;
        }
        closeDrawer();
        hideHoverModal();
        document.querySelectorAll('#case-study-content video').forEach(v => {
          v.pause();
          v.muted = true;
        });

        curtainText.textContent = customLabel || routeLabels[route] || 'Swaraj Gope';
        pageCurtain.classList.remove('leave');
        pageCurtain.classList.add('enter');

        setTimeout(() => {
          document.querySelectorAll('.app-view').forEach(v => v.classList.remove('active'));
          const target = document.getElementById('view-' + route);
          if (target) target.classList.add('active');
          currentRoute = route;

          // Update top nav theme
          if (route === 'home' || route === 'contact') {
            topNav.classList.remove('theme-dark');
            topNav.classList.add('theme-light');
          } else {
            topNav.classList.remove('theme-light');
            topNav.classList.add('theme-dark');
          }

          // Hide curved transition & CTA block on contact page (just like Dennis's site)
          const curveWrap = document.getElementById('footer-curve-wrap');
          const footerCta = document.getElementById('footer-cta-block');
          if (route === 'contact') {
            curveWrap.style.display = 'none';
            footerCta.style.display = 'none';
          } else {
            curveWrap.style.display = 'block';
            footerCta.style.display = 'block';
          }

          // Active link states
          document.querySelectorAll('[data-route]').forEach(el => {
            el.classList.toggle('active', el.dataset.route === route);
          });

          window.scrollTo({ top: 0, behavior: 'auto' });
          forceAutoplayVideos(target || document);

          setTimeout(() => {
            pageCurtain.classList.remove('enter');
            pageCurtain.classList.add('leave');
            setTimeout(() => pageCurtain.classList.remove('leave'), 550);
          }, 120);
        }, 380);
      }

      document.querySelectorAll('[data-route]').forEach(btn => {
        btn.addEventListener('click', () => navigate(btn.dataset.route));
      });

      // ================= CONTACT FORM (EMAIL + WHATSAPP) =================
      document.getElementById('contact-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        const form = e.target;
        const name = (document.getElementById('f-name').value || '').trim();
        const email = (document.getElementById('f-email').value || '').trim();
        const org = (document.getElementById('f-org').value || '').trim() || 'Not specified';
        const services = (document.getElementById('f-services').value || '').trim() || 'General Inquiry';
        const message = (document.getElementById('f-msg').value || '').trim();

        const submitBtn = document.getElementById('contact-submit-btn');
        const submitLabel = document.getElementById('contact-submit-label');
        const statusWrap = document.getElementById('contact-status');
        const statusText = document.getElementById('contact-status-text');
        const waLink = document.getElementById('wa-direct-link');
        const mailLink = document.getElementById('mail-direct-link');

        const waBody = [
          'Hi Swaraj! New inquiry from your portfolio:',
          'Name: ' + name,
          'Email: ' + email,
          'Organization: ' + org,
          'Services: ' + services,
          'Message: ' + message
        ].join('\n');

        const waUrl = 'https://wa.me/916009966501?text=' + encodeURIComponent(waBody);
        const mailSubject = 'Portfolio Inquiry from ' + name + ' (' + services + ')';
        const mailUrl = 'mailto:crypticsrj999@gmail.com?subject=' + encodeURIComponent(mailSubject) + '&body=' + encodeURIComponent(waBody);

        waLink.href = waUrl;
        mailLink.href = mailUrl;

        // Open pre-filled WhatsApp message immediately inside user click gesture
        window.open(waUrl, '_blank', 'noopener,noreferrer');

        submitBtn.disabled = true;
        submitLabel.textContent = 'Sending...';

        let emailDelivered = false;
        try {
          const res = await fetch('https://formsubmit.co/ajax/crypticsrj999@gmail.com', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Accept': 'application/json'
            },
            body: JSON.stringify({
              name: name,
              email: email,
              organization: org,
              services: services,
              message: message,
              _subject: mailSubject,
              _template: 'table'
            })
          });
          if (res.ok) emailDelivered = true;
        } catch (err) {
          emailDelivered = false;
        }

        statusWrap.classList.remove('hidden');
        if (emailDelivered) {
          statusText.textContent = 'Email sent to crypticsrj999@gmail.com and WhatsApp message opened for +91 6009966501!';
          showToast('Email & WhatsApp sent to Swaraj!');
        } else {
          statusText.textContent = 'WhatsApp message opened for +91 6009966501. Tap "Open Email App" below to also send via email.';
          showToast('WhatsApp opened — email ready below');
        }

        submitBtn.disabled = false;
        submitLabel.textContent = 'Send it!';
        form.reset();
      });

      // ================= MAGNETIC INTERACTIONS (DESKTOP FINE POINTER ONLY) =================
      const isFinePointer = window.matchMedia && window.matchMedia('(pointer: fine)').matches;
      const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      function initMagnetics() {
        if (!isFinePointer || prefersReducedMotion) return;
        document.querySelectorAll('[data-magnetic]').forEach(el => {
          const strength = parseFloat(el.dataset.magnetic) || 0.3;
          el.addEventListener('mousemove', (e) => {
            const rect = el.getBoundingClientRect();
            const dx = (e.clientX - (rect.left + rect.width / 2)) * strength;
            const dy = (e.clientY - (rect.top + rect.height / 2)) * strength;
            el.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
          });
          el.addEventListener('mouseleave', () => {
            el.style.transform = '';
          });
        });
      }

      // ================= ANIMATION LOOP (MARQUEE + PARALLAX + FLOATING MODAL) =================
      const marqueeTrack = document.getElementById('marquee-track');
      const heroImg = document.getElementById('hero-parallax-img');
      const footerEl = document.getElementById('site-footer');
      const footerCurveWrap = document.getElementById('footer-curve-wrap');
      const footerCurveEl = document.getElementById('footer-curve-el');
      const footerInner = document.getElementById('footer-inner');
      const footerCtaSlide = document.getElementById('footer-cta-slide');

      let marqueeX = 0;
      let scrollVelocity = 0;
      let lastScrollY = window.scrollY;
      let marqueeDir = -1;
      let cachedHalfWidth = 0;

      function measureMarquee() {
        if (marqueeTrack) {
          cachedHalfWidth = marqueeTrack.scrollWidth / 2;
        }
      }
      window.addEventListener('resize', measureMarquee, { passive: true });
      window.addEventListener('orientationchange', measureMarquee, { passive: true });
      window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && drawerOpen) closeDrawer();
      });

      function tick() {
        const sy = window.scrollY;
        const delta = sy - lastScrollY;
        lastScrollY = sy;

        if (Math.abs(delta) > 0.5) {
          marqueeDir = delta > 0 ? -1 : 1;
          scrollVelocity = Math.min(Math.max(delta * 0.22, -14), 14);
        } else {
          scrollVelocity *= 0.92;
        }

        // Toggle floating hamburger after scrolling 120px
        if (sy > 120 || drawerOpen) {
          menuFab.classList.add('visible');
        } else {
          menuFab.classList.remove('visible');
        }

        // Smooth 60fps Marquee motion
        if (currentRoute === 'home' && marqueeTrack && !prefersReducedMotion) {
          if (!cachedHalfWidth) measureMarquee();
          const baseSpeed = isFinePointer ? 1.1 : 0.85;
          marqueeX += (marqueeDir * baseSpeed) - scrollVelocity;
          if (cachedHalfWidth > 0) {
            if (marqueeX <= -cachedHalfWidth) marqueeX += cachedHalfWidth;
            if (marqueeX > 0) marqueeX -= cachedHalfWidth;
          }
          marqueeTrack.style.transform = `translate3d(${marqueeX}px, 0, 0)`;

          // Subtle desktop-only hero portrait parallax (skipped on mobile for silky scroll)
          if (isFinePointer && heroImg && sy < window.innerHeight * 1.2) {
            heroImg.style.transform = `translate3d(0, ${sy * 0.14}px, 0) scale(${1 + sy * 0.0001})`;
          }
        }

        // Scroll-driven convex curve flattening & footer parallax reveal (Work -> Contact)
        if (footerEl && footerCurveEl && currentRoute !== 'contact' && !prefersReducedMotion) {
          const rect = footerCurveWrap.getBoundingClientRect();
          const vh = window.innerHeight || 800;
          // Progress goes 0 (curve enters bottom of viewport) -> 1 (footer fills bottom of viewport)
          const totalTravel = Math.max(1, vh * 0.72);
          const raw = (vh - rect.top) / totalTravel;
          const progress = Math.max(0, Math.min(1, raw));

          // Flatten the convex white dome smoothly as you scroll into the dark footer
          const curveScaleY = Math.max(0, 1 - progress);
          footerCurveEl.style.transform = `scaleY(${curveScaleY.toFixed(4)})`;

          // Parallax upward reveal of the dark footer content
          const liftPx = isFinePointer ? (1 - progress) * -72 : (1 - progress) * -32;
          if (footerInner) {
            footerInner.style.transform = `translate3d(0, ${liftPx.toFixed(2)}px, 0)`;
          }

          // Slide the cobalt "Get in touch" circle along the horizontal rule on desktop
          if (footerCtaSlide) {
            if (window.innerWidth >= 768) {
              const slideX = (1 - progress) * -90;
              footerCtaSlide.style.transform = `translate3d(${slideX.toFixed(2)}px, -50%, 0)`;
            } else {
              footerCtaSlide.style.transform = '';
            }
          }
        } else if (footerInner && currentRoute === 'contact') {
          footerInner.style.transform = '';
        }

        // Smooth cursor-following preview modal (desktop fine pointer only)
        if (isFinePointer) {
          modalX += (mouseX - modalX) * 0.14;
          modalY += (mouseY - modalY) * 0.14;
          badgeX += (mouseX - badgeX) * 0.22;
          badgeY += (mouseY - badgeY) * 0.22;

          const mScale = modalActive ? 1 : 0;
          hoverModal.style.transform = `translate3d(${modalX}px, ${modalY}px, 0) translate(-50%, -50%) scale(${mScale})`;
          hoverCursorBadge.style.transform = `translate3d(${badgeX}px, ${badgeY}px, 0) translate(-50%, -50%) scale(${mScale})`;
        }

        requestAnimationFrame(tick);
      }

      // ================= INIT =================
      renderHomeWork();
      renderWorkArchive();
      initMagnetics();
      measureMarquee();
      requestAnimationFrame(tick);
    })();
