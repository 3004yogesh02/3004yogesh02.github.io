/* V5 — small theatrical scenes using the exact V4 bird artwork.
   Independent rig transforms, real articulated feet and timed prop animation.
   All art is inline SVG, and there is no runtime dependency. */
(() => {
  "use strict";
  const designs = window.PORTFOLIO_BIRD_DESIGNS;
  if (!designs) return;
  const NS = "http://www.w3.org/2000/svg";
  const $ = id => document.getElementById(id);
  const clamp = (x,a=0,b=1) => Math.max(a,Math.min(b,x));
  const smooth = x => { x=clamp(x);return x*x*(3-2*x); };
  const mix = (a,b,t) => a+(b-a)*t;
  const TAU = Math.PI*2;
  const create = (tag,attrs={},html="") => {
    const n=document.createElementNS(NS,tag);
    Object.entries(attrs).forEach(([k,v])=>n.setAttribute(k,v));
    if(html)n.innerHTML=html;
    return n;
  };
  const set=(n,attrs)=>Object.entries(attrs).forEach(([k,v])=>n.setAttribute(k,typeof v==="number"?v.toFixed(3):v));
  const g=(parent,attrs={},html="")=>{const n=create("g",attrs,html);parent.append(n);return n;};
  const layers = [
    {wing:"#493785",light:"#8f77d8"},
    {wing:"#197b9e",light:"#62c6d4"},
    {wing:"#a93d99",light:"#e787c0"}
  ];
  const star=(color)=>'<path d="M0-7 2-2 7 0 2 2 0 7-2 2-7 0-2-2Z" fill="'+color+'"/>';
  function rig(parent,index,{clipboard=false,helmet=false}={}) {
    const d=designs[index], c=layers[index];
    const root=g(parent,{class:"work-bird","aria-hidden":"true"},'<ellipse class="work-shadow" cy="1" rx="42" ry="6" fill="#17163d" opacity=".5"/>');
    const flip=g(root), articul=g(flip), body=g(articul);
    body.innerHTML=d.tail;
    function leg(near){
      const limb=g(body,{},'<path class="shin" stroke="'+(near?d.accent:d.leg)+'" stroke-width="'+(near?7:6)+'" stroke-linecap="round" fill="none"/><g class="toe"><path d="M-5-6H8q8 0 8 5 0 4-6 4H-7q-6 0-5-4 0-5 7-5Z" fill="'+(near?d.accent:d.leg)+'"/><path d="M3-3h6" stroke="#ffed99" stroke-width="2.5" stroke-linecap="round"/></g>');
      return {line:limb.querySelector(".shin"),foot:limb.querySelector(".toe"),base:near?9:-14};
    }
    const legs=[leg(false),leg(true)];
    const torso=g(body,{},d.body+d.neck), head=g(torso,{},d.head+d.eye+d.wide+d.beak);
    const eye=head.querySelector(".eye-open"), wideEye=head.querySelector(".eye-wide");
    let shield=null;
    if(helmet){
      // A molded helmet shell hugs the head. The dark curved face shield is
      // hinged to the cap, with a compact proper rectangular viewing window.
      g(head,{},'<path d="M-24-68Q-40-89-24-108-9-124 18-117 39-111 48-91L33-88Q19-105-3-101L-16-74Z" fill="#385a83"/><path d="M-27-91Q-25-112-6-115 12-119 29-109" fill="none" stroke="#72a9d3" stroke-width="5" stroke-linecap="round"/><path d="M-25-76q-6-14 1-20" stroke="#25426a" stroke-width="7" stroke-linecap="round" fill="none"/>');
      shield=g(head,{},'<path d="M-10-97Q11-104 39-94 51-90 55-77l4 18q4 15-10 23-12 7-31 3L-3-43Q-18-51-19-67l2-23Z" fill="#24334f"/><path d="M-10-97Q15-103 40-94 53-89 54-78l4 18-8 8Q31-41 10-48L-9-58Q-16-65-15-79Z" fill="#426e8f"/><path d="M-10-94Q8-101 29-96" fill="none" stroke="#91cce5" stroke-width="4.5" stroke-linecap="round"/><path d="M43-46q7-3 12-10" fill="none" stroke="#cc9f5d" stroke-width="3" stroke-linecap="round"/><g transform="translate(20 -74) rotate(8)"><rect x="-24" y="-15" width="48" height="30" rx="7" fill="#21364e"/><rect x="-20.5" y="-11.5" width="41" height="23" rx="4" fill="#172b43"/><path d="M-18-8h12l-12 15Z" fill="#83e4d9" opacity=".43"/><path d="M0-9h7L-7 9h-7Z" fill="#87e2d9" opacity=".26"/><path d="M-15-12h30" stroke="#75b9ba" stroke-width="2.3" stroke-linecap="round"/></g><circle cx="-13" cy="-85" r="7" fill="#25435e"/><circle cx="-13" cy="-85" r="4" fill="#ffcc66"/><circle cx="-13" cy="-85" r="1.8" fill="#fff1b4"/>');
    }
    let documentProp=null;
    if(clipboard){
      documentProp=g(torso,{class:"clipboard-prop"},'<g transform="translate(-38 -44) rotate(-14)"><rect x="-19" y="-23" width="43" height="57" rx="6" fill="#a97952"/><rect x="-15" y="-19" width="35" height="49" rx="3" fill="#fff0cf"/><rect x="-5" y="-26" width="19" height="11" rx="4" fill="#a7b1de"/><path d="M-8-8h19m-19 8h19m-19 8h15m-15 8h17" stroke="#8a88af" stroke-width="2.5" stroke-linecap="round"/><path d="M-10 23h10" stroke="#e27089" stroke-width="2.5" stroke-linecap="round"/><path d="M-10-8l2 2 4-5m-6 11 2 2 4-5" stroke="#41bda5" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>');
      g(torso,{},'<path d="M-26-29q-5-11-18-7-10 4-6 11 7 8 20 3Z" fill="'+c.wing+'"/><path d="M-46-33q7-4 13 0" stroke="'+c.light+'" fill="none" stroke-width="3" stroke-linecap="round"/>');
    }
    const normalWing=g(torso,{},d.wing);
    const reach=g(torso,{opacity:0},clipboard?
      '<path d="M-26-47Q-13-57-1-47L30-37Q47-32 60-36l16-5q8-2 9 3 1 5-9 8l-18 7Q40-12 14-17-12-21-25-31-34-39-26-47Z" fill="'+c.wing+'"/><path d="M-22-44Q-12-50-3-44l32 10q14 4 29 1l14-4" fill="none" stroke="'+c.light+'" stroke-width="4.5" stroke-linecap="round"/>':
      '<path d="M-26-47Q-13-57-1-47l22 7q12 4 24 2 11-2 14 5 2 8-12 13Q21-14 3-20-19-23-28-33-32-40-26-47Z" fill="'+c.wing+'"/><path d="M-22-44Q-12-50-3-44l21 7 19 1" fill="none" stroke="'+c.light+'" stroke-width="4.5" stroke-linecap="round"/>');
    const held=g(torso,{opacity:0});
    const shadow=root.querySelector(".work-shadow");
    function pose(p={}){
      const {x=0,y=0,scale=1,dir=1,bob=0,tilt=0,sx=1,sy=1,headAngle=0,wing=0,reachAngle=0,reachAmount=0,legs:steps=[0,0,0,0],jump=0,blink=1,wide=0,visor=0,propAngle=0,propOpacity=0}=p;
      set(root,{transform:`translate(${x.toFixed(2)} ${y.toFixed(2)}) scale(${scale})`});
      set(shadow,{rx:42*(1-.22*clamp(-jump/28)),opacity:.48-.18*clamp(-jump/28)});
      set(flip,{transform:`scale(${dir} 1)`});
      set(articul,{transform:`translate(0 ${jump}) rotate(${tilt} 0 -28) scale(${sx} ${sy})`});
      set(torso,{transform:`translate(0 ${bob})`});
      set(head,{transform:`rotate(${headAngle} 12 -60)`});
      set(eye,{transform:`translate(0 ${-75*(1-blink)}) scale(1 ${blink})`,opacity:1-wide});
      set(wideEye,{opacity:wide});
      if(shield)set(shield,{transform:`rotate(${visor} -13 -85)`});
      if(documentProp)set(documentProp,{transform:`rotate(${wing*.12} -30 -35)`});
      set(normalWing,{opacity:1-reachAmount,transform:`rotate(${wing} ${d.shoulder.join(" ")})`});
      set(reach,{opacity:reachAmount,transform:`rotate(${reachAngle} ${d.shoulder.join(" ")})`});
      set(held,{opacity:propOpacity,transform:`rotate(${propAngle} ${d.shoulder.join(" ")})`});
      legs.forEach((l,i)=>{
        const x=l.base+steps[i*2], footY=-4-steps[i*2+1];
        l.line.setAttribute("d",`M${l.base} ${d.hip+bob} Q${(l.base+x)/2-2} ${(d.hip+bob+footY)/2} ${x} ${footY}`);
        l.foot.setAttribute("transform",`translate(${x} ${footY})`);
      });
    }
    return {root,held,pose,head,torso,reach,shield};
  }
  function blinking(t,period=3.8,offset=0){
    const p=((t+offset)%period+period)%period;
    return p<.17?Math.max(.08,Math.abs(Math.cos(p/.17*Math.PI))):1;
  }
  // Feet use stance/swing, tied to distance to prevent the walking pose skating.
  function gait(distance,fade=1){
    const phase=distance/41;
    const foot=p=>{p=((p%1)+1)%1;return p<.5?[10-40*p,0]:[-10+20*smooth((p-.5)*2),10*Math.sin(Math.PI*(p-.5)*2)];};
    return {legs:[...foot(phase),...foot(phase+.5)].map(x=>x*fade),bob:-Math.abs(Math.sin(phase*TAU))*3*fade,wing:Math.sin(phase*TAU)*13*fade,headAngle:Math.sin(phase*TAU)*2*fade};
  }

  /* Full-width workshop illustration. Sparks are short-lived, non-strobing
     golden particles and a small local arc, rather than screen flashes. */
  function setupWelding(svg){
    svg.innerHTML=`
      <defs><linearGradient id="shop-bg" x1="0" x2="1" y1="0" y2="1"><stop stop-color="#262356"/><stop offset="1" stop-color="#41317c"/></linearGradient>
      <radialGradient id="shop-glow"><stop stop-color="#fff7cb" stop-opacity=".94"/><stop offset=".35" stop-color="#ffd45f" stop-opacity=".4"/><stop offset="1" stop-color="#ff9456" stop-opacity="0"/></radialGradient>
      <linearGradient id="shop-window" x1="0" x2="1"><stop stop-color="#2f809d"/><stop offset="1" stop-color="#315282"/></linearGradient></defs>
      <rect width="760" height="350" rx="25" fill="url(#shop-bg)"/>
      <path d="M0 285H760V350H0Z" fill="#463d91"/><path d="M0 286H760M0 323H760M180 286 156 350m213-64-2 64m189-64 25 64" stroke="#6458af" stroke-width="2" opacity=".7"/>
      <rect x="24" y="28" width="164" height="138" rx="13" fill="#211d4a" stroke="#6759b9" stroke-width="4"/>
      <rect x="37" y="42" width="138" height="110" rx="8" fill="url(#shop-window)"/>
      <circle cx="132" cy="90" r="36" fill="#59c9bd" opacity=".45"/><path d="M37 118 72 76l40 42 29-20 34 40v14H37Z" fill="#346d91"/>
      <path d="M106 42v110M37 97h138" stroke="#c0b6e9" stroke-opacity=".45" stroke-width="5"/>
      <path d="M221 40h355" stroke="#6b5ac2" stroke-width="8" stroke-linecap="round"/>
      <circle cx="245" cy="40" r="6" fill="#b6a2f2"/><circle cx="553" cy="40" r="6" fill="#b6a2f2"/>
      <path d="M272 0v27m204-27v27" stroke="#574998" stroke-width="5"/>
      <path d="M258 26h232l-13 21H271Z" fill="#b4a1e5"/><path d="M280 46h187" stroke="#ffdeb1" stroke-width="5" stroke-linecap="round"/>
      <path d="M635 51h92v153h-92Z" fill="#352967" stroke="#6b59bc" stroke-width="3" stroke-linejoin="round"/><g fill="#8673cd">${Array.from({length:4},(_,r)=>Array.from({length:3},(_,c)=>'<circle cx="'+(650+30*c)+'" cy="'+(65+34*r)+'" r="2.5"/>').join("")).join("")}</g>
      <g transform="translate(650 98) rotate(-19)"><path d="M-7-27Q-22-18-12-8l4 4v53a6 6 0 0 0 12 0V-4l4-4Q20-18 7-27L5-13H-5Z" fill="#b8acde"/></g>
      <g transform="translate(704 119) rotate(22)"><rect x="-5" y="-32" width="10" height="37" rx="4" fill="#c9bee8"/><rect x="-9" y="0" width="18" height="44" rx="8" fill="#f3a852"/><path d="M-2 6v29" stroke="#ffd16b" stroke-width="3" stroke-linecap="round"/></g>
      <rect x="607" y="236" width="129" height="18" rx="5" fill="#8776cd"/><rect x="614" y="254" width="115" height="55" rx="6" fill="#332b6b"/><rect x="626" y="266" width="92" height="13" rx="4" fill="#5547a1"/><rect x="626" y="287" width="92" height="13" rx="4" fill="#5547a1"/><path d="M665 272h13m-13 21h13" stroke="#c2b8e8" stroke-width="3" stroke-linecap="round"/>
      <ellipse cx="113" cy="311" rx="80" ry="9" fill="#28224f" opacity=".7"/>
      <g transform="translate(56 205)">
       <rect x="5" y="6" width="108" height="87" rx="14" fill="#c76b4d"/><rect x="3" width="108" height="78" rx="13" fill="#f1a14f"/><path d="M19 3h70" stroke="#ffce83" stroke-width="5" stroke-linecap="round"/>
       <path d="M35 1v-12q0-9 9-9h25q9 0 9 9V1" fill="none" stroke="#a898d6" stroke-width="8" stroke-linecap="round"/>
       <rect x="14" y="17" width="75" height="24" rx="5" fill="#353165"/><path d="M21 31q8-13 14 0t14 0 15 0" stroke="#8cf5cf" stroke-width="2.5" fill="none" stroke-linecap="round"/>
       <circle class="shop-power" cx="81" cy="29" r="4" fill="#83ffe1"/><circle cx="25" cy="57" r="9" fill="#664c78"/><circle cx="25" cy="57" r="4" fill="#e7ca90"/><path d="M46 54h28m-28 8h28" stroke="#b96849" stroke-width="3" stroke-linecap="round"/><circle cx="94" cy="64" r="7" fill="#433765"/>
       <circle cx="22" cy="85" r="12" fill="#282350"/><circle cx="22" cy="85" r="4" fill="#8078b9"/><circle cx="91" cy="85" r="12" fill="#282350"/><circle cx="91" cy="85" r="4" fill="#8078b9"/>
      </g>
      <ellipse cx="512" cy="306" rx="104" ry="12" fill="#2b245d"/>
      <rect x="417" y="286" width="192" height="15" rx="7" fill="#7765c6"/><rect x="428" y="300" width="170" height="9" rx="4" fill="#312860"/>
      <path d="M436 306h153" stroke="#a498e0" stroke-width="3" stroke-linecap="round" opacity=".7"/>
      <g class="shop-robot" transform="translate(513 282)">
       <g class="shop-robot-leg"><path d="M-30-65-36-31-45-6M30-65 36-30 45-6" stroke="#675eb3" stroke-width="19" fill="none" stroke-linecap="round"/><path d="M-30-63-36-33M30-63 36-32" stroke="#c3c6ec" stroke-width="13" stroke-linecap="round"/>
       <circle cx="-36" cy="-31" r="10" fill="#5d509d"/><circle cx="36" cy="-31" r="10" fill="#5d509d"/><path d="M-60-18h32q8 0 8 8v10h-49v-9q0-9 9-9Zm88 0h32q9 0 9 9v9H20v-10q0-8 8-8Z" fill="#8e84d5"/><path d="M-60-13h23m74 0h23" stroke="#d1c8f5" stroke-width="4" stroke-linecap="round"/></g>
       <g class="robot-chassis"><rect x="-64" y="-145" width="128" height="95" rx="21" fill="#7767c3"/><rect x="-59" y="-145" width="118" height="86" rx="18" fill="#b6b4e7"/><path d="M-48-137h89" stroke="#e0dcf7" stroke-width="5" stroke-linecap="round"/><rect x="-34" y="-122" width="68" height="47" rx="9" fill="#463d84"/><path d="M-24-99h12l6-8 9 17 9-9h13" stroke="#6fe6c9" stroke-width="3.6" stroke-linejoin="round" stroke-linecap="round" fill="none"/><circle class="robot-heart" cy="-66" r="5" fill="#ff8fab"/><circle cx="-59" cy="-122" r="12" fill="#7f72c6" stroke="#e5d1fc" stroke-width="3"/></g>
       <g class="robot-leftarm"><path d="M-65-121-76-99-82-76" stroke="#7768c7" stroke-width="18" stroke-linecap="round" fill="none"/><circle cx="-76" cy="-100" r="10" fill="#d0c4f2"/><path d="M-88-78-98-67l8 13m7-25 12 9-5 14" stroke="#c6b9ec" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" fill="none"/></g>
       <g class="robot-rightarm"><path d="M64-121 80-100 88-77" stroke="#7768c7" stroke-width="18" stroke-linecap="round" fill="none"/><circle cx="80" cy="-100" r="10" fill="#d0c4f2"/><path d="M82-76 74-65l6 14m9-26 12 9-4 13" stroke="#c6b9ec" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" fill="none"/><circle cx="64" cy="-121" r="12" fill="#998cde" stroke="#e0d5fc" stroke-width="3"/></g>
       <g class="robot-head"><rect x="-13" y="-160" width="26" height="19" rx="6" fill="#8476c9"/><rect x="-56" y="-214" width="112" height="62" rx="19" fill="#8b7bd2"/><rect x="-51" y="-214" width="104" height="55" rx="16" fill="#c3b9ec"/><rect x="-43" y="-203" width="86" height="34" rx="12" fill="#353066"/><g class="robot-eyes" fill="#716798"><rect x="-28" y="-194" width="17" height="16" rx="8"/><rect x="11" y="-194" width="17" height="16" rx="8"/></g><path d="M-12-218v-13" stroke="#ab9ae0" stroke-width="5" stroke-linecap="round"/><circle cx="-12" cy="-235" r="6" fill="#ffb65f"/></g>
      </g>
      <g class="shop-surprise" opacity="0" transform="translate(366 51)"><path d="M-17-13l-10-16m27 13 1-23m14 29 17-16" fill="none" stroke="#ffdb76" stroke-width="5" stroke-linecap="round"/></g>
    `;
    const cable=create("path",{d:"",stroke:"#22204b","stroke-width":8,fill:"none","stroke-linecap":"round"});
    svg.append(cable);
    const worker=rig(svg,0,{helmet:true});
    worker.held.innerHTML='<path d="M31-35q-7 3-10 11" stroke="#463465" stroke-width="8" stroke-linecap="round"/><path d="M34-40 58-50 70-51" fill="none" stroke="#54456f" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/><path d="M34-43 55-52" stroke="#b3a5dd" stroke-width="7" stroke-linecap="round"/><path d="M60-51h15" stroke="#d6c8e8" stroke-width="8" stroke-linecap="round"/><path d="M76-51h5" stroke="#fdd8a3" stroke-width="3.5" stroke-linecap="round"/>';
    const sparks=g(svg,{},'<circle class="weld-glow" r="48" fill="url(#shop-glow)" opacity="0"/><path class="weld-arc" d="M-7 0 0-4 5 0 1 5Z" fill="#fff7d4" opacity="0"/>');
    const dots=Array.from({length:15},(_,i)=>g(sparks,{},'<path d="M0 0-11 0" stroke="'+(i%3===0?"#fff4c4":i%3===1?"#ffde68":"#ff9e55")+'" stroke-width="'+(i%3===0?3.6:3.1)+'" stroke-linecap="round"/>'));
    const glow=sparks.querySelector(".weld-glow"),arc=sparks.querySelector(".weld-arc");
    const eyes=svg.querySelector(".robot-eyes"),right=svg.querySelector(".robot-rightarm"),left=svg.querySelector(".robot-leftarm"),head=svg.querySelector(".robot-head"),power=svg.querySelector(".shop-power"),heart=svg.querySelector(".robot-heart"),surprise=svg.querySelector(".shop-surprise");
    function draw(t){
      const p=t%8.8,active=p>=1.2&&p<4.3,progress=clamp((p-1.2)/3.1);
      const shield = p<.7 ? -103 : p<1.2 ? mix(-103,0,smooth((p-.7)/.5)) : p<4.3 ? 0 : p<4.85 ? mix(0,-103,smooth((p-4.3)/.55)) : -103;
      const ready = p<1.2?smooth((p-.45)/.75):p<4.3?1:1-smooth((p-4.3)/.5);
      const a=active?mix(-10,11,progress)+Math.sin(t*9)*1.2: p<1.2?mix(-24,-10,smooth(p/1.2)):mix(11,-24,smooth((p-4.3)/.6));
      const rad=a*Math.PI/180, pivot=[-14,-43], tip=[81,-51];
      const tcp=[pivot[0]+(tip[0]-pivot[0])*Math.cos(rad)-(tip[1]-pivot[1])*Math.sin(rad),pivot[1]+(tip[0]-pivot[0])*Math.sin(rad)+(tip[1]-pivot[1])*Math.cos(rad)];
      const x=279,y=300,scale=2,twx=x+tcp[0]*scale,twy=y+tcp[1]*scale;
      const react=p>=5&&p<5.92?Math.sin(Math.PI*(p-5)/.92):0;
      const proud=p>6.2&&p<7.7?Math.sin(Math.PI*(p-6.2)/1.5):0;
      const jump=-23*react*react;
      const workBob=active?.65*Math.sin(t*6):1.1*Math.sin(t*2);
      worker.pose({x,y,scale,bob:workBob,jump,tilt:-10*react,sx:1+.06*react,sy:1-.07*react,headAngle:active?-4:9*react-8*proud,wing:-28*react-15*proud,reachAmount:ready,reachAngle:a,propAngle:a,propOpacity:ready,visor:shield,blink:blinking(t,4.2,1),wide:react,legs:[-4*react,4*react,5*react,7*react]});
      const hand=[pivot[0]+(34-pivot[0])*Math.cos(rad)-(-40-pivot[1])*Math.sin(rad),pivot[1]+(34-pivot[0])*Math.sin(rad)+(-40-pivot[1])*Math.cos(rad)];
      const cx=x+scale*hand[0],cy=y+scale*hand[1]+workBob*scale+jump;
      const cableEndX=mix(x+10,cx,ready),cableEndY=mix(y-50,cy,ready);
      set(cable,{d:`M150 269 C159 333 229 334 256 312 S${cableEndX+18} 318 ${cableEndX} ${cableEndY}`});
      set(sparks,{transform:`translate(${twx} ${twy+workBob*scale})`,opacity:active?1:0});
      set(glow,{opacity:active?.65+.19*Math.sin(t*10):0,r:48+3*Math.sin(t*8)});
      set(arc,{opacity:active?.9:0,transform:`rotate(${Math.sin(t*13)*16}) scale(${.85+.14*Math.sin(t*11)})`});
      dots.forEach((node,i)=>{
        const age=(t*2.2+i*.083)%1,ang=(i*2.399+1.2)%TAU;
        const vx=Math.cos(ang)*(37+(i%4)*19),vy=Math.sin(ang)*(43+(i%5)*11)-20;
        const px=vx*age,py=vy*age+64*age*age;
        set(node,{transform:`translate(${px} ${py}) rotate(${Math.atan2(vy+128*age,vx)*180/Math.PI})`,opacity:active?Math.pow(1-age,.85):0});
      });
      const awake=smooth((p-4.83)/.34)*(1-smooth((p-8.1)/.58));
      set(eyes,{fill:awake>.55?"#8affdb":"#716798",opacity:.56+.44*awake});
      set(heart,{fill:awake>.55?"#ff83ad":"#8573b2",opacity:.6+.4*awake});
      set(power,{opacity:active?.79+.2*Math.sin(t*8):.48});
      const wave=p>=5.08&&p<7.65?smooth((p-5.08)/.36)*(1-smooth((p-7.19)/.46))*(75+15*Math.sin((p-5.1)*10)):0;
      set(right,{transform:`rotate(${-wave} 64 -121)`});
      set(left,{transform:`rotate(${awake*Math.sin(t*3)*5} -65 -121)`});
      set(head,{transform:`rotate(${awake*Math.sin(t*4)*5} 0 -158)`});
      set(surprise,{opacity:react,transform:`translate(365 ${55-10*react})`});
      svg.dataset.state=active?"welding":react>.05?"surprised":awake>.5?"robot-wave":"visor";
    }
    return draw;
  }

  const scenes=[];
  function register(target,setup,rest){
    if(!target)return;
    const draw=setup(target);
    // A useful still pose is present for reduced motion, rather than an empty stage.
    const scene={target,draw,time:0,visible:false,rest};
    draw(rest);
    scenes.push(scene);
  }
  register($("welding-scene"),setupWelding,2.4);
  document.querySelectorAll("svg[data-skill]").forEach((svg,i)=>register(svg,node=>window.PORTFOLIO_SKILL_SCENES(node,i),.65));
  register($("contact-bird-scene"),window.PORTFOLIO_COURIER,5.15);

  const pause=$("contact-motion");
  const sync=()=>{const p=document.body.classList.contains("motion-paused");if(pause){pause.textContent=p?"Resume motion":"Pause motion";pause.title=p?"Resume animations":"Pause animations";pause.setAttribute("aria-pressed",String(p));}};
  pause?.addEventListener("click",()=>{$("pause")?.click();sync()});
  document.addEventListener("portfolio-motion",sync);sync();
  const reduced=window.matchMedia("(prefers-reduced-motion: reduce)");
  const observer="IntersectionObserver" in window?new IntersectionObserver(entries=>{
    for(const e of entries){const s=scenes.find(s=>s.target===e.target);if(s)s.visible=e.isIntersecting;}
  },{threshold:.015}):null;
  scenes.forEach(s=>{if(observer)observer.observe(s.target);else s.visible=true});
  const contactScene=scenes.find(s=>s.target.id==="contact-bird-scene");
  function resetContact(){
    if(location.hash==="#contact"&&contactScene){
      contactScene.time=document.body.classList.contains("motion-paused")||reduced.matches?contactScene.rest:0;
      contactScene.draw(contactScene.time);
    }
  }
  window.addEventListener("hashchange",resetContact);resetContact();
  let last=0;
  function tick(ts){
    const dt=last?Math.min(.04,(ts-last)/1000):0;last=ts;
    const paused=document.body.classList.contains("motion-paused");
    if(!paused&&!document.hidden){
      for(const s of scenes)if(s.visible&&!s.target.closest("[hidden]")){
        s.time+=dt;
        s.draw(s.time);
      }
    }
    requestAnimationFrame(tick);
  }
  reduced.addEventListener?.("change",e=>{if(e.matches)scenes.forEach(s=>s.draw(s.rest));});
  requestAnimationFrame(tick);
})();
