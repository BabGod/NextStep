/* Browser copies of bundled references. Files/Downloads remain separate. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.NEXTSTEP_DOCUMENT_LIBRARY=api})(typeof window==='object'?window:globalThis,function(){
 'use strict';
 function createStore({read,write,fetchFile,hash,now=()=>Date.now()}){
  const pending=new Map();
  function ensure(doc,profileId){
   if(!profileId||!doc?.id||!/^resources\/[a-zA-Z0-9/_-]+\.pdf$/.test(doc.file)||!/^[a-f0-9]{64}$/.test(doc.sha256))return Promise.reject(Error('Invalid document reference'));
   const id='reference:'+profileId+':'+doc.id,key=id+':'+doc.sha256;
   if(pending.has(key))return pending.get(key);
   const task=(async()=>{
    const saved=await read(id);
    if(saved?.profileId===profileId&&saved.referenceId===doc.id&&saved.referenceSha===doc.sha256&&saved.blob instanceof Blob&&await hash(await saved.blob.arrayBuffer())===doc.sha256)return saved;
    const response=await fetchFile(doc.file);
    if(!response.ok)throw Error('PDF unavailable');
    const bytes=await response.arrayBuffer();
    if(bytes.byteLength>10*1024*1024||new TextDecoder().decode(bytes.slice(0,5))!=='%PDF-'||await hash(bytes)!==doc.sha256)throw Error('PDF did not match the published copy');
    const record={id,profileId,referenceId:doc.id,referenceSha:doc.sha256,name:doc.title+'.pdf',category:'Reference guide',date:now(),blob:new Blob([bytes],{type:'application/pdf'})};
    await write(record);return record;
   })();
   pending.set(key,task);task.then(()=>pending.delete(key),()=>pending.delete(key));return task;
  }
  return Object.freeze({ensure});
 }
 return Object.freeze({createStore});
});
