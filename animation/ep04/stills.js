// Test stills: node stills.js <ep04 dir> <outDir>  (needs puppeteer-core + chrome-headless-shell paths set below)
const p=require('/tmp/pptr/node_modules/puppeteer-core');const path=require('path');
const tl=require(path.resolve(process.argv[2],'timeline.js'));const AT=id=>tl.CLIPS[tl.CI[id]].at,END=id=>{const c=tl.CLIPS[tl.CI[id]];return c.at+c.b-c.a};const mid=(id,f=0.6)=>AT(id)+(END(id)-AT(id))*f;
const shots=[['hook 0.3',0.3],['hook 1.9',1.9],['hook 2.9',2.9],['hook 3.8',3.8],['h3',mid('h3')],['i1',mid('i1',0.3)],['i1b',mid('i1',0.8)],['i2',mid('i2')],['title',END('i2')+1.2],
['s1',mid('s1')],['s2',mid('s2')],['s3',mid('s3')],['s4',END('s4')-0.05],['s5',mid('s5',0.9)],['w1',mid('w1')],['w2',mid('w2',0.9)],['w3',mid('w3',0.9)],['w4a',mid('w4',0.3)],['w4b',mid('w4',0.7)],['w4c',END('w4')-0.1],
['a1',mid('a1')],['a2',mid('a2',0.9)],['a3a',mid('a3',0.4)],['a3b',mid('a3',0.9)],['a4',mid('a4')],['a5',mid('a5',0.95)],['m1',mid('m1')],['m2',mid('m2',0.85)],['m3',mid('m3',0.8)],['m4',mid('m4',0.95)],
['t1',mid('t1')],['t2',mid('t2',0.8)],['t3',mid('t3',0.9)],['t4',mid('t4',0.5)],['t5',mid('t5')],['t6',mid('t6',0.9)],['t7',mid('t7')],['k0',mid('k0')],['k1',mid('k1',0.8)],['k2',mid('k2',0.8)],['k3',mid('k3',0.8)],['k4',mid('k4',0.8)],
['n1',mid('n1')],['n2',mid('n2')],['n3',mid('n3',0.8)],['n4a',AT('n4')-0.1],['n4b',mid('n4',0.9)],['n5',mid('n5')],['n6',mid('n6')],['end',tl.DUR-3]];
(async()=>{const b=await p.launch({executablePath:'/tmp/chr/chrome-headless-shell-linux64/chrome-headless-shell',args:['--no-sandbox','--allow-file-access-from-files']});const pg=await b.newPage();pg.on('pageerror',e=>console.log('PAGEERR',e.message));await pg.setViewport({width:1920,height:1080});await pg.goto('file://'+path.resolve(process.argv[2],'ep04.html')+'?render',{waitUntil:'load'});await pg.evaluate(()=>document.fonts.ready);
const out=process.argv[3];require('fs').mkdirSync(out,{recursive:true});
for(const [n,t] of shots){try{await pg.evaluate(t=>render(t),t)}catch(e){console.log('ERR',n,e.message.split('\n')[0]);continue}await pg.screenshot({path:`${out}/${String(shots.findIndex(s=>s[0]==n)).padStart(2,'0')}_${n.replace(/ /g,'_')}.jpg`,type:'jpeg',quality:80})}
await b.close()})()
