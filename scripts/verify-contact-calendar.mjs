import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {checkFeatures} from './feature-fixtures.mjs';
const require=createRequire(import.meta.url),F=require('../web/device-formats.js');
await checkFeatures({inspect:async({app,win,doc,node,context,downloads})=>{
 const p=app.profile();p.gals=[win.DYS_DATA.gals[0].id];p.contacts=[{id:'calendar-person',label:'Sample advocate',email:'fixture@example.org'}];p.otherGal='Manual GAL';
 const options=app.calendarContacts();assert.equal(options.length,3);assert(options.some(c=>c.key==='saved:calendar-person'));assert(options.some(c=>c.key==='manual:other'));
 const html=app.peoplePage();assert(html.includes('Plan a date'));assert(!html.includes('Draft a message'));assert(!html.includes('message-compose'));
 app.setView('calendar');app.bindCalendar();node('new-event').onclick();assert(node('event-dialog').open);assert(node('event-contact').innerHTML.includes('Sample advocate'));
 node('event-title').value='Meet advocate';node('event-contact').value='saved:calendar-person';node('event-start-date').value='2026-11-10';node('event-end-date').value='2026-11-10';node('event-all-day').checked=false;node('event-start-time').value='09:00';node('event-end-time').value='10:00';node('event-notes').value='Bring questions';node('event-reminder').value='60';node('event-form').onsubmit({preventDefault(){}});
 assert.equal(p.events.length,1);let event=p.events[0];assert.equal(event.contactName,'Sample advocate');assert.equal(event.contactKey,'saved:calendar-person');assert(app.eventCard(event).includes('With Sample advocate'));
 const ics=F.calendar([event]),google=new URL(F.googleUrl(event));assert(ics.includes('DESCRIPTION:With: Sample advocate\\nBring questions'));assert.equal(google.searchParams.get('details'),'With: Sample advocate\nBring questions');assert(!ics.includes('ATTENDEE'));assert(!google.searchParams.has('add'));assert(!google.href.includes('fixture%40example.org'));
 // Exercise reopening and saving a real bound edit handler, including a removed contact.
 p.contacts=[];const edit={dataset:{editEvent:event.id}};const query=doc.querySelectorAll;doc.querySelectorAll=s=>s==='[data-edit-event]'?[edit]:[];
 app.bindCalendar();edit.onclick();assert.equal(node('event-contact').value,event.contactKey);assert(node('event-contact').innerHTML.includes('saved with this date'));
 node('event-title').value='Updated meeting';node('event-form').onsubmit({preventDefault(){}});event=p.events[0];assert.equal(event.contactName,'Sample advocate');assert.equal(event.title,'Updated meeting');assert.equal(event.revision,1);doc.querySelectorAll=query;
 let count=downloads.length;await app.shareCalendar(event);assert.equal(downloads.length,count+1);assert.equal(downloads.at(-1).name,'nextstep-dates.ics');
 context.navigator.canShare=()=>true;let file;context.navigator.share=async data=>{file=data.files[0]};await app.shareCalendar(event);assert.equal(file.name,'nextstep-date.ics');assert((await file.text()).includes('With: Sample advocate'));
 context.navigator.share=async()=>{const e=Error('Canceled');e.name='AbortError';throw e};count=downloads.length;await app.shareCalendar(event);assert.equal(downloads.length,count);
 context.navigator.share=async()=>{throw Error('Unavailable')};await app.shareCalendar(event);assert(node('toast').textContent.includes('Download .ics'));
 context.navigator.canShare=()=>{throw Error('Not supported')};await app.shareCalendar(event);assert.equal(downloads.length,count+1);
 delete context.navigator.canShare;delete context.navigator.share;
 const injected=F.calendar([{...event,contactName:'Test\nATTENDEE:bad@example.org'}]);assert(!injected.includes('\r\nATTENDEE:'));
 assert.throws(()=>F.normalizeEvent({...event,contactName:'x'.repeat(181)}));
 p.events=[];
}});
console.log('NEXTSTEP_CONTACT_CALENDAR_VERIFIED');
