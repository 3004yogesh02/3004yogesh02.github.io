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
    card.addEventListener("pointerenter",e=>{if(e.pointerType!=="touch")start()});card.addEventListener("pointerleave",stop);card.addEventListener("focusin",start);card.addEventListener("focusout",stop);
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

  const dialog=$("project-dialog"), videoArea=$("video-area"), mediaCaption=$("media-caption"), mediaStatus=$("media-status");
  let lastFocus=null, generation=0, selectedMedia=null, selectMedia=null, selectedIndex=0, mediaCount=0, previousScroll=0, loadTimer;
  function tagNodes(container, tags){container.replaceChildren(...(tags||[]).map(t=>{const el=document.createElement("span");el.textContent=t;return el}))}
  function link(container,label,url){const u=safeUrl(url);if(!u)return;const a=document.createElement("a");a.textContent=label;a.href=u;a.target="_blank";a.rel="noopener noreferrer";container.append(a);return a}
  const validDriveId=id=>/^[A-Za-z0-9_-]{10,}$/.test(String(id||""));
  const drivePreview=id=>"https://drive.google.com/file/d/"+id+"/preview";
  const driveStream=id=>"https://drive.usercontent.google.com/download?id="+encodeURIComponent(id)+"&export=download&confirm=t";
  const driveThumbnail=id=>"https://drive.google.com/thumbnail?id="+encodeURIComponent(id)+"&sz=w1600";
  function clearMedia(){
    generation++;clearTimeout(loadTimer);
    if(document.fullscreenElement && videoArea.contains(document.fullscreenElement))document.exitFullscreen?.().catch(()=>{});
    videoArea.querySelectorAll("video").forEach(v=>{v.pause();v.removeAttribute("src");v.load()});
    videoArea.replaceChildren();videoArea.className="";videoArea.setAttribute("aria-busy","false");mediaStatus.replaceChildren();
  }
  function setStatus(message, retry=false){
    mediaStatus.replaceChildren();
    if(message){const p=document.createElement("span");p.textContent=message;mediaStatus.append(p)}
    if(retry){const button=document.createElement("button");button.type="button";button.textContent="Retry";button.addEventListener("click",()=>{if(selectedMedia)renderMedia(selectedMedia)});mediaStatus.append(button)}
  }
  function beginLoad(message){
    videoArea.setAttribute("aria-busy","true");setStatus(message);
    const current=generation;clearTimeout(loadTimer);
    loadTimer=setTimeout(()=>{if(current===generation)setStatus("Still loading. Check your connection or retry.",true)},12000);
  }
  function finishLoad(message="",retry=false){clearTimeout(loadTimer);videoArea.setAttribute("aria-busy","false");setStatus(message,retry)}
  function unavailable(message){
    videoArea.replaceChildren();
    const empty=document.createElement("div");empty.className="empty-video";
    const strong=document.createElement("strong");strong.textContent=message;empty.append(strong);videoArea.append(empty);
    finishLoad("This media could not be displayed.",true);
  }
  function showFrame(m,src,isPhoto=false){
    videoArea.replaceChildren();
    const frame=document.createElement("iframe");
    frame.title=(m.title||"Project media")+(isPhoto?" photo viewer":" video player");
    frame.className=isPhoto?"photo-frame":"video-frame";
    frame.allow="autoplay; encrypted-media; fullscreen; picture-in-picture";
    frame.referrerPolicy="strict-origin-when-cross-origin";frame.allowFullscreen=true;
    const current=generation;
    beginLoad("Loading preview…");
    frame.addEventListener("load",()=>{if(current===generation&&videoArea.contains(frame))finishLoad(m.type.startsWith("drive-")?"Preview not loading? Try again.":"",m.type.startsWith("drive-"))});
    frame.addEventListener("error",()=>{if(current===generation&&videoArea.contains(frame))unavailable("Preview unavailable.")});
    frame.src=src;videoArea.appendChild(frame);
  }
  function showImage(m,src,onError){
    const image=document.createElement("img");image.alt=m.title||"Project photo";image.className="gallery-photo";
    const current=generation;
    beginLoad("Loading photo…");
    const active=()=>current===generation&&videoArea.contains(image);
    image.addEventListener("load",()=>{if(active())finishLoad()},{once:true});
    image.addEventListener("error",()=>{if(active())onError()},{once:true});
    videoArea.append(image);image.src=src;
  }
  function showNativeVideo(m,src,onError){
    const video=document.createElement("video");
    const auto=!reduceMotion.matches&&!document.body.classList.contains("motion-paused");
    // The video contains no browser controls, and remains inline on mobile.
    video.controls=false;video.muted=true;video.defaultMuted=true;video.loop=true;
    video.playsInline=true;video.setAttribute("playsinline","");video.setAttribute("webkit-playsinline","");
    video.disablePictureInPicture=true;video.disableRemotePlayback=true;
    video.setAttribute("disableremoteplayback","");video.preload="metadata";
    video.title=m.title||"Project video";video.setAttribute("aria-label",video.title);
    if(safeUrl(m.poster,true))video.poster=m.poster;
    const player=document.createElement("div");player.className="native-player";
    const stage=document.createElement("div");stage.className="native-stage";stage.append(video);
    const bar=document.createElement("div");bar.className="native-controls";bar.setAttribute("role","group");bar.setAttribute("aria-label","Video controls");
    const timeline=document.createElement("div");timeline.className="native-timeline";
    const time=document.createElement("span");time.className="native-time";time.textContent="0:00 / 0:00";
    const seek=document.createElement("input");seek.type="range";seek.min=0;seek.max=1;seek.step=.01;seek.value=0;seek.disabled=true;seek.setAttribute("aria-label","Seek video");
    timeline.append(seek,time);
    const actions=document.createElement("div");actions.className="native-actions";
    const button=(label,icon,handler)=>{
      const el=document.createElement("button");el.type="button";el.className="native-button";el.title=label;el.setAttribute("aria-label",label);
      el.innerHTML=icon;el.addEventListener("click",handler);return el;
    };
    const icon=(path)=>'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+path+'</svg>';
    const playIcon=icon('<path d="M8 5l13 7-13 7z" fill="currentColor" stroke="none"/>');
    const pauseIcon=icon('<path d="M9 5v14m6-14v14" stroke-width="4"/>');
    const muteIcon=icon('<path d="M3 9h4l5-4v14l-5-4H3zM16 9l6 6m0-6-6 6"/>');
    const soundIcon=icon('<path d="M3 9h4l5-4v14l-5-4H3zM16 9a5 5 0 010 6m3-9a9 9 0 010 12"/>');
    const current=generation;const active=()=>current===generation&&videoArea.contains(video);
    let failed=false, seeking=false, loadingTimer;
    const play=button("Play video",playIcon,()=>{
      if(video.paused||video.ended)video.play().catch(()=>{if(active()&&!failed)setStatus("Playback is blocked or still loading. Try again.",true)});
      else video.pause();
    });
    play.classList.add("native-play");
    const jump=delta=>{if(Number.isFinite(video.duration))video.currentTime=Math.max(0,Math.min(video.duration,video.currentTime+delta))};
    const back=button("Back 10 seconds",'<span aria-hidden="true">↶10</span>',()=>jump(-10));
    const forward=button("Forward 10 seconds",'<span aria-hidden="true">10↷</span>',()=>jump(10));
    const mute=button("Unmute video",muteIcon,()=>{video.muted=!video.muted;if(!video.muted&&video.volume===0)video.volume=1});
    const volume=document.createElement("input");volume.type="range";volume.className="native-volume";volume.min=0;volume.max=1;volume.step=.05;volume.value=1;volume.setAttribute("aria-label","Volume");
    volume.addEventListener("input",()=>{video.volume=Number(volume.value);video.muted=video.volume===0});
    const speed=document.createElement("select");speed.className="native-speed";speed.setAttribute("aria-label","Playback speed");
    [.5,.75,1,1.25,1.5,2].forEach(n=>{const o=document.createElement("option");o.value=n;o.textContent=n+"×";o.selected=n===1;speed.append(o)});
    speed.addEventListener("change",()=>{video.playbackRate=Number(speed.value)});
    const full=button("Fullscreen player",icon('<path d="M9 3H3v6m12-6h6v6M3 15v6h6m12-6v6h-6"/>'),()=>{
      // Never use the native video fullscreen API: it would restore overlay controls.
      if(document.fullscreenElement===player){document.exitFullscreen?.().catch(()=>{});return}
      if(player.requestFullscreen)player.requestFullscreen().catch(()=>{if(active())setStatus("Fullscreen is unavailable in this browser.")});
    });
    full.hidden=!document.fullscreenEnabled||typeof player.requestFullscreen!=="function";
    actions.append(play,back,forward,mute,volume,speed,full);
    bar.append(timeline,actions);player.append(stage,bar);videoArea.append(player);
    const format=t=>{t=Number.isFinite(t)?Math.max(0,Math.floor(t)):0;return Math.floor(t/60)+":"+String(t%60).padStart(2,"0")};
    const sync=()=>{
      if(!active())return;
      const duration=video.duration;const ready=Number.isFinite(duration)&&duration>0;
      seek.disabled=back.disabled=forward.disabled=!ready;
      if(ready){seek.max=duration;if(!seeking)seek.value=video.currentTime}
      time.textContent=format(seeking?Number(seek.value):video.currentTime)+" / "+format(duration);
      seek.setAttribute("aria-valuetext",time.textContent);
      const paused=video.paused||video.ended;
      const playLabel=paused?"Play video":"Pause video";
      if(play.title!==playLabel){play.innerHTML=paused?playIcon:pauseIcon;play.title=playLabel;play.setAttribute("aria-label",playLabel)}
      const muted=video.muted||video.volume===0;
      const muteLabel=muted?"Unmute video":"Mute video";
      if(mute.title!==muteLabel){mute.innerHTML=muted?muteIcon:soundIcon;mute.title=muteLabel;mute.setAttribute("aria-label",muteLabel)}
      volume.value=video.volume;
      if(document.fullscreenElement===player){full.title="Exit fullscreen";full.setAttribute("aria-label",full.title)}else{full.title="Fullscreen player";full.setAttribute("aria-label",full.title)}
    };
    seek.addEventListener("input",()=>{seeking=true;sync()});
    seek.addEventListener("change",()=>{seeking=false;jump(Number(seek.value)-video.currentTime);sync()});
    seek.addEventListener("pointercancel",()=>{seeking=false;sync()});
    ["timeupdate","durationchange","play","pause","ended","volumechange","ratechange","seeked"].forEach(event=>video.addEventListener(event,sync));
    player.addEventListener("fullscreenchange",sync);
    const fail=()=>{if(!active()||failed)return;failed=true;clearTimeout(loadingTimer);onError()};
    beginLoad("Loading video…");
    loadingTimer=setTimeout(()=>{if(active()&&video.readyState<1)fail()},18000);
    video.addEventListener("loadedmetadata",()=>{
      if(!active())return;
      clearTimeout(loadingTimer);
      if(video.videoWidth&&video.videoHeight)video.style.setProperty("--media-ratio",video.videoWidth+" / "+video.videoHeight);
      finishLoad();sync();
      if(auto&&dialog.open)video.play().catch(()=>{});
    },{once:true});
    video.addEventListener("error",fail,{once:true});
    video.src=src;sync();
  }
  function driveVideoFallback(m){
    clearMedia();selectedMedia=m;
    const warning=document.createElement("div");warning.className="native-unavailable";
    const title=document.createElement("strong");title.textContent="Direct video unavailable";
    const detail=document.createElement("p");detail.textContent="Google Drive did not provide a playable video stream. Try again, or use the Drive preview (its own on-screen controls may appear).";
    const actions=document.createElement("div");actions.className="native-fallback-actions";
    const retry=document.createElement("button");retry.type="button";retry.textContent="Retry";retry.addEventListener("click",()=>renderMedia(m));
    const preview=document.createElement("button");preview.type="button";preview.textContent="Use Drive preview";preview.addEventListener("click",()=>{clearMedia();selectedMedia=m;showFrame(m,drivePreview(m.id),false)});
    actions.append(retry,preview);warning.append(title,detail,actions);videoArea.append(warning);finishLoad();
  }
  function renderMedia(m){
    clearMedia();selectedMedia=m;
    const src=localSrc(m);
    const driveVideo=m.type==="drive-video"&&validDriveId(m.id);
    // Real video files first; try the public Drive content URL when no local file exists.
    // If Drive refuses the stream, do not pretend to control a cross-origin iframe.
    if(driveVideo){
      if(src)showNativeVideo(m,src,()=>{clearMedia();selectedMedia=m;showNativeVideo(m,driveStream(m.id),()=>driveVideoFallback(m))});
      else showNativeVideo(m,driveStream(m.id),()=>driveVideoFallback(m));
      return;
    }
    if(src){
      const fallback=()=>{clearMedia();showMediaFallback(m)};
      if(isImage(m))showImage(m,src,fallback);
      else showNativeVideo(m,src,fallback);
      return;
    }
    showMediaFallback(m);
  }
  function showMediaFallback(m){
    if(m.type==="drive-video"&&validDriveId(m.id)){
      driveVideoFallback(m);return;
    }
    if(m.type==="drive-image"&&validDriveId(m.id)){
      showImage(m,driveThumbnail(m.id),()=>showFrame(m,drivePreview(m.id),true));return;
    }
    if((m.type==="youtube"&&/^[A-Za-z0-9_-]{11}$/.test(m.id))||(m.type==="vimeo"&&/^[0-9]+$/.test(m.id))){
      showFrame(m,m.type==="youtube"?"https://www.youtube-nocookie.com/embed/"+m.id+"?playsinline=1":"https://player.vimeo.com/video/"+m.id);return;
    }
    unavailable("Media unavailable.");
  }
  function openProject(p){
    if(dialog.open)return;
    lastFocus=document.activeElement;previousScroll=window.scrollY;
    $("dialog-title").textContent=p.title;$("dialog-category").textContent=p.category;$("dialog-description").textContent=p.description;
    tagNodes($("dialog-tags"),p.tags);
    const tabs=$("video-tabs");tabs.replaceChildren();$("dialog-links").replaceChildren();mediaCaption.replaceChildren();clearMedia();
    // Preserve non-Drive project links, without any Drive folder or original-file buttons.
    (p.links||[]).filter(l=>{try{return !/(^|\.)drive\.google\.com$/i.test(new URL(l.url).hostname)}catch{return false}}).forEach(l=>link($("dialog-links"),l.title,l.url));
    const media=getMedia(p);mediaCount=media.length;$("gallery-count").textContent=mediaSummary(media);
    const focusTab=i=>{
      const tab=tabs.children[i];if(!tab)return;
      const offset=tab.getBoundingClientRect().left-tabs.getBoundingClientRect().left+tabs.scrollLeft;
      if(offset<tabs.scrollLeft)tabs.scrollLeft=offset;
      else if(offset+tab.offsetWidth>tabs.scrollLeft+tabs.clientWidth)tabs.scrollLeft=offset+tab.offsetWidth-tabs.clientWidth;
    };
    selectMedia=i=>{
      if(i<0||i>=media.length||!dialog.open)return;
      selectedIndex=i;
      [...tabs.children].forEach((t,j)=>{t.classList.toggle("active",i===j);t.setAttribute("aria-pressed",String(i===j))});focusTab(i);
      const m=media[i];renderMedia(m);mediaCaption.replaceChildren();
      const text=document.createElement("div");const title=document.createElement("strong");title.textContent=m.title||"Media "+(i+1);
      const count=document.createElement("small");count.textContent=(i+1)+" of "+media.length;text.append(title,count);mediaCaption.append(text);
      if(media.length>1){
        const controls=document.createElement("div");controls.className="media-actions";
        const prev=document.createElement("button");prev.type="button";prev.textContent="‹";prev.setAttribute("aria-label","Previous media");prev.disabled=i===0;prev.addEventListener("click",()=>selectMedia(selectedIndex-1));
        const next=document.createElement("button");next.type="button";next.textContent="›";next.setAttribute("aria-label","Next media");next.disabled=i===media.length-1;next.addEventListener("click",()=>selectMedia(selectedIndex+1));
        controls.append(prev,next);mediaCaption.append(controls);
      }
    };
    media.forEach((m,i)=>{
      const b=document.createElement("button");b.type="button";b.textContent=(isImage(m)?"▧ ":"▶ ")+(m.title||(isImage(m)?"Photo ":"Video ")+(i+1));
      b.title=m.name||m.title||"";b.setAttribute("aria-pressed","false");b.addEventListener("click",()=>selectMedia(i));tabs.appendChild(b);
    });
    nativePreviews.forEach(v=>v.stop());
    document.body.classList.add("project-dialog-open");
    dialog.showModal();dialog.scrollTop=0;tabs.scrollLeft=0;
    // Mount only once the modal is visible, avoiding zero-size mobile players.
    if(media.length)selectMedia(0);
    else videoArea.innerHTML='<div class="empty-video"><strong>Project footage coming soon</strong></div>';
  }
  $("close-dialog").addEventListener("click",()=>dialog.close());
  dialog.addEventListener("click",e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}});
  dialog.addEventListener("keydown",e=>{if(e.target.closest(".native-controls")||e.target.matches("video,iframe,input,textarea,select")||e.altKey||e.ctrlKey||e.metaKey)return;
    if(e.key==="ArrowLeft"&&selectedIndex>0){e.preventDefault();selectMedia?.(selectedIndex-1)}
    if(e.key==="ArrowRight"&&selectedIndex<mediaCount-1){e.preventDefault();selectMedia?.(selectedIndex+1)}
  });
  dialog.addEventListener("close",()=>{clearMedia();mediaCaption.replaceChildren();selectedMedia=null;selectMedia=null;document.body.classList.remove("project-dialog-open");lastFocus?.focus({preventScroll:true});window.scrollTo({top:previousScroll,behavior:"instant"})});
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
