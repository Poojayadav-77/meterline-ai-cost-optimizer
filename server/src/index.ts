import express from 'express'; import cors from 'cors'; import {models, dashboard} from './data.js';
const app=express(); app.use(cors()); app.use(express.json());
app.get('/api/health',(_req,res)=>res.json({status:'ok',service:'Meterline API'}));
app.get('/api/dashboard',(_req,res)=>res.json(dashboard));
app.get('/api/models',(_req,res)=>res.json(models));
app.post('/api/calculate',(req,res)=>{const {model,inputTokens,outputTokens}=req.body||{};const m=models.find(x=>x.id===model);if(!m)return res.status(400).json({error:'Unknown model'});if(!Number.isFinite(inputTokens)||!Number.isFinite(outputTokens)||inputTokens<0||outputTokens<0)return res.status(400).json({error:'Token counts must be non-negative numbers'});const inputCost=inputTokens/1_000_000*m.input;const outputCost=outputTokens/1_000_000*m.output;res.json({model:m.name,inputCost,outputCost,totalCost:inputCost+outputCost,currency:'USD'});});
const port=Number(process.env.PORT)||4000;app.listen(port,()=>console.log(`Meterline API listening on ${port}`));
