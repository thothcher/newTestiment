import{b as z}from"./chunk-YLJPRZOF.js";import"./chunk-UXEPMA75.js";import"./chunk-DJ6BS6C2.js";import{a as I}from"./chunk-OCCWKEUQ.js";import{$a as _,Ba as M,Bb as T,Ka as h,La as y,Ma as E,N as f,Oa as b,Pa as x,Ua as i,Va as r,Wa as c,Ya as v,_a as m,ba as u,db as k,eb as O,hb as S,jb as l,kb as p,lb as g,qa as a}from"./chunk-YHXIASWE.js";var A=["codeEditor"];function j(d,e){if(d&1&&(i(0,"option",11),l(1),r()),d&2){let t=e.$implicit,n=e.$index;v("value",n),a(),p(t.title)}}function N(d,e){if(d&1&&(i(0,"div",29),c(1,"iconify-icon",36),i(2,"span"),l(3),r()()),d&2){let t=_();a(3),p(t.t.t("playground.emptyConsole"))}}function F(d,e){if(d&1&&(i(0,"div",37)(1,"span",38),l(2),r(),i(3,"span",39),l(4),r()()),d&2){let t=e.$implicit;S("pg-error",t.type==="error")("pg-warn",t.type==="warn"),a(2),p(t.type==="error"?"\u2715":t.type==="warn"?"\u26A0":"\u203A"),a(2),p(t.text)}}function L(d,e){if(d&1&&(i(0,"div",31)(1,"span",38),l(2,"\u2715"),r(),i(3,"span",39),l(4),r()()),d&2){let t=_();a(4),p(t.errorMsg())}}var D=class d{t=f(I);route=f(z);code=u(`// Write your JavaScript code here
console.log("Hello, STEP IT Academy!");
`);output=u([]);hasError=u(!1);errorMsg=u("");editorRef=T("codeEditor");examples=[{title:"Hello World",code:'console.log("Hello, World!");'},{title:"Variables & Types",code:`let name = "JavaScript";
let version = 2025;
let isAwesome = true;

console.log(typeof name);    // "string"
console.log(typeof version); // "number"
console.log(typeof isAwesome); // "boolean"`},{title:"Array Methods",code:`let fruits = ["apple", "banana", "cherry", "date"];

// Map
let upper = fruits.map(f => f.toUpperCase());
console.log(upper);

// Filter
let long = fruits.filter(f => f.length > 5);
console.log(long);

// Reduce
let total = fruits.reduce((sum, f) => sum + f.length, 0);
console.log("Total chars:", total);`},{title:"Objects & Destructuring",code:`let student = {
  name: "Nino",
  age: 20,
  courses: ["JS", "HTML", "CSS"]
};

let { name, courses } = student;
console.log(name);
console.log(courses.join(", "));`},{title:"Async / Await",code:`async function fetchData() {
  try {
    let res = await fetch("https://jsonplaceholder.typicode.com/todos/1");
    let data = await res.json();
    console.log("Title:", data.title);
    console.log("Completed:", data.completed);
  } catch (err) {
    console.log("Error:", err.message);
  }
}

fetchData();`},{title:"Classes & Inheritance",code:`class Animal {
  constructor(name) {
    this.name = name;
  }
  speak() {
    return this.name + " makes a sound";
  }
}

class Dog extends Animal {
  speak() {
    return this.name + " barks!";
  }
}

let d = new Dog("Rex");
console.log(d.speak());`},{title:"FizzBuzz",code:`for (let i = 1; i <= 20; i++) {
  if (i % 15 === 0) console.log(i + ": FizzBuzz");
  else if (i % 3 === 0) console.log(i + ": Fizz");
  else if (i % 5 === 0) console.log(i + ": Buzz");
  else console.log(i);
}`}];ngOnInit(){let e=this.route.snapshot.queryParamMap.get("code");e&&this.code.set(e)}loadExample(e){let t=parseInt(e,10);!isNaN(t)&&this.examples[t]&&(this.code.set(this.examples[t].code),this.clearOutput())}runCode(){this.output.set([]),this.hasError.set(!1),this.errorMsg.set("");let e=[],t=o=>{if(o===void 0)return"undefined";if(o===null)return"null";if(typeof o=="object")try{return JSON.stringify(o,null,2)}catch{return String(o)}return String(o)},n={log:(...o)=>e.push({text:o.map(t).join(" "),type:"log"}),error:(...o)=>e.push({text:o.map(t).join(" "),type:"error"}),warn:(...o)=>e.push({text:o.map(t).join(" "),type:"warn"}),info:(...o)=>e.push({text:o.map(t).join(" "),type:"log"}),clear:()=>{e.length=0}};try{let o=this.code();if(/document\.(cookie|write)|eval\s*\(|Function\s*\(|window\.(location|open)|import\s*\(/.test(o)){this.hasError.set(!0),this.errorMsg.set("Blocked: This code uses restricted browser APIs. Use console.log() to see output.");return}let w=new Function("console","fetch",o)(n,fetch.bind(window));w instanceof Promise?w.then(()=>{this.output.set([...e])}).catch(C=>{this.output.set([...e]),this.hasError.set(!0),this.errorMsg.set(C.message||String(C))}):this.output.set(e)}catch(o){this.output.set(e),this.hasError.set(!0),this.errorMsg.set(o instanceof Error?o.message:String(o))}}clearEditor(){this.code.set(""),this.clearOutput();let e=this.editorRef()?.nativeElement;e&&e.focus()}clearOutput(){this.output.set([]),this.hasError.set(!1),this.errorMsg.set("")}onKeyDown(e){if((e.ctrlKey||e.metaKey)&&e.key==="Enter"){e.preventDefault(),this.runCode();return}if(e.key==="Tab"){e.preventDefault();let t=e.target,n=t.selectionStart,o=t.selectionEnd,s=t.value,P=s.substring(0,n)+"  "+s.substring(o);this.code.set(P),requestAnimationFrame(()=>{t.selectionStart=t.selectionEnd=n+2})}}static \u0275fac=function(t){return new(t||d)};static \u0275cmp=M({type:d,selectors:[["app-playground"]],viewQuery:function(t,n){t&1&&k(n.editorRef,A,5),t&2&&O()},decls:58,vars:12,consts:[["codeEditor",""],[1,"page"],[1,"container"],[1,"pg-header"],[1,"pg-title-row"],["icon","mdi:code-braces-box","width","32","height","32","aria-hidden","true",1,"pg-icon"],[1,"page-title"],[1,"pg-sub"],[1,"pg-actions-top"],["aria-label","Load example",1,"pg-select",3,"change"],["value",""],[3,"value"],[1,"pg-grid"],[1,"pg-editor-panel"],[1,"pg-panel-bar"],[1,"pg-bar-label"],["icon","mdi:file-code-outline","width","14","height","14","aria-hidden","true"],[1,"pg-bar-actions"],["type","button",1,"pg-btn","pg-btn-clear",3,"click"],["icon","mdi:delete-outline","width","14","height","14","aria-hidden","true"],["type","button",1,"pg-btn","pg-btn-run",3,"click"],["icon","mdi:play","width","16","height","16","aria-hidden","true"],[1,"pg-editor-wrap"],["spellcheck","false","autocomplete","off","autocorrect","off","autocapitalize","off",1,"pg-textarea",3,"input","keydown","value"],[1,"pg-output-panel"],["icon","mdi:console","width","14","height","14","aria-hidden","true"],["type","button",1,"pg-btn",3,"click"],["icon","mdi:notification-clear-all","width","14","height","14","aria-hidden","true"],[1,"pg-console"],[1,"pg-console-empty"],[1,"pg-console-line",3,"pg-error","pg-warn"],[1,"pg-console-line","pg-error"],[1,"pg-tips"],[1,"pg-tip"],["icon","mdi:keyboard","width","16","height","16","aria-hidden","true"],["icon","mdi:tab","width","16","height","16","aria-hidden","true"],["icon","mdi:console-line","width","24","height","24","aria-hidden","true"],[1,"pg-console-line"],[1,"pg-line-prefix"],[1,"pg-line-text"]],template:function(t,n){t&1&&(i(0,"div",1)(1,"div",2)(2,"div",3)(3,"div",4),c(4,"iconify-icon",5),i(5,"div")(6,"h1",6),l(7),r(),i(8,"p",7),l(9),r()()(),i(10,"div",8)(11,"select",9),m("change",function(s){return n.loadExample(s.target.value)}),i(12,"option",10),l(13),r(),b(14,j,2,2,"option",11,E),r()()(),i(16,"div",12)(17,"div",13)(18,"div",14)(19,"span",15),c(20,"iconify-icon",16),l(21," script.js "),r(),i(22,"div",17)(23,"button",18),m("click",function(){return n.clearEditor()}),c(24,"iconify-icon",19),l(25),r(),i(26,"button",20),m("click",function(){return n.runCode()}),c(27,"iconify-icon",21),l(28),r()()(),i(29,"div",22)(30,"textarea",23,0),m("input",function(s){return n.code.set(s.target.value)})("keydown",function(s){return n.onKeyDown(s)}),r()()(),i(32,"div",24)(33,"div",14)(34,"span",15),c(35,"iconify-icon",25),l(36),r(),i(37,"button",26),m("click",function(){return n.clearOutput()}),c(38,"iconify-icon",27),l(39),r()(),i(40,"div",28),h(41,N,4,1,"div",29),b(42,F,5,6,"div",30,E),h(44,L,5,1,"div",31),r()()(),i(45,"div",32)(46,"div",33),c(47,"iconify-icon",34),i(48,"span")(49,"strong"),l(50,"Ctrl+Enter"),r(),l(51),r()(),i(52,"div",33),c(53,"iconify-icon",35),i(54,"span")(55,"strong"),l(56,"Tab"),r(),l(57),r()()()()()),t&2&&(a(7),p(n.t.t("playground.title")),a(2),p(n.t.t("playground.subtitle")),a(4),p(n.t.t("playground.examples")),a(),x(n.examples),a(11),g(" ",n.t.t("playground.clear")," "),a(3),g(" ",n.t.t("playground.run")," "),a(2),v("value",n.code()),a(6),g(" ",n.t.t("playground.console")," "),a(3),g(" ",n.t.t("playground.clear")," "),a(2),y(n.output().length===0&&!n.hasError()?41:-1),a(),x(n.output()),a(2),y(n.hasError()?44:-1),a(7),g(" \u2014 ",n.t.t("playground.runShortcut")),a(6),g(" \u2014 ",n.t.t("playground.tabShortcut")))},styles:[".page[_ngcontent-%COMP%]{padding:2rem 0 4rem}.pg-header[_ngcontent-%COMP%]{display:flex;align-items:flex-start;justify-content:space-between;flex-wrap:wrap;gap:1rem;margin-bottom:1.5rem}.pg-title-row[_ngcontent-%COMP%]{display:flex;align-items:center;gap:.75rem}.pg-icon[_ngcontent-%COMP%]{color:var(--color-accent)}.page-title[_ngcontent-%COMP%]{font-size:1.5rem;font-weight:700;color:var(--color-primary)}.pg-sub[_ngcontent-%COMP%]{font-size:.9rem;color:var(--color-text-muted);margin-top:.1rem}.pg-select[_ngcontent-%COMP%]{padding:.45rem .75rem;border-radius:var(--radius-sm);border:1px solid var(--color-border);background:var(--color-surface);font-family:inherit;font-size:.85rem;color:var(--color-text);cursor:pointer}.pg-grid[_ngcontent-%COMP%]{display:grid;grid-template-columns:1fr 1fr;gap:1rem;min-height:420px}.pg-editor-panel[_ngcontent-%COMP%], .pg-output-panel[_ngcontent-%COMP%]{display:flex;flex-direction:column;border-radius:var(--radius-lg);overflow:hidden;border:1px solid var(--color-border);background:var(--color-surface)}.pg-panel-bar[_ngcontent-%COMP%]{display:flex;align-items:center;justify-content:space-between;padding:.5rem .75rem;background:var(--color-code-bg);border-bottom:1px solid rgba(255,255,255,.06)}.pg-bar-label[_ngcontent-%COMP%]{display:inline-flex;align-items:center;gap:.4rem;font-size:.78rem;font-weight:600;color:#fff9;font-family:JetBrains Mono,monospace}.pg-bar-actions[_ngcontent-%COMP%]{display:flex;gap:.5rem}.pg-btn[_ngcontent-%COMP%]{display:inline-flex;align-items:center;gap:.3rem;padding:.3rem .6rem;border-radius:var(--radius-sm);border:1px solid rgba(255,255,255,.1);background:transparent;color:#fff9;font-size:.75rem;font-weight:600;font-family:inherit;cursor:pointer;transition:all var(--transition-fast)}.pg-btn[_ngcontent-%COMP%]:hover{background:#ffffff14;color:#fff}.pg-btn-run[_ngcontent-%COMP%]{background:var(--color-accent);color:#fff;border-color:var(--color-accent)}.pg-btn-run[_ngcontent-%COMP%]:hover{background:var(--color-accent-light);border-color:var(--color-accent-light);color:#fff}.pg-editor-wrap[_ngcontent-%COMP%]{flex:1;display:flex}.pg-textarea[_ngcontent-%COMP%]{flex:1;padding:1rem 1.25rem;background:var(--color-code-bg);color:var(--color-code-text);font-family:JetBrains Mono,Fira Code,monospace;font-size:.85rem;line-height:1.7;border:none;outline:none;resize:none;min-height:350px;tab-size:2}.pg-textarea[_ngcontent-%COMP%]::placeholder{color:#ffffff40}.pg-console[_ngcontent-%COMP%]{flex:1;padding:.75rem 1rem;background:#0d1520;overflow-y:auto;min-height:350px;font-family:JetBrains Mono,monospace;font-size:.82rem}.pg-console-empty[_ngcontent-%COMP%]{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:.5rem;height:100%;color:#fff3;font-size:.85rem;min-height:300px}.pg-console-line[_ngcontent-%COMP%]{display:flex;align-items:flex-start;gap:.5rem;padding:.25rem 0;color:var(--color-code-text);line-height:1.6;border-bottom:1px solid rgba(255,255,255,.03)}.pg-console-line.pg-error[_ngcontent-%COMP%]{color:#f87171}.pg-console-line.pg-warn[_ngcontent-%COMP%]{color:#fbbf24}.pg-line-prefix[_ngcontent-%COMP%]{flex-shrink:0;width:1rem;text-align:center;opacity:.5}.pg-line-text[_ngcontent-%COMP%]{white-space:pre-wrap;word-break:break-word}.pg-tips[_ngcontent-%COMP%]{display:flex;gap:1.5rem;margin-top:1rem;flex-wrap:wrap}.pg-tip[_ngcontent-%COMP%]{display:inline-flex;align-items:center;gap:.4rem;font-size:.78rem;color:var(--color-text-muted)}.pg-tip[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%]{color:var(--color-text-light)}@media(max-width:768px){.pg-grid[_ngcontent-%COMP%]{grid-template-columns:1fr}.pg-textarea[_ngcontent-%COMP%], .pg-console[_ngcontent-%COMP%]{min-height:250px}}"],changeDetection:0})};export{D as PlaygroundPage};
