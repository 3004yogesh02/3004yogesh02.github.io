/* V6 Contact actor: a 2.5D, continuously projected character.
 * The silhouette, face, feet, wings and clipboard are independently rigged.
 * Yaw never snaps or uses a scale(-1,1) flip. Full frontal face is constructed
 * from the same Mochi palette/shapes, not a horizontally squashed side sprite.
 * Articulated wing paths follow joint positions continuously in one layer.
 */
(() => {
  "use strict";
  const NS="http://www.w3.org/2000/svg", PI=Math.PI, TAU=PI*2;
  const clamp=(n,a=0,b=1)=>Math.max(a,Math.min(b,n)),mix=(a,b,t)=>a+(b-a)*t,smooth=p=>{p=clamp(p);return p*p*(3-2*p)};
  const ramp=(p,a,b)=>smooth((p-a)/(b-a)), pulse=(p,a,b,c,d)=>ramp(p,a,b)*(1-ramp(p,c,d));
  const vec=(a,b,w)=>a.map((v,i)=>mix(v,b[i],w));
  const node=(parent,tag,attrs={},html="")=>{const n=document.createElementNS(NS,tag);set(n,attrs);if(html)n.innerHTML=html;parent.append(n);return n};
  const set=(n,attrs)=>Object.entries(attrs).forEach(([k,v])=>n.setAttribute(k,typeof v==="number"?v.toFixed(3):v));
  const G=(p,attrs={},html="")=>node(p,"g",attrs,html);
  const P=(p,fill,d="")=>node(p,"path",{d,fill});
  const line=(p,color,width)=>node(p,"path",{d:"",stroke:color,"stroke-width":width,"stroke-linecap":"round","stroke-linejoin":"round",fill:"none"});
  const fmt=n=>Number(n).toFixed(2);
  const pair=p=>p.map(fmt).join(" ");
  const roundedEye=(w=12,h=13)=>`M${-w} 0Q${-w} ${-h} 0 ${-h}T${w} 0Q${w} 3 ${w-3} 1Q0-6 ${3-w} 1Q${-w} 3 ${-w} 0Z`;
  const actorPalette={skin:"#ef766f",skinHi:"#ffb7a2",body:"#df3e85",belly:"#f683ab",wing:"#a93d99",wingHi:"#e787c0",crest:"#b745ac",foot:"#ffd16b",footShade:"#eca244"};
  function wingShape(a,b,c,thick=12,endWidth=5){
    // A soft continuous curved feather. Both sides of the arm pass through
    // articulated elbow and wrist. The tip is rounded, never swapped/faded.
    const normal=(u,v)=>{const dx=v[0]-u[0],dy=v[1]-u[1],l=Math.hypot(dx,dy)||1;return [-dy/l,dx/l];};
    const n1=normal(a,b),n2=normal(b,c),nm=[(n1[0]+n2[0])*.5,(n1[1]+n2[1])*.5];
    const off=(p,n,s)=>[p[0]+n[0]*s,p[1]+n[1]*s];
    const aL=off(a,n1,thick*.57),aR=off(a,n1,-thick*.57),bL=off(b,nm,thick),bR=off(b,nm,-thick),cL=off(c,n2,endWidth),cR=off(c,n2,-endWidth);
    const t=[c[0]+(c[0]-b[0])*.11,c[1]+(c[1]-b[1])*.11];
    return {d:`M${pair(aL)}Q${pair(bL)} ${pair(cL)}Q${pair(t)} ${pair(cR)}Q${pair(bR)} ${pair(aR)}Q${pair([a[0]-3,a[1]-5])} ${pair(aL)}Z`,shine:`M${pair(off(a,n1,-thick*.34))}Q${pair(off(b,nm,-thick*.62))} ${pair(off(c,n2,-endWidth*.57))}`};
  }
  function createCourier(svg){
    const c=actorPalette;
    const root=G(svg,{class:"work-bird courier-actor","aria-hidden":"true"});
    const shadow=node(root,"ellipse",{cy:1,rx:49,ry:6,fill:"#21184f",opacity:.55});
    const rig=G(root,{class:"courier-rig"});
    const tail=G(rig),tailUpper=P(tail,"#a53b9e"),tailLower=P(tail,"#d74c99");
    // The actual articulated legs appear under the round body.
    const feet=[-1,1].map(i=>{
      const g=G(rig,{class:"courier-foot"});
      return {side:i,leg:line(g,i>0?"#f9c260":"#eca344",7),shoe:G(g,{},'<path d="M-12-4Q-11-9-4-9L8-9q8 0 8 7t-8 8H-9q-7 0-7-5 0-3 4-5Z" fill="#ffd36e"/><path d="M-5-4 9-3" stroke="#fff0ab" stroke-width="3" stroke-linecap="round"/>')};
    });
    const backWing=G(rig,{class:"courier-far-wing"});
    const makeWing=p=>({shape:P(p,c.wing),shine:line(p,c.wingHi,3.9)});
    const farL=makeWing(G(backWing)),farR=makeWing(G(backWing));
    // Dynamic clipping produces actual geometric occlusion. The front
    // copies progressively reveal from the edge of the silhouette as
    // the bird turns. The rear copies remain behind the body at all yaw.
    const defs=node(svg,"defs");
    const lClip=node(defs,"clipPath",{id:"courier-left-occlusion",clipPathUnits:"userSpaceOnUse"});
    const rClip=node(defs,"clipPath",{id:"courier-right-occlusion",clipPathUnits:"userSpaceOnUse"});
    const clipL=node(lClip,"rect",{x:-170,y:-160,width:340,height:200});
    const clipR=node(rClip,"rect",{x:-170,y:-160,width:340,height:200});
    const torso=G(rig,{class:"courier-torso"});
    const body=P(torso,c.body),belly=P(torso,c.belly),bodyHi=line(torso,"#fba6be",4.1);
    const neck=P(torso,"#ed657f");
    const head=G(rig,{class:"courier-head"});
    const headShape=P(head,c.skin),headHi=line(head,c.skinHi,4.8);
    const crest=P(head,c.crest);
    const eyes=[-1,1].map(side=>({side,part:P(head,"#fff6f6",roundedEye(12,15))}));
    const beak=G(head,{class:"courier-beak"}),beakShadow=P(beak,"#e98b2b"),beakTop=P(beak,"#ffcf45"),beakHighlight=line(beak,"#fff09c",3.5);
    const clipboard=G(rig,{class:"courier-clipboard"},'<path d="M-18-23H21q4 0 4 5v48q0 5-5 5h-39q-5 0-5-5v-48q0-5 6-5Z" fill="#9f7358"/><rect x="-19.5" y="-20" width="39" height="50" rx="4" fill="#ffeccc"/><rect x="-10" y="-28" width="20" height="12" rx="4.5" fill="#a9b5d8"/><path d="M-6-8h16M-6 2h16M-6 12h16m-16 9h12" stroke="#9790ae" stroke-width="2.8" stroke-linecap="round"/><path d="m-14-9 3 3 4-6m-7 13 3 3 4-6m-7 13 3 3 4-6" stroke="#49bca8" fill="none" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M-20 28h38" stroke="#f6c79d" stroke-width="2.2" stroke-linecap="round"/>');
    const frontRight=G(rig,{class:"courier-form-wing","clip-path":"url(#courier-right-occlusion)"}),right=makeWing(frontRight);
    const frontLeft=G(rig,{class:"courier-point-wing","clip-path":"url(#courier-left-occlusion)"}),left=makeWing(frontLeft);
    const mark=G(svg,{opacity:0},'<path d="M-2-3-12-10M-4 5-18 5M-2 13-12 21" fill="none" stroke="#ffce66" stroke-width="3.7" stroke-linecap="round"/>');
    function pose({x=310,y=375,scale=2.85,yaw=0,walk=0,travel=0,turn=0,carry=0,point=0,wave=0,wavePhase=0,nod=0,blink=1,aim=[-1,.15],bounce=0,pointNumber=0}={}){
      const a=yaw*PI/180,s=Math.sin(a),f=Math.cos(a),side=Math.abs(s);
      const pr=(v)=>[v[0]*f+v[2]*s,v[1]+.045*(v[2]*f-v[0]*s)];
      set(root,{transform:`translate(${x} ${y}) scale(${scale})`});
      set(rig,{transform:`translate(0 ${bounce}) rotate(${1.8*Math.sin(turn*TAU)-point*1.2} 0 -18)`});
      set(shadow,{rx:mix(46,43,side),opacity:.50-.15*clamp(-bounce/8)});
      const footPose=feet.map(({side:i,leg,shoe})=>{
        const phase=travel/40+(i===1?.5:0),cycle=((phase%1)+1)%1;
        const stepZ=(cycle<.5?10-40*cycle:-10+20*smooth((cycle-.5)*2))*walk;
        const lift=(cycle<.5?0:9*Math.sin(PI*(cycle-.5)*2))*walk+2.5*Math.max(0,Math.sin(turn*TAU+i*PI*.5));
        const base=pr([i*13,-19,1]),ankle=pr([i*13,-4-lift,stepZ]),toe=pr([i*13,-4-lift,stepZ+10]);
        set(leg,{d:`M${pair(base)} Q${pair([(base[0]+ankle[0])*.5-1,(base[1]+ankle[1])*.5])} ${pair(ankle)}`});
        // The rounded foot changes its width as it rotates to face forward.
        set(shoe,{transform:`translate(${fmt(ankle[0])} ${fmt(ankle[1])}) scale(${.72+.28*side} 1) rotate(${-s*4*walk})`});
        // Shoe is authored asymmetrically, so move its shape from a forward
        // broad toe to either side using a continuous projected offset.
        shoe.firstElementChild?.setAttribute("transform",`translate(${fmt((toe[0]-ankle[0])*.27-3)} 0)`);
        return ankle;
      });
      const tp=(x,y,z)=>pair(pr([x,y,z]));
      set(tailUpper,{d:`M${tp(-8,-35,-26)}Q${tp(-14,-55,-54)} ${tp(0,-44,-70)}Q${tp(14,-33,-56)} ${tp(9,-28,-27)}Z`});
      set(tailLower,{d:`M${tp(-9,-31,-28)}Q${tp(-10,-37,-60)} ${tp(0,-20,-61)}Q${tp(9,-12,-45)} ${tp(8,-23,-26)}Z`});
      // The body's cross section grows from profile to the fuller front view.
      // Belly and highlight move across the rounded volume with the heading.
      const bw=38+4*f,bx=3*s,by=-35;
      set(body,{d:`M${bx-bw} -33Q${bx-bw-4} -60 ${bx-9} -65 Q${bx+25} -71 ${bx+bw} -44Q${bx+bw+8} -21 ${bx+25} -10Q${bx} 0 ${bx-27} -11Q${bx-bw} -16 ${bx-bw} -33Z`});
      const bc=13*s,bellyW=27+6*f;
      set(belly,{d:`M${bc-bellyW} -32Q${bc-12} -50 ${bc+7} -46Q${bc+bellyW+6} -40 ${bc+bellyW} -23Q${bc+bellyW-3} -10 ${bc} -9Q${bc-23} -10 ${bc-bellyW} -32Z`});
      set(bodyHi,{d:`M${bx-bw+7} -35q4-15 15-21`});
      const neckX=12*s;set(neck,{d:`M${neckX-17} -44Q${neckX-17} -72 ${neckX+1} -78L${neckX+24} -63 ${neckX+21} -40Z`});
      const hp=pr([0,-73,14]),hx=hp[0],hy=hp[1]+nod;
      set(head,{transform:`translate(${fmt(hx)} ${fmt(hy+73)}) rotate(${nod*.8+s*1.4} 0 -60)`});
      // These paths are a continuous round version of Mochi's profile.
      // Both sides retain their area and facial features project independently.
      const hw=34+3*f;
      set(headShape,{d:`M${-hw} -64Q${-hw-4} -85 -18 -96Q3 -108 ${hw-7} -91Q${hw+10} -70 ${hw-9} -50Q10 -34 -13 -43Q-31 -50 ${-hw} -64Z`});
      set(headHi,{d:`M${-hw+6} -83Q-11 -101 10 -96`});
      const cr=3*s;set(crest,{d:`M${-16+cr} -91Q${-30+cr} -111 ${-12+cr} -118Q${-9+cr} -103 ${3+cr} -103Q${-1+cr} -121 ${13+cr} -120Q${27+cr} -110 ${17+cr} -97Z`});
      eyes.forEach(({side:i,part})=>{
        // Visibility is geometric: eye width is the surface normal's
        // projection, shrinking as it turns behind the head, not a fade.
        const z=24,localX=i*19;
        const u=localX*f+z*s;
        const vis=clamp((.78*f-.66*i*s)/.78,0,1),w=clamp(vis,.001,1);
        set(part,{transform:`translate(${fmt(u)} -72) scale(${fmt(w)} ${fmt(blink)})`,visibility:vis<.025?"hidden":"visible"});
      });
      const beakX=33*s,beakY=-65+2*f;
      set(beak,{transform:`translate(${fmt(beakX)} ${fmt(beakY)})`});
      // Different contour from profile to front. The wider end follows
      // the projected snout, then returns to the central round front beak.
      const bL=-15-8*Math.max(0,-s),bR=15+8*Math.max(0,s);
      set(beakShadow,{d:`M${bL} -3Q${bL-4} -11 ${7*s} -12Q${bR+5} -11 ${bR+3} 1Q${bR+1} 10 ${4*s} 11Q${bL-4} 11 ${bL} -3Z`});
      set(beakTop,{d:`M${bL} -6Q${bL-3} -14 ${8*s} -15Q${bR+5} -13 ${bR+3} -2Q${bR} 6 ${4*s} 7Q${bL-4} 7 ${bL} -6Z`});
      set(beakHighlight,{d:`M${bL+5} -9Q${s*5} -15 ${bR-5} -10`});
      // A board in the character's right hand. Carry is a physical motion:
      // elbow, wrist and the form's plane rotate toward the viewer together.
      const boardP=vec([35,-41,-10],[8,-32,38],carry),board=pr(boardP);
      const boardYaw=yaw*.48*(1-carry)+yaw*.12*carry;
      set(clipboard,{transform:`translate(${pair(board)}) matrix(${fmt(Math.cos(boardYaw*PI/180))} ${fmt(Math.sin(boardYaw*PI/180)*.14)} 0 1 0 0) rotate(${-9*(1-carry)+2*carry+3*walk*Math.sin(travel/40*TAU)}) scale(${1-.15*carry})`});
      const rShould=[31,-42,2],rElbow=vec([44,-29,-15],[43,-25,29],carry),rTip=[boardP[0]+12,boardP[1]+14,boardP[2]+7];
      const lShould=[-31,-43,4],lRest=[-28,-20,13],lRestElbow=[-45,-25,-3];
      const aimed=[-31+aim[0]*66,-43+aim[1]*66,15];
      const elbowAim=[-31+aim[0]*35,-43+aim[1]*35+7,10];
      let lTip=vec(lRest,aimed,point),lElbow=vec(lRestElbow,elbowAim,point);
      // The goodbye wing rises and bends at the elbow, then sweeps twice.
      const swing=Math.sin(wavePhase*TAU)*13;
      lTip=vec(lTip,[-57+swing,-91+3*Math.cos(wavePhase*TAU),20],wave);
      lElbow=vec(lElbow,[-49,-61,10],wave);
      const gaitWing=walk*Math.sin(travel/40*TAU);
      lTip[2]+=gaitWing*7*(1-point)*(1-wave);
      lElbow[2]+=gaitWing*4*(1-point)*(1-wave);
      const rPoints=[pr(rShould),pr(rElbow),pr(rTip)],lPoints=[pr(lShould),pr(lElbow),pr(lTip)];
      function render(w,pts,width,endWidth){const s=wingShape(...pts,width,endWidth);set(w.shape,{d:s.d});set(w.shine,{d:s.shine});}
      // Painter order is physically correct for the two wings: the farther
      // wing goes behind the torso when seen in profile. Its silhouette is
      // occluded by the body; no opacity tween ever pretends to be a turn.
      const leftReveal=1-smooth(clamp(-yaw/74)),rightReveal=1-smooth(clamp(yaw/74));
      render(farL,lPoints,13-point*3-wave*1.4,5.4-point*2.2);render(farR,rPoints,14,7.6);
      render(left,lPoints,13-point*3-wave*1.4,5.4-point*2.2);render(right,rPoints,14,7.6);
      set(clipL,{x:-170,width:340*leftReveal});
      set(clipR,{x:170-340*rightReveal,width:340*rightReveal});
      const finger=lPoints[2];
      set(mark,{opacity:pointNumber&&point>.8?.75*ramp(point,.8,.98):0,transform:`translate(${fmt(x+scale*(finger[0]+aim[0]*5))} ${fmt(y+scale*(finger[1]+bounce+aim[1]*5))}) rotate(${fmt(Math.atan2(-aim[1],-aim[0])*180/PI)})`});
      return {finger,feet:footPose};
    }
    return {pose,root};
  }

  window.PORTFOLIO_COURIER=svg=>{
    svg.innerHTML=`<defs><radialGradient id="contact-moon"><stop stop-color="#6654b7"/><stop offset="1" stop-color="#3c328a"/></radialGradient><linearGradient id="contact-stage" x1="0" x2="1"><stop stop-color="#5143a3" stop-opacity="0"/><stop offset=".36" stop-color="#5143a3"/><stop offset="1" stop-color="#39337c"/></linearGradient></defs>
      <circle cx="350" cy="200" r="180" fill="url(#contact-moon)" opacity=".88"/>
      <ellipse cx="350" cy="200" rx="191" ry="58" transform="rotate(-24 350 200)" fill="none" stroke="#7463bf" stroke-width="3" opacity=".7"/>
      <path d="M38 347q42-27 82-15 94 24 191 8 160-24 289-3v64H38Z" fill="url(#contact-stage)" opacity=".6"/><path d="M48 382h553" stroke="#897bcb" stroke-width="2" stroke-linecap="round" opacity=".4"/>
      <g fill="#ffe8a0" opacity=".8"><path d="M80 79l3 9 9 3-9 3-3 9-3-9-9-3 9-3Z"/><path d="M488 50l3 7 7 3-7 3-3 7-3-7-7-3 7-3Z"/></g><g fill="#a9bafa"><circle cx="552" cy="127" r="4"/><circle cx="183" cy="75" r="3"/><circle cx="453" cy="91" r="3"/><circle cx="545" cy="296" r="4"/><circle cx="64" cy="267" r="3"/></g>
      <g transform="translate(560 348)"><path d="M0 20Q-27-36-48-20-64 1-15 24-4-17 10-39 20-7 5 19 28-7 43 2 51 21 8 24Z" fill="#387f8e"/><path d="M-20 22h43l-8 28h-28Z" fill="#826dcc"/><path d="M-23 22h49" stroke="#b7a4e9" stroke-width="7" stroke-linecap="round"/></g>`;
    const bird=createCourier(svg);
    const email=document.getElementById("contact-email"),emailBox=document.getElementById("email-details");
    const narrow=window.matchMedia("(max-width: 760px)");
    let aim=[-1,.17],measured=false,stop=310;
    function measure(){
      const sr=svg.getBoundingClientRect(),er=email?.getBoundingClientRect();
      if(!er?.width||!sr.width)return;
      const targetX=((narrow.matches?er.left+er.width*.45:er.right)-sr.left)/(sr.width/600);
      const targetY=(er.top+er.height*.53-sr.top)/(sr.width/600);
      const shoulderX=stop-31*2.85,shoulderY=376-43*2.85;
      const dx=targetX-shoulderX,dy=targetY-shoulderY,len=Math.hypot(dx,dy)||1;
      // Mobile: point diagonally upward to the address above the theatre.
      aim=[dx/len,dy/len];if(aim[0]>.15)aim[0]=.15;
      measured=true;
    }
    window.addEventListener("resize",()=>{measured=false;measure()},{passive:true});
    window.addEventListener("hashchange",()=>{measured=false});
    return t=>{
      const p=t%15.3,outer=853;
      let x=stop,yaw=-90,walk=0,travel=0,turn=0,carry=0,point=0,pointNumber=0,wave=0,wavePhase=0,nod=0,bounce=0,state="enter";
      // 1. Walk into the frame with a visible stride. Decelerate into stop.
      if(p<3.20){
        const progress=ramp(p,0,3.2);
        x=mix(outer,stop,progress);
        travel=(outer-x)/2.85;walk=Math.min(1,p/.3,(3.2-p)/.3);
        bounce=-Math.abs(Math.sin(travel/40*TAU))*2.6*walk;
      }else if(p<4.32){
        // 2. Two weight shifts pivot the body through side, three-quarter
        // and FRONT. Form travels from hip to viewer-facing position.
        state="turn-front";turn=ramp(p,3.2,4.32);yaw=mix(-90,0,turn);
        carry=ramp(p,3.37,4.32);bounce=-2.8*Math.sin(turn*PI);
        nod=2.2*Math.sin(turn*PI);
      }else if(p<8.45){
        // 3. Three completely separate extend/hold/retract gestures.
        state="point";yaw=0;carry=1;
        for(let j=0;j<3;j++){
          const start=4.48+j*1.17;
          const a=pulse(p,start,start+.28,start+.66,start+.99);
          if(a>0){point=a;pointNumber=j+1;nod=-2.5*a+1.5*Math.sin((p-start)*8)*a;bounce=-.9*a;break;}
        }
      }else if(p<10.45){
        // 4. Raise, sweep the same articulated wing three times, lower.
        state="wave";yaw=0;carry=1;wave=pulse(p,8.45,8.82,10.04,10.45);
        wavePhase=(p-8.82)*2.2;nod=-2.5*wave*Math.sin(wavePhase*TAU*.5);
      }else if(p<11.55){
        // 5. Tuck the form before turning smoothly to the right, with a
        // small vertical shift and visible leg step instead of a mirror.
        state="turn-out";turn=ramp(p,10.45,11.55);yaw=mix(0,90,turn);
        carry=1-ramp(p,10.45,11.38);bounce=-3.4*Math.sin(turn*PI);
      }else{
        state="exit";yaw=90;
        const progress=ramp(p,11.55,14.65);
        x=mix(stop,outer,progress);travel=(x-stop)/2.85;
        walk=Math.min(1,(p-11.55)/.3,clamp((14.65-p)/.3));
        bounce=-Math.abs(Math.sin(travel/40*TAU))*2.6*walk;
      }
      if(!measured)measure();
      const blinkTime=(p+1.3)%3.7;
      const blink=blinkTime<.17?.08+.92*Math.abs(Math.cos(blinkTime/.17*PI)):1;
      bird.pose({x,y:376,scale:2.85,yaw,walk,travel,turn,carry,point,pointNumber,wave,wavePhase,nod,blink,aim,bounce});
      emailBox?.classList.toggle("email-pointed",point>.65);
      svg.dataset.state=state;svg.dataset.yaw=yaw.toFixed(1);svg.dataset.point=String(pointNumber);svg.dataset.extension=point.toFixed(3);
    };
  };
})();
