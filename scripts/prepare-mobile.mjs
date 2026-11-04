// One-time, idempotency-checked migration from the recovered source.
// Retained as an audit record; do not re-run on the already modified app.
import fs from 'node:fs';
const filename='dist/app.js';let text=fs.readFileSync(filename,'utf8');
function replace(before,after){if(!text.includes(before))throw Error('Missing expected source: '+before.slice(0,80));text=text.replace(before,after);}
replace('What works in this PC demo','What works in this web demo');
replace('Future iOS and Android apps can build on this flow.','This web version can be opened on phones and computers.');
replace('When launched using START-DEMO.cmd, profiles and files stay in a dedicated browser folder on the G: AI drive.','Profiles and files stay in this browser on this device. They do not sync between your phone and computer. Clearing site data can remove them.');
replace('Anyone using this demo on this computer can switch profiles.','Anyone using this demo in the same browser can switch profiles.');
replace('Files are stored in this demo’s local browser profile on the AI drive.','Files are stored in this browser on this device and do not sync or back up automatically.');
replace('PC demo · Dates save here. Automatic device sync will be connected in the iOS and Android apps. Calendar apps handle imported reminders.','Dates save on this device. Calendar exports are copies, not automatic sync. Calendar apps handle imported reminders.');
replace('Reopen with START-DEMO.cmd and try again.','Check browser storage permissions and available space, then try again.');
replace('Read & download offline','Open & download PDF');
replace("'Saved edition. Open News with the desktop launcher to check for updates.'","(NEWS_ENDPOINT?'Saved edition. Open News with the desktop launcher to check for updates.':'Reviewed edition included with this app. Visit the source links for newer reporting.')");
const start=text.indexOf('async function downloadMatchedDocument('),end=text.indexOf('\nfunction bindMatchedDocuments()',start);
if(start<0||end<start)throw Error('Missing matched download');
text=text.slice(0,start)+`async function downloadMatchedDocument(id,button){
 const doc=matchedDocuments().find(d=>d.id===id);if(!doc)return;
 try{downloadUrl(doc.file,doc.file.split('/').pop());toast('PDF download requested. You can also use Open full PDF.');}
 catch{toast('The PDF could not be downloaded. Try Open full PDF or the source document.');}
}
`+text.slice(end);
replace("const bytes=Uint8Array.from(atob(window.ADJUDICATION_PACKET_BASE64),c=>c.charCodeAt(0));download('Consequences-of-Adjudication-2019-Edition.pdf',new Blob([bytes],{type:'application/pdf'}));","downloadUrl(PACKET_URL,'Consequences-of-Adjudication-2019-Edition.pdf');");
replace("function download(name,data,type='text/plain;charset=utf-8'){const blob=data instanceof Blob?data:new Blob([data],{type}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),5000)}",`function downloadUrl(url,name){
 const a=document.createElement('a');a.href=url;a.download=name;a.hidden=true;
 document.body.appendChild(a);try{a.click()}finally{a.remove()}
}
function download(name,data,type='text/plain;charset=utf-8'){
 const blob=data instanceof Blob?data:new Blob([data],{type}),url=URL.createObjectURL(blob);
 try{downloadUrl(url,name)}finally{setTimeout(()=>URL.revokeObjectURL(url),60000)}
}`);
replace("if(navigator.canShare?.({files:[file]})&&navigator.share){","let canShareFiles=false;try{canShareFiles=!!navigator.canShare?.({files:[file]})&&!!navigator.share}catch{}\n if(canShareFiles){");
fs.writeFileSync(filename,text);
const html=fs.readFileSync('dist/index.html','utf8');
if(!html.includes('<script defer src="packet-asset.js"></script>'))throw Error('Packet script was already removed');
fs.writeFileSync('dist/index.html',html.replace('<script defer src="packet-asset.js"></script>',''));
