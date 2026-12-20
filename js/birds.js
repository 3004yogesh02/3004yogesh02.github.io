/* Original animated lab crew. All shapes are SVG; movement is an articulated 2-D
   rig with timed character acting, a planted-foot gait, and staged cartoon gags.
   No external animation library. Distances: local SVG units. Time: seconds. */
(() => {
  "use strict";
  const $ = id => document.getElementById(id);
  const layer = $("bird-layer"), props = $("prop-layer"), effects = $("particle-layer"), rockets = $("rocket-layer");
  if(!layer || !props || !rockets || !effects) return;
  const NS="http://www.w3.org/2000/svg", PI=Math.PI, TAU=PI*2;
  const el=(name,attrs={})=>{const n=document.createElementNS(NS,name);Object.entries(attrs).forEach(([k,v])=>n.setAttribute(k,v));return n};
  const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)), mix=(a,b,p)=>a+(b-a)*p;
  const smooth=p=>{p=clamp(p);return p*p*(3-2*p)}, out=p=>1-Math.pow(1-clamp(p),3);
  const rand=(a,b)=>a+Math.random()*(b-a), choose=a=>a[Math.floor(Math.random()*a.length)];
  const set=(n,attrs)=>Object.entries(attrs).forEach(([k,v])=>n.setAttribute(k,typeof v==="number"?v.toFixed(3):v));
  const stateFree=b=>b.state==="idle"||b.state==="walk";
  // The silhouettes, palettes, crests, and wing shapes are deliberately distinct.
  // Eyes are expressive solid-white arches, not realistic spheres with pupils.
  const designs=[
    {
      name:"Orbit", color:"#7561c9", leg:"#eca93b", accent:"#ffd66a", lane:[340,630], scale:1.16, floor:576,
      tail:'<path d="M-30-36Q-62-31-54-13l31-6Z" fill="#45388f"/>',
      body:'<path class="bird-body" d="M-39-32Q-43-57-19-62 14-74 36-48 48-23 29-14 4-2-23-12-39-13-39-32Z" fill="#57429f"/><path d="M-32-29Q-26-53-1-50 32-47 31-24 27-11 7-11-20-11-32-29Z" fill="#9b86e9"/><path d="M-34-35q5-15 19-20" fill="none" stroke="#b29cf2" stroke-width="4" stroke-linecap="round"/>',
      neck:'<path d="M-17-38Q-21-61-5-73 17-79 28-52l-6 19Z" fill="#6c55bf"/>',
      head:'<path d="M-15-61Q-25-88 2-95 25-101 40-83 54-61 31-43 12-36-5-49Z" fill="#725ac7"/><path d="M-24-81Q-31-102-12-107l12 14Q-6-113 8-109l11 17Z" fill="#a78deb"/><path d="M-10-82Q2-97 22-90" fill="none" stroke="#ab92ec" stroke-width="4.5" stroke-linecap="round"/>',
      eye:'<path class="eye-open" d="M12-71c0-10 5-17 13-17s13 7 13 17q0 3-3 1-10-7-20 0-3 2-3-1Z" fill="#fff5ff"/>',
      wide:'<path class="eye-wide" d="M12-73c0-12 5-19 13-19s14 7 14 19q0 6-5 6H17q-5 0-5-6Z" fill="#fff5ff" opacity="0"/>',
      beak:'<path d="M36-69q18-11 28 2 7 10-7 16l-20-2q-8-7-1-16Z" fill="#e98a29"/><path d="M36-72q18-11 28 2 7 10-7 14l-20-1q-8-6-1-15Z" fill="#ffbb3a"/><path d="M41-74q9-4 16 0" stroke="#ffe184" stroke-width="4" fill="none" stroke-linecap="round"/>',
      wing:'<path d="M-28-47Q-2-61 10-41 18-25-7-18-32-12-36-30-38-40-28-47Z" fill="#493785"/><path d="M-25-45q18-10 28 3" stroke="#8f77d8" stroke-width="4.5" fill="none" stroke-linecap="round"/>',
      shoulder:[-14,-43], hip:-20
    },{
      name:"Pip", color:"#2bcabc", leg:"#f7a83b", accent:"#ffe272", lane:[565,847], scale:1.08, floor:580,
      tail:'<path d="M-27-42Q-53-57-61-39l27 20Z" fill="#197e9d"/><path d="M-30-30-53-21-33-14Z" fill="#40b5c8"/>',
      body:'<path class="bird-body" d="M-43-36Q-38-60-13-58 15-58 34-38 42-15 20-9-14 2-35-15-45-24-43-36Z" fill="#24a69f"/><path d="M-7-54Q20-49 32-33 38-15 16-11-3-6-17-15-4-30-7-54Z" fill="#9ae7cc"/><path d="M-37-38q8-12 20-14" stroke="#64e0ce" stroke-width="4" fill="none" stroke-linecap="round"/>',
      neck:'<path d="M2-29Q-7-59-2-74 3-84 21-79 37-59 24-37Z" fill="#29c4ad"/>',
      head:'<path d="M-6-78C-9-98 14-109 35-101 55-94 57-70 44-55 27-42 8-52-2-63Z" fill="#35cdb8"/><path d="M-4-79Q2-94 19-97" stroke="#9af2d4" stroke-width="4.5" fill="none" stroke-linecap="round"/><path d="M7-99Q-3-117 13-116l11 16-1-13 11 9-5 8Z" fill="#1e879c"/>',
      eye:'<path class="eye-open" d="M22-79c0-10 4-15 11-15s12 6 12 15q-6-4-11-4t-12 4Z" fill="#f4fffa"/>',
      wide:'<path class="eye-wide" d="M22-78c0-12 5-17 12-17s12 7 12 17q0 5-4 5H26q-4 0-4-5Z" fill="#f4fffa" opacity="0"/>',
      beak:'<path d="M42-75q21-7 31 7 4 10-12 13l-18-5q-7-8-1-15Z" fill="#e18f2e"/><path d="M42-77q20-8 30 5 5 9-10 12l-20-5q-6-6 0-12Z" fill="#ffd04b"/><path d="M48-78q11-3 18 3" stroke="#fff09c" fill="none" stroke-width="4" stroke-linecap="round"/>',
      wing:'<path d="M-34-45Q-9-54 4-32 8-20-11-16-36-11-41-28-43-37-34-45Z" fill="#197b9e"/><path d="M-32-43q18-7 27 4" stroke="#62c6d4" stroke-width="4.5" fill="none" stroke-linecap="round"/>',
      shoulder:[-22,-42], hip:-19
    },{
      name:"Mochi", color:"#f16c9d", leg:"#f6ac34", accent:"#ffe18a", lane:[785,1015], scale:1.13, floor:574,
      tail:'<path d="M-34-39Q-57-49-59-30-58-20-37-16Z" fill="#a43b9c"/><path d="M-35-30Q-56-28-48-13l20-4Z" fill="#d74397"/>',
      body:'<path class="bird-body" d="M-40-32Q-39-61-8-65 21-70 40-44 49-21 28-13 7-4-22-9-40-13-40-32Z" fill="#df3e85"/><path d="M-28-31Q-8-48 14-46 36-40 33-22 32-9 9-9-17-9-28-31Z" fill="#f683ab"/><path d="M-35-33Q-32-50-19-56" stroke="#fba6be" stroke-width="4" stroke-linecap="round" fill="none"/>',
      neck:'<path d="M-10-44l9-33 26-1 4 39-17 10Z" fill="#ed657f"/>',
      head:'<path d="M-20-64Q-24-85-4-97 21-110 43-90 61-71 42-49 22-34-5-45-15-50-20-64Z" fill="#ef766f"/><path d="M-15-91Q-28-111-8-118-5-103 7-103 4-121 18-120 30-111 19-99Z" fill="#b745ac"/><path d="M-11-83Q1-100 23-95" stroke="#ffb7a2" stroke-width="5" stroke-linecap="round" fill="none"/>',
      eye:'<path class="eye-open" d="M17-73c0-10 5-17 13-17s13 7 13 17q0 2-3 1-10-6-20 0-3 1-3-1Z" fill="#fff6f6"/>',
      wide:'<path class="eye-wide" d="M17-72c0-12 5-19 13-19s13 7 13 19q0 5-5 5H22q-5 0-5-5Z" fill="#fff6f6" opacity="0"/>',
      beak:'<path d="M39-70q16-10 27 1 8 11-7 17l-17-1q-9-6-3-17Z" fill="#e98b2b"/><path d="M39-73q16-10 27 1 8 11-7 16l-17-2q-9-5-3-15Z" fill="#ffcf45"/><path d="M44-75q9-3 17 1" stroke="#fff09c" stroke-width="4" stroke-linecap="round" fill="none"/>',
      wing:'<path d="M-27-48Q-1-54 13-35 19-23-8-17-31-12-36-30-39-40-27-48Z" fill="#a93d99"/><path d="M-26-46q17-7 30 6" fill="none" stroke="#e787c0" stroke-width="5" stroke-linecap="round"/>',
      shoulder:[-14,-43], hip:-20
    }
  ];
  window.PORTFOLIO_BIRD_DESIGNS=designs;
  const star=(color)=>'<path d="M0-7 2-2 7 0 2 2 0 7-2 2-7 0-2-2Z" fill="'+color+'"/>';
  const launcher='<path d="M-13-13h27q9 0 9 9v8q0 9-9 9h-27q-9 0-9-9v-8q0-9 9-9" fill="#8273df"/><rect x="14" y="-16" width="13" height="32" rx="6" fill="#a79bf3"/><ellipse cx="26" cy="0" rx="5" ry="10" fill="#45378b"/><rect x="-8" y="9" width="13" height="13" rx="5" fill="#53478f"/><path d="M-14-6h19" stroke="#c4b8ff" stroke-width="3.5" stroke-linecap="round"/>';
  const rocketArt='<path d="M-22-4Q-40-11-47 0q12 9 25 4Z" fill="#ff8b39"/><path d="M-23-3Q-38-6-41 0l18 3Z" fill="#ffe69d"/><path d="M-22-9Q-8-16 12-11L25 0 12 11Q-8 16-22 9Z" fill="#ffecfb"/><path d="M9-11 25 0 9 11Z" fill="#ff7095"/><path d="M-17-9-26-17-13-11m-4 20-9 8 13-6Z" fill="#fe7b95"/><circle cx="1" cy="0" r="6" fill="#5a77ca"/><circle cx="1" cy="0" r="3" fill="#a9e8fb"/>';
  const birds=[], flights=[], particles=[];
  let time=0,last=0,paused=matchMedia("(prefers-reduced-motion: reduce)").matches;
  let event=null,nextGag=2.8,queuedRocket=false;
  function legMarkup(d,near){
    return '<g class="'+(near?"near":"far")+'-leg"><path class="leg-line" d="M0-19v13" stroke="'+(near?d.accent:d.leg)+'" stroke-width="'+(near?7:6)+'" stroke-linecap="round" fill="none"/><g class="foot"><path d="M-5-6H8q8 0 8 5 0 4-6 4H-7q-6 0-5-4 0-5 7-5Z" fill="'+(near?d.accent:d.leg)+'"/><path d="M3-3h6" stroke="'+(near?"#ffed99":"#ffd06b")+'" stroke-width="2.5" stroke-linecap="round"/></g></g>';
  }
  class Bird {
    constructor(i,x,dir){
      this.i=i;this.d=designs[i];this.x=x;this.dir=dir;this.state="idle";this.t=0;this.duration=rand(.8,1.8);this.from=x;this.to=x;
      this.blinkAt=rand(1,4);this.blinkStart=-5;this.pose={};
      this.root=el("g",{class:"bird creature",role:"button",tabindex:0,"aria-label":this.d.name+" — tap to make this bird slip","data-state":"idle","data-name":this.d.name});
      this.root.innerHTML='<ellipse class="bird-shadow" cy="1" rx="37" ry="6" fill="#251d5a" opacity=".5"/><g class="bird-flip"><g class="bird-rig">'+
        this.d.tail+legMarkup(this.d,false)+legMarkup(this.d,true)+'<g class="bird-torso">'+this.d.body+this.d.neck+
        '<g class="bird-head">'+this.d.head+this.d.eye+this.d.wide+this.d.beak+'</g><g class="bird-launcher" opacity="0">'+launcher+'</g><g class="bird-wing">'+this.d.wing+'</g></g></g></g>'+
        '<g class="dizzy" opacity="0"><g class="dizzy-track"><g transform="translate(-25 -92)">'+star("#ffdd66")+'</g><g transform="translate(22 -91)">'+star("#fff1a5")+'</g><g transform="translate(0 -107) scale(.72)">'+star("#ffb6df")+'</g></g></g>';
      ["bird-shadow","bird-flip","bird-rig","bird-torso","bird-head","bird-launcher","bird-wing","eye-open","eye-wide","far-leg","near-leg","dizzy","dizzy-track"].forEach(k=>this[k]=this.root.querySelector("."+k));
      layer.append(this.root);
      this.root.addEventListener("click",()=>{if(paused)resume();if(stateFree(this)&&!event)startSlip(this)});
      this.root.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();this.root.dispatchEvent(new MouseEvent("click",{bubbles:true}))}});
      this.render(this.neutral());
    }
    neutral(){return {y:0,tilt:0,sx:1,sy:1,bob:0,lean:0,head:0,wing:0,leg1:0,leg2:0,lift1:0,lift2:0,launch:0,launchTilt:0,wide:0,dizzy:0};}
    setState(s,duration,to=this.x){
      this.state=s;this.t=0;this.duration=duration;this.from=this.x;this.to=clamp(to,this.d.lane[0]-12,this.d.lane[1]+10);this.root.dataset.state=s;
    }
    idle(){this.setState("idle",rand(.9,2.6));}
    face(dir){this.dir=dir<0?-1:1;}
    walk(){
      const [min,max]=this.d.lane;let destination=this.x+choose([-1,1])*rand(65,150);
      if(destination<min||destination>max)destination=this.x< (min+max)/2?Math.min(max,this.x+rand(65,140)):Math.max(min,this.x-rand(65,140));
      destination=clamp(destination,min,max);
      // Stop before entering another bird's personal space.
      for(const b of birds){
        if(b===this)continue;
        const reserved=stateFree(b)&&b.state==="walk"?b.to:b.x;
        // Reserve both current and intended positions to avoid two walkers crossing.
        const left=Math.min(b.x,reserved)-110,right=Math.max(b.x,reserved)+110;
        if(this.x<b.x && destination>left)destination=Math.max(this.x,left);
        if(this.x>b.x && destination<right)destination=Math.min(this.x,right);
      }
      if(Math.abs(destination-this.x)<24){this.idle();return;}
      this.face(destination-this.x);this.setState("walk",Math.abs(destination-this.x)/rand(55,72)+.24,destination);
    }
    step(dt){
      this.t+=dt;
      const p=clamp(this.t/this.duration), q=smooth(p), a=this.neutral();
      const distance=Math.abs(this.to-this.from), phase=distance*q/38;
      const stance=(cy)=>{
        cy=((cy%1)+1)%1;
        return cy<.5?[9.5-38*cy,0]:[-9.5+19*smooth((cy-.5)*2),9*Math.sin(PI*(cy-.5)*2)];
      };
      const walkPose=(amount=1)=>{
        const amp=Math.sin(PI*p)*.3+.7;
        const fade=Math.min(1,p*7,(1-p)*7)*amount;
        const f=stance(phase), n=stance(phase+.5);
        a.leg1=f[0]*fade;a.lift1=f[1]*fade;a.leg2=n[0]*fade;a.lift2=n[1]*fade;
        a.bob=-Math.abs(Math.sin(phase*TAU))*2.7*fade;
        a.lean=Math.sin(phase*TAU)*3*fade+2*fade;
        a.head=-a.lean*.65; a.wing=Math.sin(phase*TAU)*14*fade*amp;
      };
      switch(this.state){
        case "idle":
          a.bob=-1.25*Math.sin(time*3+this.i*1.7);
          a.head=2.5*Math.sin(time*1.8+this.i);
          a.wing=2.5*Math.sin(time*2.3+this.i);
          break;
        case "walk":
          this.x=mix(this.from,this.to,q);walkPose();break;
        case "trip":
          this.x=mix(this.from,this.to,q);walkPose();a.head=mix(a.head,-7,smooth((p-.72)/.28));a.wide=smooth((p-.78)/.22);break;
        case "skid":
          this.x=mix(this.from,this.to,out(p));
          // Lean backwards and plant feet forwards; lift once as momentum runs out.
          a.tilt=mix(-7,-43,smooth(p));a.sx=1+.07*Math.sin(PI*p);a.sy=1-.07*Math.sin(PI*p);
          a.leg1=14+6*p;a.leg2=8+8*p;a.lift1=2+6*Math.sin(p*PI);a.lift2=1;
          a.wing=-52+15*Math.sin(p*PI);a.head=-7;a.wide=1;a.y=-3;
          break;
        case "tumble":
          this.x=mix(this.from,this.to,out(p));
          a.tilt=mix(-43,-89,out(p))+7*Math.sin(p*TAU)*(1-p);a.y=-7-5*Math.sin(PI*p);
          a.sx=1+.08*Math.sin(PI*p);a.sy=1-.12*Math.sin(PI*p);
          a.wing=-20*(1-p);a.head=-7*(1-p);a.leg1=15*(1-p);a.leg2=11*(1-p);a.wide=1-p;
          break;
        case "down":
          a.tilt=-89;a.y=-7;a.sy=.98;a.wing=-4;a.dizzy=1;a.head=2*Math.sin(time*7);break;
        case "recover":
          // rise through a little overshoot, land into a stable neutral pose.
          a.tilt=p<.7?mix(-89,11,smooth(p/.7)):mix(11,0,smooth((p-.7)/.3));
          a.y=-7*(1-q)-6*Math.sin(PI*p);a.sx=1+.06*Math.sin(PI*p);a.sy=1-.06*Math.sin(PI*p);
          a.wing=-32*Math.sin(PI*p);a.dizzy=1-smooth(p*2);break;
        case "crouch":
          a.sx=1+.18*q;a.sy=1-.23*q;a.wing=-12*q;a.head=-6*q;break;
        case "hop":
          this.x=mix(this.from,this.to,q);
          a.y=-57*4*p*(1-p);a.sx=1-.11*Math.sin(PI*p);a.sy=1+.11*Math.sin(PI*p);
          a.leg1=-6*Math.sin(PI*p);a.leg2=8*Math.sin(PI*p);a.lift1=8*Math.sin(PI*p);a.lift2=4*Math.sin(PI*p);
          a.tilt=13*Math.sin(PI*p*2);a.wing=-38*Math.sin(PI*p);a.wide=.65;break;
        case "land":
          a.sx=1+.17*Math.sin(PI*p);a.sy=1-.18*Math.sin(PI*p);a.wing=14*Math.sin(PI*p);break;
        case "aim":
          a.launch=smooth(p*2.6);a.launchTilt=mix(27,-5,smooth(p));a.wing=-40*smooth(p);a.lean=-5*smooth(p);a.head=6*smooth(p);
          a.sy=1-.05*Math.sin(PI*p);a.sx=1+.05*Math.sin(PI*p);break;
        case "recoil":
          this.x=mix(this.from,this.to,out(p));
          a.tilt=-18*Math.sin(PI*clamp(p*1.35));a.wing=-35*(1-q);a.launch=1-q;a.launchTilt=-13+31*q;a.head=-8*Math.sin(PI*p);
          a.sx=1+.11*Math.sin(PI*p);a.sy=1-.11*Math.sin(PI*p);break;
        case "wait":
          a.head=-7+4*Math.sin(this.t*8);a.bob=1.6*Math.sin(this.t*9);a.wide=.7;a.wing=-12;
          a.sx=1+.035*Math.sin(this.t*10);a.sy=1-.035*Math.sin(this.t*10);break;
        case "flinch":
          a.wide=1;a.sx=1+.13*Math.sin(PI*p);a.sy=1-.15*Math.sin(PI*p);a.wing=-42*smooth(p);a.tilt=-8*q;
          break;
      }
      this.render(a);
      if(this.t>=this.duration)this.finish();
    }
    finish(){
      switch(this.state){
        case "idle":
          if(event&&(event.a===this||event.b===this)){this.idle();break;}
          if(Math.random()<.82)this.walk();else this.setState("crouch",.22);break;
        case "walk": this.idle();break;
        case "trip":
          if(event?.a===this&&event.kind==="slip"){kickPeel(event.peel,this.dir);puff(this.x,this.d.floor-3,5,"#dcd2f7",false);this.skidDirection=this.dir;this.setState("skid",.6,this.x+this.skidDirection*66);}
          else this.idle();break;
        case "skid":this.setState("tumble",.36,this.x+(this.skidDirection||this.dir)*15);break;
        case "tumble":puff(this.x,this.d.floor-5,7,"#d3c4ee",false);this.setState("down",1.02);break;
        case "down":this.setState("recover",.62);break;
        case "recover":
          if(event?.kind==="slip"&&event.a===this){event=null;nextGag=time+rand(3.0,5.5);}
          this.idle();break;
        case "crouch":
          this.setState("hop",.62,this.x+this.dir*rand(20,33));break;
        case "hop":puff(this.x,this.d.floor,4,"#c7b7e5",false);this.setState("land",.22);break;
        case "land":this.idle();break;
        case "aim":
          if(event?.a===this && event.kind==="rocket"){launchRocket(event);this.setState("recoil",.64,this.x-this.dir*14);}
          else this.idle();break;
        case "recoil":this.idle();break;
        case "wait":this.idle();break;
        case "flinch":
          if(Math.random()<.28)this.setState("hop",.59,this.x-this.dir*32);
          else this.setState("skid",.56,this.x+this.skidDirection*54);
          break;
      }
    }
    drawFoot(node,base,delta,lift,hipY){
      const x=base+delta, y=-4-lift;
      const line=node.querySelector(".leg-line"), foot=node.querySelector(".foot");
      // Bent leg, actual ankle/foot translates relative to the body.
      const knee=(base+x)/2-2;
      line.setAttribute("d","M"+base+" "+hipY+" Q"+knee+" "+((hipY+y)/2)+" "+x+" "+y);
      set(foot,{transform:"translate("+x.toFixed(2)+" "+y.toFixed(2)+")"});
    }
    render(a){
      this.pose=a;
      const d=this.d;
      set(this.root,{transform:"translate("+this.x.toFixed(2)+" "+d.floor+") scale("+d.scale+")"});
      set(this["bird-shadow"],{rx:37*(1-.26*clamp(-a.y/60)),ry:5.5,opacity:.47-.20*clamp(-a.y/60)});
      set(this["bird-flip"],{transform:"scale("+this.dir+" 1)"});
      set(this["bird-rig"],{transform:"translate(0 "+a.y.toFixed(2)+") rotate("+a.tilt.toFixed(2)+" 0 -32) scale("+a.sx.toFixed(3)+" "+a.sy.toFixed(3)+")"});
      set(this["bird-torso"],{transform:"translate(0 "+a.bob.toFixed(2)+") rotate("+a.lean.toFixed(2)+" 0 -23)"});
      set(this["bird-head"],{transform:"rotate("+a.head.toFixed(2)+" 12 -60)"});
      set(this["bird-wing"],{transform:"rotate("+a.wing.toFixed(2)+" "+d.shoulder.join(" ")+")"});
      this.drawFoot(this["far-leg"],-14,a.leg1,a.lift1,d.hip+a.bob);
      this.drawFoot(this["near-leg"],9,a.leg2,a.lift2,d.hip+a.bob);
      const l=a.launch;
      set(this["bird-launcher"],{opacity:clamp(l*1.6),transform:"translate(23 -42) rotate("+a.launchTilt+") scale("+Math.max(.001,l)+")"});
      if(time>=this.blinkAt){this.blinkStart=time;this.blinkAt=time+rand(2.7,5.8);}
      const elapsed=time-this.blinkStart;const blink=elapsed<.17?Math.max(.08,Math.abs(Math.cos(elapsed/.17*PI))):1;
      const eye=this["eye-open"],wide=this["eye-wide"];
      // Eye shape closes as a straight white arc, then opens.
      set(eye,{opacity:1-a.wide,transform:"translate(0 "+(-75*(1-blink)).toFixed(2)+") scale(1 "+blink.toFixed(3)+")"});
      set(wide,{opacity:a.wide});
      set(this.dizzy,{opacity:a.dizzy});
      set(this["dizzy-track"],{transform:"rotate("+(Math.sin(time*4)*14).toFixed(1)+" 0 -95)"});
    }
  }

  function puff(x,y,count,color,stars=false){
    for(let i=0;i<count;i++){
      const n=el("g");n.innerHTML=stars?star(color):'<circle r="'+rand(4,11).toFixed(1)+'" fill="'+color+'"/>';
      effects.appendChild(n);
      const ang=rand(-PI,0),v=rand(17,72);
      particles.push({n,x,y,vx:Math.cos(ang)*v,vy:Math.sin(ang)*v,age:0,life:rand(.38,.83),rot:rand(-60,60),size:rand(.6,1.25),stars});
    }
  }
  function smoke(x,y,dir){
    const n=el("g");n.innerHTML='<circle r="8" fill="#b8a7e4"/><circle cx="-5" cy="-3" r="5" fill="#e3d7fb"/><circle cx="4" cy="4" r="5" fill="#a696db"/>';
    effects.append(n);particles.push({n,x,y,vx:-dir*26+rand(-10,10),vy:rand(-17,-4),age:0,life:.62,rot:0,size:.58,stars:false});
  }
  function pop(x,y){
    const n=el("g");n.innerHTML='<circle r="19" fill="#fcf1fe"/><circle cx="-15" cy="7" r="12" fill="#d7c3f0"/><circle cx="12" cy="-11" r="14" fill="#ece1fa"/><path d="M0-28 4-7 26-5 7 4 2 25-6 6-25 0-6-6Z" fill="#ffe378"/>';
    effects.append(n);particles.push({n,x,y,vx:0,vy:-8,age:0,life:.34,rot:0,size:.55,stars:false});
    puff(x,y,7,"#d7c9f1",false);puff(x,y,6,"#ffe18b",true);
    const scientist=$("scientist");if(scientist){scientist.classList.remove("scientist-surprised");void scientist.getBoundingClientRect();scientist.classList.add("scientist-surprised");}
  }
  function peelAt(x,y){
    const n=el("g",{transform:"translate("+x+" "+y+")"});
    n.innerHTML='<ellipse cy="0" rx="16" ry="3" fill="#2c225d" opacity=".55"/><path d="M-3-13q-8-3-12 4-4 7-13 6 14 8 26-1 7 10 22 4-9-3-12-11-3-8-11-2Z" fill="#f0b42d"/><path d="M-3-13q-7 0-9 8-5 4-12 3 14 5 22-3 5 8 17 6-8-4-10-10-1-7-8-4Z" fill="#ffdf56"/><path d="M-4-17l4-3 3 5" stroke="#915a4c" stroke-width="3.5" stroke-linecap="round" fill="none"/>';
    props.append(n);return {n,x,y};
  }
  function kickPeel(peel,dir){
    if(!peel)return;effects.append(peel.n);
    particles.push({n:peel.n,x:peel.x,y:peel.y,vx:dir*35,vy:-26,age:0,life:.65,rot:0,size:1,stars:false});
  }
  function startSlip(b){
    if(event||!stateFree(b))return false;
    const available=b.dir===1?b.d.lane[1]-b.x:b.x-b.d.lane[0];
    if(available<85)b.face(-b.dir);
    const approach=clamp(b.x+b.dir*43,b.d.lane[0]+2,b.d.lane[1]-2);
    const peel=peelAt(approach+b.dir*9,b.d.floor+1);
    event={kind:"slip",a:b,peel};b.setState("trip",.71,approach);return true;
  }
  function startRocket(){
    if(event)return false;
    const free=birds.filter(stateFree), pairs=[];
    for(const a of free)for(const b of free)if(a!==b&&Math.abs(a.x-b.x)>148)pairs.push({a,b});
    if(!pairs.length)return false;
    const {a,b}=choose(pairs);
    a.face(b.x-a.x);b.face(a.x-b.x);
    event={kind:"rocket",a,b,dir:a.dir,stage:"aim"};
    a.setState("aim",.90);b.setState("wait",3.8);
    return true;
  }
  function launchRocket(e){
    if(e!==event)return;
    e.stage="flight";
    const a=e.a,b=e.b,dir=e.dir;
    const x=a.x+dir*49*a.d.scale,y=a.d.floor-42*a.d.scale;
    const tx=b.x-dir*31,ty=b.d.floor-34;
    const node=el("g");node.innerHTML=rocketArt;rockets.append(node);
    puff(x,y,4,"#e1cdff",false);
    flights.push({node,x,y,tx,ty,dir,b,age:0,duration:clamp(Math.abs(tx-x)/280,.50,1.55),smokeAt:0});
  }
  function hit(r){
    pop(r.tx,r.ty);
    const target=r.b;
    // The cartoon puff startles the target. It rocks back, skids, and gets up.
    // Keep looking at the shooter and slide backwards away from the impact.
    target.face(-r.dir);
    target.skidDirection=r.dir;
    target.setState("flinch",.21);
    event=null;nextGag=time+rand(5.0,8);
  }
  birds.push(new Bird(0,434,1),new Bird(1,692,-1),new Bird(2,943,-1));
  const chaos=$("chaos"),pause=$("pause");
  function updatePause(){
    document.body.classList.toggle("motion-paused",paused);
    pause.textContent=paused?"Resume motion":"Pause motion";
    pause.setAttribute("aria-pressed",String(paused));pause.title=paused?"Resume laboratory animation":"Pause laboratory animation";
    document.dispatchEvent(new CustomEvent("portfolio-motion",{detail:{paused}}));
  }
  function resume(){paused=false;updatePause();}
  chaos.addEventListener("click",()=>{
    if(paused)resume();
    if(!startRocket())queuedRocket=true;
    else queuedRocket=false;
  });
  pause.addEventListener("click",()=>{paused=!paused;updatePause()});
  updatePause();
  const preference=matchMedia("(prefers-reduced-motion: reduce)");
  preference.addEventListener?.("change",e=>{if(e.matches){paused=true;updatePause();}});
  let onScreen=true;
  if("IntersectionObserver" in window){
    new IntersectionObserver(([entry])=>{onScreen=entry.isIntersecting},{threshold:.01}).observe($("scene"));
  }
  function tick(ts){
    const dt=last?Math.min(.04,(ts-last)/1000):0;last=ts;
    if(!paused&&!document.hidden&&!$("home").hidden&&onScreen){
      time+=dt;
      birds.forEach(b=>b.step(dt));
      // No competing gags. Let the acting breathe; give each surprise a setup, payoff, and recovery.
      if(!event&&(queuedRocket||time>nextGag)){
        if(queuedRocket){if(startRocket())queuedRocket=false;}
        else{
          const free=birds.filter(stateFree);
          const done=Math.random()<.62?startRocket():!!free.length&&startSlip(choose(free));
          if(!done)nextGag=time+1.2;
        }
      }
      for(let i=flights.length-1;i>=0;i--){
        const r=flights[i];r.age+=dt;
        const p=clamp(r.age/r.duration),prog=.7*p+.3*p*p;
        const arc=Math.min(31,Math.abs(r.tx-r.x)*.12);
        const x=mix(r.x,r.tx,prog),y=mix(r.y,r.ty,prog)-arc*Math.sin(PI*p);
        const dx=(r.tx-r.x)*(.7+.6*p),dy=(r.ty-r.y)*(.7+.6*p)-arc*PI*Math.cos(PI*p);
        const angle=Math.atan2(dy,dx||r.dir)*180/PI;
        set(r.node,{transform:"translate("+x.toFixed(2)+" "+y.toFixed(2)+") rotate("+angle.toFixed(2)+") scale(.68)"});
        if(r.age-r.smokeAt>.085){r.smokeAt=r.age;smoke(x-r.dir*18,y,r.dir);}
        if(p>=1){r.node.remove();flights.splice(i,1);hit(r);}
      }
      for(let i=particles.length-1;i>=0;i--){
        const p=particles[i];p.age+=dt;
        const q=clamp(p.age/p.life);p.x+=p.vx*dt;p.y+=p.vy*dt;
        p.vy+=(p.stars?66:12)*dt;p.vx*=Math.exp(-2*dt);p.rot+=dt*(p.stars?140:30);
        const size=p.size*(p.stars?1-.25*q:1+q*.8);
        set(p.n,{transform:"translate("+p.x.toFixed(2)+" "+p.y.toFixed(2)+") rotate("+p.rot.toFixed(2)+") scale("+size.toFixed(3)+")",opacity:Math.pow(1-q,1.2)});
        if(q>=1){p.n.remove();particles.splice(i,1);}
      }
    }
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
})();
