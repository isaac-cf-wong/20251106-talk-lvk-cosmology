// standard-sirens-animation.js
// Animated illustration: GW event → distance (from GW) + redshift (from EM) → H0 measurement

(function () {
  function initStandardSirensDemo() {
    const container = document.getElementById('standard-sirens-demo');
    if (!container) return null;

    // Create SVG
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 1000 600');
    svg.setAttribute('width', '100%');
    svg.setAttribute('height', '100%');
    svg.style.display = 'block';
    svg.style.backgroundColor = '#0a0a0a';
    
    container.innerHTML = '';
    container.appendChild(svg);

    // Add styles (CSS animations)
    const style = document.createElement('style');
    style.textContent = `
      @keyframes pulse-gw {
        0% { r: 8; opacity: 1; stroke-width: 2; }
        100% { r: 60; opacity: 0; stroke-width: 0.5; }
      }
      @keyframes pulse-em {
        0% { r: 8; opacity: 1; stroke-width: 2; }
        100% { r: 50; opacity: 0; stroke-width: 0.5; }
      }
      @keyframes fade-in-up {
        from { opacity: 0; transform: translateY(10px); }
        to { opacity: 1; transform: translateY(0); }
      }
      @keyframes slide-in-right {
        from { opacity: 0; transform: translateX(-30px); }
        to { opacity: 1; transform: translateX(0); }
      }
      .gw-pulse { animation: pulse-gw 2.5s ease-out infinite; }
      .em-pulse { animation: pulse-em 2.2s ease-out infinite 0.3s; }
      .fade-in-sequence-1 { animation: fade-in-up 0.8s ease-out 0.2s both; }
      .fade-in-sequence-2 { animation: fade-in-up 0.8s ease-out 0.8s both; }
      .fade-in-sequence-3 { animation: fade-in-up 0.8s ease-out 1.4s both; }
      .slide-in-1 { animation: slide-in-right 0.8s ease-out 2s both; }
      .slide-in-2 { animation: slide-in-right 0.8s ease-out 2.3s both; }
    `;
    document.head.appendChild(style);

    // Define arrows for lines
    const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
    const arrowhead = document.createElementNS('http://www.w3.org/2000/svg', 'marker');
    arrowhead.setAttribute('id', 'arrowhead');
    arrowhead.setAttribute('markerWidth', '10');
    arrowhead.setAttribute('markerHeight', '10');
    arrowhead.setAttribute('refX', '9');
    arrowhead.setAttribute('refY', '3');
    arrowhead.setAttribute('orient', 'auto');
    const polygon = document.createElementNS('http://www.w3.org/2000/svg', 'polygon');
    polygon.setAttribute('points', '0 0, 10 3, 0 6');
    polygon.setAttribute('fill', '#5bc0de');
    arrowhead.appendChild(polygon);
    defs.appendChild(arrowhead);
    svg.appendChild(defs);

    // === LEFT SIDE: SOURCE EVENT ===
    // Merger event
    const sourceX = 150;
    const sourceY = 300;

    // Event circle (merger)
    const eventCircle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    eventCircle.setAttribute('cx', sourceX);
    eventCircle.setAttribute('cy', sourceY);
    eventCircle.setAttribute('r', '12');
    eventCircle.setAttribute('fill', '#ffff00');
    eventCircle.setAttribute('class', 'fade-in-sequence-1');
    svg.appendChild(eventCircle);

    // GW ripples (expanding circles)
    for (let i = 0; i < 3; i++) {
      const ripple = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      ripple.setAttribute('cx', sourceX);
      ripple.setAttribute('cy', sourceY);
      ripple.setAttribute('r', '8');
      ripple.setAttribute('fill', 'none');
      ripple.setAttribute('stroke', '#2196f3');
      ripple.setAttribute('stroke-width', '2');
      ripple.setAttribute('class', 'gw-pulse fade-in-sequence-1');
      ripple.style.animationDelay = (i * 0.7) + 's';
      svg.appendChild(ripple);
    }

    // EM radiation ripples (different color)
    for (let i = 0; i < 3; i++) {
      const ripple = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      ripple.setAttribute('cx', sourceX);
      ripple.setAttribute('cy', sourceY);
      ripple.setAttribute('r', '8');
      ripple.setAttribute('fill', 'none');
      ripple.setAttribute('stroke', '#ff9800');
      ripple.setAttribute('stroke-width', '2');
      ripple.setAttribute('class', 'em-pulse fade-in-sequence-1');
      ripple.style.animationDelay = (i * 0.7) + 's';
      svg.appendChild(ripple);
    }

    // Label: Source
    const sourceLabel = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    sourceLabel.setAttribute('x', sourceX);
    sourceLabel.setAttribute('y', sourceY + 45);
    sourceLabel.setAttribute('text-anchor', 'middle');
    sourceLabel.setAttribute('font-size', '22');
    sourceLabel.setAttribute('fill', '#fff');
    sourceLabel.setAttribute('class', 'fade-in-sequence-2');
    sourceLabel.textContent = 'Merger Event';
    svg.appendChild(sourceLabel);

    // === MIDDLE: MEASUREMENTS ===

    // GW DETECTOR (left-middle)
    const gwDetectorX = 400;
    const gwDetectorY = 150;

    // GW detector icon (L-shape - two perpendicular arms meeting at corner)
    // Horizontal arm (extending to the right)
    const gwLine1 = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    gwLine1.setAttribute('x1', gwDetectorX);
    gwLine1.setAttribute('y1', gwDetectorY);
    gwLine1.setAttribute('x2', gwDetectorX + 25);
    gwLine1.setAttribute('y2', gwDetectorY);
    gwLine1.setAttribute('stroke', '#2196f3');
    gwLine1.setAttribute('stroke-width', '3');
    gwLine1.setAttribute('stroke-linecap', 'round');
    gwLine1.setAttribute('class', 'fade-in-sequence-2');
    svg.appendChild(gwLine1);

    // Vertical arm (extending downward)
    const gwLine2 = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    gwLine2.setAttribute('x1', gwDetectorX);
    gwLine2.setAttribute('y1', gwDetectorY);
    gwLine2.setAttribute('x2', gwDetectorX);
    gwLine2.setAttribute('y2', gwDetectorY + 25);
    gwLine2.setAttribute('stroke', '#2196f3');
    gwLine2.setAttribute('stroke-width', '3');
    gwLine2.setAttribute('stroke-linecap', 'round');
    gwLine2.setAttribute('class', 'fade-in-sequence-2');
    svg.appendChild(gwLine2);

    // GW detector label
    const gwLabel = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    gwLabel.setAttribute('x', gwDetectorX);
    gwLabel.setAttribute('y', gwDetectorY + 50);
    gwLabel.setAttribute('text-anchor', 'middle');
    gwLabel.setAttribute('font-size', '22');
    gwLabel.setAttribute('fill', '#2196f3');
    gwLabel.setAttribute('font-weight', 'bold');
    gwLabel.setAttribute('class', 'fade-in-sequence-2');
    gwLabel.textContent = 'GW Detector';
    svg.appendChild(gwLabel);

    // GW waveform (chirp signal) from source to GW detector
    // Generate a chirp waveform: frequency DECREASES along the path (time-reversed)
    // This represents the signal arriving at the detector (merger first, then inspiral)
    const generateChirp = (x1, y1, x2, y2, t) => {
      // Create a dashed line from source to detector representing GW propagation
      const dx = x2 - x1;
      const dy = y2 - y1;
      const pathLength = Math.sqrt(dx*dx + dy*dy);
      
      // Start the line outside the merger circle (radius 12)
      const circleRadius = 12;
      const margin = 8; // Additional margin outside the circle
      const offset = circleRadius + margin;
      
      // Normalize direction vector and offset starting point
      const normalizedDx = dx / pathLength;
      const normalizedDy = dy / pathLength;
      
      const startX = x1 + normalizedDx * offset;
      const startY = y1 + normalizedDy * offset;
      
      let pathData = `M ${startX} ${startY} L ${x2} ${y2}`;
      
      return [pathData]; // Return as array for compatibility
    };
    
    // Create dashed line representing GW propagation from merger center to detector
    const rippleArcs = generateChirp(sourceX, sourceY, gwDetectorX - 30, gwDetectorY + 20, 0);
    rippleArcs.forEach((ripplePathData, idx) => {
      const gwWaveform = document.createElementNS('http://www.w3.org/2000/svg', 'line');
      // Parse the line coordinates from pathData
      const match = ripplePathData.match(/M ([\d.-]+) ([\d.-]+) L ([\d.-]+) ([\d.-]+)/);
      if (match) {
        gwWaveform.setAttribute('x1', match[1]);
        gwWaveform.setAttribute('y1', match[2]);
        gwWaveform.setAttribute('x2', match[3]);
        gwWaveform.setAttribute('y2', match[4]);
      }
      gwWaveform.setAttribute('stroke', '#2196f3');
      gwWaveform.setAttribute('stroke-width', '2');
      gwWaveform.setAttribute('stroke-dasharray', '5,5');
      gwWaveform.setAttribute('marker-end', 'url(#arrowhead)');
      gwWaveform.setAttribute('class', 'fade-in-sequence-2');
      svg.appendChild(gwWaveform);
    });
    
    // Add arrow marker at end (now showing the direction of signal arrival)
    const arrowToGW = document.createElementNS('http://www.w3.org/2000/svg', 'polygon');
    arrowToGW.setAttribute('points', `${gwDetectorX - 25} ${gwDetectorY + 15}, ${gwDetectorX - 20} ${gwDetectorY + 18}, ${gwDetectorX - 20} ${gwDetectorY + 12}`);
    arrowToGW.setAttribute('fill', '#2196f3');
    arrowToGW.setAttribute('class', 'fade-in-sequence-2');
    svg.appendChild(arrowToGW);


    // === TELESCOPE (right-middle) ===
    const teleX = 400;
    const teleY = 450;

    // Telescope icon (simple)
    const teleLine = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    teleLine.setAttribute('x1', teleX - 20);
    teleLine.setAttribute('y1', teleY - 10);
    teleLine.setAttribute('x2', teleX + 20);
    teleLine.setAttribute('y2', teleY + 10);
    teleLine.setAttribute('stroke', '#ff9800');
    teleLine.setAttribute('stroke-width', '3');
    teleLine.setAttribute('class', 'fade-in-sequence-2');
    svg.appendChild(teleLine);

    const teleCircle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    teleCircle.setAttribute('cx', teleX + 25);
    teleCircle.setAttribute('cy', teleY + 15);
    teleCircle.setAttribute('r', '8');
    teleCircle.setAttribute('fill', 'none');
    teleCircle.setAttribute('stroke', '#ff9800');
    teleCircle.setAttribute('stroke-width', '2');
    teleCircle.setAttribute('class', 'fade-in-sequence-2');
    svg.appendChild(teleCircle);

    // Telescope label
    const teleLabel = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    teleLabel.setAttribute('x', teleX);
    teleLabel.setAttribute('y', teleY + 50);
    teleLabel.setAttribute('text-anchor', 'middle');
    teleLabel.setAttribute('font-size', '20');
    teleLabel.setAttribute('fill', '#ff9800');
    teleLabel.setAttribute('font-weight', 'bold');
    teleLabel.setAttribute('class', 'fade-in-sequence-2');
    teleLabel.textContent = 'Telescope';
    svg.appendChild(teleLabel);

    // Arrow from source to telescope
    const arrowToTele = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    arrowToTele.setAttribute('x1', sourceX + 30);
    arrowToTele.setAttribute('y1', sourceY + 40);
    arrowToTele.setAttribute('x2', teleX - 30);
    arrowToTele.setAttribute('y2', teleY - 20);
    arrowToTele.setAttribute('stroke', '#ff9800');
    arrowToTele.setAttribute('stroke-width', '2');
    arrowToTele.setAttribute('stroke-dasharray', '5,5');
    arrowToTele.setAttribute('marker-end', 'url(#arrowhead)');
    arrowToTele.style.stroke = '#ff9800';
    arrowToTele.setAttribute('class', 'fade-in-sequence-2');
    svg.appendChild(arrowToTele);

    // === RIGHT SIDE: MEASUREMENTS & RESULT ===
    const resultX = 750;

    // Distance measurement box
    const distBox = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
    distBox.setAttribute('x', resultX - 80);
    distBox.setAttribute('y', 120);
    distBox.setAttribute('width', '160');
    distBox.setAttribute('height', '80');
    distBox.setAttribute('rx', '6');
    distBox.setAttribute('fill', 'none');
    distBox.setAttribute('stroke', '#2196f3');
    distBox.setAttribute('stroke-width', '2');
    distBox.setAttribute('class', 'slide-in-1');
    svg.appendChild(distBox);

    // Distance title with MathJax rendering
    const distTitleFO = document.createElementNS('http://www.w3.org/2000/svg', 'foreignObject');
    distTitleFO.setAttribute('x', resultX - 60);
    distTitleFO.setAttribute('y', 125);
    distTitleFO.setAttribute('width', '120');
    distTitleFO.setAttribute('height', '30');
    distTitleFO.setAttribute('class', 'slide-in-1');
    
    const distTitleDiv = document.createElement('div');
    distTitleDiv.style.display = 'flex';
    distTitleDiv.style.justifyContent = 'center';
    distTitleDiv.style.alignItems = 'center';
    distTitleDiv.style.height = '100%';
    distTitleDiv.style.fontSize = '18px';
    distTitleDiv.style.color = '#2196f3';
    distTitleDiv.style.fontWeight = 'bold';
    distTitleDiv.innerHTML = `Distance ($$D_L$$)`;
    
    distTitleFO.appendChild(distTitleDiv);
    svg.appendChild(distTitleFO);
    
    // Trigger MathJax for distance title
    if (window.MathJax) {
      MathJax.typesetPromise([distTitleDiv]).catch(err => console.log('MathJax error:', err));
    }

    const distValue = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    distValue.setAttribute('x', resultX);
    distValue.setAttribute('y', 170);
    distValue.setAttribute('text-anchor', 'middle');
    distValue.setAttribute('font-size', '22');
    distValue.setAttribute('fill', '#5bc0de');
    distValue.setAttribute('class', 'slide-in-1');
    distValue.textContent = 'from GW signal';
    svg.appendChild(distValue);

    const distUnit = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    distUnit.setAttribute('x', resultX);
    distUnit.setAttribute('y', 190);
    distUnit.setAttribute('text-anchor', 'middle');
    distUnit.setAttribute('font-size', '22');
    distUnit.setAttribute('fill', '#5bc0de');
    distUnit.setAttribute('font-style', 'italic');
    distUnit.setAttribute('class', 'slide-in-1');
    distUnit.textContent = '(Mpc)';
    svg.appendChild(distUnit);

    // Redshift measurement box
    const zBox = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
    zBox.setAttribute('x', resultX - 100);
    zBox.setAttribute('y', 420);
    zBox.setAttribute('width', '200');
    zBox.setAttribute('height', '80');
    zBox.setAttribute('rx', '6');
    zBox.setAttribute('fill', 'none');
    zBox.setAttribute('stroke', '#ff9800');
    zBox.setAttribute('stroke-width', '2');
    zBox.setAttribute('class', 'slide-in-2');
    svg.appendChild(zBox);

    const zTitle = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    zTitle.setAttribute('x', resultX);
    zTitle.setAttribute('y', 440);
    zTitle.setAttribute('text-anchor', 'middle');
    zTitle.setAttribute('font-size', '22');
    zTitle.setAttribute('fill', '#ff9800');
    zTitle.setAttribute('font-weight', 'bold');
    zTitle.setAttribute('class', 'slide-in-2');
    zTitle.textContent = 'Redshift (z)';
    svg.appendChild(zTitle);

    const zValue = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    zValue.setAttribute('x', resultX);
    zValue.setAttribute('y', 470);
    zValue.setAttribute('text-anchor', 'middle');
    zValue.setAttribute('font-size', '22');
    zValue.setAttribute('fill', '#ffb74d');
    zValue.setAttribute('class', 'slide-in-2');
    zValue.textContent = 'from EM spectrum';
    svg.appendChild(zValue);

    const zUnit = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    zUnit.setAttribute('x', resultX);
    zUnit.setAttribute('y', 490);
    zUnit.setAttribute('text-anchor', 'middle');
    zUnit.setAttribute('font-size', '22');
    zUnit.setAttribute('fill', '#ffb74d');
    zUnit.setAttribute('font-style', 'italic');
    zUnit.setAttribute('class', 'slide-in-2');
    zUnit.textContent = '(spectroscopy)';
    svg.appendChild(zUnit);

    // Arrow connecting to formula
    const arrowDown = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    arrowDown.setAttribute('d', `M ${resultX} 210 L ${resultX} 400`);
    arrowDown.setAttribute('stroke', '#9c27b0');
    arrowDown.setAttribute('stroke-width', '2');
    arrowDown.setAttribute('marker-end', 'url(#arrowhead)');
    arrowDown.style.stroke = '#9c27b0';
    arrowDown.setAttribute('class', 'slide-in-2');
    arrowDown.style.animationDelay = '2.5s';
    svg.appendChild(arrowDown);

    // Central equation: Luminosity distance formula rendered with MathJax
    // This equation relates the measured distance to redshift through H_0
    const equationLabel = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    equationLabel.setAttribute('x', 500);
    equationLabel.setAttribute('y', 300);
    equationLabel.setAttribute('text-anchor', 'middle');
    equationLabel.setAttribute('font-size', '22');
    equationLabel.setAttribute('fill', '#aaa');
    equationLabel.setAttribute('class', 'fade-in-sequence-3');
    equationLabel.textContent = 'Luminosity distance:';
    svg.appendChild(equationLabel);

    // Create a foreignObject to embed HTML with MathJax
    const foreignObject = document.createElementNS('http://www.w3.org/2000/svg', 'foreignObject');
    foreignObject.setAttribute('x', 250);
    foreignObject.setAttribute('y', 330);
    foreignObject.setAttribute('width', '500');
    foreignObject.setAttribute('height', '80');
    foreignObject.setAttribute('class', 'fade-in-sequence-3');
    
    const mathDiv = document.createElement('div');
    mathDiv.style.display = 'flex';
    mathDiv.style.justifyContent = 'center';
    mathDiv.style.alignItems = 'center';
    mathDiv.style.height = '100%';
    mathDiv.style.fontSize = '24px';
    mathDiv.innerHTML = `$$D_{L} = \\frac{c(1 + z)}{H_{0}}\\int_{0}^{z}\\frac{\\mathrm{d}z'}{E(z')}$$`;
    
    foreignObject.appendChild(mathDiv);
    svg.appendChild(foreignObject);
    
    // Trigger MathJax rendering for the newly added content
    if (window.MathJax) {
      MathJax.typesetPromise([mathDiv]).catch(err => console.log('MathJax error:', err));
    }

    return { svg };
  }

  // Initialize when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initStandardSirensDemo);
  } else {
    initStandardSirensDemo();
  }
})();
