// node shoot.mjs "query" : serves the film, opens it in a private headless Chrome, writes frames to disk
import http from "http"; import fs from "fs"; import os from "os"; import path from "path"; import {spawn} from "child_process";
const q=process.argv[2]||"", root=process.cwd(), dest=process.env.FRAMES||path.join(root,"frames"), mime={".js":"text/javascript",".html":"text/html",".json":"application/json"};
const prof=fs.mkdtempSync(path.join(os.tmpdir(),"ident-")); let ch;
const end=c=>{ch?.kill();setTimeout(()=>{try{fs.rmSync(prof,{recursive:true,force:true})}catch{}process.exit(c)},800)};
const s=http.createServer((r,w)=>{const u=new URL(r.url,"http://x"); if(r.method==="POST"){const b=[];r.on("data",d=>b.push(d)).on("end",()=>{const d=Buffer.concat(b); if(u.pathname==="/log")console.log(d.toString().slice(0,1500)); else{const o=path.join(dest,path.basename(u.searchParams.get("out")));fs.mkdirSync(o,{recursive:true});fs.writeFileSync(path.join(o,String(+u.searchParams.get("f")).padStart(4,"0")+".png"),d)} w.end()});return}
 if(u.pathname==="/done"){w.end();return end(0)} const f=path.join(root,u.pathname==="/"?(process.env.PAGE||"index.html"):path.normalize(u.pathname)); fs.readFile(f,(e,d)=>{if(e){w.statusCode=404;return w.end()} w.setHeader("content-type",mime[path.extname(f)]||"application/octet-stream");w.end(d)})}).listen(0,"127.0.0.1",()=>{
 ch=spawn("C:/Program Files/Google/Chrome/Application/chrome.exe",["--headless=new","--use-angle=d3d11","--enable-gpu","--ignore-gpu-blocklist","--no-first-run","--disable-background-timer-throttling","--user-data-dir="+prof,`http://127.0.0.1:${s.address().port}/?${q}`],{stdio:"ignore"})});
setTimeout(()=>{console.log("TIMEOUT");end(1)},+(process.env.LIMIT||110)*1000);
