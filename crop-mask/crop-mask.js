const formats={standard:[3,2],square:[1,1],scope:[2.39,1],portrait:[4,5]};
class HalationCrop extends HTMLElement{
 #format="standard";#input;#matte;#outline;#out;
 constructor(){
  super();this.attachShadow({mode:"open"});
  this.shadowRoot.innerHTML=`<style>:host{display:block;font:500 .95rem/1.5 system-ui;color:#f3e8de}.bench{overflow:hidden;border:1px solid #8b7871;border-radius:15px;background:#342c2a}svg{display:block;width:100%;max-height:290px}.panel{padding:1rem 1.12rem}h2{font:600 1.42rem Georgia,serif;margin:0}p{color:#e9d9d1;margin:.34rem 0 .8rem}label{display:flex;gap:.6rem;align-items:center;flex-wrap:wrap}select{background:#2c2423;color:#f5ebe1;border:1px solid #b19a95;border-radius:6px;padding:.42rem .65rem;font:inherit;min-height:44px}select:focus-visible{outline:3px solid #ffb8a7;outline-offset:3px}output{display:block;color:#eab8a7;margin-top:.45rem}</style>
  <article class="bench"><svg viewBox="0 0 720 290" aria-hidden="true"><defs>
  <linearGradient id="sky" x2="0" y2="1"><stop stop-color="#898379"/><stop offset="1" stop-color="#55564e"/></linearGradient><linearGradient id="metal"><stop stop-color="#8a6f67"/><stop offset=".42" stop-color="#c2aaa1"/><stop offset="1" stop-color="#54413f"/></linearGradient><pattern id="sprocket" width="23" height="16" patternUnits="userSpaceOnUse"><rect x="4" y="4" width="13" height="7" rx="2" fill="#635853"/></pattern>
  </defs><rect x="8" y="8" width="704" height="274" rx="14" fill="#38302e" stroke="#8f7d75"/>
  <rect x="24" y="24" width="672" height="242" rx="8" fill="none" stroke="url(#metal)"/>
  <text x="47" y="56" fill="#edcdbd" font-family="monospace" font-size="13" letter-spacing="2.5">CONTACT CROP / 3:2 MASTER</text>
  <rect x="181" y="61" width="358" height="199" rx="9" fill="#201e1d" stroke="url(#metal)" stroke-width="4"/>
  <rect x="185" y="65" width="350" height="14" fill="url(#sprocket)"/><rect x="185" y="242" width="350" height="14" fill="url(#sprocket)"/>
  <rect x="240" y="80" width="240" height="160" fill="url(#sky)"/>
  <path d="M240 179l50-51 49 44 57-59 84 52v75H240z" fill="#3e403c"/><path d="M240 192l58-40 37 28 45-30 100 62v28H240z" fill="#202623"/>
  <path d="M240 208q46-5 86-7t87-4 67 2m-180 25q46-8 113-7" fill="none" stroke="#aaa89a" opacity=".54"/>
  <circle cx="420" cy="114" r="18" fill="#d7cfc0" stroke="#ede5d5" stroke-opacity=".65"/>
  <path class="matte" fill="#181616" fill-opacity=".71" fill-rule="evenodd"/><rect class="frame" fill="none" stroke="#ed9c8a" stroke-width="2"/>
  </svg><div class="panel"><h2>Crop mask</h2><p>Compare common centered crop ratios against the same original print.</p><label>Print format <select><option value="standard">Original 3:2</option><option value="square">Square 1:1</option><option value="scope">Scope 2.39:1</option><option value="portrait">Portrait 4:5</option></select></label><output aria-hidden="true"></output></div></article>`;
  this.#input=this.shadowRoot.querySelector("select");this.#out=this.shadowRoot.querySelector("output");this.#matte=this.shadowRoot.querySelector(".matte");this.#outline=this.shadowRoot.querySelector(".frame");
  this.#input.addEventListener("change",()=>this.#set(this.#input.value,true))
 }
 connectedCallback(){this.#draw()}
 get value(){return this.#format}
 set value(raw){if(Object.hasOwn(formats,raw))this.#set(raw,false)}
 #set(raw,emit){const last=this.#format;this.#format=raw;this.#draw();if(emit&&last!==raw)this.dispatchEvent(new CustomEvent("halation-crop-change",{bubbles:true,composed:true,detail:{value:raw}}))}
 #draw(){
  const [w,h]=formats[this.#format],ratio=w/h,fitW=Math.min(240,160*ratio),fitH=fitW/ratio,x=360-fitW/2,y=160-fitH/2;
  this.#input.value=this.#format;
  this.#matte.setAttribute("d",`M240 80h240v160H240Z M${x} ${y}h${fitW}v${fitH}h${-fitW}Z`);
  for(const [attr,v] of Object.entries({x,y,width:fitW,height:fitH}))this.#outline.setAttribute(attr,v);
  this.#out.value=Math.round(fitW*fitH/(240*160)*100)+"% OF MASTER AREA RETAINED";
 }
}
if(!customElements.get("halation-crop"))customElements.define("halation-crop",HalationCrop);
export {HalationCrop};
