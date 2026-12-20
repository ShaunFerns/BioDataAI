export function context(scenario, stageId, notebook, question) {
 const stage=scenario.stages.find(s=>s.id===stageId);
 if(!stage) throw Error("Unknown stage");
 if(typeof notebook!=="string"||typeof question!=="string"||question.length>4000||notebook.length>8000) throw Error("Invalid input");
 return {stage, evidence:scenario.evidence.filter(e=>stage.evidence.includes(e.id)),notebook,question};
}
export function validateReply(reply,ctx){
 if(!reply||typeof reply.message!=="string"||!Array.isArray(reply.evidence_ids)||reply.evidence_ids.some(id=>!ctx.evidence.some(e=>e.id===id))) throw Error("Invalid mentor response");
 return {message:reply.message,evidence_ids:reply.evidence_ids};
}
