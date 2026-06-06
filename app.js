/* ==========================================================================
   Demon X — Interactive Application Logic
   ========================================================================== */

function initApp() {
  
  // --- CONFIGURATION & STATES ---
  const totalFrames = 210;
  const preloadedImages = [];
  let loadedCount = 0;
  
  // Scroll animation state
  let targetFrame = 0;
  let currentFrame = 0;
  const easing = 0.085; // Easing factor for smooth lerped scrubbing
  
  // Canvas references
  const canvas = document.getElementById('hero-canvas');
  const ctx = canvas.getContext('2d');
  
  // Scroll and layout references
  const heroSection = document.getElementById('overview');
  
  // --- PRELOAD SYSTEM LOG MESSAGES ---
  const logMessages = [
    { percent: 5, text: "INITIATING DEMON X CORE BOOT SEQUENCE...", type: "info" },
    { percent: 12, text: "PRELOADING 3D GRAPHICAL SEQUENCE...", type: "info" },
    { percent: 25, text: "MAPPING SYSTEM VOLTAGES & OPTIMIZING POWER STREAMS...", type: "info" },
    { percent: 40, text: "INTEL CORE i9 HYBRID CACHE ALIGNMENT... [ OK ]", type: "ok" },
    { percent: 55, text: "CALIBRATING TACTICAL MONITOR THERMALS...", type: "info" },
    { percent: 70, text: "SEALING HYPERCHAMBER FLOW PRESSURE CHANNELS...", type: "info" },
    { percent: 80, text: "MAX OVERCLOCK PROFILE STABILIZED... 175W TGP SECURE [ OK ]", type: "ok" },
    { percent: 90, text: "NVIDIA RTX 4090 TENSOR CORES SPEEDWAYS ENGAGED... [ OK ]", type: "ok" },
    { percent: 98, text: "FINALIZING CORE SYSTEM SHADERS AND BUFFERS...", type: "info" },
    { percent: 100, text: "SYSTEM STABLE: DEMON X STANDS READY.", type: "ok" }
  ];
  let currentLogIdx = 0;

  // --- 1. PRELOAD IMAGES ---
  function startPreloading() {
    const loaderLog = document.getElementById('loader-log');
    const percentDisplay = document.querySelector('.loader-percentage');
    const circle = document.querySelector('.progress-ring-circle');
    
    // Circle circumference logic (r=72 => 2 * PI * 72 = 452.38)
    const circumference = 2 * Math.PI * 72;
    
    for (let i = 1; i <= totalFrames; i++) {
      const img = new Image();
      // Format number to 3-digit string (001, 010, 210)
      const frameStr = String(i).padStart(3, '0');
      img.src = `frames/ezgif-frame-${frameStr}.jpg`;
      
      img.onload = () => {
        loadedCount++;
        const percentVal = Math.floor((loadedCount / totalFrames) * 100);
        
        // Update percentages and circle loader
        if (percentDisplay) percentDisplay.textContent = `${percentVal.toString().padStart(2, '0')}%`;
        if (circle) {
          const offset = circumference - (percentVal / 100) * circumference;
          circle.style.strokeDashoffset = offset;
        }
        
        // Print terminal style logs based on percentage
        while (currentLogIdx < logMessages.length && percentVal >= logMessages[currentLogIdx].percent) {
          const log = logMessages[currentLogIdx];
          const span = document.createElement('span');
          span.className = log.type;
          span.textContent = `> ${log.text}`;
          if (loaderLog) {
            loaderLog.appendChild(span);
            loaderLog.scrollTop = loaderLog.scrollHeight;
          }
          currentLogIdx++;
        }
        
        // When done preloading
        if (loadedCount === totalFrames) {
          setTimeout(completeBootSequence, 600);
        }
      };
      
      img.onerror = () => {
        console.error(`Failed to load frame: ${img.src}`);
        loadedCount++;
      };
      
      preloadedImages.push(img);
    }
  }

  function completeBootSequence() {
    const preloader = document.getElementById('preloader');
    if (preloader) preloader.classList.add('fade-out');
    
    // Unlock main scrolling
    document.body.style.overflowY = 'auto';
    
    // Set initial canvas dimension and draw first frame
    resizeCanvas();
    drawFrame(0);
    
    // Start animation loop
    requestAnimationFrame(animationLoop);
  }

  // --- 2. CANVAS ASPECT RATIO DRAW & RESIZING ---
  function resizeCanvas() {
    if (!canvas) return;
    
    const rect = canvas.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    
    ctx.scale(dpr, dpr);
    
    drawFrame(Math.round(currentFrame));
  }

  function drawFrame(index) {
    const img = preloadedImages[index];
    if (!img) return;
    
    const canvasWidth = canvas.width / (window.devicePixelRatio || 1);
    const canvasHeight = canvas.height / (window.devicePixelRatio || 1);
    
    const imgWidth = img.naturalWidth;
    const imgHeight = img.naturalHeight;
    
    // Contain scale calculation
    const ratio = Math.min(canvasWidth / imgWidth, canvasHeight / imgHeight);
    
    const newWidth = imgWidth * ratio;
    const newHeight = imgHeight * ratio;
    
    const x = (canvasWidth - newWidth) / 2;
    const y = (canvasHeight - newHeight) / 2;
    
    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, canvasWidth, canvasHeight);
    ctx.drawImage(img, x, y, newWidth, newHeight);
  }

  window.addEventListener('resize', resizeCanvas);

  // --- 3. SCROLL MAPPING & LERP (ANIMATION LOOP) ---
  window.addEventListener('scroll', () => {
    if (loadedCount < totalFrames) return;
    
    const rect = heroSection.getBoundingClientRect();
    const scrollTop = -rect.top;
    const scrollHeight = rect.height - window.innerHeight;
    
    const progress = Math.max(0, Math.min(1, scrollTop / scrollHeight));
    targetFrame = progress * (totalFrames - 1);
  });

  function animationLoop() {
    const diff = targetFrame - currentFrame;
    
    if (Math.abs(diff) > 0.005) {
      currentFrame += diff * easing;
      currentFrame = Math.max(0, Math.min(totalFrames - 1, currentFrame));
      drawFrame(Math.round(currentFrame));
    }
    
    requestAnimationFrame(animationLoop);
  }

  // --- 4. INTERACTIVE SPEC SELECTOR TAB CONTROLLER ---
  const specData = {
    cpu: {
      title: "Intel® Core™ i9-14900HX",
      desc: "Unleash supreme hybrid performance with Intel's 14th Gen architecture, distributing tasks intelligently across 24 cores for record-breaking frames.",
      table: [
        { label: "Architecture", value: "Raptor Lake Refresh (10nm)" },
        { label: "Cores / Threads", value: "24 Cores (8 P-Cores / 16 E-Cores) | 32 Threads" },
        { label: "Clock Speed", value: "2.2 GHz Base | 5.8 GHz Max Turbo" },
        { label: "L3 Cache", value: "36 MB" }
      ],
      visualHTML: `
        <div class="processor-chip-art">
          <div class="chip-core">Intel i9</div>
          <div class="chip-glowing-ring"></div>
          <div class="chip-pin-lines"></div>
        </div>
      `
    },
    gpu: {
      title: "NVIDIA® GeForce RTX™ 4090",
      desc: "Designed on the hyper-efficient Ada Lovelace architecture to power real-time Ray Tracing and DLSS 3 frame-generation at absolute maximum limits.",
      table: [
        { label: "Architecture", value: "Ada Lovelace (4nm)" },
        { label: "VRAM Size", value: "16 GB GDDR6" },
        { label: "Boost Clock", value: "2040 MHz" },
        { label: "Max Graphics Power", value: "175W TGP" }
      ],
      visualHTML: `
        <div class="processor-chip-art" style="background: radial-gradient(circle, #0f2b3f 20%, #050e14 100%); border-color: #1a3c4f;">
          <div class="chip-core">RTX 4090</div>
          <div class="chip-glowing-ring" style="border-color: rgba(0, 240, 255, 0.4); animation-duration: 12s;"></div>
          <div class="chip-pin-lines" style="background-image: conic-gradient(from 0deg, transparent 40%, var(--color-cyan-glow) 50%, transparent 60%);"></div>
        </div>
      `
    },
    thermal: {
      title: "Dual Fan Hyperchamber cooling",
      desc: "Seals airflow using double opposed rotation cooling blowers, channelizing ambient temperature to extract up to 175W graphics TDP overhead.",
      table: [
        { label: "Thermal Overhead", value: "Up to 175W TGP" },
        { label: "Cooling Fan Count", value: "Dual Hyperfans (90mm)" },
        { label: "Heatpipe Structure", value: "4x Advanced Copper Pipes" },
        { label: "Acoustics profile", value: "Under 44 dB (Max Dominance)" }
      ],
      visualHTML: `
        <div class="processor-chip-art" style="background: radial-gradient(circle, #102b2f 20%, #050e0f 100%); border-color: #1a3c3f;">
          <div class="chip-core">HYPERFAN</div>
          <div class="chip-glowing-ring" style="border-color: rgba(0, 240, 255, 0.3); border-style: dotted;"></div>
          <div class="chip-pin-lines" style="animation-direction: reverse; animation-duration: 8s;"></div>
        </div>
      `
    },
    display: {
      title: "16.0\" QHD+ IPS Gaming Panel",
      desc: "Play games at lightning-fast 240Hz response rates with hardware-backed G-Sync visual alignment, color accuracy, and high brightness.",
      table: [
        { label: "Resolution", value: "2560 x 1600 (16:10 aspect ratio)" },
        { label: "Refresh Rate", value: "240 Hz" },
        { label: "Brightness & Color", value: "500 nits | 100% DCI-P3" },
        { label: "Sync Support", value: "NVIDIA® G-SYNC® / Advanced Optimus" }
      ],
      visualHTML: `
        <div class="processor-chip-art" style="background: radial-gradient(circle, #0f2c2b 20%, #050f0e 100%); border-color: #1a413f;">
          <div class="chip-core" style="color: #00ffcc; border-color: #00ffcc; box-shadow: 0 0 20px rgba(0, 255, 204, 0.3);">240Hz IPS</div>
          <div class="chip-glowing-ring" style="border-color: rgba(0, 255, 204, 0.3);"></div>
          <div class="chip-pin-lines" style="background-image: conic-gradient(from 0deg, transparent 40%, rgba(0, 255, 204, 0.2) 50%, transparent 60%);"></div>
        </div>
      `
    }
  };

  const specTabButtons = document.querySelectorAll('.spec-tab-btn');
  const specDisplayBox = document.getElementById('spec-box');

  if (specTabButtons && specDisplayBox) {
    specTabButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        specTabButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        const key = btn.dataset.spec;
        const data = specData[key];
        if (!data) return;

        specDisplayBox.style.opacity = '0';
        specDisplayBox.style.transform = 'translateY(10px)';
        
        setTimeout(() => {
          const tableRows = data.table.map(row => `
            <tr>
              <td>${row.label}</td>
              <td>${row.value}</td>
            </tr>
          `).join('');

          specDisplayBox.innerHTML = `
            <div class="spec-detail-grid">
              <div class="spec-detail-info">
                <h3>${data.title}</h3>
                <p class="spec-detail-desc">${data.desc}</p>
                <table class="spec-table">
                  ${tableRows}
                </table>
              </div>
              <div class="spec-detail-visual">
                ${data.visualHTML}
              </div>
            </div>
          `;
          
          specDisplayBox.style.opacity = '1';
          specDisplayBox.style.transform = 'translateY(0)';
        }, 300);
      });
    });

    specDisplayBox.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
  }

  // --- 5. MOBILE NAVIGATION MENU ---
  const navToggle = document.querySelector('.mobile-nav-toggle');
  const navMenu = document.querySelector('.nav');

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      navToggle.classList.toggle('active');
      navMenu.classList.toggle('active');
      
      if (navMenu.classList.contains('active')) {
        document.body.style.overflowY = 'hidden';
        navToggle.querySelectorAll('span')[0].style.transform = 'translateY(8px) rotate(45deg)';
        navToggle.querySelectorAll('span')[1].style.opacity = '0';
        navToggle.querySelectorAll('span')[2].style.transform = 'translateY(-8px) rotate(-45deg)';
      } else {
        document.body.style.overflowY = 'auto';
        navToggle.querySelectorAll('span')[0].style.transform = 'none';
        navToggle.querySelectorAll('span')[1].style.opacity = '1';
        navToggle.querySelectorAll('span')[2].style.transform = 'none';
      }
    });

    document.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        if (navMenu.classList.contains('active')) {
          navToggle.click();
        }
      });
    });
  }

  // Newsletter Form action
  const newsForm = document.getElementById('newsletter-form');
  if (newsForm) {
    newsForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = newsForm.querySelector('button');
      btn.innerHTML = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#00f0ff" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>`;
      newsForm.querySelector('input').value = "";
      newsForm.querySelector('input').disabled = true;
      newsForm.querySelector('input').placeholder = "Subscribed successfully!";
    });
  }

  // --- INIT BOOT SYSTEM ---
  startPreloading();
}

// Bulletproof execution trigger checking DOM State
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}
