
window.__CAPS = [[1, "Cap. 01 · Caja de regalo con moño", "Caja de regalo con moño", "01 - Caja de regalo con moño.pdf"], [2, "Cap. 02 · Maceta con tulipanes", "Maceta con tulipanes", "02 - Maceta con tulipanes.pdf"], [3, "Cap. 03 · Camioncito volquete", "Camioncito volquete", "03 - Camioncito volquete.pdf"], [4, "Cap. 04 · Tren de colores", "Tren de colores", "04 - Tren de colores.pdf"], [5, "Cap. 05 · Cochecito de bebé", "Cochecito de bebé", "05 - Cochecito de bebé.pdf"], [6, "Cap. 06 · Jirafa", "Jirafa", "06 - Jirafa.pdf"], [7, "Cap. 07 · Tetera con tacitas", "Tetera con tacitas", "07 - Tetera con tacitas.pdf"], [8, "Cap. 08 · Osito sentado", "Osito sentado", "08 - Osito sentado.pdf"], [9, "Cap. 09 · Elefantito", "Elefantito", "09 - Elefantito.pdf"], [10, "Cap. 10 · Barco pirata", "Barco pirata", "10 - Barco pirata.pdf"], [11, "Cap. 11 · Casita de jardín con rosas", "Casita de jardín con rosas", "11 - Casita de jardín con rosas.pdf"], [12, "Cap. 12 · Carrito de flores", "Carrito de flores", "12 - Carrito de flores.pdf"], [13, "Cap. 13 · Joyero con tapa de corazón", "Joyero con tapa de corazón", "13 - Joyero con tapa de corazón.pdf"], [14, "Cap. 14 · Castillo de colores", "Castillo de colores", "14 - Castillo de colores.pdf"], [15, "Cap. 15 · Casita de jengibre clásica", "Casita de jengibre clásica", "15 - Casita de jengibre clásica.pdf"], [16, "Cap. 16 · Camioneta de Papá Noel", "Camioneta de Papá Noel", "16 - Camioneta de Papá Noel.pdf"], [17, "Cap. 17 · Tren navideño", "Tren navideño", "17 - Tren navideño.pdf"], [18, "Cap. 18 · Reno de pie", "Reno de pie", "18 - Reno de pie.pdf"], [19, "Cap. 19 · Árbol de Navidad en cruz", "Árbol de Navidad en cruz", "19 - Árbol de Navidad en cruz.pdf"], [20, "Cap. 20 · Cabaña con chimenea", "Cabaña con chimenea", "20 - Cabaña con chimenea.pdf"], [21, "Para terminar", "Para terminar", "21 - Para terminar.pdf"], [22, "Felicitaciones", "Felicitaciones", "22 - Felicitaciones.pdf"]];
window.__sleep = ms => new Promise(r => setTimeout(r, ms));
window.__wait = async (fn, ms=15000, step=250) => { const t0=Date.now(); while (Date.now()-t0<ms) { const v=fn(); if (v) return v; await window.__sleep(step);} return null; };
window.__btn = (txt, root=document) => [...root.querySelectorAll('button,[role=menuitem],[role=option],div[role=button],a')].find(b => (b.innerText||b.getAttribute('aria-label')||'').replace(/\s+/g,' ').trim() === txt);
window.__setVal = (el, v) => { const proto = el.tagName==='TEXTAREA'?HTMLTextAreaElement.prototype:HTMLInputElement.prototype; Object.getOwnPropertyDescriptor(proto,'value').set.call(el, v); ['input','keyup','change'].forEach(t=>el.dispatchEvent(new Event(t,{bubbles:true}))); };
window.__setIn = async (el, v) => { el.focus(); const set = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set; set.call(el,''); el.dispatchEvent(new InputEvent('input',{bubbles:true,inputType:'deleteContentBackward'})); await window.__sleep(200); set.call(el,v); el.dispatchEvent(new InputEvent('input',{bubbles:true,inputType:'insertText',data:v.slice(-1)})); el.dispatchEvent(new Event('change',{bubbles:true})); el.blur(); await window.__sleep(600); };
window.__cap = async (n) => { const a = await window.__modulo(n); if (!/modulo ok/.test(a)) return a; return a + ' || ' + await window.__clase(n); };
window.__modulo = async (n) => {
  const c = window.__CAPS.find(x=>x[0]===n); if(!c) return 'sin datos '+n;
  const [_, modulo, clase, archivo] = c;
  if ([...document.querySelectorAll('button[aria-label]')].some(b=>b.getAttribute('aria-label')==='Añadir contenido para módulo '+modulo)) return n+' modulo ok (ya existía)';
  const crear = window.__btn('Crear'); if(!crear) return 'no hay boton Crear'; crear.click();
  const cm = await window.__wait(()=>window.__btn('Crear módulo')); if(!cm) return 'no menu Crear módulo'; cm.click();
  const av = await window.__wait(()=>window.__btn('Avanzar')); if(!av) return 'no Avanzar'; av.click();
  const nm = await window.__wait(()=>document.querySelector('input[placeholder="Escribe el nombre del módulo..."]')); if(!nm) return 'no campo nombre modulo';
  await window.__setIn(nm, modulo);
  const cr = await window.__wait(()=>{const b=window.__btn('Crear módulo', document.querySelector('[role=dialog]')||document); return b && !b.disabled ? b : null;}); if(!cr) return 'no boton crear modulo activo';
  cr.click();
  const card = await window.__wait(()=>[...document.querySelectorAll('button[aria-label]')].find(b=>b.getAttribute('aria-label')==='Añadir contenido para módulo '+modulo)); if(!card) return 'modulo no aparecio';
  await window.__sleep(800); return n+' modulo ok';
};
window.__clase = async (n) => {
  const c = window.__CAPS.find(x=>x[0]===n); const [_, modulo, clase, archivo] = c; const log=[];
  const card = await window.__wait(()=>[...document.querySelectorAll('button[aria-label]')].find(b=>b.getAttribute('aria-label')==='Añadir contenido para módulo '+modulo)); if(!card) return 'sin modulo '+modulo;
  { let p=card; for(let j=0;j<8&&p.parentElement;j++){ p=p.parentElement; if(/contenidos?/.test(p.innerText||'') && (p.innerText||'').includes(modulo)) break; } if (/1 contenido/.test((p.innerText||'').replace(/\s+/g,' '))) return n+' '+modulo+' -> ya tiene contenido | publicado: true'; }
  card.click(); await window.__sleep(600);
  const cl = await window.__wait(()=>[...document.querySelectorAll('[role=menuitem]')].find(e=>/^Clase\s*Muestra contenidos/.test((e.innerText||'').replace(/\s+/g,' ').trim())));
  if(!cl) return 'no menu Clase'; cl.click();
  const ti = await window.__wait(()=>document.querySelector('input[placeholder="Escribe el título del contenido..."]')); if(!ti) return 'no titulo';
  await window.__setIn(ti, clase);
  const dlg = ti.closest('[role=dialog]') || document.body;
  const tool = await window.__wait(()=>dlg.querySelector('.redactor-toolbar a, .redactor-toolbar button, [class*=redactor-toolbar] a')); if(!tool) return 'no toolbar redactor';
  tool.click(); await window.__sleep(600);
  const ta = dlg.querySelector('textarea');
  const html = '<iframe src="https://repoproductoshmrt.github.io/ProductoGalletas3D/viewer.html?file='+encodeURI('Capitulos/'+archivo)+'" width="100%" height="100%" style="border:0;min-height:80vh" allowfullscreen></iframe>';
  window.__setVal(ta, html); await window.__sleep(400);
  tool.click(); await window.__sleep(1500);
  const edHtml = (dlg.querySelector('.redactor-editor')||{}).innerHTML||''; log.push('iframe en editor: '+(edHtml.includes('<iframe')));
  const ma = window.__btn('Material adicional', dlg); if(!ma) return 'no Material adicional'; ma.click(); await window.__sleep(800);
  const inp = await window.__wait(()=>[...dlg.querySelectorAll('input[type=file]')].find(i=>{let p=i; for(let j=0;j<4&&p.parentElement;j++)p=p.parentElement; return /^Archivos Añade hasta 10/.test(p.innerText.replace(/\s+/g,' ')) && !/Medios/.test(p.innerText);})); if(!inp) return 'no input de archivos';
  const r = await fetch('https://repoproductoshmrt.github.io/ProductoGalletas3D/Capitulos/'+encodeURIComponent(archivo)); if(!r.ok) return 'fetch '+r.status;
  const b = await r.blob(); const dt = new DataTransfer(); dt.items.add(new File([b], archivo, {type:'application/pdf'})); inp.files = dt.files; inp.dispatchEvent(new Event('change',{bubbles:true}));
  const ok = await window.__wait(()=>dlg.innerText.replace(/\s+/g,' ').includes(archivo) && !!window.__btn('Eliminar', dlg), 60000); await window.__sleep(4000); log.push('carga: '+!!ok);
  if(!ok) return log.join(' | ')+' | NO terminó la carga';
  await window.__sleep(800);
  const pub = window.__btn('Publicar', dlg); if(!pub) return log.join(' | ')+' | no boton Publicar'; pub.click();
  const done = await window.__wait(()=>/Contenido creado y publicado/.test(document.body.innerText), 30000); log.push('publicado: '+!!done);
  await window.__sleep(1500);
  return n+' '+modulo+' -> '+log.join(' | ');
};
'listo'
