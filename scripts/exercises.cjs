// Run from repository root. Build independent, volatile copies of the current UI.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const html=fs.readFileSync('index.html','utf8')
const source=html.split('<script>')[1].split('</script>')[0].replace(/\nboot\(\);\s*$/,'')
const ctx=vm.createContext({localStorage:{getItem:()=>null},structuredClone,console})
const run=s=>vm.runInContext(s,ctx)
run(source)
const {ATTRS,deptForRole,roles,people,roadStatuses,zoneStatuses,facilityStatuses,endsIssue}=
 run('({ATTRS,deptForRole,roles,people,roadStatuses,zoneStatuses,facilityStatuses,endsIssue})')
fs.mkdirSync('exercises',{recursive:true})
for(const key of ['wildfire','flood','mci','watertower']){
 if(process.argv[2]&&key!==process.argv[2])continue
 const m=run('testIncident("'+key+'")'),label='EXERCISE — '+run('testNames.get("'+key+'")')
 ctx.model=m
 run('db=model')
 assert.equal(run('incidentSpans()[0].to'),m.activities[0].created)
 assert.equal(run('db.activities.filter(isOpenTask).length'),2)
 assert(run('validStoredModel(model)'))
 if(key==='watertower'){
  assert(m.activities.length>=300)
  assert.equal(run('db.activities.filter(crewPending).length'),2)
 }else{
 assert(m.activities.length>=200)
 // Hazard type names the drill's own incident, so each drill has one.
 for(const [field,{options}] of Object.entries(ATTRS))if(options&&field!=='hazard')
  for(const v of options)assert(m.activities.some(a=>a.attributes?.[field]?.split(', ').includes(v)),field+v)
 for(const s of [...roadStatuses,...zoneStatuses,...facilityStatuses,...['Assigned','In progress','Monitoring']])assert(m.activities.some(a=>a.description.endsWith('— '+s)),s)
 for(const r of run('operatorRoles')){
  const d=deptForRole[r]
  assert(m.activities.some(a=>a.dept===d&&a.message)&&m.activities.some(a=>a.to===d&&a.handledAt))
 }
 }
 const data=JSON.stringify(JSON.stringify(m)).replaceAll('<','\\u003c')
 const page=html.replace(/<div class="notice" id="exercise">.*?<\/span><\/div>/,'').replaceAll('localStorage','exerciseStorage')
  .replace('<head>',()=>'<head><meta http-equiv="Content-Security-Policy" content="connect-src \'none\'; img-src data: blob:; script-src \'unsafe-inline\'; style-src \'unsafe-inline\'"><script>const exerciseStorage={data:new Map([["lpc-ois-demo-v2",'+data+']]),getItem(k){return this.data.get(k)??null},setItem(k,v){this.data.set(k,v)}}</script>')
  .replace('<body>','<body><div style="text-align:center;font-weight:bold">'+label+' · Fictional · Reload resets this drill</div>')
 assert(page.includes('const exerciseStorage')&&page.includes('Reload resets'))
 fs.writeFileSync('exercises/'+key+'.html',page)
 console.log(key,m.activities.length,m.features.length)
}
