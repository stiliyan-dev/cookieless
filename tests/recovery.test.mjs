import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const root=new URL('../',import.meta.url).pathname.replace(/^\/(\w:)/,'$1');
const background=fs.readFileSync(root+'/background.js','utf8');
test('Cookieless candidate never hides page controls before runtime verification',()=>{
  const context=vm.createContext({});
  vm.runInContext(fs.readFileSync(root+'/rules.js','utf8')+'\nglobalThis.rules=CookielessRules;',context);
  for(const mode of ['balanced','visual_only','strict_reject'])assert.equal(context.rules.buildEarlyHideCss(mode),'');
});
test('Cookieless candidate disables pre-existing CMP network blocking for every browsing mode',async()=>{
  const source=background.slice(background.indexOf('async function syncRulesetState('),background.indexOf('async function syncSiteAllowRules('));
  for(const mode of ['balanced','visual_only','strict_reject']){
    const calls=[];
    const context=vm.createContext({CookielessRules:{dnrRulesetId:'consent_network'},chrome:{declarativeNetRequest:{
      getEnabledRulesets:async()=>['consent_network'],updateEnabledRulesets:async value=>calls.push(value)
    }}});
    vm.runInContext(source,context);await context.syncRulesetState(mode);
    assert.equal(calls.length,1);assert.deepEqual([...calls[0].disableRulesetIds],['consent_network']);assert.equal(calls[0].enableRulesetIds.length,0);
  }
});
async function toggle(recovery){
  const source=background.slice(background.indexOf('async function toggleSiteForActiveTab('),background.indexOf('async function getReportConsentState('));
  const changes=[],messages=[];
  const context=vm.createContext({getActiveTab:async()=>({id:42,url:'https://fixture.invalid/'}),
    CookielessPowerTools:{getHostnameFromUrl:value=>new URL(value).hostname},
    CookielessStorage:{getState:async()=>({siteOverrides:{}}),isSiteEnabled:()=>true,toggleSite:async(...value)=>changes.push(value),clearSiteOutcome:async()=>{}},
    clearCookiePolicyForHost:async()=>{},applyRuntimeState:async()=>{},refreshBadgeForTab:async()=>{},
    chrome:{tabs:{reload:async()=>{throw Error('Reload would discard the draft');},sendMessage:async(...value)=>{messages.push(value);return recovery;}}}
  });
  vm.runInContext(source,context);return {result:await context.toggleSiteForActiveTab({enabled:false}),changes,messages};
}
test('Cookieless candidate pauses through a recovery message without reloading the tab',async()=>{
  const {result,changes,messages}=await toggle({ok:true,pageEnabled:false});
  assert.equal(result.ok,true);assert.equal(result.reloading,false);assert.equal(changes[0][1],false);
  assert.equal(messages[0][0],42);assert.equal(messages[0][1].type,'cookieless-pause');
});
test('Cookieless candidate reports that an older tab may need a manual reload instead of falsely claiming restoration',async()=>{
  const {result}=await toggle(null);assert.equal(result.reloading,false);assert.match(result.message,/older tab.*reload/i);
});
test('Cookieless candidate has network rules disabled in its install-time manifest',()=>{
  const manifest=JSON.parse(fs.readFileSync(root+'/manifest.json','utf8'));
  assert.ok(manifest.declarative_net_request.rule_resources.every(rule=>rule.enabled===false));
});
