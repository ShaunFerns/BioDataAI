import http from "node:http";
import {readFile} from "node:fs/promises";
import {context} from "./engine.mjs";
import {mentor} from "./mentor.mjs";
const scenario=JSON.parse(await readFile(new URL("./scenarios/demo.json",import.meta.url)));
const page=await readFile(new URL("./index.html",import.meta.url));
http.createServer(async(req,res)=>{
 try{
 if(req.method==="GET"&&req.url==="/"){res.setHeader("Content-Type","text/html; charset=utf-8");return res.end(page);}
 res.setHeader("Content-Type","application/json");
 if(req.method==="GET"&&req.url==="/scenario")return res.end(JSON.stringify(scenario));
 if(req.method==="POST"&&req.url==="/mentor"){
 let body="";for await(const chunk of req){body+=chunk;if(body.length>20000)throw Error("Request too large");}
 const {stage,notebook,question}=JSON.parse(body);
 return res.end(JSON.stringify(await mentor(context(scenario,stage,notebook,question))));
 }
 res.statusCode=404;res.end("{}");
 }catch(e){res.statusCode=400;res.end(JSON.stringify({error:e.message}));}
}).listen(3000,"127.0.0.1");
