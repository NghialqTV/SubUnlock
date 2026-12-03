/* Load the exact published sources, then start the public app or admin. */
(async function () {
  function load(src) {
    return new Promise((resolve,reject)=>{
      const script=document.createElement('script');
      script.src=src;script.onload=resolve;script.onerror=()=>reject(Error('Cannot load '+src));
      document.body.appendChild(script);
    });
  }
  async function executeSource(source) {
    const url=URL.createObjectURL(new Blob([source],{type:'text/javascript'}));
    try { await load(url); } finally { URL.revokeObjectURL(url); }
  }
  try {
    const response=await fetch('data.js?v='+Date.now(),{cache:'no-store'});
    if(!response.ok)throw Error('HTTP '+response.status);
    const source=await response.text();
    await executeSource(source);
    if(typeof pages!=='object'||!pages||Array.isArray(pages))throw Error('Invalid data.js');
    window.__subunlockDataSource=source;
    if(document.body.dataset.adminPage==='yes'){
      const adsResponse=await fetch('data/tiktok_ads.js?v='+Date.now(),{cache:'no-store'});
      if(!adsResponse.ok)throw Error('HTTP '+adsResponse.status+' loading data/tiktok_ads.js');
      const adsSource=await adsResponse.text();
      await executeSource(adsSource);
      if(!Array.isArray(window.TIKTOK_AD_LINKS))throw Error('Invalid ad links');
      window.__subunlockAdsSource=adsSource;
      await load('admin.js?v=20261204-v1');
    }else{
      await load('app.js?v=20261204-v1');
    }
  }catch(e){
    console.error(e);
    const notice=document.getElementById('notice')||document.createElement('p');
    notice.hidden=false;notice.textContent='Không tải được dữ liệu website. Hãy tải lại trang.';
    if(!notice.isConnected)document.body.prepend(notice);
  }
})();
