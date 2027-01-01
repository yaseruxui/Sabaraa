if(typeof module!=='undefined'){const v=new Function(require('fs').readFileSync(__dirname+'/voice.js','utf8')+';return{NARR5,MOUTH,CW}')();globalThis.NARR5=v.NARR5;globalThis.CW=v.CW}
const RAW=(typeof module!=='undefined')?require('./lines.js'):RAW_LINES;
const est5=x=>{const w=x.replace(/[.،,:؟?!«»]/g,' ').split(/\s+/).filter(Boolean).length;return w*.335+(x.match(/\.\.\./g)||[]).length*.3+(x.replace(/\.\.\./g,'').match(/[،,:.؟?!]/g)||[]).length*.1+.12};
// silent beats that carry a visual (seconds before the line)
const GAP={hook1:.55,pay1:2.3,pay4:.5,pay6:.25,fal6:1.0,egg4:1.5,turn1:2.1,turn2:.5,conf1:.7,conf3:.5,truth1:.7,truth2:.4,truth3:.5,verdict1:.6,verdict2:.4,end2:1.5,end4:.35,end5:.8,bye1:1.4};
const DURX={conf3:3.0};
let T=0;const CLIPS=[],SCENES=[],CI={},cnt={};
for(const [sc,who,text] of RAW){cnt[sc]=(cnt[sc]||0)+1;const id=sc+cnt[sc];const first=cnt[sc]===1;const g=GAP[id]!=null?GAP[id]:first?.38:.14;
 if(first)SCENES.push([CLIPS.length?+(T+(id==='pay1'?1.75:id==='turn1'?1.9:id==='bye1'?1.15:Math.min(.12,g/2))).toFixed(2):0,sc]);
 T+=g;const d=NARR5&&NARR5[id]?NARR5[id]:DURX[id]||est5(text);CI[id]=CLIPS.length;CLIPS.push({id,scene:sc,who,text,at:+T.toFixed(2),a:0,b:+d.toFixed(2)});T+=d}
const DUR=+(T+12.4).toFixed(2);
if(typeof module!=='undefined')module.exports={CW:globalThis.CW,CLIPS,SCENES,DUR,CI};
