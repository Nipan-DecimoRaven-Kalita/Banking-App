(function () {
  const canvas = document.getElementById('confetti-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let w = (canvas.width = window.innerWidth);
  let h = (canvas.height = window.innerHeight);
  let particles = [];
  const colors = ['#00d4aa', '#ffd700', '#ff6b6b', '#4ecdc4', '#ffe66d', '#95e1d3', '#f38181'];
  const particleCount = 120;

  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  }

  function createParticle() {
    return {
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 12,
      vy: (Math.random() - 0.8) * 10,
      size: Math.random() * 8 + 4,
      color: colors[Math.floor(Math.random() * colors.length)],
      rotation: Math.random() * 360,
      rotationSpeed: (Math.random() - 0.5) * 15,
      shape: Math.random() > 0.5 ? 'circle' : 'rect',
      opacity: 0.9 + Math.random() * 0.1
    };
  }

  function drawParticle(p) {
    ctx.save();
    ctx.globalAlpha = p.opacity;
    ctx.fillStyle = p.color;
    ctx.translate(p.x, p.y);
    ctx.rotate((p.rotation * Math.PI) / 180);

    if (p.shape === 'circle') {
      ctx.beginPath();
      ctx.arc(0, 0, p.size, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.fillRect(-p.size, -p.size * 0.5, p.size * 2, p.size);
    }

    ctx.restore();
  }

  function animate() {
    ctx.clearRect(0, 0, w, h);

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.25;
      p.vx *= 0.99;
      p.vy *= 0.99;
      p.rotation += p.rotationSpeed;
      p.opacity -= 0.008;

      if (p.opacity <= 0 || p.y > h + 20) {
        particles.splice(i, 1);
        continue;
      }

      drawParticle(p);
    }

    if (particles.length > 0) requestAnimationFrame(animate);
  }

  function burst() {
    for (let i = 0; i < particleCount; i++) {
      particles.push(createParticle());
    }
    animate();
  }

  window.confettiBurst = burst;
  window.addEventListener('resize', resize);
})();
