const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const {randomUUID}=require('node:crypto');
const source=fs.readFileSync(require('node:path').join(__dirname,'../index.html'),'utf8').split('<script>')[1].split('</script>')[0].replace(/\nboot\(\);\s*$/,'');
const scenarios=require('./scenarios.json');
const KEY='lpc-ois-demo-v2';
function harness(initial,options={}){
 const storage=new Map(Object.entries(initial||{})),warning={hidden:true,textContent:''};
 const nodes=new Map();
 const node=()=>({textContent:'',innerHTML:'',hidden:false,isConnected:true,append(){},replaceChildren(){this.textContent=''},setAttribute(){},style:{}});
 const context=vm.createContext({location:{search:options.search||""},structuredClone,crypto:{randomUUID},console,URLSearchParams,Set,Map,Date,Number,JSON,alert(){},document:{getElementById:()=>warning,querySelector:s=>{if(!nodes.has(s))nodes.set(s,node());return nodes.get(s)},createElement:node},localStorage:{getItem:k=>{if(options.readError)throw Error('denied');return storage.get(k)??null},setItem:(k,v)=>{if(options.writeError)throw Error('quota');storage.set(k,v)}}});
 vm.runInContext(source,context);
 const run=code=>vm.runInContext(code,context);
 function call(name,...args){context.args=args;return run(`${name}(...args)`)}
 function assign(name,value){context.value=value;run(`${name}=value`)}
 function actor(dept){context.department=dept;run("role=operatorRoles.find(r=>deptForRole[r]===department)||'command';person=people[role][0]")}
 function markers(model){assign('db',model);run("state.map={};state.markers.clear();addMarker=f=>state.markers.set(f.id,f);addActivityMarker=a=>state.markers.set('activity:'+a.id,a);refreshMarkers()");return [...run('state.markers.keys()')]}
 return {run,call,assign,actor,storage,warning,markers};
}
const empty=()=>({features:[],activities:[],intake:[],exerciseDatasetV1:true,simpleReviewExamplesV1:true});
const issue=(id='issue-1',located=true)=>({id,title:'Exercise Pine Spur — Road hazard',type:'Road hazard',dept:'Road & Bridge',location:'Exercise Pine Spur',description:'Fallen tree limits access.',status:'Restricted',active:true,created:'2026-12-18T07:00',updated:'2026-12-18T07:00',...(located?{lat:37.2,lon:-107.8}:{})});
const original=a=>JSON.stringify(Object.fromEntries(['id','description','author','authorId','dept','occurred','created'].map(k=>[k,a[k]])));
for(const sc of scenarios)test(`${sc.id}: ${sc.title} [${sc.department} / ${sc.workflow}]`,()=>{
 const h=harness();h.actor(sc.department);let m=empty();m.features=[issue(),issue('issue-2')];
 if(sc.workflow==='status')m.features[0]={...issue(),title:'Exercise radio repeater',type:'Other operational issue'};
 const v={description:sc.description,dept:sc.department,incident:'EXERCISE multi-agency winter storm'};
 const point={location:sc.location,lat:sc.lat,lon:sc.lon};
 const make=(values=v)=>{const prior=JSON.stringify(m);const n=h.call('makeActivity',m,values);assert.equal(JSON.stringify(m),prior,'input model is immutable');assert.ok(n);m=n;return m.activities[0]};
 // Only OEM edits every issue; Road & Bridge edits its own.
 const editor=()=>{if(sc.department!=='Road & Bridge')h.actor('OEM')};
 let a;
 switch(sc.workflow){
 case 'log': a=make();assert.equal(a.featureId,null);assert.equal(a.description,sc.description);assert.equal(a.confirmed,true);assert.equal(m.activities.length,1);break;
 case 'located':a=make({...v,...point});assert.ok(h.markers(m).includes('activity:'+a.id));assert.equal(h.markers(m).length,3);break;
 case 'create':a=make({...v,...point,kind:sc.department==='Road & Bridge'?'Road hazard':'Facility status'});assert.equal(m.features.length,3);assert.equal(a.featureId,m.features[0].id);assert.equal(h.markers(m).length,3);assert.equal(m.features[0].description,a.description);break;
 case 'link':a=make({...v,link:'issue-1'});h.actor(sc.partners[0]);make({...v,description:'Partner department supporting observation',link:'issue-1'});assert.equal(m.features.length,2);assert.equal(m.activities.filter(x=>x.featureId==='issue-1').length,2);assert.equal(h.markers(m).length,2);break;
 case 'message':a=make({...v,message:true});m=h.call('setHandled',m,a.id,true);assert.ok(m.activities[0].handledAt);assert.equal(m.activities[0].requestHistory.length,1);assert.equal(h.call('setHandled',m,a.id,true),null);break;
 case 'relink':case 'unlink':case 'promote':a=make({...v,...point,link:sc.workflow==='promote'?'':'issue-1'});const before=original(a);editor();m=h.call('associateActivity',m,a.id,{...point,link:sc.workflow==='relink'?'issue-2':'',kind:sc.workflow==='promote'?'Road hazard':''});assert.ok(m);a=m.activities[0];assert.equal(original(a),before);assert.equal(a.linkHistory.length,1);assert.equal(a.featureId,sc.workflow==='relink'?'issue-2':sc.workflow==='unlink'?null:m.features[0].id);assert.equal(m.features.length,sc.workflow==='promote'?3:2);assert.equal(h.markers(m).length,sc.workflow==='relink'?2:3);break;
 case 'resolve':case 'reopen':case 'status':case 'note':a=make({...v,link:'issue-1'});editor();const status=sc.workflow==='resolve'?'Resolved':sc.workflow==='reopen'?'Open':sc.workflow==='status'?'Monitoring':'Restricted';m=h.call('updateFeature',m,'issue-1',{status,note:sc.description});assert.equal(m.activities.length,2);assert.equal(m.features[0].status,status);assert.equal(m.features[0].active,!['Resolved','Open'].includes(status));assert.equal(original(m.activities.find(x=>x.id===a.id)),original(a));assert.equal(h.markers(m).length,['Resolved','Open'].includes(status)?1:2);break;
 case 'unlocated_link':m.features[0]=issue('issue-1',false);a=make({...v,...point,link:'issue-1'});assert.ok(h.markers(m).includes('activity:'+a.id));break;
 case 'coordinates':case 'clear_coordinates':a=make({...v,link:'issue-1'});editor();m=h.call('updateFeature',m,'issue-1',{status:'Restricted',lat:sc.workflow==='coordinates'?String(sc.lat):'',lon:sc.workflow==='coordinates'?String(sc.lon):''});assert.ok(m);assert.equal(h.call('located',m.features[0]),sc.workflow==='coordinates');assert.equal(m.features[0].location,'Exercise Pine Spur');assert.ok(m.activities[0].recordChanges.lat);break;
 case 'significant':a=make({...v,significant:true});h.assign('db',m);assert.equal(a.priority,'Urgent');assert.match(h.call('activityTags',a),/Urgent/);break;
 case 'submission':case 'rejected_submission':m=empty();m.intake=[{id:sc.id,mode:'field',dept:sc.department,type:'Hazard',description:sc.description,claimedReporter:'Exercise field observer',reviewState:sc.workflow==='submission'?'new':'rejected',received:'2026-12-18T08:00',...point}];h.call('logSubmissions',m);h.call('logSubmissions',m);assert.equal(m.activities.length,sc.workflow==='submission'?1:0);assert.equal(m.features.length,0);assert.equal(m.intake[0].description,sc.description);if(m.activities.length){assert.equal(m.activities[0].submissionId,sc.id);assert.equal(m.activities[0].confirmed,true)}break;
 case 'backdated':a=make({...v,occurred:'2026-12-15T05:00'});make({...v,occurred:'2026-12-18T05:00'});assert.equal(h.call('newest',m.activities).at(-1).id,a.id);break;
 case 'escaping':a=make();assert.ok(h.call('E',a.description).includes('&lt;script&gt;'));assert.ok(!h.call('E',a.description).includes('<script>'));break;
 case 'invalid_coordinates':editor();assert.equal(h.call('updateFeature',m,'issue-1',{status:'Restricted',lat:'137',lon:'-107'}),null);assert.equal(m.features[0].lat,37.2);assert.equal(h.call('makeActivity',m,{...v,lat:137,lon:-107}),null);break;
 case 'missing_location':h.actor('OEM');m=h.call('makeActivity',m,{...v,kind:'Road hazard',location:'   '});assert.equal(m.features[0].title,'Location not given — Road hazard');assert.equal(h.call('located',m.features[0]),false);break;
 case 'missing_link':assert.equal(h.call('makeActivity',m,{...v,link:'missing'}),null);assert.equal(m.activities.length,0);break;
 default:throw Error('Unimplemented scenario '+sc.workflow);
 }
 // Every valid workflow is persisted and reloaded, with original model values intact.
 assert.equal(h.call('save',m),true);const reloaded=harness({[KEY]:h.storage.get(KEY)});assert.equal(JSON.stringify(reloaded.run('db')),JSON.stringify(m));
});
test('Corrupt v2 and invalid schemas remain untouched and block writes',()=>{for(const raw of ['{broken','null','{"features":[null],"activities":[]}']){const h=harness({[KEY]:raw});assert.equal(h.run('storageBlocked'),true);assert.equal(h.run('db.activities.length'),0);assert.equal(h.call('save',empty()),false);assert.equal(h.storage.get(KEY),raw);assert.equal(h.warning.hidden,false)}});
test('Stale tab cannot overwrite newer records',()=>{const h=harness({[KEY]:JSON.stringify(empty())});h.storage.set(KEY,JSON.stringify({...empty(),external:'newer'}));assert.equal(h.call('save',empty()),false);assert.equal(JSON.parse(h.storage.get(KEY)).external,'newer')});
test('Quota error never replaces current model or stored data',()=>{const raw=JSON.stringify(empty());const h=harness({[KEY]:raw},{writeError:true});assert.equal(h.call('save',{...empty(),unsaved:true}),false);assert.equal(h.storage.get(KEY),raw);assert.equal(h.run('db.unsaved'),undefined)});
test('Read denied blocks save without seeding',()=>{const h=harness({}, {readError:true});assert.equal(h.run('storageBlocked'),true);assert.equal(h.storage.size,0)});
test('v1 migration keeps original report identity and legacy flags',()=>{const r={id:'old',description:'Original',author:'Legacy',created:'2025-01-01',location:'Old location',active:true,confirmed:false,public:true,history:[{change:'Old change',time:'2025-01-02',actor:'Legacy'}]};const h=harness({'lpc-ois-demo-v1':JSON.stringify([r])});assert.equal(h.run('db.activities[0].id'),'old');assert.equal(h.run('db.activities[0].confirmed'),false);assert.equal(h.run('db.activities.length'),2);assert.equal(h.run('storageMigration'),true)});
test('Flood sample is added once, names its public sources, and marks everything else as made up',()=>{const h=harness();const m=empty();m.activities=[crew()];const before=JSON.stringify(m.activities[0]);assert.equal(h.call('seedFlood',m),true);const n=m.activities.length;assert.equal(h.call('seedFlood',m),false);assert.equal(m.activities.length,n);assert.equal(JSON.stringify(m.activities[0]),before);h.assign('db',m);assert.equal(h.call('seedFloodStart',m),true);assert.equal(h.call('seedFloodStart',m),false);assert.equal(JSON.stringify(h.run('incidentSpans().map(({name,from,to})=>({name,from,to}))')),'[{"name":"2026 Fall Flood","from":"2026-10-22T15:38","to":""}]');for(const a of m.activities.slice(1)){const fake=a.source==='SURVEY_FIELD'||a.description.startsWith('EXERCISE — ');assert.equal(!!a.informationSource,!fake,a.id);assert.equal(a.author==='Public record',!fake,a.id);for(const x of [a.callerPhone].filter(Boolean))assert.match(x,/^970-555-01\d\d$/)}assert.ok(m.features.every(f=>f.informationSource));const ids=[...m.features,...m.activities].map(x=>x.id);assert.equal(new Set(ids).size,ids.length);assert.ok([...m.features,...m.activities].filter(x=>x.lat!==undefined).every(x=>x.lat>36.98&&x.lat<37.65&&x.lon>-108.4&&x.lon<-107.4))});
test('Text-only updates cannot erase one coordinate or accept missing pairs',()=>{const h=harness();const m=empty();m.features=[issue()];assert.equal(h.call('updateFeature',m,'issue-1',{status:'Restricted',lat:'',lon:'-107'}),null)});
test('Association history renders escaped actor and issue text',()=>{const h=harness();let m=empty();m.features=[issue()];m=h.call('makeActivity',m,{description:'Report'});m=h.call('associateActivity',m,m.activities[0].id,{link:'issue-1'});h.assign('db',m);m.activities[0].linkHistory[0].changedBy='<b>x</b>';const html=h.call('entryHTML',m.activities[0]);assert.match(html,/not linked → Road hazard: Exercise Pine Spur/);assert.match(html,/&lt;b&gt;x/);assert.doesNotMatch(html,/<b>x/)});
test('An unchanged association does not add link-history noise',()=>{const h=harness();let m=empty();m=h.call('makeActivity',m,{description:'No change'});const n=h.call('associateActivity',m,m.activities[0].id,{link:'',location:''});assert.equal(n.activities[0].linkHistory,undefined)});
test('Incident search finds reports without changing original text',()=>{const h=harness();const m=h.call('makeActivity',empty(),{description:'Equipment staged',incident:'EXERCISE wildfire north'});h.assign('db',m);h.run("state.q='wildfire'");assert.equal(h.call('filteredCards').length,1);h.run("state.q='flood'");assert.equal(h.call('filteredCards').length,0)});
test('Missing map library prevents native form navigation and preserves entry',()=>{const h=harness();h.call('mountMap');const handler=h.run("document.querySelector('#mapsearch').onsubmit");let prevented=false;handler({preventDefault(){prevented=true},target:{elements:{q:{value:'Address'}}}});assert.equal(prevented,true);assert.match(h.run("document.querySelector('#mapresults').textContent"),/Map unavailable/);assert.equal(h.run("document.querySelector('#mapreset').disabled"),true)});
test('Blank report, conflicting issue choices, and incomplete points reject without mutation',()=>{const h=harness();let m=empty();m.features=[issue()];for(const values of [{description:'  '},{description:'Test',link:'issue-1',kind:'Road hazard',location:'X'},{description:'Test',lat:37.2}])assert.equal(h.call('makeActivity',m,values),null);assert.equal(m.activities.length,0)});
test('Location correction updates issue title and records before/after geometry',()=>{const h=harness();let m=empty();m.features=[issue()];const n=h.call('updateFeature',m,'issue-1',{status:'Restricted',location:'Corrected exercise road',lat:'37.3',lon:'-107.9'});assert.equal(n.features[0].title,'Corrected exercise road — Road hazard');assert.equal(n.activities[0].recordChanges.lat.before,37.2);assert.equal(n.activities[0].recordChanges.lat.after,37.3)});
test('Partial coordinate patch is rejected even when an update note is provided',()=>{const h=harness();const m=empty();m.features=[issue()];assert.equal(h.call('updateFeature',m,'issue-1',{status:'Restricted',lat:'37.3',note:'Correction'}),null)});
test('Late geocoder errors cannot replace newer search results',async()=>{const h=harness();h.assign('db',empty());h.run('state.map={}');h.assign('AbortSignal',AbortSignal);const held=[];h.assign('fetch',()=>new Promise(resolve=>held.push(resolve)));const first=h.call('searchMap','older address');h.assign('fetch',async()=>({json:async()=>({candidates:[]})}));await h.call('searchMap','newer address');assert.equal(h.run("document.querySelector('#mapresults').textContent"),'No matches.');for(const release of held)release({json:async()=>({error:{message:'old failure'}})});await first;assert.equal(h.run("document.querySelector('#mapresults').textContent"),'No matches.')});
test('Geocoder failure produces an actionable fallback',async()=>{const h=harness();h.assign('db',empty());h.run('state.map={}');h.assign('AbortSignal',AbortSignal);h.assign('fetch',async()=>{throw Error('unavailable')});await h.call('searchMap','fictional address');assert.match(h.run("document.querySelector('#mapresults').textContent"),/Address service unavailable/)});

// ---------- Department workspaces ----------
const RB='Road & Bridge',as=(h,role)=>{h.run(`role='${role}';person=people[role][0]`)};
const crew=(extra={})=>({id:'crew-1',source:'SURVEY_FIELD',dept:RB,type:'Hazard',description:'Tree down',author:'Crew 2',authorId:null,location:'Pine Spur',occurred:'2026-12-18T08:00',created:'2026-12-18T08:00',lat:37.2,lon:-107.8,...extra});
test('Viewer cannot change anything',()=>{const h=harness();let m=h.call('makeActivity',empty(),{description:'Need',to:RB});m.features=[issue()];m.activities.push(crew());as(h,'viewer');const aid=m.activities[0].id;
 for(const r of [h.call('makeActivity',m,{description:'x'}),h.call('updateFeature',m,'issue-1',{status:'Resolved'}),h.call('associateActivity',m,aid,{link:'issue-1'}),h.call('setHandled',m,aid,true),h.call('replyActivity',m,aid,'x'),h.call('verifyCrew',m,'crew-1',{outcome:'log'})])assert.equal(r,null)});
test('Call Center, 911, Radio Room and Fire can post but not edit issues or verify crews',()=>{for(const role of ['call','dispatch','comms','fire']){const h=harness();as(h,role);const m={...empty(),features:[issue()],activities:[crew()]};assert.ok(h.call('makeActivity',m,{description:'Info',link:'issue-1'}),role);assert.equal(h.call('makeActivity',m,{description:'x',kind:'Road hazard',location:'y'}),null);assert.equal(h.call('updateFeature',m,'issue-1',{status:'Resolved'}),null);assert.equal(h.call('verifyCrew',m,'crew-1',{outcome:'log'}),null);assert.equal(h.call('associateActivity',m,'crew-1',{link:'issue-1'}),null)}});
test('Road & Bridge edits only its own issues and creates only road records',()=>{const h=harness();as(h,'admin');const m={...empty(),features:[issue(),{...issue('zone'),dept:'OEM'}]};assert.ok(h.call('updateFeature',m,'issue-1',{status:'Resolved'}));assert.equal(h.call('updateFeature',m,'zone',{status:'Resolved'}),null);assert.ok(h.call('makeActivity',m,{description:'x',kind:'Road closure',location:'y'}));assert.equal(h.call('makeActivity',m,{description:'x',kind:'Evacuation zone',location:'y'}),null)});
test('Only OEM can log on behalf of another department',()=>{const h=harness();as(h,'dispatch');assert.equal(h.call('makeActivity',empty(),{description:'x',dept:'OEM'}).activities[0].dept,'911 / Dispatch');as(h,'command');assert.equal(h.call('makeActivity',empty(),{description:'x',dept:RB}).activities[0].dept,RB)});
test('OEM issue assigned to Road & Bridge is pinned for them and theirs to update',()=>{const h=harness();let m=h.call('makeActivity',empty(),{description:'Slide',kind:'Road closure',owner:RB,location:'Pass'});assert.equal(m.features[0].dept,RB);assert.equal(m.activities[0].dept,'OEM');assert.equal(h.call('updateFeature',m,m.features[0].id,{status:'Restricted'}).activities[0].dept,'OEM');as(h,'admin');h.assign('db',m);assert.equal(h.call('needsUs',m.activities[0]),true);assert.ok(h.call('updateFeature',m,m.features[0].id,{status:'Open'}))});
test('Caller need is seen by everyone, pinned for OEM, and its answer stacks on the same card',()=>{const h=harness();as(h,'call');let m=h.call('makeActivity',empty(),{description:'Needs a ride',to:'OEM',callback:'555-0100',significant:true});const aid=m.activities[0].id;m=h.call('makeActivity',m,{description:'Other news'});h.assign('db',m);const pinned=r=>{as(h,r);return [...h.call('cards')].filter(c=>[...c.open].some(a=>h.call('needsUs',a))).length};assert.equal(pinned('command'),1);for(const r of ['call','dispatch','viewer']){assert.equal(pinned(r),0);assert.equal(h.call('cards').length,2)}
 as(h,'command');m=h.call('replyActivity',m,aid,'Van sent',true);h.assign('db',m);assert.equal(pinned('command'),0);as(h,'call');const c=[...h.call('cards')].find(c=>c.key===aid);assert.equal(h.call('cards').length,2);assert.equal(c.rows.length,2);assert.equal(c.last.text,'Van sent');assert.equal(m.activities[0].to,undefined,'an answer is shared, not sent back as work')});
test('An issue and everything about it is one card, including replies made before it was linked',()=>{const h=harness();as(h,'call');let m=h.call('makeActivity',{...empty(),features:[issue()]},{description:'Tree',to:RB,location:'CR 250'});const aid=m.activities[0].id;m=h.call('replyActivity',m,aid,'Caller called back');as(h,'admin');m=h.call('associateActivity',m,aid,{link:'issue-1'});m=h.call('updateFeature',m,'issue-1',{status:'Closed'});h.assign('db',m);const list=h.call('cards');assert.equal(list.length,1);assert.equal(list[0].key,'issue-1');assert.equal(list[0].rows.length,3);assert.equal(list[0].open.length,1)});
test('Newest activity rises to the top, including On it',()=>{const h=harness();const at=(id,t,x={})=>({...crew({source:'OIS'}),id,occurred:t,created:t,...x});const m={...empty(),activities:[at('a','2026-12-18T08:00',{message:true,to:RB,acceptedAt:'2026-12-18T10:00',requestHistory:[{action:'On it',at:'2026-12-18T10:00',dept:RB}]}),at('b','2026-12-18T09:00')]};h.assign('db',m);assert.deepEqual([...h.call('cards')].map(c=>c.key),['a','b']);assert.equal(h.call('cards')[0].last.text,'Accepted')});
test('Radio message keeps sender, department and named person',()=>{const h=harness();as(h,'comms');const a=h.call('makeActivity',empty(),{description:'Second engine',to:'Durango Fire',from:'Unit 12',attention:'Chief'}).activities[0];assert.deepEqual([a.to,a.from,a.attention,a.message],['Durango Fire','Unit 12','Chief',true]);assert.equal(h.call('makeActivity',empty(),{description:'x',to:'Nobody'}),null)});
test('Only the parties or OEM can close a request; reopening keeps history',()=>{const h=harness();as(h,'dispatch');let m=h.call('makeActivity',empty(),{description:'Passable?',to:RB});const aid=m.activities[0].id;as(h,'fire');assert.equal(h.call('setHandled',m,aid,true),null);as(h,'admin');m=h.call('setHandled',m,aid,true);m=h.call('setHandled',m,aid,false);assert.equal(m.activities[0].handledAt,undefined);assert.deepEqual([...m.activities[0].requestHistory].map(x=>x.action),['Done','Reopened'])});
test('Older acknowledged messages stay received and do not reopen as requests',()=>{const h=harness();const m=empty();m.activities=[{...crew({source:'OIS'}),message:true,acknowledgedAt:'2026-12-17T08:00'}];h.assign('db',m);assert.equal(h.call('cards')[0].open.length,0);assert.match(h.call('activityTags',m.activities[0]),/Received/)});
test('Verifying a crew report creates one road record and preserves the original',()=>{const h=harness();as(h,'admin');const m={...empty(),activities:[crew()]};assert.ok(h.markers(m).includes('activity:crew-1'));const n=h.call('verifyCrew',m,'crew-1',{outcome:'record',kind:'Road hazard',location:'Pine Spur',lat:37.2,lon:-107.8});assert.equal(n.features.length,1);assert.equal(n.features[0].dept,RB);assert.equal(original(n.activities[0]),original(m.activities[0]));assert.ok(n.activities[0].verifiedBy);assert.equal(h.call('crewPending',n.activities[0]),false);assert.equal(h.markers(n).length,1);assert.equal(h.call('verifyCrew',n,'crew-1',{outcome:'log'}),null)});
test('Crew reports are approved, added to an open issue, or rejected; nothing is approved without an issue',()=>{const h=harness();as(h,'admin');const m={...empty(),features:[issue()],activities:[crew()]};assert.equal(h.call('verifyCrew',m,'crew-1',{outcome:'link',link:'issue-1'}).activities[0].featureId,'issue-1');assert.equal(h.call('verifyCrew',m,'crew-1',{outcome:'link',link:''}),null);assert.equal(h.call('verifyCrew',m,'crew-1',{outcome:'record',kind:'Road hazard',location:' '}).features[0].location,'');const bad=h.call('verifyCrew',m,'crew-1',{outcome:'invalid'});assert.equal(bad.activities.length,1);assert.equal(h.markers(bad).length,1);assert.equal(h.call('verifyCrew',m,'crew-1',{outcome:'log'}),null)});
test('Location box accepts typed coordinates without a map',()=>{const h=harness();const p=h.call('readPlace',{location:'37.28, -107.88',lat:'',lon:''});assert.deepEqual([p.lat,p.lon],[37.28,-107.88]);assert.equal(h.call('readPlace',{location:'12 Main St',lat:'',lon:''}).lat,null);assert.equal(h.call('validPointInput',h.call('readPlace',{location:'137, -107',lat:'',lon:''})),false)});
test('Another tab\'s saved records are picked up; damaged ones block saving',()=>{const h=harness({[KEY]:JSON.stringify(empty())});const newer={...empty(),features:[issue()]};h.storage.set(KEY,JSON.stringify(newer));h.run('refresh=()=>{}');h.call('syncTabs');assert.equal(h.run('db.features.length'),1);assert.equal(h.call('save',h.call('makeActivity',newer,{description:'After sync'})),true);h.storage.set(KEY,'{broken');h.call('syncTabs');assert.equal(h.run('storageBlocked'),true);assert.equal(h.storage.get(KEY),'{broken')});

// ---------- Directed actions, request steps, and location lookup ----------
const geo=(h,handler)=>{h.assign('AbortSignal',AbortSignal);h.assign('fetch',async url=>({json:async()=>handler(String(url))}))};
test('Every desk action is valid, routed, and short',()=>{const h=harness();for(const role of h.run('operatorRoles')){as(h,role);const list=h.run('desks[role]');assert.ok(list.length>=2&&list.length<=6,role);assert.ok([...list].every(x=>h.run('GLYPHS')[x.icon]&&!x.more),role+' icons');assert.equal(list[0].key,'log',role);assert.ok(list[0].log,role);assert.equal(list[1].key,'update',role);assert.equal(new Set([...list].map(x=>x.key)).size,list.length);for(const x of list){assert.ok((x.attrs||[]).length<=3,x.label);for(const k of [...(x.lead||[]),...(x.attrs||[]),...(x.more||[])])assert.ok(h.run(`!!(ATTRS['${k}']||topLevel['${k}'])`),k);if(x.to)assert.ok(h.run('recipients').includes(x.to),x.label);assert.notEqual(x.to,h.run('deptForRole[role]'),x.label);
 const kind=x.kind||x.kindChips?.[0],m=h.call('makeActivity',empty(),{description:'Test',type:x.type,to:x.to||'',...(kind?{kind,owner:h.call('issueOwner',kind),location:'Here',status:x.statuses?.[0].value||x.statuses?.[0]}:{})});assert.ok(m,role+' '+x.label);assert.equal(m.features.length,kind?1:0)}}assert.equal(h.run('desks.viewer.length'),0)});
test('Details are kept on the report and issue; unknown keys and values are dropped',()=>{const h=harness();as(h,'admin');const m=h.call('makeActivity',empty(),{description:'Slide',kind:'Road closure',location:'Pass',attributes:{cause:'Slide / debris',access:'Maybe',detour:' CR 1 ',bad:'x'}});assert.equal(JSON.stringify(m.features[0].attributes),'{"cause":"Slide / debris","detour":"CR 1"}');assert.equal(JSON.stringify(m.activities[0].attributes),JSON.stringify(m.features[0].attributes));assert.match(h.call('attrText',m.features[0]),/Cause: Slide/);assert.equal(h.call('makeActivity',empty(),{description:'x'}).activities[0].attributes,undefined)});
test('Issue detail edits merge, clear, and leave history',()=>{const h=harness();as(h,'admin');let m={...empty(),features:[{...issue(),attributes:{lanes:'One lane',detour:'CR 1'}}]};m=h.call('updateFeature',m,'issue-1',{status:'Restricted',attributes:{lanes:'All lanes',detour:''}});assert.equal(JSON.stringify(m.features[0].attributes),'{"lanes":"All lanes"}');assert.equal(m.activities[0].recordChanges['Lanes blocked'].before,'One lane');assert.match(m.activities[0].description,/Detour: removed/);assert.equal(h.call('updateFeature',m,'issue-1',{status:'Restricted',attributes:{lanes:'All lanes'}}),null)});
test('A new zone can start at Set; a status from another type is refused',()=>{const h=harness();const m=h.call('makeActivity',empty(),{description:'x',kind:'Evacuation zone',location:'y',status:'Set'});assert.equal(m.features[0].status,'Set');assert.equal(h.call('makeActivity',empty(),{description:'x',kind:'Evacuation zone',location:'y',status:'Closed'}),null)});
test('On it: only the receiving department, once, and the sender sees it',()=>{const h=harness();as(h,'call');let m=h.call('makeActivity',empty(),{description:'Tree',to:RB});const aid=m.activities[0].id;h.assign('db',m);assert.equal(h.call('requestStatus',m.activities[0])[0],'Assigned to Road & Bridge');assert.equal(h.call('acceptRequest',m,aid),null);as(h,'command');assert.equal(h.call('acceptRequest',m,aid),null);as(h,'admin');m=h.call('acceptRequest',m,aid);assert.equal(h.call('acceptRequest',m,aid),null);as(h,'call');assert.equal(h.call('requestStatus',m.activities[0])[0],'In progress: Recy R. (Road & Bridge)')});
test('Pass on moves one request, keeps the original report, and records the note',()=>{const h=harness();as(h,'call');let m=h.call('makeActivity',empty(),{description:'Needs a ride',to:'OEM',callback:'555-0100'});const aid=m.activities[0].id,before=original(m.activities[0]);assert.equal(h.call('passRequest',m,aid,RB),null,'sender cannot reroute');as(h,'command');m=h.call('acceptRequest',m,aid);m=h.call('passRequest',m,aid,'Durango Fire','Closest unit');const a=m.activities[0];assert.equal(m.activities.length,1);assert.equal(original(a),before);assert.equal(a.to,'Durango Fire');assert.equal(a.acceptedAt,undefined);assert.equal(a.requestHistory.at(-1).action,'Passed from OEM to Fire');assert.equal(a.requestHistory.at(-1).note,'Closest unit');as(h,'fire');assert.equal(h.call('needsUs',a),true);as(h,'viewer');assert.equal(h.call('passRequest',m,aid,'OEM'),null)});
const menuText=(h,c)=>[...h.call('menuFor',c)].map(g=>g.key+': '+[...g.items].map(x=>x.label).join(', ')).join(' | ');
const nextText=(h,c)=>[...h.call('nextSteps',c)].map(x=>x[0]).join('|');
test('Card menus: grouped by action, fixed order, and only what that person can do',()=>{const h=harness();as(h,'call');const m=h.call('makeActivity',empty(),{description:'Hello there',type:'Caller need',to:RB});h.assign('db',m);const a=m.activities[0],menu=r=>{as(h,r);return menuText(h,h.call('cards')[0])},next=r=>{as(h,r);return nextText(h,h.call('cards')[0])};
 assert.equal(next('admin'),'Accept');for(const r of ['call','command','fire','sar','viewer'])assert.equal(next(r),'',r);
 assert.equal(menu('admin'),'update: Situation update | help: Accept, Mark complete, Reassign, Request assistance | track: Create issue, Link to existing issue | map: Add location | details: Summary, Activity history, ICS 213 general message, ICS 213RR resource request');
 assert.equal(menu('call'),'update: Situation update | help: Cancel request, Request assistance | map: Add location | details: Summary, Activity history, ICS 213 general message, ICS 213RR resource request');
 assert.equal(menu('command'),'update: Situation update | help: Mark complete, Reassign, Request assistance | track: Create issue, Link to existing issue | map: Add location | details: Summary, Activity history, ICS 213 general message, ICS 213RR resource request, Delete');
 assert.equal(menu('fire'),'update: Situation update | help: Request assistance | details: Summary, Activity history, ICS 213 general message, ICS 213RR resource request');assert.equal(menu('viewer'),'details: Summary, Activity history, ICS 213 general message, ICS 213RR resource request');
 a.acceptedAt='2026-12-18T09:00';assert.equal(next('admin'),'Complete');as(h,'call');assert.equal(h.call('setHandled',m,a.id,true).activities[0].requestHistory.at(-1).action,'No longer needed')});
test('Status sits with the update for people who manage the issue; validation is its own group',()=>{const h=harness();h.assign('db',{...empty(),features:[issue(),{...issue('zone-1'),type:'Evacuation zone',status:'Set',dept:'OEM'}],activities:[crew()]});const first=(r,key)=>{as(h,r);return menuText(h,h.call('cards').find(c=>c.key===key)).split(' | ')[0]};const pending=h.run('db.activities[0].id');
 for(const r of ['command','admin']){assert.equal(first(r,'issue-1'),'update: Change status or add update, Edit details, Add photos',r);assert.equal(first(r,pending),'verify: Approve, Approve with changes, Approve as an update to an open issue, Reject',r)}assert.equal(first('admin','zone-1'),'update: Situation update');for(const r of ['call','dispatch','comms','fire','sar']){assert.equal(first(r,'issue-1'),'update: Situation update',r);assert.equal(first(r,pending),'update: Situation update',r)}});
test('A status change keeps the situation note; saved request history keeps its original words',()=>{const h=harness();as(h,'admin');const m=h.call('updateFeature',{...empty(),features:[issue()]},'issue-1',{status:'Closed',note:'Water over both lanes'});assert.equal(m.features[0].status,'Closed');assert.match(m.activities[0].description,/Closed\. Water over both lanes/);assert.equal(h.call('stepText',{action:'Passed from OEM to Fire'}),'Reassigned from OEM to Fire');assert.equal(h.call('stepText',{action:'Reopened'}),'Reopened')});
test('Every form has a title, and plain old wording is gone from the page',()=>{const page=fs.readFileSync(require('node:path').join(__dirname,'../index.html'),'utf8');for(const old of ["What\\'s happening",'What should everyone know','Got it','Who can help','Nothing posted yet'])assert.equal(page.includes(old),false,old);const h=harness();for(const r of h.run('operatorRoles'))for(const x of h.run(`desks['${r}']`))assert.ok(x.about&&x.prompt,r+' '+x.label)});
test('Every menu option that opens a form belongs to its group, and each role gets a valid form',()=>{const h=harness();const groups=h.run('groupOf');h.run('boot=()=>{}');h.assign('db',{...empty(),features:[issue()],activities:[]});for(const r of [...h.run('operatorRoles'),'viewer']){as(h,r);for(const c of h.call('cards'))for(const g of h.call('menuFor',c))for(const x of g.items){assert.ok(x.run||x.panel);if(x.panel){assert.equal(groups[x.panel],g.key);assert.equal(h.call('panelAllowed',c,{name:x.panel,aid:x.aid}),true,r+' '+x.label)}}}});
test('Asking about a message keeps the request, its answer, and the message on one card',()=>{const h=harness();as(h,'call');let m=h.call('makeActivity',empty(),{description:'Caller reports smoke'});const rid=m.activities[0].id;m=h.call('makeActivity',m,{description:'Can you check?',type:'Question',to:'Durango Fire',relatedActivityId:rid});h.assign('db',m);let all=h.call('cards');assert.equal(all.length,1);assert.equal(all[0].key,rid);assert.equal(all[0].open.length,1);as(h,'fire');m=h.call('replyActivity',m,m.activities[0].id,'Yes',true);h.assign('db',m);all=h.call('cards');assert.equal(all.length,1);assert.equal(all[0].rows.length,3);assert.equal(all[0].open.length,0)});
test('Finished requests stay in the feed, marked Done',()=>{const h=harness();as(h,'call');let m=h.call('makeActivity',empty(),{description:'Tree',to:RB});as(h,'admin');m=h.call('setHandled',m,m.activities[0].id,true);h.assign('db',m);const [c]=h.call('cards');assert.equal(c.open.length,0);assert.equal(c.last.text,'Completed');assert.equal(c.last.dept,RB);assert.match(h.call('cardHTML',c),/Completed/)});
test('Address lookup sends the text unchanged, drops whole-county matches, and flags whole roads',async()=>{const h=harness();let asked='';geo(h,url=>{asked=new URL(url).searchParams.get('SingleLine');return {candidates:[{address:'La Plata County, Colorado',location:{x:-107.8,y:37.2},attributes:{Addr_type:'Locality'}},{address:'County Road 250, Durango, Colorado, 81301',location:{x:-107.85,y:37.3},attributes:{Addr_type:'StreetName'}},{address:'County Road 250, Durango, Colorado, 81301',location:{x:-107.8,y:37.3},attributes:{Addr_type:'StreetName'}}]}});const found=await h.call('geocode','CR 250');assert.equal(asked,'CR 250');assert.equal(found.length,1);assert.equal(found[0].address,'County Road 250, Durango');assert.equal(found[0].approx,true)});
test('Nearest address falls back quietly when the service fails',async()=>{const h=harness();geo(h,()=>({error:{message:'down'}}));assert.equal(await h.call('addressAt',37.2,-107.8),'');geo(h,()=>({address:{ShortLabel:'1 Main St',City:'Durango'}}));assert.equal(await h.call('addressAt',37.2,-107.8),'Near 1 Main St, Durango')});
test('Nearby suggestion finds only active issues within about 400 m',()=>{const h=harness();h.assign('db',{...empty(),features:[issue(),{...issue('old'),active:false,lat:37.2101}]});assert.equal(h.call('nearestIssue',37.201,-107.8)?.id,'issue-1');assert.equal(h.call('nearestIssue',37.21,-107.8),null)});
test('The big-picture strip narrows the feed and the map together',()=>{const h=harness();let m={...empty(),features:[issue(),{...issue('zone'),type:'Evacuation zone',status:'Set',title:'Zone'}],activities:[crew()]};assert.equal(h.markers(m).length,3);h.run("state.show='roads'");assert.deepEqual(h.markers(m),['issue-1']);assert.deepEqual([...h.call('filteredCards')].map(c=>c.key),['issue-1']);h.run("state.show='evac'");assert.deepEqual(h.markers(m),['zone']);h.run("state.show='crew'");assert.deepEqual(h.markers(m),['activity:crew-1']);m.features[0].status='Open';m.features[0].active=false;h.assign('db',m);h.run("state.show='roads'");assert.equal(h.call('filteredCards').length,0)});
test('One-press status buttons are all allowed for their issue type',()=>{const h=harness();for(const type of h.run('kinds')){const f={...issue(),type,status:'Reported'};for(const [,s] of h.call('quickStatuses',f))assert.ok(h.call('updateFeature',{...empty(),features:[f]},'issue-1',{status:s}),type+' '+s)}});
test('Older direct messages only need Acknowledge',()=>{const h=harness();let m=h.call('makeActivity',empty(),{description:'Shelter open',type:'Message',to:'Call Center'});h.assign('db',m);as(h,'call');assert.equal(nextText(h,h.call('cards')[0]),'Acknowledge');assert.equal(h.call('acceptRequest',m,m.activities[0].id),null);m=h.call('setHandled',m,m.activities[0].id,true);assert.equal(h.call('requestStatus',m.activities[0])[0],'Acknowledged by you')});
test('Older replies that were sent as requests no longer count as work',()=>{const h=harness();const m={...empty(),activities:[{...crew({source:'OIS'}),message:true,to:'OEM',replyTo:'gone'}]};h.assign('db',m);assert.equal(h.call('cards')[0].open.length,0);assert.equal(h.call('requestStatus',m.activities[0]),null)});
test('Road & Bridge turns a caller report sent to them into their own road record',()=>{const h=harness();as(h,'call');let m=h.call('makeActivity',empty(),{description:'Tree',to:RB,location:'CR 250',lat:37.3,lon:-107.8,attributes:{cause:'Tree'}});m=h.call('makeActivity',m,{description:'Ride',to:'OEM',location:'x'});const aid=m.activities[1].id,before=original(m.activities[1]);as(h,'admin');const n=h.call('associateActivity',m,aid,{kind:'Road hazard',location:'CR 250',lat:37.3,lon:-107.8});assert.equal(n.features[0].dept,RB);assert.equal(n.features[0].attributes.cause,'Tree');assert.equal(original(n.activities[1]),before);assert.equal(h.call('associateActivity',m,m.activities[0].id,{kind:'Road hazard',location:'x'}),null,'not sent to them')});

// ---------- Department reports, live updates, and Search and Rescue ----------
test('Search and Rescue can post, ask, and be asked, but cannot change issues or verify crews',()=>{const h=harness();as(h,'sar');assert.ok(h.run('recipients').includes('Search and Rescue'));assert.equal(h.run('slugs.sar'),'search-rescue');let m={...empty(),features:[issue()]};assert.equal(h.call('updateFeature',m,'issue-1',{status:'Closed'}),null);assert.equal(h.call('canVerify'),false);assert.equal(h.call('makeActivity',m,{description:'x',kind:'Road closure',location:'Here'}),null);
 m=h.call('makeActivity',m,{description:'Need a plow to the trailhead',type:'Mission report',to:RB,attributes:{mission:'Searching',team:'Team 1',subjects:'1'}});assert.equal(m.activities[0].dept,'Search and Rescue');assert.equal(m.activities[0].attributes.mission,'Searching');as(h,'admin');assert.equal(h.call('needsUs',m.activities[0]),true);
 m=h.call('makeActivity',m,{description:'Hiker overdue',to:'Search and Rescue'});as(h,'sar');assert.ok(h.call('acceptRequest',m,m.activities[0].id));as(h,'viewer');assert.equal(h.call('makeActivity',m,{description:'x'}),null)});
test('A logged call with no help needed is an ordinary entry; flagging it keeps the same entry',()=>{const h=harness();as(h,'call');let m=h.call('makeActivity',empty(),{description:'Asked about shelter hours',type:'Call',to:'',attributes:{callType:'Information only'}});assert.equal(m.activities[0].message,false);assert.equal(h.call('requestStatus',m.activities[0]),null);m=h.call('makeActivity',m,{description:'Needs a ride',type:'Call',to:'OEM',attributes:{callType:'Ride or evacuation'}});assert.equal(m.activities[0].type,'Call');assert.equal(h.call('requestStatus',m.activities[0])[0],'Assigned to OEM')});
test('Every road report type and condition saves, with or without asking for help',()=>{const h=harness();as(h,'admin');const d=h.run('desks.admin[0]');for(const kind of d.kindChips)for(const s of d.statuses){const status=s.value||s,m=h.call('makeActivity',empty(),{description:'Test',kind,status,location:'Here',to:'OEM'});assert.ok(m,kind+' '+status);assert.equal(m.features[0].status,status);assert.equal(m.features[0].active,true,kind+' '+status);assert.equal(h.run('taskTo')(m.activities[0]),'OEM')}});
test('Suggested helpers are real departments and real choices',()=>{const h=harness();for(const role of h.run('operatorRoles'))for(const [k,map] of Object.entries(h.run(`desks['${role}'][0].suggest||{}`)))for(const [choice,to] of Object.entries(map)){assert.ok(h.run('ATTRS')[k].options.includes(choice),choice);assert.ok(!to||h.run('recipients').includes(to),to)}});
test('The department log shows only entries that department made or handles',()=>{const h=harness();as(h,'call');let m=h.call('makeActivity',{...empty(),features:[issue()]},{description:'Our call'});const mine=m.activities[0].id;as(h,'fire');m=h.call('makeActivity',m,{description:'Fire news'});h.assign('db',m);h.run('state.ours=true');const keys=r=>{as(h,r);return [...h.call('filteredCards')].map(c=>c.key)};assert.deepEqual(keys('call'),[mine]);assert.deepEqual(keys('admin'),['issue-1']);h.run('state.ours=false');assert.equal(keys('call').length,3)});
test('New and changed cards are marked fresh; the first load and unchanged cards are not',()=>{const h=harness();as(h,'call');let m=h.call('makeActivity',empty(),{description:'One',to:RB});const one=m.activities[0].id,fresh=()=>{h.assign('db',m);h.run('noteFresh(cards())');const k=[...h.run('state.fresh.keys()')];h.run('state.fresh.clear()');return k};assert.deepEqual(fresh(),[]);m=h.call('makeActivity',m,{description:'Two'});assert.deepEqual(fresh(),[m.activities[0].id]);assert.deepEqual(fresh(),[]);as(h,'admin');m=h.call('acceptRequest',m,one);assert.deepEqual(fresh(),[one])});

// ---------- Messages to issues, and crew reports outside the main feed ----------
test('A radio message about an evacuation leads with Create evacuation zone for OEM only',()=>{const h=harness();as(h,'comms');let m=h.call('makeActivity',empty(),{description:'Fire Chief asks for an evacuation zone at Exercise Hermosa',type:'Radio message',to:'OEM',from:'Chief 1'});h.assign('db',m);const a=m.activities[0],first=r=>{as(h,r);return [...h.call('nextSteps',h.call('cards')[0])].find(x=>x[3]==='track')};assert.equal(first('command')[0],'Create evacuation zone');assert.equal(first('command')[4].hint,true);for(const r of ['comms','fire','admin','viewer','sar'])assert.equal(first(r),undefined,r);
 const before=original(a);as(h,'command');m=h.call('associateActivity',m,a.id,{kind:'Evacuation zone',status:'Set',location:'Exercise Hermosa',link:'',lat:null,lon:null});assert.ok(m);assert.equal(m.features[0].status,'Set');assert.equal(m.features[0].dept,'OEM','the department that creates it handles it');assert.equal(m.activities[0].featureId,m.features[0].id);assert.equal(original(m.activities[0]),before);m=h.call('acceptRequest',m,a.id);h.assign('db',m);assert.equal(h.call('cards').length,1);assert.equal(h.call('canTrack',m.activities[0]),false);
 assert.equal(h.call('associateActivity',{...empty(),activities:[a]},a.id,{kind:'Evacuation zone',status:'Closed',location:'X',link:'',lat:null,lon:null}),null)});
test('Issue type guesses follow the message and stay within what the person may create',()=>{const h=harness();const guess=(r,description,attributes={})=>{as(h,r);return h.call('suggestedKind',{type:'Radio message',description,attributes,dept:'Communications',to:RB})};assert.equal(guess('command','CR 250 is closed by a slide'),'Road closure');assert.equal(guess('command','Culvert washed out'),'Culvert damage');assert.equal(guess('command','Radio check complete'),'');assert.equal(guess('command','Family needs help to evacuate',{callType:'Ride or evacuation'}),'');assert.equal(guess('admin','Evacuate the canyon'),'');assert.equal(guess('admin','Ice',{callType:'Road problem'}),'Road hazard')});
test('Likely issues put nearby and same-name ones first; Road & Bridge sees only its own',()=>{const h=harness();as(h,'command');const zone={...issue('zone'),type:'Evacuation zone',dept:'OEM',title:'Exercise Hermosa — Evacuation zone',location:'Exercise Hermosa',lat:37.4,lon:-107.8,updated:'2026-12-18T09:00'};h.assign('db',{...empty(),features:[zone,issue(),{...issue('old'),active:false}],activities:[]});const ids=(a,q)=>[...h.call('likelyIssues',a,q)].map(f=>f.id);assert.deepEqual(ids({description:'Tree at Pine Spur'}),['issue-1','zone']);assert.deepEqual(ids({description:'x',lat:37.401,lon:-107.8}),['zone','issue-1']);assert.deepEqual(ids({description:'x'},'hermosa'),['zone']);assert.deepEqual(ids({description:'Caller near Exercise Pine Spur',lat:37.4,lon:-107.8}),['issue-1','zone']);as(h,'admin');assert.deepEqual(ids({description:'x'}),['issue-1'])});
test('Unverified crew reports stay out of every feed except Road & Bridge, and are one press away',()=>{const h=harness();h.assign('db',{...empty(),activities:[crew()]});const n=r=>{as(h,r);return h.call('filteredCards').length};assert.equal(n('admin'),1);for(const r of ['command','call','fire','viewer'])assert.equal(n(r),0,r);h.run("state.show='crew'");assert.equal(n('command'),1);h.run("state.show='';state.q='crew'");h.run("state.q=''");as(h,'command');const m=h.call('verifyCrew',h.run('db'),'crew-1',{outcome:'record',kind:'Road hazard',location:'Pine Spur'});h.assign('db',m);assert.equal(n('command'),1,'verified reports join the feed')});

// ---------- Triggers, one layer of actions, and symbols ----------
const read=(h,t)=>{h.assign('trigger',t);return h.run(`(()=>{const t=trigger;role=t.role;const ask=guessHelp(t.text);role='command';const s=trackStep({type:'Update',description:t.text,attributes:{},dept:deptForRole[t.role]}),f=s.link&&feature(s.link);return [ask,s.kind||'',f?f.location:'',f?(statusHint(t.text,f)||[])[1]||'':''].join(' / ')})()`)};
const triggerModel=()=>({...empty(),features:[['Exercise Road K','Road closure','Closed',RB],['Exercise Hermosa','Evacuation zone','Set','OEM'],['Exercise Pine Spur','Road hazard','Restricted',RB],['Exercise Creek','Culvert damage','Reported',RB],['Exercise School','Facility status','Reported','OEM']].map(([location,type,status,dept],i)=>({...issue('t'+i),location,type,status,dept,title:location+' — '+type}))});
for(const [file,label] of [['triggers.json','Trigger'],['wording.json','Wording']])for(const t of require('./'+file))test(`${label} ${t.id} [${t.role}]: ${t.text}`,{skip:t.knownMiss&&'known miss: the plain buttons still cover it'},()=>{const h=harness();h.run('var trigger');h.assign('db',triggerModel());assert.equal(read(h,t),[t.ask||'',t.issue||'',t.link||'',t.status||''].join(' / '))});
test('Menus open in place: no dialogs, folded sections, or dropdowns except the workspace picker',()=>{const page=fs.readFileSync(require('node:path').join(__dirname,'../index.html'),'utf8');assert.equal((page.match(/<select/g)||[]).length,1);assert.equal((page.match(/<details|<dialog|showModal/g)||[]).length,0)});
test('Every issue and message has a symbol, and no two issue types on the desk share one',()=>{const h=harness();const g=h.run('GLYPHS');const types=['Road closure','Road hazard','Culvert damage','Bridge damage','Evacuation zone','Staging area','Facility status','Other operational issue'];const names=types.map(type=>h.call('issueIcon',{type}));assert.equal(new Set(names).size,types.length);for(const n of names){assert.ok(g[n]);assert.ok(h.run('issueName')[n])}for(const r of h.run('recipients'))assert.ok(g[h.call('deptIcon',r)],r);for(const [k,v] of Object.entries(h.run('menuGroups')))assert.ok(g[v[1]],k)});
test('A department can pin its own message but cannot link it or move another department\'s',()=>{const h=harness();as(h,'call');let m=h.call('makeActivity',{...empty(),features:[issue()]},{description:'Tree',location:'Exercise Mesa'});const aid=m.activities[0].id;assert.equal(h.call('canPlace',m.activities[0]),true);const before=original(m.activities[0]),n=h.call('associateActivity',m,aid,{link:'',kind:'',location:'Exercise Mesa',lat:37.2,lon:-107.8});assert.equal(n.activities[0].lat,37.2);assert.equal(original(n.activities[0]),before);assert.equal(n.activities[0].linkHistory.length,1);assert.equal(h.call('associateActivity',m,aid,{link:'issue-1',lat:null,lon:null}),null);as(h,'fire');assert.equal(h.call('canPlace',m.activities[0]),false);assert.equal(h.call('associateActivity',m,aid,{link:'',kind:'',location:'x',lat:37.2,lon:-107.8}),null)});
test('A message that names an open issue offers it in one press; the status it reports follows',()=>{const h=harness();as(h,'comms');let m=h.call('makeActivity',triggerModel(),{description:'Exercise Road K is open again'});h.assign('db',m);as(h,'command');const step=h.call('trackStep',m.activities[0]);assert.equal(step.label,'Link to Road closure: Exercise Road K');assert.equal(h.call('statusHint',m.activities[0].description,m.features[0])[0],'Reopen road');assert.equal(h.call('namedIssue','Crash at Exercise Creek Crossing'),null);assert.equal(h.call('namedIssue','water at exercise creek').id,'t3')});

// ---------- Incidents, sender and receiver, caller fields ----------
test('Only OEM and DECC can log an incident start or end; it is marked significant and keeps the time it happened',()=>{const h=harness();for(const r of h.run('operatorRoles').filter(r=>!['command','dispatch'].includes(r))){as(h,r);assert.equal(h.call('makeActivity',empty(),{description:'Flood',attributes:{logType:'Incident start'}}),null,r)}as(h,'command');const n=h.call('makeActivity',empty(),{description:'Test Flood',type:'OEM log',occurred:'2026-10-10T06:00',attributes:{logType:'Incident start'}}),a=n.activities[0];assert.equal(a.significant,true);assert.equal(a.occurred,'2026-10-10T06:00');assert.notEqual(a.created,a.occurred);assert.match(h.call('activityTags',a),/Incident start/);assert.equal(h.call('makeActivity',empty(),{description:'x',attributes:{logType:'Decision'}}).activities[0].significant,false);assert.equal(h.call('makeActivity',n,{description:'later'}).activities[0].incident,'Routine operations')});
test('An incident start runs to the next end of the same name, or to now',()=>{const h=harness();const row=(k,description,occurred)=>({id:k+occurred,type:'OEM log',dept:'OEM',description,occurred,created:'2026-12-18T09:00',attributes:{logType:'Incident '+k}});h.assign('db',{...empty(),activities:[row('end','test flood','2026-10-14T08:00'),row('start','Test Flood','2026-10-10T06:00'),row('end','Other','2026-10-11T08:00'),row('start','Test Flood','2026-11-01T06:00'),row('end','Orphan','2026-11-03T06:00')]});assert.equal(JSON.stringify(h.call('incidentSpans').map(x=>[x.from,x.to])),'[["2026-11-01T06:00",""],["2026-10-10T06:00","2026-10-14T08:00"]]')});
test('Dates narrow the feed to records with activity in the range, ends included',()=>{const h=harness();const row=(i,occurred)=>({id:'a'+i,type:'General activity',dept:'OEM',description:'note '+i,occurred,created:occurred});h.assign('db',{...empty(),activities:[row(1,'2026-10-10T06:00'),row(2,'2026-10-12T06:00'),row(3,'2026-10-14T06:00')]});const seen=(from,to)=>{h.assign('state.from',from);h.assign('state.to',to);return h.call('filteredCards').map(c=>c.key).sort().join()};assert.equal(seen('',''),'a1,a2,a3');assert.equal(seen('2026-10-12T06:00',''),'a2,a3');assert.equal(seen('','2026-10-12T06:00'),'a1,a2');assert.equal(seen('2026-10-11T00:00','2026-10-13T00:00'),'a2');h.run("db.activities.push({...db.activities[0],id:'u1',type:'Update',replyTo:'a1',occurred:'2026-10-12T09:00',created:'2026-10-12T09:00'})");const c=h.call('cards').find(c=>c.rows.some(a=>a.id==='u1'));assert.equal(h.call('inDates',c),true)});
test('Evacuation statuses use the county words and colors, and every status has a look',()=>{const h=harness();const zone=status=>({type:'Evacuation zone',status,active:true});assert.equal(h.call('statusText',zone('Go')),'GO: Evacuate now');assert.equal(h.call('statusText',zone('Set')),'SET: Pre-evacuation');assert.equal(h.call('issueLook',zone('Go'))[0],'#41f56e');assert.equal(h.call('issueLook',zone('Set'))[0],'#fff36a');for(const s of h.run('zoneStatuses'))assert.equal(h.call('issueLook',zone(s)).length,3,s);assert.equal(JSON.stringify(['Go - Evacuate','GO','Set','Shelter-In-Place','Access Impact Area','Planning','','Good'].map(x=>h.call('zoneStatus',x))),'["Go","Go","Set","Shelter-in-place","Access","Planning","Planning","Planning"]')});
test('County layers are read only, named once, and come from the two county sources',()=>{const h=harness();const all=[...h.run('liveLayers'),...h.run('mapImages')];assert.equal(new Set(all.map(x=>x.key)).size,all.length);assert.ok(all.every(x=>x.label));assert.match(h.run('countyGIS'),/^https:\/\/gis\.lpcgov\.org\//);const page=fs.readFileSync(require('node:path').join(__dirname,'../index.html'),'utf8');assert.doesNotMatch(page,/applyEdits|addFeatures|updateFeatures|deleteFeatures/);assert.deepEqual([...h.run('state.layers')],['areas','county',...h.run('photoLayers')])});
test('The map starts on the county photo with its default layers, which leave with it',()=>{const h=harness(),on=()=>[...h.run('state.layers')].sort(),all=['areas','county',...h.run('photoLayers')].sort();
 assert.equal(h.run('state.base'),'satellite');assert.deepEqual(on(),all);h.call('pickBase','street');assert.deepEqual(on(),['areas','county']);h.call('pickBase','topo');h.call('pickBase','satellite');assert.deepEqual(on(),all);
 h.run("state.layers.delete('Parcel_Related:0')");h.call('pickBase','street');h.call('pickBase','satellite');assert.ok(!on().includes('Parcel_Related:0'),'One turned off stays off')});
test('Every county layer group can be turned on, and layers that look alike share one picture',()=>{const h=harness(),groups=h.run('countyGroups');
 assert.equal(groups.length,14);for(const g of groups){assert.ok(g.layers.some(x=>x.start),g.label);assert.ok(g.layers.every(x=>/^\d+$/.test(x.id)&&x.label&&!/[*|]/.test(x.label)&&x.opacity>0&&x.opacity<=1&&x.from<=19),g.label)}
 const soil=groups.flatMap(g=>g.layers).find(x=>x.label==='Soil type');assert.deepEqual([soil.id,soil.from,soil.opacity,soil.start],['0',13,.5,false]);
 const pics=[...h.call('countyPictures',new Set(h.run('photoLayers'))).values()];assert.equal(pics.length,3);
 const roads=pics.find(l=>l[0].path==='Transportation_and_Engineering');assert.deepEqual([...h.call('idsAt',roads,9)],['10']);assert.deepEqual([...h.call('idsAt',roads,12)],['5']);
 const has=id=>pics.find(l=>l.some(x=>x.key==='Parcel_Related:'+id)),land=has('18'),lines=has('4');assert.deepEqual([...h.call('idsAt',land,13)],[]);assert.deepEqual([...h.call('idsAt',land,14)].sort(),['18','20']);assert.deepEqual([...h.call('idsAt',lines,14)],[]);assert.deepEqual([...h.call('idsAt',lines,15)].sort(),['0','4']);
 // Dots only until zoom 17, then the numbers.
 const dots=z=>h.call('plainDots',lines,h.call('idsAt',lines,z),z).dynamicLayers,ask=JSON.parse(dots(16));assert.deepEqual(ask.map(x=>[x.id,x.drawingInfo?.showLabels]).sort(),[[0,false],[4,undefined]]);assert.ok(dots(15));assert.equal(dots(17),undefined);assert.equal(h.call('plainDots',land,['18'],15).dynamicLayers,undefined)});
test('Every card action has a picture and a plain explanation',()=>{const h=harness();const g=h.run('GLYPHS');const m={...empty(),features:[issue(),{...issue('i2'),status:'Closed'}],activities:[crew()]};let n=m;as(h,'call');n=h.call('makeActivity',n,{description:'Needs a ride',type:'Caller need',to:'OEM'});n=h.call('makeActivity',n,{description:'Where?',type:'Question',to:'Road & Bridge'});n=h.call('setHandled',h.call('makeActivity',n,{description:'done one',to:'OEM'}),n.activities[0].id,true);h.assign('db',n);for(const r of [...h.run('operatorRoles'),'viewer']){as(h,r);for(const c of h.call('cards'))for(const x of h.call('menuFor',c).flatMap(q=>[...q.items])){const [,pic,text]=h.call('explained',x.label);assert.ok(text,r+': '+x.label);assert.ok(g[pic],pic)}}});
test('Field reports waiting for validation are on every department map',()=>{const h=harness();const m=empty();h.call('seedFlood',m);const waiting=m.activities.filter(a=>a.source==='SURVEY_FIELD');assert.equal(waiting.length,4);for(const r of Object.keys(h.run('slugs'))){as(h,r);const keys=h.markers(m);for(const a of waiting)assert.ok(keys.includes('activity:'+a.id),r)}for(const r of ['viewer','admin']){as(h,r);assert.ok(h.markers({...empty(),activities:[crew()]}).includes('activity:crew-1'),r)}assert.match(h.call('activityTags',{...crew(),lat:undefined,lon:undefined}),/No map location/)});
test('Caller name and callback number are separate, and older combined entries still show',()=>{const h=harness();as(h,'call');const a=h.call('makeActivity',empty(),{description:'x',callerName:'Exercise Caller',callerPhone:'970-555-0100'}).activities[0];assert.equal(a.callerName+'|'+a.callerPhone,'Exercise Caller|970-555-0100');assert.deepEqual([...h.run("desks.call[0].lead")],['callType','callerName','callerPhone','people']);assert.match(h.call('entryHTML',a),/Caller: Exercise Caller/);assert.match(h.call('entryHTML',a),/Callback number: 970-555-0100/);assert.match(h.call('entryHTML',{...a,callerName:'',callerPhone:'',callback:'Old Caller, 555-0100'}),/Caller: Old Caller, 555-0100/)});
test('Summary and history say who asked, who it went to, and who answered',()=>{const h=harness();as(h,'call');let m=h.call('makeActivity',empty(),{description:'Needs a ride',to:'OEM'});const aid=m.activities[0].id,show=()=>{h.assign('db',m);return JSON.stringify(h.call('parties',m.activities.find(a=>a.id===aid)))};assert.match(show(),/"Requested by",".*\(Call Center\)".*"Assigned to","OEM".*"Response","Awaiting response"/);as(h,'command');m=h.call('acceptRequest',m,aid);assert.match(show(),/"Accepted by","Matthew R\. \(OEM\), /);m=h.call('replyActivity',m,aid,'Van sent',true);assert.match(show(),/"Completed by","Matthew R\. \(OEM\), /);const reply=m.activities.find(a=>a.replyTo===aid);assert.match(JSON.stringify(h.call('parties',reply)),/"Response from","Matthew R\. \(OEM\)".*"Sent to","Call Center"/);m.activities.find(a=>a.id===aid).author='<b>x</b>';assert.doesNotMatch(h.call('entryHTML',m.activities.find(a=>a.id===aid)),/<b>x/);as(h,'call');let c=h.call('makeActivity',empty(),{description:'y',to:'OEM'});c=h.call('setHandled',c,c.activities[0].id,true);assert.match(JSON.stringify(h.call('parties',c.activities[0])),/"Cancelled by","Eric B\. \(Call Center\)/)});
test('County Road and CR name the same road',()=>{const h=harness();h.assign('db',{...empty(),features:[{...issue(),location:'CR 240',title:'CR 240 — Road closure'}]});assert.equal(h.call('namedIssue','Water on County Road 240 again')?.id,'issue-1');assert.equal(h.call('namedIssue','Water on County Road 24 again'),null)});

// ---------- What changed, urgent updates, dates off, DECC ----------
test('Cards tell the initial entry from the latest change, and say exactly what changed',()=>{const h=harness();as(h,'admin');const card=()=>h.call('cards')[0],text=()=>h.call('cardHTML',card()).replace(/<svg.*?<\/svg>/g,'').replace(/<[^>]+>/g,'|');
 let m=h.call('makeActivity',empty(),{description:'Tree down',kind:'Road hazard',location:'CR 1',status:'Restricted'});h.assign('db',m);assert.equal(h.call('latest',card()),null);assert.match(text(),/Initial entry.*Road & Bridge|Initial entry.*Road &amp; Bridge/);assert.match(text(),/Tree down/);
 const fid=m.features[0].id,tick=()=>{m.activities[0].occurred=m.activities[0].created='2099-01-01T00:0'+m.activities.length;h.assign('db',m)};
 m=h.call('updateFeature',m,fid,{status:'Closed',note:'Second tree'});tick();let u=h.call('latest',card());assert.equal([u.kind,u.change,u.text].join('|'),'Status changed|Restricted → Closed|Second tree');
 m=h.call('updateFeature',m,fid,{status:'Closed',attributes:{detour:'CR 2'}});tick();u=h.call('latest',card());assert.equal([u.kind,u.change,u.text].join('|'),'Details edited||Detour: CR 2');
 m=h.call('updateFeature',m,fid,{status:'Closed',lat:'37.2',lon:'-107.8'});tick();u=h.call('latest',card());assert.equal([u.kind,u.change,u.text].join('|'),'Location changed|Map pin added|');
 m=h.call('makeActivity',m,{description:'Crew on scene',type:'Update',link:fid});tick();u=h.call('latest',card());assert.equal([u.kind,u.text].join('|'),'Situation update|Crew on scene');assert.match(text(),/4 updates/);assert.doesNotMatch(text(),/Initial entry/)});
test('Evacuation changes read in county words; request steps name the request',()=>{const h=harness();as(h,'command');const z={...issue('z'),type:'Evacuation zone',status:'Set',dept:'OEM'};let m=h.call('updateFeature',{...empty(),features:[z]},'z',{status:'Go'});assert.equal(h.call('changeText',m.activities[0],m.features[0]).change,'SET: Pre-evacuation → GO: Evacuate now');
 as(h,'call');m=h.call('makeActivity',empty(),{description:'Needs a ride',to:'OEM'});as(h,'command');m=h.call('passRequest',m,m.activities[0].id,'Durango Fire','',true);m.activities[0].requestHistory[0].at='2099-01-01T00:00';h.assign('db',m);const u=h.call('latest',h.call('cards')[0]);assert.equal([u.kind,u.change,u.flag].join('|'),'Request reassigned|OEM → Fire|Urgent');assert.equal(m.activities[0].priority,'Urgent');assert.equal(m.activities[0].description,'Needs a ride')});
test('Any update or change can be urgent, and a later routine update clears the mark',()=>{const h=harness();as(h,'admin');let m=h.call('updateFeature',{...empty(),features:[issue()]},'issue-1',{status:'Closed',significant:true});assert.equal(m.activities[0].priority,'Urgent');h.assign('db',m);assert.equal(h.call('urgentNow',h.call('cards')[0]),true);assert.match(h.call('cardHTML',h.call('cards')[0]),/class="item urgent"/);
 assert.equal(h.call('updateFeature',m,'issue-1',{status:'Closed',significant:true}),null);m=h.call('makeActivity',m,{description:'Calm now',type:'Update',link:'issue-1'});m.activities[0].occurred='2099-01-01T00:00';h.assign('db',m);assert.equal(h.call('urgentNow',h.call('cards')[0]),false);
 as(h,'call');let r=h.call('makeActivity',empty(),{description:'x',to:RB});r=h.call('replyActivity',r,r.activities[0].id,'now',false,true);assert.equal(r.activities[0].priority,'Urgent');assert.equal(r.activities[1].priority,'Routine');as(h,'command');const t=h.call('associateActivity',r,r.activities[1].id,{kind:'Road hazard',location:'CR 9',significant:true});assert.equal(t.features[0].priority,'Urgent')});
test('911 shows as DECC everywhere while stored names stay the same',()=>{const h=harness();assert.equal(h.call('deptLabel','911 / Dispatch'),'DECC');assert.equal(h.run('roles.dispatch'),'DECC');assert.equal(h.run('deptForRole.dispatch'),'911 / Dispatch');assert.equal(h.run('slugs.dispatch'),'decc');assert.equal(h.call('stepText',{action:'Passed from 911 to Fire'}),'Reassigned from DECC to Fire');as(h,'dispatch');assert.equal(h.call('makeActivity',empty(),{description:'x'}).activities[0].dept,'911 / Dispatch')});
test('Search treats road names alike and ignores word order',()=>{const h=harness();const yes=(t,q)=>assert.ok(h.call('hasWords',t,q),q),no=(t,q)=>assert.ok(!h.call('hasWords',t,q),q);for(const q of ['County Road 250','CR 250','cr250','co rd 250','250'])yes('CR 250 — Road closure Closed',q);yes('CR 250 — Road closure Closed','closed road');yes('US 550 at mile 36','Highway 550');yes('911 / Dispatch DECC','911');no('CR 250','CR 240');no('CR 250 Closed','open road');yes('anything','  ')});
test('Evacuation zones list GO first; an issue without a pin says so',()=>{const h=harness();let m=empty();for(const status of ['Planning','Go','Set'])m=h.call('makeActivity',m,{description:'x',kind:'Evacuation zone',status,location:status});h.assign('db',m);h.run("state.show='evac'");assert.deepEqual([...h.run('filteredCards().map(c=>c.f.status)')],['Go','Set','Planning']);assert.match(h.run('cardHTML(cards()[0])'),/Not on map/)});
test('An issue can start without a place and take one later',()=>{const h=harness();let m=h.call('makeActivity',empty(),{description:'x',kind:'Evacuation zone'});assert.equal(m.features.length,1);assert.equal(m.features[0].location,'');m=h.call('updateFeature',m,m.features[0].id,{status:'Planning',location:'Hermosa',lat:'37.4',lon:'-107.8'});assert.equal(m.features[0].title,'Hermosa — Evacuation zone')});
test('The printed summary shows what stands now and what mattered, without caller contacts or live markup',()=>{const h=harness();let m=h.call('makeActivity',empty(),{description:'<b>Ride</b>',to:'OEM',callerName:'EXERCISE Pat',callerPhone:'970-555-0101'});m=h.call('makeActivity',m,{description:'Slide',kind:'Road closure',location:'CR 250'});m=h.call('makeActivity',m,{description:'Old decision',significant:true,occurred:'2026-11-01T08:00'});m=h.call('makeActivity',m,{description:'New decision',significant:true,occurred:'2026-11-03T08:00'});h.assign('db',m);h.run("state.from='2026-11-02T00:00'");const t=h.run('summaryHTML()');assert.match(t,/Open requests \(1\)/);assert.match(t,/CR 250/);assert.match(t,/New decision/);assert.ok(!/Old decision|555-0101|EXERCISE Pat|<b>Ride/.test(t))});
test('A county zone over the pin replaces the example outline; records are untouched',()=>{const h=harness();const f={...issue('LPC26-EVAC-JC'),type:'Evacuation zone',status:'Go',lat:37.308,lon:-107.88743},before=JSON.stringify(f);assert.equal(h.call('areaOf',f).example,true);h.run("county.zones=[{geometry:{type:'Polygon',coordinates:[[[-107.89,37.30],[-107.88,37.30],[-107.88,37.31],[-107.89,37.31],[-107.89,37.30]]]},properties:{zonename:'JUN-1'}}]");assert.match(h.call('areaOf',f).source,/JUN-1/);assert.equal(JSON.stringify(f),before);assert.equal(h.call('areaOf',issue()),null);assert.equal(h.call('areaOf',{...f,id:'other',lat:37.5}),null)});
test('A zone with only an outline still gets a marker, and its counts show on the card',()=>{const h=harness();const {lat,lon,...f}={...issue('LPC26-EVAC-MB'),type:'Evacuation zone',status:'Go'},m={...empty(),features:[f]};assert.ok(h.markers(m).includes('LPC26-EVAC-MB'));h.run("county.counts.set(areaKey(areaOf(db.features[0])),{addresses:63,parcels:1})");const card=h.run('cardHTML(cards()[0])');assert.match(card,/At risk in this zone: 63 addresses · 1 parcel/);assert.ok(!/Not on map/.test(card))});
test('Measurements: distance, area, and radius',()=>{const h=harness();const near=(a,b)=>assert.ok(Math.abs(a-b)/b<.01,a+' vs '+b);near(h.call('metersBetween',[37,-107],[38,-107]),111195);const k=Math.cos(37.005*Math.PI/180);near(h.call('areaMeters',[[37,-107],[37.01,-107],[37.01,-107+.01/k],[37,-107+.01/k]]),1111.95**2);assert.equal(h.call('lengthText',100),'328 ft');assert.match(h.call('lengthText',1609.344),/^1\.00 mi/);assert.match(h.call('acresText',2590000),/^1\.00 sq mi/);assert.equal(h.call('measureText',{kind:'area',pts:[[37,-107],[37.01,-107]]}),'');const r=h.call('shrink',[[-107,37],[-106.99,37],[-106.99,37.01],[-107,37.01],[-107,37]]);assert.ok(r[0][0]>-107&&r[0][1]>37&&r[2][0]<-106.99)});
test('Values at risk never pass off a missing or partial building value as a total',()=>{const h=harness(),t=(addresses,parcels,value)=>h.call('countText',{addresses,parcels,value});assert.match(t(249,157,126992880),/\$127M building value$/);assert.match(t(41,1,0),/building value not on county parcel record/);assert.ok(!/\$0/.test(t(41,1,0)));assert.match(t(31,2,555320),/\$555,320 building value \(partial/);assert.equal(t(5,3,null),'5 addresses · 3 parcels')});
test('Zone totals ask the county for sums only, and keep the counts if the value fails',async()=>{const h=harness();const sent=[];h.run('AbortSignal={timeout:()=>null}');h.assign('fail',false);h.run('fail=false');const answer=async(url,o)=>({json:async()=>{const q=Object.fromEntries(o.body);sent.push([url,q]);return q.outStatistics?(h.run('fail')?{error:{}}:{features:[{attributes:{total:1000}}]}):{count:3}}});h.assign('fetch',answer);const ring=[[-107,37],[-106.99,37],[-106.99,37.01],[-107,37.01],[-107,37]];assert.deepEqual({...await h.call('countInside',[ring])},{addresses:3,parcels:3,value:1000});for(const [,q] of sent){assert.ok(!('outFields' in q));assert.ok(q.returnCountOnly||q.outStatistics)}h.run('fail=true');assert.equal((await h.call('countInside',[ring])).value,null)});
test('Address Book: every workspace can add; only the department that added it, or OEM, can change it',()=>{const h=harness();for(const r of [...h.run('operatorRoles'),'viewer']){as(h,r);let m=h.call('saveContact',empty(),{name:'  Exercise Person ',phone:'970-555-0100'});const c=m.contacts[0];assert.equal(c.name,'Exercise Person');assert.equal(h.call('saveContact',empty(),{phone:'970-555-0100'}),null);const other=r==='fire'?'sar':'fire';as(h,other);assert.equal(h.call('saveContact',m,{name:'x'},c.id),null,r);assert.equal(h.call('removeContact',m,c.id),null);as(h,'command');m=h.call('saveContact',m,{name:'Exercise Person',phone:'970-555-0199'},c.id);assert.equal(m.contacts[0].history[0].before.phone,'970-555-0100');m=h.call('removeContact',m,c.id);assert.equal(m.contacts.length,1);assert.equal(h.call('liveContacts',m).length,0);m=h.call('removeContact',m,c.id,true);assert.equal(h.call('liveContacts',m).length,1)}});
test('Address Book import: OEM only, safe to repeat, fills blanks, and never overwrites',()=>{const h=harness();as(h,'command');const file='\ufeffFirst Name,Last Name,Company,Job Title,Mobile Phone,Business Phone,E-mail Address,Birthday\r\nExercise,One,"Exercise, Inc.",Lead,970-555-0111,970-555-0112,one@example.com,\r\n,,,,,,,\r\nExercise,Two,,,,,,x\r\n';const read=h.call('readContacts',file);assert.deepEqual([...read.ignored],['Birthday']);let done=h.call('importContacts',empty(),read.rows);assert.equal(done.added,2);const c=done.model.contacts[0];assert.deepEqual([c.name,c.organization,c.position,c.phone,c.email],['Exercise One','Exercise, Inc.','Lead','970-555-0111 / 970-555-0112','one@example.com']);done=h.call('importContacts',done.model,read.rows);assert.deepEqual([done.added,done.filled,done.same],[0,0,2]);done=h.call('importContacts',done.model,[{name:'exercise one',organization:'Exercise, Inc.',phone:'changed',notes:'New note'}]);assert.equal(done.filled,1);assert.equal(done.model.contacts[0].phone,'970-555-0111 / 970-555-0112');assert.equal(done.model.contacts[0].notes,'New note');assert.equal(h.call('readContacts','a,b\n1,2'),null);for(const r of ['call','fire','viewer']){as(h,r);assert.equal(h.call('importContacts',empty(),read.rows),null)}});
test('Address Book export imports back unchanged',()=>{const h=harness();as(h,'command');let m=h.call('saveContact',empty(),{name:'Exercise "Q", Person',organization:'=Org',phone:'+1 970 555 0100',notes:'line one\nline two',group:'Own group',radio:'-x'});const text=h.call('contactsCSV',m),read=h.call('readContacts',text);assert.equal(read.ignored.length,0);const done=h.call('importContacts',m,read.rows);assert.deepEqual([done.added,done.filled,done.same],[0,0,1]);const fresh=h.call('importContacts',empty(),read.rows).model.contacts[0];for(const k of ['name','organization','phone','notes','group','radio'])assert.equal(fresh[k],m.contacts[0][k],k)});
test('CSV text cannot run as a spreadsheet formula, and numbers stay numbers',()=>{const h=harness(),c=v=>h.call('csvCell',v);assert.equal(c('=HYPERLINK("x")'),'"\'=HYPERLINK(""x"")"');for(const v of ['+cmd','@x','-a',' =1+x'])assert.ok(c(v).replace(/^"/,'').startsWith("'"),v);assert.equal(c(-107.88),'-107.88');assert.equal(c(undefined),'');assert.equal(c('970-555-0100'),'970-555-0100')});
test('Activity, issue, and request files keep to the dates and leave out caller contacts',()=>{const h=harness();as(h,'call');let m=h.call('makeActivity',empty(),{description:'Tree down',to:RB,callerName:'EXERCISE Pat',callerPhone:'970-555-0101',occurred:'2026-11-03T08:00'});m=h.call('makeActivity',m,{description:'Older call',occurred:'2026-10-01T08:00'});h.assign('db',m);h.run("state.from='2026-11-01T00:00'");const make=k=>h.run(`csvFiles['${k}'][3](period())`);const a=make('activity');assert.match(a,/Tree down/);assert.ok(!/Older call|EXERCISE Pat|555-0101/.test(a));const q=make('requests');assert.match(q,/Road & Bridge,Open/);assert.ok(!/EXERCISE Pat|555-0101/.test(q));assert.match(make('issues'),/^\ufeffType,Status/)});
test('FEMA forms use real entries, leave the unknown blank, and hold no caller contacts or live markup',()=>{const h=harness();as(h,'command');let m=h.call('makeActivity',empty(),{description:'Exercise Flood',attributes:{logType:'Incident start'},occurred:'2026-11-01T06:00'});m=h.call('makeActivity',m,{description:'Evacuate <b>now</b>',kind:'Evacuation zone',status:'Go',location:'Hermosa',occurred:'2026-11-02T06:00'});as(h,'call');m=h.call('makeActivity',m,{description:'Need cots',to:'OEM',callerName:'EXERCISE Pat',callerPhone:'970-555-0101',attributes:{resource:'Cots',quantity:'40',needBy:'6 pm'},occurred:'2026-11-02T07:00'});h.assign('db',m);as(h,'command');const rid=m.activities[0].id,form=n=>h.run(`formSheet('${n}',panelRow('${rid}'))`);
 for(const n of ['201','205A','209','213','213RR','214']){const x=form(n);assert.match(x,new RegExp('ICS '+n));assert.match(x,/Exercise Flood/);assert.ok(!/EXERCISE Pat|555-0101|undefined|null|NaN|to you|<b>now/.test(x),n)}
 const s=form('209');assert.match(s,/checked> H\. Evacuation\(s\) in Progress/);assert.equal((s.match(/checked>/g)||[]).length,1);assert.match(s,/Evacuate &lt;b&gt;now/);assert.match(s,/40 Cots \(requested by Call Center, assigned to OEM, needed by 6 pm\)/);assert.match(s,/aria-label="Weather Concerns"[^>]*><\/div>/);assert.match(form('213RR'),/>40<\/div><\/td><td>.*?>Cots</);assert.ok(!/Need cots/.test(form('214')));assert.match(form('214'),/Evacuate/)});
test('Form numbers match the official block list',()=>{const h=harness();as(h,'command');const m=h.call('makeActivity',empty(),{description:'x',to:RB});h.assign('db',m);const nums=n=>{const x=h.run(`formSheet('${n}',db.activities[0])`);return new Set([...x.matchAll(/<b>\*?(\d+)\. /g)].map(a=>+a[1]))},all=(n,k,skip=[])=>{const got=nums(n);for(let i=1;i<=k;i++)if(!skip.includes(i))assert.ok(got.has(i),n+' block '+i)};all('201',10);all('205A',4);all('209',53,[48,49,50,51,52]);all('213',10);all('213RR',19);all('214',8)});
test('Records saved before the Address Book still open, and damaged contacts are refused',()=>{const h=harness();assert.ok(h.call('validStoredModel',empty()));assert.ok(h.call('validStoredModel',{...empty(),contacts:[]}));assert.ok(!h.call('validStoredModel',{...empty(),contacts:[null]}));const m={...empty(),activities:[]};assert.equal(h.call('seedContacts',m),true);assert.equal(h.call('seedContacts',m),false);for(const c of m.contacts){assert.match(c.notes,/EXERCISE/);assert.match(c.phone,/^970-555-01\d\d$/)}});
test('Titles say what it is, its name, and where, without touching the saved title',()=>{const h=harness(),f=(type,location,more={})=>({id:'x',type,location,status:'Monitoring',title:(location||'Location not given')+' — '+type,...more}),n=x=>h.call('nameOf',x);const place='2500 Main Ave, Durango';
 assert.equal(n(f('Facility status',place)),'Facility: '+place);assert.equal(n(f('Facility status',place,{description:'Emergency shelter open'})),'Shelter: '+place);assert.equal(n(f('Facility status',place,{attributes:{name:'Fairgrounds shelter'}})),'Shelter: Fairgrounds shelter, '+place);assert.equal(n(f('Road closure','CR 240',{status:'Restricted'})),'Road restriction: CR 240');assert.equal(n(f('Road closure','CR 203',{status:'Closed'})),'Road closure: CR 203');assert.equal(n(f('Evacuation zone','')),'Evacuation zone: location not given');assert.equal(n(f('Other operational issue','US 160',{title:'Written by hand'})),'Written by hand');assert.equal(n(null),'')});
test('A named facility saves its name, and an unnamed one keeps its first report on the card',()=>{const h=harness();as(h,'command');let m=h.call('makeActivity',empty(),{description:'Sandbag pickup',kind:'Facility status',location:'Exercise Yard'});const id=m.features[0].id;m=h.call('updateFeature',m,id,{status:'Monitoring',note:'Busy'});h.assign('db',m);assert.match(h.run('cardHTML(cards()[0])'),/Sandbag pickup/);m=h.call('updateFeature',m,id,{status:'Monitoring',attributes:{name:'Sandbag site'}});assert.equal(m.features[0].title,'Exercise Yard — Facility status');h.assign('db',m);assert.match(h.run('cardHTML(cards()[0])'),/Facility: Sandbag site, Exercise Yard/)});
test('Shelters and facilities are Open, Full, Standby, or Closed; only Closed leaves the map',()=>{const h=harness();as(h,'command');const make=(description,status)=>h.call('makeActivity',empty(),{description,kind:'Facility status',location:'Exercise Yard',...(status?{status}:{})});for(const [text,want] of [['Shelter open with 40 cots','Open'],['Shelter is full','Full'],['Will open at 6 pm','Standby'],['Not yet open','Standby'],['Sandbag pickup','Standby']])assert.equal(make(text).features[0].status,want,text);assert.equal(make('Shelter open','Full').features[0].status,'Full');assert.equal(make('Shelter done','Closed').features[0].active,false);
 let m=make('Shelter open');const id=m.features[0].id;for(const [s,active] of [['Full',true],['Standby',true],['Closed',false],['Open',true]]){m=h.call('updateFeature',m,id,{status:s});assert.equal(m.features[0].active,active,s);assert.equal(h.call('statusChange',m.activities[0]).after,s)}assert.deepEqual([...h.call('quickStatuses',m.features[0])].map(x=>x[1]),['Full','Standby','Closed']);
 const road=h.call('updateFeature',{...empty(),features:[issue()]},'issue-1',{status:'Open'});assert.equal(road.features[0].active,false)});
test('Older shelter records keep their saved status, read correctly, and can be undone',()=>{const h=harness();as(h,'command');const f={...issue('old'),type:'Facility status',dept:'OEM',status:'Monitoring'},m={...empty(),features:[f]};assert.equal(h.call('statusText',f),'Monitoring');assert.equal(h.call('statusText',{...f,status:'Resolved'}),'Closed');assert.equal(h.call('statusText',{...f,id:'LPC26-SH-DGO'}),'Open');const n=h.call('updateFeature',m,'old',{status:'Open'});assert.equal(n.features[0].active,true);assert.equal(h.call('updateFeature',n,'old',{status:'Monitoring'}).features[0].status,'Monitoring')});
test('Several issues at one place: a person chooses, and each choice says what it is',()=>{const h=harness();as(h,'command');const at={location:'2500 Exercise Ave',lat:37.29,lon:-107.87,dept:'OEM'},m={...empty(),features:[{...issue('s'),...at,type:'Facility status',status:'Open',description:'Emergency shelter with cots'},{...issue('w'),...at,type:'Other operational issue',status:'Reported',description:'Water main break in the lot'},{...issue('far'),location:'Exercise Mesa',lat:37.5,lon:-107.5}],activities:[]};h.assign('db',m);
 const step=h.call('trackStep',{type:'Update',dept:'OEM',description:'Crowd at 2500 Exercise Ave',location:''});assert.equal(step.choose,true);assert.equal(step.link,undefined);assert.equal(step.label,'Choose from 2 issues at 2500 Exercise Ave');assert.ok(h.call('explained',step.label)[2]);
 assert.deepEqual([...h.call('nearIssues',37.29,-107.87)].map(f=>f.id).sort(),['s','w']);assert.deepEqual([...h.call('likelyIssues',{description:'x'},'water main')].map(f=>f.id),['w']);
 assert.equal(h.call('trackStep',{type:'Update',dept:'OEM',description:'Trees at Exercise Mesa',location:''}).link,'far')});
test('Older supplies tags are kept, and no form offers them outside a POD',()=>{const h=harness();as(h,'command');const make=supplies=>h.call('makeActivity',empty(),{description:'Delivery',attributes:{supplies}}).activities[0];assert.equal(make('Food, Water').attributes.supplies,'Water, Food');assert.equal(make('Water, Guns').attributes.supplies,'Water');assert.equal(make('Nope').attributes,undefined);for(const r of h.run('operatorRoles')){assert.ok(!h.run(`desks['${r}']`).some(x=>x.supplies),r);assert.equal(h.run(`desks['${r}']`).filter(x=>x.services==='pod').length,r==='command'?1:0,r)}
 let m=h.call('makeActivity',empty(),{description:'Sandbag pickup',kind:'Facility status',location:'Exercise Yard',attributes:{supplies:'Sandbags'}});const f=m.features[0];m=h.call('updateFeature',m,f.id,{status:f.status,attributes:{supplies:''}});assert.equal(m.features[0].attributes,undefined)});

// ---------- One card per place ----------
const fair=(h,extra={})=>{as(h,'command');const m=h.call('makeActivity',empty(),{description:'Emergency shelter open',kind:'Facility status',status:'Open',location:'La Plata County Fairgrounds shelter',lat:37.29,lon:-107.87,...extra});h.assign('db',m);return m};
test('A place lists its services; Full is about the shelter only, and Closed ends them all',()=>{const h=harness();let m=fair(h,{attributes:{services:'Water, Shelter, Nope'}});const f=()=>m.features[0];assert.equal(f().attributes.services,'Shelter, Water');assert.deepEqual([...h.call('hereText',f())],['Services','Shelter · Water']);
 m=h.call('updateFeature',m,f().id,{status:'Full'});assert.equal(f().status,'Full');assert.equal(h.call('statusText',f()),'Open, shelter full');assert.equal(h.call('hereText',f())[1],'Shelter · Water');assert.equal(h.call('issueTone',f()),'amber');
 m=h.call('updateFeature',m,f().id,{status:'Standby'});assert.equal(h.call('hereText',f())[0],'Services');m=h.call('updateFeature',m,f().id,{status:'Closed'});assert.equal(f().active,false);assert.equal(h.call('hereText',f()),null);
 const plain=harness();const p=fair(plain).features[0];assert.equal(plain.call('hereText',p),null);assert.equal(plain.call('statusText',{...p,status:'Full'}),'Full')});
test('Changing services says what started and ended, and keeps the first report and older supplies tags',()=>{const h=harness();let m=fair(h,{attributes:{supplies:'Water, Sandbags'}});const f=()=>m.features[0],first=original(m.activities[0]);assert.deepEqual([...h.call('servicesOf',f())],['Shelter','Sandbags','Water']);
 m=h.call('updateFeature',m,f().id,{status:'Open',attributes:{services:'Shelter, Check-in, Sandbags',supplies:''}});h.assign('db',m);const a=m.activities[0];assert.equal(h.call('kindOf',a,m.activities[1]),'Services changed');assert.equal(h.call('changeText',a,f()).text,'Now offered: Check-in. No longer offered: Water');assert.equal(original(m.activities[1]),first);
 as(h,'call');assert.equal(h.call('updateFeature',m,f().id,{status:'Open',attributes:{services:'Food'}}),null)});
test('Short place names find the open place instead of making a second one',()=>{const h=harness();fair(h);const step=d=>h.call('trackStep',{type:'Update',dept:'OEM',description:d,attributes:{},location:''});
 for(const t of ['Direct callers who need shelter to the Fairgrounds. Ignacio is closed.','Shelter is full at the fairgrounds','Out of sandbags at the Fairgrounds','Fairgrounds Shelter needs more cots'])assert.equal(step(t).label,'Add to La Plata County Fairgrounds shelter',t);
 for(const t of ['Crash on Fairgrounds Road','Where is the shelter?','Fairground'])assert.equal(step(t).link,undefined,t);
 const names=(location,name)=>[...h.call('shortNames',{type:'Facility status',location,attributes:{name}})];assert.deepEqual(names('2500 Main Ave, Durango','Fairgrounds shelter'),['fairgrounds']);assert.deepEqual(names('Ignacio High School shelter'),['ignacio high school']);assert.deepEqual(names('High school shelter'),[]);assert.deepEqual([...h.call('shortNames',{type:'Evacuation zone',location:'Junction Creek'})],[])});
test('Services are only guessed when the wording offers them',()=>{const h=harness();const g=t=>[...h.call('guessServices',t)].join();assert.equal(g('Sandbag pickup and bottled water at the yard'),'Sandbags,Water');assert.equal(g('Evacuee check-in open'),'Check-in');for(const t of ['Out of sandbags','Water pickup closed','No food here','Needs more cots','Water over the road'])assert.equal(g(t),'',t)});
test('A problem at a place is its own issue and shares one pin with it',()=>{const h=harness();let m=fair(h);m=h.call('makeActivity',m,{description:'Water main break in the lot',kind:'Other operational issue',location:'2500 Main Ave',lat:37.2901,lon:-107.8701});m=h.call('makeActivity',m,{description:'Zone',kind:'Evacuation zone',location:'Exercise Zone',lat:37.29,lon:-107.87});h.assign('db',m);
 const by=t=>m.features.find(f=>f.type===t),place=by('Facility status'),leak=by('Other operational issue'),zone=by('Evacuation zone');
 const groups=[...h.call('pinGroups',m.features,[])].map(g=>[...g].map(f=>f.id));assert.equal(groups.length,2);assert.ok(groups.some(g=>g.join()===[place.id,leak.id].join()));assert.ok(groups.some(g=>g.join()===zone.id));
 const crew={id:'c',source:'SURVEY_FIELD',type:'Hazard',lat:37.29,lon:-107.87};assert.deepEqual([...h.call('pinGroups',[place],[crew])[0]].map(x=>x.id),[place.id,'c'])});
test('A weak guess is not shown as a likely match',()=>{const h=harness();fair(h);const a=(description,x={})=>({id:'x',description,location:'',...x});const f=h.run('db.features[0]');assert.equal(h.call('likely',a('Bridge out on CR 203'),f),false);assert.equal(h.call('likely',a('Generator down at the Fairgrounds'),f),true);assert.equal(h.call('likely',a('x',{lat:37.291,lon:-107.871}),f),true)});

test('Test incidents stay separate from each other, current records and legacy migration',()=>{
 const original=JSON.stringify({...empty(),features:[issue()]});
 const stored={[KEY]:original,'lpc-ois-demo-v1':'[{"id":"old","history":[]}]'};
 for(const key of ['wildfire','flood','mci']){
  const h=harness(stored,{search:'?test='+key});
  assert.equal(h.run('db.features.length'),0);
  const model=h.call('testIncident',key);
  assert.equal(model.activities.length,key==='flood'?223:224);
  assert(model.activities.every(a=>a.id.startsWith(key+'-')));
  assert(h.call('save',model));
  Object.assign(stored,Object.fromEntries(h.storage));
  assert.equal(stored[KEY],original);
 }
 for(const key of ['wildfire','flood','mci']){
  const h=harness(stored,{search:'?test='+key});
  assert(h.run('db.activities[0].id').startsWith(key+'-'));
 }
 for(const search of ['','?test=unknown'])assert.equal(harness(stored,{search}).run('db.features[0].id'),'issue-1');
});

test('Watertower Fire exercise covers three days with traceable calls, zones and road confirmations',()=>{
 const h=harness({[KEY]:JSON.stringify(empty())},{search:'?test=watertower'});
 assert.equal(h.run('KEY'),KEY+'-test-watertower');
 const m=h.call('testIncident','watertower'),rows=m.activities;
 h.assign('db',m);
 assert(h.call('validStoredModel',m));
 assert.equal(JSON.stringify(h.run('incidentSpans().map(({name,from,to})=>({name,from,to}))')),'[{"name":"Watertower Fire","from":"2026-05-06T08:00","to":"2026-05-08T18:00"}]');
 assert(rows.length>=300);
 assert.equal(new Set(rows.map(a=>a.id)).size,rows.length);
 for(const day of ['06','07','08'])for(const dept of h.run('recipients'))
  assert(rows.some(a=>a.dept===dept&&a.created.startsWith('2026-05-'+day)),day+' '+dept);
 for(const a of rows){
  assert(a.description.startsWith('EXERCISE')&&a.informationSource);
  assert(a.created>='2026-05-06T08:00'&&a.created<='2026-05-08T18:00'&&Number.isFinite(Date.parse(a.created)));
  if(a.featureId)assert(m.features.some(f=>f.id===a.featureId));
  if(a.message){
   assert(a.to&&a.to!==a.dept);
   if(a.handledAt)assert(a.created<=a.acceptedAt&&a.acceptedAt<=a.handledAt&&rows.some(b=>b.replyTo===a.id&&b.dept===a.to));
  }
  if(a.callerPhone)assert(/^970-555-01\d\d$/.test(a.callerPhone));
  if(a.verifiedAt)assert(a.verifiedAt>=a.created&&a.verifiedOutcome==='link'&&a.featureId);
 }
 assert.equal(rows.filter(a=>a.callerPhone==='970-555-0109').length,2);
 assert.equal(rows.filter(a=>a.verifiedAt).length,16);
 assert.equal(h.run('db.activities.filter(crewPending).length'),2);
 assert.equal(h.run('db.activities.filter(isOpenTask).length'),2);
 assert.equal(h.run("db.features.filter(f=>f.type==='Evacuation zone'&&areaOf(f)?.example&&inRing(f.lat,f.lon,areaOf(f).rings[0])).length"),3);
 assert(h.call('save',m));assert.equal(h.storage.get(KEY),JSON.stringify(empty()));
});

test('Selecting a count clears a prior caller search and department filter, preserving Dates',()=>{
 const h=harness();h.assign('db',h.call('watertowerFire'));h.actor('Call Center');
 h.run("refresh=()=>{};state.from='2026-05-06T08:00';state.q=$('#q').value='return notice';state.ours=true");
 assert.ok(h.call('filteredCards').length);
 h.call('showOnly','evac');
 assert.equal(h.run("state.q+$('#q').value"),'');
 assert.equal(h.run('state.ours'),false);
 assert.equal(h.run('state.from'),'2026-05-06T08:00');
 assert.equal(h.call('filteredCards').length,2);
 h.run("state.q='Simpatico'");
 assert.equal(h.call('filteredCards').length,1);
 h.call('showOnly','');assert.equal(h.run('state.q'),'Simpatico');
});
test('Phone search accepts punctuation and hay and feed expand only in activity search',()=>{
 const h=harness();
 for(const q of ['9705550109','(970) 555-0109','+1 970.555.0109','5550109'])assert.ok(h.call('hasWords','Caller 970-555-0109',q),q);
 assert.ok(h.call('hasWords','(970) 555-0109','9705550109'));
 assert.ok(!h.call('hasWords','970-555-0109','9705550108'));
 for(const [description,q] of [['Durango hay donation','feed durango'],['Feed delivery','hay']]){
  h.run('state.q='+JSON.stringify(q));
  assert.ok(h.call('cardMatches',{rows:[{description}]}));
  assert.ok(!h.call('hasWords',description,q));
 }
 h.run("state.q='hay'");assert.ok(!h.call('cardMatches',{rows:[{description:'Feedback'}]}));
});

test('Request history order breaks same-minute ties, including completion and reopening',()=>{
 const h=harness();h.actor('Communications');
 const a={id:'r',type:'Resource request',description:'Overnight feed',message:true,dept:'OEM',to:'Communications',created:'2026-05-06T08:00'};
 let m=h.call('acceptRequest',{...empty(),activities:[a]},a.id);
 m=h.call('setHandled',m,a.id,true);
 const check=kind=>{
  for(const step of m.activities[0].requestHistory)step.at='2026-05-08T17:44';
  h.assign('db',m);assert.equal(h.run('latest(cards()[0]).kind'),kind);
 };
 check('Request completed');
 assert.match(h.run('latest(cards()[0]).text'),/No result included/);
 m=h.call('setHandled',m,a.id,false);check('Request reopened');
 m=h.call('passRequest',m,a.id,'Search and Rescue');check('Request reassigned');
});

test('Resource progress remains open and a final reply is distinguished from partial delivery',()=>{
 const h=harness();h.actor('Communications');
 const a={id:'r',type:'Resource request',description:'Overnight feed',message:true,dept:'OEM',to:'Communications',created:'2026-05-06T08:00'};
 let m=h.call('acceptRequest',{...empty(),activities:[a]},a.id);h.assign('db',m);
 assert.deepEqual(Array.from(h.run('nextSteps(cards()[0]).map(s=>s[0])')),['Complete','Report progress or result']);
 m=h.call('replyActivity',m,a.id,'Half received');h.assign('db',m);
 assert.equal(h.run('cards()[0].open.length'),1);
 assert.equal(h.run('latest(cards()[0]).text'),'Half received');
 m=h.call('replyActivity',m,a.id,'Remaining feed received',true);h.assign('db',m);
 assert.equal(h.run('cards()[0].open.length'),0);
 assert.equal(h.run('latest(cards()[0]).text'),'Remaining feed received');
 assert.equal(h.run('kindOf(db.activities[1],db.activities[2])'),'Reply');
 assert.equal(h.run('kindOf(db.activities[0],db.activities[2])'),'Request completed');
});

test('Zoom groups neighboring places without splitting shared pins or grouping evacuation zones',()=>{
 const h=harness(),place={...issue('place'),type:'Facility status'},road={...issue('road'),lat:37.203},zone={...issue('zone'),type:'Evacuation zone'}
 const report={id:'c',source:'SURVEY_FIELD',lat:37.203,lon:-107.8,type:'Hazard'}
 h.run("state.map={scale:10000,project:([lat,lon])=>({x:lon*state.map.scale,y:lat*state.map.scale})}")
 const groups=()=>Array.from(h.call('pinGroups',[place,road,zone],[report]),g=>Array.from(g,x=>x.id))
 assert.deepEqual(groups(),[['zone'],['road','place','c']])
 h.run('state.map.scale=100000')
 assert.deepEqual(groups(),[['zone'],['road','c'],['place']])
})
test('Evacuation pins sit on their zone and move only enough to clear another pin',()=>{
 const place=pins=>{const h=harness();h.assign('pins',pins);h.run(`state.map={project:p=>p};for(const [id,x,y] of pins){const m={getLatLng:()=>({x,y})};if(id!=='road')m.moveLabel=(dx,up)=>{m.label=[dx,up]};state.markers.set(id,m)}spreadPins()`);return id=>[...h.run("state.markers.get('"+id+"').label")]}
 assert.deepEqual(place([['a',30,100]])('a'),[0,0]);assert.deepEqual(place([['a',30,100],['road',80,100]])('a'),[0,0]);
 const at=place([['road',30,100],['a',30,100],['b',30,100]]),a=at('a'),b=at('b');for(const [dx,up] of [a,b])assert.ok(Math.abs(dx)>=43||Math.abs(up)>=28);assert.ok(Math.abs(a[0]-b[0])>=58||Math.abs(a[1]-b[1])>=28);
 for(const [dx,up] of [a,b])assert.ok(Math.hypot(dx,up)<=30);
})
test('The most serious record leads a pin and routine log entries come last',()=>{
 const h=harness(),f=(id,type,status,x={})=>({...issue(id),type,status,...x}),report=(id,x={})=>({id,lat:37.2,lon:-107.8,type:'Call',dept:'Call Center',...x});
 const other=f('other','Other operational issue','In progress',{description:'Parking lot full'}),fire=f('fire','Other operational issue','In progress',{attributes:{name:'Watertower Fire'}}),shut=f('shut','Road closure','Closed'),slow=f('slow','Road hazard','Restricted'),house=f('house','Facility status','Open');
 const list=h.call('pinGroups',[other,house,slow,shut,fire],[report('log'),report('crew',{source:'SURVEY_FIELD'}),report('ask',{message:true,to:'OEM'})]);assert.equal(list.length,1);assert.deepEqual([...list[0]].map(x=>x.id),['fire','shut','slow','house','other','crew','ask','log']);
});
test('Fire, crash, and utility pictures come from the issue name and never from look-alike words',()=>{
 const h=harness(),pic=(name,type='Other operational issue')=>h.call('issueIcon',{type,attributes:{name}});
 for(const n of ['Watertower Fire','Hermosa brush fire','Wildfire','Structure fire on CR 501'])assert.equal(pic(n),'fire',n);
 for(const n of ['Commuter plane crash','Multi-vehicle collision'])assert.equal(pic(n),'crash',n);assert.equal(pic('Power outage, Ignacio'),'power');
 for(const n of ['Fire station generator','Fire hydrant damaged','Parking lot full','Crowd control'])assert.equal(pic(n),'other',n);assert.equal(pic('Watertower Fire','Road closure'),'closure');
});
test('Replies share the pin of the request they answer and leave the map with it',()=>{
 const h=harness(),ask={id:'q',type:'Question',message:true,to:'OEM',dept:'Call Center',lat:37.2,lon:-107.8},reply={id:'r',type:'Reply',replyTo:'q',dept:'OEM',lat:37.2,lon:-107.8};const own=(a,b)=>{const view={...empty(),activities:[a,b]};return [h.call('ownPin',a,view),h.call('ownPin',b,view)]};
 assert.deepEqual(own(ask,reply),[true,false]);assert.deepEqual(own({...ask,handledAt:'2026-12-18T08:00'},reply),[false,false]);
});
test('A drill saved before its fire or crash was mapped gains it once and keeps everything else',()=>{
 const h=harness(),m=h.call('testIncident','mci');m.features=m.features.filter(f=>f.id!=='mci-SCENE');m.activities=m.activities.filter(a=>a.id!=='mci-SCENE-A');const before=JSON.stringify(m);assert.equal(h.call('addScene',m,'mci'),true);assert.equal(h.call('addScene',m,'mci'),false);assert.equal(m.features.filter(f=>f.id==='mci-SCENE').length,1);
 m.features.pop();m.activities.pop();assert.equal(JSON.stringify(m),before);assert.equal(h.call('addScene',m,'flood'),false);
});

test('May 6 review shows only the Watertower statuses then known, including map, counts, ICS and CSV',()=>{
 const h=harness(),m=h.call('testIncident','watertower'),original=JSON.stringify(m);
 h.assign('db',m);h.actor('OEM');
 h.run("state.from='2026-05-06T08:00';state.to='2026-05-06T23:59';state.show='evac'");
 const zones=h.call('filteredCards');
 assert.deepEqual(Array.from(zones,c=>c.f.status),['Go','Go','Set']);
 assert(zones.every(c=>c.historical&&c.rows.every(a=>a.created<='2026-05-06T23:59')));
 for(const c of zones){
  assert(!h.call('cardHTML',c).includes('Access impact area'));
  assert(!h.call('menuFor',c).some(g=>g.key==='update'));
 }
 assert.equal(h.run("feedModel().features.find(f=>f.id==='watertower-school').status"),'Full');
 for(const no of ['201','209']){
  const html=h.call('formSheet',no);
  assert.match(html,/WT Lake/);assert.doesNotMatch(html,/Access impact area|northern survey incomplete|overnight delivery of feed/i)
 }
 assert.doesNotMatch(h.run("csvFiles.issues[3](period())"),/Lake sector only|Access impact area|19:00 inspection/);
 h.run("state.map={};addMarker=f=>state.markers.set(f.id,f.status);refreshMarkers()");
 assert.equal(h.run("state.markers.get('watertower-lake')"),'Go');
 assert.equal(h.run("state.markers.get('watertower-east')"),'Set');
 h.run("state.to='';state.markers.clear();refreshMarkers()");
 assert.equal(h.run("state.markers.get('watertower-lake')"),'Access');
 assert.equal(h.run("state.markers.has('watertower-east')"),false);
 assert.equal(JSON.stringify(m),original);
});
test('A dated request hides a later acceptance, reply, crew validation and closure',()=>{
 const h=harness(),m=h.call('testIncident','watertower');
 h.assign('db',m);h.run("state.to='2026-05-06T10:09'");
 const req=()=>h.run("feedModel().activities.find(a=>a.callerPhone==='970-555-0109')");
 assert(!req().acceptedAt&&!req().handledAt);
 h.run("state.to='2026-05-06T10:20'");
 assert(req().acceptedAt&&!req().handledAt);
 assert(!h.run("feedModel().activities.some(a=>a.description.includes('Load still pending'))"));
 h.run("state.to='2026-05-06T10:33'");assert(req().handledAt);
 const crew=m.activities.find(a=>a.verifiedAt&&a.verifiedAt>a.created);
 h.assign('state.to',crew.created);h.assign('aid',crew.id);
 assert(h.run('crewPending(feedModel().activities.find(a=>a.id===aid))'));
 assert(!h.run('feedModel().activities.find(a=>a.id===aid).featureId'));
});

test('Same-minute reopening supersedes the result and quick closure is explicit in exports',()=>{
 const h=harness();h.actor('Communications');
 const root={id:'feed',message:true,dept:'OEM',to:'Communications',type:'Resource request',description:'Feed',created:'2026-05-08T17:00'};
 let m=h.call('replyActivity',{...empty(),activities:[root]},'feed','Delivered',true);
 m=h.call('setHandled',m,'feed',false);
 const at=m.activities[0].created;
 for(const step of m.activities[1].requestHistory)step.at=at;
 h.assign('db',m);
 assert.equal(h.run('latest(cards()[0]).kind'),'Request reopened');
 m=h.call('setHandled',m,'feed',true);h.assign('db',m);
 assert.match(h.run("csvFiles.requests[3]({})"),/Completed without a result/);
 assert.match(h.run("JSON.stringify(parties(db.activities[1]))"),/No result included/);
});

test('Assigned requests stay on top of a search or count, urgent first, but not when looking back',()=>{
 const h=harness();as(h,'command');const ask=(id,x={})=>({id,type:'Question',message:true,to:'OEM',dept:'Call Center',description:id+' culvert',created:'2026-12-18T07:00',occurred:'2026-12-18T07:00',...x});
 h.assign('db',{...empty(),activities:[ask('note',{message:false,to:undefined}),ask('routine'),ask('other',{to:'Road & Bridge'}),ask('urgent',{priority:'Urgent'}),ask('unrelated',{description:'shelter cots'})]});
 const top=()=>[...h.run('onTop(filteredCards(cards()))')].map(c=>c.key);
 h.run("state.q='culvert'");assert.deepEqual(top(),['urgent','routine']);h.run("state.q='';state.show='help'");assert.deepEqual(top().sort(),['routine','unrelated','urgent']);
 h.run("state.show='';state.from='2026-12-18T00:00'");assert.equal(top().length,3);
 h.run("state.to='2099-01-01T00:00'");assert.equal(top().length,3);h.run("state.to='2020-01-01T00:00'");assert.equal(top().length,0);h.run("state.to=''");as(h,'viewer');assert.equal(top().length,0);
});

// ---------- When a link is suggested ----------
test('A link is suggested only for the same subject at the same place, named in the message',()=>{
 const h=harness();as(h,'command');const f=(id,type,location,x={})=>({...issue(id),type,location,title:location+' — '+type,status:'Closed',...x}),RB='Road & Bridge';
 h.assign('db',{...empty(),features:[f('road','Road closure','CR 501',{lat:37.3,lon:-107.6}),f('other','Road closure','CR 240',{lat:37.31,lon:-107.8}),f('fire','Other operational issue','Exercise Campground',{dept:'OEM',status:'In progress',attributes:{name:'Exercise Ridge Fire'}}),f('sh','Facility status','La Plata County Fairgrounds shelter',{dept:'OEM',status:'Open'})]});
 const link=(description,x={})=>h.call('trackStep',{type:'Update',dept:'OEM',location:'',attributes:{},description,...x}).link||'';
 assert.equal(link('CR 501 is open again'),'road');
 assert.equal(link('Caller north of the CR 501 closure is nearly out of heart medication',{location:'CR 501 north of Red Creek',attributes:{callType:'Welfare check'}}),'');
 assert.equal(link('Debris across both lanes just south of CR 240',{location:'CR 234',type:'Road closure request'}),'');
 assert.equal(link('Debris across both lanes just south of CR 240',{location:'CR 240',type:'Road closure request'}),'other');
 assert.equal(link('Closed: CR 309A, CR 501 and CR 240'),'');
 for(const logType of ['Decision','Briefing','Coordination','Incident start','Incident end'])assert.equal(link('Exercise Ridge Fire and CR 501',{type:'OEM log',attributes:{logType}}),'',logType);
 assert.equal(link('Subject located',{type:'Mission report',location:'Exercise Campground'}),'');assert.equal(link('Visitor parking is full',{location:'Exercise Campground'}),'');
 assert.equal(link('Smoke column growing',{location:'Exercise Campground'}),'fire');assert.equal(link('Exercise Ridge Fire at 40 acres'),'fire');
 assert.equal(link('Family needs a ride to the Fairgrounds',{attributes:{callType:'Ride or evacuation'}}),'sh');
});
test('New issues are not suggested for people, round-ups, or unverified reports',()=>{
 const h=harness();as(h,'command');const kind=(description,x={})=>h.call('trackStep',{type:'Update',dept:'OEM',location:'',attributes:{},description,...x}).kind||'';
 assert.equal(kind('Tree down across CR 250'),'Road hazard');assert.equal(kind('Team checked homes above the CR 204 washout, road washed out',{type:'Mission report'}),'');
 assert.equal(kind('Sheriff closed all county roads'),'');assert.equal(kind('Highway is closed. Closure unverified.'),'');assert.equal(kind('Evacuation buses fill the school lot'),'');assert.equal(kind('Visitor has a question about a route',{attributes:{callType:'Road problem'}}),'Road hazard');assert.equal(kind('Asks which route is open',{attributes:{callType:'Road problem'}}),'');
});
test('A shelter card says its status and services once',()=>{
 const h=harness();fair(h,{attributes:{services:'Shelter, Food'}});const html=h.call('cardHTML',h.call('cards')[0]);
 assert.equal((html.match(/Fairgrounds/g)||[]).length,1);assert.ok(!/Here now/.test(html));assert.match(html,/Services:<\/b> Shelter · Food/);
 const road=(cause,description)=>{h.assign('db',{...empty(),features:[{...issue('r'),status:'Closed',description,attributes:{cause}}]});return h.call('cardHTML',h.call('cards')[0])};
 assert.ok(!/Cause/.test(road('Other','Closed.')));assert.match(road('Tree','x'),/Cause: Tree/);assert.ok(!/Closed\.</.test(road('Tree','Closed.')));assert.match(road('Tree','Closed at mile 3'),/mile 3/);
});

// ---------- Choices instead of typing, crew decisions, and the test forms ----------
test('A post needs words only when the choices do not already say it',()=>{
 const h=harness(),make=(role,v)=>{as(h,role);return h.call('makeActivity',empty(),{description:' ',...v})},said=(role,v)=>make(role,v)?.activities[0].description;
 const shelter=make('command',{kind:'Facility status',status:'Open',location:'2500 Exercise Ave',attributes:{name:'Exercise Hall',services:'Shelter, Food'}});
 assert.equal(shelter.activities[0].description,'Shelter: Exercise Hall, 2500 Exercise Ave. Open. Services: Shelter, Food');assert.equal(shelter.activities[0].auto,true);assert.equal(shelter.features[0].status,'Open');
 assert.ok(make('command',{kind:'Facility status',attributes:{name:'Exercise Hall'}}));assert.equal(make('command',{kind:'Facility status'}),null);
 assert.equal(said('command',{kind:'Evacuation zone',status:'Set',location:'Exercise Mesa'}),'Evacuation zone: Exercise Mesa. SET: Pre-evacuation');
 assert.equal(said('admin',{kind:'Road closure',owner:RB,location:'CR 203'}),'Road closure: CR 203. Closed');
 assert.equal(make('command',{kind:'Other operational issue',location:'CR 203'}),null);assert.ok(make('command',{kind:'Other operational issue',attributes:{name:'Water main break'}}));
 assert.equal(said('call',{type:'Call',location:'CR 203',attributes:{callType:'Road problem'}}),'Road problem: CR 203');assert.equal(make('call',{type:'Call',attributes:{callType:'Road problem'}}),null);assert.equal(make('call',{type:'Call',location:'CR 203',attributes:{callType:'Information only'}}),null);
 assert.ok(!/Exercise Caller/.test(said('call',{type:'Call',location:'CR 203',callerName:'Exercise Caller',attributes:{callType:'Welfare check'}})));
 assert.equal(said('dispatch',{type:'911 incident',location:'CR 501',attributes:{incidentType:'Crash'}}),'Crash: CR 501');assert.equal(said('sar',{type:'Mission report',attributes:{mission:'Searching',team:'Team 1'}}),'Searching, Team 1');
 assert.equal(said('fire',{type:'Resource request',to:'OEM',attributes:{resource:'engine',quantity:'2'}}),'2 engine');assert.equal(said('fire',{type:'Question',to:RB,location:'CR 240'}),'Is this route passable? CR 240');
 for(const type of ['Update','Radio message','OEM log','Reply'])assert.equal(make('command',{type,location:'CR 203'}),null,type);
 const typed=make('call',{type:'Call',location:'CR 203',attributes:{callType:'Road problem'},description:'Deep mud'});assert.equal(typed.activities[0].description,'Deep mud');assert.equal(typed.activities[0].auto,undefined);
});
test('A card made from choices does not say them twice',()=>{
 const h=harness();as(h,'command');h.assign('db',h.call('makeActivity',empty(),{kind:'Facility status',status:'Open',location:'2500 Exercise Ave',attributes:{name:'Exercise Hall',services:'Shelter, Food'}}));
 let html=h.call('cardHTML',h.call('cards')[0]);assert.equal(html.split('Exercise Hall').length-1,1);assert.equal(html.split('Shelter · Food').length-1,1);
 as(h,'call');h.assign('db',h.call('makeActivity',empty(),{type:'Call',location:'CR 203',attributes:{callType:'Road problem',people:'2'}}));html=h.call('cardHTML',h.call('cards')[0]);assert.equal(html.split('CR 203').length-1,1);assert.ok(!/Call type/.test(html));
});
test('Approving a crew report uses its own type, place, and status',()=>{
 const h=harness();const kind=x=>h.call('crewKind',x),status=x=>h.call('crewStatus',x);
 assert.equal(kind({type:'Road closure request',description:'x'}),'Road closure');assert.equal(kind({type:'Culvert damage',description:'x'}),'Culvert damage');assert.equal(kind({type:'Field report',description:'Evacuate'}),'Road hazard');
 assert.equal(status({type:'Road closure request',description:'x'}),'Closed');assert.equal(status({type:'Hazard',description:'Shoulder out. One lane is passable.'}),'Restricted');assert.equal(status({type:'Hazard',description:'Tree'}),'Reported');
});
test('The IMT message form needs a name, shows it, and keeps phone and email out of the CSV',()=>{
 const h=harness(),v={description:'Need the 1800 briefing notes',name:'Exercise Sender',position:'Planning Section',phone:'970-555-0109',email:'sender@example.org',location:'',type:'Road closure request',attr_cause:'Tree'};
 assert.equal(h.call('submission','message',{...v,name:' '}),null);assert.equal(h.call('submission','message',{...v,description:' '}),null);
 const rec=h.call('submission','message',v),m=h.call('receive',empty(),rec),a=m.activities[0];as(h,'command');h.assign('db',m);
 assert.equal(m.features.length,0);assert.equal(a.type,'Message');assert.equal(a.to,'OEM');assert.equal(a.dept,'IMT');assert.equal(a.author,'Exercise Sender');assert.equal(a.attributes,undefined);assert.equal(h.call('needsUs',a),true);assert.equal(m.intake[0].id,rec.id);
 assert.match(h.call('cardHTML',h.call('cards')[0]),/IMT, Exercise Sender \(Planning Section\)/);
 const csv=h.run("csvFiles.activity[3]({from:'',to:''})");assert.ok(!/555-0109|example\.org/.test(csv));assert.match(csv,/Exercise Sender/);
 const again=structuredClone(m);assert.equal(h.call('logSubmissions',again),false);assert.equal(again.activities.length,1);
});
test('The crew form waits for review, carries its photos and place, and approval makes one issue',()=>{
 const h=harness();const sub=v=>h.call('submission','crew',v),media=[{id:'MEDIA-1',kind:'photo',lat:37.2,lon:-107.8}];
 assert.equal(sub({}),null);assert.equal(sub({type:'Hazard'}),null);assert.ok(sub({media}));assert.ok(sub({type:'Hazard',lat:37.2,lon:-107.8}));assert.equal(sub({description:'x',lat:99,lon:0}),null);
 const rec=sub({type:'Culvert damage',location:'Pine Spur',lat:37.2,lon:-107.8,attr_cause:'Water',attr_lanes:'One lane',name:'Crew 2',media});assert.equal(rec.description,'Culvert damage, Water, one lane blocked: Pine Spur');
 const m=h.call('receive',empty(),rec),a=m.activities[0];assert.equal(h.call('crewPending',a),true);assert.equal(a.author,'Crew 2');assert.deepEqual([...a.media].map(x=>x.id),['MEDIA-1']);assert.equal(m.features.length,0);
 as(h,'admin');const n=h.call('verifyCrew',m,a.id,{outcome:'record',kind:h.call('crewKind',a),status:h.call('crewStatus',a),location:a.location,lat:a.lat,lon:a.lon});
 assert.equal(n.features[0].type,'Culvert damage');assert.equal(n.features[0].status,'Restricted');assert.equal(n.features[0].attributes.cause,'Water');assert.equal(n.activities[0].media.length,1);assert.equal(original(n.activities[0]),original(a));
});
test('A photo location is read from the file, and a file without one gives none',()=>{
 const h=harness();const b=new ArrayBuffer(200),d=new DataView(b),T=12;d.setUint16(0,0xFFD8);d.setUint16(2,0xFFE1);d.setUint16(4,180);d.setUint32(6,0x45786966);
 const u2=(p,x)=>d.setUint16(T+p,x),u4=(p,x)=>d.setUint32(T+p,x),entry=(p,tag,type,n,x)=>{u2(p,tag);u2(p+2,type);u4(p+4,n);if(typeof x==='string')d.setUint8(T+p+8,x.charCodeAt(0));else u4(p+8,x)};
 u2(0,0x4D4D);u2(2,42);u4(4,8);u2(8,1);entry(10,0x8825,4,1,26);u2(26,4);entry(28,1,2,2,'N');entry(40,2,5,3,80);entry(52,3,2,2,'W');entry(64,4,5,3,104);
 [[37,1],[15,1],[0,1],[107,1],[45,1],[36,1]].forEach(([n,k],i)=>{u4(80+i*8,n);u4(84+i*8,k)});
 const at=h.call('photoGPS',b);assert.ok(Math.abs(at.lat-37.25)<1e-9);assert.ok(Math.abs(at.lon+107.76)<1e-9);assert.equal(h.call('photoGPS',new ArrayBuffer(10)),null);
});

// ---------- Separate road issues, geotagged media, and contacts from records ----------
test('Issues on one road stay separate, and the later ones are numbered for good',()=>{
 const h=harness(),f=(id,created,more={})=>({...issue(),id,type:'Road hazard',location:'CR 250',title:'CR 250 — Road hazard',attributes:undefined,created,...more}),fs=[f('b','2026-12-02T08:00'),f('a','2026-12-01T08:00',{active:false}),f('c','2026-12-03T08:00',{type:'Road closure',status:'Closed',location:'County Road 250',title:''}),f('d','2026-12-04T08:00',{location:'CR 251',title:''})];
 h.assign('db',{...empty(),features:fs});const n=id=>h.call('nameOf',fs.find(x=>x.id===id));
 assert.equal(n('a'),'Road hazard: CR 250');assert.equal(n('b'),'Road hazard: CR 250 #2');assert.equal(n('c'),'Road closure: County Road 250 #3');assert.equal(n('d'),'Road hazard: CR 251');
});
test('A crew report is never offered an existing road issue on its card, and approving makes its own',()=>{
 const h=harness();as(h,'admin');const road={...issue(),type:'Road hazard',location:'Pine Spur',dept:RB,owner:RB};h.assign('db',{...empty(),features:[road],activities:[crew()]});
 const c=h.call('cards').find(c=>c.root?.id==='crew-1');assert.deepEqual([...h.call('nextSteps',c)].map(x=>x[0]),['Approve','Reject']);
 const m=h.call('verifyCrew',h.run('db'),'crew-1',{outcome:'record',kind:'Road hazard',location:'Pine Spur'});assert.equal(m.features.length,2);assert.notEqual(m.activities[0].featureId,road.id);
});
test('A message pinned far along the same road is not assumed to be about that issue',()=>{
 const h=harness(),f={...issue(),type:'Road closure',location:'CR 250',lat:37.3,lon:-107.8},a={type:'Call',description:'CR 250 has water over it',location:'CR 250',attributes:{}};
 assert.equal(h.call('samePlaceAs',{...a,lat:37.301,lon:-107.8},f),true);assert.equal(h.call('samePlaceAs',{...a,lat:37.4,lon:-107.8},f),false);assert.equal(h.call('samePlaceAs',a,f),true);
});
test('A photo without a place is not sent; with a pin it takes the pin and says so',()=>{
 const h=harness(),sub=v=>h.call('submission','crew',v),bare={id:'MEDIA-1',kind:'photo'},own={id:'MEDIA-2',kind:'photo',lat:37.3,lon:-107.9,by:'device',accuracy:8};
 assert.equal(sub({media:[bare]}),null);assert.equal(sub({media:[bare,own]}),null);
 const r=sub({media:[bare,own],lat:37.2,lon:-107.8});assert.equal(r.media[0].lat,37.2);assert.equal(r.media[0].by,'pin');assert.equal(r.media[1].lat,37.3);assert.equal(r.media[1].by,'device');
});
test('The place written into a photo reads back the same',async()=>{
 const h=harness();h.run('globalThis.ArrayBuffer=globalThis.ArrayBuffer');h.assign('Blob',Blob);h.assign('TextEncoder',TextEncoder);h.assign('TextDecoder',TextDecoder);
 for(const at of [{lat:37.2753,lon:-107.8801},{lat:37.999999,lon:-107.000001},{lat:-12.5,lon:33.25}]){
  const out=await h.call('geotag',new Blob([new Uint8Array([0xFF,0xD8,0xFF,0xDB,0,4,1,2,0xFF,0xD9])],{type:'image/jpeg'}),{...at,added:'2026-12-19T08:30'}),b=await out.arrayBuffer(),got=h.call('photoGPS',b);
  assert.ok(Math.abs(got.lat-at.lat)<1e-6&&Math.abs(got.lon-at.lon)<1e-6,JSON.stringify(got));assert.match(Buffer.from(b).toString('latin1'),/2026:12:19 08:30:00/);assert.deepEqual([...new Uint8Array(b).slice(-8)],[0xFF,0xDB,0,4,1,2,0xFF,0xD9]);
 }
});
test('People named in a record can be added once, from any kind of entry',()=>{
 const h=harness(),c=(row,f=null)=>({f,rows:[{id:'x',description:'',attributes:{},...row}]}),people=x=>[...h.call('peopleIn',x)].map(p=>[p.name,p.phone||'',p.email||'']);as(h,'viewer');h.assign('db',{...empty(),contacts:[]});
 assert.deepEqual(people(c({callerName:'Exercise Caller',callerPhone:'970-555-0101'})),[['Exercise Caller','970-555-0101','']]);
 assert.deepEqual(people(c({attributes:{contact:'Pat Example, (970) 555-0102, pat@example.org'}})),[['Pat Example','(970) 555-0102','pat@example.org']]);
 assert.deepEqual(people(c({description:'EXERCISE. Call back at 970-555-0103 about CR 203.'})),[['','970-555-0103','']]);
 assert.deepEqual(people(c({description:'CR 203 closed at 1800. 12 homes.'})),[]);
 assert.deepEqual(people(c({source:'SURVEY_FIELD',author:'Crew member',dept:RB})),[]);assert.deepEqual(people(c({source:'SURVEY_FIELD',author:'Exercise Crew 2',dept:RB}))[0][0],'Exercise Crew 2');
 h.assign('db',h.call('saveContact',h.run('db'),{name:'Exercise Caller',phone:'(970) 555-0101'}));assert.deepEqual(people(c({callerName:'Someone Else',callerPhone:'970-555-0101'})),[]);
});

// ---------- Offline forms, clearer counts, and the log filter ----------
test('A report made without a signal waits on the device, then arrives once with the time it was taken',()=>{const h=harness();h.assign('db',empty());h.run("storageSnapshot=null;save(db);globalThis.navigator={onLine:false}");
 h.run("held=submission('crew',{type:'Hazard',location:'CR 240',lat:37.3,lon:-107.8});held.occurred='2026-12-01T08:00';hold(held);hold(held)");
 assert.equal(h.run('waiting().length'),1);assert.equal(h.run('sendWaiting()'),0);assert.equal(h.run('db.activities.length'),0);
 h.run('navigator.onLine=true');assert.equal(h.run('sendWaiting()'),1);assert.equal(h.run('waiting().length'),0);assert.equal(h.run('db.activities.length'),1);assert.equal(h.run('db.activities[0].occurred'),'2026-12-01T08:00');assert.match(h.run('lateText(db.activities[0])'),/^received /);
 h.run('hold(held)');h.run('sendWaiting()');assert.equal(h.run('db.activities.length'),1);assert.equal(h.run('waiting().length'),0)});
test('A report that cannot be delivered stays on the device',()=>{const h=harness();h.assign('db',empty());h.run("storageSnapshot=null;save(db);globalThis.navigator={onLine:true};hold(submission('message',{name:'Exercise Sender',description:'Notes'}));save=()=>false");assert.equal(h.run('sendWaiting()'),0);assert.equal(h.run('waiting().length'),1)});
test('Every active issue has exactly one count, and calls and incidents leave when finished',()=>{const h=harness();const keys=['roads','evac','support','incidents'],n=m=>{h.assign('db',m);return keys.map(k=>h.run(`cards().filter(groups['${k}'].test).length`)).join()};
 for(const type of h.run('kinds')){const c=n({...empty(),features:[{...issue(),type,status:'Reported',active:true}]});assert.equal(c.replace(/\D/g,'').split('').reduce((a,b)=>a+ +b,0),1,type)}
 as(h,'call');const make=(x,m=empty())=>h.call('makeActivity',m,{type:'Call',...x});
 assert.equal(n(make({description:'Caller needs a ride',attributes:{callType:'Ride or evacuation'}})),'0,0,0,1');assert.equal(n(make({description:'Office hours',attributes:{callType:'Information only'}})),'0,0,0,0');assert.equal(n(make({description:'Where are cots?',attributes:{callType:'Shelter or supplies'}})),'0,0,1,0');
 assert.equal(n(make({description:'Needs a ride',attributes:{callType:'Ride or evacuation'},occurred:'2026-01-01T08:00'})),'0,0,0,0');
 let m=make({description:'Caller is out of medication',to:'OEM',occurred:'2026-01-01T08:00'});assert.equal(n(m),'0,0,0,1');as(h,'command');assert.equal(n(h.call('setHandled',m,m.activities[0].id,true)),'0,0,0,0');
 as(h,'comms');assert.equal(n(h.call('makeActivity',empty(),{type:'Radio message',description:'Engine 4 needs 200 sandbags',to:'OEM'})),'0,0,1,0')});
test('The department log keeps what still needs that department',()=>{const h=harness();as(h,'call');const m=h.call('makeActivity',{...empty(),activities:[crew()]},{description:'Tree on road',to:RB});h.assign('db',m);as(h,'admin');h.run('state.ours=true');assert.equal(h.call('onTop',h.call('filteredCards')).length,1);assert.ok(h.call('filteredCards').some(c=>c.key==='activity:crew-1'||c.root?.id==='crew-1'));as(h,'fire');h.run('state.ours=true');assert.equal(h.call('filteredCards').length,0)});
test('The offline worker controls only the forms and finds the map library in the page',()=>{const fs=require('node:fs'),root=require('node:path').join(__dirname,'..'),sw=fs.readFileSync(root+'/sw.js','utf8'),html=fs.readFileSync(root+'/index.html','utf8');
 assert.match(html,/scope:location\.pathname\+'\?form='/);const ctx=require('node:vm').createContext({self:{registration:{scope:'http://x/?form='},addEventListener(){}},URL,caches:{},fetch(){}});require('node:vm').runInContext(sw,ctx);ctx.html=html;assert.equal(require('node:vm').runInContext('library(html).length',ctx),2);assert.equal(require('node:vm').runInContext('HOME',ctx),'http://x/')});

// ---------- Approval asks for a spot, and road stretches ----------
test('Approving a report with no map location asks for one, and can go ahead without',async()=>{const h=harness();const m={...empty(),activities:[crew({lat:undefined,lon:undefined,location:'CR 203'})]};h.assign('db',m);as(h,'admin');
 h.run("asked=0;addressAt=async()=>'';askSpot=(a,label,done)=>{asked++;go=done};commit=n=>{if(!n)return false;db=n;return true};toast=()=>{};state.map={}");
 await h.call('decideCrew','crew-1');assert.equal(h.run('asked'),1);assert.equal(h.run('db.features.length'),0);
 await h.run('go({lat:37.3,lon:-107.8})');assert.equal(h.run('db.features[0].lat'),37.3);assert.equal(h.run('db.features[0].location'),'CR 203');assert.equal(original(h.run('db.activities.find(a=>a.id==="crew-1")')),original(m.activities[0]),'the report itself is unchanged');
 h.assign('db',m);await h.run('go({})');assert.equal(h.run('db.features.length'),1);assert.equal(h.run('located(db.features[0])'),false);
 h.assign('db',{...empty(),activities:[crew()]});await h.call('decideCrew','crew-1');assert.equal(h.run('asked'),1,'a report with a place is not asked')});
test('A stretch follows one road through its pieces and stops at a real gap',()=>{const h=harness();
 // Two pieces that meet, drawn in opposite directions, with a bend; and a third far away.
 const a=[[37.30,-107.80],[37.31,-107.80]],b=[[37.31,-107.78],[37.3101,-107.80]],far=[[37.40,-107.70],[37.41,-107.70]];
 const road=h.call('roadFrom','CR 1',[a,b,far],[37.305,-107.801]);assert.deepEqual([...road.start].map(x=>+x.toFixed(4)),[37.305,-107.8]);
 const s=h.call('stretchTo',road,[37.3102,-107.79]);assert.ok(s.meters>1400&&s.meters<1500,String(s.meters));assert.ok(s.line.length>=3);assert.deepEqual([...s.line[0]],[...road.start]);
 assert.equal(h.call('stretchTo',road,[37.405,-107.70]).gap,true);assert.ok(h.call('stretchTo',road,[37.302,-107.80]).meters<340)});
test('Only OEM and Road & Bridge can draw a line on a road',()=>{const h=harness(),line=[[37.3,-107.8],[37.31,-107.8]],v={status:'Closed',road:'CR 1',line,meters:1113};
 for(const r of ['call','dispatch','comms','fire','sar','viewer']){as(h,r);assert.equal(h.call('addStretch',empty(),v),null,r)}
 for(const r of ['command','admin']){as(h,r);const n=h.call('addStretch',empty(),v);assert.equal(n.stretches.length,1);assert.equal(n.activities.length,0);assert.equal(n.features.length,0);const gone=h.call('removeStretch',n,n.stretches[0].id);assert.ok(gone.stretches[0].removedAt);assert.equal(h.call('validStoredModel',gone),true)}
 assert.equal(h.call('addStretch',empty(),{...v,status:'Open'}),null);assert.equal(h.call('addStretch',empty(),{...v,line:[[1]]}),null)});
test('A line drawn from an issue follows its status and leaves when it reopens',()=>{const h=harness();as(h,'admin');const f={...issue(),dept:RB,type:'Road closure',status:'Closed',active:true};let m=h.call('addStretch',{...empty(),features:[f]},{status:'Closed',featureId:f.id,road:'CR 1',line:[[37.3,-107.8],[37.31,-107.8]],meters:9});
 const shown=x=>{h.assign('db',x);return [...h.run('stretchesShown(db,new Set(db.features.map(f=>f.id)))')].map(s=>s.status).join()};assert.equal(shown(m),'Closed');
 m=h.call('updateFeature',m,f.id,{status:'Restricted'});assert.equal(shown(m),'Restricted');assert.equal(shown(h.call('updateFeature',m,f.id,{status:'Open'})),'');
 m=h.call('addStretch',m,{status:'Closed',featureId:f.id,road:'CR 1',line:[[37.3,-107.8],[37.32,-107.8]],meters:9});assert.equal(m.stretches.filter(s=>!s.removedAt).length,1)});

// ---------- Crisis Track export and linking a line ----------
test('The Crisis Track file uses its field names and values, road issues only, and guesses nothing',()=>{const h=harness();as(h,'admin');const road={...issue(),dept:RB,type:'Road closure',status:'Closed',active:true,title:'CR 203 — Road closure',location:'CR 203',lat:37.35,lon:-107.85,description:'Slide, both lanes',attributes:{cause:'Slide / debris',lanes:'All lanes'}};
 h.assign('db',{...empty(),features:[road,{...road,id:'h',location:'US 550',title:'US 550 — Culvert damage',type:'Culvert damage',attributes:{}},{...road,id:'s',type:'Facility status',status:'Open',title:'Shelter'}]});
 const csv=h.run("crisisCSV({from:'',to:''})"),[head,...rows]=csv.trim().split('\r\n');assert.ok(csv.startsWith('latitude,longitude,'),'no hidden mark before the first header');assert.equal(rows.length,2);
 const valid='latitude longitude addr state name ownerName cat primaryUse flooded desc primaryCause primaryLifeline impactNarrative'.split(' ');assert.deepEqual(head.split(','),valid);
 const a=rows.find(r=>r.includes('CR 203')),b=rows.find(r=>r.includes('US 550'));assert.match(a,/37\.35,-107\.85,CR 203,CO,Road closure: CR 203,La Plata County,C,Road,,"Slide, both lanes",Earth Movement,Transportation,/);assert.match(b,/US 550,CO,[^,]*US 550[^,]*,,C,Culvert,,/);assert.doesNotMatch(csv,/\$|cost/i)});
test('A line standing by itself can be linked to the road issue beside it',()=>{const h=harness();as(h,'admin');const f={...issue(),dept:RB,type:'Road closure',status:'Restricted',active:true,lat:37.305,lon:-107.8};let m=h.call('addStretch',{...empty(),features:[f,{...f,id:'far',lat:37.5}]},{status:'Closed',road:'CR 1',line:[[37.3,-107.8],[37.31,-107.8]],meters:1112});h.assign('db',m);
 assert.deepEqual([...h.run('issuesBeside(db.stretches[0])')].map(x=>x.id),[f.id]);h.assign('fid',f.id);m=h.run('addStretch(removeStretch(db,db.stretches[0].id),{...db.stretches[0],featureId:fid})');h.assign('db',m);const shown=h.run('stretchesShown(db,new Set([fid]))');assert.equal(shown.length,1);assert.equal(shown[0].status,'Restricted');assert.equal(shown[0].f.id,f.id)});

test('Dates and Export are marked and offer a close sign only while open',()=>{const h=harness();as(h,'command');h.assign('db',empty());
 const strip=()=>h.run("$('#strip').querySelectorAll=()=>[];drawStrip();$('#strip').innerHTML"),open=/aria-expanded="true"/g;assert.equal((strip().match(open)||[]).length,0);
 h.run("state.exports=true");let t=strip();assert.equal(t.match(open).length,1);assert.match(t,/title="Close Export"/);assert.doesNotMatch(t,/Close Dates/);
 h.run("state.exports=false;state.dates=true");t=strip();assert.equal(t.match(open).length,1);assert.match(t,/title="Close Dates"/)});

test('Evacuation pins carry their status word, and CLEAR stays a day after a zone is lifted',()=>{const h=harness();as(h,'command');const z=(status,x={})=>({...issue('z'),type:'Evacuation zone',active:status!=='Resolved',status,...x});
 for(const [s,w] of [['Planning','PLAN'],['Reported','PLAN'],['Set','SET'],['Go','GO'],['Shelter-in-place','SHELTER'],['Access','ACCESS'],['Resolved','CLEAR']])assert.ok(h.call('zoneSign',z(s)).includes('>'+w+'<'));
 const ago=n=>new Date(Date.now()-n*36e5).toISOString();assert.deepEqual(h.markers({...empty(),features:[z('Resolved',{updated:ago(2)})]}),['z']);assert.deepEqual(h.markers({...empty(),features:[z('Resolved',{updated:ago(30)})]}),[]);
 assert.ok(h.call('rankOf',z('Resolved'))>h.call('rankOf',z('Go')))});

test('An evacuation zone goes by the county zone name when there is one',()=>{const h=harness(),f={...issue('z'),type:'Evacuation zone',status:'Go',title:'Creek Park — Evacuation zone',location:'Creek Park',lat:37.305,lon:-107.885},name=n=>{h.assign('zn',n);h.run("county.zones=[{geometry:{type:'Polygon',coordinates:[[[-107.89,37.30],[-107.88,37.30],[-107.88,37.31],[-107.89,37.31],[-107.89,37.30]]]},properties:{zonename:zn}}]");return [h.call('zoneId',f),h.call('nameOf',f)]};
 assert.deepEqual(name('JUN-1 '),['JUN-1','Evacuation zone: JUN-1, Creek Park']);assert.deepEqual(name(null),['','Evacuation zone: Creek Park']);assert.deepEqual(name(' '),['','Evacuation zone: Creek Park']);
 name('JUN-1');assert.equal(h.call('zoneId',{...f,lat:37.5}),'');assert.equal(h.call('zoneId',issue()),'');assert.equal(h.call('nameOf',{...f,location:'JUN-1',title:'JUN-1 — Evacuation zone'}),'Evacuation zone: JUN-1')});

// ---------- Tutorial ----------
const tourOn=(h,r='command')=>{as(h,r);h.run("tour={keep:{role,db},i:0,from:{},done:new Set(),looked:new Set()};db=practiceRecords()")};
test('tutorial: practice records never reach storage, and real records are never saved during it',()=>{
 const h=harness();h.assign('db',{...empty(),features:[issue()]});assert.ok(h.run('save(db)'));const saved=h.storage.get(KEY);tourOn(h);
 const n=h.call('makeActivity',h.run('db'),{description:'EXERCISE. Practice post'});assert.ok(h.call('save',n));
 assert.equal(h.storage.get(KEY),saved);assert.equal(h.run('db.activities[0].description'),'EXERCISE. Practice post');
 assert.equal(h.call('save',JSON.parse(saved)),false,'a real copy is refused while practicing');
 h.run('db=tour.keep.db;tour=null');assert.equal(h.call('save',n),false,'a late practice change is refused afterwards');assert.equal(h.storage.get(KEY),saved);
});
test('tutorial: the permissions list matches the rules and leaves the workspace alone',()=>{
 const h=harness();as(h,'fire');const yes=r=>h.call('abilities',r).filter(x=>x[1]).map(x=>x[0]);
 assert.equal(yes('command').length,14);assert.equal(h.run('role'),'fire');
 for(const r of ['call','dispatch','comms','fire','sar'])assert.deepEqual([...yes(r)],['See every record, and export','Add to the Address Book','Post reports and updates','Request help, and finish requests','Start an issue'],r);
 assert.deepEqual([...yes('viewer')],['See every record, and export','Add to the Address Book']);
 const no=h.call('abilities','admin').filter(x=>!x[1]).map(x=>x[0]);assert.deepEqual([...no],['Draw evacuation zones, and open shelters','Manage zones and write public alerts','Delete and restore records','Import contacts']);
});
test('tutorial: practice records support every lesson and are marked as made up',()=>{
 const h=harness();tourOn(h);const m=h.run('db'),ids=h.run('practiceIds');
 assert.ok(m.activities.every(a=>a.description.startsWith('EXERCISE')));assert.ok(m.features.every(f=>f.active&&f.lat&&f.lon));
 assert.ok(h.call('acceptRequest',m,ids.ask),'OEM can accept the request');
 as(h,'admin');assert.ok(h.call('crewPending',m.activities.find(a=>a.id===ids.crew)));
 assert.equal(h.run('incidentSpans().length'),1);
});
test('tutorial: every step is complete, names a real workspace, and can always be passed',()=>{
 const h=harness();tourOn(h);
 for(const s of h.run('tourSteps')){assert.ok(s.title&&s.text,s.title);assert.equal(!!s.ask,!!s.ok,s.title);assert.equal(!!s.ask,!!s.done,s.title);if(s.ask)assert.ok(s.at||s.table,s.title);const r=typeof s.role==='function'?s.role():s.role;if(r)assert.ok(h.run('roles')[r],s.title)}
 assert.match(source,/last\?'Finish':s\.ask&&!tour\.ok\?'Skip':'Next'/);
 tourOn(h,'viewer');assert.equal(h.run('tourHome()'),'command','a Viewer practices posting in another workspace');
});
test('tutorial: buttons named in the steps exist in the app',()=>{
 const h=harness(),page=fs.readFileSync(require('node:path').join(__dirname,'../index.html'),'utf8'),tour=page.slice(page.indexOf('const tourSteps=['),page.indexOf('let tourAt=')),rest=page.replace(tour,'');
 for(const name of ['Issue','Activity','Add photos','Request assistance','Road closures and hazards','Search activity','Change status or add update','Shelter full','Submit update','Submit request','Create issue','Edit details','View record','Activity history','Create ','Accept','Complete','Back to list','Aerial','Legend','Layers','Radar','Measure','Mark road','Stretch','Point','Group with another road issue','Crisis Track (road issues)','Public: off','Public view','Approve','Review report','Dates','Export','Address Book','Add contact']){assert.ok(tour.includes(name),'lesson names '+name);assert.ok(rest.includes(name),'app has '+name)}
});

// ---------- Marked roads are activities, and road issues can be grouped ----------
const roadLine={status:'Closed',road:'CR 1',line:[[37.3,-107.8],[37.31,-107.8],[37.32,-107.8]],meters:2224};
test('Marking a road posts a road issue with its name, status, and place, and asks nobody to act',()=>{const h=harness();
 for(const r of ['call','dispatch','comms','fire','sar','viewer']){as(h,r);assert.equal(h.call('markRoad',empty(),roadLine),null,r)}
 for(const r of ['command','admin'])for(const status of ['Closed','Restricted']){as(h,r);const n=h.call('markRoad',empty(),{...roadLine,status}),f=n.features[0],a=n.activities[0];assert.equal(n.features.length,1);assert.equal(n.activities.length,1);
  assert.deepEqual([f.type,f.status,f.location,f.dept,f.active],['Road closure',status,'CR 1',RB,true]);assert.deepEqual([f.lat,f.lon],[37.31,-107.8],'the pin is halfway along');assert.ok(!a.message&&!a.to,'no request is made');assert.equal(a.auto,true);assert.equal(n.stretches[0].featureId,f.id);assert.equal(h.call('validStoredModel',n),true)}
 assert.equal(h.call('markRoad',empty(),{...roadLine,road:''}).features[0].location,'Unnamed road')});
test('Grouping road issues keeps every entry as written, moves the lines, and leaves one card',()=>{const h=harness();as(h,'admin');
 let m=h.call('markRoad',empty(),roadLine);h.assign('db',m);m=h.call('markRoad',m,{...roadLine,status:'Restricted'});h.assign('db',m);const [b,a]=m.features.map(f=>f.id),was=m.activities.map(original),n=h.call('groupIssue',m,b,a);h.assign('db',n);
 assert.deepEqual(n.activities.slice(1).map(original),was);assert.equal(n.activities[0].type,'Issues grouped');assert.match(n.activities[0].description,/CR 1 #2 is now on this card\. Its status was Restricted/);
 assert.ok(n.activities.every(x=>x.featureId===a));assert.equal(n.activities.find(x=>x.linkHistory?.length).linkHistory[0].featureId,b);assert.equal(n.stretches.filter(s=>s.featureId===a&&!s.removedAt).length,2);
 const all=h.run('cards()');assert.equal(all.length,1);assert.equal(all[0].f.status,'Closed');assert.equal(n.features.length,2,'the first record is kept');
 assert.equal(h.run("issuesIn({from:'',to:''}).length"),1,'exports list it once')});
test('Looking back before two issues were grouped shows both, each with its own status and line',()=>{const h=harness();as(h,'admin');const old=x=>({...x,created:'2026-12-01T08:00',occurred:'2026-12-01T08:00'});
 let m=h.call('markRoad',empty(),roadLine);m=h.call('markRoad',m,{...roadLine,status:'Restricted'});m={...m,features:m.features.map(old),activities:m.activities.map(old),stretches:m.stretches.map(s=>({...s,created:'2026-12-01T08:00'}))};const [b,a]=m.features.map(f=>f.id);
 m=h.call('updateFeature',m,b,{status:'Closed'});m=h.call('groupIssue',m,b,a);h.assign('db',m);h.run("state.to='2026-12-01T09:00'");const f=h.run('feedModel().features');
 assert.deepEqual(Object.fromEntries(f.map(x=>[x.id,x.status])),{[a]:'Closed',[b]:'Restricted'});assert.ok(f.every(x=>x.active));assert.equal(h.run('cards().length'),2);assert.deepEqual([...h.run('stretchesShown(feedModel(),new Set(feedModel().features.map(f=>f.id)))')].map(s=>s.featureId).sort(),[a,b].sort())});
test('Only open road issues a person manages can be grouped',()=>{const h=harness(),f=x=>({...issue(x),dept:RB}),m={...empty(),features:[f('a'),f('b'),{...f('done'),active:false},{...f('s'),type:'Facility status',status:'Open'}]};
 as(h,'admin');assert.ok(h.call('groupIssue',m,'a','b'));for(const [x,y] of [['a','a'],['a','done'],['a','s'],['s','a'],['a','none']])assert.equal(h.call('groupIssue',m,x,y),null,x+y);
 for(const r of ['call','fire','viewer']){as(h,r);assert.equal(h.call('groupIssue',m,'a','b'),null,r)}});
test('Two stretches marked on one road in the same minute are numbered in the order marked',()=>{for(let k=0;k<12;k++){const h=harness();as(h,'admin');let m=h.call('markRoad',empty(),roadLine);const first=m.features[0].id;m=h.call('markRoad',m,roadLine);m={...m,features:m.features.map(f=>({...f,created:'2026-12-01T08:00'}))};h.assign('db',m);
 assert.equal(h.call('nameOf',h.call('feature',first)),'Road closure: CR 1');assert.equal(h.call('nameOf',m.features.find(f=>f.id!==first)),'Road closure: CR 1 #2')}});

// ---------- Delete and restore (OEM) ----------
const bare=({deleteHistory,...x})=>JSON.parse(JSON.stringify(x));
test('Only OEM can delete or restore, and a deleted issue leaves the map, list, counts, requests, and exports but not the records',()=>{const h=harness();as(h,'command');
 let m=h.call('makeActivity',empty(),{kind:'Road closure',owner:RB,location:'CR 1',description:'Slide on CR 1',status:'Closed',lat:37.3,lon:-107.8});const f=m.features[0].id;assert.ok(m.activities[0].message,'it carries a request to Road & Bridge');
 for(const r of ['admin','call','dispatch','comms','fire','sar','viewer']){as(h,r);h.assign('db',m);assert.equal(h.call('deleteRecord',m,f),null,r)}
 as(h,'command');const n=h.call('deleteRecord',m,f,'','Duplicate');h.assign('db',n);assert.equal(h.call('validStoredModel',n),true);
 assert.deepEqual(n.activities.map(bare),m.activities.map(bare));assert.deepEqual({...bare(n.features[0]),active:true},bare(m.features[0]));
 const c=h.run('cards()')[0];assert.equal(c.deleted.note,'Duplicate');assert.ok(c.deleted.at&&c.deleted.by);assert.equal(h.run('filteredCards().length'),0);assert.equal(c.open.length,0);
 for(const k of ['roads','help','incidents','support','evac','crew'])assert.equal(h.run(`groups.${k}.test(cards()[0])`),false,k);assert.equal(h.run('groups.deleted.test(cards()[0])'),true);
 assert.equal(h.run("issuesIn({from:'',to:''}).length+logged({from:'',to:''}).length"),0);assert.match(h.run("csvFiles.activity[3]({from:'',to:''})"),/Slide on CR 1[\s\S]*Duplicate/);assert.doesNotMatch(h.run("csvFiles.requests[3]({from:'',to:''})"),/Slide/);
 for(const v of [{status:'Open'}])assert.equal(h.call('updateFeature',n,f,v),null);assert.equal(h.call('makeActivity',n,{description:'x',link:f}),null);
 as(h,'admin');assert.equal(h.call('deleteRecord',n,f,'','',true),null);assert.equal(h.run('groups.deleted.test(cards()[0])'),false);h.run("state.q='slide'");assert.equal(h.run('filteredCards().length'),1,'search still finds it');h.run("state.q=''");
 as(h,'command');const back=h.call('deleteRecord',n,f,'','',true);h.assign('db',back);assert.equal(back.features[0].active,true);assert.equal(h.run('filteredCards().length'),1);assert.equal(h.run('cards()[0].open.length'),1);assert.deepEqual([...back.features[0].deleteHistory.map(x=>x.action)],['Deleted','Restored'])});
test('A report standing alone, with its replies, can be deleted and restored',()=>{const h=harness();as(h,'call');let m=h.call('makeActivity',empty(),{type:'Call',description:'Caller near CR 2',lat:37.3,lon:-107.8});const id=m.activities[0].id;m=h.call('makeActivity',m,{type:'Reply',description:'Noted',replyTo:id});
 as(h,'command');h.assign('db',m);assert.equal(h.run('db.activities.some(a=>ownPin(a,db))'),true);const n=h.call('deleteRecord',m,id);h.assign('db',n);assert.equal(h.run('db.activities.some(a=>ownPin(a,db))'),false);assert.equal(h.run('filteredCards().length'),0);assert.equal(h.run('cards()[0].rows.length'),2);
 const b=h.call('deleteRecord',n,id,'','',true);h.assign('db',b);assert.equal(h.run('filteredCards().length'),1);assert.equal(h.call('deleteRecord',b,id,'','',true),null,'nothing left to restore')});
test('One entry can be deleted from a card; the issue stays, and deleting the card later does not bring the entry back',()=>{const h=harness();as(h,'command');let m=h.call('makeActivity',empty(),{kind:'Road closure',owner:RB,noAsk:true,location:'CR 1',description:'Closed',status:'Closed'});const f=m.features[0].id,first=m.activities[0].id;m=h.call('makeActivity',m,{type:'Update',description:'Wrong road',link:f});const wrong=m.activities[0].id;h.assign('db',m);
 assert.equal(h.call('deleteRecord',m,f,first),null,'the initial entry goes with its card');let n=h.call('deleteRecord',m,f,wrong,'Posted on the wrong card');h.assign('db',n);let c=h.run('cards()')[0];assert.deepEqual([c.f.active,c.rows.length,c.gone.length],[true,1,1]);assert.equal(h.call('latest',c),null);
 n=h.call('deleteRecord',h.call('deleteRecord',n,f),f,'','',true);h.assign('db',n);c=h.run('cards()')[0];assert.deepEqual([c.rows.length,c.gone.length],[1,1]);n=h.call('deleteRecord',n,f,wrong,'',true);h.assign('db',n);assert.equal(h.run('cards()[0].rows.length'),2)});
test('Dates before a deletion still show the record as it was',()=>{const h=harness();as(h,'command');let m=h.call('makeActivity',empty(),{kind:'Road closure',owner:RB,noAsk:true,location:'CR 1',description:'Closed',status:'Closed'});const old={created:'2026-12-01T08:00',occurred:'2026-12-01T08:00',updated:'2026-12-01T08:00'};m={...m,features:m.features.map(x=>({...x,...old})),activities:m.activities.map(x=>({...x,...old}))};
 m=h.call('deleteRecord',m,m.features[0].id);h.assign('db',m);h.run("state.to='2026-12-01T09:00'");const c=h.run('cards()')[0];assert.deepEqual([c.deleted,c.f.active,c.rows.length,c.historical],[null,true,1,true]);assert.equal(h.run('filteredCards().length'),1)});

// ---------- Drawn zones, road points, compact cards, and the forms without a signal ----------
const zoneRing=[[-107.82,37.3],[-107.80,37.3],[-107.80,37.32],[-107.82,37.32],[-107.82,37.3]];
test('A drawn zone keeps Incident, Zone, and Status, and only OEM can draw one',()=>{const h=harness();
 for(const r of ['call','dispatch','comms','fire','sar','viewer','admin']){as(h,r);assert.equal(h.call('drawZone',empty(),{ring:zoneRing}),null,r)}
 as(h,'command');const n=h.call('drawZone',empty(),{ring:zoneRing,zone:'JUN-1',incident:'EXERCISE Creek Fire',status:'Set',location:'CR 1'}),f=n.features[0];h.assign('db',n);
 assert.equal([f.type,f.status,f.active,f.attributes.zone,f.attributes.incidentName].join('|'),'Evacuation zone|Set|true|JUN-1|EXERCISE Creek Fire');assert.equal(h.call('nameOf',f),'Evacuation zone: JUN-1, CR 1');
 assert.deepEqual([f.lat,f.lon],[37.31,-107.81]);assert.equal(h.call('areaOf',f).drawn,true);assert.match(h.call('areaOf',f).source,/Not the official/);
 const bare=h.call('drawZone',empty(),{ring:zoneRing});assert.equal(bare.features[0].status,'Planning');assert.ok(bare.activities[0].auto);
 for(const ring of [undefined,zoneRing.slice(0,2),[[0,0],[0,0],[0,0],[0,0]],[[1,'x'],[2,2],[3,1],[1,1]]])assert.equal(h.call('drawZone',empty(),{ring}),null)});
test('An older zone saved as not active stays off the map and the counts until it is made active',()=>{const h=harness();as(h,'command');
 let m=h.call('drawZone',empty(),{ring:zoneRing,zone:'A-1'});m.features[0].active=false;const fid=m.features[0].id,card=()=>h.call('cards')[0];h.assign('db',m);
 assert.equal(m.features[0].active,false);assert.ok(!h.markers(m).includes(fid));assert.equal(h.run('groups').evac.test(card()),false);assert.match(h.call('cardHTML',card()),/Not active/);assert.equal(h.call('nextSteps',card())[0][0],'Make active');
 m=h.call('updateFeature',m,fid,{status:'Planning',description:'Edited'});assert.equal(m.features[0].active,false,'an edit does not activate it');
 m=h.call('updateFeature',m,fid,{status:'Planning',active:true});h.assign('db',m);assert.equal(m.features[0].active,true);assert.equal(h.call('changeText',m.activities[0],m.features[0]).change,'Not active → Active');assert.equal(h.run('groups').evac.test(card()),true);assert.ok(h.markers(m).includes(fid));
 m=h.call('updateFeature',m,fid,{status:'Planning',active:false});m=h.call('updateFeature',m,fid,{status:'Go'});assert.equal(m.features[0].active,true,'a new status makes it active');
 assert.equal(h.call('updateFeature',m,fid,{status:'Resolved',active:true}).features[0].active,false)});
test('Redrawing a zone keeps the old outline and moves the pin only when it has to',()=>{const h=harness();as(h,'command');let m=h.call('drawZone',empty(),{ring:zoneRing,zone:'A-1'});const f=m.features[0],wide=zoneRing.map(([x,y])=>[x,y===37.32?37.33:y]),far=zoneRing.map(([x,y])=>[x+.1,y]);
 m=h.call('setOutline',m,f.id,wide);assert.equal(m.features[0].outlines.length,2);assert.equal(m.features[0].lat,f.lat);assert.equal(h.call('kindOf',m.activities[0]),'Zone outline drawn');
 m=h.call('setOutline',m,f.id,far);assert.ok(Math.abs(m.features[0].lon+107.71)<1e-6);as(h,'admin');assert.equal(h.call('setOutline',m,f.id,wide),null)});
test('The pin of an odd shape still lands inside it',()=>{const h=harness(),u=[[0,0],[3,0],[3,3],[2,3],[2,1],[1,1],[1,3],[0,3],[0,0]],at=h.call('insideOf',u);assert.ok(h.call('inRing',at[0],at[1],u))});
test('A live county zone wins over a drawn outline unless the names differ',()=>{const h=harness();as(h,'command');const f=h.call('drawZone',empty(),{ring:zoneRing,zone:'JUN-1'}).features[0];
 h.assign('live',{type:'Feature',properties:{zonename:'JUN-1'},geometry:{type:'Polygon',coordinates:[zoneRing]}});h.run('county.zones=[live]');assert.ok(!h.call('areaOf',f).drawn);h.run("live.properties.zonename='PER-2'");assert.equal(h.call('areaOf',f).drawn,true);assert.equal(h.call('zoneId',f),'JUN-1')});
test('A damaged zone outline blocks the save instead of breaking the map',()=>{const h=harness();assert.ok(h.call('validStoredModel',{...empty(),features:[{...issue(),outlines:[{at:'2026-01-01T00:00',ring:zoneRing}]}]}));assert.ok(!h.call('validStoredModel',{...empty(),features:[{...issue(),outlines:[{ring:'x'}]}]}))});
test('A road point posts one road issue without a line',()=>{const h=harness(),v={status:'Closed',road:'CR 1',at:[37.3,-107.8]};
 for(const r of ['call','dispatch','viewer']){as(h,r);assert.equal(h.call('markPoint',empty(),v),null,r)}
 for(const r of ['command','admin']){as(h,r);const n=h.call('markPoint',empty(),v),f=n.features[0];assert.equal([f.type,f.status,f.location,f.lat,f.dept].join('|'),'Road closure|Closed|CR 1|37.3|'+RB);assert.ok(!n.stretches?.length);assert.ok(!n.activities[0].message)}
 assert.equal(h.call('markPoint',empty(),{...v,status:'Open'}),null);assert.equal(h.call('markPoint',empty(),{...v,at:undefined}),null)});
test('A message with replies still says who sent it',()=>{const h=harness();as(h,'call');let m=h.call('makeActivity',empty(),{description:'Needs a ride',to:'OEM',location:'CR 9'});as(h,'command');m=h.call('acceptRequest',m,m.activities[0].id);h.assign('db',m);const html=h.call('cardHTML',h.call('cards')[0]);assert.doesNotMatch(html,/Initial entry/);assert.match(html,/\(Call Center\) · CR 9/)});
test('Saved reports send by themselves once the site answers, and not before',async()=>{const h=harness();h.assign('db',empty());h.run("storageSnapshot=null;save(db);globalThis.navigator={onLine:true};Object.assign(location,{protocol:'https:',pathname:'/'});hold(submission('crew',{type:'Hazard',location:'CR 1'}))");
 h.run('globalThis.AbortSignal={timeout:()=>null};globalThis.fetch=()=>Promise.reject(Error("down"))');await h.run('trySending()');assert.equal(h.run('waiting().length'),1);assert.equal(h.run('unreachable'),true);
 h.run('globalThis.fetch=()=>Promise.resolve({ok:true})');await h.run('trySending()');assert.equal(h.run('waiting().length'),0);assert.equal(h.run('db.activities.length'),1);assert.equal(h.run('lastSent.n'),1)});
test('Attachments are counted in words',()=>{const h=harness();assert.equal(h.call('mediaCount',[{kind:'photo'},{kind:'photo'},{kind:'video'}]),'2 photos, 1 video')});

// ---------- The public map and the workspace symbols ----------
const pubOf=h=>[...h.call('publicItems')].map(v=>v.status+'|'+v.location);
const publicButton=(h,m,id)=>{h.assign('db',m);const c=h.call('cards').find(c=>c.key===id);return h.call('menuFor',c).find(g=>g.key==='public')?.items[0].label||''};
test('OEM can make any issue public, Road & Bridge only its road issues, and nobody else any',()=>{const h=harness(),m={...empty(),features:[issue(),{...issue('z'),type:'Evacuation zone',status:'Go',dept:'OEM'},{...issue('o'),type:'Other operational issue',dept:'OEM'},{...issue('done'),active:false}]},ids=['issue-1','z','o','done'];h.assign('db',m);
 const can=r=>{as(h,r);return ids.filter(id=>{const n=h.call('setShare',m,id,true);assert.equal(!!n,!!publicButton(h,m,id),r+' '+id+': the button and the rule agree');return n})};
 assert.deepEqual(can('command'),['issue-1','z','o']);assert.deepEqual(can('admin'),['issue-1']);for(const r of ['call','dispatch','comms','fire','sar','viewer'])assert.deepEqual(can(r),[],r);assert.ok(!m.features[0].shareHistory,'the input is unchanged')});
test('The Public button turns an issue on and off, and the public map follows its status',()=>{const h=harness();as(h,'admin');let m={...empty(),features:[issue()]};const put=n=>{assert.ok(n);m=n;h.assign('db',n)};h.assign('db',m);
 assert.equal(publicButton(h,m,'issue-1'),'Public: off');assert.equal(h.call('setShare',m,'issue-1',false),null);assert.deepEqual(pubOf(h),[]);
 put(h.call('setShare',m,'issue-1',true));assert.equal(publicButton(h,m,'issue-1'),'Public: on');assert.equal(h.call('setShare',m,'issue-1',true),null,'pressing on twice adds nothing');assert.deepEqual(pubOf(h),['Restricted|Exercise Pine Spur']);
 put(h.call('updateFeature',m,'issue-1',{status:'Closed'}));assert.deepEqual(pubOf(h),['Closed|Exercise Pine Spur']);
 put(h.call('updateFeature',m,'issue-1',{status:'Open'}));assert.deepEqual(pubOf(h),[],'a finished issue is not on the public map');assert.equal(publicButton(h,m,'issue-1'),'');
 put(h.call('updateFeature',m,'issue-1',{status:'Closed'}));put(h.call('setShare',m,'issue-1',false));assert.deepEqual(pubOf(h),[]);assert.equal(m.features[0].shareHistory.length,2)});
test('Public choices saved by the earlier review page still load',()=>{const h=harness(),m={...empty(),features:[{...issue(),shareHistory:[{at:'2026-12-01T08:00',by:'x',dept:'GIS',show:true,note:'',view:{lines:[]}}]}]};assert.ok(h.call('validStoredModel',m));h.assign('db',m);assert.equal(pubOf(h).length,1)});
test('Public facts leave out descriptions, contacts, callers, and people',()=>{const h=harness();as(h,'command');const f={...issue(),type:'Facility status',status:'Open',description:'SECRET words',attributes:{name:'Exercise Hall',contact:'SECRET 970-555-0100',spaces:'SECRET 40',services:'Shelter, Water'}},m={...empty(),features:[f]};h.assign('db',m);const n=h.call('setShare',m,f.id,true);h.assign('db',n);assert.doesNotMatch(JSON.stringify(h.call('publicItems')),/SECRET/);assert.equal(h.call('publicItems')[0].title,'Shelter: Exercise Hall, Exercise Pine Spur')});
test('A deleted record leaves the public map at once',()=>{const h=harness();as(h,'command');let m={...empty(),features:[issue()],activities:[]};m=h.call('makeActivity',m,{description:'x',link:'issue-1'});h.assign('db',m);m=h.call('setShare',m,'issue-1',true);h.assign('db',m);m=h.call('deleteRecord',m,'issue-1');h.assign('db',m);assert.equal(h.call('publicItems').length,0)});
test('Looking back shows what was public then',()=>{const h=harness();as(h,'command');let m={...empty(),features:[issue()]};h.assign('db',m);m=h.call('setShare',m,'issue-1',true);m.features[0].shareHistory[0].at='2026-12-18T09:00';h.assign('db',m);h.run("state.to='2026-12-18T08:00'");assert.equal(h.call('publicItems').length,0);h.run("state.to='2026-12-18T10:00'");assert.equal(h.call('publicItems').length,1)});
test('A drawn zone is not public unless chosen',()=>{const h=harness();as(h,'command');h.assign('db',empty());assert.ok(!h.call('drawZone',empty(),{ring:zoneRing}).features[0].shareHistory);const n=h.call('drawZone',empty(),{ring:zoneRing,public:true});h.assign('db',n);assert.ok(h.call('publicItems')[0].rings[0].length>3)});
test('Damaged public records block the save instead of breaking the map',()=>{const h=harness();assert.ok(!h.call('validStoredModel',{...empty(),features:[{...issue(),shareHistory:[{}]}]}))});
test('Every map symbol opens a real report in its own workspace, with real choices',()=>{const h=harness();for(const role of h.run('operatorRoles')){as(h,role);const tools=h.run('mapSymbols[role]');assert.ok(tools?.length&&tools.length<=3,role);for(const [name,face,list] of tools){assert.ok(name&&h.run('GLYPHS')[face]);assert.ok(list.length&&list.length<=5,name);for(const s of list){if(typeof s==='string'){assert.ok(['zone','road'].includes(s)&&['command','admin'].includes(role));continue}const [label,key,pic,set]=s,desk=h.call('deskAction',key);assert.ok(desk,role+' '+label);assert.ok(h.run('GLYPHS')[pic],pic);assert.match(h.call('symbolFace',s),/badge/);for(const [k,v] of Object.entries(set||{})){const o=k==='kind'?desk.kindChips:h.run('ATTRS')[k.slice(5)].options;if(k==='attr_services'){assert.ok(desk.services&&o.includes(v));continue}assert.ok(o.some(x=>(x.value||x)===v),label+' '+v);if(k!=='kind')assert.ok([...(desk.lead||[]),...(desk.attrs||[])].includes(k.slice(5)),label)}}}}});
test('A POD and a check-in location are named for what they are, with their own pictures',()=>{const h=harness();as(h,'command');const f=s=>({type:'Facility status',status:'Open',location:'Exercise Yard',attributes:{services:s},active:true}),n=s=>h.call('nameOf',f(s))+'|'+h.call('issueIcon',f(s));
 assert.equal(n('POD'),'POD: Exercise Yard|pod');assert.equal(n('POD, Water'),'POD: Exercise Yard|pod');assert.equal(n('Check-in'),'Check-in location: Exercise Yard|checkin');assert.equal(n('Shelter, POD, Check-in'),'Shelter: Exercise Yard|facility');assert.equal(n('Water'),'POD: Exercise Yard|pod','a place that only hands out supplies');assert.equal(n(''),'Facility: Exercise Yard|facility');
 assert.equal(h.call('hereText',f('POD')),null,'the title already says it');assert.equal([...h.call('guessServices','Point of distribution at the yard')].join(),'POD');
 const m=h.call('makeActivity',empty(),{description:'',kind:'Facility status',location:'Exercise Yard',lat:37.2,lon:-107.8,attributes:{services:'POD'}});assert.ok(m,'no typing needed');assert.equal(m.features[0].attributes.services,'POD')});
test('A POD holds its supplies, from the form, a message, and later changes',()=>{const h=harness();as(h,'command');let m=h.call('makeActivity',empty(),{description:'',kind:'Facility status',status:'Open',location:'Exercise Yard',attributes:{services:'POD, Water, Sandbags'}});h.assign('db',m);const f=()=>m.features[0];
 assert.equal(f().type,'Facility status');assert.equal(m.activities[0].description,'POD: Exercise Yard. Open. Supplies: Sandbags, Water');assert.deepEqual([...h.call('hereText',f())],['Supplies','Sandbags · Water']);assert.ok(!/Services|POD,/.test(h.call('attrText',f())));
 assert.ok(!h.call('quickStatuses',f()).some(x=>x[1]==='Full'),'Full is about beds');assert.equal(h.call('newServices',f(),['Shelter','Food']),'Food');
 m=h.call('updateFeature',m,f().id,{status:'Open',attributes:{services:'POD, Water, Food'}});h.assign('db',m);assert.equal(h.call('kindOf',m.activities[0],m.activities[1]),'Supplies changed');assert.equal(h.call('changeText',m.activities[0],f()).text,'Now offered: Food. No longer offered: Sandbags');
 let n=h.call('makeActivity',empty(),{description:'Crews will hand out water at the yard',type:'OEM log'});n=h.call('associateActivity',n,n.activities[0].id,{kind:'Facility status',link:'',location:'Exercise Yard',attributes:{services:'POD, Water'}});assert.equal(h.call('nameOf',n.features[0]),'POD: Exercise Yard');assert.equal(n.activities.at(-1).description,'Crews will hand out water at the yard')});
test('Every report asks what matters most before the message',()=>{const h=harness();for(const role of h.run('operatorRoles'))for(const x of h.run(`desks['${role}']`)){if(['update','route'].includes(x.key))continue;const key=[...(x.lead||[]),...(x.statuses?['status']:[]),...(x.kindChips?['kind']:[]),...(x.services?['services']:[])];assert.ok(key.length&&key.length<=4,role+' '+x.label);assert.ok(!(x.attrs||[]).some(k=>(x.lead||[]).includes(k)),x.label)}
 const page=fs.readFileSync(require('node:path').join(__dirname,'../index.html'),'utf8'),form=page.slice(page.indexOf('<form id="entryform"'));const at=['class="keys"','placeHTML(',"toggleHTML('significant'","textField('description'",'id="send"'].map(x=>form.indexOf(x));assert.ok(at.every(x=>x>0));assert.deepEqual(at,[...at].sort((a,b)=>a-b))});
test('Forms offer Public only where the workspace could turn it on later',()=>{const h=harness();for(const role of h.run('operatorRoles')){as(h,role);assert.equal(h.call('publicToggle').includes('name="share"'),['command','admin'].includes(role),role)}as(h,'command');assert.ok(!/ checked/.test(h.call('publicToggle')),'off to start')});
test('The GIS workspace is gone, and its old address opens OEM',()=>{const h=harness();assert.ok(!h.run('slugs').gis);assert.ok(!h.run('desks').gis)});

// ---------- Zone page: cutting and combining outlines ----------
const box=(x,y,w,h)=>[[x,y],[x+w,y],[x+w,y+h],[x,y+h],[x,y]].map(([a,b])=>[Number((-107.9+a/100).toFixed(6)),Number((37.3+b/100).toFixed(6))]);
const sizeOf=(h,parts)=>h.call('shapeMeters',[...parts].flatMap(p=>[...p]));
const within=(a,b,pct=.5)=>assert.ok(Math.abs(a-b)<=Math.abs(b)*pct/100+1,a+' is not close to '+b);
test('Combining, trimming, and clipping outlines keeps the right area',()=>{const h=harness(),A=[box(0,0,2,2)],B=[box(1,1,2,2)],one=sizeOf(h,[[box(0,0,1,1)]]);
 for(const flip of [x=>x,x=>x.map(r=>[...r].reverse())]){const a=flip(A),b=flip(B);within(sizeOf(h,h.run('shapes').join(a,b)),one*7);within(sizeOf(h,h.run('shapes').cut(a,b)),one*3);within(sizeOf(h,h.run('shapes').both(a,b)),one);assert.equal(h.run('shapes').join(a,b).length,1)}
 assert.equal(h.run('shapes').both(A,[box(5,5,1,1)]).length,0);assert.equal(h.run('shapes').cut(A,[box(-1,-1,5,5)]).length,0)});
test('Zones that share all or part of an edge join cleanly; zones that only meet at a corner do not',()=>{const h=harness(),s=h.run('shapes'),one=sizeOf(h,[[box(0,0,1,1)]]);
 const full=s.join([box(0,0,1,1)],[box(1,0,1,1)]);assert.equal(full.length,1);assert.equal(full[0].length,1);assert.equal(full[0][0].length,5,'leftover corners are dropped');within(sizeOf(h,full),one*2);
 const part=s.join([box(0,0,1,3)],[box(1,1,1,1)]);assert.equal(part.length,1);within(sizeOf(h,part),one*4);
 assert.equal(s.join([box(0,0,1,1)],[box(1,1,1,1)]).length,2);assert.equal(s.both([box(0,0,1,1)],[box(1,0,1,1)]).length,0,'touching is not overlapping')});
test('Erasing the middle leaves a hole, and the pin stays out of it',()=>{const h=harness(),parts=h.run('shapes').cut([box(0,0,3,3)],[box(1,1,1,1)]),one=sizeOf(h,[[box(0,0,1,1)]]);assert.equal(parts.length,1);assert.equal(parts[0].length,2);within(sizeOf(h,parts),one*8);
 const at=h.call('insideOf',parts[0][0],[parts[0][1]]);assert.ok(h.call('inRings',at[0],at[1],parts[0]))});
test('A line splits a zone into pieces that still meet',()=>{const h=harness(),A=[box(0,0,4,2)],x=a=>Number((-107.9+a/100).toFixed(6)),y=b=>Number((37.3+b/100).toFixed(6)),all=sizeOf(h,[A]);
 const two=h.call('splitShape',A,[[x(1),y(-1)],[x(1),y(3)]]);assert.equal(two.length,2);within(sizeOf(h,two),all);within(sizeOf(h,[two[0]]),all*3/4);assert.equal(h.run('shapes').both(two[0],two[1]).length,0);assert.equal(h.run('shapes').join(two[0],two[1]).length,1);
 assert.equal(h.call('splitShape',A,[[x(1),y(-1)],[x(1),y(3)],[x(3),y(3)],[x(3),y(-1)]]).length,3,'a line that comes back makes three');
 assert.equal(h.call('splitShape',A,[[x(1),y(-1)],[x(1),y(1)]]).length,1,'a line that stops inside cuts nothing');
 assert.equal(h.call('splitShape',A,[[x(1),y(-1)],[x(1),y(3)],[x(2),y(3)],[x(2),y(1)]]).length,2,'a loose end is ignored')});
test('An outline that crosses itself becomes real pieces',()=>{const h=harness(),[a,b,c,d]=box(0,0,2,2);const parts=h.run('shapes').clean([[a,b,d,c,a]]);assert.equal(parts.length,2);within(sizeOf(h,parts),sizeOf(h,[[box(0,0,2,2)]])/2)});
test('Random shapes: the parts always add up',()=>{const h=harness(),s=h.run('shapes');let seed=7;const rnd=()=>(seed=seed*16807%2147483647)/2147483647;
 const blob=(x,y)=>{const n=3+Math.floor(rnd()*9),r=Array.from({length:n},(_,i)=>{const t=i/n*2*Math.PI,k=.5+rnd()*1.5;return [Number((-107.9+(x+k*Math.cos(t))/100).toFixed(6)),Number((37.3+(y+k*Math.sin(t))/100).toFixed(6))]});return [[...r,r[0]]]};
 for(let i=0;i<250;i++){const A=blob(0,0),B=blob(rnd()*2,rnd()*2),a=sizeOf(h,s.clean(A)),b=sizeOf(h,s.clean(B)),both=sizeOf(h,s.both(A,B)),only=sizeOf(h,s.cut(A,B)),all=sizeOf(h,s.join(A,B));assert.ok(Math.abs(a-both-only)<a*.001+30,i+': '+[a,both,only]);assert.ok(Math.abs(all-a-b+both)<all*.001+30,i+': union')}});
const zoneModel=h=>{as(h,'command');let m=h.call('drawZone',empty(),{ring:box(0,0,2,2),zone:'JUN-1',incident:'Junction Creek Flood',status:'Set',location:'Junction Creek'});return m};
test('Saving a split zone keeps the original record and adds the other piece, in one change',()=>{const h=harness(),m=zoneModel(h),fid=m.features[0].id;h.assign('db',m);
 const parts=h.call('splitShape',[box(0,0,2,2)],[[-107.893,37.29],[-107.893,37.33]]),r=h.call('saveZone',m,{fid,status:'Set',zone:'JUN-1',incidentName:'Junction Creek Flood',rings:parts[0],why:'Split.',extra:[{zone:'JUN-1 - 2',rings:parts[1]}]});
 assert.equal(r.model.features.length,2);const was=r.model.features.find(f=>f.id===fid),other=r.model.features.find(f=>f.id!==fid);assert.equal(was.outlines.length,2);assert.equal(other.attributes.zone,'JUN-1 - 2');assert.equal(other.status,'Set');assert.equal(other.attributes.incidentName,'Junction Creek Flood');assert.equal(m.features.length,1,'the saved copy is not touched until it is committed')});
test('Merging keeps one record and puts the other away where it can be restored',()=>{const h=harness();let m=zoneModel(h);const a=m.features[0].id;m=h.call('drawZone',m,{ring:box(2,0,2,2),zone:'JUN-2',incident:'Junction Creek Flood',status:'Set'});const b=m.features[0].id;h.assign('db',m);
 const u=h.run('shapes').join([box(0,0,2,2)],[box(2,0,2,2)]),r=h.call('saveZone',m,{fid:a,rings:u[0],gone:[b]});assert.ok(r);assert.ok(h.call('isGone',r.model.features.find(f=>f.id===b)));assert.match(r.model.features.find(f=>f.id===b).deleteHistory[0].note,/Merged into .*JUN-1/);h.assign('db',r.model);assert.ok(h.call('deleteRecord',r.model,b,'','',true))});
test('Saving a zone changes only what was changed, and only OEM can',()=>{const h=harness(),m=zoneModel(h),fid=m.features[0].id;h.assign('db',m);assert.equal(h.call('saveZone',m,{fid,status:'Set',zone:'JUN-1',incidentName:'Junction Creek Flood',share:false}),null,'nothing changed, nothing saved');
 const r=h.call('saveZone',m,{fid,status:'Go',zone:'JUN-1',incidentName:'Junction Creek Flood',description:'Water over CR 204.',share:true,significant:true});assert.equal(r.model.features[0].status,'Go');assert.equal(r.model.features[0].outlines.length,1);assert.ok(h.call('isPublic',r.model.features[0]));assert.equal(r.model.activities[0].priority,'Urgent');assert.match(r.model.activities[0].description,/Water over CR 204/);
 for(const who of ['call','admin','viewer']){as(h,who);assert.equal(h.call('saveZone',m,{fid,status:'Go'}),null,who)}});
test('The next zone name follows the county pattern',()=>{const h=harness(),m=zoneModel(h);h.assign('db',m);assert.equal(h.call('nextZone','Junction Creek Flood'),'JUN-2');assert.equal(h.call('nextZone','EXERCISE — Spring Creek Fire'),'SPR-1');assert.equal(h.call('nextZone',''),'');assert.equal(h.call('nextZone','Blue Ridge Fire',['BLU-9','blu-10','JUN-44']),'BLU-11')});
test('A zone in several pieces survives saving, and a damaged piece blocks the save',()=>{const h=harness(),o={at:'2026-01-01T00:00',ring:box(0,0,1,1),more:[box(3,3,1,1)]},m=x=>({...empty(),features:[{...issue(),outlines:[x]}]});assert.ok(h.call('validStoredModel',m(o)));assert.ok(!h.call('validStoredModel',m({...o,more:'x'})));assert.ok(!h.call('validStoredModel',m({...o,more:[[[1,2]]]})));assert.equal(h.call('outlineOf',{outlines:[o]}).length,2)});

// ---------- LPCAlert page ----------
const alertOf=x=>({mode:'lpc',text:{lpc:'Evacuate now.',wea90:'',wea360:'',...x?.text},fid:'',at:null,place:'',...x,...(x?.text?{text:{lpc:'',wea90:'',wea360:'',...x.text}}:{})});
test('The LPCAlerts prefix counts toward 306, and IPAWS counts only what is written',()=>{const h=harness(),n=(k,t)=>h.call('alertCount',k,t);assert.equal(h.run('alertPrefix'),'LPCAlerts!: ');assert.equal(n('lpc','').left,294);assert.equal(n('lpc','x'.repeat(294)).left,0);assert.equal(n('lpc','x'.repeat(300)).left,-6);assert.equal(n('wea90','').left,90);assert.equal(n('wea360','abc').used,3)});
test('Alert messages start empty: the page never writes one',()=>{const h=harness();assert.deepEqual(Object.values(h.call('blankAlert').text),['','','']);const m=zoneModel(h);h.assign('db',m);h.run("page='alert';alertPage=drawFacts=drawAlertSpot=()=>{}");h.call('draftAlert',m.features[0].id);assert.deepEqual(Object.values(h.run('state.alert.text')),['','','']);assert.equal(h.run('state.alert.fid'),m.features[0].id);
 h.run("state.alert.text.lpc='My words'");h.call('draftAlert','');assert.equal(h.run('state.alert.text.lpc'),'My words','choosing another place keeps what was written')});
test('A fact goes in at the cursor with the right spaces',()=>{const h=harness(),put=(...x)=>h.call('insertWords',...x).text;assert.equal(put('',0,0,'CR 250'),'CR 250');assert.equal(put('North of',8,8,'CR 250'),'North of CR 250');assert.equal(put('North of .',9,9,'CR 250'),'North of CR 250.');assert.equal(put('Avoid OLD now',6,9,'CR 250'),'Avoid CR 250 now')});
test('Characters that shorten a text message are pointed out',()=>{const h=harness(),odd=t=>[...h.call('oddCharacters',t)];assert.deepEqual(odd("LPC's alert: go to 2500 Main Ave. Call 970-385-8700 (ok?) {a}\n@"),[]);assert.deepEqual(odd('“Go” – now’s 🔥'),['“','”','–','’','🔥'])});
test('Streets are sorted into inside and each side of an area, or by distance from a spot',()=>{const h=harness(),ring=box(0,0,1,1),y=37.3,x=-107.9,road=(name,...l)=>({name,lines:[l]});
 const s=h.call('sortStreets',{rings:[ring]},[road('North Street',[y+.0101,x-.002],[y+.0101,x+.012]),road('South Drive',[y-.0005,x],[y-.0005,x+.01]),road('East Avenue',[y,x+.0102],[y+.01,x+.0102]),road('County Road 9',[y,x-.0008],[y+.01,x-.0008]),road('Middle Road',[y+.005,x],[y+.005,x+.01]),road('',[y,x],[y+.01,x+.01])]);
 assert.deepEqual([...s.inside].map(r=>r.name),['Middle Rd']);assert.deepEqual(Object.fromEntries(Object.entries(s.sides).map(([k,v])=>[k,v.map(r=>r.name).join()])),{North:'North St',East:'East Ave',South:'South Dr',West:'CR 9'});
 const near=h.call('sortStreets',{at:[y,x]},[road('Far Road',[y+.003,x-.01],[y+.003,x+.01]),road('Close Road',[y+.001,x-.01],[y+.001,x+.01]),road('Too Far Road',[y+.02,x],[y+.02,x+.01])]);assert.deepEqual([...near.near].map(r=>r.name),['Close Rd','Far Rd'])});
test('The IPAWS guide holds only real codes, and its usual settings match its own rule',()=>{const h=harness(),codes=h.run('ipawsCodes').map(x=>x[0]),levels=h.run('ipawsLevels'),ok=(i,v)=>!!levels[i][2].find(x=>x[0]===v)?.[2];
 for(const row of h.run('ipawsUsual')){for(const c of row[1].match(/[A-Z]{3}/g))assert.ok(codes.includes(c),c);assert.equal([0,1,2].every(i=>ok(i,row[i+2])),row[0]!=='All clear',row[0]);assert.ok(h.run('ipawsResponses').some(x=>x[0]===row[5]))}
 assert.equal(h.run('femaElements').length,6)});
test('Logging an alert adds the words as written to the zone, for OEM only, and the page never sends',()=>{const h=harness(),m=zoneModel(h),fid=m.features[0].id;h.assign('db',m);const n=h.call('alertEntry',m,alertOf({fid,text:{lpc:'Evacuate now. <b>CR 250</b>'}}));assert.equal(n.activities.length,m.activities.length+1);assert.equal(n.activities[0].featureId,fid);assert.equal(n.activities[0].description,'LPCAlerts message sent: Evacuate now. <b>CR 250</b>');assert.equal(n.features.length,m.features.length);
 assert.match(h.call('alertEntry',m,alertOf({mode:'ipaws',text:{wea90:'Short'}})).activities[0].description,/^IPAWS alert sent: Short$/);assert.equal(h.call('alertEntry',m,alertOf({text:{lpc:'  '}})),null,'nothing written');
 for(const r of ['call','admin','viewer']){as(h,r);assert.equal(h.call('alertEntry',m,alertOf({})),null,r);assert.equal(h.call('oemPages'),false,r)}
 const page=fs.readFileSync(require('node:path').join(__dirname,'../index.html'),'utf8'),part=page.slice(page.indexOf('// ---------- LPCAlert page'),page.indexOf('// ---------- Address Book: one shared'));assert.doesNotMatch(part,/fetch\(|XMLHttpRequest|sendBeacon|type="password"/)});
test('A zone downloads as one map area',()=>{const h=harness(),m=zoneModel(h);h.assign('db',m);assert.equal(h.call('areaJSON',m.features[0]).features[0].geometry.type,'Polygon')});
test('External sites open in their own tabs, and OEM’s pages start hidden',()=>{const page=fs.readFileSync(require('node:path').join(__dirname,'../index.html'),'utf8');assert.match(page,/<span id="external" hidden>/);const menu=page.match(/<span id="extmenu".*?<\/a><\/span>/)[0],links=[...menu.matchAll(/<a href="([^"]+)" target="_blank" rel="noopener noreferrer">(\S+) /g)].map(x=>[x[2],new URL(x[1]).host]);assert.deepEqual(links,[['Regroup','app.regroup.com'],['lpcgov.org','www.lpcgov.org'],['readylaplata.org','readylaplata.org']]);for(const x of ['zones','alert'])assert.match(page,new RegExp('data-page="'+x+'" hidden'))});

// ---------- Public items are easy to spot ----------
test('A public issue is marked on its card and counted; turning it off removes both',()=>{const h=harness(),m=zoneModel(h);h.assign('db',m);const fid=m.features[0].id,card=()=>h.call('cardHTML',h.call('cards').find(c=>c.key===fid)),counted=()=>h.call('cards').filter(h.run('groups.public.test')).length;assert.doesNotMatch(card(),/tag public/);assert.equal(counted(),0);
 h.assign('db',h.call('setShare',m,fid,true));assert.match(card(),/tag public/);assert.equal(counted(),1);h.assign('db',h.call('setShare',h.run('db'),fid,false));assert.doesNotMatch(card(),/tag public/);assert.equal(counted(),0)});

// ---------- Shared pins and Public view ----------
test('Shared pins say which rows are urgent and public, and Public view shows on or off',()=>{const page=fs.readFileSync(require('node:path').join(__dirname,'../index.html'),'utf8');assert.ok(page.includes("?urgentTag():'')+(x.title&&isPublic(x)?publicTag():''),row=x=>"));assert.match(page,/id="pubview">'\+icon\('globe'\)\+icon\('respond'\)/);assert.match(page,/#pubview\[aria-pressed=true\]\{background:#0f6f63/)});


// ---------- Who has a request ----------
test('A request shows which account accepted it and which finished it, to everyone',()=>{const h=harness();as(h,'call');let m=h.call('makeActivity',empty(),{description:'EXERCISE. Evacuation area needed',to:'OEM'});const aid=m.activities[0].id;h.assign('db',m);
 as(h,'command');assert.deepEqual(h.run("people.command.map(p=>p.name)").join(),'Matthew R.,Ben R.,Rob F.');h.run("person=people.command[1]");m=h.call('acceptRequest',m,aid);h.assign('db',m);const a=()=>h.run('db').activities.find(x=>x.id===aid);assert.equal(h.call('requestStatus',a())[0],'In progress: you');
 h.run("person=people.command[0]");assert.equal(h.call('requestStatus',a())[0],'In progress: Ben R. (OEM)');as(h,'call');assert.equal(h.call('requestStatus',a())[0],'In progress: Ben R. (OEM)');
 as(h,'command');h.run("person=people.command[2]");h.assign('db',h.call('setHandled',h.run('db'),aid,true));as(h,'call');assert.equal(h.call('requestStatus',a())[0],'Completed by Rob F. (OEM)');assert.equal(h.call('who','OEM','Alex Morgan (OEM 1)'),'Matthew R. (OEM)');assert.equal(h.call('who','OEM','Jordan Reed (OEM 2)'),'Ben R. (OEM)');assert.equal(h.call('who','Call Center','Pat Lee'),'Pat Lee (Call Center)')});
test('Each workspace has its accounts, and Viewer is shown without a name',()=>{const h=harness(),names=r=>h.run('people.'+r+'.map(p=>p.name).join()');
 assert.equal(names('command'),'Matthew R.,Ben R.,Rob F.');assert.equal(names('comms'),'John K.');assert.equal(names('dispatch'),'Kati F.');assert.equal(names('call'),'Eric B.');assert.equal(names('fire'),'Scott N.');assert.equal(names('sar'),'Ron C.');assert.equal(names('admin'),'Recy R.');
 assert.equal(h.call('who','',h.run('people.viewer[0].name')),'Viewer')});
test('Create evacuation zone on a message opens the Zone page for OEM, and saving links the message',()=>{const page=fs.readFileSync(require('node:path').join(__dirname,'../index.html'),'utf8');assert.match(page,/s\.kind==='Evacuation zone'\?oemPages\(\)&&zoneFrom\(root\.id\)/);assert.match(page,/if\(z\.aid&&!plan\.fid\)\{[^}]*associateActivity\(out\.model,z\.aid,\{link:out\.fid/)});
test('An empty-map press opens the tool strip at that spot, or moves the open report’s pin, and Remove pin is in the Location row',()=>{const page=fs.readFileSync(require('node:path').join(__dirname,'../index.html'),'utf8'),h=harness();
 assert.match(h.call('placeHTML',{}),/<span class="withclear"><input name="location"[^>]*><button type="button" data-unpin class="unpin" hidden[^>]*>.*?No pin<\/button><button type="button" data-clear class="clearpin" hidden[^>]*aria-label="Remove pin and location">/);assert.match(page,/if\(state\.composing&&form\?\.placeAt\)return form\.placeAt\([^;]*;state\.toolsAt\?\.\(lat,lng\)/);assert.match(page,/Date\.now\(\)-\(state\.popupShut\|\|0\)<400/);assert.doesNotMatch(page,/function hereMenu/);
 // A tool chosen from the open strip starts at the pressed spot, whatever kind of tool it is.
 assert.match(page,/run\(\);if\(h\)state\.mapPick\?pickPoint\(h\.lat,h\.lon\):state\.measure&&measurePoint\(h\.lat,h\.lon\)/);assert.match(page,/add\(bar,'here '\+b,name\+' here'/);assert.match(page,/aria-label','Close the tools at this spot'/);assert.doesNotMatch(page,/open\.after\(list\)/)});
test('Changes that save from a card offer Undo, which only works while nothing else has changed',()=>{const page=fs.readFileSync(require('node:path').join(__dirname,'../index.html'),'utf8');
 assert.match(page,/function undoToast\(text,before,\.\.\.more\)\{const after=db;toast\(text,\.\.\.more,'Undo',\(\)=>db===after\?commit\(before\)/);
 for(const say of ["undoToast('Request accepted.","undoToast('Request assigned to ","undoToast('Request reassigned to ","undoToast('Record updated.'","undoToast('Location saved.'","undoToast(cid?'Contact saved.'","undoToast('Road issue created.'","undoToast(nameOf(f)+' created."])assert.ok(page.includes(say),say);
 assert.match(page,/toast\('Entry logged\.',step\[0\],\(\)=>setStatus\(f\.id,step\[1\]\),'Undo',takeBack\)/)});
test('Zones: a check before saving, new numbers for new or reshaped zones, double-click to finish, and Mark alert sent',()=>{const page=fs.readFileSync(require('node:path').join(__dirname,'../index.html'),'utf8'),h=harness();
 assert.match(page,/if\(!names\)return confirmZed\(plan\)/);assert.match(page,/map\.on\('dblclick',\(\)=>\{if\(zoneDrawing\(\)/);assert.doesNotMatch(page,/function startZone|key:'evac',label:'Evacuation zone'/);
 // Numbers continue from the zone's own letters, skipping any in use.
 assert.equal(h.run(`(()=>{const old=db;db={...db,features:[...db.features,{id:'Z1',type:'Evacuation zone',status:'Go',active:true,attributes:{zone:'JUN-1'}},{id:'Z3',type:'Evacuation zone',status:'Go',active:true,attributes:{zone:'JUN-3'}}]};const out=nextNames(2,'JUN-1','Spring Creek Fire').join(' ');db=old;return out})()`),'JUN-4 JUN-5');
 assert.equal(h.run(`nextNames(1,'Meadowbrook Mobile Home Park','').join()`),'MEA-1');
 // Trimmed or carved-from zones can take a new name when saved.
 assert.match(page,/if\(x\.zone&&x\.zone!==\(t\.attributes\?\.zone\|\|''\)&&!try_\(updateFeature\(n,x\.fid,\{status:t\.status,attributes:\{zone:/);
 as(h,'command');const m=h.call('makeActivity',empty(),{kind:'Evacuation zone',status:'Go',description:'Zone',location:'Test place'}),fid=m.activities[0].featureId;h.assign('db',m);assert.equal(h.call('alertSentAt',h.run('db.features[0]')),'');assert.match(fs.readFileSync(require('node:path').join(__dirname,'../index.html'),'utf8'),/makeActivity\(m,\{type:'OEM log',description:'Emergency alert sent to this zone\.',link:fid,significant:true,attributes:\{logType:'Action'\}\}\)/);assert.equal(h.call('canFlagAlert',h.run('db.features[0]')),true);h.assign('db',h.call('makeActivity',m,{type:'OEM log',description:'Emergency alert sent to this zone.',link:fid,significant:true,attributes:{logType:'Action'}}));const sent=h.run('db.activities').find(a=>a.description==='Emergency alert sent to this zone.');assert.ok(sent);assert.equal(sent.featureId,fid);assert.ok(h.call('alertSentAt',h.run('db.features[0]')));as(h,'call');assert.equal(h.call('canFlagAlert',h.run('db.features[0]')),false);
 assert.match(page,/\[\/\^Mark alert sent\/,'alert',/)});

// ---------- Zones only on the Zone page, centered names, alert sent on every zone card, and the Critical page ----------
test('Zones are made only on the Zone page; Activity follows them and says whether an alert was sent',()=>{const page=fs.readFileSync(require('node:path').join(__dirname,'../index.html'),'utf8'),h=harness();
 assert.doesNotMatch(page,/key:'evac',label:'Evacuation zone'/);assert.doesNotMatch(page,/function startZone|'Evac zone'|Zones and roads/);
 assert.match(page,/\['Roads','closure',\['road'\]\]/);assert.match(page,/step\.kind==='Evacuation zone'\?\{\.\.\.R\(step\.label,\(\)=>zoneFrom\(root\.id\)\)/);assert.match(page,/Draw it on the Zone page/);
 assert.ok(!h.run("trackKinds()").includes('Evacuation zone'));
 assert.match(page,/function zoneCenter\(f\)/);assert.match(page,/const mid=zoneCenter\(f\);if\(mid\)f=\{\.\.\.f,lat:mid\[0\],lon:mid\[1\]\}/);
 assert.match(page,/f\.type==='Evacuation zone'&&\(f\.active\|\|justCleared\(f\)\)&&!c\.deleted\?alertTag\(f\)/);assert.equal(h.call('alertText',{id:'x',status:'Planning'}),'No alert sent');assert.equal(h.call('alertText',{id:'x',status:'Go'}),'No alert sent for GO');
});
test('Critical: county infrastructure, read only, with the activity beside it and OEM imports kept in this browser',()=>{const page=fs.readFileSync(require('node:path').join(__dirname,'../index.html'),'utf8'),h=harness();
 assert.match(page,/data-page="critical">Critical</);assert.match(page,/if\(page==='critical'\)return criticalPage\(\)/);
 assert.match(page,/Hosted\/Critical_Infrastructure\/FeatureServer\//);assert.match(page,/fields:'Permit,Use1,CurrStatus'/,'water wells never ask for the applicant');
 const crit=page.slice(page.indexOf('// ---------- Critical:'),page.indexOf('// ---------- LPCAlert page'));assert.doesNotMatch(crit,/method:\s*'POST'|applyEdits|addFeatures|ApplicantN/);
 assert.equal(JSON.stringify(h.run("infraText({name:'DFRA - Tamarron',type:'FIRE',agency:'DFRA'},{label:'Fire stations'})")),JSON.stringify(['DFRA - Tamarron','Fire stations · FIRE · DFRA']));
 assert.equal(JSON.stringify(h.run("infraText({name:'05-067-1',facility_s:'PR'},{label:'Gas wells'})")),JSON.stringify(['05-067-1','Gas wells · Producing']));
 assert.equal(JSON.stringify(h.run("infraText({name:'Untitled Placemark',type:'Substation'},{label:'Substations'})")),JSON.stringify(['Substations','Substation']));
 const csv=h.run("infraFeatures('v.csv','name,latitude,longitude\\n\"EXERCISE valve, north\",37.28,-107.86\\nbad,,\\n')");assert.equal(csv.length,1);assert.equal(JSON.stringify(csv[0].geometry.coordinates),'[-107.86,37.28]');assert.equal(csv[0].properties.name,'EXERCISE valve, north');
 const geo=h.run("infraFeatures('a.geojson',JSON.stringify({type:'FeatureCollection',features:[{type:'Feature',geometry:{type:'Point',coordinates:[-107.8,37.2]},properties:{name:'x',nested:{a:1}}},{type:'Feature',geometry:null}]}))");assert.equal(geo.length,1);assert.equal(JSON.stringify(geo[0].properties),'{"name":"x"}');
 assert.throws(()=>h.run("infraFeatures('a.geojson',JSON.stringify({type:'Feature',geometry:{type:'Point',coordinates:[2400000,600000]}}))"),/latitude and longitude/);
 assert.throws(()=>h.run("infraFeatures('v.csv','a,b\\n1,2')"),/latitude and longitude columns/);
 assert.match(page,/if\(page!=='home'\)box\.append\(btn\(\['Show in Activity'/);
});
test('Critical: six groups that open in place, and what is near a selected record',()=>{const page=fs.readFileSync(require('node:path').join(__dirname,'../index.html'),'utf8'),h=harness();
 assert.equal(h.run("infraSets.length"),6);assert.equal(h.run("infraSets.map(g=>g[0]).join('|')"),'Emergency services|Electric (LPEA, Tri-State)|Natural gas|Water and sewer|Communications|Schools, sites, and transport');
 assert.ok(h.run("infraAll.every(x=>x.label&&x.color&&x.key)"));assert.match(page,/more\.setAttribute\('aria-expanded',String\(open\)\)/);
 assert.match(page,/if\(page==='critical'\)infraNear\(/);assert.match(page,/zoomTo\(key,r\);infraNear\(key\)/);assert.match(page,/distance:String\(miles\),units:'esriSRUnit_StatuteMile'/);
 const near=h.run("nearLocal({features:[{geometry:{type:'Point',coordinates:[-107.88,37.275]}},{geometry:{type:'Point',coordinates:[-107.5,37.1]}},{geometry:{type:'LineString',coordinates:[[-107.6,37.2],[-107.881,37.2755]]}}]},{at:[37.2752,-107.8802]},.25)");assert.equal(near.length,2);
 const inside=h.run("nearLocal({features:[{geometry:{type:'Point',coordinates:[0.5,0.5]}},{geometry:{type:'Point',coordinates:[2,2]}}]},{rings:[[[0,0],[1,0],[1,1],[0,1],[0,0]]]},.5)");assert.equal(inside.length,1);
 const crit=page.slice(page.indexOf('// ---------- Critical:'),page.indexOf('// ---------- LPCAlert page'));assert.doesNotMatch(crit,/applyEdits|addFeatures|updateFeatures|deleteFeatures/);
});
test('Test incident New starts blank each time and keeps the one it replaced once',()=>{const page=fs.readFileSync(require('node:path').join(__dirname,'../index.html'),'utf8'),h=harness();
 assert.equal(h.run("JSON.stringify(testIncident('new'))"),'{"features":[],"activities":[],"intake":[]}');assert.equal(h.run("testNames.get('new')"),'New');
 assert.match(page,/localStorage\.setItem\(k\+'-previous',was\)/);assert.match(page,/'Bring back the last one'/);assert.match(page,/if\(key===drill&&key!=='new'\)return;/);
 assert.doesNotMatch(page.slice(page.indexOf('function drawTestSwitch'),page.indexOf('function boot')),/removeItem\('lpc-ois-demo-v2'\)/,'never clears the real records');
});
test('Open and last 24 hours keeps anything still open plus what changed in the last day, with no incident needed',()=>{const page=fs.readFileSync(require('node:path').join(__dirname,'../index.html'),'utf8'),h=harness();as(h,'command');let m=empty();
 const make=v=>{m=h.call('makeActivity',m,v);assert.ok(m);return m.activities[0]};
 make({type:'OEM log',description:'Old routine note'});make({kind:'Road closure',type:'Road report',description:'Old closure still closed',location:'CR 1'});
 for(const a of m.activities){a.created=a.occurred='2026-01-01T00:00'}for(const f of m.features){f.created=f.updated='2026-01-01T00:00'}
 make({type:'OEM log',description:'New note'});
 h.assign('db',m);h.run("state.recent=false");assert.equal(h.run("cards(db).filter(inDates).length"),3);h.run("state.recent=true");
 const kept=h.run("cards(db).filter(inDates).map(c=>c.f?c.f.description||c.rows.at(-1).description:c.rows[0].description)").join('|');
 assert.doesNotMatch(kept,/Old routine note/);assert.match(kept,/Old closure still closed/);assert.match(kept,/New note/);
 assert.equal(h.run("recentText"),'Open and last 24 hours');assert.equal(h.run("recentHours"),24);
 assert.match(page,/type="button" id="recent"/);assert.match(page,/if\(from\|\|to\)state\.recent=false;/);assert.match(page,/crewPending\(c\.root\)/);assert.doesNotMatch(page,/state\.since|sinceStart/);
 assert.match(page,/<div class=\\?"counts\\?">/);assert.match(page,/<div class=\\?"tools\\?"><button type=\\?"button\\?" id=\\?"dates\\?"/);
});

test('Incident page: OEM and DECC start, raise, lower, and close incidents as log entries; nobody else can',()=>{const page=fs.readFileSync(require('node:path').join(__dirname,'../index.html'),'utf8'),h=harness();as(h,'command');let m=empty();
 m=h.call('makeActivity',m,{type:'OEM log',description:'Test Storm',significant:true,occurred:'2026-12-01T06:00',attributes:{logType:'Incident start',activation:'Monitor',hazard:'Winter storm'}});assert.ok(m);
 m=h.call('makeActivity',m,{type:'OEM log',description:'Test Storm: Monitor → Full activation',significant:true,attributes:{logType:'Activation change',activation:'Full activation',incidentName:'Test Storm',from:'Monitor'}});assert.ok(m);assert.equal(m.activities[0].significant,true);
 h.assign('db',m);let x=h.run("incidentSpans()[0]");assert.equal(x.level,'Full activation');assert.equal(x.hazard,'Winter storm');assert.equal(x.to,'');
 m=h.call('makeActivity',m,{type:'OEM log',description:'Test Storm',significant:true,occurred:'2026-12-03T06:00',attributes:{logType:'Incident end'}});h.assign('db',m);assert.equal(h.run("incidentSpans()[0].to"),'2026-12-03T06:00');
 assert.equal(h.call('makeActivity',m,{type:'OEM log',description:'x',attributes:{logType:'Activation change',activation:'Bogus'}}).activities[0].attributes.activation,undefined);
 as(h,'dispatch');const d=h.call('makeActivity',m,{type:'OEM log',description:'Test Storm: Full activation → Partial activation',attributes:{logType:'Activation change',activation:'Partial activation',incidentName:'Test Storm',from:'Full activation'}});assert.ok(d);assert.equal(d.activities[0].dept,'911 / Dispatch');assert.equal(h.run('incidentPages()'),true);
 for(const r of ['call','comms','admin','fire','sar']){as(h,r);assert.equal(h.run('incidentPages()'),false,r);assert.equal(h.call('makeActivity',m,{type:'OEM log',description:'x',attributes:{logType:'Incident start'}}),null,r)}
 assert.deepEqual(JSON.parse(JSON.stringify(h.run('logChoices'))),['Decision','Action','Briefing','Coordination']);
 for(const f of ['function startIncident','function setLevel','function closeIncident'])assert.ok(page.includes(f),f);
 assert.match(page.slice(page.indexOf('function setLevel'),page.indexOf('function closeIncident')),/undoToast/);
});
test('Every department starts with Issue or Activity, and every type sits under one of them',()=>{const page=fs.readFileSync(require('node:path').join(__dirname,'../index.html'),'utf8'),h=harness();
 for(const role of h.run('operatorRoles')){as(h,role);const issue=[...h.run("inBase('issue').map(x=>x.key)")],activity=[...h.run("inBase('activity').map(x=>x.key)")];assert.ok(issue.length&&activity.length,role);assert.equal(issue.length+activity.length,h.run('desks[role].length'),role);
  const html=h.call('basesHTML');assert.match(html,/id="newissue"/);assert.match(html,/id="newactivity"/);assert.ok(!html.includes('aria-pressed'));assert.match(h.call('basesHTML','issue'),/id="newissue"[^>]*aria-pressed="true"/)}
 as(h,'command');assert.deepEqual([...h.run("inBase('issue').map(x=>x.label)")],['Road or other issue','Shelter / facility','POD']);
 assert.equal(h.call('startKey','activity'),'log');h.run("state.drafts['command:update']={description:'Half written'}");assert.equal(h.call('startKey','activity'),'update');assert.match(h.call('basesHTML'),/Draft not submitted/);
 for(const gone of ['body.simple','lpc-ois-view','drawEasy','data-view=','Detailed</button>'])assert.ok(!page.includes(gone),gone)});
test('Any department can start a road or other issue; changing it, and other kinds, stay with OEM and Road & Bridge',()=>{const h=harness(),start=(kind,m=empty())=>h.call('makeActivity',m,{description:'EXERCISE. Test',kind,owner:h.call('issueOwner',kind),location:'CR 203'});
 for(const role of ['call','dispatch','comms','fire','sar']){as(h,role);
  for(const kind of h.run('startKinds')){const m=start(kind),f=m.features[0],a=m.activities[0];assert.equal(f.type,kind);assert.equal(f.active,true);const road=h.run('roadTypes').has(kind);assert.equal(f.dept,road?RB:h.run('deptForRole[role]'),role+kind);assert.equal(a.to,road?RB:undefined);assert.equal(h.call('updateFeature',m,f.id,{status:'Closed'}),null)}
  for(const kind of ['Evacuation zone','Facility status','Staging area'])assert.equal(start(kind),null,role+kind);
  assert.equal(h.call('associateActivity',start('Road hazard'),'x',{kind:'Road hazard'}),null);assert.equal(h.call('canCreateIssue','Road hazard',RB),false)}
 as(h,'admin');assert.ok(start('Road closure'));assert.equal(start('Other operational issue'),null);as(h,'viewer');assert.equal(start('Road hazard'),null)});
test('A photo carries its report, and reads back the same',async()=>{const h=harness();for(const [k,x] of Object.entries({Blob,TextEncoder,TextDecoder}))h.assign(k,x);const jpeg=()=>new Blob([new Uint8Array([0xFF,0xD8,0xFF,0xDB,0,4,1,2,0xFF,0xD9])],{type:'image/jpeg'});
 const facts=h.call('photoDetails',{type:'Road closure request',location:'CR 203 — Peña bridge',attr_cause:'Water',attr_lanes:'All lanes',significant:'on',description:'EXERCISE. “Deck” under water 🌊',name:'Exercise Crew 2',lat:1}),x={id:'MEDIA-abc-1',added:'2026-12-19T08:30',by:'device',accuracy:8,lat:37.3,lon:-107.8};
 const out=await h.call('geotag',jpeg(),x,facts),b=await out.arrayBuffer(),got=h.call('readExif',b);assert.equal(got.taken,'2026-12-19T08:30');assert.ok(Math.abs(got.at.lat-37.3)<1e-6);
 assert.deepEqual({...got.details},{id:'MEDIA-abc-1',by:'device',accuracy:8,...facts});assert.match(Buffer.from(b).toString('utf8'),/Road closed\. CR 203 — Peña bridge\. All lanes blocked\. Cause: Water\. Urgent/);
 const long=h.call('readExif',await (await h.call('geotag',jpeg(),{...x,lat:undefined,lon:undefined},{...facts,description:'é'.repeat(4000)})).arrayBuffer());assert.equal(long.at,null);assert.equal(long.details.description.length,4000);
 assert.match(h.call('photoName',x,facts),/^Road-closed_CR-203-Pe-a-bridge_2026-12-19-0830_bc-1\.jpg$/)});
test('Facts read from a file are limited to known choices and short text',()=>{const h=harness();assert.equal(h.call('cleanDetails',{app:'other'}),null);assert.equal(h.call('cleanDetails',null),null);
 const d=h.call('cleanDetails',{app:'LPC OIS',id:'../x',by:'me',accuracy:'9',type:'Evacuate',location:'x'.repeat(900),cause:'Aliens',lanes:'One lane',urgent:'yes',description:{},name:5});assert.deepEqual({...d},{id:'',by:'photo',accuracy:0,type:'',location:'x'.repeat(200),cause:'',lanes:'One lane',urgent:false,description:'',name:''})});
test('Photos sent another way go on a road issue, by Road & Bridge or OEM only',()=>{const h=harness(),media=[{id:'MEDIA-1',kind:'photo',added:'2026-12-19T08:30',lat:37.2,lon:-107.8,by:'device',sender:'Exercise Crew 2',blob:'no',details:{},shot:true}],add=()=>h.call('makeActivity',{...empty(),features:[issue()]},{description:'1 photo added',type:'Update',link:'issue-1',media});
 as(h,'admin');const n=add();assert.deepEqual(Object.keys(n.activities[0].media[0]),['id','kind','added','lat','lon','by','sender']);assert.equal(h.call('canAddPhotos',issue()),true);assert.equal(h.call('canAddPhotos',{...issue(),type:'Evacuation zone'}),false);assert.equal(h.call('validStoredModel',n),true);
 as(h,'call');assert.equal(add().activities[0].media,undefined);assert.equal(h.call('canAddPhotos',issue()),false);h.assign('db',n);assert.ok(h.call('usedMedia','MEDIA-1'));assert.ok(!h.call('usedMedia','MEDIA-2'))});
test('Open in LPC GIS centers the county map on the spot, or fits the outline, and carries only the extent',()=>{const h=harness(),ext=(...a)=>{const u=h.call('gisURL',...a);assert.match(u,/^https:\/\/gis\.lpcgov\.org\/lpcmap\?MapExtent=-?\d+,-?\d+,-?\d+,-?\d+,102100$/);return u.split('=')[1].split(',').map(Number)};
 const [a,b,c,d]=ext(37.2753,-107.8801);assert.ok(Math.abs((a+c)/2+12009157.8)<2);assert.ok(Math.abs((b+d)/2-4477549.8)<2);assert.equal(c-a,1600);assert.equal(d-b,900);
 const [w,s,e,n]=ext(37.3,-107.8,[[[-107.9,37.2],[-107.7,37.2],[-107.7,37.4],[-107.9,37.4]]]),[x0,y0]=h.call('mercator',37.2,-107.9),[x1,y1]=h.call('mercator',37.4,-107.7);assert.ok(w<x0&&s<y0&&e>x1&&n>y1)});
test('Map search asks the county by what was typed, and typed text cannot change the question',()=>{const h=harness(),asks=q=>[...h.call('countyAsks',q)].map(x=>({...x})),kinds=q=>asks(q).map(x=>x.kind);
 assert.deepEqual(kinds('ab'),[]);assert.equal(asks('5665-292-11')[0].where,"APN LIKE '566529211%'");assert.deepEqual(kinds('R011999'),['account']);assert.equal(asks('r0119')[0].where,"ACCOUNT_NO LIKE 'R0119%'");
 const street="UPPER(PROPERTY_A) LIKE '1101 %' AND UPPER(PROPERTY_A) LIKE '% E%' AND UPPER(PROPERTY_A) LIKE '% 2ND%'";assert.deepEqual(asks('1101 East 2nd Avenue, Durango'),[{kind:'address',where:street}]);
 for(const q of ['1101 county road 205','1101 CR205'])assert.equal(asks(q)[0].where,"UPPER(PROPERTY_A) LIKE '1101 %' AND UPPER(PROPERTY_A) LIKE '% CR%' AND UPPER(PROPERTY_A) LIKE '% 205%'");
 assert.deepEqual(kinds('plata county'),['owner','owner']);assert.ok(asks('plata county')[1].where.includes("LIKE '% PLATA%'")&&asks('plata county')[1].where.includes("LIKE '% COUNTY%'"));
 const odd=asks("o'x%' or 1=1;--")[1].where;assert.ok(odd.includes("LIKE 'O''X%'"));assert.doesNotMatch(odd,/;|1=1/);assert.equal(h.call('sqlText',"O'X"),"'O''X'")});
test('County search failures are quiet, names go in the request body, and nothing found is saved',async()=>{const h=harness();h.assign('AbortSignal',AbortSignal);const seen=[];
 h.assign('fetch',async(url,o)=>{seen.push([url,o.method,String(o.body)]);return {json:async()=>({features:[{properties:{NAME:'EXERCISE OWNER'}},{properties:{NAME:null}}]})}});const before=JSON.stringify(h.run('db'));
 const found=await h.call('countyFinds','exercise owner');assert.deepEqual([...found].map(x=>[x.kind,x.label]),[['owner','EXERCISE OWNER']]);assert.ok(seen.every(([url,method,body])=>method==='POST'&&!/exercise/i.test(url)&&/EXERCISE/.test(body)));assert.equal(JSON.stringify(h.run('db')),before);
 h.assign('fetch',async()=>{throw Error('down')});assert.equal((await h.call('countyFinds','exercise owner')).length,0)});
test('The county view is centered on the county boundary',()=>{const h=harness(),[[s,w],[n,e]]=h.run('countyBounds'),[[lat,lon]]=h.run('countyView');assert.ok(Math.abs(lat-(s+n)/2)<.001&&Math.abs(lon-(w+e)/2)<.001);
 let fit=null,set=null;const map=y=>({getSize:()=>({x:500,y}),fitBounds:b=>{fit=b},setView:c=>{set=c}});h.call('fitCounty',map(600));assert.deepEqual([...fit[0]],[s,w]);assert.equal(set,null);h.call('fitCounty',map(0));assert.deepEqual([...set],[lat,lon])});
test('Removing only the pin keeps a general location, which is not looked up again on submit',async()=>{const h=harness(),page=fs.readFileSync(require('node:path').join(__dirname,'../index.html'),'utf8');
 assert.match(h.call('placeHTML',{location:'Near Marvel',nopin:'1'}),/name="nopin" value="1"/);assert.match(h.call('placeHTML',{location:'x',lat:37.2,lon:-107.8}),/name="nopin" value=""/);assert.match(page,/nopin:from\.nopin/);
 let looked=0;const form=v=>({v,isConnected:true,find:async()=>{looked++}});h.assign('FormData',class{constructor(f){this.f=f}[Symbol.iterator](){return Object.entries(this.f.v)[Symbol.iterator]()}});
 const kept=await h.call('pinOnce',form({location:'Near Marvel',lat:'',lon:'',nopin:'1'}),{});assert.equal(kept.location,'Near Marvel');assert.equal(kept.lat,null);assert.equal(looked,0);
 await h.call('pinOnce',form({location:'Near Marvel',lat:'',lon:'',nopin:''}),{});assert.equal(looked,1);
 const say=lat=>h.call('changeText',{description:'Record updated',recordChanges:{lat}},null).change;assert.deepEqual([say({before:37.2}),say({after:37.2}),say({before:37.1,after:37.2})],['Map pin removed','Map pin added','Map pin moved']);
 const m=h.call('makeActivity',h.run('db'),{description:'Smoke seen',location:'Near Marvel',lat:null,lon:null,nopin:'1'}),row=m.activities[0];assert.equal(row.general,true);assert.equal(row.location,'Near Marvel');assert.equal(h.call('associateActivity',m,row.id,{location:'Near Marvel',lat:37.2,lon:-107.9}).activities.find(a=>a.id===row.id).general,undefined)});
test('The pin being placed has an × on the map that removes only the pin; pressing the pin itself does not',()=>{const h=harness();let press,opts;h.assign('L',{divIcon:o=>o,marker:(at,o)=>{opts=o;return {on:(name,fn)=>{press=fn}}}});
 h.run("draftPin([37.2,-107.8],'x',()=>({unpin:f=>pinCalls.push(f)}))".replace('pinCalls','(globalThis.pinCalls||=[])'));assert.match(opts.icon.html,/class="pinx"/);
 press({originalEvent:{target:{closest:()=>null}}});assert.equal(h.run('(globalThis.pinCalls||[]).length'),0);press({originalEvent:{target:{closest:()=>({})}}});assert.equal(h.run('pinCalls.join()'),'false')});
test('Password managers are asked to stay out of every box, and the sender’s own details keep phone suggestions',()=>{const h=harness(),box=(type,at={})=>({type,id:'',at,hasAttribute(k){return k in at},getAttribute(k){return at[k]??null},setAttribute(k,v){at[k]=v}});
 const a=box('text',{placeholder:'Address, road, crossing, or place'}),b=box('tel',{autocomplete:'tel'}),c=box('checkbox');for(const x of [a,b,c])h.call('quiet',x);
 assert.equal(a.at.autocomplete,'off');assert.ok('data-1p-ignore' in a.at);assert.doesNotMatch(a.at.placeholder,/address/i);assert.equal(a.at.placeholder.replace(/\u2060/g,''),'Address, road, crossing, or place');assert.equal(b.at.autocomplete,'tel');assert.ok('data-1p-ignore' in b.at);assert.deepEqual(c.at,{});
 const was=a.at.placeholder;h.call('quiet',a);assert.equal(a.at.placeholder,was)});
test('OEM finishes a request on an evacuation zone by answering whether the alert was sent',()=>{const h=harness();as(h,'command');
 let m=h.call('makeActivity',empty(),{kind:'Evacuation zone',status:'Go',description:'Zone',location:'Test place'});const fid=m.activities[0].featureId;h.assign('db',m);
 const ask=(link,to='OEM')=>{as(h,'dispatch');m=h.call('makeActivity',h.run('db'),{description:'Send an alert',type:'Request',to,link});h.assign('db',m);as(h,'command');return m.activities[0].id},row=id=>h.run('db').activities.find(a=>a.id===id),asks=id=>h.call('asksAlert',row(id));
 const one=ask(fid);assert.equal(asks(one),true);assert.equal(asks(ask('')),false);
 as(h,'admin');assert.equal(asks(ask(fid,'Road & Bridge')),true);as(h,'admin');assert.equal(asks(one),false);as(h,'command');
 const n=h.call('setHandled',h.call('markSent',h.run('db'),fid),one,true);assert.ok(n.activities.find(a=>a.id===one).handledAt);assert.ok(h.call('alertSentAt',n.features.find(f=>f.id===fid),n));
 h.assign('db',h.call('markSent',h.run('db'),fid));h.run('db').activities[0].created='2099-01-01T00:00:00.000Z';assert.equal(asks(one),false)});
test('Each status a zone changes to needs its own answer about the alert',()=>{const h=harness();as(h,'command');
 h.assign('db',h.call('makeActivity',empty(),{kind:'Evacuation zone',status:'Planning',description:'Zone',location:'Test place'}));const fid=h.run('db').activities[0].featureId,zone=()=>h.call('feature',fid),needs=()=>h.call('needsAnswer',zone()),to=status=>h.assign('db',h.call('updateFeature',h.run('db'),fid,{status}));
 assert.equal(needs(),false);to('Set');assert.equal(needs(),true);h.assign('db',h.call('markSent',h.run('db'),fid));assert.equal(needs(),false);assert.ok(h.call('alertSentAt',zone()));
 to('Go');assert.equal(needs(),true);assert.ok([...h.call('nextSteps',{f:zone(),root:null,key:fid})].some(x=>x[0]==='Was the LPCAlert sent?'));assert.equal(h.call('alertSentAt',zone()),'');assert.equal(h.call('alertText',zone()),'No alert sent for GO');
 h.assign('db',h.call('makeActivity',h.run('db'),{type:'Update',description:'Crews on scene.',link:fid}));assert.equal(needs(),true);
 h.assign('db',h.call('makeActivity',h.run('db'),{type:'OEM log',description:'No emergency alert needed for GO: Evacuate now.',link:fid,attributes:{logType:'Decision'}}));assert.equal(needs(),false);assert.equal(h.call('alertText',zone()),'No alert needed');
 to('Resolved');assert.equal(zone().active,false);assert.equal(needs(),true);as(h,'dispatch');assert.equal(needs(),false)});
test('The Incident page lists active and closed incidents, and its button sits with the settings on the right',()=>{const h=harness(),page=fs.readFileSync(require('node:path').join(__dirname,'../index.html'),'utf8');as(h,'command');
 let m=h.call('makeActivity',empty(),{type:'OEM log',description:'Test Storm',occurred:'2026-12-01T06:00',attributes:{logType:'Incident start',activation:'Monitor'}});h.assign('db',m);
 h.run("for(const s of ['#inclist','#incform'])document.querySelector(s).querySelectorAll=()=>[];drawIncidents()");const list=h.run("document.querySelector('#inclist').innerHTML");assert.match(list,/Active incidents \(1\)/);assert.match(list,/Test Storm/);assert.match(list,/Close incident/);assert.match(list,/Show its activity/);
 assert.doesNotMatch(page,/\bsimple\(/);assert.match(page,/<div class="right">.*id="incbtn" data-page="incidents" hidden/);assert.doesNotMatch(page.match(/<nav aria-label="Pages">.*?<\/nav>/)[0],/incidents/)});
test('The dashboard shows the same counts as Activity, is OEM’s, names departments, and leaves out caller details',()=>{const h=harness();as(h,'command');
 let m=h.call('makeActivity',empty(),{kind:'Evacuation zone',status:'Go',location:'Exercise Mesa',description:'Leave now',lat:37.3,lon:-107.9});
 m=h.call('makeActivity',m,{kind:'Road closure',status:'Closed',location:'CR 203',description:'<b>Slide</b>'});
 m=h.call('makeActivity',m,{description:'Need sandbags',to:'OEM',message:true,priority:'Urgent',callerName:'Pat Example',callerPhone:'970-555-0100'})||m;h.assign('db',m);
 const d=JSON.parse(h.run('JSON.stringify(boardData())')),n=k=>d.tiles.find(t=>t.k===k).n;
 for(const k of ['evac','roads','incidents','help','support','crew'])assert.equal(n(k),h.run("cards().filter(groups."+k+".test).length"),k);
 assert.equal(d.panels.evac.length,1);assert.match(d.panels.evac[0].tags,/No alert sent for GO/);assert.equal(d.panels.latest.length,h.run('cards().length'));
 const text=JSON.stringify(d);assert.doesNotMatch(text,/Pat Example|555-0100|Assigned to you/);assert.match(source,/E\(r\.title\)/);
 for(const r of ['call','dispatch','admin','viewer']){as(h,r);h.run("page='home';setPage('board')");assert.equal(h.run('page'),'home',r)}});
test('Dashboard lists show whole rows only, and every row gets a turn',()=>{const h=harness(),pages=(a,room)=>JSON.parse(JSON.stringify(h.call('boardPages',a,room)));
 assert.deepEqual(pages([40,40,40],100),[[0,1],[2]]);assert.deepEqual(pages([40,40],100),[[0,1]]);assert.deepEqual(pages([200,40],100),[[0],[1]]);assert.deepEqual(pages([],100),[])});
