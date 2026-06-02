(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))r(n);new MutationObserver(n=>{for(const a of n)if(a.type==="childList")for(const s of a.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&r(s)}).observe(document,{childList:!0,subtree:!0});function o(n){const a={};return n.integrity&&(a.integrity=n.integrity),n.referrerPolicy&&(a.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?a.credentials="include":n.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function r(n){if(n.ep)return;n.ep=!0;const a=o(n);fetch(n.href,a)}})();const g=[{id:"engage",name:"engageHub",textName:"Engage Hub",color:"#1E6FD9",tagline:"Procurement & Partner Engagement",description:"End-to-end commercial origination. Manage Purchase, Contract, and Bid engagements — one platform, one portal, all your vendors.",href:"/hubs/engage.html",future:!1},{id:"commercial",name:"commercialHub",textName:"Commercial Hub",color:"#1B6B8A",tagline:"Cost, Contracts & Commercial Management",description:"The financial backbone of every programme. From contract award through variations, certifications, and payments — every dirham tracked.",href:"/hubs/commercial.html",future:!1},{id:"controls",name:"controlsHub",textName:"Controls Hub",color:"#C2185B",tagline:"Controls, Risk & Scheduling",description:"Programme intelligence from ideation to completion. Master schedule above P6 and MSP with risk, resources, issues, and lessons learnt.",href:"/hubs/controls.html",future:!1},{id:"govern",name:"governHub",textName:"Govern Hub",color:"#7B4FD4",tagline:"Stage Gate & Governance Management",description:"Configurable capital project governance. Build stages, activities, and tasks to match how your organisation approves projects.",href:"/hubs/govern.html",future:!1},{id:"delivery",name:"deliveryHub",textName:"Delivery Hub",color:"#0891B2",tagline:"Design & Construction Delivery",description:"RFI management, submittals, transmittals, design review, BIM coordination, and structured handover in one Hub.",href:"/hubs/delivery.html",future:!1},{id:"vendor",name:"vendorHub",textName:"Vendor Hub",color:"#D4A017",tagline:"Vendor Management & Performance",description:"The external portal where vendors and partners register, prequalify, tender, query, invoice, and track payments.",href:"/hubs/vendor.html",future:!1},{id:"asset",name:"assetHub",textName:"Asset Hub",color:"#6B7280",tagline:"Asset Management",description:"From handover to full facility lifecycle. Assets, warranties, maintenance workflows, and FM integrations. Coming soon.",href:"/hubs/asset.html",future:!0}],te=[{name:"Collaboration Engine",description:"Templates, RACI, tasks, threads, approvals, and channel capture across WhatsApp, Email, and Microsoft Teams.",icon:"users"},{name:"Hubibi AI Assistant",description:"Your trusted colleague who never drops the ball. Templates, documents, meetings, tasks, and escalations.",icon:"sparkles"},{name:"Workflow Engine",description:"Configurable approvals, stage gate logic, delegation of authority, and automated escalation.",icon:"workflow"},{name:"Document Management Engine",description:"Cross-Hub search, versioning, and context linking to SharePoint, OneDrive, Google Drive, and Aconex.",icon:"document"},{name:"Forms Engine",description:"Custom forms for submittals, RFIs, inspection requests, and cost variations with structured review.",icon:"forms"},{name:"Reporting & Analytics Engine",description:"Live dashboards, Power BI integration, SSRS reports, and Hubibi-assisted interpretation.",icon:"chart"},{name:"Security & Admin Engine",description:"SSO, MFA, role-based access mirroring RACI, document-level security, and immutable audit trail.",icon:"shield"},{name:"Integration Engine",description:"ERP, scheduling, design tools, DocuSign, and communication channels in one connected layer.",icon:"puzzle"},{name:"Notification Engine",description:"Automated alerts, reminders, and escalations — role-aware, project-aware, and configurable.",icon:"bell"}],z=["Roshn","DAMAC","Al-Futtaim","Dubai Police","RAK Properties","Shaker Group"],P={engage:{features:["Purchase origination for goods and services","Contract origination for design, construction, and installation","Bid origination for land, property, and operating rights","Unified vendor portal through vendorHub","End-to-end engagement tracking and audit trail"],integrations:["Oracle","SAP","Microsoft Dynamics","DocuSign"]},commercial:{features:["Contract award through variations and certifications","Payment tracking and commitment visibility","Commercial reporting across programmes","Integration with engageHub and controlsHub","ERP-synchronised cost data"],integrations:["Oracle","SAP","Microsoft Dynamics"]},controls:{features:["Master schedule layer above P6 and MSP","Risk register and issue management","Resource management and allocation","Lessons learnt capture and reuse","Programme-level dashboards"],integrations:["Primavera P6","Microsoft Project","Power BI"]},govern:{features:["Configurable stages, sub-stages, and activities","Delegation of authority workflows","Stage gate approvals with full audit trail","Already live at Roshn (Saudi Arabia)","Matches your organisation’s governance model"],integrations:["Workflow Engine","DocuSign","SSO providers"]},delivery:{features:["RFI, submittal, and transmittal management","Inspection requests and design review","BIM coordination and model linking","Structured handover to assetHub","Autodesk Construction Cloud connectivity"],integrations:["Autodesk ACC","Bluebeam","Aconex"]},vendor:{features:["Vendor registration and prequalification","Tender response and query management","Invoicing and payment tracking","No access to internal systems required","Unlimited vendor accounts"],integrations:["engageHub","commercialHub","Notification Engine"]},asset:{features:["Structured handover from deliveryHub","Asset register and warranty tracking","Maintenance workflow management","FM platform integrations","Full lifecycle visibility"],integrations:["Coming soon"]}};let L=0;function S(e="hub"){return L+=1,`${e}-${L}`}function d({size:e=64,accent:t=null,variant:o="platform",showDot:r=!0,className:n=""}){const a=S("grad"),s=S("glow"),i=e,u=e*.866,m=i/2,w=u/2,H=i*.42,_=[];for(let k=0;k<6;k++){const A=(60*k-90)*Math.PI/180;_.push([m+H*Math.cos(A),w+H*Math.sin(A)])}const[C,p,E,B,h,c]=_,W=`M ${c[0]} ${c[1]} L ${C[0]} ${C[1]} L ${p[0]} ${p[1]}`,Y=`M ${p[0]} ${p[1]} L ${E[0]} ${E[1]}`,K=`M ${h[0]} ${h[1]} L ${c[0]} ${c[1]}`,U=`M ${B[0]} ${B[1]} L ${h[0]} ${h[1]}`,f=o==="hub"&&t,X=f?`stroke="${t}"`:`stroke="url(#${a})"`,$=f?`stroke="${t}" stroke-opacity="0.35"`:'stroke="rgba(255,255,255,0.22)"',J=f?"":`<defs>
      <linearGradient id="${a}" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#29AB87"/>
        <stop offset="100%" stop-color="#37BF61"/>
      </linearGradient>
      <filter id="${s}" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="2" result="b"/>
        <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
      </filter>
    </defs>`,Q=Math.max(2,e*.045),y=Math.max(1.2,e*.028),I=Math.max(3,e*.065),Z=c[0]+(h[0]-c[0])*.15,ee=c[1]+(h[1]-c[1])*.15+I*.3;return`<svg class="open-hex ${n}" width="${i}" height="${u}" viewBox="0 0 ${i} ${u}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    ${J}
    <g filter="${f?"":`url(#${s})`}">
      <path d="${W}" fill="none" ${X} stroke-width="${Q}" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="${Y}" fill="none" ${$} stroke-width="${y}" stroke-linecap="round"/>
      <path d="${U}" fill="none" ${$} stroke-width="${y}" stroke-linecap="round"/>
      <path d="${K}" fill="none" ${$} stroke-width="${y}" stroke-linecap="round"/>
    </g>
    ${r?`<circle cx="${Z}" cy="${ee}" r="${I}" fill="#F0C030"/>`:""}
  </svg>`}const D={users:'<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',sparkles:'<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 3v3m0 12v3M3 12h3m12 0h3"/><circle cx="12" cy="12" r="4"/></svg>',workflow:'<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="6" cy="6" r="3"/><circle cx="18" cy="6" r="3"/><circle cx="12" cy="18" r="3"/><path d="M8.5 8.5 10 12m4-4 1.5 3.5M9 15h6"/></svg>',document:'<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/></svg>',forms:'<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>',chart:'<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M18 20V10M12 20V4M6 20v-6"/></svg>',shield:'<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',puzzle:'<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M20 7h-3a2 2 0 0 1-2-2V2M9 2v3a2 2 0 0 1-2 2H2m0 8h3a2 2 0 0 1 2 2v3m8-3v3a2 2 0 0 1-2 2h-3"/></svg>',bell:'<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>'};function ne(e){return D[e]||D.sparkles}function V(){return window.location.pathname.includes("/hubs/")?"..":"."}function l(e,t){if(e.startsWith("http")||e.startsWith("#"))return e;const o=e.replace(/^\//,"");return`${t}/${o}`.replace(/\/\.\//g,"/").replace(/([^:]\/)\/+/g,"$1")}function oe(e=""){const t=V(),o=g.map(s=>`<li><a href="${l(s.href.replace(/^\//,""),t)}">${s.textName}</a></li>`).join(""),n=[{href:"index.html",label:"Home",key:"home"},{href:"platform.html",label:"Platform",key:"platform"},{key:"hubs",label:"Hubs",dropdown:o},{href:"hubibi.html",label:"Hubibi",key:"hubibi"},{href:"clients.html",label:"Clients",key:"clients"},{href:"about.html",label:"About",key:"about"}].map(s=>{if(s.dropdown)return`<li class="nav-dropdown">
          <a href="#" class="${e==="hubs"?"active":""}" data-dropdown>${s.label} ▾</a>
          <ul class="nav-dropdown-menu">${s.dropdown}</ul>
        </li>`;const i=e===s.key?" active":"";return`<li><a href="${l(s.href,t)}" class="${i.trim()}">${s.label}</a></li>`}).join(""),a=d({size:40,variant:"platform",showDot:!0});return`
    <header class="site-header" id="site-header">
      <div class="container nav-inner">
        <a href="${l("index.html",t)}" class="nav-logo" aria-label="theHub home">
          <span class="nav-logo__hex">${a}</span>
          <span><span class="logo-t">t</span>heHub</span>
        </a>
        <button class="nav-toggle" type="button" aria-label="Open menu" aria-expanded="false" id="nav-toggle">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 12h18M3 6h18M3 18h18"/></svg>
        </button>
        <nav class="nav-links-wrap" id="nav-menu" aria-label="Main">
          <ul class="nav-links">
            ${n}
            <li class="nav-cta"><a href="${l("contact.html",t)}" class="btn btn-primary btn-glow">Request Demo</a></li>
          </ul>
        </nav>
      </div>
    </header>
  `}function ae(){const e=V(),t=g.slice(0,4).map(n=>`<li><a href="${l(n.href.replace(/^\//,""),e)}">${n.textName}</a></li>`).join(""),o=g.slice(4).map(n=>`<li><a href="${l(n.href.replace(/^\//,""),e)}">${n.textName}</a></li>`).join(""),r=d({size:36,variant:"platform",showDot:!0});return`
    <footer class="site-footer">
      <div class="container">
        <div class="footer-grid">
          <div class="footer-brand">
            <a href="${l("index.html",e)}" class="nav-logo">
              <span class="nav-logo__hex">${r}</span>
              <span><span class="logo-t">t</span>heHub</span>
            </a>
            <p>AI-native project management for construction and real estate. <em style="color:var(--teal);font-style:italic">Project Management. Intelligently.</em></p>
          </div>
          <div class="footer-col">
            <h4>Platform</h4>
            <ul>
              <li><a href="${l("platform.html",e)}">Architecture</a></li>
              <li><a href="${l("hubibi.html",e)}">Hubibi AI</a></li>
              <li><a href="${l("clients.html",e)}">Clients</a></li>
              <li><a href="${l("contact.html",e)}">Request Demo</a></li>
            </ul>
          </div>
          <div class="footer-col">
            <h4>Business Hubs</h4>
            <ul>${t}</ul>
          </div>
          <div class="footer-col">
            <h4>More Hubs</h4>
            <ul>${o}</ul>
          </div>
        </div>
        <div class="footer-bottom">
          <p>&copy; ${new Date().getFullYear()} theHub. All rights reserved.</p>
          <p class="trinergy-lockup"><span class="trinergy-lockup__label">Powered by</span> <strong class="trinergy-lockup__name">trinergy</strong></p>
        </div>
      </div>
    </footer>
  `}function re(e=""){const t=document.getElementById("site-header-mount"),o=document.getElementById("site-footer-mount");t&&(t.outerHTML=oe(e)),o&&(o.outerHTML=ae())}function x(){const e=document.querySelectorAll(".reveal");if(!e.length)return;const t=new IntersectionObserver(o=>{o.forEach(r=>{r.isIntersecting&&(r.target.classList.add("is-visible"),t.unobserve(r.target))})},{threshold:.12,rootMargin:"0px 0px -40px 0px"});e.forEach(o=>t.observe(o))}function se(){document.querySelectorAll("[data-count]").forEach(e=>{const t=e.dataset.count;if(!t||t.includes("Bn")||t.includes("+"))return;const o=parseInt(t,10);if(Number.isNaN(o))return;const r=new IntersectionObserver(([n])=>{if(!n.isIntersecting)return;r.disconnect();const a=1200,s=performance.now(),i=u=>{const m=Math.min((u-s)/a,1),w=1-(1-m)**3;e.textContent=`${Math.round(o*w)}+`,m<1&&requestAnimationFrame(i)};requestAnimationFrame(i)},{threshold:.5});r.observe(e)})}const ie=document.body.dataset.page||"home";re(ie);x();se();const F=document.getElementById("site-header");if(F){const e=()=>F.classList.toggle("scrolled",window.scrollY>24);window.addEventListener("scroll",e,{passive:!0}),e()}const M=document.getElementById("nav-toggle"),N=document.getElementById("nav-menu");M&&N&&M.addEventListener("click",()=>{const e=N.classList.toggle("open");M.setAttribute("aria-expanded",String(e))});document.querySelectorAll("[data-dropdown]").forEach(e=>{e.addEventListener("click",t=>{var o;window.innerWidth<=1024&&(t.preventDefault(),(o=e.parentElement)==null||o.classList.toggle("open"))})});const T=document.getElementById("hero-lockup");T&&(T.innerHTML=`
    <div class="brand-lockup brand-lockup--hero">
      <div class="brand-lockup__mark">${d({size:88,variant:"platform",showDot:!0})}</div>
      <div class="brand-lockup__text">
        <p class="brand-lockup__name"><span class="brand-lockup__t">t</span>heHub</p>
        <p class="brand-lockup__tagline">Project Management. <em>Intelligently.</em></p>
      </div>
    </div>`);const j=document.getElementById("hub-constellation");if(j){const e=window.location.pathname.includes("/hubs/")?"..":".",t=[0,51.4,102.8,154.3,205.7,257.1,308.6],o="min(42vw, 168px)",r=g.map((n,a)=>{const s=n.href.replace(/^\//,""),i=`${e}/${s}`.replace(/\/\.\//g,"/").replace(/^\.\//,""),u=n.name.replace("Hub","");return`
        <a href="${i}" class="hub-orbit-item" style="--angle: ${t[a]}deg; --radius: ${o}; --hub-color: ${n.color}" title="${n.name}">
          <div class="hub-orbit-item__hex">${d({size:44,accent:n.color,variant:"hub",showDot:!0})}</div>
          <span class="hub-orbit-item__label">${u}</span>
        </a>`}).join("");j.innerHTML=`
    <div class="hub-constellation__ring hub-constellation__ring--outer"></div>
    <div class="hub-constellation__ring hub-constellation__ring--inner"></div>
    <div class="hub-constellation__core">
      ${d({size:72,variant:"platform",showDot:!0})}
      <span class="hub-constellation__core-label">theHub</span>
    </div>
    ${r}`}const R=document.getElementById("hub-grid");if(R){const e=window.location.pathname.includes("/hubs/")?"..":".";R.innerHTML=g.map((t,o)=>{const r=t.href.replace(/^\//,"");return`
        <a href="${`${e}/${r}`.replace(/\/\.\//g,"/").replace(/^\.\//,"")}" class="hub-card reveal reveal-delay-${o%3+1}" style="--hub-accent: ${t.color}">
          ${t.future?'<span class="hub-card__badge">Future</span>':""}
          <div class="hub-card__hex-wrap">${d({size:56,accent:t.color,variant:"hub",showDot:!0})}</div>
          <div class="hub-card__name" style="color: ${t.color}">${t.name}</div>
          <div class="hub-card__tagline">${t.tagline}</div>
          <p class="hub-card__desc">${t.description.slice(0,120)}…</p>
          <span class="hub-card__arrow">Explore →</span>
        </a>`}).join(""),x()}const q=document.getElementById("engine-grid");q&&(q.innerHTML=te.map((e,t)=>`
      <article class="engine-card reveal reveal-delay-${t%3+1}">
        <div class="engine-card__frame">
          ${d({size:52,variant:"platform",showDot:!0})}
          <div class="engine-card__icon">${ne(e.icon)}</div>
        </div>
        <h3>${e.name}</h3>
        <p>${e.description}</p>
      </article>
    `).join(""),x());const O=document.getElementById("client-list");O&&(O.innerHTML=z.map(e=>`<span class="client-pill">${e}</span>`).join(""));const G=document.getElementById("trust-logos");G&&(G.innerHTML=z.map(e=>`<span class="trust-bar__logo">${e}</span>`).join(""));const v=document.body.dataset.hub;if(v&&P[v]){const e=P[v],t=g.find(a=>a.id===v),o=document.getElementById("hub-hero-mark");o&&t&&(o.innerHTML=d({size:100,accent:t.color,variant:"hub",showDot:!0}));const r=document.getElementById("hub-features");r&&(r.innerHTML=e.features.map(a=>`<li>${a}</li>`).join(""));const n=document.getElementById("hub-integrations");n&&(n.innerHTML=e.integrations.map(a=>`<span class="client-pill">${a}</span>`).join(""))}const b=document.getElementById("demo-form");b&&b.addEventListener("submit",e=>{e.preventDefault();const t=b.querySelector('button[type="submit"]'),o=t.textContent;t.textContent="Thank you — we will be in touch",t.disabled=!0,setTimeout(()=>{t.textContent=o,t.disabled=!1,b.reset()},4e3)});
