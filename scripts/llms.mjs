import fs from 'node:fs'
import assert from 'node:assert/strict'
const index = ['# cap2UI5','', '> Server-driven UI5 with SAP CAP. Use Stable for npm projects. Next describes development code.','']
const full = [...index]
for (const dir of ['guide','examples','api','reference']) {
  index.push('## '+dir,'')
  for (const file of fs.readdirSync('docs/'+dir).filter(f=>f.endsWith('.md')).sort()) {
    const md = fs.readFileSync('docs/'+dir+'/'+file,'utf8')
    const route = dir+'/'+file.slice(0,-3)
    const link = 'https://cap2ui5.github.io/docs/'+route
    assert(fs.existsSync('docs/.vitepress/dist/'+route+'.html'),route)
    index.push('- ['+(md.match(/^# (.+)/m)?.[1]||route)+']('+link+')')
    full.push(link,'',md,'')
  }
  index.push('')
}
for (const [file,lines] of [['llms.txt',index],['llms-full.txt',full]])
  fs.writeFileSync('docs/.vitepress/dist/'+file,lines.join('\n'))
