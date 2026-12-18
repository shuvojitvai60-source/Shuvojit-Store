// Edit this list to change the sample products shown on the homepage.
// Real file uploads and secure admin publishing will be added in a later phase.
const products = [
  {name:"SHUVOJIT AI",category:"Android",description:"Your personal AI assistant concept.",version:"1.0.0",size:"Demo listing",icon:"✦",color:"blue"},
  {name:"SHUVOJIT EDITOR",category:"Android",description:"A creative video editing app concept.",version:"1.0.0",size:"Demo listing",icon:"▶",color:"red"},
  {name:"AI Writing Toolkit",category:"AI Tools",description:"Explore tools for writing and productivity.",version:"1.0",size:"Demo listing",icon:"✧",color:"blue"},
  {name:"PC Utility Suite",category:"PC Software",description:"A collection of useful desktop utilities.",version:"1.0",size:"Demo listing",icon:"⌘",color:"red"}
];
let activeCategory = "All";
const grid = document.getElementById("appGrid");
const search = document.getElementById("searchInput");
function renderProducts(){
  const term = search.value.trim().toLowerCase();
  const visible = products.filter(p => (activeCategory === "All" || p.category === activeCategory) &&
    (p.name + " " + p.category + " " + p.description).toLowerCase().includes(term));
  grid.innerHTML = visible.map(p => `
    <article class="app-card">
      <div class="app-icon" style="background:${p.color==="red"?"linear-gradient(135deg,#ed4652,#a92e52)":"linear-gradient(135deg,#347ff0,#2452a2)"}">${p.icon}</div>
      <h3>${escapeHTML(p.name)}</h3>
      <p>${escapeHTML(p.description)}</p>
      <div class="meta"><span>${escapeHTML(p.category)}</span><span>v${escapeHTML(p.version)}</span></div>
      <span class="download-btn" title="Demo only — no file is attached">Coming soon</span>
    </article>`).join("");
  document.getElementById("resultCount").textContent = `${visible.length} products`;
  document.getElementById("emptyState").classList.toggle("hidden", visible.length !== 0);
}
function escapeHTML(value){return String(value).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
document.querySelectorAll(".category").forEach(button=>button.addEventListener("click",()=>{
  document.querySelector(".category.active")?.classList.remove("active");
  button.classList.add("active");activeCategory=button.dataset.category;renderProducts();
}));
search.addEventListener("input",renderProducts);
document.getElementById("year").textContent = new Date().getFullYear();
renderProducts();
