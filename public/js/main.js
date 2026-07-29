'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

export default function ScriptInit() {
  const pathname = usePathname();

  useEffect(() => {
    /* ---- Utility ---- */
    const $ = (sel) => document.querySelector(sel);
    const $$ = (sel) => document.querySelectorAll(sel);

    /* ---- Active Nav Link Sync ---- */
    const highlightActiveNav = () => {
      $$('.nav-links a').forEach((a) => {
        const href = a.getAttribute('href');
        if (!href) return;

        // Normalizing path names
        const cleanHref = href === 'index.html' ? '/' : href;
        const isCurrentRoute =
          cleanHref === pathname ||
          (pathname !== '/' && cleanHref !== '/' && pathname.startsWith(cleanHref));

        if (isCurrentRoute) {
          a.classList.add('active');
        } else {
          a.classList.remove('active');
        }
      });
    };

    /* ---- Navbar Scroll & Hamburger ---- */
    const navbar = $('.navbar');
    const handleScroll = () => {
      if (navbar) {
        navbar.classList.toggle('scrolled', window.scrollY > 20);
      }
    };

    const hamburger = $('.hamburger');
    const navLinks = $('.nav-links');
    const handleHamburger = () => {
      if (navLinks && hamburger) {
        navLinks.classList.toggle('open');
        hamburger.classList.toggle('open');
      }
    };

    if (hamburger) {
      hamburger.addEventListener('click', handleHamburger);
    }

    const navAnchors = navLinks ? navLinks.querySelectorAll('a') : [];
    const handleAnchorClick = () => {
      if (navLinks && hamburger) {
        navLinks.classList.remove('open');
        hamburger.classList.remove('open');
      }
    };
    navAnchors.forEach((a) => a.addEventListener('click', handleAnchorClick));

    /* ---- Scroll Reveal ---- */
    const reveals = $$('.reveal');
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    reveals.forEach((el) => revealObserver.observe(el));

    /* ---- Progress Bars ---- */
    const bars = $$('.progress-fill');
    const barObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const bar = entry.target;
            const target = bar.dataset.width || '80';
            setTimeout(() => {
              bar.style.width = target + '%';
            }, 200);
            barObserver.unobserve(bar);
          }
        });
      },
      { threshold: 0.5 }
    );
    bars.forEach((bar) => barObserver.observe(bar));

    /* ---- Counter Animation ---- */
    const counters = $$('[data-count]');
    const animateCounter = (el, target, duration = 1800) => {
      const start = performance.now();
      const startVal = 0;
      const isFloat = String(target).includes('.');
      const suffix = el.dataset.suffix || '';
      const prefix = el.dataset.prefix || '';

      function update(now) {
        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);
        const ease = 1 - Math.pow(1 - progress, 3);
        const current = startVal + (target - startVal) * ease;
        el.textContent = prefix + (isFloat ? current.toFixed(1) : Math.floor(current)) + suffix;
        if (progress < 1) requestAnimationFrame(update);
      }
      requestAnimationFrame(update);
    };

    const counterObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target;
            const target = parseFloat(el.dataset.count);
            animateCounter(el, target);
            counterObserver.unobserve(el);
          }
        });
      },
      { threshold: 0.5 }
    );
    counters.forEach((el) => counterObserver.observe(el));

    /* ---- Tabs ---- */
    const tabBtns = $$('.tab-btn');
    const handleTabClick = (e) => {
      const btn = e.currentTarget;
      const target = btn.dataset.tab;
      const container = btn.closest('[data-tabs]') || document;

      container.querySelectorAll('.tab-btn').forEach((b) => b.classList.remove('active'));
      container.querySelectorAll('.tab-panel').forEach((p) => p.classList.remove('active'));

      btn.classList.add('active');
      const panel = container.querySelector(`[data-tab-panel="${target}"]`);
      if (panel) panel.classList.add('active');
    };
    tabBtns.forEach((btn) => btn.addEventListener('click', handleTabClick));

    /* ---- Smooth Anchor Scrolling ---- */
    const smoothAnchors = $$('a[href^="#"]');
    const handleSmoothScroll = (e) => {
      const href = e.currentTarget.getAttribute('href');
      const id = href ? href.slice(1) : null;
      const target = id ? document.getElementById(id) : null;
      if (target) {
        e.preventDefault();
        const navHeightVar = getComputedStyle(document.documentElement).getPropertyValue('--nav-height');
        const offset = parseInt(navHeightVar) || 80;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    };
    smoothAnchors.forEach((a) => a.addEventListener('click', handleSmoothScroll));

    /* ---- 3D Tilt Effect ---- */
    const tiltElements = $$('[data-tilt]');
    const handleTiltMove = (e) => {
      const el = e.currentTarget;
      const rect = el.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      el.style.transform = `perspective(800px) rotateY(${x * 12}deg) rotateX(${-y * 12}deg) translateZ(10px)`;
    };
    const handleTiltLeave = (e) => {
      const el = e.currentTarget;
      el.style.transform = 'perspective(800px) rotateY(0deg) rotateX(0deg) translateZ(0)';
    };
    tiltElements.forEach((el) => {
      el.addEventListener('mousemove', handleTiltMove);
      el.addEventListener('mouseleave', handleTiltLeave);
    });

    /* ---- Copyable ---- */
    const copyElements = $$('[data-copy]');
    const handleCopy = (e) => {
      const el = e.currentTarget;
      navigator.clipboard.writeText(el.dataset.copy || el.textContent.trim()).then(() => {
        const orig = el.textContent;
        el.textContent = '✓ Copied!';
        setTimeout(() => {
          el.textContent = orig;
        }, 1500);
      });
    };
    copyElements.forEach((el) => {
      el.style.cursor = 'pointer';
      el.title = 'Click to copy';
      el.addEventListener('click', handleCopy);
    });

    /* ---- Forms Validation ---- */
    const forms = $$('form[data-validate]');
    const handleFormSubmit = (e) => {
      e.preventDefault();
      const form = e.currentTarget;
      const inputs = form.querySelectorAll('[required]');
      let valid = true;

      inputs.forEach((input) => {
        input.style.borderColor = '';
        if (!input.value.trim()) {
          input.style.borderColor = '#ff3b5c';
          valid = false;
        }
      });

      if (valid) {
        const btn = form.querySelector('[type="submit"]');
        if (btn) {
          const origText = btn.textContent;
          btn.disabled = true;
          btn.textContent = 'Sending...';

          setTimeout(() => {
            btn.textContent = '✓ Message Sent!';
            btn.style.background = 'linear-gradient(135deg, #00d4aa, #0a84ff)';
            form.reset();
            setTimeout(() => {
              btn.disabled = false;
              btn.textContent = origText;
              btn.style.background = '';
            }, 3000);
          }, 1400);
        }
      }
    };
    forms.forEach((form) => form.addEventListener('submit', handleFormSubmit));

    /* ---- Dashboard Bar Animation ---- */
    const barsDb = $$('.db-bar');
    if (barsDb.length) {
      const heights = [60, 40, 75, 55, 90, 65, 80, 45, 70, 85, 50, 95];
      barsDb.forEach((bar, i) => {
        bar.style.height = `${heights[i % heights.length]}%`;
      });
    }

    /* ---- Floating Cards Mouse Parallax ---- */
    const handleParallax = (e) => {
      const wrap = $('.hero-3d-wrap');
      if (!wrap) return;
      const cx = window.innerWidth / 2;
      const cy = window.innerHeight / 2;
      const dx = (e.clientX - cx) / cx;
      const dy = (e.clientY - cy) / cy;

      $$('.float-card').forEach((card, i) => {
        const depth = (i + 1) * 6;
        card.style.transform = `translate(${dx * depth}px, ${dy * depth}px)`;
      });
    };
    document.addEventListener('mousemove', handleParallax);

    /* ---- Mobile Menu Hamburger Animate ---- */
    let hamObserver;
    if (hamburger) {
      const spans = hamburger.querySelectorAll('span');
      hamObserver = new MutationObserver(() => {
        const open = hamburger.classList.contains('open');
        if (spans[0]) spans[0].style.transform = open ? 'rotate(45deg) translate(5px, 5px)' : '';
        if (spans[1]) spans[1].style.opacity = open ? '0' : '1';
        if (spans[2]) spans[2].style.transform = open ? 'rotate(-45deg) translate(5px, -5px)' : '';
      });
      hamObserver.observe(hamburger, { attributes: true, attributeFilter: ['class'] });
    }

    /* ---- Social Button Hover Listeners ---- */
    const socialBtns = $$('.social-btn');
    const handleSocialEnter = (e) => {
      const btn = e.currentTarget;
      btn.style.background = 'rgba(10,132,255,0.15)';
      btn.style.borderColor = 'rgba(10,132,255,0.3)';
      btn.style.color = '#0a84ff';
      btn.style.transform = 'translateY(-3px)';
    };
    const handleSocialLeave = (e) => {
      const btn = e.currentTarget;
      btn.style.background = 'rgba(255,255,255,0.06)';
      btn.style.borderColor = 'rgba(255,255,255,0.1)';
      btn.style.color = 'rgba(200,220,255,0.75)';
      btn.style.transform = '';
    };
    socialBtns.forEach((btn) => {
      btn.addEventListener('mouseenter', handleSocialEnter);
      btn.addEventListener('mouseleave', handleSocialLeave);
    });

    /* ---- Particles Canvas ---- */
    const canvas = document.getElementById('particles-canvas');
    let animId;
    let resizeObs;

    if (canvas) {
      const ctx = canvas.getContext('2d');
      let particles = [];

      const resize = () => {
        canvas.width = canvas.offsetWidth;
        canvas.height = canvas.offsetHeight;
      };

      class Particle {
        constructor() { this.reset(); }
        reset() {
          this.x = Math.random() * canvas.width;
          this.y = Math.random() * canvas.height;
          this.vx = (Math.random() - 0.5) * 0.4;
          this.vy = (Math.random() - 0.5) * 0.4;
          this.r = Math.random() * 1.5 + 0.5;
          this.a = Math.random() * 0.5 + 0.1;
          this.color = Math.random() > 0.5 ? '#0a84ff' : '#00d4aa';
        }
        update() {
          this.x += this.vx;
          this.y += this.vy;
          if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
          if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
        }
        draw() {
          ctx.save();
          ctx.globalAlpha = this.a;
          ctx.fillStyle = this.color;
          ctx.beginPath();
          ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }

      const initP = () => {
        particles = [];
        const count = Math.floor((canvas.width * canvas.height) / 12000);
        for (let i = 0; i < Math.min(count, 120); i++) {
          particles.push(new Particle());
        }
      };

      const drawLines = () => {
        for (let i = 0; i < particles.length; i++) {
          for (let j = i + 1; j < particles.length; j++) {
            const dx = particles[i].x - particles[j].x;
            const dy = particles[i].y - particles[j].y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 120) {
              ctx.save();
              ctx.globalAlpha = (1 - dist / 120) * 0.12;
              ctx.strokeStyle = '#0a84ff';
              ctx.lineWidth = 0.5;
              ctx.beginPath();
              ctx.moveTo(particles[i].x, particles[i].y);
              ctx.lineTo(particles[j].x, particles[j].y);
              ctx.stroke();
              ctx.restore();
            }
          }
        }
      };

      const animate = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach((p) => { p.update(); p.draw(); });
        drawLines();
        animId = requestAnimationFrame(animate);
      };

      resize();
      initP();
      animate();

      resizeObs = new ResizeObserver(() => {
        resize();
        initP();
      });
      resizeObs.observe(canvas);
    }

    /* ---- Triggers ---- */
    window.addEventListener('scroll', handleScroll);
    highlightActiveNav();
    handleScroll();

    /* ---- Cleanup on Unmount / Route Change ---- */
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (hamburger) hamburger.removeEventListener('click', handleHamburger);
      navAnchors.forEach((a) => a.removeEventListener('click', handleAnchorClick));
      tabBtns.forEach((btn) => btn.removeEventListener('click', handleTabClick));
      smoothAnchors.forEach((a) => a.removeEventListener('click', handleSmoothScroll));
      tiltElements.forEach((el) => {
        el.removeEventListener('mousemove', handleTiltMove);
        el.removeEventListener('mouseleave', handleTiltLeave);
      });
      copyElements.forEach((el) => el.removeEventListener('click', handleCopy));
      forms.forEach((form) => form.removeEventListener('submit', handleFormSubmit));
      socialBtns.forEach((btn) => {
        btn.removeEventListener('mouseenter', handleSocialEnter);
        btn.removeEventListener('mouseleave', handleSocialLeave);
      });
      document.removeEventListener('mousemove', handleParallax);

      if (animId) cancelAnimationFrame(animId);
      if (resizeObs) resizeObs.disconnect();
      if (hamObserver) hamObserver.disconnect();

      revealObserver.disconnect();
      counterObserver.disconnect();
      barObserver.disconnect();
    };
  }, [pathname]);

  return null;
}