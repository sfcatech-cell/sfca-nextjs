import fs from 'node:fs'
import path from 'node:path'
import {createRequire} from 'node:module'
import {build} from 'vite'
import postcss from 'postcss'
import {renderToString} from 'react-dom/server'
const tmp='tmp/wp-build', dir='delivery/Elementor', assets=dir+'/sfca', base='/wp-content/uploads/sfca'
const write=(p,s)=>fs.writeFileSync(p,s)
for(const d of [tmp,assets,dir+'/sections']) fs.mkdirSync(d,{recursive:true})
fs.cpSync('public',assets,{recursive:true})
const slug=fs.readdirSync('app').find(x=>x.startsWith('equity-'))
const prefix='(globalThis.sfcaPath||"'+base+'")'
write(tmp+'/image.jsx','export default function Image({src,fill,preload,loading,...props}){return <img {...props} src={'+prefix+'+src} loading={preload?"eager":loading||"lazy"} style={fill?{position:"absolute",inset:0,width:"100%",height:"100%",...props.style}:props.style}/>}')
write(tmp+'/parts.jsx',[
"import '../../app/globals.css'",
"import Home from '../../app/page'",
"import Article from '../../app/"+slug+"/page'",
"const [header,main,contact]=Home().props.children",
"const [hero,about,services,why,leadership,team,transactions,events,insights]=main.props.children",
"export const parts={header,hero,about,services,why,leadership,team,transactions,events,insights,contact,article:<Article/>}"].join('\n'))
write(tmp+'/client.jsx',"import {hydrateRoot} from 'react-dom/client'\nimport {parts} from './parts'\nfunction start(){for(const el of document.querySelectorAll('.sfca[data-part]')){if(!el.sfcaRoot && Object.hasOwn(parts,el.dataset.part))el.sfcaRoot=hydrateRoot(el,parts[el.dataset.part])}}\nif(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start()")
for(const server of [true,false]){
await build({configFile:false,publicDir:false,logLevel:'error',resolve:{alias:{'next/image':path.resolve(tmp,'image.jsx')}},
plugins:[{name:'paths',enforce:'pre',transform(code,id){
if(!id.replaceAll('\\','/').includes('/app/')||!id.match(/\.tsx?$/))return
return code.replace('href="/contact/globe.svg"','href={'+prefix+'+"/contact/globe.svg"}')
.replace('"/'+slug+'/"',prefix+'+"/article.html"')
.replace('href="/#home"','href={globalThis.sfcaPath==="."?"/#home":"#home"}')
}}],
css:{modules:{generateScopedName:'sf_[local]_[hash:base64:5]'}},
define:{'process.env.NODE_ENV':'"production"'},
build:{outDir:server?tmp:assets,emptyOutDir:false,cssMinify:false,
lib:{entry:tmp+(server?'/parts.jsx':'/client.jsx'),name:'Springforth',formats:[server?'cjs':'iife'],fileName:()=>server?'parts.cjs':'site.js',cssFileName:'site'},
rollupOptions:{external:server?[/^react($|\/)/]:[]}}})
}
const {parts}=createRequire(import.meta.url)('../'+tmp+'/parts.cjs')
const css=postcss.parse(fs.readFileSync(assets+'/site.css','utf8'))
css.walkRules(rule=>{
 if(rule.parent.name?.endsWith('keyframes'))return
 rule.selectors=rule.selectors.map(s=>s===':root'||s==='body'?'.sfca':s==='html'?'.sfca [id]':s.startsWith('body:')?'body:has(.sfca dialog[open])':'.sfca.sfca '+s)
 if(rule.selector==='.sfca [id]')rule.nodes[0].prop='scroll-margin-top'
})
let fonts=''
for(const name of ['inter','manrope']){
const src='node_modules/@fontsource-variable/'+name+'/'
fs.copyFileSync(src+'files/'+name+'-latin-wght-normal.woff2',assets+'/'+name+'.woff2')
fs.copyFileSync(src+'LICENSE',assets+'/'+name+'-license.txt')
fonts+='@font-face{font-family:"'+name+' Variable";src:url('+name+'.woff2) format("woff2");font-weight:100 900;font-display:swap}\n'
}
write(assets+'/site.css',fonts+'.sfca :where(h1,h2,h3,p,button,a,figure,ul,dl,dd,dt,address,small,input,select,textarea,summary,form,label){all:revert;box-sizing:border-box;color:inherit;font:inherit;letter-spacing:inherit}.sfca img{max-width:100%;height:auto}.elementor-widget-html:has(.sfca[data-part="header"]){position:sticky;top:var(--wp-admin--admin-bar--height,0px);z-index:20}\n'+css)
const doc=(html,root)=>'<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Springforth Capital Advisors</title><body style="margin:0"><script>globalThis.sfcaPath="'+root+'"</script>'+html.replaceAll(base,root)+'</body></html>'
let preview='',i=0
for(const [name,element] of Object.entries(parts)){
if(name==='article')globalThis.sfcaPath='.'
let markup=renderToString(element).replace(/<link[^>]*rel="preload"[^>]*>/g,'')
let html='<div class="sfca" data-part="'+name+'"'+(name==='hero'?' id="main"':'')+'>'+markup+'</div>'
if(['header','article'].includes(name))html='<link rel="stylesheet" href="'+base+'/site.css">'+html
if(['contact','article'].includes(name))html+='<script defer src="'+base+'/site.js"></script>'
if(name==='article'){write(assets+'/article.html',doc(html,'.'));continue}
write(dir+'/sections/'+String(++i).padStart(2,'0')+'-'+name+'.html',html)
preview+='<div class="elementor-widget-html">'+html+'</div>'
}
write(dir+'/Preview.html',doc(preview,'sfca'))
const titles=['Header and navigation','Hero, sectors and statistics','About and growth chart','Services','Why Springforth','Leadership','Team','Selected transactions','Events','Market insights','Contact and footer']
const rows=fs.readdirSync(dir+'/sections').sort().map((file,i)=>{
 const html=fs.readFileSync(dir+'/sections/'+file,'utf8')
 return '<section><button type="button">Copy code</button><b>'+file.slice(0,2)+' &nbsp; '+titles[i]+'</b><details><summary>View HTML</summary><textarea readonly>'+html.replaceAll('&','&amp;').replaceAll('<','&lt;')+'</textarea></details></section>'
}).join('')
write(dir+'/Start.html',`<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Springforth | Elementor setup</title>
<style>body{margin:36px auto;max-width:820px;padding:0 5%;font:16px/1.6 system-ui;color:#122746;background:#f4f7f9}img{width:145px}h1{line-height:1.1}a,summary{color:#145398}section{padding:18px 22px;background:white;margin:10px 0;border-radius:10px;clear:both}button{background:#122746;color:white;border:0;border-radius:6px;padding:12px 16px;float:right;cursor:pointer}summary{cursor:pointer;font-size:14px}textarea{width:100%;height:180px}code{overflow-wrap:anywhere}li{margin-bottom:12px}</style>
<img src="sfca/springforth.webp" alt="Springforth"><h1>Build the homepage in Elementor</h1>
<a href="Preview.html" target="_blank">Preview the complete page ↗</a>
<ol><li>Keep <b>Home 5 (Finance)</b> live. Back up WordPress and note the current homepage setting. Create a blank draft called <b>Springforth New</b>.</li>
<li>In your hosting file manager open the site's <b>wp-content/uploads</b> directory. Upload <b>sfca.zip</b> and extract it there once. Check that <code>/wp-content/uploads/sfca/skyline.webp</code> opens on your domain and <code>/wp-content/uploads/sfca/site.css</code> shows CSS. Avoid a second nested sfca folder. These paths assume WordPress at the domain root. If the path differs, update the base path in the generator and rebuild before installation.</li>
<li>Edit the draft with Elementor. Choose <b>Elementor Canvas</b> in Page Settings to avoid duplicate theme navigation. Add one full-width vertical container. Set width and child widths to 100%, gap, padding and margins to 0 across breakpoints. Keep overflow visible for sticky navigation.</li>
<li>Add an <b>HTML</b> widget. Copy 01 below into <b>Content → HTML Code</b>. Add another HTML widget below it for 02. Continue through 11 in the same container. Use each once. Widget 01 loads the shared styles and 11 starts the interactions. If copying fails, select the displayed code and press Ctrl+C.</li></ol>
${rows}
<h2>Check before switching</h2><p>Save the draft and use Preview Changes in a new tab. Verify the logo, menu, sector details, services, team photos, transactions, gallery and article on a phone and desktop. The article links back to the domain homepage, which will still show the old site until you switch. The contact form opens an email draft. Check the recipient and send a test manually. If controls fail, verify that WordPress retained the script in 11 and that site.js loads.</p>
<p>Publish the new page when ready. In WordPress go to Settings → Reading, choose a static homepage, select Springforth New and save. Keep the posts page unchanged. Clear page caches and check the public site signed out. To roll back, restore the previous homepage setting.</p>
<p>For future changes edit the source in app/ and public/ and run <code>node scripts/elementor.mjs</code> in the project. Replace the shared assets and refresh the widgets together. The script expects the generated markup, so hand edits in Elementor may be overwritten on load.</p>
<script>document.querySelectorAll('button').forEach(btn=>btn.onclick=async()=>{const box=btn.parentNode.querySelector('textarea');try{await navigator.clipboard.writeText(box.value);btn.textContent='Copied ✓'}catch{box.parentNode.open=true;box.select();btn.textContent='Press Ctrl+C'}})</script></html>`)

