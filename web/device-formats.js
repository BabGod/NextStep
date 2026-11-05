/* Portable calendar/contact formats. No account connection or network requests. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.NEXTSTEP_FORMATS=api})(typeof window==='object'?window:globalThis,function(){
 'use strict';
 const ZONE='America/Denver',enc=new TextEncoder(),pad=n=>String(n).padStart(2,'0');
 const clean=v=>String(v??'').replace(/\r\n?/g,'\n').replace(/[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]/g,'');
 const text=v=>clean(v).replace(/\\/g,'\\\\').replace(/\n/g,'\\n').replace(/;/g,'\\;').replace(/,/g,'\\,');
 function fold(line){let out='',part='',bytes=0;for(const ch of line){const n=enc.encode(ch).length;if(bytes+n>75){out+=part+'\r\n';part=' ';bytes=1}part+=ch;bytes+=n}return out+part}
 const serialize=lines=>lines.map(fold).join('\r\n')+'\r\n';
 function dateParts(value){
  if(!/^\d{4}-\d{2}-\d{2}$/.test(value))throw Error('Choose a valid date.');
  const [y,m,d]=value.split('-').map(Number),dt=new Date(Date.UTC(y,m-1,d));
  if(y<2000||y>2100||dt.getUTCFullYear()!==y||dt.getUTCMonth()!==m-1||dt.getUTCDate()!==d)throw Error('Choose a date between 2000 and 2100.');
  return [y,m,d];
 }
 function nextDate(value){const [y,m,d]=dateParts(value),dt=new Date(Date.UTC(y,m-1,d+1));return dt.toISOString().slice(0,10)}
 function zonedParts(ms){const parts=new Intl.DateTimeFormat('en-US',{timeZone:ZONE,year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(new Date(ms));return Object.fromEntries(parts.map(p=>[p.type,p.value]))}
 function mountainInstant(date,time){
  const [y,m,d]=dateParts(date);if(!/^([01]\d|2[0-3]):[0-5]\d$/.test(time))throw Error('Choose a valid time.');
  const [h,min]=time.split(':').map(Number),wall=Date.UTC(y,m-1,d,h,min),offsets=new Set();
  for(const delta of [-86400000,0,86400000]){const ms=wall+delta,p=zonedParts(ms);offsets.add(Date.UTC(+p.year,+p.month-1,+p.day,+p.hour,+p.minute)-ms)}
  const candidates=[...offsets].map(offset=>wall-offset).filter(ms=>{const p=zonedParts(ms);return p.year+'-'+p.month+'-'+p.day===date&&p.hour+':'+p.minute===time});
  if(candidates.length===0)throw Error('That Mountain time is skipped when clocks change. Choose another time.');
  if(candidates.length>1)throw Error('That Mountain time happens twice when clocks change. Choose a time before 1:00 AM or after 1:59 AM.');
  return new Date(candidates[0]).toISOString();
 }
 function normalizeEvent(input){
  const e={...input,title:clean(input.title).trim(),location:clean(input.location).trim(),notes:clean(input.notes).trim(),contactName:clean(input.contactName).trim(),category:clean(input.category||'Other'),timeZone:ZONE,allDay:!!input.allDay};
  if(!e.title)throw Error('Add a title for this date.');
  if(e.title.length>140||e.location.length>240||e.notes.length>2000||e.contactName.length>180)throw Error('Shorten the title, location or notes.');
  dateParts(e.startDate);e.endDate=e.endDate||e.startDate;dateParts(e.endDate);
  if(e.endDate<e.startDate)throw Error('The end date must be on or after the start date.');
  if(e.allDay){e.startTime='';e.endTime='';e.startUtc=null;e.endUtc=null}
  else{e.startUtc=mountainInstant(e.startDate,e.startTime);e.endUtc=mountainInstant(e.endDate,e.endTime);if(e.endUtc<=e.startUtc)throw Error('The end must be after the start.')}
  e.reminderMinutes=input.reminderMinutes===''||input.reminderMinutes==null?null:Number(input.reminderMinutes);
  if(e.reminderMinutes!==null&&![15,60,1440,10080].includes(e.reminderMinutes))throw Error('Choose a reminder from the list.');
  return e;
 }
 const eventDescription=e=>[e.contactName?'With: '+e.contactName:'',e.notes].filter(Boolean).join('\n');
 const stamp=value=>new Date(value).toISOString().replace(/[-:]/g,'').replace(/\.\d{3}Z$/,'Z');
 const safeId=id=>{if(!/^[a-zA-Z0-9._@-]{1,160}$/.test(id||''))throw Error('Missing or invalid export identity.');return id};
 function calendar(events){
  const lines=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//NextStep//Colorado Youth Resources//EN','CALSCALE:GREGORIAN'];
  for(const input of events){const e=normalizeEvent(input);lines.push('BEGIN:VEVENT','UID:'+safeId(e.id)+'@nextstep.local','DTSTAMP:'+stamp(e.updatedAt||e.createdAt),'SEQUENCE:'+Math.max(0,Number.isInteger(e.revision)?e.revision:0),'CREATED:'+stamp(e.createdAt),'LAST-MODIFIED:'+stamp(e.updatedAt||e.createdAt));
   if(e.allDay)lines.push('DTSTART;VALUE=DATE:'+e.startDate.replace(/-/g,''),'DTEND;VALUE=DATE:'+nextDate(e.endDate).replace(/-/g,''));
   else lines.push('DTSTART:'+stamp(e.startUtc),'DTEND:'+stamp(e.endUtc));
   lines.push('SUMMARY:'+text(e.title),'CLASS:PRIVATE');
   if(e.location)lines.push('LOCATION:'+text(e.location));if(eventDescription(e))lines.push('DESCRIPTION:'+text(eventDescription(e)));if(e.category)lines.push('CATEGORIES:'+text(e.category));
   if(e.reminderMinutes!==null)lines.push('BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:'+text(e.title),'TRIGGER:-PT'+e.reminderMinutes+'M','END:VALARM');
   lines.push('END:VEVENT');
  }
  lines.push('END:VCALENDAR');return serialize(lines);
 }
 function googleUrl(input){const e=normalizeEvent(input),dates=e.allDay?e.startDate.replace(/-/g,'')+'/'+nextDate(e.endDate).replace(/-/g,''):stamp(e.startUtc)+'/'+stamp(e.endUtc);const q=new URLSearchParams({action:'TEMPLATE',text:e.title,dates,ctz:ZONE});if(e.location)q.set('location',e.location);if(eventDescription(e))q.set('details',eventDescription(e));return 'https://calendar.google.com/calendar/render?'+q.toString()}
 const webUrl=url=>{try{const u=new URL(url);return ['https:','http:'].includes(u.protocol)?u.href:''}catch{return ''}};
 function vCards(contacts){
  const lines=[];
  for(const c of contacts){
   if(!clean(c.label).trim())throw Error('A contact needs a name.');
   lines.push('BEGIN:VCARD','VERSION:3.0','UID:'+safeId(c.id)+'@nextstep.local','FN:'+text(c.label),'N:'+text(c.familyName||'')+';'+text(c.givenName||c.label)+';;;');
   const phones=[...new Set((c.phones||[c.phone]).filter(Boolean))],emails=[...new Set((c.emails||[c.email]).filter(Boolean))];
   for(const phone of phones){const digits=phone.replace(/\D/g,'');if(digits)lines.push('TEL;TYPE=WORK,VOICE:'+(digits.length===3?'':digits.length===10?'+1':'+')+digits)}
   for(const email of emails)if(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))lines.push('EMAIL;TYPE=INTERNET,WORK:'+text(email));
   if(c.address)lines.push('ADR;TYPE=WORK:;;'+text(c.address)+';;;;','LABEL;TYPE=WORK:'+text(c.address));
   if(webUrl(c.url||c.sourceUrl))lines.push('URL:'+webUrl(c.url||c.sourceUrl));
   const notes=[c.hours?'Hours: '+c.hours:'',webUrl(c.sourceUrl)?'Source: '+webUrl(c.sourceUrl):''].filter(Boolean);
   if(notes.length)lines.push('NOTE:'+text(notes.join('\n')));
   lines.push('END:VCARD');
  }return serialize(lines);
 }
 return Object.freeze({ZONE,normalizeEvent,nextDate,mountainInstant,calendar,googleUrl,vCards,fold,text});
});

