import {copyFile,mkdir,readFile,rm,writeFile} from 'node:fs/promises';
const controls=['registration-compare','density-wedge','crop-mask'];
const sha=process.env.GITHUB_SHA??null;
if(sha!==null&&!/^[0-9a-f]{40}$/.test(sha))throw new Error('Invalid source revision');
const {version}=JSON.parse(await readFile('package.json','utf8'));
await rm('dist',{recursive:true,force:true});
await mkdir('dist/docs',{recursive:true});
for(const f of ['index.html','gallery.css','halation-bench-ui.js','LICENSE','NOTICE','README.md','ACCESSIBILITY.md','CHANGELOG.md','CONTRIBUTING.md','SECURITY.md','RELEASE.md','llm.txt','llms.txt','docs/API.md','docs/ARCHITECTURE.md','docs/VERIFICATION.md','docs/hero.svg'])await copyFile(f,'dist/'+f);
for(const d of controls){
  await mkdir('dist/'+d);
  for(const f of ['index.html',d+'.js','README.md','LICENSE'])await copyFile(d+'/'+f,'dist/'+d+'/'+f);
}
const guides=['AUTHORS.md','MAINTAINERS.md','PRIVACY.md','DISCLAIMER.md','QUICKSTART.md','COMPATIBILITY.md','SUPPORT.md','CODE_OF_CONDUCT.md',
 'docs/README.md','docs/ASSET_PIPELINE.md','docs/DEPENDENCY_POLICY.md','docs/DESIGN_SYSTEM.md','docs/INTEGRATION.md',
 'docs/PROJECT-CHECKLIST.md','docs/PROOF-CALCULATIONS.md','docs/TROUBLESHOOTING.md'];
for(const doc of guides) await copyFile(doc,'dist/'+doc);
await mkdir('dist/examples/proof-ticket',{recursive:true});
for(const file of ['index.html','ticket.css','ticket.js']) await copyFile('examples/proof-ticket/'+file,'dist/examples/proof-ticket/'+file);
await writeFile('dist/.nojekyll','');
await writeFile('dist/version.json',JSON.stringify({version,sha})+'\n');
