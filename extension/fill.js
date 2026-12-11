chrome.runtime.onMessage.addListener((msg,_s,send)=>{
  if(msg&&msg.type==='fill'){send(run(msg.call,msg.profile||{}));}
  return true;
});
const norm=s=>String(s||'').replace(/\s+/g,' ').trim();
function ownLabel(el){
  let t='';
  if(el.id){const l=document.querySelector(`label[for=${CSS.escape(el.id)}]`);if(l)t+=' '+l.textContent;}
  const pl=el.closest('label');if(pl)t+=' '+pl.textContent;
  return norm(t);
}
function fullLabel(el){
  let t=ownLabel(el)+' '+(el.getAttribute('aria-label')||'')+' '+(el.placeholder||'')+' '+(el.name||'')+' '+(el.id||'');
  const fs=el.closest('fieldset');
  if(fs){const lg=fs.querySelector('legend');if(lg)t+=' '+lg.textContent;}
  return norm(t);
}
function setVal(el,v){
  const proto=el.tagName==='SELECT'?HTMLSelectElement.prototype:el.tagName==='TEXTAREA'?HTMLTextAreaElement.prototype:HTMLInputElement.prototype;
  Object.getOwnPropertyDescriptor(proto,'value').set.call(el,v);
  el.dispatchEvent(new Event('input',{bubbles:true}));
  el.dispatchEvent(new Event('change',{bubbles:true}));
  el.style.outline='2px solid #33ff33';
  el.dataset.ctf='1';
}
function pickOption(sel,v){
  const w=String(v).toLowerCase();
  const o=[...sel.options].find(o=>{const t=o.text.toLowerCase().trim();return t&&(t.includes(w)||w.includes(t));});
  return o?o.value:null;
}
function run(call,p){
  const d=(call.dt||'').split('T');
  const parts=norm(p.name).split(' ');
  const first=parts[0]||'';
  const last=parts.slice(1).join(' ');
  const summary=norm(call.typ+'. '+(call.co?'Caller named: '+call.co+'. ':'')+(call.msg||''));
  const rules=[
    [/(telemarketer|caller|calling).{0,30}(phone|number|tel)|(phone|number|tel).{0,30}(telemarketer|caller)/i,call.num],
    [/(telemarketer|caller|company|organi[sz]ation|business).{0,20}name|name of (the )?(telemarketer|caller|company)/i,call.cn||call.co],
    [/(your|my|receiv).{0,30}(phone|number|tel)|(phone|number).{0,40}receiv/i,p.phone],
    [/first.?name|prenom/i,first],
    [/last.?name|surname|family.?name|nom de famille/i,last],
    [/e-?mail|courriel/i,p.email],
    [/address|street|adresse/i,p.addr],
    [/\bdate\b/i,d[0]],
    [/\btime\b|heure/i,d[1]],
    [/detail|comment|description|message/i,summary]
  ];
  const filled=[],missing=[];
  document.querySelectorAll('input,select,textarea').forEach(el=>{
    const type=(el.type||'').toLowerCase();
    if(['hidden','submit','button','checkbox','radio','password','file','image','reset'].includes(type)||el.disabled)return;
    if(el.value&&!el.dataset.ctf&&el.tagName!=='SELECT')return;
    const lab=fullLabel(el);
    const r=rules.find(x=>x[1]&&x[0].test(lab));
    if(r){
      if(el.tagName==='SELECT'){
        const o=pickOption(el,r[1]);
        if(o===null){missing.push(lab);return;}
        setVal(el,o);
      }else{setVal(el,r[1]);}
      filled.push(lab);
    }else if(el.offsetParent!==null&&!el.value){missing.push(lab||el.name||'unlabelled field');}
  });
  const want=[call.ans,p.line].filter(Boolean).map(s=>s.toLowerCase().trim());
  let radios=0;
  document.querySelectorAll('input[type=radio]').forEach(r=>{
    const t=ownLabel(r).toLowerCase();
    if(t&&want.some(w=>t===w||t.includes(w))){r.click();r.style.outline='2px solid #33ff33';radios++;}
  });
  return {filled:filled,missing:missing,radios:radios};
}
