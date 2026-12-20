import test from "node:test";import assert from "node:assert/strict";import {context,validateReply} from "./engine.mjs";
const s={stages:[{id:"a",evidence:["E1"]}],evidence:[{id:"E1"},{id:"E2"}]};
test("stage limits evidence",()=>assert.deepEqual(context(s,"a","","").evidence,[{id:"E1"}]));
test("unknown evidence rejected",()=>assert.throws(()=>validateReply({message:"x",evidence_ids:["E2"]},context(s,"a","",""))));
test("unknown stage rejected",()=>assert.throws(()=>context(s,"b","","")));
