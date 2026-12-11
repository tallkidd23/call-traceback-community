const sel=document.getElementById('calls'),st=document.getElementById('st');
let DATA={calls:[],profile:{}};
chrome.storage.local.get(['calls','profile'],d=>{
  DATA.calls=d.calls||[];DATA.profile=d.profile||{};
  if(!DATA.calls.length){st.textContent='No calls yet. Open the Community Call Traceback site once, log a call and save your details so the extension can sync them.';return;}
  sel.innerHTML=DATA.calls.map((c,i)=>`<option value='${i}'>${c.num} - ${c.dt}</option>`).join('');
  sel.value=String(DATA.calls.length-1);
});
document.getElementById('go').onclick=()=>{
  const call=DATA.calls[sel.value];
  if(!call){st.textContent='Choose a call first.';return;}
  chrome.tabs.query({active:true,currentWindow:true},tabs=>{
    chrome.tabs.sendMessage(tabs[0].id,{type:'fill',call:call,profile:DATA.profile},res=>{
      if(chrome.runtime.lastError||!res){st.textContent='Open the Do Not Call List complaint form first (lnnte-dncl.gc.ca), then try again.';return;}
      st.textContent='Filled '+res.filled.length+' fields and '+res.radios+' choices.\n'+(res.missing.length?'Still empty, fill by hand:\n- '+res.missing.join('\n- '):'Nothing left empty on this step.');
    });
  });
};
