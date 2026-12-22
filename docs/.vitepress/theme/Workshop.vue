<script setup>
import { ref, computed, onMounted } from 'vue'
const query=ref('')
const done=ref([])
const controls=ref([])
const steps=[
  ['Run the greeting','/samples/lab.html#id=hello','Enter your name and press Say hello.'],
  ['Change a binding','/samples/lab.html#id=494','Change the GREET message and run the sample.'],
  ['Compare two implementations','/samples/?mode=both#494','Find the event in the ABAP and JavaScript sources.'],
  ['Create a record','/samples/studio.html?tool=builder','Select Table, add a field, then save and edit a row.'],
  ['Export your project','/docs/guide/getting-started','Download the CAP ZIP. After reviewing the source, run npm install and npm start.']
]
onMounted(async()=>{
  try{const saved=JSON.parse(localStorage.getItem('cap-tutorial'));if(Array.isArray(saved))done.value=saved}catch{}
  try{
    const {catalog}=await (await fetch('/samples/catalog.json')).json()
    const names=[...new Set(catalog.flatMap(x=>x.controls||[]))]
    controls.value=names.sort().map(name=>({name,examples:catalog.filter(x=>x.controls?.includes(name))}))
  }catch{}
})
function save(){try{localStorage.setItem('cap-tutorial',JSON.stringify(done.value))}catch{}}
const filtered=computed(()=>controls.value.filter(c=>c.name.toLowerCase().includes(query.value.toLowerCase())))
</script>
<template>
  <progress :max="steps.length" :value="done.length"/> {{done.length}} of {{steps.length}} steps completed on this device
  <p v-for="([label,url,task],index) in steps" :key="label">
    <input v-model="done" :value="index" type="checkbox" :aria-label="label" @change="save">
    <a :href="url" target="_blank" rel="noopener">{{ label }} ↗</a><br>{{task}}
  </p>
  <h2 id="controls">Find a UI5 control</h2>
  <p>Search the controls found in the initial XML of the published samples. Choose a control for the filtered gallery or a number to inspect its code.</p>
  <input v-model="query" type="search" aria-label="Filter UI5 controls" placeholder="Try Button or Table">
  <p v-if="!controls.length"><a href="/samples/">Open the gallery</a> to browse examples.</p>
  <p v-else-if="!filtered.length">No matching control in this catalog.</p>
  <div class="catalog">
    <p v-for="c in filtered" :key="c.name">
      <a :href="'/samples/?control='+encodeURIComponent(c.name)+'#'+c.examples[0].id">{{c.name}}</a> ({{c.examples.length}})
      <br><a v-for="x in c.examples.slice(0,3)" :key="x.id" :href="'/samples/?mode=js#'+x.id" :title="x.title">{{x.id}} </a>
    </p>
  </div>
</template>
<style scoped>
input[type=search]{border:1px solid var(--vp-c-divider);padding:10px;width:100%;border-radius:8px}
input[type=checkbox]{appearance:auto;margin-right:.6rem;accent-color:var(--vp-c-brand-1)}
progress{accent-color:var(--vp-c-brand-1)}
.catalog{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:8px;overflow-wrap:anywhere}
.catalog p{padding:10px;background:var(--vp-c-bg-soft);border-radius:8px;margin:0}
</style>
