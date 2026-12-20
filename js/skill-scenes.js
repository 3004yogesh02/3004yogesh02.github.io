/* Eight original skill characters, eight different miniature scenes.
 * Parts are authored as separate SVG shapes with their own pivots.
 * Each story has its own choreography, not a shared idle/reach animation. */
(() => {
  "use strict";
  const NS="http://www.w3.org/2000/svg", PI=Math.PI, TAU=PI*2;
  const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)), sm=x=>{x=clamp(x);return x*x*(3-2*x)}, mix=(a,b,t)=>a+(b-a)*t;
  const S=(p,a,b)=>sm((p-a)/(b-a)), pulse=(p,a,b,c,d)=>S(p,a,b)*(1-S(p,c,d));
  const set=(n,at)=>Object.entries(at).forEach(([k,v])=>n.setAttribute(k,typeof v==="number"?v.toFixed(3):v));
  const mk=(parent,tag,at={},markup="")=>{const n=document.createElementNS(NS,tag);set(n,at);if(markup)n.innerHTML=markup;parent.append(n);return n};
  const G=(p,at={},markup="")=>mk(p,"g",at,markup);
  const box=(x,y,w,h,fill,rx=7)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"/>`;
  const eye=(x,y,w=12,h=12)=>`<path class="skill-eye" d="M${x-w} ${y}q0-${h} ${w}-${h}t${w} ${h}q-${w}-6-${w*2} 0Z" fill="#fff7ef"/>`;
  const beak=(x,y,c="#ffcd48",shadow="#e18b32",w=25,h=13)=>`<g transform="translate(${x} ${y})"><path d="M0-5Q${w*.63}-13 ${w-1}-3Q${w+6}9 ${w*.48}${h}L0 7Q-6 2 0-5Z" fill="${shadow}"/><path d="M0-8Q${w*.63}-16 ${w-1}-6Q${w+5}5 ${w*.48}8L0 3Q-5-2 0-8Z" fill="${c}"/><path d="M4-9q${w*.27}-4 ${w*.53}-1" fill="none" stroke="#ffe89d" stroke-width="2.5" stroke-linecap="round"/></g>`;
  const foot=(x,y,col="#ffd35b",w=16)=>`<path d="M${x-5} ${y-6}h${w}q6 0 6 4t-6 4h-${w+2}q-5 0-4-4t5-4Z" fill="${col}"/>`;
  const star=(x,y,col="#ffdd72")=>`<path d="M${x} ${y-7}l2 5 5 2-5 2-2 5-2-5-5-2 5-2Z" fill="${col}"/>`;
  function backdrop(svg,wall,floor,accent,variant=0){
    svg.innerHTML=`<rect width="250" height="146" rx="10" fill="${wall}"/><circle cx="${variant%2?205:48}" cy="35" r="${variant%3?40:56}" fill="${accent}" opacity=".14"/><path d="M0 127H250V146H0Z" fill="${floor}"/><path d="M0 127h250m-226 12h202" stroke="${accent}" opacity=".25" stroke-width="1.5"/><path d="M15 17h25M22 25h17" stroke="${accent}" stroke-width="3" opacity=".4" stroke-linecap="round"/>`;
  }
  const turn=(n,x,y,a)=>set(n,{transform:`rotate(${a} ${x} ${y})`});
  const shift=(n,x,y)=>set(n,{transform:`translate(${x} ${y})`});
  const blinks=(t,offset=0)=>{const p=(t+offset)%4.1;return p<.16?.09+.91*Math.abs(Math.cos(p/.16*PI)):1;};
  function blinkHead(head,t,offset){head.querySelectorAll(".skill-eye").forEach(e=>{e.style.transformBox="fill-box";e.style.transformOrigin="center bottom";e.style.transform=`scaleY(${blinks(t,offset)})`})}

  /* C++ — Wren, a chunky plum coder, sits on an adjustable chair.
     Alternating keystrokes, compile progress, lean-in, victory fist. */
  function cpp(svg){
    backdrop(svg,"#42366e","#50458a","#a093e2");
    G(svg,{},'<ellipse cx="71" cy="129" rx="48" ry="6" fill="#302658"/><path d="M24 68V105q0 9 11 9h50" stroke="#bb9fe8" stroke-width="8" stroke-linecap="round" fill="none"/><rect x="15" y="54" width="18" height="51" rx="8" fill="#7662b2"/><path d="M68 115v11m-22 2h44" stroke="#b19bd7" stroke-width="5" stroke-linecap="round"/>');
    const bird=G(svg,{transform:"translate(76 105)"},`<path d="M-40-16q-22-5-15-20 15 3 21 8Z" fill="#46377e"/><path d="M-35-15Q-41-43-12-47 26-50 34-22 42 4 8 8-26 12-35-15Z" fill="#8a65c8"/><path d="M-26-18Q-3-34 15-21 35 2 7 6-16 7-26-18Z" fill="#b4a1ec"/><path d="M-22 2q17 0 20 12m15-12 14 12" stroke="#eca746" stroke-width="6" stroke-linecap="round"/>${foot(-4,15)}${foot(27,15,"#f8b649")}`);
    const head=G(bird,{},`<path d="M-34-49Q-39-77-14-88 5-97 29-81 49-64 33-43 17-28-9-34-29-39-34-49Z" fill="#6550a9"/><path d="M-30-67Q-24-87-4-89" stroke="#b69bf1" fill="none" stroke-width="4" stroke-linecap="round"/><path d="M-25-82q-5-17 9-18l13 13q9-17 20-12l-1 17" fill="#a887eb"/><g transform="translate(3 -62)"><rect x="-29" y="-15" width="29" height="22" rx="8" fill="#38326a"/><rect x="5" y="-15" width="30" height="22" rx="8" fill="#38326a"/><path d="M0-8h6" stroke="#fad274" stroke-width="4"/>${eye(-14,1,8,11)}${eye(19,1,8,11)}<path d="M-24-11h15m20 0h14" stroke="#d8c9fc" opacity=".5" stroke-width="2.5" stroke-linecap="round"/></g>${beak(26,-53,"#ffc64f","#e69840",19,10)}`);
    const desk=G(svg,{},'<path d="M109 111h130v8H109z" fill="#816dc2"/><path d="M128 117v20m99-20v20" stroke="#6959a5" stroke-width="7" stroke-linecap="round"/><rect x="131" y="25" width="105" height="70" rx="9" fill="#9b89db"/><rect x="137" y="31" width="93" height="57" rx="5" fill="#201e46"/><path d="M143 42h80" stroke="#564d91" stroke-width="2"/><circle cx="144" cy="37" r="2.5" fill="#ff89aa"/><circle cx="151" cy="37" r="2.5" fill="#ffdb76"/><text x="144" y="57" font-size="11" font-family="monospace" fill="#8feaef">int main()</text><path d="M147 64h19m-18 6h43" stroke="#bd9ffc" stroke-width="2.4" stroke-linecap="round"/><rect x="142" y="78" width="78" height="5" rx="2.5" fill="#514779"/><path d="M177 95v7h-14v6h42v-6h-13v-7" fill="#a397db"/><path d="M119 101h82l9 9h-98Z" fill="#d7c1ef"/><path d="M125 104h76m-80 4h85" stroke="#8971ba" stroke-dasharray="3.5 3" stroke-width="2"/>');
    const bar=mk(desk,"rect",{x:142,y:78,width:0,height:5,rx:2.5,fill:"#77e5c6"});
    const armBack=G(svg,{},'<path d="M94 77q11-8 23 7l12 16q1 6-7 5-19-9-32-15-4-8 4-13Z" fill="#694ca8"/><path d="M94 82q9-5 16 2" stroke="#b9a4e8" stroke-width="3" fill="none" stroke-linecap="round"/>');
    const armNear=G(svg,{},'<path d="M67 79q13-9 28 2l34 21q5 7-6 8-32-2-55-15-10-8-1-16Z" fill="#4d3a91"/><path d="M70 80q11-6 22 1l17 10" fill="none" stroke="#9b83d7" stroke-width="3.5" stroke-linecap="round"/>');
    const ok=G(svg,{opacity:0},'<circle cx="211" cy="64" r="12" fill="#41bf9b"/><path d="m205 64 4 4 8-10" fill="none" stroke="#fff8d9" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>');
    return t=>{
      const p=t%6.8,typing=p<2.6||p>=6.2,compile=pulse(p,2.55,2.8,4.1,4.5),win=pulse(p,4.25,4.6,5.55,6.12),tap=typing?Math.sin(p*15):0;
      turn(armBack,95,83,typing?5*Math.sin(p*15+PI): -3+win*10);
      turn(armNear,76,84,typing?5*tap: -4-58*win+5*win*Math.sin(p*12));
      turn(head,0,-38,7*compile-9*win+1.5*tap);
      set(bar,{width:78*S(p,2.6,4.1),opacity:p<2.6||p>6.1?0:1});set(ok,{opacity:win});
      set(bird,{transform:`translate(76 ${105-3*win*Math.abs(Math.sin(p*6))})`});
      blinkHead(head,t,.7);svg.dataset.action=typing?"typing":win>.05?"celebrate":"compile";
    };
  }

  /* Python — Sunny, a long-beaked cream-and-blue bird. A lever starts a
     sorting machine; colored packages travel, then fall into their bins. */
  function python(svg){
    backdrop(svg,"#355a78","#406c89","#86d2e8",1);
    G(svg,{},'<path d="M133 28h100v67h-100z" fill="#436a94" stroke="#8aace0" stroke-width="3"/><rect x="142" y="35" width="81" height="51" rx="6" fill="#273b65"/><path d="M150 73V46m0 27h65" fill="none" stroke="#7196b4" stroke-width="2"/><path d="M161 69v-9m17 9V49m17 20V42m17 27V53" stroke="#f7ce5a" stroke-width="7" stroke-linecap="round"/><g transform="translate(222 33)"><path d="M-12 1v-7q0-7 7-7h6q6 0 6 7v6H-3v5H-7q-5 0-5-4Z" fill="#5db8ef"/><path d="M12-4v8q0 7-7 7h-6q-6 0-6-7v-6H3v-5h4q5 0 5 3Z" fill="#ffd44b"/></g><path d="M122 94h114v13H122z" fill="#9fbae5"/><path d="M127 98h105" stroke="#496694" stroke-width="4" stroke-dasharray="8 5"/><path d="M133 107v17m90-17v17" stroke="#7494bc" stroke-width="6" stroke-linecap="round"/><path d="M191 113h45l-5 25h-36Z" fill="#df8ea9"/><path d="M192 115h43" stroke="#ffbed1" stroke-width="4" stroke-linecap="round"/>');
    const blocks=Array.from({length:3},(_,i)=>G(svg,{},box(-7,-6,14,12,["#ffd76b","#71dccb","#f981a7"][i],3)));
    const lever=G(svg,{},'<rect x="122" y="105" width="23" height="22" rx="4" fill="#2d426d"/><path d="M133 108 123 75" stroke="#9ac6de" stroke-width="6" stroke-linecap="round"/><circle cx="123" cy="75" r="8" fill="#f57593"/>');
    const bird=G(svg,{transform:"translate(66 128)"},`<path d="M-27-34q-30-14-35 0 10 14 32 15" fill="#3087b6"/><path d="M-39-30Q-32-60 3-57 27-56 38-32 48-5 15-9-21 0-39-15Z" fill="#61b8e4"/><path d="M0-44q30-6 34 17 2 20-24 18-14-6-10-35" fill="#ffdf85"/><path d="M-17-9v6m31-6v6" stroke="#df9e37" stroke-width="6" stroke-linecap="round"/>${foot(-17,0)}${foot(14,0)}`);
    const head=G(bird,{},`<path d="M-4-49q-8-21 8-34 8-10 25-7 24 4 23 29-4 24-25 26-21 0-31-14Z" fill="#ffcf52"/><path d="M-1-75Q9-92 27-85" fill="none" stroke="#ffed9e" stroke-width="4" stroke-linecap="round"/><path d="M7-86Q-6-102 7-105l12 15 6-16 8 17" fill="#f39754"/>${eye(31,-63,10,12)}${beak(43,-58,"#ffb449","#e7843c",30,11)}`);
    const arm=G(bird,{},'<path d="M-26-43q13-7 27 1L63-54q9-1 9 6-3 9-20 12L2-18q-22 7-33-9-5-11 5-16Z" fill="#287bad"/><path d="M-24-40q13-5 28 2l39-9" stroke="#83d8ee" fill="none" stroke-width="4" stroke-linecap="round"/>');
    return t=>{
      const p=t%7.4,operate=pulse(p,.35,1.0,1.45,2.0),cheer=pulse(p,5.3,5.7,6.5,7.0),angle=18*operate;
      turn(lever,133,108,-24*operate);turn(arm,-16,-36,angle-30*cheer);turn(head,16,-48,8*operate-7*cheer);
      blocks.forEach((n,i)=>{const f=clamp((p-1.5-i*.75)/2.5),on=p>1.5+i*.75&&f<1;
        set(n,{transform:`translate(${mix(132,218,sm(f/.78))} ${f<.78?88:mix(88,125,sm((f-.78)/.22))}) rotate(${f>.78?(f-.78)*130:0})`,opacity:on?1:0});
      });set(bird,{transform:`translate(66 ${128-3*cheer*Math.abs(Math.sin(p*8))})`});blinkHead(head,t,1.4);
      svg.dataset.action=operate>.05?"pull-lever":cheer>.05?"cheer":"sort";
    };
  }

  /* ESP32 — a tiny coral chick with a broad helmet/goggles and a crouched
     soldering pose at an electronics bench; she lifts the iron to inspect. */
  function esp32(svg){
    backdrop(svg,"#255867","#337681","#8adacf",2);
    G(svg,{},'<rect x="140" y="97" width="99" height="8" rx="3" fill="#accdc8"/><path d="M153 105V139m75-34v34" stroke="#78a9aa" stroke-width="6" stroke-linecap="round"/><g transform="translate(151 51)"><path d="M0 0h77v43H0Z" fill="#246d70" stroke="#6fe1c5" stroke-width="3" stroke-linejoin="round"/><rect x="19" y="9" width="31" height="26" rx="4" fill="#a4c6d5"/><path d="M24 14h20m-20 6h20m-20 6h20" stroke="#547f9a" stroke-width="2"/><path d="M60 9h10v6H60v6h10v6H60" fill="none" stroke="#ffe777" stroke-width="2.5"/><path d="M8 5h6m-6 8h6m-6 8h6m-6 8h6m-6 8h6" stroke="#f5db80" stroke-width="3" stroke-linecap="round"/><rect x="-6" y="14" width="11" height="16" rx="3" fill="#b6cbd1"/><circle class="esp-led" cx="65" cy="35" r="3.8" fill="#4b8c85"/></g><g transform="translate(229 109)"><rect x="-20" y="-10" width="25" height="17" rx="3" fill="#554c87"/><path d="M-19-2h20" stroke="#ffc55e" stroke-width="3" stroke-linecap="round"/></g>');
    const node=G(svg,{},'<ellipse cx="75" cy="131" rx="48" ry="5" fill="#21515f"/><path d="M27 114h78v9H27Z" fill="#6cb4b4"/><rect x="37" y="122" width="58" height="8" rx="3" fill="#28616d"/>');
    const bird=G(svg,{transform:"translate(77 116)"},`<path d="M-27-18q-22-10-21-1t23 13Z" fill="#b64770"/><path d="M-36-22Q-36-45-10-48 19-52 37-28 47-6 12-4-25 6-36-22Z" fill="#ee7778"/><path d="M-20-16Q0-37 29-17 27 2 1-3Z" fill="#ffb19a"/><path d="M-14-4v6m24-6v6" stroke="#f0a34c" stroke-width="6" stroke-linecap="round"/>${foot(-14,5)}${foot(10,5)}`);
    const head=G(bird,{},`<path d="M-31-49Q-31-76-7-85 20-94 41-68 56-42 19-37-15-21-31-49Z" fill="#f59372"/><path d="M-30-67q4-15 19-19" stroke="#ffbe9c" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M-20-82q-10-14 0-20l13 13 4-13 12 15" fill="#ee658f"/><rect x="-14" y="-68" width="54" height="23" rx="11" fill="#366b86" stroke="#addde8" stroke-width="3"/>${eye(18,-51,10,12)}<path d="M-8-64h15l-12 16" fill="#b0f0ec" opacity=".34"/>${beak(38,-49,"#ffd25e","#e9943e",19,10)}`);
    const hand=G(svg,{},'<path d="M56 86q12-9 30-4l42-8q10 0 10 8-2 8-16 11L86 108q-23 9-31-6-6-10 1-16Z" fill="#be4d82"/><path d="M58 86q14-5 23-1l21-4" stroke="#f7a0a7" stroke-width="3" stroke-linecap="round" fill="none"/><path d="M129 74 149 70" stroke="#404263" stroke-width="7" stroke-linecap="round"/><path d="M148 70l8 4" stroke="#dde7e2" stroke-width="4" stroke-linecap="round"/><path d="M155 74l5 3" stroke="#f7d696" stroke-width="2.5" stroke-linecap="round"/>');
    const smoke=G(svg,{opacity:0},'<path d="M160 72q-8-7 0-14t0-14" fill="none" stroke="#d5f0dc" stroke-width="2.4" stroke-linecap="round"/>'+star(160,77,"#fff0a2"));
    const wifi=G(svg,{opacity:0},'<g transform="translate(196 32)" fill="none" stroke="#8df4ce" stroke-width="3.5" stroke-linecap="round"><path d="M-20-5q20-16 40 0M-13 2q13-11 26 0M-6 9q6-5 12 0"/><circle cy="15" r="2.2" fill="#b5ffdc"/></g>');
    return t=>{
      const p=t%6.7,solder=pulse(p,.1,.45,2.8,3.3),test=pulse(p,3.65,4.03,5.75,6.2);
      turn(hand,62,90,-13*(1-solder)+2*solder*Math.sin(t*7));turn(head,5,-45,13*solder-13*test);
      set(smoke,{opacity:solder*.72,transform:`translate(0 ${-3*Math.sin(p*4)})`});
      set(wifi,{opacity:test,transform:`translate(196 32) scale(${.9+.1*Math.sin(t*5)}) translate(-196 -32)`});
      set(svg.querySelector(".esp-led"),{fill:test>.3?"#9bffc6":"#4b8c85"});
      set(bird,{transform:`translate(77 ${116+3*solder}) scale(${1+.04*solder} ${1-.08*solder})`});
      blinkHead(head,t,2);svg.dataset.action=solder>.05?"solder":test>.05?"wifi-test":"inspect";
    };
  }

  /* STM32 — Tall cobalt heron perched on books, adjusting an oscilloscope
     knob; the frequency changes as his wing turns the physical dial. */
  function stm32(svg){
    backdrop(svg,"#30466f","#425c83","#83badd",3);
    G(svg,{},'<rect x="18" y="122" width="91" height="16" rx="5" fill="#614c97"/><path d="M23 128h78" stroke="#dbc3ec" stroke-width="4" stroke-linecap="round"/><rect x="30" y="110" width="94" height="13" rx="4" fill="#e0a053"/><path d="M39 115h75" stroke="#ffdeb0" stroke-width="3" stroke-linecap="round"/><rect x="147" y="91" width="93" height="7" rx="3" fill="#8d9dce"/><path d="M158 98v39m73-39v39" stroke="#8294c0" stroke-width="6"/><rect x="146" y="24" width="95" height="68" rx="8" fill="#a7acd8"/><rect x="171" y="30" width="64" height="55" rx="5" fill="#233756"/><path d="M177 41h51m-51 12h51m-51 11h51m-51 11h51m-37-39v44m15-44v44" stroke="#4d6686" stroke-width="1.2"/><circle cx="158" cy="43" r="8" fill="#605f9c"/><circle cx="158" cy="72" r="6.5" fill="#55578b"/><g transform="translate(165 106)"><rect width="66" height="25" rx="4" fill="#277a75" stroke="#70d8b3" stroke-width="2"/><rect x="22" y="5" width="20" height="15" rx="3" fill="#39416c"/><path d="M9 6h13m20 0h13M9 19h13m20 0h13" stroke="#fbd985" stroke-width="2.5"/><circle cx="58" cy="18" r="3.2" fill="#92ffbb"/></g><path d="M158 77q-5 16 7 33" stroke="#9ec8e4" stroke-width="2.5" fill="none"/>');
    const trace=mk(svg,"path",{d:"",stroke:"#7af2b7","stroke-width":2.8,"stroke-linejoin":"round","stroke-linecap":"round",fill:"none"});
    const knob=G(svg,{},'<circle cx="158" cy="43" r="8" fill="#545a92"/><path d="M158 37v5" stroke="#f7dc93" stroke-width="2.5" stroke-linecap="round"/>');
    const bird=G(svg,{transform:"translate(82 110)"},`<path d="M-20-15q-27 5-33-12 12-6 28 1Z" fill="#3d58a0"/><path d="M-29-24Q-30-46 1-46 29-47 31-17 32-3 10-2-18 2-29-24Z" fill="#527dcc"/><path d="M3-45q23 5 25 24 0 19-15 20Q-7-8 3-45Z" fill="#9ad0ed"/><path d="M-13-2v9m26-9v9" stroke="#f1ab4b" stroke-width="6" stroke-linecap="round"/>${foot(-13,9)}${foot(13,9)}`);
    const head=G(bird,{},`<path d="M-3-35Q-15-58-6-80l19-1q-1 27 14 49Z" fill="#537ecc"/><path d="M-13-78Q-13-100 10-104 33-108 48-90 60-68 36-57 8-45-7-66Z" fill="#7298e3"/><path d="M-7-85q3-12 16-15" stroke="#b0dbf5" stroke-width="4" stroke-linecap="round" fill="none"/><path d="M-10-99q-10-7 1-10l14 7 13-7 7 9" fill="#4b6eb8"/>${eye(28,-77,10,13)}${beak(42,-72,"#ffe174","#f7af4b",27,10)}`);
    // Long wing ends at the scope's dial. The bird's shoulder, elbow, and
    // feather tip are independently deformed as the knob turns.
    const wing=mk(svg,"path",{d:"",fill:"#3859a0"});
    const shine=mk(svg,"path",{d:"",stroke:"#8dbdec","stroke-width":3,fill:"none","stroke-linecap":"round"});
    return t=>{
      const p=t%7.2,adjust=pulse(p,1.0,1.45,4.7,5.3),twist=adjust*Math.sin((p-1)*5.3),nod=pulse(p,5.5,5.85,6.55,7);
      const hx=mix(109,158,adjust),hy=mix(78,43,adjust)+twist*1.1;
      set(wing,{d:`M78 70Q90 59 110 67 Q${mix(112,136,adjust)} ${hy-9} ${hx} ${hy-6}Q${hx+10} ${hy-3} ${hx+4} ${hy+5} Q${mix(102,135,adjust)} ${hy+16} 101 94Q80 98 73 85 68 78 78 70Z`});
      set(shine,{d:`M82 73Q98 64 112 71 Q${mix(111,134,adjust)} ${hy-5} ${hx-4} ${hy-3}`});
      turn(knob,158,43,adjust*(95+twist*42));
      const n=adjust>.4?3+Math.round((twist+1)*1.2):2,dx=51/(n*2),path=['M177 68'];for(let j=0;j<n*2;j++)path.push('H'+(177+(j+.5)*dx).toFixed(1)+'V'+(j%2===0?43:68));path.push('H228');
      set(trace,{d:path.join(" ")});
      turn(head,4,-44,-8*adjust+6*nod*Math.sin(p*11));blinkHead(head,t,.6);
      svg.dataset.action=adjust>.05?"tune-scope":nod>.05?"satisfied":"watch";
    };
  }

  /* ROS 2 — pilot with an actual rover, rolling across the ground. The
     whole chassis traverses while the wheels turn and the pilot balances. */
  function ros(svg){
    backdrop(svg,"#344978","#48618c","#9cbaee",4);
    G(svg,{},'<path d="M0 94q46-31 91-10 42-35 84-15 35-23 75 7v51H0Z" fill="#405d88"/><path d="M10 140h230" stroke="#b4a3de" stroke-width="3" stroke-linecap="round" stroke-dasharray="11 10"/><path d="M21 116v-21m-7 4 7-5 8 5m190 17v-21m-7 4 7-5 8 5" stroke="#8dc7de" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" fill="none"/>');
    const rover=G(svg,{},'<ellipse cx="0" cy="8" rx="66" ry="7" fill="#263c69" opacity=".6"/><rect x="-65" y="-33" width="130" height="31" rx="12" fill="#647ecf"/><rect x="-57" y="-37" width="114" height="19" rx="8" fill="#b6caf1"/><path d="M17-33h36" stroke="#d9e5f9" stroke-width="3" stroke-linecap="round"/><circle cx="44" cy="-18" r="7" fill="#365590"/><circle cx="44" cy="-18" r="3.5" fill="#7cf1d5"/><path d="M53-35v-26" stroke="#f5c564" stroke-width="4.5" stroke-linecap="round"/><circle cx="53" cy="-61" r="4.3" fill="#ffdf82"/>');
    const wheels=[-43,42].map(x=>G(rover,{transform:`translate(${x} -1)`},'<g class="wheel"><circle r="15" fill="#282b52"/><circle r="10" fill="#53649d"/><path d="M0-11v22M-11 0h22" stroke="#91a5dc" stroke-width="3.2" stroke-linecap="round"/><circle r="4.5" fill="#c5c8ed"/></g>'));
    const driver=G(rover,{transform:"translate(-10 -34)"},`<path d="M-23-20q-27-7-27 8 15 5 26 5Z" fill="#c35a56"/><path d="M-36-19Q-33-42-10-48 18-53 36-32 46-6 9-4-24 4-36-19Z" fill="#f28e55"/><path d="M5-40q27 7 28 23 0 16-14 13-7-8-14-36Z" fill="#ffcc7c"/><path d="M-20-13 2-1m11-11 12 11" stroke="#f7c064" stroke-width="7" stroke-linecap="round"/>${foot(-2,0)}${foot(25,0,"#f2ac49")}`);
    const head=G(driver,{},`<path d="M-32-56Q-37-82-8-87 14-95 34-73 48-43 16-37-18-35-32-56Z" fill="#f7a85d"/><path d="M-33-66q-1-19 21-21 22-9 43 10l7 10-12-2Q1-81-21-70Z" fill="#496fae"/><path d="M-24-77q10-12 26-10" stroke="#8db8e5" stroke-width="4" stroke-linecap="round" fill="none"/>${eye(17,-58,12,13)}${beak(29,-50,"#ffdb67","#eaa64b",24,11)}<path d="M-27-42q-9 11-22 5l10 8 18-5" fill="#55c4ca"/>`);
    const wing=G(driver,{},'<path d="M-22-36q15-9 30-1l36 17q6 7-5 9L0-15q-19 0-24-9-5-9 2-12Z" fill="#c45d57"/><path d="M-19-34q14-6 27-1" stroke="#ffac7a" stroke-width="4" stroke-linecap="round" fill="none"/>');
    G(rover,{},'<path d="M29-49 38-29" stroke="#4b5289" stroke-width="5" stroke-linecap="round"/><ellipse cx="28" cy="-50" rx="11" ry="5" fill="#737fc4" stroke="#bacbf0" stroke-width="3"/>');
    const dust=G(svg,{opacity:0},'<circle r="6" fill="#b9bde4"/><circle cx="-9" cy="3" r="4" fill="#8496d0"/><circle cx="-17" cy="5" r="3" fill="#b6bce5"/>');
    return t=>{
      const p=t%6.4,q=p<2.8?sm(p/2.8):1-sm((p-3.1)/2.9),x=mix(79,175,q),speed=(p<2.8?Math.sin(PI*p/2.8):p>3.1?Math.sin(PI*clamp((p-3.1)/2.9)):0);
      set(rover,{transform:`translate(${x} ${126-2*speed*Math.abs(Math.sin(p*10))}) rotate(${speed*2.2*Math.sin(p*7)})`});
      wheels.forEach(n=>set(n.querySelector(".wheel"),{transform:`rotate(${(x-79)*3.8})`}));
      set(driver,{transform:`translate(-10 -34) rotate(${(p<2.8?-1:1)*speed*9+2*Math.sin(p*6)})`});
      turn(head,4,-39,3*speed*Math.sin(t*6));turn(wing,-16,-28,3*Math.sin(t*5)*speed);
      set(dust,{transform:`translate(${p<2.8?x-75:x+73} 133)`,opacity:speed*.55});
      blinkHead(head,t,1.7);svg.dataset.action="drive-and-steer";
    };
  }

  /* Linux — a black-and-cream penguin bracing its feet and pulling a
     cable. After the plug reaches the rack, the server boots in sequence. */
  function linux(svg){
    backdrop(svg,"#3b3765","#554579","#a497d7",5);
    G(svg,{},'<rect x="159" y="17" width="77" height="112" rx="9" fill="#66649b"/><rect x="166" y="24" width="63" height="98" rx="5" fill="#2e315b"/><g fill="#4d4c80"><rect x="172" y="30" width="51" height="21" rx="4"/><rect x="172" y="55" width="51" height="21" rx="4"/><rect x="172" y="80" width="51" height="21" rx="4"/></g><path d="M179 38h28m-28 25h28m-28 25h28" stroke="#8d8cc3" stroke-width="3" stroke-linecap="round"/><rect x="174" y="107" width="19" height="10" rx="3" fill="#171d3b"/><path d="M200 107h18" stroke="#aaa1d6" stroke-width="3" stroke-linecap="round"/><path d="M167 130v7m61-7v7" stroke="#9894c5" stroke-width="5" stroke-linecap="round"/>');
    const leds=[40,65,90].map(y=>mk(svg,"circle",{cx:217,cy:y,r:3.3,fill:"#756e9c"}));
    const cable=mk(svg,"path",{d:"",stroke:"#b8a6e0","stroke-width":4.4,fill:"none","stroke-linecap":"round"});
    const bird=G(svg,{},`<g class="penguin-feet"><path d="M-20-12v13m40-13v13" stroke="#eaa94a" stroke-width="8" stroke-linecap="round"/>${foot(-23,4,"#ffc75a",20)}${foot(20,4,"#ffcf5d",20)}</g><path d="M-40-29Q-47-59-30-77-31-106-1-109 31-111 35-83 52-63 47-31 46-3 4-3-32 0-40-29Z" fill="#282947"/><path d="M-34-80Q-25-103-6-103" stroke="#7068a2" stroke-width="4" stroke-linecap="round" fill="none"/><path d="M-15-69Q0-84 21-65 44-42 30-17 17 0-7-7-32-14-26-40Z" fill="#f7eadc"/>${eye(17,-75,10,12)}${beak(30,-72,"#ffd15f","#e9a14a",26,10)}<path d="M-33-45q-16 18-2 27 11-1 18-16" fill="#3e3d66"/>`);
    const arm=mk(svg,"path",{fill:"#3d3c64",d:""});const plug=G(svg,{},'<rect x="-8" y="-5" width="16" height="10" rx="3" fill="#94a1d5"/><path d="M8-2.5h7m-7 5h7" stroke="#ffdb8d" stroke-width="2.5" stroke-linecap="round"/>');
    const boot=G(svg,{opacity:0},star(154,31,"#9bf0c4")+star(240,16,"#d9c7ff"));
    return t=>{
      const p=t%8.4,pull=pulse(p,.2,.6,2.9,3.5),connect=S(p,2.9,4.15),unplug=S(p,6.6,7.9),clip=connect*(1-unplug),hx=mix(116-9*pull,171,clip),hy=mix(97,113,clip),x=mix(72,95,clip)-9*pull*Math.sin(p*8);
      set(bird,{transform:`translate(${x} 126) scale(.93) rotate(${-13*pull+7*clip} 0 0)`});
      set(cable,{d:`M${hx-3} ${hy}Q${hx-38} 139 112 139T142 146`});
      set(plug,{transform:`translate(${hx} ${hy}) rotate(${-12*(1-clip)})`});
      set(arm,{d:`M${x+16} 88 Q${x+26} 76 ${hx-8} ${hy-5}Q${hx+6} ${hy-3} ${hx+1} ${hy+5} Q${x+24} 113 ${x+8} 103  Z`});
      leds.forEach((n,i)=>set(n,{fill:p>4.2+i*.4&&p<7?"#85f2b9":"#756e9c"}));
      set(boot,{opacity:pulse(p,5.2,5.5,6.2,6.6)});
      blinkHead(bird,t,2.3);svg.dataset.action=clip>.9?"boot-server":pull>.05?"tug-cable":"connect";
    };
  }

  /* KiCad — a mint crested architect on the RIGHT, sketching copper
     routes with a pencil on a tilted drafting display. The wing follows
     the actual cursor point while the copper path is drawn. */
  function kicad(svg){
    backdrop(svg,"#4e3c69","#675085","#f3aacf",6);
    G(svg,{},'<path d="M37 89 26 132m78-43 14 43" stroke="#a58bc8" stroke-width="7" stroke-linecap="round"/><path d="M15 21h117l-7 81H25Z" fill="#a194cb"/><path d="M21 27h104l-6 69H31Z" fill="#293952"/><path d="M30 31h88l-5 58H35Z" fill="#286b68" stroke="#78cdb1" stroke-width="2"/><g stroke="#487d77" stroke-width="1"><path d="M39 42h73m-75 11h74m-74 12h72m-70 12h68m-59-43v53m16-53v53m16-53v52m16-53v52"/></g><rect x="64" y="49" width="21" height="23" rx="3" fill="#47436b"/><path d="M59 54h5m-5 7h5m-5 7h5m21-14h5m-5 7h5m-5 7h5" stroke="#f8d68b" stroke-width="2.5"/><g fill="#ffda79"><circle cx="42" cy="41" r="3.4"/><circle cx="102" cy="79" r="3.4"/><circle cx="102" cy="39" r="3.4"/><circle cx="43" cy="81" r="3.4"/></g><path d="M119 126h105" stroke="#836cad" stroke-width="3" stroke-linecap="round"/>');
    const route=mk(svg,"path",{d:"M102 39H91L81 49M90 61H101V79",stroke:"#ffd562","stroke-width":3.3,fill:"none","stroke-linecap":"round","stroke-linejoin":"round","pathLength":100,"stroke-dasharray":"100","stroke-dashoffset":100});
    G(svg,{},'<rect x="165" y="104" width="67" height="10" rx="5" fill="#c6a9e6"/><path d="M194 113v15m-21 5h43" stroke="#9f86c7" stroke-width="5" stroke-linecap="round"/>');
    const bird=G(svg,{transform:"translate(190 106)"},`<path d="M26-21q29-15 31-3-8 16-30 15Z" fill="#2b929b"/><path d="M-34-18Q-38-46-8-50 16-61 39-38 52-9 22-3-13 5-34-18Z" fill="#5cd4ad"/><path d="M-29-27q8-18 25-16 23 13 17 35-9 12-26 5Z" fill="#a5ebc3"/><path d="M-13-1-25 17m32-18 12 16" stroke="#f3b94c" stroke-width="6" stroke-linecap="round"/>${foot(-30,17,"#ffe179",18)}${foot(11,17,"#f5ba52",18)}`);
    const head=G(bird,{},`<path d="M-30-53Q-40-72-24-91-5-108 16-97 44-82 34-58 22-34-8-37-21-40-30-53Z" fill="#51c5b0"/><path d="M-17-94Q3-106 20-93" stroke="#a9f2d3" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M13-97q3-12 16-9 8 5-7 12m9-2q14-10 22-4-2 7-20 9" fill="#f68d9d"/>${eye(-18,-70,12,13)}<g transform="translate(-30 -65) scale(-1 1)">${beak(0,0,"#ffca5c","#eaa14c",24,11)}</g><circle cx="-16" cy="-69" r="19" fill="none" stroke="#eadaaf" stroke-width="3.4"/><path d="M1-67h14" stroke="#eadaaf" stroke-width="3.4" stroke-linecap="round"/>`);
    const hand=mk(svg,"path",{d:"",fill:"#258b98"}),pen=G(svg,{},'<path d="M-19 18-2 2" stroke="#ffd078" stroke-width="6" stroke-linecap="round"/><path d="M-3 3 2-2" stroke="#fff6ce" stroke-width="2.6" stroke-linecap="round"/>');
    return t=>{
      const p=t%7.2,r=S(p,.3,3.2),check=pulse(p,4.3,4.7,6.4,6.9);let cx,cy;
      if(r<.34){cx=mix(102,91,r/.34);cy=39}else if(r<.54){cx=mix(91,81,(r-.34)/.2);cy=mix(39,49,(r-.34)/.2)}else if(r<.77){cx=mix(90,101,(r-.54)/.23);cy=61}else{cx=101;cy=mix(61,79,(r-.77)/.23)}
      cx=mix(cx,137,check);cy=mix(cy,62,check);
      set(route,{"stroke-dashoffset":100*(1-r),opacity:1-S(p,6.5,7.2)});
      set(pen,{transform:`translate(${cx} ${cy}) rotate(89)`});
      const hx=cx-10,hy=cy-13;
      set(hand,{d:`M188 71Q174 60 166 71Q146 ${hy-7} ${hx} ${hy-4}Q${hx-7} ${hy+2} ${hx+1} ${hy+9}Q143 ${hy+23} 181 94q17 6 17-10-1-7-10-13Z`});
      turn(head,0,-40,8*Math.sin(r*PI)-7*check);blinkHead(head,t,1.3);
      svg.dataset.action=check>.05?"review-layout":"route-copper";
    };
  }

  /* MuJoCo — front-facing magenta/green bird and biped mirror one
     another's single-foot stance. The bird wobbles, flails, recovers. */
  function mujoco(svg){
    backdrop(svg,"#354f72","#456d85","#81cbd8",7);
    G(svg,{},'<rect x="138" y="13" width="103" height="111" rx="10" fill="#283f65" stroke="#8db7dc" stroke-width="3"/><g stroke="#4d7292" stroke-width="1.2"><path d="M148 29h82m-82 18h82m-82 18h82m-82 18h82m-82 18h82m-66-78v93m17-93v93m17-93v93m17-93v93"/></g><path d="M152 115h75" stroke="#b5e2dc" stroke-width="2.5" stroke-linecap="round"/><ellipse cx="70" cy="128" rx="41" ry="5" fill="#263c59"/>');
    const sim=G(svg,{transform:"translate(190 113)"});
    const rleg=mk(sim,"path",{stroke:"#ffd073","stroke-width":7,fill:"none","stroke-linecap":"round","stroke-linejoin":"round"}),lleg=mk(sim,"path",{stroke:"#f5b34d","stroke-width":7,fill:"none","stroke-linecap":"round","stroke-linejoin":"round"});
    const robot=G(sim,{},'<path d="M-20-42h40l-9 30h-23Z" fill="#b9c4e8" stroke="#8a97cf" stroke-width="3.5" stroke-linejoin="round"/><rect x="-14" y="-58" width="28" height="20" rx="6" fill="#e1def0"/><rect x="-11" y="-54" width="22" height="9" rx="4" fill="#34457a"/><path d="M-6-50h3m6 0h3" stroke="#8debc9" stroke-width="3" stroke-linecap="round"/><path d="M-19-34-31-23M19-34 31-23" stroke="#ffcb67" stroke-width="6" fill="none" stroke-linecap="round"/><circle cy="-26" r="5" fill="#6b83cd"/>');
    const bird=G(svg,{},`<path d="M-31-26Q-31-53-2-58 23-61 35-31 43-6 16-5-14 3-31-26Z" fill="#d856ab"/><path d="M-22-30Q0-47 26-29 31-11 10-6-12-5-22-30Z" fill="#f396cb"/><path d="M-28-60Q-37-83-16-96 1-110 23-96 45-80 32-55 15-35-10-43-24-46-28-60Z" fill="#e26aaf"/><path d="M-21-82q6-18 24-19" stroke="#ffb5d8" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M-11-98Q-18-117-3-116L10-99Q20-117 29-109l-6 16" fill="#a7d75f"/>${eye(-13,-72,10,14)}${eye(18,-72,10,14)}<g transform="translate(2 -66)"><path d="M-13-5Q0-15 13-5 20 6 4 10-16 9-13-5Z" fill="#ed9c38"/><path d="M-14-8Q0-16 13-8 20 3 5 5-16 5-14-8Z" fill="#ffdb62"/><path d="M-7-9q7-4 15 0" stroke="#fff1b4" stroke-width="3" stroke-linecap="round" fill="none"/></g>`);
    const leftFoot=G(svg,{},'<path d="M0-19V-2" stroke="#f6b947" stroke-width="7" stroke-linecap="round"/>'+foot(-3,0));
    const rightFoot=G(svg,{},'<path d="M0-19V-2" stroke="#f6b947" stroke-width="7" stroke-linecap="round"/>'+foot(-3,0));
    const wingL=G(bird,{},'<path d="M-24-34Q-37-41-55-36-70-31-72-25-73-18-60-19L-31-12q15-3 12-14Z" fill="#a744a1"/><path d="M-28-33q-15-6-29 0" stroke="#ee8bc8" stroke-width="4" stroke-linecap="round" fill="none"/>');
    const wingR=G(bird,{},'<path d="M24-34Q37-41 55-36 70-31 72-25 73-18 60-19L31-12q-15-3-12-14Z" fill="#a744a1"/><path d="M28-33q15-6 29 0" stroke="#ee8bc8" stroke-width="4" stroke-linecap="round" fill="none"/>');
    const panic=G(svg,{opacity:0},'<path d="M21 20l-5-10m19 6 2-12M117 27l9-6" stroke="#ffe083" stroke-width="3" stroke-linecap="round" fill="none"/>');
    return t=>{
      const p=t%7.6,hold=pulse(p,.55,1.2,3.35,3.85),other=pulse(p,4.2,4.7,6.5,7.1);
      const wobble=pulse(p,2.0,2.35,3.12,3.55),tilt=8*hold-8*other+wobble*13*Math.sin(p*11);
      const cx=70+5*hold-5*other;
      set(bird,{transform:`translate(${cx} ${128-3*(hold+other)}) scale(.85) rotate(${tilt} 0 -11)`});
      set(leftFoot,{transform:`translate(${cx-16-10*other} ${128-19*other}) rotate(${-23*other}) scale(.85)`});
      set(rightFoot,{transform:`translate(${cx+16+10*hold} ${128-19*hold}) rotate(${23*hold}) scale(.85)`});
      turn(wingL,-24,-30,22*other-18*hold+30*wobble*Math.sin(p*15));
      turn(wingR,24,-30,-22*hold+18*other-30*wobble*Math.sin(p*15));
      turn(robot,0,-12,10*hold-10*other);
      set(lleg,{d:`M-10-13 Q-20 -5 ${-13-7*other} ${-11*other}`});
      set(rleg,{d:`M10-13 Q20 -5 ${13+7*hold} ${-11*hold}`});
      set(panic,{opacity:wobble*.9});blinkHead(bird,t,1.9);
      svg.dataset.action=wobble>.05?"wobble-recover":hold>.05||other>.05?"single-foot-balance":"stand";
    };
  }

  const builders={cpp,python,esp32,stm32,ros,linux,kicad,mujoco};
  window.PORTFOLIO_SKILL_SCENES=(svg,i)=>{
    const draw=builders[svg.dataset.skill]?.(svg)||(()=>{});
    return t=>draw(t+i*.33);
  };
})();
