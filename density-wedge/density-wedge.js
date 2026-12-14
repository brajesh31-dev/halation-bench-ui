class HalationWedge extends HTMLElement{
 #exposure=0;#input;#cells;#out;#svg;
 constructor(){
  super();this.attachShadow({mode:"open"});
  this.shadowRoot.innerHTML=`<style>:host{display:block;font:500 .95rem/1.5 system-ui;color:#f3e9e2}.bench{overflow:hidden;border:1px solid #8e7c76;border-radius:15px;background:#332b2a}svg{display:block;width:100%;max-height:290px}.panel{padding:1rem 1.12rem}h2{font:600 1.42rem Georgia,serif;margin:0}p{color:#e9dbd4;margin:.34rem 0 .8rem}label{display:flex;align-items:center;flex-wrap:wrap;gap:.6rem}input{accent-color:#e8998a;min-height:44px;width:min(240px,59%)}input:focus-visible{outline:3px solid #ffb8a7;outline-offset:3px}output{display:block;color:#e1b0a2}.cell{transition:fill .32s ease}.index{transition:transform .32s cubic-bezier(.16,.77,.21,1)}@media(prefers-reduced-motion:reduce){.cell,.index{transition:none}}</style>
  <article class="bench"><svg viewBox="0 0 720 290" aria-hidden="true"><defs><linearGradient id="back" x2="0" y2="1"><stop stop-color="#524b46"/><stop offset="1" stop-color="#2d2928"/></linearGradient><linearGradient id="steel"><stop stop-color="#6e655f"/><stop offset=".42" stop-color="#d0c4b6"/><stop offset="1" stop-color="#73675d"/></linearGradient><radialGradient id="safe"><stop stop-color="#bb6254" stop-opacity=".64"/><stop offset="1" stop-color="#bb6254" stop-opacity="0"/></radialGradient><pattern id="grain" width="10" height="8" patternUnits="userSpaceOnUse"><path d="M0 2h4m-2 3h6" stroke="#c2ad9c" opacity=".29"/><circle cx="7" cy="2" r=".65" fill="#201c1b"/></pattern></defs>
  <rect x="8" y="8" width="704" height="274" rx="14" fill="url(#back)" stroke="#93867e"/><rect x="24" y="24" width="672" height="242" rx="7" fill="url(#grain)" stroke="#887c72"/><ellipse cx="361" cy="144" rx="294" ry="125" fill="url(#safe)"/>
  <text x="48" y="56" fill="#f2d2c0" font-family="monospace" font-size="13" letter-spacing="3">DENSITY PROOF / STEP WEDGE</text>
  <rect x="98" y="90" width="523" height="125" rx="8" fill="#262524" stroke="url(#steel)" stroke-width="4"/>
  ${Array.from({length:9},(_,i)=>`<rect class="cell" x="${119+i*54}" y="112" width="54" height="79"/><rect x="${119+i*54}" y="112" width="54" height="79" fill="url(#grain)" opacity=".25"/><text x="${140+i*54}" y="206" font-family="monospace" font-size="11" fill="#dec9bc">${i+1}</text>`).join("")}
  <g class="index"><path d="M360 86l-10-14h20z" fill="#f0a595"/><path d="M348 70h24" stroke="#e3b7a8" stroke-width="2"/></g>
  <path d="M85 238h548" stroke="#b59386" opacity=".44"/>
  </svg><div class="panel"><h2>Density wedge</h2><p>Move the render bias and watch which of nine grayscale steps clip.</p><label>Proof bias <input type="range" min="-5" max="5" value="0"></label><output aria-hidden="true"></output></div></article>`;
  this.#svg=this.shadowRoot.querySelector("svg");this.#input=this.shadowRoot.querySelector("input");this.#out=this.shadowRoot.querySelector("output");this.#cells=[...this.shadowRoot.querySelectorAll(".cell")];
  this.#input.addEventListener("input",()=>this.#set(+this.#input.value,true))
 }
 connectedCallback(){this.#draw()}
 get value(){return this.#exposure}
 set value(raw){if(typeof raw==="number"&&Number.isFinite(raw))this.#set(raw,false)}
 #set(raw,emit){const last=this.#exposure;this.#exposure=Math.max(-5,Math.min(5,Math.round(raw)));this.#draw();if(emit&&last!==this.#exposure)this.dispatchEvent(new CustomEvent("halation-density-change",{bubbles:true,composed:true,detail:{value:this.value}}))}
 #draw(){
  this.#input.value=this.#exposure;
  let clipped=0;
  this.#cells.forEach((cell,i)=>{const v=Math.min(255,Math.max(0,22+i*26+this.#exposure*17));if(v===0||v===255)clipped++;cell.style.fill="rgb("+[v,v,v].join(" ")+")"});
  this.#svg.querySelector(".index").style.transform="translateX("+(this.#exposure*32)+"px)";
  this.#out.value=this.#exposure+" BIAS · "+clipped+" OF 9 CLIPPED";
 }
}
if(!customElements.get("halation-density"))customElements.define("halation-density",HalationWedge);
export {HalationWedge};
