const clamp=(n,lo,hi)=>Math.min(hi,Math.max(lo,n));
const scene=`<path d="M0 165h540v73H0z" fill="#383938"/><path d="M0 199l132-16 113 20 137-33 158 20v48H0Z" fill="#161817"/><g fill="#555653" stroke="#c2c2b8" stroke-width="1"><path d="M0 149h119v55H0zm136-29h117v80H136zM300 131h128v67H300zm130 26h110v40H430z"/><path d="M149 120V96h23v24m38 0V86h12v34m103 11v-25h29v25m28 0v-31h15v31" fill="#72726e"/></g><g fill="none" stroke="#aeb0a7" opacity=".62"><path d="M12 166h95m-95 19h95m39-46h97m-97 24h97m-97 19h97m65-28h119m-119 20h119m13-2h86m-86 16h86"/><path d="M25 152v48m38-48v48m30-48v48m59-78v74m32-74v74m36-74v74m104-63v65m33-65v65m37-65v65m48-39v37m41-37v37"/></g><path d="M67 196q80-137 198-60t226 64" fill="none" stroke="#222423" stroke-width="8"/><path d="M68 191q76-130 198-61t224 61" fill="none" stroke="#c7c4b7" stroke-width="2"/><path d="M0 217h540m-540 8h540" stroke="#77776e" stroke-width="2" opacity=".66"/><circle cx="421" cy="48" r="33" fill="#d8d6c7" stroke="#ede8da" stroke-width="2"/><path d="M385 51q29 4 74-1m-68 11q22 2 74-2m-68 12h15" stroke="#a4a194" opacity=".6"/>`;
class HalationCompare extends HTMLElement{
 #value=50;#pose=50;#svg;#input;#clip;#seam;#plate;#light;#status;#gesture=null;#raf=0;
 #media=matchMedia("(prefers-reduced-motion: reduce)");
 #changeMotion=()=>{this.#discard();this.#render(this.#value)};
 #escape=e=>{if(e.key==="Escape"&&this.#gesture){e.preventDefault();this.#cancel()}};
 constructor(){
  super();this.attachShadow({mode:"open"});
  this.shadowRoot.innerHTML=`<style>
  :host{display:block;color:#f7ede8;font:500 .96rem/1.5 system-ui,sans-serif}.bench{overflow:hidden;border:1px solid #796866;border-radius:15px;background:linear-gradient(140deg,#3e3332,#242424 66%)}svg{display:block;width:100%;height:auto;touch-action:pan-y;user-select:none;cursor:ew-resize;background:#282323}.sheet{padding:1rem 1.15rem 1.15rem}h2{font:600 1.43rem/1.16 Georgia,serif;margin:0}p{margin:.38rem 0 .8rem;color:#e3d7ce}label{display:flex;align-items:center;gap:.5rem;flex-wrap:wrap;color:#f7dfd8;font-size:.91rem}input{accent-color:#ee9e91;width:min(63%,280px);height:44px}input:focus-visible{outline:3px solid #f9b3a2;outline-offset:3px}output{display:block;color:#e5b6aa;margin-top:.3rem;font-size:.83rem;letter-spacing:.04em}
  </style><article class="bench"><svg viewBox="0 0 720 359" aria-hidden="true">
  <defs><linearGradient id="bench" x2="0" y2="1"><stop stop-color="#484644"/><stop offset="1" stop-color="#302e2d"/></linearGradient><linearGradient id="rail"><stop stop-color="#585755"/><stop offset=".35" stop-color="#c8c1b3"/><stop offset=".49" stop-color="#9b9586"/><stop offset="1" stop-color="#736a63"/></linearGradient><linearGradient id="sky" x2="0" y2="1"><stop stop-color="#464641"/><stop offset="1" stop-color="#88887d"/></linearGradient><radialGradient id="safe"><stop stop-color="#d06556" stop-opacity=".55"/><stop offset="1" stop-color="#d06556" stop-opacity="0"/></radialGradient><pattern id="grain" width="13" height="8" patternUnits="userSpaceOnUse"><path d="M0 2h7m1 3h3m-8 2h6" stroke="#e1d8c3" stroke-opacity=".24" stroke-width=".7"/><circle cx="10" cy="1" r=".7" fill="#1b1e1b" opacity=".53"/></pattern><clipPath id="image"><rect x="89" y="78" width="540" height="238" rx="4"/></clipPath><clipPath id="proof"><rect class="proof-clip" x="89" y="78" width="270" height="238"/></clipPath></defs>
  <rect x="4" y="4" width="712" height="351" rx="18" fill="url(#bench)" stroke="#958e87" stroke-width="2"/>
  <path d="M28 79V27h58m547 0h59v52m0 202v50h-59m-547 0H28v-50" stroke="#a2998e" stroke-width="2" fill="none"/>
  <rect x="42" y="39" width="236" height="23" rx="4" fill="#292525" stroke="#86756f"/><text x="53" y="55" fill="#dfc3b2" font-family="monospace" font-size="12" letter-spacing="2">HALATION / CONTACT BENCH</text>
  <ellipse class="swell" cx="360" cy="139" rx="322" ry="143" fill="url(#safe)"/>
  <rect x="77" y="66" width="566" height="262" rx="9" fill="#1a1a19" stroke="url(#rail)" stroke-width="5"/>
  <g clip-path="url(#image)"><g transform="translate(89 78)"><rect width="540" height="238" fill="url(#sky)"/>${scene}<g transform="translate(3 -2)" opacity=".15" fill="none" stroke="#f09b83" stroke-width="2"><path d="M67 190Q147 52 267 130T490 193"/><circle cx="421" cy="48" r="33"/></g><rect width="540" height="238" fill="url(#grain)" opacity=".95"/></g>
  <g clip-path="url(#proof)"><g transform="translate(89 78)"><rect width="540" height="238" fill="#77766a"/>${scene}<rect width="540" height="238" fill="url(#grain)" opacity=".26"/></g></g></g>
  <g class="seam"><path d="M0 78v238" stroke="#f1ac95" stroke-width="2"/><circle cy="194" r="13" fill="#433632" stroke="#e9ad99" stroke-width="2"/><path d="M-5 190l-3 4 3 4m10-8 3 4-3 4" stroke="#f5c1ad" fill="none"/></g>
  <path class="plate" d="M82 67h554m-493-5h431" stroke="url(#rail)" stroke-width="4"/>
  <circle cx="666" cy="50" r="5" fill="#d17f70" stroke="#eabaac"/>
  </svg><div class="sheet"><h2>Registration comparison</h2><p>Slide to reveal the clean registered print over the grainier first proof.</p><label>Registered print share <input aria-label="Registered print share" type="range" min="0" max="100" value="50"></label><output aria-hidden="true"></output></div></article>`;
  const q=s=>this.shadowRoot.querySelector(s);
  this.#svg=q("svg");this.#input=q("input");this.#clip=q(".proof-clip");this.#seam=q(".seam");this.#light=q(".swell");this.#plate=q(".plate");this.#status=q("output");
  this.#input.addEventListener("input",()=>this.#commit(Number(this.#input.value),true));
  this.#svg.addEventListener("pointerdown",e=>this.#start(e));
  this.#svg.addEventListener("pointermove",e=>this.#move(e));
  this.#svg.addEventListener("pointerup",e=>this.#finish(e));
  for(const type of ["pointercancel","lostpointercapture"])this.#svg.addEventListener(type,e=>{if(this.#gesture?.id===e.pointerId)this.#cancel()});
 }
 connectedCallback(){this.#media.addEventListener("change",this.#changeMotion);this.ownerDocument.addEventListener("keydown",this.#escape);this.#reflect();this.#render(this.#value)}
 disconnectedCallback(){this.#media.removeEventListener("change",this.#changeMotion);this.ownerDocument.removeEventListener("keydown",this.#escape);this.#discard()}
 get value(){return this.#value}
 set value(raw){if(typeof raw==="number"&&Number.isFinite(raw))this.#commit(raw,false)}
 #reflect(){this.#input.value=this.#value;this.#status.value=this.#value+"% REGISTERED PRINT"}
 #render(n,tension=0,glow=0){this.#pose=n;this.#clip.setAttribute("width",String(n*5.4));this.#seam.setAttribute("transform","translate("+(89+n*5.4)+" 0)");this.#plate.setAttribute("transform","translate(0 "+(-tension*7)+")");this.#light.setAttribute("opacity",String(.18+glow*.68))}
 #ratio(e){const b=this.#svg.getBoundingClientRect();return clamp((((e.clientX-b.x)/b.width)*720-89)/5.4,0,100)}
 #start(e){if(!e.isPrimary||e.button!==0||this.#gesture)return;cancelAnimationFrame(this.#raf);this.#gesture={id:e.pointerId,x:e.clientX,y:e.clientY,direction:0,target:this.#value};this.#svg.setPointerCapture(e.pointerId)}
 #move(e){
  const g=this.#gesture;if(g?.id!==e.pointerId)return;const dx=e.clientX-g.x,dy=e.clientY-g.y;
  if(!g.direction&&Math.hypot(dx,dy)>6)g.direction=Math.abs(dx)>Math.abs(dy)?1:-1;
  if(g.direction!==1)return;
  g.target=this.#ratio(e);if(!this.#media.matches)this.#render(g.target,clamp(Math.abs(dx)/115,0,1),.36);
 }
 #finish(e){const g=this.#gesture;if(g?.id!==e.pointerId)return;this.#release();if(g.direction===1)this.#commit(g.target,true);else this.#settle(this.#value)}
 #release(){const g=this.#gesture;this.#gesture=null;if(g&&this.#svg.hasPointerCapture(g.id))this.#svg.releasePointerCapture(g.id)}
 #discard(){this.#release();cancelAnimationFrame(this.#raf)}
 #cancel(){this.#release();this.#settle(this.#value)}
 #commit(n,emit){this.#release();const last=this.#value;this.#value=clamp(Math.round(n),0,100);this.#reflect();this.#settle(this.#value);if(emit&&last!==this.#value)this.dispatchEvent(new CustomEvent("halation-change",{bubbles:true,composed:true,detail:{value:this.value}}))}
 #settle(n){
  cancelAnimationFrame(this.#raf);
  if(!this.isConnected||this.#media.matches){this.#render(n);return}
  const from=this.#pose,delta=n-from,start=performance.now(),strength=clamp(Math.abs(delta)/40,.2,1);
  const tick=now=>{
   const t=clamp((now-start)/610,0,1);
   if(t===1){this.#render(n);return}
   const travel=clamp((t-.16)/.69,0,1),w=Math.sin(Math.PI*travel)**2;
   this.#render(from+delta*(1-(1-travel)**3),Math.sin(Math.PI*t)**2*strength,w*strength);
   this.#raf=requestAnimationFrame(tick);
  };
  this.#raf=requestAnimationFrame(tick)
 }
}
if(!customElements.get("halation-compare"))customElements.define("halation-compare",HalationCompare);
export {HalationCompare};
