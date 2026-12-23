// Extract signatures from declarations without loading code from either checkout.
import fs from 'node:fs'
import path from 'node:path'
import ts from 'typescript'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
const pages = []
for (const [channel, dir] of [['Stable', process.env.CAP2UI5_DIR], ['Next', process.env.CAP2UI5_NEXT_DIR]]) {
  if (!dir) {
    if (process.env.CI) throw Error('Missing checkout for '+channel)
    continue
  }
  const read = file => fs.readFileSync(path.join(dir, 'plugin', file),'utf8')
  const pkg = JSON.parse(read('package.json'))
  const sha = execFileSync('git',['-C',dir,'rev-parse','HEAD'],{encoding:'utf8'}).trim()
  const pin = pkg.dependencies['@abap2ui5/node-runtime']
  if (channel === 'Stable') {
    assert.equal(pkg.version,'0.11.0')
    assert.equal(pin,'1.152.0')
  }
  const source = ts.createSourceFile('index.d.ts', read('index.d.ts'), ts.ScriptTarget.Latest, true)
  assert.equal(source.parseDiagnostics.length,0)
  const client = source.statements.find(s=>ts.isInterfaceDeclaration(s) && s.name.text==='Client')
  const methods = client.members.filter(ts.isMethodSignature)
  for(const name of ['_bind','_event','view_display','check_on_navigated'])
    assert(methods.some(m=>m.name.getText()===name),channel+' missing '+name)
  const exported=source.statements.filter(s=>s.modifiers?.some(m=>m.kind===ts.SyntaxKind.ExportKeyword) && s.name)
  const signatures=exported.map(s=>{
    const name=s.name.getText()
    const line=source.getLineAndCharacterOfPosition(s.getStart()).line+1
    const entries=name==='Client'?methods.map(m=>'#### '+m.name.getText()+'\n\n```ts\n'+m.getText()+'\n```').join('\n\n'):'```ts\n'+s.getText()+'\n```'
    return '### '+name+'\n\n[Declaration](https://github.com/cap2UI5/cap2UI5/blob/'+sha+'/plugin/index.d.ts#L'+line+')\n\n'+entries
  })
  const section = channel==='Next' ? 'Development snapshot. Use a source checkout. Package names and versions can change before publication.' : 'Published plugin '+pkg.version+'.'
  const root = 'https://github.com/cap2UI5/cap2UI5/blob/'+sha
  pages.push('## '+channel+'\n\n'+section+' [Source '+sha.slice(0,7)+']('+root+'/plugin/index.d.ts) · Runtime '+pin+
    '\n\n[Plugin guide]('+root+'/plugin/README.md) · [Changes]('+root+'/plugin/CHANGELOG.md)\n\n'+
    signatures.join('\n\n'))
}
fs.writeFileSync('docs/api/generated.md','# Plugin API signatures\n\n'+(pages.join('\n\n')||'Set CAP2UI5_DIR and CAP2UI5_NEXT_DIR to generate the reference.'))
