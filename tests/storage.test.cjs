const { test } = require('node:test');
const assert = require('node:assert/strict');
const ts = require('typescript');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
function load(file, extras = {}) {
 const source=ts.transpileModule(fs.readFileSync(path.join(__dirname,'../src/lib',file),'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2020}}).outputText;
 const exports={}; vm.runInNewContext(source,{exports,require:name=>{assert.equal(name,'./constants');return load('constants.ts');},...extras});return exports;
}
test('workspace reset removes app data while preserving unrelated browser data',()=>{
 const keys=['devos_folders','devos_notes','devos_stickies','devos_activities'];const data=new Map([...keys,'theme','other-app-token'].map(key=>[key,'saved']));
 const storage=load('storage.ts',{window:{},localStorage:{removeItem:key=>data.delete(key)}});storage.clearStorage();
 assert.deepEqual([...data.keys()],['theme','other-app-token']);
});
test('workspace reset is safe during server rendering',()=>{ assert.doesNotThrow(()=>load('storage.ts').clearStorage()); });
