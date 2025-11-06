/**
 * Gravitational Wave Animation with realistic inspiral dynamics
 * f ∝ (t_c - t)^(-3/8)  [frequency increases as merger approaches]
 * r(t) ∝ (t_c - t)^(1/4) [separation decreases as merger approaches]
 */

(function () {
  const DURATION = 8000; // 8 seconds total cycle
  const MERGER_TIME = 6000; // when BHs merge (at t=6s, then reset)
  const MAX_SEPARATION = 120; // maximum separation at start (2 * 60)
  const MIN_SEPARATION = 2; // minimum separation at merger
  const MERGER_START = MERGER_TIME - 100; // merger visual starts 100ms before final collision
  
  let animationId = null;
  let startTime = null;

  /**
   * Compute orbital separation using: r(t) ∝ (t_c - t)^(1/4)
   * At t=0: r = MAX_SEPARATION
   * At t=MERGER_TIME: r = MIN_SEPARATION
   */
  function getOrbitalSeparation(elapsed) {
    if (elapsed >= MERGER_TIME) {
      return MIN_SEPARATION;
    }
    
    const timeToMerger = MERGER_TIME - elapsed;
    const timeToMergerNorm = timeToMerger / MERGER_TIME;
    
    // r(t) = MIN_SEPARATION + (MAX_SEPARATION - MIN_SEPARATION) * (t_c - t)^(1/4)
    const separationFraction = Math.pow(timeToMergerNorm, 0.25);
    const separation = Math.max(MIN_SEPARATION, MIN_SEPARATION + (MAX_SEPARATION - MIN_SEPARATION) * separationFraction);
    
    return separation;
  }

  /**
   * Compute orbital frequency using: f ∝ (t_c - t)^(-3/8)
   * Higher frequency = BHs orbit faster
   * Returns orbital phase (in radians)
   */
  function getOrbitalPhase(elapsed) {
    let phase = 0;
    
    // Integrate frequency over time: φ = ∫ ω(t) dt
    // where ω ∝ (t_c - t)^(-3/8)
    // This gives φ ∝ (t_c - t)^(5/8) (integrated)
    
    if (elapsed < MERGER_TIME) {
      const timeToMerger = MERGER_TIME - elapsed;
      const timeToMergerNorm = timeToMerger / MERGER_TIME;
      
      // Phase increases as timeToMerger decreases
      // Maximum phase when approaching merger
      phase = Math.PI * 8 * (1 - Math.pow(timeToMergerNorm, 0.625));
    } else {
      // After merger, phase stays at maximum
      phase = Math.PI * 8;
    }
    
    return phase;
  }

  /**
   * Get BH1 position (right side, positive x)
   */
  function getBH1Position(elapsed) {
    const separation = getOrbitalSeparation(elapsed);
    const phase = getOrbitalPhase(elapsed);
    
    // BH1 on the right, orbiting counterclockwise
    const x = (separation / 2) * Math.cos(phase);
    const y = (separation / 2) * Math.sin(phase);
    
    return { x, y };
  }

  /**
   * Get BH2 position (left side, negative x)
   */
  function getBH2Position(elapsed) {
    const separation = getOrbitalSeparation(elapsed);
    const phase = getOrbitalPhase(elapsed);
    
    // BH2 on the left (opposite to BH1), also orbiting
    const x = -(separation / 2) * Math.cos(phase);
    const y = -(separation / 2) * Math.sin(phase);
    
    return { x, y };
  }

  /**
   * Get merged BH properties (appears near merger time)
   */
  function getMergedBHState(elapsed) {
    if (elapsed < MERGER_START) {
      return { opacity: 0, scale: 1 };
    }
    
    // Smooth fade-in over the last 100ms before merger
    const timeSinceMergerStart = elapsed - MERGER_START;
    const mergerProgress = Math.min(1, timeSinceMergerStart / 100);
    const opacity = mergerProgress; // fade in smoothly
    const scale = 1 + mergerProgress * 0.2; // grow slightly
    
    return { opacity, scale };
  }

  function animate(currentTime) {
    if (!startTime) startTime = currentTime;
    const elapsed = (currentTime - startTime) % DURATION;

    // ========== BH1 and BH2 positions ==========
    const bh1Pos = getBH1Position(elapsed);
    const bh2Pos = getBH2Position(elapsed);

    // Fade out BHs as they merge
    const isMerging = elapsed >= MERGER_START;
    const mergeProgress = Math.min(1, (elapsed - MERGER_START) / 400);
    const bhOpacity = Math.max(0, 1 - mergeProgress);

    const bh1El = document.getElementById("bh-1");
    const bh2El = document.getElementById("bh-2");

    bh1El.setAttribute("transform", `translate(${bh1Pos.x}, ${bh1Pos.y})`);
    bh1El.setAttribute("opacity", bhOpacity);

    bh2El.setAttribute("transform", `translate(${bh2Pos.x}, ${bh2Pos.y})`);
    bh2El.setAttribute("opacity", bhOpacity);

    // ========== Merged BH (appears at merger) ==========
    const mergedState = getMergedBHState(elapsed);
    const mergedBHEl = document.getElementById("bh-merged");
    
    if (mergedBHEl) {
      mergedBHEl.setAttribute("opacity", mergedState.opacity);
      mergedBHEl.setAttribute("transform", `translate(0, 0) scale(${mergedState.scale})`);
    }

    // ========== Ripple emission ==========
    // Ripples start after merger, synchronized with merged BH visibility
    const startRippleAt = MERGER_START; // Start waves when merged BH appears
    
    if (elapsed >= startRippleAt && elapsed <= DURATION * 0.85) { // Keep ripples for most of the cycle after merger
      // Waves emanate from merger, using a simplified timeline
      const timeAfterMerger = elapsed - startRippleAt;
      const waveAge = timeAfterMerger / 400; // normalize over 400ms window
      
      // Simple time scaling for wave amplitude (grows after merger)
      const mergeProgress = Math.min(1, waveAge);
      const maxAmplitude = 0.9 * mergeProgress; // amplitude ramps up after merger
      
      const ripples = [
        { id: "ripple-1" },
        { id: "ripple-2" },
        { id: "ripple-3" },
        { id: "ripple-4" },
      ];

      ripples.forEach((ripple, idx) => {
        // Each ripple is emitted at different times after merger
        // idx=0 is the most recent (closest to merger), idx=3 is oldest
        const rippleDelay = (idx * 100); // 100ms spacing between ripples
        const rippleAge = timeAfterMerger - rippleDelay;
        
        if (rippleAge > 0) {
          // Minimum radius to avoid waves inside BH orbit (orbit was ~120px wide, so start at ~25)
          const minRadius = 25;
          const maxRadius = 115;
          
          // Expand from minRadius to maxRadius
          const progress = rippleAge / 800; // 800ms to fully expand
          const r = minRadius + progress * (maxRadius - minRadius);
          
          // Only show ripples within reasonable radius
          if (r > minRadius && r < maxRadius + 5) {
            // Amplitude depends on distance from center: h ∝ 1/d
            const distanceFromCenter = r;
            const amplitudeAtDistance = maxAmplitude / (distanceFromCenter / 15);
            
            // Fade as ripple ages
            const ageFade = Math.max(0, 1 - (rippleAge / 1200));
            const opacity = Math.max(0, amplitudeAtDistance * ageFade);
            
            if (!isNaN(r) && !isNaN(opacity) && opacity > 0.01) {
              document.getElementById(ripple.id).setAttribute("r", Math.max(minRadius, r));
              document.getElementById(ripple.id).setAttribute("opacity", Math.min(1, opacity));
            } else {
              document.getElementById(ripple.id).setAttribute("opacity", 0);
            }
          } else {
            document.getElementById(ripple.id).setAttribute("opacity", 0);
          }
        } else {
          document.getElementById(ripple.id).setAttribute("opacity", 0);
        }
      });
    } else {
      // Hide all ripples before and after wave emission period
      for (let i = 1; i <= 4; i++) {
        document.getElementById(`ripple-${i}`).setAttribute("opacity", 0);
      }
    }

    animationId = requestAnimationFrame(animate);
  }

  function startAnimation() {
    console.log("Starting GW animation with realistic inspiral dynamics...");
    if (animationId) cancelAnimationFrame(animationId);
    startTime = null;
    animationId = requestAnimationFrame(animate);
  }

  // Start when DOM is ready
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", startAnimation);
  } else {
    startAnimation();
  }
})();
