(function(){try{var k='eng-progress.v1',s=localStorage.getItem(k);if(!s)return;var o=JSON.parse(s),L=['A0','A1','A2','B1','B2','C1'];
if(!o||typeof o!='object'||Array.isArray(o))throw 0;
if(o.placed!==null&&o.placed!==undefined&&L.indexOf(o.placed)<0)o.placed=null;
['passed','best'].forEach(function(f){if(!o[f]||typeof o[f]!='object'||Array.isArray(o[f]))o[f]={}});
localStorage.setItem(k,JSON.stringify(o))}catch(e){try{localStorage.removeItem('eng-progress.v1')}catch(x){}}})();
