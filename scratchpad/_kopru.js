(function(){var m=new MutationObserver(function(){if(window.__ilk)return;var ok=false;try{ok=!!HARITALAR&&typeof haritaAc==='function'&&typeof OYUNLAR!=='undefined'}catch(e){}
 if(!ok)return;window.__ilk=1;m.disconnect();window.__erken=!document.getElementById('tirmanis-yonu');
 var k={};for(var i=0;i<5;i++)k[i]={y:2,s:50};window.ilerlemeOku=function(){return k};
 var b=document.documentElement;function ac(){try{oyunAc(window.__oyun||'cengel')}catch(e){window.__hata=String(e)}b.style.opacity=''}
 if(document.readyState!=='loading')ac();else{b.style.opacity='0';document.addEventListener('DOMContentLoaded',function(){setTimeout(ac,0)})}});
 m.observe(document,{childList:true,subtree:true});})();
