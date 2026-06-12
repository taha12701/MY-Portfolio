 /* ===================== Loader ===================== */
    (function(){
      const fill = document.getElementById('loader-fill');
      const pct = document.getElementById('loader-pct');
      const loader = document.getElementById('loader');
      let p = 0;
      const interval = setInterval(()=>{
        p += Math.floor(Math.random()*12)+4;
        if(p>=100){ p=100; clearInterval(interval); }
        fill.style.width = p+'%';
        pct.textContent = p;
        if(p===100){
          setTimeout(()=>{ loader.classList.add('hide'); }, 350);
        }
      }, 130);
      window.addEventListener('load', ()=>{
        setTimeout(()=>{ loader.classList.add('hide'); }, 1800);
      });
    })();

    /* ===================== Custom cursor ===================== */
    (function(){
      const dot = document.getElementById('cursorDot');
      const ring = document.getElementById('cursorRing');
      let mx=0,my=0, rx=0, ry=0;
      window.addEventListener('mousemove', e=>{
        mx = e.clientX; my = e.clientY;
        dot.style.left = mx+'px'; dot.style.top = my+'px';
      });
      function loop(){
        rx += (mx-rx)*0.15; ry += (my-ry)*0.15;
        ring.style.left = rx+'px'; ring.style.top = ry+'px';
        requestAnimationFrame(loop);
      }
      loop();
      document.querySelectorAll('a, button, .tilt, input, textarea').forEach(el=>{
        el.addEventListener('mouseenter', ()=> ring.classList.add('active'));
        el.addEventListener('mouseleave', ()=> ring.classList.remove('active'));
      });
    })();

    /* ===================== Scroll progress + navbar ===================== */
    (function(){
      const bar = document.getElementById('scroll-progress');
      const nav = document.getElementById('navbar');
      window.addEventListener('scroll', ()=>{
        const h = document.documentElement;
        const scrolled = (h.scrollTop) / (h.scrollHeight - h.clientHeight) * 100;
        bar.style.width = scrolled+'%';
        if(h.scrollTop > 40){ nav.classList.add('glass','border-white/5'); }
        else { nav.classList.remove('glass','border-white/5'); }
      });
    })();

    /* ===================== Mobile menu ===================== */
    (function(){
      const btn = document.getElementById('menuBtn');
      const menu = document.getElementById('mobileMenu');
      const b1=document.getElementById('bar1'), b2=document.getElementById('bar2'), b3=document.getElementById('bar3');
      let open=false;
      btn.addEventListener('click', ()=>{
        open = !open;
        if(open){
          menu.classList.remove('opacity-0','pointer-events-none');
          b1.style.transform='translateY(6px) rotate(45deg)';
          b2.style.opacity='0';
          b3.style.transform='translateY(-6px) rotate(-45deg)';
        } else {
          menu.classList.add('opacity-0','pointer-events-none');
          b1.style.transform=''; b2.style.opacity='1'; b3.style.transform='';
        }
      });
      document.querySelectorAll('.mobile-link').forEach(l=>l.addEventListener('click', ()=>{
        open=false;
        menu.classList.add('opacity-0','pointer-events-none');
        b1.style.transform=''; b2.style.opacity='1'; b3.style.transform='';
      }));
    })();

    /* ===================== Reveal on scroll ===================== */
    (function(){
      const items = document.querySelectorAll('.reveal');
      const obs = new IntersectionObserver((entries)=>{
        entries.forEach(e=>{
          if(e.isIntersecting){ e.target.classList.add('in'); obs.unobserve(e.target); }
        });
      }, {threshold:0.15});
      items.forEach(i=>obs.observe(i));
    })();

    /* ===================== Typewriter roles ===================== */
    (function(){
      const roles = ['Full Stack Developer','Frontend Engineer','UI/UX Enthusiast','Problem Solver'];
      const el = document.getElementById('roleText');
      let ri=0, ci=0, deleting=false;
      function tick(){
        const word = roles[ri];
        if(!deleting){
          ci++;
          el.textContent = word.slice(0,ci);
          if(ci===word.length){ deleting=true; setTimeout(tick, 1400); return; }
        } else {
          ci--;
          el.textContent = word.slice(0,ci);
          if(ci===0){ deleting=false; ri=(ri+1)%roles.length; }
        }
        setTimeout(tick, deleting ? 35 : 65);
      }
      tick();
    })();

    /* ===================== Counters ===================== */
    (function(){
      const counters = document.querySelectorAll('.counter');
      const obs = new IntersectionObserver((entries)=>{
        entries.forEach(e=>{
          if(e.isIntersecting){
            const el = e.target;
            const target = parseInt(el.dataset.target,10);
            let cur = 0;
            const step = Math.max(1, Math.round(target/60));
            const iv = setInterval(()=>{
              cur += step;
              if(cur>=target){ cur=target; clearInterval(iv); }
              el.textContent = cur;
            }, 25);
            obs.unobserve(el);
          }
        });
      }, {threshold:0.4});
      counters.forEach(c=>obs.observe(c));
    })();

    /* ===================== Skill bars ===================== */
    (function(){
      document.querySelectorAll('.skill-row').forEach(row=>{
        const name = row.dataset.skill;
        const pct = row.dataset.pct;
        row.innerHTML = `
          <div class="flex justify-between items-center mb-1.5">
            <span class="text-sm text-slate-200">${name}</span>
            <span class="font-mono text-xs text-slate-400 skill-pct">0%</span>
          </div>
          <div class="w-full h-1.5 rounded-full bg-white/5 overflow-hidden">
            <div class="skill-fill h-full rounded-full bg-gradient-to-r from-cyanx via-ebblue to-neonpurple" data-pct="${pct}"></div>
          </div>`;
      });
      const obs = new IntersectionObserver((entries)=>{
        entries.forEach(e=>{
          if(e.isIntersecting){
            const fill = e.target;
            const pct = fill.dataset.pct;
            fill.style.width = pct+'%';
            const label = fill.parentElement.previousElementSibling.querySelector('.skill-pct');
            let cur=0;
            const iv = setInterval(()=>{
              cur++;
              label.textContent = cur+'%';
              if(cur>=pct){ clearInterval(iv); }
            }, 1400/pct);
            obs.unobserve(fill);
          }
        });
      }, {threshold:0.3});
      document.querySelectorAll('.skill-fill').forEach(f=>obs.observe(f));
    })();

    /* ===================== Magnetic buttons ===================== */
    (function(){
      document.querySelectorAll('.magnetic').forEach(el=>{
        el.addEventListener('mousemove', (e)=>{
          const r = el.getBoundingClientRect();
          const x = e.clientX - r.left - r.width/2;
          const y = e.clientY - r.top - r.height/2;
          el.style.transform = `translate(${x*0.18}px, ${y*0.3}px)`;
        });
        el.addEventListener('mouseleave', ()=>{ el.style.transform = ''; });
      });
    })();

    /* ===================== Tilt cards ===================== */
    (function(){
      document.querySelectorAll('.tilt').forEach(card=>{
        card.addEventListener('mousemove', (e)=>{
          const r = card.getBoundingClientRect();
          const px = (e.clientX - r.left)/r.width - 0.5;
          const py = (e.clientY - r.top)/r.height - 0.5;
          card.style.transform = `perspective(800px) rotateY(${px*8}deg) rotateX(${-py*8}deg) translateY(-4px)`;
        });
        card.addEventListener('mouseleave', ()=>{ card.style.transform = ''; });
      });
    })();

    /* ===================== Testimonial carousel ===================== */
    (function(){
      const slides = document.querySelectorAll('.t-slide');
      const dotsWrap = document.getElementById('tDots');
      let idx = 0;
      slides.forEach((_,i)=>{
        const d = document.createElement('button');
        d.className = 'w-2.5 h-2.5 rounded-full transition-colors '+(i===0?'bg-cyanx':'bg-white/20');
        d.addEventListener('click', ()=>{ idx=i; render(); });
        dotsWrap.appendChild(d);
      });
      function render(){
        slides.forEach((s,i)=> s.classList.toggle('active', i===idx));
        [...dotsWrap.children].forEach((d,i)=> d.className = 'w-2.5 h-2.5 rounded-full transition-colors '+(i===idx?'bg-cyanx':'bg-white/20'));
      }
      document.getElementById('tPrev').addEventListener('click', ()=>{ idx=(idx-1+slides.length)%slides.length; render(); });
      document.getElementById('tNext').addEventListener('click', ()=>{ idx=(idx+1)%slides.length; render(); });
      setInterval(()=>{ idx=(idx+1)%slides.length; render(); }, 6000);
    })();

    /* ===================== Contact form ===================== */
    (function(){
      const form = document.getElementById('contactForm');
      const submitBtn = document.getElementById('submitBtn');
      const submitLabel = document.getElementById('submitLabel');
      const success = document.getElementById('successMsg');

      form.addEventListener('submit', (e)=>{
        e.preventDefault();
        let valid = true;
        ['name','email','message'].forEach(id=>{
          const input = document.getElementById(id);
          const err = input.parentElement.querySelector('.error-msg');
          let ok = input.value.trim().length > (id==='message'?5:1);
          if(id==='email'){ ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value.trim()); }
          if(!ok){ err.classList.remove('hidden'); input.style.borderColor = '#EC4899'; valid=false; }
          else { err.classList.add('hidden'); input.style.borderColor = ''; }
        });
        if(!valid) return;

        submitLabel.textContent = 'Sending...';
        submitBtn.disabled = true;

        setTimeout(()=>{
          const name = document.getElementById('name').value;
          const email = document.getElementById('email').value;
          const message = document.getElementById('message').value;
          const subject = encodeURIComponent('Portfolio Contact from '+name);
          const body = encodeURIComponent(message + '\n\nFrom: '+name+' ('+email+')');
          success.classList.remove('hidden');
          submitLabel.textContent = 'Send Message';
          submitBtn.disabled = false;
          window.location.href = `mailto:s.tahaahmed23@gmail.com?subject=${subject}&body=${body}`;
          form.reset();
          setTimeout(()=> success.classList.add('hidden'), 5000);
        }, 900);
      });
    })();

    /* ===================== Three.js hero scene ===================== */
    (function(){
      const canvas = document.getElementById('hero-canvas');
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(60, window.innerWidth/window.innerHeight, 0.1, 1000);
      camera.position.z = 6;

      const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

      // Wireframe icosahedron (signature shape)
      const geo = new THREE.IcosahedronGeometry(2.3, 1);
      const wireGeo = new THREE.WireframeGeometry(geo);
      const wireMat = new THREE.LineBasicMaterial({ color: 0x8B5CF6, transparent:true, opacity:0.35 });
      const wire = new THREE.LineSegments(wireGeo, wireMat);
      scene.add(wire);

      const geo2 = new THREE.IcosahedronGeometry(2.9, 1);
      const wireGeo2 = new THREE.WireframeGeometry(geo2);
      const wireMat2 = new THREE.LineBasicMaterial({ color: 0x06B6D4, transparent:true, opacity:0.18 });
      const wire2 = new THREE.LineSegments(wireGeo2, wireMat2);
      scene.add(wire2);

      // Particle field
      const particleCount = 500;
      const positions = new Float32Array(particleCount*3);
      for(let i=0;i<particleCount;i++){
        positions[i*3] = (Math.random()-0.5)*16;
        positions[i*3+1] = (Math.random()-0.5)*10;
        positions[i*3+2] = (Math.random()-0.5)*10;
      }
      const pGeo = new THREE.BufferGeometry();
      pGeo.setAttribute('position', new THREE.BufferAttribute(positions,3));
      const pMat = new THREE.PointsMaterial({ color:0x3B82F6, size:0.03, transparent:true, opacity:0.6, blending:THREE.AdditiveBlending });
      const points = new THREE.Points(pGeo, pMat);
      scene.add(points);

      let mouseX=0, mouseY=0;
      window.addEventListener('mousemove', (e)=>{
        mouseX = (e.clientX/window.innerWidth - 0.5);
        mouseY = (e.clientY/window.innerHeight - 0.5);
      });

      window.addEventListener('resize', ()=>{
        camera.aspect = window.innerWidth/window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
      });

      function animate(){
        requestAnimationFrame(animate);
        wire.rotation.x += 0.0012;
        wire.rotation.y += 0.0018;
        wire2.rotation.x -= 0.0008;
        wire2.rotation.y -= 0.0012;
        points.rotation.y += 0.0004;

        camera.position.x += (mouseX*1.5 - camera.position.x) * 0.03;
        camera.position.y += (-mouseY*1.5 - camera.position.y) * 0.03;
        camera.lookAt(scene.position);

        renderer.render(scene, camera);
      }
      animate();
    })();