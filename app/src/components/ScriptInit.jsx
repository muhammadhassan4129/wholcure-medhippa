'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

export default function ScriptInit() {
  const pathname = usePathname();

  useEffect(() => {
    // Utility selectors
    const $ = (sel) => document.querySelector(sel);
    const $$ = (sel) => document.querySelectorAll(sel);
    window.scrollTo(0, 0);

    /* ---- Navbar Scroll ---- */
    const navbar = $('.navbar');
    let onScroll;
    let ticking = false;

    if (navbar) {
      onScroll = () => {
        if (!ticking) {
          window.requestAnimationFrame(() => {
            if (window.scrollY > 20) {
              navbar.classList.add('scrolled');
            } else {
              navbar.classList.remove('scrolled');
            }
            ticking = false;
          });
          ticking = true;
        }
      };

      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();
    }

    /* ---- Hamburger Menu ---- */
    const hamburger = $('.hamburger');
    const navLinks = $('.nav-links');
    let handleHamClick;

    if (hamburger && navLinks) {
      handleHamClick = () => {
        navLinks.classList.toggle('open');
        hamburger.classList.toggle('open');
      };
      hamburger.addEventListener('click', handleHamClick);

      navLinks.querySelectorAll('a').forEach((a) => {
        a.addEventListener('click', () => {
          navLinks.classList.remove('open');
          hamburger.classList.remove('open');
        });
      });
    }

    /* ---- Scroll Reveal (Fixed for Next.js Route Changes) ---- */
    const reveals = $$('.reveal');
    let revealObserver;

    if (reveals.length) {
      revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('revealed');
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: '0px 0px -20px 0px' }
      );

      reveals.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom >= 0) {
          el.classList.add('revealed');
        } else {
          revealObserver.observe(el);
        }
      });
    }

    /* ---- Progress Bars ---- */
    const bars = $$('.progress-fill');
    let progressObserver;

    if (bars.length) {
      progressObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const bar = entry.target;
              const target = bar.dataset.width || '80';
              setTimeout(() => {
                bar.style.width = target + '%';
              }, 200);
              progressObserver.unobserve(bar);
            }
          });
        },
        { threshold: 0.3 }
      );
      bars.forEach((bar) => progressObserver.observe(bar));
    }

    /* ---- Particle Canvas ---- */
    const canvas = document.getElementById('particles-canvas');
    let animId;
    let handleResize;

    if (canvas) {
      const ctx = canvas.getContext('2d');
      let particles = [];

      const resize = () => {
        const parent = canvas.parentElement;
        canvas.width = parent ? parent.clientWidth : window.innerWidth;
        canvas.height = parent ? parent.clientHeight : window.innerHeight;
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

      setTimeout(() => {
        resize();
        initP();
        animate();
      }, 50);

      handleResize = () => {
        resize();
        initP();
      };

      window.addEventListener('resize', handleResize);
    }

    /* ---- Counters ---- */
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
        el.textContent =
          prefix + (isFloat ? current.toFixed(1) : Math.floor(current)) + suffix;
        if (progress < 1) requestAnimationFrame(update);
      }
      requestAnimationFrame(update);
    };

    const counters = $$('[data-count]');
    let counterObserver;

    if (counters.length) {
      counterObserver = new IntersectionObserver(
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
        { threshold: 0.3 }
      );
      counters.forEach((el) => counterObserver.observe(el));
    }

    /* ---- 3D Tilt Effect ---- */
    const tiltElements = $$('[data-tilt]');
    const handleTiltMove = (e) => {
      const el = e.currentTarget;
      const rect = el.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      el.style.transform = `perspective(800px) rotateY(${x * 12}deg) rotateX(${
        -y * 12
      }deg) translateZ(10px)`;
    };

    const handleTiltLeave = (e) => {
      e.currentTarget.style.transform =
        'perspective(800px) rotateY(0deg) rotateX(0deg) translateZ(0)';
    };

    tiltElements.forEach((el) => {
      el.addEventListener('mousemove', handleTiltMove);
      el.addEventListener('mouseleave', handleTiltLeave);
    });

    /* ---- Hero Cards Mouse Parallax ---- */
    const handleMouseMove = (e) => {
      const cx = window.innerWidth / 2;
      const cy = window.innerHeight / 2;
      const dx = (e.clientX - cx) / cx;
      const dy = (e.clientY - cy) / cy;

      $$('.float-card').forEach((card, i) => {
        const depth = (i + 1) * 6;
        card.style.transform = `translate(${dx * depth}px, ${dy * depth}px)`;
      });
    };

    document.addEventListener('mousemove', handleMouseMove);

    /* ---- Cleanup on Route Change & Unmount ---- */
    return () => {
      if (onScroll) window.removeEventListener('scroll', onScroll);
      if (hamburger && handleHamClick) hamburger.removeEventListener('click', handleHamClick);
      if (animId) cancelAnimationFrame(animId);
      if (handleResize) window.removeEventListener('resize', handleResize);
      if (revealObserver) revealObserver.disconnect();
      if (progressObserver) progressObserver.disconnect();
      if (counterObserver) counterObserver.disconnect();
      
      tiltElements.forEach((el) => {
        el.removeEventListener('mousemove', handleTiltMove);
        el.removeEventListener('mouseleave', handleTiltLeave);
      });

      document.removeEventListener('mousemove', handleMouseMove);
    };
  }, [pathname]); // <--- Route Badalte Hi Yeh Code Automatic Re-run Hoga!

  return null;
}