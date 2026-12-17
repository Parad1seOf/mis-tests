/* Calculator and statistical tables for the test and guide views. Opened with window.tbCalc(true). */
(() => {
const $ = id => document.getElementById(id), box = $("calc"), btn = $("calcBtn");
const LC=[0.99999999999980993,676.5203681218851,-1259.1392167224028,771.32342877765313,-176.61502916214059,12.507343278686905,-0.13857109526572012,9.9843695780195716e-6,1.5056327351493116e-7];
function lgam(x){if(x<0.5)return Math.log(Math.PI/Math.sin(Math.PI*x))-lgam(1-x);x-=1;let a=LC[0];const t=x+7.5;for(let i=1;i<9;i++)a+=LC[i]/(x+i);return 0.5*Math.log(2*Math.PI)+(x+0.5)*Math.log(t)-t+Math.log(a)}
function betacf(a,b,x){const F=1e-300;let qab=a+b,qap=a+1,qam=a-1,c=1,d=1-qab*x/qap;if(Math.abs(d)<F)d=F;d=1/d;let h=d;for(let m=1;m<=300;m++){const m2=2*m;let aa=m*(b-m)*x/((qam+m2)*(a+m2));d=1+aa*d;if(Math.abs(d)<F)d=F;c=1+aa/c;if(Math.abs(c)<F)c=F;d=1/d;h*=d*c;aa=-(a+m)*(qab+m)*x/((a+m2)*(qap+m2));d=1+aa*d;if(Math.abs(d)<F)d=F;c=1+aa/c;if(Math.abs(c)<F)c=F;d=1/d;const del=d*c;h*=del;if(Math.abs(del-1)<3e-14)break}return h}
function ibeta(a,b,x){if(x<=0)return 0;if(x>=1)return 1;const bt=Math.exp(lgam(a+b)-lgam(a)-lgam(b)+a*Math.log(x)+b*Math.log(1-x));return x<(a+1)/(a+b+2)?bt*betacf(a,b,x)/a:1-bt*betacf(b,a,1-x)/b}
function normCdf(z){const t=1/(1+0.2316419*Math.abs(z)),d=0.3989422804014327*Math.exp(-z*z/2),p=d*t*(0.319381530+t*(-0.356563782+t*(1.781477937+t*(-1.821255978+t*1.330274429))));return z>0?1-p:p}
function upper(x,df){if(!df)return 1-normCdf(x);if(x<0)return 1-upper(-x,df);return 0.5*ibeta(df/2,0.5,df/(df+x*x))}
function crit(alpha,df){let lo=0,hi=1000;for(let i=0;i<100;i++){const m=(lo+hi)/2;upper(m,df)>alpha?lo=m:hi=m}return (lo+hi)/2}
function cxEval(s0,ans){
 const s=String(s0).replace(/\s+/g,'').replace(/,/g,'.').replace(/[−–]/g,'-').replace(/×/g,'*').replace(/÷/g,'/');
 const T=[];let i=0;
 while(i<s.length){const m=s.slice(i).match(/^(\d+\.?\d*|\.\d+)/);
  if(m){T.push(+m[1]);i+=m[1].length;continue}
  if(/^ans/i.test(s.slice(i))){T.push('A');i+=3;continue}
  if(/^sqrt/i.test(s.slice(i))){T.push('√');i+=4;continue}
  const c=s[i];if('+-*/^()²√'.includes(c)){T.push(c);i++;continue}
  throw Error(`I don't understand “${c}”`)}
 if(!T.length)throw Error('Type a calculation first');
 let p=0;const pk=()=>T[p];
 const E=()=>{let v=Tm();while(pk()==='+'||pk()==='-'){const o=T[p++],w=Tm();v=o==='+'?v+w:v-w}return v};
 const Tm=()=>{let v=U();for(;;){const t=pk();if(t==='*'||t==='/'){p++;const w=U();v=t==='*'?v*w:v/w}else if(typeof t==='number'||t==='A'||t==='('||t==='√')v*=U();else return v}};
 const U=()=>{if(pk()==='-'){p++;return -U()}if(pk()==='+'){p++;return U()}return Pw()};
 const Pw=()=>{const b=Po();if(pk()==='^'){p++;return b**U()}return b};
 const Po=()=>{let v=Pr();while(pk()==='²'){p++;v=v*v}return v};
 const Pr=()=>{const t=T[p++];
  if(typeof t==='number')return t;
  if(t==='A'){if(ans===undefined)throw Error('No previous answer yet');return ans}
  if(t==='('){const v=E();if(pk()===')')p++;return v}
  if(t==='√')return Math.sqrt(Po());
  throw Error(t===undefined?'The calculation is incomplete':`Unexpected “${t}”`)};
 const v=E();if(p<T.length)throw Error(T[p]===')'?'Too many closing brackets':`Unexpected “${T[p]}”`);
 if(v===Infinity||v===-Infinity)throw Error('Division by zero');
 if(!Number.isFinite(v))throw Error('Math error (square root of a negative?)');
 return v}

box.innerHTML = `<div class="row"><div class="tabs row"><button type="button" data-t="k" class="active">Calculadora</button><button type="button" data-t="t">Tabla t</button><button type="button" data-t="z">Tabla z</button></div><span class="spacer"></span><button type="button" class="icon" data-x aria-label="Cerrar">✕</button></div>
<div data-p="k" style="margin-top:10px"><input type="text" id="cxExpr" aria-label="Operación" autocomplete="off" spellcheck="false" placeholder="(106 − 100) / (15/√25)"><div id="cxRes" aria-live="polite"></div><div class="cxk"><button type="button" data-c="C" class="op">C</button><button type="button" data-c="⌫" class="op">⌫</button><button type="button" data-c="(" class="op">(</button><button type="button" data-c=")" class="op">)</button><button type="button" data-c="÷" class="op">÷</button><button type="button" data-c="7" class="">7</button><button type="button" data-c="8" class="">8</button><button type="button" data-c="9" class="">9</button><button type="button" data-c="×" class="op">×</button><button type="button" data-c="√(" class="op">√</button><button type="button" data-c="4" class="">4</button><button type="button" data-c="5" class="">5</button><button type="button" data-c="6" class="">6</button><button type="button" data-c="−" class="op">−</button><button type="button" data-c="²" class="op">x²</button><button type="button" data-c="1" class="">1</button><button type="button" data-c="2" class="">2</button><button type="button" data-c="3" class="">3</button><button type="button" data-c="+" class="op">+</button><button type="button" data-c="^" class="op">xʸ</button><button type="button" data-c="0" class="">0</button><button type="button" data-c="." class="">.</button><button type="button" data-c="Ans" class="op">Ans</button><button type="button" data-c="=" class="eq primary">=</button></div><div id="cxHist"></div></div>
<div data-p="t" class="ztab" style="margin-top:10px" hidden></div><div data-p="z" class="ztab" style="margin-top:10px" hidden></div>`;
let ans; const hist = [], ex = $("cxExpr"), res = $("cxRes");
const fmt = x => String(parseFloat(x.toPrecision(10))).replace("-", "−");
const esc = s => s.replace(/[&<>]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]));
const ERR = [["Type a", "Escribe una operación"], ["No previous", "Aún no hay resultado anterior"], ["incomplete", "La operación está incompleta"], ["Too many", "Sobra un paréntesis"], ["Division", "División entre cero"], ["Math", "Raíz de un número negativo"]];
function run() {
  try {
    ans = cxEval(ex.value, ans); res.classList.remove("err"); res.innerHTML = "= <b>" + fmt(ans) + "</b>";
    hist.unshift([ex.value, ans]); hist.length = Math.min(hist.length, 4);
    $("cxHist").innerHTML = hist.map(([e, v], i) => `<button type="button" data-h="${i}" title="Usar este resultado">${esc(e)} = <b>${fmt(v)}</b></button>`).join("");
  } catch (e) { res.classList.add("err"); res.textContent = (ERR.find(([k]) => e.message.includes(k)) || [0, "No entiendo la operación"])[1]; }
}
function ins(t) { const a = ex.selectionStart ?? ex.value.length, b = ex.selectionEnd ?? a; ex.value = ex.value.slice(0, a) + t + ex.value.slice(b); ex.setSelectionRange(a + t.length, a + t.length); }
const P = [.25, .10, .05, .025, .01, .005, .0005];
const draw = {
  t: () => `<p class="hint" style="margin:0 0 6px">Cabecera: área de la cola derecha. Para dos colas usa α/2. Última fila = normal.</p><table><thead><tr><th>df</th>${P.map(p => `<th>${String(p).replace(".", ",")}</th>`).join("")}</tr></thead><tbody>${[...Array(30)].map((_, i) => i + 1).concat([40, 60, 120, 0]).map(d => `<tr><th>${d || "z"}</th>${P.map(p => `<td>${crit(p, d).toFixed(3)}</td>`).join("")}</tr>`).join("")}</tbody></table>`,
  z: () => `<p class="hint" style="margin:0 0 6px">P(Z &lt; z). Para z negativa: 1 − el valor de z positiva.</p><table><thead><tr><th>z</th>${[...Array(10)].map((_, j) => `<th>,0${j}</th>`).join("")}</tr></thead><tbody>${[...Array(35)].map((_, i) => `<tr><th>${(i / 10).toFixed(1)}</th>${[...Array(10)].map((_, j) => `<td>${normCdf(i / 10 + j / 100).toFixed(4)}</td>`).join("")}</tr>`).join("")}</tbody></table>`
};
box.addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  if ("x" in b.dataset) return open(false);
  if (b.dataset.t) { box.querySelectorAll("[data-t]").forEach(x => x.classList.toggle("active", x === b)); box.querySelectorAll("[data-p]").forEach(p => { p.hidden = p.dataset.p !== b.dataset.t; if (!p.hidden && draw[p.dataset.p] && !p.innerHTML) p.innerHTML = draw[p.dataset.p](); }); return; }
  if (b.dataset.h) return ins(fmt(hist[+b.dataset.h][1]));
  const c = b.dataset.c; if (!c) return;
  if (c === "=") run(); else if (c === "C") { ex.value = ""; res.textContent = ""; res.classList.remove("err"); }
  else if (c === "⌫") { const a = ex.selectionStart ?? ex.value.length, z = ex.selectionEnd ?? a, n = a !== z ? 0 : /Ans$/.test(ex.value.slice(0, a)) ? 3 : 1, s = Math.max(0, a - n); ex.value = ex.value.slice(0, s) + ex.value.slice(z); ex.setSelectionRange(s, s); }
  else ins(c);
});
ex.addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); run(); } });
function open(on) { box.hidden = !on; btn.setAttribute("aria-expanded", on); if (on && matchMedia("(pointer:fine)").matches) ex.focus(); }
box.addEventListener("keydown", e => { if (e.key === "Escape") { open(false); btn.focus(); } });
btn.addEventListener("click", () => open(box.hidden));
window.tbCalc = open;
})();
