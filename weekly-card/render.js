// Render the weekly card: node render.js <data.json> <out.png> <fontsDir> <photosDir> [template.html]
// photosDir holds <asset-id>.jpg files downloaded from the design system's Website photos (not committed).
const {chromium}=require('playwright'); const fs=require('fs'); const path=require('path');
(async()=>{
  const [dataPath,out,fontsDir,photosDir]=process.argv.slice(2);
  const work=path.join(path.dirname(path.resolve(out)),'.card-build'); fs.mkdirSync(path.join(work,'fonts'),{recursive:true});
  fs.mkdirSync(path.join(work,'photos'),{recursive:true});
  if(photosDir) for(const f of fs.readdirSync(photosDir)) fs.copyFileSync(path.join(photosDir,f), path.join(work,'photos',f));
  for(const f of fs.readdirSync(fontsDir)) fs.copyFileSync(path.join(fontsDir,f), path.join(work,'fonts',f));
  const tpl=process.argv[6]||path.join(__dirname,'card.html'); const html=fs.readFileSync(tpl,'utf8').replace('<script>','<script>window.CARD='+fs.readFileSync(dataPath,'utf8')+';</script><script>');
  fs.writeFileSync(path.join(work,'card.html'),html);
  const b=await chromium.launch(); const p=await b.newPage({viewport:{width:1080,height:1350},deviceScaleFactor:1});
  const errs=[]; p.on('pageerror',e=>errs.push(e.message));
  await p.goto('file://'+path.join(work,'card.html')); await p.evaluate(()=>document.fonts.ready); await p.waitForTimeout(300);
  const fit=await p.evaluate(()=>({bottom:Math.round(document.getElementById('content').lastElementChild.getBoundingClientRect().bottom), imgs:[...document.images].every(i=>i.complete&&i.naturalWidth>0), fonts:document.fonts.check('500 40px "Big Caslon"')&&document.fonts.check('300 20px "Museo Sans"')}));
  await p.screenshot({path:out,clip:{x:0,y:0,width:1080,height:1350}});
  console.log(JSON.stringify({errs,fit})); await b.close();
})();
