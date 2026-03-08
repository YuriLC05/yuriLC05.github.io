const ano=document.getElementById("ano")
if(ano) ano.textContent=new Date().getFullYear()
const prefersDark=window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)").matches
const saved=localStorage.getItem("theme")
const isLight=saved? saved==="light" : !prefersDark
if(isLight) document.documentElement.classList.add("light")
const toggle=document.getElementById("themeToggle")
if(toggle){toggle.onclick=()=>{document.documentElement.classList.toggle("light");localStorage.setItem("theme",document.documentElement.classList.contains("light")?"light":"dark")}}
const projetos=[
  {title:"Conversor de Medidas",desc:"Converte metros em centímetros e milímetros (CLI).",tags:["Python"],repo:"projects/Conversor_Medida.py",demo:"#"},
  {title:"Calculadora de Desconto",desc:"Calcula preço com desconto a partir do percentual (CLI).",tags:["Python"],repo:"projects/Calculadora_Desconto.py",demo:"#"},
  {title:"Analisador de Nome",desc:"Conta caracteres e mostra o nome em maiúsculas (CLI).",tags:["Python"],repo:"projects/Analisador_Nome.py",demo:"#"},
  {title:"Calculo De Idade",desc:"Calcula dias vividos com base na idade (CLI).",tags:["Python"],repo:"projects/Calculo_De_Idade.py",demo:"#"},
  {title:"Reajuste Salarial",desc:"Aplica aumento de 15% sobre o salário (CLI).",tags:["Python"],repo:"projects/Reajuste_Salarial.py",demo:"#"},
  {title:"Par ou Ímpar",desc:"Verifica se um número é par ou ímpar (CLI).",tags:["Python"],repo:"projects/Par_ou_Impar.py",demo:"#"},
  {title:"Maior de Três",desc:"Encontra maior e menor entre três números (CLI).",tags:["Python"],repo:"projects/Maior_de_Tres.py",demo:"#"},
  {title:"Tabuada",desc:"Imprime a tabuada de 1 a 10 do número informado (CLI).",tags:["Python"],repo:"projects/Tabuada.py",demo:"#"},
  {title:"Validador de Senhas",desc:"Valida entrada com senha esperada (CLI).",tags:["Python"],repo:"projects/Validador_de_Senhas.py",demo:"#"},
  {title:"Estatísticas de Array",desc:"Maior, menor e média de uma lista (CLI).",tags:["Python"],repo:"projects/Estatisticas_de_Array.py",demo:"#"},
  {title:"Busca em Lista",desc:"Verifica se um produto está disponível na lista (CLI).",tags:["Python"],repo:"projects/Busca_em_Lista.py",demo:"#"},
  {title:"Sistema de Cadastro",desc:"Cadastro de aluno com média e aprovação (CLI).",tags:["Python"],repo:"projects/Sistema_de_Cadastro.py",demo:"#"}
]
const grid=document.getElementById("grid")
function criaCard(p){
  const el=document.createElement("article")
  el.className="card"
  const tags=p.tags.map(t=>`<span class="tag">${t}</span>`).join("")
  const repo=p.repo&&p.repo!=="#"?`<button class="btn ghost view-code" data-path="${p.repo}" data-title="${p.title}">Código</button>`:""
  const demo=p.demo&&p.demo!=="#"?`<a class="btn primary" target="_blank" href="${p.demo}">Demo</a>`:""
  el.innerHTML=`<h3>${p.title}</h3><p>${p.desc}</p><div class="tags">${tags}</div><div class="actions">${repo}${demo}</div>`
  return el
}
function render(lista){grid.innerHTML=""; lista.forEach(p=>grid.appendChild(criaCard(p)))}
render(projetos)
const busca=document.getElementById("busca")
if(busca){busca.addEventListener("input",()=>{const q=busca.value.toLowerCase().trim(); const f=projetos.filter(p=>p.title.toLowerCase().includes(q)||p.desc.toLowerCase().includes(q)||p.tags.join(" ").toLowerCase().includes(q)); render(f)})}
const modal=document.getElementById("codeModal")
const codeBlock=document.getElementById("codeBlock")
const codeTitle=document.getElementById("codeTitle")
const closeModal=document.getElementById("closeModal")
const copyBtn=document.getElementById("copyCode")
const minimizeBtn=document.getElementById("minimizeModal")
function openCode(path,title){
  codeTitle.textContent=title||"Código"
  codeBlock.textContent="Carregando..."
  if(modal) modal.hidden=false
  fetch(path).then(r=>r.text()).then(t=>{
    const ext = (path.split(".").pop()||"").toLowerCase()
    const map = {py:"python", js:"javascript", ts:"typescript", html:"xml", css:"css", json:"json", java:"java", c:"c", h:"c", cpp:"cpp", hpp:"cpp", rs:"rust", go:"go", sh:"bash"}
    const lang = map[ext] || ""
    codeBlock.className = lang ? `language-${lang}` : ""
    codeBlock.textContent=t
    if(window.hljs){hljs.highlightElement(codeBlock)}
  }).catch(e=>{
    codeBlock.textContent=String(e)
  })
}
if(grid){
  grid.addEventListener("click",e=>{
    const btn=e.target.closest(".view-code")
    if(btn){openCode(btn.dataset.path, btn.dataset.title)}
  })
}
if(closeModal){closeModal.onclick=()=>{if(modal) modal.hidden=true}}
if(modal){modal.addEventListener("click",e=>{if(e.target===modal) modal.hidden=true})}
if(copyBtn){copyBtn.onclick=async()=>{try{await navigator.clipboard.writeText(codeBlock.textContent); copyBtn.textContent="Copiado!"; setTimeout(()=>copyBtn.textContent="Copiar",1200)}catch{}}}
if(minimizeBtn){minimizeBtn.onclick=()=>{document.querySelector(".modal")?.classList.toggle("collapsed")}}
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&modal&&!modal.hidden){modal.hidden=true}})
