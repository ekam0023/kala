'use client';

import { useEffect, useRef } from 'react';

const FRAME_COUNT = 40;
const FRAMES = Array.from(
  { length: FRAME_COUNT },
  (_, i) => `/images/frames/frame-${String(i + 1).padStart(2, '0')}.jpg`
);

// Crop window into the source frames (they have generous padding) so the
// product itself reads bigger and more confident inside the canvas.
const CROP = { x: 0.12, y: 0.02, w: 0.76, h: 0.8 };

const CAPTIONS = [
  {
    range: [0, 0.22],
    eyebrow: 'In Store Now',
    title: 'Every shelf hides a detail like this.',
    body: 'Behind the till, we carry more than big-box basics — including compact audio built with the kind of precision you\u2019d expect from a flagship, not a corner shop.',
  },
  {
    range: [0.22, 0.48],
    eyebrow: 'Open It Up',
    title: 'Real components, not a shell.',
    body: 'Circuit board, driver magnet and cell, seated by hand and tested on the bench before it ever reaches the display shelf.',
  },
  {
    range: [0.48, 0.74],
    eyebrow: 'Assembled Here',
    title: 'Driver meets shell meets you.',
    body: 'We check the fit and finish on every unit we sell — sealed grille, snug seams, nothing rattling loose inside.',
  },
  {
    range: [0.74, 1],
    eyebrow: 'Kala Capsule Speaker',
    title: 'Grab it. Play it.',
    body: 'Water-resistant, pocket-sized, and usually the first thing customers pick up on their way to the counter.',
    tag: 'In stock · \u20b91,499',
  },
];

export default function ProductScrub() {
  const canvasRef = useRef(null);
  const wrapRef = useRef(null);
  const pinRef = useRef(null);
  const progressRef = useRef(null);
  const captionRefs = useRef([]);
  const imagesRef = useRef([]);
  const stateRef = useRef({ naturalW: 360, naturalH: 640, currentIndex: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const images = new Array(FRAME_COUNT);
    imagesRef.current = images;

    function sizeCanvas() {
      const wrap = wrapRef.current;
      if (!wrap) return;
      const availH = wrap.clientHeight;
      const { naturalW, naturalH } = stateRef.current;
      const ratio = (naturalW * CROP.w) / (naturalH * CROP.h);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const cssH = availH;
      const cssW = availH * ratio;
      canvas.style.height = cssH + 'px';
      canvas.style.width = cssW + 'px';
      canvas.width = cssW * dpr;
      canvas.height = cssH * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function drawFrame(i) {
      const img = images[i];
      if (!img || !img.complete) return;
      stateRef.current.currentIndex = i;
      const cssW = parseFloat(canvas.style.width);
      const cssH = parseFloat(canvas.style.height);
      const sx = img.naturalWidth * CROP.x;
      const sy = img.naturalHeight * CROP.y;
      const sw = img.naturalWidth * CROP.w;
      const sh = img.naturalHeight * CROP.h;
      ctx.clearRect(0, 0, cssW, cssH);
      ctx.drawImage(img, sx, sy, sw, sh, 0, 0, cssW, cssH);
    }

    FRAMES.forEach((src, i) => {
      const img = new window.Image();
      img.onload = () => {
        if (i === 0) {
          stateRef.current.naturalW = img.naturalWidth;
          stateRef.current.naturalH = img.naturalHeight;
          sizeCanvas();
          drawFrame(0);
        }
      };
      img.src = src;
      images[i] = img;
    });

    let ticking = false;
    function updateScrub() {
      ticking = false;
      const pinSection = pinRef.current;
      if (!pinSection) return;
      const rect = pinSection.getBoundingClientRect();
      const total = rect.height - window.innerHeight;
      let progress = -rect.top / total;
      progress = Math.max(0, Math.min(1, progress));

      const idx = Math.min(FRAME_COUNT - 1, Math.floor(progress * (FRAME_COUNT - 1)));
      if (images[idx] && images[idx].complete) drawFrame(idx);

      captionRefs.current.forEach((el, i) => {
        if (!el) return;
        const [start, end] = CAPTIONS[i].range;
        const active = (progress >= start && progress < end) || (end === 1 && progress >= start);
        el.classList.toggle('active', active);
      });

      if (progressRef.current) {
        progressRef.current.style.height = progress * 100 + '%';
      }
    }

    function onScroll() {
      if (!ticking) {
        requestAnimationFrame(updateScrub);
        ticking = true;
      }
    }
    function onResize() {
      sizeCanvas();
      drawFrame(stateRef.current.currentIndex);
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    window.addEventListener('load', () => {
      sizeCanvas();
      updateScrub();
    });
    sizeCanvas();
    updateScrub();

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <section className="product-pin" id="featured" ref={pinRef}>
      <div className="product-sticky">
        <div className="product-stage">
          <div className="product-canvas-wrap" ref={wrapRef}>
            <canvas id="productCanvas" ref={canvasRef} />
          </div>
          <div className="product-copy">
            {CAPTIONS.map((c, i) => (
              <div
                className="p-caption"
                key={c.eyebrow}
                ref={(el) => (captionRefs.current[i] = el)}
              >
                <p className="eyebrow">{c.eyebrow}</p>
                <h3>{c.title}</h3>
                <p>{c.body}</p>
                {c.tag && <span className="tag">{c.tag}</span>}
              </div>
            ))}
            <div className="progress-rail">
              <i ref={progressRef} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
