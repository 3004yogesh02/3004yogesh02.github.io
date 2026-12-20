"use strict";
(() => {
  const cfg = window.PORTFOLIO;
  const localMedia = window.PORTFOLIO_LOCAL_MEDIA || {};
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const $ = id => document.getElementById(id);
  const svgNS = "http://www.w3.org/2000/svg";
  
  const safeUrl = (value, allowRelative = false) => {
    try { const raw=String(value||"").trim(); if(!raw) return ""; const url=new URL(raw,location.href); if (["https:","http:"].includes(url.protocol)) return raw; if(allowRelative && !/^[a-z][a-z0-9+.-]*:/i.test(raw) && !raw.startsWith("//")) return raw; } catch {} return "";
  };
  const svgNode=(name,attrs={})=>{const n=document.createElementNS(svgNS,name);for(const [k,v] of Object.entries(attrs))n.setAttribute(k,v);return n};
  const paths = {
    biped: '<rect width="320" height="175" fill="#fa719b"/><circle cx="83" cy="65" r="57" fill="#ffbb36"/><path d="M0 117 36 90l37 28 40-22 61 37 70-29 76 19v52H0Z" fill="#ed598d"/><path d="M0 148 72 124l52 27 80-17 116 12v29H0Z" fill="#ffad46"/><ellipse cx="162" cy="153" rx="52" ry="8" fill="#bc477c"/><g transform="translate(163 78) scale(.76)"><use href="#biped-art"/></g><path d="M226 39h51m-31 14h49" stroke="#ffacc6" stroke-width="5" stroke-linecap="round"/>',
    quadruped: '<rect width="320" height="175" fill="#64e3cc"/><circle cx="255" cy="48" r="35" fill="#c6f89e"/><path d="M0 100 37 58l29 20 59-39 64 49 58-37 73 39v85H0Z" fill="#24b79c"/><path d="M0 117q42-40 86 0 63-36 121 0 47-34 113 0v58H0Z" fill="#18938d"/><path d="M0 143 64 129l76 15 89-22 91 28v25H0Z" fill="#3bc7a3"/><ellipse cx="159" cy="155" rx="82" ry="7" fill="#117e7e"/><g transform="translate(145 91) scale(.95)"><use href="#quad-art"/></g><path d="M20 44h47m-10 13h38" stroke="#d8ffe0" stroke-width="5" stroke-linecap="round"/>',
    printer: '<rect width="320" height="175" fill="#483791"/><path d="M0 0h35v175H0m286-175h34v175h-34" fill="#6853b7"/><rect x="40" y="18" width="240" height="145" rx="8" fill="#30215e"/><g transform="translate(160 83) scale(.85)"><use href="#printer-art"/></g><circle cx="160" cy="112" r="43" fill="url(#glow)" opacity=".5"/><path d="m139 108-24-13m66 12 23-15m-35 8 5-15" stroke="#ffdb82" stroke-width="2.5" stroke-linecap="round"/>',
    press: '<rect width="320" height="175" fill="#5042ac"/><rect x="20" y="25" width="280" height="125" rx="8" fill="#30276f"/><path d="M0 135h320v40H0" fill="#7461d2"/><g transform="translate(196 86) scale(.86)"><use href="#press-art"/></g><g transform="translate(57 131)"><rect x="-42" y="0" width="90" height="10" rx="4" fill="#ffbb3c"/><path d="M-30-9h61m-58-9h55m-52-9h49m-45-9h41" stroke="#f8e9fb" stroke-width="7" stroke-linecap="round"/><path d="M-42 15h171" stroke="#30276f" stroke-width="8" stroke-linecap="round" stroke-dasharray="7 10"/></g>',
    cartesian: '<rect width="320" height="175" fill="#2a857f"/><path d="M0 141h320v34H0z" fill="#36c1a5"/><path d="M75 145V29h170v116M75 38h170m-115 0v77m60-77v77" stroke="#b9f7eb" stroke-width="10" fill="none" stroke-linecap="round"/><rect x="109" y="57" width="103" height="19" rx="6" fill="#ffca44"/><g class="printer-carriage"><rect x="147" y="58" width="25" height="52" rx="5" fill="#ffe07a"/><path d="m147 111-8 16m33-16 8 16" stroke="#ffdf6d" stroke-width="7" stroke-linecap="round"/></g><rect x="125" y="137" width="70" height="10" rx="3" fill="#f887b1"/>',
    galvo: '<rect width="320" height="175" fill="#392c87"/><circle cx="161" cy="89" r="70" fill="#5142a6"/><rect x="36" y="49" width="72" height="74" rx="11" fill="#9a8ae5"/><rect x="46" y="62" width="52" height="20" rx="4" fill="#221d4d"/><circle cx="84" cy="105" r="7" fill="#50e2c9"/><path d="M108 85h58l53 55" stroke="#ff6b99" stroke-width="5"/><path d="M166 85l43-36" stroke="#ffcc55" stroke-width="4"/><path d="m151 69 30 32 13-13-30-32Z" fill="#afe8fc"/><path d="M191 144h79l-19-19h-42z" fill="#ffbe4f"/><circle cx="221" cy="139" r="31" fill="url(#glow)"/>'
  };
  // The original home illustration is unchanged. Additional card artwork is in art.js.
  Object.assign(paths, window.PORTFOLIO_ART || {});
  function thumbnail(p){
    if(p.thumbnail && safeUrl(p.thumbnail,true)){
      const img=document.createElement("img");img.src=p.thumbnail;img.alt="";img.loading="lazy";img.style.cssText="width:100%;height:100%;object-fit:cover";return img;
    }
    const s=svgNode("svg",{viewBox:"0 0 320 175","aria-hidden":"true",preserveAspectRatio:"xMidYMid slice"});
    s.innerHTML=paths[p.art]||paths.galvo;
    // Independently animate foreground illustration pieces, never the whole background.
    const parts=[...s.children].filter(el=>el.tagName.toLowerCase()==="g"||el.tagName.toLowerCase()==="use");
    (parts.length?parts:[...s.children].filter(el=>el.tagName.toLowerCase()==="circle").slice(-2)).forEach((el,i)=>{
      el.classList.add("art-motion");el.style.setProperty("--motion-delay",(-i*.43)+"s");
    });
    return s;
  }
  function getMedia(p){return p.media||p.videos||[]}
  const isImage=m=>["drive-image","image"].includes(m.type);
  const localSrc=m=>safeUrl(localMedia[m.id]||m.src,true);
  const nativePreviews=[];
  function makeInlinePreview(p,thumb,card){
    const m=getMedia(p).find(m=>!isImage(m)&&localSrc(m));if(!m)return;
    const video=document.createElement("video");video.className="card-video";video.muted=true;video.defaultMuted=true;video.loop=true;video.playsInline=true;video.preload="none";
    video.setAttribute("aria-hidden","true");video.tabIndex=-1;thumb.append(video);
    const start=()=>{if(reduceMotion.matches||document.body.classList.contains("motion-paused")||document.hidden||card.hidden||!card.isConnected||!document.getElementById("projects").offsetWidth)return;
      if(!video.getAttribute("src"))video.src=localSrc(m);
      video.play().catch(()=>{});
    };
    const stop=()=>video.pause();video.addEventListener("playing",()=>video.classList.add("playing"));video.addEventListener("error",()=>video.classList.remove("playing"));
    nativePreviews.push({video,card,start,stop});
    card.addEventListener("pointerenter",start);card.addEventListener("pointerleave",stop);card.addEventListener("focusin",start);card.addEventListener("focusout",stop);
  }
  const mediaSummary=(media)=>{
    const images=media.filter(isImage).length, videos=media.length-images;
    return [videos?videos+" video"+(videos===1?"":"s"):"",images?images+" photo"+(images===1?"":"s"):""].filter(Boolean).join(" · ")||"Project details";
  };
  const grid=$("project-grid"), filters=$("project-filters"), projectTotal=$("project-total");
  const totalMedia=cfg.projects.reduce((n,p)=>n+getMedia(p).length,0);
  const categories=["All",...new Set(cfg.projects.map(p=>p.category))];
  const cards=[];
  cfg.projects.forEach(p=>{
    const media=getMedia(p);
    const card=document.createElement("button");card.className="project-card reveal";card.type="button";card.setAttribute("aria-label","View project: "+p.title);
    const thumb=document.createElement("div");thumb.className="thumb";thumb.append(thumbnail(p));makeInlinePreview(p,thumb,card);
    const play=document.createElement("span");play.className="play";
    play.innerHTML=media.some(m=>!isImage(m))?'▶':'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="3" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="9" cy="9" r="2" fill="currentColor"/><path d="m5 18 6-6 3 3 3-3 3 4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
    play.setAttribute("aria-hidden","true");thumb.append(play);
    const title=document.createElement("h3");title.textContent=p.title;const sub=document.createElement("p");sub.textContent=p.subtitle;
    const meta=document.createElement("span");meta.className="media-meta";meta.textContent=mediaSummary(media);
    card.append(thumb,title,sub,meta);card.addEventListener("click",()=>openProject(p));grid.append(card);cards.push({p,card});
  });
  function filterProjects(category){
    let shown=0, count=0;
    for(const {p,card} of cards){card.hidden=category!=="All"&&p.category!==category;if(!card.hidden){shown++;count+=getMedia(p).length}}
    nativePreviews.forEach(v=>{if(v.card.hidden)v.stop()});
    [...filters.children].forEach(b=>{const active=b.dataset.category===category;b.classList.toggle("active",active);b.setAttribute("aria-pressed",String(active))});
    projectTotal.textContent=category==="All"?cfg.projects.length+" projects · "+totalMedia+" media files":shown+" of "+cfg.projects.length+" projects · "+count+" media files";
  }
  for(const category of categories){
    const b=document.createElement("button");b.type="button";b.dataset.category=category;b.textContent=category==="All"?"All projects":category;b.addEventListener("click",()=>filterProjects(category));filters.appendChild(b);
  }
  filterProjects("All");

  const dialog=$("project-dialog"), videoArea=$("video-area"), mediaCaption=$("media-caption");let lastFocus=null;
  function tagNodes(container, tags){container.replaceChildren(...(tags||[]).map(t=>{const el=document.createElement("span");el.textContent=t;return el}))}
  function link(container,label,url){const u=safeUrl(url);if(!u)return;const a=document.createElement("a");a.textContent=label;a.href=u;a.target="_blank";a.rel="noopener noreferrer";container.append(a);return a}
  const validDriveId=id=>/^[A-Za-z0-9_-]{10,}$/.test(String(id||""));
  const driveView=id=>"https://drive.google.com/file/d/"+id+"/view";
  const drivePreview=id=>"https://drive.google.com/file/d/"+id+"/preview";
  const driveThumbnail=id=>"https://drive.google.com/thumbnail?id="+encodeURIComponent(id)+"&sz=w1200";
  function showFrame(m,src,isPhoto=false){
    const frame=document.createElement("iframe");frame.src=src;frame.title=(m.title||"Project media")+(isPhoto?" photo viewer":" video player");
    frame.className=isPhoto?"photo-frame":"video-frame";
    frame.allow="autoplay; encrypted-media; fullscreen; picture-in-picture";
    frame.referrerPolicy="strict-origin-when-cross-origin";frame.allowFullscreen=true;
    videoArea.appendChild(frame);return frame;
  }
  function renderMedia(m){
    videoArea.replaceChildren();
    const src=localSrc(m);
    // First priority: self-hosted native videos/photos. No Drive iframe when imported.
    if(src){
      if(isImage(m)){
        const image=document.createElement("img");image.src=src;image.alt=m.title||"Project photo";image.className="gallery-photo";videoArea.append(image);
        image.addEventListener("error",()=>{if(videoArea.contains(image)){videoArea.replaceChildren();showMediaFallback(m)}},{once:true});return;
      }
      const video=document.createElement("video");
      video.controls=true;video.muted=true;video.defaultMuted=true;video.autoplay=!reduceMotion.matches&&!document.body.classList.contains("motion-paused");video.loop=true;video.playsInline=true;video.preload="metadata";video.src=src;video.title=m.title||"Project video";
      if(safeUrl(m.poster,true))video.poster=m.poster;
      video.addEventListener("error",()=>{if(videoArea.contains(video)){videoArea.replaceChildren();showMediaFallback(m)}},{once:true});
      videoArea.appendChild(video);return;
    }
    showMediaFallback(m);
  }
  function showMediaFallback(m){
    if(m.type==="drive-video"&&validDriveId(m.id)){
      // Existing source remains available until original MP4 is imported; clearly shown as a fallback.
      const note=document.createElement("p");note.className="media-fallback";note.textContent="Drive preview · the original MP4 has not been imported yet.";
      videoArea.append(note);showFrame(m,drivePreview(m.id),false);return;
    }
    if(m.type==="drive-image"&&validDriveId(m.id)){
      const image=document.createElement("img");image.className="gallery-photo";
      image.alt=m.title||"Project photo";image.src=driveThumbnail(m.id);
      image.addEventListener("error",()=>{if(videoArea.contains(image)){videoArea.replaceChildren();showFrame(m,drivePreview(m.id),true)}},{once:true});
      videoArea.appendChild(image);return;
    }
    if(m.type==="image"&&safeUrl(m.src,true)){
      const image=document.createElement("img");image.className="gallery-photo";image.src=m.src;image.alt=m.title||"Project photo";videoArea.appendChild(image);return;
    }
    if(m.type==="file"&&safeUrl(m.src,true)){
      const video=document.createElement("video");video.controls=true;video.playsInline=true;video.preload="metadata";video.src=m.src;if(safeUrl(m.poster,true))video.poster=m.poster;video.title=m.title||"Project video";
      video.addEventListener("error",()=>{videoArea.innerHTML='<div class="empty-video"><strong>Video couldn’t load</strong><p>Check that the video file is present at the configured path.</p></div>'},{once:true});
      videoArea.appendChild(video);return;
    }
    if((m.type==="youtube"&&/^[A-Za-z0-9_-]{11}$/.test(m.id))||(m.type==="vimeo"&&/^[0-9]+$/.test(m.id))){
      showFrame(m,m.type==="youtube"?"https://www.youtube-nocookie.com/embed/"+m.id:"https://player.vimeo.com/video/"+m.id);return;
    }
    videoArea.innerHTML='<div class="empty-video"><strong>Media configuration is incomplete.</strong></div>';
  }
  function openProject(p){
    lastFocus=document.activeElement;
    $("dialog-title").textContent=p.title;$("dialog-category").textContent=p.category;$("dialog-description").textContent=p.description;
    tagNodes($("dialog-tags"),p.tags);
    const tabs=$("video-tabs");tabs.replaceChildren();$("dialog-links").replaceChildren();mediaCaption.replaceChildren();
    if(p.folder && getMedia(p).some(m=>!localSrc(m)))link($("dialog-links"),"Open project folder in Drive",p.folder);
    (p.links||[]).forEach(l=>link($("dialog-links"),l.title,l.url));
    const media=getMedia(p);$("gallery-count").textContent=mediaSummary(media);
    if(media.length===0){
      videoArea.innerHTML='<div class="empty-video"><strong>Project footage coming soon</strong></div>';
    }else{
      let selected=0;
      media.forEach((m,i)=>{
        const b=document.createElement("button");b.type="button";b.textContent=(isImage(m)?"▧ ":"▶ ")+(m.title||(isImage(m)?"Photo ":"Video ")+(i+1));b.title=m.name||m.title||"";b.addEventListener("click",()=>select(i));tabs.appendChild(b);
      });
      function select(i){
        selected=i;
        [...tabs.children].forEach((t,j)=>{t.classList.toggle("active",i===j);t.setAttribute("aria-pressed",String(i===j))});
        const m=media[i];renderMedia(m);mediaCaption.replaceChildren();
        const text=document.createElement("div");const title=document.createElement("strong");title.textContent=m.title||"Media "+(i+1);const file=document.createElement("small");file.textContent=(i+1)+" of "+media.length+(m.name?" · "+m.name:"");text.append(title,file);mediaCaption.appendChild(text);
        const controls=document.createElement("div");controls.className="media-actions";
        if(media.length>1){
          const prev=document.createElement("button");prev.type="button";prev.textContent="‹";prev.setAttribute("aria-label","Previous media");prev.disabled=i===0;prev.addEventListener("click",()=>select(selected-1));
          const next=document.createElement("button");next.type="button";next.textContent="›";next.setAttribute("aria-label","Next media");next.disabled=i===media.length-1;next.addEventListener("click",()=>select(selected+1));
          controls.append(prev,next);
        }
        if(m.type.startsWith("drive-")&&validDriveId(m.id)&&!localSrc(m))link(controls,"Open original",driveView(m.id));
        mediaCaption.appendChild(controls);
      }
      select(0);
    }
    nativePreviews.forEach(v=>v.stop());
    dialog.showModal();
    dialog.scrollTop=0;
  }
  $("close-dialog").addEventListener("click",()=>dialog.close());
  dialog.addEventListener("click",e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}});
  dialog.addEventListener("close",()=>{videoArea.replaceChildren();mediaCaption.replaceChildren();lastFocus?.focus()});
  const contact=$("contact-links"), profile=cfg.contact||{};
  const email=$("contact-email");
  if(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(profile.email||""))email.textContent=profile.email;
  else $("email-details").hidden=true;
  link(contact,"GitHub",profile.github);link(contact,"LinkedIn",profile.linkedin);
  if(!contact.children.length)contact.hidden=true;
  const menu=document.querySelector(".menu-toggle"),nav=document.querySelector(".nav nav");
  menu.addEventListener("click",()=>{const open=nav.classList.toggle("open");menu.setAttribute("aria-expanded",String(open))});
  const pages=["home","projects","contact"];
  const revealObserver="IntersectionObserver" in window?new IntersectionObserver(entries=>entries.forEach(e=>{
    if(e.isIntersecting){e.target.classList.add("revealed");revealObserver.unobserve(e.target);}
  }),{threshold:.06}):null;
  if(revealObserver&&!reduceMotion.matches){
    document.documentElement.classList.add("motion-ready");
    document.querySelectorAll(".reveal").forEach(el=>revealObserver.observe(el));
  }
  function route(){
    const page=pages.includes(location.hash.slice(1))?location.hash.slice(1):"home";
    for(const id of pages)$(id).hidden=id!==page;
    nav.querySelectorAll("a").forEach(a=>{const active=a.getAttribute("href")==="#"+page;a.classList.toggle("active",active);if(active)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current")});
    nav.classList.remove("open");menu.setAttribute("aria-expanded","false");
    nativePreviews.forEach(v=>v.stop());
    const panel=$(page);panel.classList.remove("panel-enter");void panel.offsetWidth;panel.classList.add("panel-enter");
    window.scrollTo({top:0,behavior:"instant"});
  }
  window.addEventListener("hashchange",route);
  document.addEventListener("visibilitychange",()=>{if(document.hidden)nativePreviews.forEach(v=>v.stop())});
  route();
  // Native video cards can preview on hover; mobile opens the same autoplaying video in the gallery.
  if("IntersectionObserver" in window){
    const visibility=new IntersectionObserver(entries=>entries.forEach(e=>{if(!e.isIntersecting)nativePreviews.find(v=>v.card===e.target)?.stop()}),{threshold:.05});
    nativePreviews.forEach(v=>visibility.observe(v.card));
  }

  document.addEventListener("portfolio-motion",e=>{if(e.detail.paused)nativePreviews.forEach(v=>v.stop())});
})();
