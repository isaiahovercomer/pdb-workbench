const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const base=fs.readFileSync('site/base.html','utf8').match(/<script>([\s\S]*?)<\/script>/g).at(-1).replace(/^<script>|<\/script>$/g,'');
function el(value=''){return {value,files:[],textContent:'',disabled:false,hidden:false,focus(){},click(){},classList:{toggle(){}},setAttribute(){},replaceChildren(){}}}
const elements={};for(const id of ['book','content','inputEnc','source','pvTitle','pvText','pvCount','exportBtn','buildStatus','project','build','inspect','projectTab','buildTab','inspectTab','projectForm','pdb'])elements[id]=el();
elements.book.value='我的文件';elements.inputEnc.value='utf-8';
let allow=true;
const context={document:{getElementById:id=>elements[id]},confirm:()=>allow,TextDecoder,MAX:1000,decodeText:(b,e)=>new TextDecoder(e).decode(b),console};
vm.createContext(context);vm.runInContext(base,context);
(async()=>{
 let finish;const pending=new Promise(r=>finish=r);
 elements.source.files=[{name:'one.txt',size:3,arrayBuffer:()=>pending}];elements.source.onchange();
 elements.content.value='手動修改';elements.content.oninput();finish(new TextEncoder().encode('old'));await new Promise(r=>setImmediate(r));
 assert.equal(elements.content.value,'手動修改','editing during import must discard the result');
 allow=false;elements.source.files=[{name:'two.txt',size:3,arrayBuffer:async()=>new TextEncoder().encode('new')}];elements.source.onchange();await new Promise(r=>setImmediate(r));
 assert.equal(elements.content.value,'手動修改','cancelled replacement must preserve draft');
 elements.inputEnc.value='big5';elements.inputEnc.onchange();assert.equal(elements.inputEnc.value,'utf-8','cancelled encoding change must restore selection');
 console.log('PalmDOC import: 3 passed');
})().catch(e=>{console.error(e);process.exitCode=1});
const fragment=fs.readFileSync('site/book-module.html','utf8').match(/<script>([\s\S]*?)<\/script>/)[1];
function bookTab(storage,confirm){
 const names=['title','author','list','add','up','down','remove','import','sources','restore','name','body','lower','raise','note','lineNotes','preview','status','backup','excel','html','epub','cho','palm','sdoc','plucker'];
 const ui=Object.fromEntries(names.map(name=>[name,Object.assign(el(),{dataset:{bk:name}})]));
 const root={querySelectorAll:()=>Object.values(ui)};
 const ctx={document:{getElementById:()=>root,createElement:()=>el()},window:{addEventListener(){}},localStorage:storage,confirm,Option:function(){},TextEncoder,Blob,URL:{createObjectURL:()=>'',revokeObjectURL(){}},setTimeout(){},blank:()=>({name:'',body:'',note:'',lineNotes:''}),valid:b=>!!b&&Array.isArray(b.chapters),heading:c=>c.name,chapter:()=>'',shifted:()=> 'D',htmlBook(){},epubBook(){},sdocBook(){},excelBook(){},writeCho(){},openPalmDraft(){}};
 vm.createContext(ctx);vm.runInContext(fragment,ctx);return ui;
}
let stored=null,fail=false;
const storage={getItem:()=>stored,setItem:(k,v)=>{if(fail)throw Error('quota');stored=v}};
const first=bookTab(storage,()=>false),second=bookTab(storage,()=>false);
first.title.value='新版本';first.title.oninput();
second.title.value='舊分頁';second.title.oninput();
assert.equal(JSON.parse(stored).title,'新版本','stale tab must not overwrite newer draft when cancelled');
assert.match(second.status.textContent,/其他分頁/);
fail=true;first.body.value='[C]';first.body.oninput();first.raise.onclick();
assert.match(first.status.textContent,/未能保存草稿/,'transpose must not hide failed save');
console.log('Songbook storage: 3 passed');
