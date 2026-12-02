const assert=require('node:assert/strict');
const {prepareSearch,searchPrepared,searchFile}=require('../skills/pdb-workbench/scripts/search.cjs');
let parses=0,extracts=0;
const reader={parsePdb:()=>{parses++;return {type:'test',records:[],name:Buffer.from('書名')}},requireTextFormat(){},extract:()=>{extracts++;return Buffer.from('第一章\n一二三\n第二章\n一二四')},decode:b=>Buffer.from(b).toString()};
const bytes=Buffer.from('sample'),prepared=prepareSearch(reader,bytes,'sample');
const first=searchPrepared(prepared,'一二三'),second=searchPrepared(prepared,'一二四');
assert.equal(parses,1);assert.equal(extracts,1);assert.equal(first[0].snippet,'一二三');assert.equal(second[0].snippet,'一二四');
assert.deepEqual(first,searchFile(reader,bytes,'sample','一二三'));
console.log('Search preparation: 5 passed');
