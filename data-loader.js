/* Single source of truth: data.js. Execute exactly the source used for the admin baseline. */
(async function () {
  function load(src) {
    return new Promise((resolve,reject)=>{
      const script=document.createElement('script');
      script.src=src;script.onload=resolve;script.onerror=()=>reject(Error('Không tải được '+src));
      document.body.appendChild(script);
    });
  }
  try {
    const response=await fetch('data.js?v='+Date.now(),{cache:'no-store'});
    if(!response.ok)throw Error('HTTP '+response.status);
    const source=await response.text();
    const url=URL.createObjectURL(new Blob([source],{type:'text/javascript'}));
    try{await load(url);}finally{URL.revokeObjectURL(url);}
    if(typeof pages!=='object'||!pages||Array.isArray(pages))throw Error('data.js không hợp lệ');
    window.__subunlockDataSource=source;
    await load(document.body.dataset.adminPage==='yes'?'admin.js?v=datajs-only-v1':'app.js?v=datajs-only-v1');
  }catch(e){
    console.error(e);
    const notice=document.getElementById('notice')||document.createElement('p');
    notice.hidden=false;notice.textContent='Không tải được dữ liệu website. Hãy tải lại trang.';
    if(!notice.isConnected)document.body.prepend(notice);
  }
})();
