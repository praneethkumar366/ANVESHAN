/* ============================================================
   Anveshan — Interactive 3D Scene Engine
   Three.js WebGL Particle Constellation & Geometric Node Field
   with Procedural 3D Canvas Fallback (Works 100% Offline)
   ============================================================ */

(function () {
  function init3DHero() {
    const canvas = document.getElementById("heroCanvas");
    if (!canvas) return;

    // Check if Three.js is loaded globally
    if (typeof THREE !== "undefined") {
      initThreeJsScene(canvas);
    } else {
      initProceduralCanvas3D(canvas);
    }
  }

  /* ---------------- 1. THREE.JS WEBGL RENDERER ---------------- */
  function initThreeJsScene(canvas) {
    const container = canvas.parentElement;
    let width = container.clientWidth || window.innerWidth;
    let height = container.clientHeight || 480;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(55, width / height, 0.1, 1000);
    camera.position.z = 26;

    const renderer = new THREE.WebGLRenderer({
      canvas: canvas,
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // Outer Particle Constellation
    const particleCount = 140;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    const color1 = new THREE.Color(0x4cc9c0); // Teal
    const color2 = new THREE.Color(0xf2b705); // Gold
    const color3 = new THREE.Color(0x8b5cf6); // Indigo

    for (let i = 0; i < particleCount; i++) {
      const radius = 10 + Math.random() * 14;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 2 - 1);

      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = radius * Math.cos(phi);

      const mixChoice = Math.random();
      const c = mixChoice < 0.45 ? color1 : mixChoice < 0.85 ? color2 : color3;
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    const pMaterial = new THREE.PointsMaterial({
      size: 0.35,
      vertexColors: true,
      transparent: true,
      opacity: 0.85,
    });

    const particles = new THREE.Points(geometry, pMaterial);
    scene.add(particles);

    // Central Wireframe Polyhedron
    const polyGeo = new THREE.IcosahedronGeometry(7, 1);
    const polyMat = new THREE.MeshBasicMaterial({
      color: 0x4cc9c0,
      wireframe: true,
      transparent: true,
      opacity: 0.18,
    });
    const polyMesh = new THREE.Mesh(polyGeo, polyMat);
    scene.add(polyMesh);

    // Inner Solid Rotating Core
    const coreGeo = new THREE.OctahedronGeometry(4, 0);
    const coreMat = new THREE.MeshBasicMaterial({
      color: 0xf2b705,
      wireframe: true,
      transparent: true,
      opacity: 0.32,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    scene.add(coreMesh);

    // Mouse Tracking with smooth easing
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    window.addEventListener("mousemove", (e) => {
      const halfW = window.innerWidth / 2;
      const halfH = window.innerHeight / 2;
      targetX = (e.clientX - halfW) * 0.0008;
      targetY = (e.clientY - halfH) * 0.0008;
    });

    function onResize() {
      width = container.clientWidth || window.innerWidth;
      height = container.clientHeight || 480;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    }
    window.addEventListener("resize", onResize);

    // Render loop
    let clock = 0;
    function animate() {
      requestAnimationFrame(animate);
      clock += 0.006;

      mouseX += (targetX - mouseX) * 0.05;
      mouseY += (targetY - mouseY) * 0.05;

      particles.rotation.y = clock * 0.4 + mouseX * 2;
      particles.rotation.x = clock * 0.2 + mouseY * 2;

      polyMesh.rotation.y = -clock * 0.5 + mouseX;
      polyMesh.rotation.x = clock * 0.3 + mouseY;

      coreMesh.rotation.y = clock * 0.8;
      coreMesh.rotation.z = clock * 0.4;

      renderer.render(scene, camera);
    }
    animate();
  }

  /* ---------------- 2. PROCEDURAL 3D CANVAS FALLBACK ---------------- */
  function initProceduralCanvas3D(canvas) {
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const container = canvas.parentElement;
    let width = (canvas.width = container.clientWidth || window.innerWidth);
    let height = (canvas.height = container.clientHeight || 480);

    window.addEventListener("resize", () => {
      width = canvas.width = container.clientWidth || window.innerWidth;
      height = canvas.height = container.clientHeight || 480;
    });

    // Generate 3D nodes
    const NODE_COUNT = 70;
    const nodes = [];
    for (let i = 0; i < NODE_COUNT; i++) {
      nodes.push({
        x: (Math.random() - 0.5) * 600,
        y: (Math.random() - 0.5) * 450,
        z: (Math.random() - 0.5) * 500,
        color: Math.random() > 0.4 ? "rgba(76, 201, 192," : "rgba(242, 183, 5,",
        radius: 2 + Math.random() * 2.5,
      });
    }

    let rotX = 0;
    let rotY = 0;
    let targetRotX = 0;
    let targetRotY = 0;

    window.addEventListener("mousemove", (e) => {
      targetRotY = ((e.clientX / window.innerWidth) - 0.5) * 0.8;
      targetRotX = ((e.clientY / window.innerHeight) - 0.5) * 0.8;
    });

    function draw() {
      ctx.clearRect(0, 0, width, height);

      rotY += (targetRotY - rotY) * 0.05 + 0.002;
      rotX += (targetRotX - rotX) * 0.05;

      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);

      const fov = 450;
      const projected = [];

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];

        // 3D rotation Y
        let x1 = n.x * cosY - n.z * sinY;
        let z1 = n.z * cosY + n.x * sinY;

        // 3D rotation X
        let y2 = n.y * cosX - z1 * sinX;
        let z2 = z1 * cosX + n.y * sinX;

        // Perspective projection
        const scale = fov / (fov + z2 + 300);
        const px = x1 * scale + width / 2;
        const py = y2 * scale + height / 2;

        projected.push({ x: px, y: py, scale, node: n, z: z2 });
      }

      // Draw connections
      for (let i = 0; i < projected.length; i++) {
        for (let j = i + 1; j < projected.length; j++) {
          const p1 = projected[i];
          const p2 = projected[j];
          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 90) {
            const alpha = (1 - dist / 90) * 0.22 * Math.min(p1.scale, p2.scale);
            ctx.strokeStyle = `rgba(76, 201, 192, ${alpha})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }
      }

      // Draw nodes
      for (let i = 0; i < projected.length; i++) {
        const p = projected[i];
        const r = Math.max(1, p.node.radius * p.scale);
        const alpha = Math.min(1, Math.max(0.2, p.scale * 0.9));

        ctx.fillStyle = `${p.node.color} ${alpha})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
        ctx.fill();
      }

      requestAnimationFrame(draw);
    }

    draw();
  }

  // Initialize on page load
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init3DHero);
  } else {
    init3DHero();
  }
})();
