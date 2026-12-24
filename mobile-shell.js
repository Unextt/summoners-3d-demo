(function(){
  'use strict';
  const canvas=document.getElementById('canvas'),launch=document.getElementById('launch'),phase=document.getElementById('boot-phase'),progress=document.getElementById('loading-progress'),start=document.getElementById('start-game'),retry=document.getElementById('retry-game'),failure=document.getElementById('boot-error');
  const version='10', baseFetch=window.fetch && window.fetch.bind(window), expected=32012415;
  const quality=document.getElementById('graphics-quality');
  let preset='balanced';
  try {const saved=localStorage.getItem('summoners3d-quality');if(['fast','balanced','high'].includes(saved))preset=saved;}catch(e){}
  quality.value=preset;
  quality.addEventListener('change',function(){preset=quality.value;try{localStorage.setItem('summoners3d-quality',preset);}catch(e){}resize(true);});
  let starting=false,running=false,failed=false,watch=0,resizeTimer=0,phaseCode='PREP',engineLoaded=false;
  function message(t,code){phase.textContent=t;if(code)phaseCode=code;}
  function errorText(e){return String(e && (e.message||e.reason||e) || 'неизвестная ошибка').replace(/[\r\n]+/g,' ').slice(0,200);}
  function fail(code,e){if(failed)return;failed=true;clearTimeout(watch);launch.hidden=false;document.body.classList.remove('game-running');start.hidden=true;progress.hidden=true;failure.hidden=false;retry.hidden=false;message('Не удалось запустить игру.',code);failure.textContent='Код '+code+' · '+errorText(e);}
  retry.onclick=function(){location.reload();};
  window.__summonersWasmError=function(e){fail('WASM',e);};
  window.addEventListener('error',function(e){if(!starting||running||failed)return;const src=String(e.filename||'');if(src.indexOf('index.js')>=0||src.indexOf('mobile-shell.js')>=0)fail('SCRIPT',e.error||e.message);});
  window.addEventListener('unhandledrejection',function(e){if(starting&&!running&&!failed){const t=errorText(e.reason);const stack=String(e.reason&&e.reason.stack||'');if(/wasm|webassembly|godot|index\.js|mobile-shell|engine/i.test(t+' '+stack))fail('INIT',e.reason);}});
  canvas.addEventListener('webglcontextlost',function(e){e.preventDefault();fail('WEBGL_LOST','Safari потерял графический контекст. Закрой другие тяжёлые вкладки и повтори запуск.');});
  function landscape(){const w=window.visualViewport?window.visualViewport.width:window.innerWidth,h=window.visualViewport?window.visualViewport.height:window.innerHeight;return w>h;}
  function resize(force){
    const v=window.visualViewport, w=Math.max(1,Math.floor(v?v.width:window.innerWidth)),h=Math.max(1,Math.floor(v?v.height:window.innerHeight));
    const safe=getComputedStyle(document.getElementById('safe-area-probe'));
    const left=Math.round(parseFloat(safe.paddingLeft)||0),right=Math.round(parseFloat(safe.paddingRight)||0),top=Math.round(parseFloat(safe.paddingTop)||0),bottom=Math.round(parseFloat(safe.paddingBottom)||0);
    if(!force && (starting||running) && w<=h)return; // do not recreate GL framebuffer while portrait cover is up
    const cw=Math.max(1,w-left-right),ch=Math.max(1,h-top-bottom),actual=window.devicePixelRatio||1;
    const settings={fast:[1,450000],balanced:[1.5,850000],high:[2,1350000]}[preset];
    const dpr=Math.max(0.75,Math.min(actual,settings[0],Math.sqrt(settings[1]/(cw*ch))));
    canvas.dataset.quality=preset;canvas.dataset.renderScale=dpr.toFixed(2);
    canvas.style.left=(Math.floor(v?v.offsetLeft:0)+left)+'px';canvas.style.top=(Math.floor(v?v.offsetTop:0)+top)+'px';canvas.style.width=cw+'px';canvas.style.height=ch+'px';
    const pw=Math.floor(cw*dpr),ph=Math.floor(ch*dpr);if(canvas.width!==pw)canvas.width=pw;if(canvas.height!==ph)canvas.height=ph;
  }
  function state(){if(starting||running||failed)return;const good=landscape();start.disabled=!good;message(good?'Готово к запуску. Нажми кнопку.':'Поверни телефон горизонтально.','READY');}
  function schedule(){clearTimeout(resizeTimer);resizeTimer=setTimeout(function(){state();if(!starting||running)resize(false);},180);}
  window.addEventListener('resize',schedule);window.addEventListener('orientationchange',schedule);window.addEventListener('pageshow',schedule);document.addEventListener('visibilitychange',schedule);
  if(window.visualViewport){window.visualViewport.addEventListener('resize',schedule);window.visualViewport.addEventListener('scroll',schedule);}
  for(const name of ['contextmenu','selectstart','dragstart','gesturestart','gesturechange','gestureend'])document.addEventListener(name,function(e){if(e.target===canvas||e.target===document.body)e.preventDefault();},{passive:false});
  canvas.addEventListener('touchmove',function(e){e.preventDefault();},{passive:false});
  function versioned(path){const u=new URL(path,location.href);u.searchParams.set('v',version);return u;}
  if(baseFetch)window.fetch=async function(input,init){
    const requestUrl=new URL(typeof input==='string'? input : input.url || String(input),location.href);
    if(requestUrl.origin===location.origin && requestUrl.pathname===new URL('index.wasm',location.href).pathname){
      try {
        message('Загрузка игрового движка…','DOWNLOAD');
        const packed=await baseFetch(versioned('index.engine.gzdata'),init);
        if(!packed.ok)throw new Error('HTTP '+packed.status+' при загрузке движка');
        const compressed=await packed.arrayBuffer();
        message('Распаковка и запуск Godot…','DECOMPRESS');
        const header=new Uint8Array(compressed,0,Math.min(4,compressed.byteLength));
        let wasm=compressed;
        if(header[0]===31&&header[1]===139){
          if(typeof DecompressionStream!=='function')throw new Error('Safari не поддерживает распаковку. Требуется iOS 16.4 или новее.');
          wasm=await new Response(new Blob([compressed]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
        }
        const magic=new Uint8Array(wasm,0,Math.min(4,wasm.byteLength));
        if(wasm.byteLength!==expected||magic[0]!==0||magic[1]!==97||magic[2]!==115||magic[3]!==109)throw new Error('Получены неверные данные движка');
        message('Компиляция Godot…','COMPILE');
        return new Response(wasm,{headers:{'Content-Type':'application/wasm','Content-Length':String(expected)}});
      }catch(e){fail('DOWNLOAD',e);throw e;}
    }
    if(requestUrl.origin===location.origin && requestUrl.pathname===new URL('index.pck',location.href).pathname){
      try{const packed=await baseFetch(versioned('index.pck'),init);if(!packed.ok)throw new Error('HTTP '+packed.status+' при загрузке мира');if(packed.headers.get('Content-Type')&&packed.headers.get('Content-Type').includes('text/html'))throw new Error('Вместо ресурсов получена страница входа.');return packed;}catch(e){fail('PACK',e);throw e;}
    }
    return baseFetch(input,init);
  };
  function loadEngine(){return new Promise(function(resolve,reject){if(engineLoaded&&typeof Engine!=='undefined'){resolve();return;}const script=document.createElement('script');script.src=versioned('index.js').href;script.onload=function(){if(typeof Engine==='undefined')reject(new Error('Модуль движка не загрузился'));else{engineLoaded=true;resolve();}};script.onerror=function(){reject(new Error('Не удалось загрузить index.js'));};document.head.appendChild(script);});}
  start.onclick=async function(){
    if(starting||running||failed||!landscape())return;
    if(!baseFetch||typeof WebAssembly==='undefined'){fail('FEATURE','Браузер не поддерживает WebAssembly или Fetch.');return;}
    starting=true;quality.disabled=true;start.hidden=true;progress.hidden=false;message('Загрузка игрового движка…','SCRIPT');resize(true);
    watch=setTimeout(function(){fail('TIMEOUT_'+phaseCode,'Загрузка не завершилась за 75 секунд. Проверь интернет и повтори.');},75000);
    try{
      await loadEngine();if(failed)return;
      const missing=Engine.getMissingFeatures({threads:false});if(missing.length){fail('FEATURE',missing.join('; '));return;}
      if(!landscape()){fail('ORIENTATION','Поверни телефон горизонтально и повтори запуск.');return;}
      resize(true);
      const config=Object.assign({},window.__summonersConfig,{canvas:canvas,canvasResizePolicy:0,focusCanvas:true,ensureCrossOriginIsolationHeaders:false});
      const engine=new Engine(config);
      await engine.startGame({onProgress:function(cur,total){if(cur>0&&total>0){progress.max=total;progress.value=cur;}else progress.removeAttribute('value');},onPrintError:function(){console.error.apply(console,arguments);},onExit:function(code){if(!running||code)fail('EXIT','Движок завершился: '+code);}});
      if(failed)return;clearTimeout(watch);message('Мир загружен','READY');running=true;starting=false;document.body.classList.add('game-running');launch.hidden=true;canvas.focus();schedule();
      // Cache the playable build only on the separate public demo path (never private auth pages or the 2D game).
      if ('serviceWorker' in navigator && location.pathname.startsWith('/summoners-3d-demo/')) {
        navigator.serviceWorker.register('./sw.js?v='+version,{scope:'./'}).then(checkOffline).catch(function(e){setOffline('· Офлайн-кэш недоступен');console.warn('Offline cache unavailable',e);});
      }
    }catch(e){fail('INIT',e);}
  };
  let offlineSeq=0;
  function setOffline(text){for(const e of document.querySelectorAll('[data-offline-status]'))e.textContent=text;}
  function checkOffline(){
    const seq=++offlineSeq, sw=navigator.serviceWorker&&navigator.serviceWorker.controller;
    if(!sw||sw.state!=='activated'){setOffline('· Офлайн пока не готов');return;}
    const channel=new MessageChannel();
    let timeout=setTimeout(()=>{if(seq===offlineSeq)setOffline('· Офлайн не проверен');channel.port1.close();},1500);
    channel.port1.onmessage=e=>{
      clearTimeout(timeout);channel.port1.close();if(seq!==offlineSeq)return;
      setOffline(e.data?.version===version&&e.data?.ready===true?'· Офлайн-кэш готов':'· Офлайн пока не готов');
    };
    try{sw.postMessage({type:'SUMMONERS_OFFLINE_STATUS'},[channel.port2]);}catch(e){clearTimeout(timeout);channel.port1.close();if(seq===offlineSeq)setOffline('· Офлайн не проверен');}
  }
  if('serviceWorker' in navigator){
    navigator.serviceWorker.addEventListener('controllerchange',checkOffline);
    window.addEventListener('pageshow',checkOffline);
    document.addEventListener('visibilitychange',()=>{if(!document.hidden)checkOffline();});
    checkOffline();
  }
  const backupDialog=document.getElementById('backup-dialog');
  const backupFile=document.getElementById('backup-file'),backupExport=document.getElementById('backup-export'),backupRestore=document.getElementById('backup-restore'),backupFeedback=document.getElementById('backup-feedback'),backupClose=document.getElementById('backup-close'),backupImport=document.getElementById('backup-import-section');
  let backupCallback=null,backupText='',backupPending='',backupSequence=0,backupAllowed=false;
  function resetPreview(){backupPending='';backupRestore.hidden=true;backupRestore.disabled=false;}
  function clearBackup(){backupSequence++;backupCallback=null;backupText='';backupAllowed=false;backupFile.value='';resetPreview();}
  backupDialog.addEventListener('close',()=>{document.body.classList.remove('backup-open');clearBackup();});
  backupClose.onclick=()=>backupDialog.close();
  window.summonersBackupUI={
    open(text,callback,canImport,loadError){
      clearBackup();backupText=text;backupCallback=callback;backupAllowed=canImport&&!loadError;
      backupExport.disabled=!text;backupImport.hidden=!backupAllowed;
      backupFeedback.textContent=loadError?'Локальное сохранение не читается. Исходные данные не изменены.':canImport?'Файл проверяется на этом устройстве. Ничего не отправляется в Интернет.':'Восстановление доступно после повторного запуска, в главном меню.';
      if(!backupDialog.open){document.body.classList.add('backup-open');backupDialog.showModal();}
      checkOffline();
    },
    preview(json){
      if(!backupDialog.open||!backupAllowed||!backupPending)return;
      let row;try{row=JSON.parse(json);}catch(err){row={ok:false};}
      if(!row.ok){resetPreview();backupFeedback.textContent='Не удалось прочитать файл сохранения 3D.';return;}
      backupFeedback.textContent=row.race+' · уровень '+row.level+' · выполнено заданий: '+row.quest_index+(row.would_replace?' · Текущий герой будет заменён. Сначала сохрани его копию.':' · Герой будет восстановлен в этом приложении.');
      backupRestore.textContent=row.would_replace?'Заменить текущего героя':'Восстановить героя';
      backupRestore.hidden=false;
    },
    result(ok,text){
      resetPreview();backupFile.value='';
      if(ok){backupText=text;backupExport.disabled=!text;backupFeedback.textContent='Герой восстановлен. Закрой окно и продолжи игру.';}
      else backupFeedback.textContent='Не удалось восстановить героя. Текущий прогресс не изменён.';
    }
  };
  backupExport.onclick=function(){
    if(!backupText)return;
    const url=URL.createObjectURL(new Blob([backupText],{type:'application/json'}));
    const a=document.createElement('a');a.href=url;a.download='summoners-3d-'+new Date().toISOString().slice(0,10)+'.json';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);
  };
  backupFile.onchange=async function(){
    const seq=++backupSequence;resetPreview();
    const file=backupFile.files[0];
    if(!file||!backupAllowed)return;
    if(file.size>262144){backupFeedback.textContent='Файл больше допустимого размера.';return;}
    try{const raw=await file.text();if(seq!==backupSequence||!backupDialog.open||!backupCallback)return;backupPending=raw;backupCallback('preview',raw);}
    catch(err){if(seq===backupSequence)backupFeedback.textContent='Не удалось прочитать файл.';}
  };
  backupRestore.onclick=function(){
    if(!backupAllowed||!backupCallback||!backupPending||backupRestore.hidden)return;
    backupRestore.disabled=true;backupCallback('restore',backupPending);
  };
  resize(false);state();window.__summonersBootReady=true;
})();
