function sync(){
  try{
    const calls=JSON.parse(localStorage.getItem('calls')||'[]');
    const profile=JSON.parse(localStorage.getItem('profile')||'{}');
    chrome.storage.local.set({calls:calls,profile:profile});
  }catch(e){}
}
sync();
setInterval(sync,2000);
