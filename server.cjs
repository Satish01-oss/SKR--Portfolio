const http=require('http'),fs=require('fs'),path=require('path');
const root=path.resolve(__dirname),port=Number(process.env.PORT||4173);
const types={'.html':'text/html; charset=utf-8','.css':'text/css','.js':'application/javascript','.json':'application/json','.svg':'image/svg+xml','.webp':'image/webp','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.woff2':'font/woff2','.mp4':'video/mp4','.webm':'video/webm','.ico':'image/x-icon','.xml':'application/xml'};
http.createServer((req,res)=>{
 if(req.method!=='GET'&&req.method!=='HEAD'){
  res.writeHead(503,{'Content-Type':'application/json'});res.end(JSON.stringify({success:false,message:'This is a local portfolio copy. Email delivery is not configured.'}));return;
 }
 let file;try{file=path.resolve(root,'.'+decodeURIComponent(new URL(req.url,'http://localhost').pathname));}catch{res.writeHead(400).end();return;}
 if(file!==root&&!file.startsWith(root+path.sep)){res.writeHead(403).end();return;}
 if(fs.existsSync(file)&&fs.statSync(file).isDirectory())file=path.join(file,'index.html');
 if(!fs.existsSync(file)){console.log('404',req.url);res.writeHead(404).end('Not found');return;}
 res.writeHead(200,{'Content-Type':types[path.extname(file)]||'application/octet-stream','Cache-Control':'no-cache'});
 if(req.method==='HEAD')res.end();else fs.createReadStream(file).pipe(res);
}).on('error',err=>{
 if(err.code==='EADDRINUSE'){console.log(`Port ${port} is already in use. If Portfolio 2 is running, open http://localhost:${port}/en/`);if(process.argv.includes('--open'))require('child_process').spawn('explorer.exe',[`http://localhost:${port}/en/`],{detached:true,stdio:'ignore'}).unref();}
 else{console.error(err.message);process.exitCode=1;}
}).listen(port,'127.0.0.1',()=>{
 console.log(`Portfolio 2: http://localhost:${port}/en/`);
 if(process.argv.includes('--open'))require('child_process').spawn('explorer.exe',[`http://localhost:${port}/en/`],{detached:true,stdio:'ignore'}).unref();
});
