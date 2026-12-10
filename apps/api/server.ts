import {createServer} from 'node:http';
import type {IncomingMessage,ServerResponse} from 'node:http';
import {readFile} from 'node:fs/promises';
import {resolve} from 'node:path';
import {GameError,LocalGame} from '../../packages/engine/local-game.ts';
const headers={'x-content-type-options':'nosniff','cache-control':'no-store','referrer-policy':'no-referrer','x-frame-options':'DENY','content-security-policy':"default-src 'none'; script-src 'self'; style-src 'self'; connect-src 'self'; img-src 'self'; base-uri 'none'; form-action 'self'; frame-ancestors 'none'"};
const assets:Record<string,{file:string;type:string}>={'/':{file:'index.html',type:'text/html; charset=utf-8'},'/app.js':{file:'app.js',type:'text/javascript; charset=utf-8'},'/style.css':{file:'style.css',type:'text/css; charset=utf-8'}};
function json(res:ServerResponse,status:number,value:unknown){res.writeHead(status,{...headers,'content-type':'application/json; charset=utf-8'});res.end(JSON.stringify(value));}
async function body(req:IncomingMessage){
 let text='',length=0;for await(const chunk of req){length+=Buffer.byteLength(chunk);if(length>20000)throw new GameError('BODY_LIMIT');text+=chunk.toString();}
 try{return JSON.parse(text);}catch{throw new GameError('INVALID_JSON');}
}
export function createLocalServer(game:LocalGame,webRoot:string){
 const server=createServer(async(req,res)=>{
  try{
   const addr=server.address();const port=typeof addr==='object'&&addr?addr.port:0;
   const hosts=['127.0.0.1:'+port,'localhost:'+port];
   if(!req.headers.host||!hosts.includes(req.headers.host))return json(res,403,{error:'INVALID_HOST'});
   const path=req.url??'/';
   if(req.method==='GET'&&Object.hasOwn(assets,path)){
    const asset=assets[path],data=await readFile(resolve(webRoot,asset.file));res.writeHead(200,{...headers,'content-type':asset.type});res.end(data);return;
   }
   if(req.method==='GET'&&path==='/api/game')return json(res,200,game.view());
   if(req.method==='POST'&&path==='/api/action'){
    if(req.headers.origin!=='http://'+req.headers.host||!/^application\/json(?:;|$)/i.test(req.headers['content-type']??''))return json(res,403,{error:'INVALID_ORIGIN_OR_TYPE'});
    const input=await body(req);
    return json(res,200,await game.submit(input));
   }
   return json(res,404,{error:'NOT_FOUND'});
  }catch(e){
   if(res.headersSent){res.end();return;}
   if(e instanceof GameError){const status=['STALE','BUSY'].includes(e.code)?409:e.code==='CALL_LIMIT'?429:e.code==='BODY_LIMIT'?413:400;return json(res,status,{error:e.code});}
   // Do not leak provider response, credentials, filesystem paths or model internals.
   return json(res,502,{error:'ACTION_FAILED'});
  }
 });
 server.requestTimeout=35000;server.headersTimeout=10000;
 return server;
}
