// Only complete, synchronous examples using the browser client subset.
export function examples(){
  for(const block of document.querySelectorAll('.vp-doc div.language-js, .vp-doc div.language-ts')){
    const code=block.querySelector('pre code')?.textContent
    if(!code || block.nextElementSibling?.classList.contains('try-code') ||
      !/import\s*\{\s*defineApp\s*\}\s*from/.test(code) ||
      !/defineApp\s*\(/.test(code) || !code.includes('client.view_display(') ||
      /async |@sap\/|\.\.\.|\bt\.table/.test(code))continue
    const tools=document.createElement('div')
    tools.className='try-code'
    const link=document.createElement('a')
    link.href='/samples/lab.html#'+new URLSearchParams({code,lang:block.classList.contains('language-ts')?'ts':'js'})
    link.target='_blank';link.rel='noopener';link.textContent='Open in playground ↗'
    const run=document.createElement('button')
    run.textContent='Run example'
    run.onclick=()=>{
      const current=tools.querySelector('iframe')
      if(current){current.remove();run.textContent='Run example';return}
      const frame=document.createElement('iframe')
      frame.title='Interactive UI5 example'
      frame.src=link.href
      frame.onload=()=>frame.contentWindow.postMessage({example:code},location.origin)
      tools.append(frame);run.textContent='Close example'
    }
    tools.append(run,link)
    block.after(tools)
  }
}
