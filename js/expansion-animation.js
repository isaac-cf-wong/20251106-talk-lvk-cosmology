// expansion-animation.js
// Renders an expanding grid with infinite zoom effect using canvas.
// Seamlessly replays animation to show illusion of indefinite expansion.

(function () {
  function initExpansionDemo() {
    const container = document.getElementById('expansion-demo');
    if (!container) return null;

    // Create canvas element
    const canvas = document.createElement('canvas');
    const dpr = window.devicePixelRatio || 1;
    
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.display = 'block';
    canvas.style.backgroundColor = '#0a0a0a';
    
    container.innerHTML = '';
    container.appendChild(canvas);

    // Set canvas size after it's added to DOM
    function updateCanvasSize() {
      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return null;
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      const ctx = canvas.getContext('2d');
      ctx.scale(dpr, dpr);
      return { width: rect.width, height: rect.height, ctx };
    }

    let canvasState = updateCanvasSize();
    if (!canvasState) {
      setTimeout(() => { initExpansionDemo(); }, 100);
      return null;
    }

    let startTime = null;
    let isAnimating = false;
    const expansionRate = 1.6; // Expansion factor per cycle
    const cycleDuration = 4000; // Duration of one complete cycle in ms
    const baseSpacing = 40; // Base grid spacing

    function drawGrid(normalizedTime) {
      // normalizedTime is in range [0, 1], repeating
      // Scale expands from 1 to expansionRate over each cycle
      const scale = 1 + (expansionRate - 1) * normalizedTime;
      
      const { width, height, ctx } = canvasState;
      const centerX = width / 2;
      const centerY = height / 2;

      // Clear canvas
      ctx.fillStyle = '#0a0a0a';
      ctx.fillRect(0, 0, width, height);

      ctx.strokeStyle = '#5bc0de';
      
      // Draw multiple detail levels
      for (let level = 0; level < 8; level++) {
        // Spacing for this level (gets finer with each level)
        const levelSpacing = baseSpacing / Math.pow(2, level);
        
        // Determine opacity based on scale and level visibility
        let opacity;
        
        if (level === 0) {
          // Coarsest level always stays visible
          opacity = 0.85;
        } else {
          // Finer levels fade in when they become visible
          // Each level becomes visible at a certain scale threshold
          const fadeInStart = Math.pow(1.5, level - 1);
          const fadeInEnd = Math.pow(1.5, level);
          
          if (scale < fadeInStart) {
            opacity = 0;
          } else if (scale >= fadeInEnd) {
            // Fully visible once past the threshold
            opacity = 0.85 - level * 0.08;
          } else {
            // Smooth fade-in transition
            const fadeProgress = (scale - fadeInStart) / (fadeInEnd - fadeInStart);
            opacity = (0.85 - level * 0.08) * fadeProgress;
          }
        }
        
        if (opacity < 0.02) continue;
        
        ctx.globalAlpha = opacity;
        ctx.lineWidth = level === 0 ? 1.3 : (level === 1 ? 1.0 : 0.7);

        // Calculate viewport extent accounting for current scale
        const screenSpacing = levelSpacing * scale;
        
        // Extent needed to fill viewport with safety margin
        const diag = Math.sqrt(width * width + height * height);
        const maxGridCoord = Math.ceil(diag / (2 * levelSpacing)) + 2;

        // Draw horizontal grid lines
        for (let row = -maxGridCoord; row <= maxGridCoord; row++) {
          const y = centerY + row * screenSpacing;
          
          ctx.beginPath();
          ctx.moveTo(centerX - diag, y);
          ctx.lineTo(centerX + diag, y);
          ctx.stroke();
        }

        // Draw vertical grid lines
        for (let col = -maxGridCoord; col <= maxGridCoord; col++) {
          const x = centerX + col * screenSpacing;
          
          ctx.beginPath();
          ctx.moveTo(x, centerY - diag);
          ctx.lineTo(x, centerY + diag);
          ctx.stroke();
        }
      }

      ctx.globalAlpha = 1.0;
    }

    function animate(timestamp) {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;
      
      // Calculate normalized time that cycles from 0 to 1
      // This creates the seamless loop effect
      const normalizedTime = (elapsed % cycleDuration) / cycleDuration;
      
      drawGrid(normalizedTime);

      if (isAnimating) {
        requestAnimationFrame(animate);
      }
    }

    const animator = {
      stop() {
        isAnimating = false;
      },
      start() {
        if (isAnimating) return;
        isAnimating = true;
        startTime = null;
        requestAnimationFrame(animate);
      },
    };

    // Control via Reveal events
    function onSlideChanged(e) {
      const current = e.currentSlide || e.detail.currentSlide;
      if (!current) return;
      if (current.id === 'hubble-basics' || current.closest('#hubble-basics')) {
        animator.start();
      } else {
        animator.stop();
      }
    }

    if (typeof Reveal !== 'undefined') {
      try {
        const current = Reveal.getCurrentSlide();
        if (current && (current.id === 'hubble-basics' || current.closest('#hubble-basics'))) {
          animator.start();
        }
      } catch (err) { /* ignore */ }
      Reveal.on('slidechanged', onSlideChanged);
    } else {
      animator.start();
    }

    // Draw initial frame
    drawGrid(0);

    return animator;
  }

  // Wait for DOMContentLoaded then initialize
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initExpansionDemo);
  } else {
    initExpansionDemo();
  }
})();
