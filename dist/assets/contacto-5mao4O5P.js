import"./mobile-menu-CXj-MGXt.js";import{i}from"./shared-kRNxvCTi.js";i();const e=document.getElementById("contactForm");e&&e.addEventListener("submit",o=>{o.preventDefault();const t=[...new FormData(e)].map(([n,a])=>`${n}: ${a}`).join(`
`);window.location.href=`mailto:hola@birza.ar?subject=${encodeURIComponent("Consulta desde la web")}&body=${encodeURIComponent(t)}`});
