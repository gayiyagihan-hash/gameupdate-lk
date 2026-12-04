
// ===== GameUpdate LK - script.js (FIXED + PUBLISH FOR NETLIFY) =====
const DEFAULTS = [
 {id:"cod1",game:"cod",icon:"💥",name:"COD Mobile",title:"Season 11 - Winter Wasteland x Fallout",date:"2026-12-09",status:"CONFIRMED",source:"Official - callofduty.com",details:"Fallout Crossover! Verdansk වල Power Armor, Nuka-Cola bottle caps එකතු කරලා Buy Station එකෙන් Power Armor airdrop ගන්න පුළුවන්. අලුත් Mode එක Bounty Cashout, අලුත් Gun එක LM-S, Tactical Shock Stick.",rewards:"LM-S Gun (Free Battle Pass), Shock Stick, Vault 141 Skins, Legendary Medic - Vault-Tec Field Kit",timeline:"Chapter 1: Dec 10 | Chapter 2: Dec 17 | Chapter 3: Dec 24 | 12 Days of Deals: Dec 22 - Jan 2",tips:"Power Armor එකට caps ඉක්මනින් එකතු කරන්න."},
 {id:"ff1",game:"freefire",icon:"🔥",name:"Free Fire",title:"OB56 - Winterlands Update",date:"2026-12-16",status:"LEAK",source:"Leak - Free Fire Mania / BlueStacks",details:"Garena තාම Official Patch Notes දාලා නෑ. Advance Server එකේ test වුණු දේවල්: අලුත් Character Frey (Crescendo Shield), Bermuda එකේ Snow Castle, Snowy Owl එකෙන් පියාඹන්න පුළුවන්, එක අශ්වයෙක් පිට දෙන්නෙක් යන්න පුළුවන්.",rewards:"Booyah Pass Fruit Frenzy - Melon Ninja / Banana Ninja Bundles",timeline:"Advance Server: Nov 13-26 | Expected Update: Dec 16",tips:"මේවා Leak නිසා වෙනස් වෙන්න පුළුවන්."},
 {id:"coc1",game:"coc",icon:"👑",name:"Clash of Clans",title:"Town Hall 19 + Winter Hunt",date:"2026-11-16",status:"CONFIRMED",source:"Supercell",details:"Clash of Titans Update එකෙන් TH19 ආවා. අලුත් Defenses: Spiky Tower + Firecracker Tower, TH එකෙන්ම defending troops එනවා, Free Guardian Shrine, Heroes cap 115. December එකේ Winter Hunt Season එක.",rewards:"Legendary Equipment + Blizzard Axe, Winter Hunt Scenery - 12 Gifts, Frost Yeti, 6 Hero Skins",timeline:"TH19: Nov 16 | Clan Castle Troops: Dec 1 | Winter Hunt: December පුරා",tips:"Starry Ore save කරගන්න."},
 {id:"pubg1",game:"pubg",icon:"🎯",name:"PUBG",title:"Update 44.2 + Erangel Subzero",date:"2026-12-02",status:"CONFIRMED",source:"Krafton",details:"PUBG PC Update 44.2: PC Dec 2, Console Dec 10. Permanent 5v5 Demolition Mode, Repeating Crossbow. PUBG Mobile Erangel Subzero: Dec 3 ආවා - හිම Erangel, Blizzard, Snowboard.",rewards:"Mk14 Skin (Mission Track), Christmas Skins",timeline:"PC 44.2: Dec 2 | Mobile Subzero: Dec 3 | Console 44.2: Dec 10",tips:"Demolition Mode එකේ 5v5 practice කරන්න."}
];
let data = DEFAULTS.slice();
try{ const s=localStorage.getItem("gulk_data"); if(s){ const p=JSON.parse(s); if(Array.isArray(p)&&p.length) data=p; } }catch(e){ data=DEFAULTS.slice(); }
let currentFilter="all";
function saveData(){ try{ localStorage.setItem("gulk_data",JSON.stringify(data)); localStorage.setItem("gulk_last",new Date().toLocaleString("en-GB")); }catch(e){} }
function daysLeft(d){ if(!d) return ""; const diff=Math.ceil((new Date(d+"T00:00:00")-new Date())/86400000); if(diff<0) return "ආවා ✅"; if(diff===0) return "අද! 🔥"; return "දින "+diff+" ඉතිරියි ⏳"; }
function badgeClass(s){ return (s||"").toUpperCase().indexOf("CONFIRMED")!==-1?"CONFIRMED":"LEAK"; }
function badgeText(s){ if(!s) return "CONFIRMED ✅"; s=s.toUpperCase(); if(s.indexOf("CONFIRMED")!==-1) return "CONFIRMED ✅"; if(s.indexOf("LEAK")!==-1) return "LEAK ⚠️"; return "EXPECTED ⏳"; }
function setFilter(f,btn){ currentFilter=f; document.querySelectorAll(".filters button").forEach(b=>b.classList.remove("active")); if(btn) btn.classList.add("active"); render(); }
function render(){
  const q=(document.getElementById("search")?.value||"").toLowerCase().trim();
  const gamesEl=document.getElementById("games"); if(!gamesEl) return;
  const list=data.filter(x=>(currentFilter==="all"||x.game===currentFilter)&&((x.name+" "+x.title+" "+(x.details||"")).toLowerCase().indexOf(q)!==-1));
  const empty=document.getElementById("empty"); if(empty) empty.style.display=list.length?"none":"block";
  gamesEl.innerHTML=list.map(x=>`<article class="card ${x.game}" onclick="openDetail('${x.id}')"><div class="card-head">${x.icon||"🎮"}</div><div class="card-body"><span class="badge ${badgeClass(x.status)}">${badgeText(x.status)}</span><h3>${x.name}</h3><h4>${x.title}</h4><p class="date">📅 ${x.date} • <span class="count">${daysLeft(x.date)}</span></p><p>${(x.details||"").slice(0,110)}...</p><small>Source: ${x.source||""}</small><button class="btn-detail" onclick="event.stopPropagation();openDetail('${x.id}')">වැඩි විස්තර 👉</button></div></article>`).join("");
  const tr=document.getElementById("trending"); if(tr) tr.innerHTML=data.slice(0,3).map(x=>`<div class="trend-card" onclick="openDetail('${x.id}')"><small>${badgeText(x.status)} • ${x.date}</small><h3>${x.icon||"🎮"} ${x.name}</h3><p>${x.title}</p><b>වැඩි විස්තර →</b></div>`).join("");
  const su=document.getElementById("statUpdates"); if(su) su.textContent=data.length;
  const lu=document.getElementById("lastUpdated"); if(lu) lu.textContent=localStorage.getItem("gulk_last")||"2026-12-04";
}
function openDetail(id){ const x=data.find(d=>d.id===id); if(!x) return; document.getElementById("detailContent").innerHTML=`<div class="detail-hero">${x.icon||"🎮"}</div><span class="badge ${badgeClass(x.status)}">${badgeText(x.status)}</span><h2>${x.name}</h2><h3>${x.title}</h3><p class="date">📅 ${x.date} • ${daysLeft(x.date)}</p><p>Source: ${x.source||""}</p><h3>📌 මොනාද අලුතෙන් හම්බෙන්නේ?</h3><p class="detail-list">${x.details||""}</p><div class="reward-box"><b>🎁 Rewards / Free Items</b><p>${x.rewards||"—"}</p></div><h3>📅 Event Timeline</h3><p>${x.timeline||"—"}</p><div class="tip-box"><b>💡 Tips</b><p>${x.tips||"Official announcement එක බලන්න."}</p></div><br><button class="btn-admin" onclick="closeDetail()">⬅ ආපහු යන්න</button>`; document.getElementById("detailModal").classList.add("open"); }
function closeDetail(){ document.getElementById("detailModal")?.classList.remove("open"); }
function openAdmin(){ document.getElementById("adminModal")?.classList.add("open"); }
function closeAdmin(){ document.getElementById("adminModal")?.classList.remove("open"); }
function checkPin(){ if(document.getElementById("pin").value==="1234"){ document.getElementById("adminLogin").style.display="none"; document.getElementById("adminPanel").style.display="block"; renderManage(); } else { document.getElementById("pinErr").textContent="PIN එක වැරදියි! 1234 ගහන්න"; } }
function renderManage(){ const el=document.getElementById("manageList"); if(!el) return; el.innerHTML=data.map(x=>`<div class="manage-row"><span><b>${x.icon||""} ${x.name}</b><br><small>${x.title} • ${x.date}</small></span><span><button onclick="editUpdate('${x.id}')">✏️ Edit</button><button onclick="delUpdate('${x.id}')">🗑️ Delete</button></span></div>`).join(""); }
function saveUpdate(){
  const editId=document.getElementById("editId").value; const id=editId||("u"+Date.now());
  const game=document.getElementById("fGame").value;
  const icons={freefire:"🔥",coc:"👑",pubg:"🎯",cod:"💥",other:"🎮"}; const names={freefire:"Free Fire",coc:"Clash of Clans",pubg:"PUBG",cod:"COD Mobile",other:"Other Game"};
  const obj={id,game,icon:icons[game]||"🎮",name:names[game]||"Other Game",title:document.getElementById("fTitle").value.trim()||"New Update",date:document.getElementById("fDate").value||"2026-12-09",status:document.getElementById("fStatus").value||"CONFIRMED",source:document.getElementById("fSource").value.trim()||"Admin",details:document.getElementById("fDetails").value.trim()||"විස්තර ඉක්මනින්ම...",rewards:document.getElementById("fRewards").value.trim()||"",timeline:"",tips:""};
  const i=data.findIndex(d=>d.id===id); if(i>=0) data[i]=obj; else data.unshift(obj);
  saveData(); render(); renderManage(); alert("Update එක එකතු වුණා! ✅"); cancelEdit();
}
function editUpdate(id){ const x=data.find(d=>d.id===id); if(!x) return; document.getElementById("editId").value=x.id; document.getElementById("fGame").value=x.game; document.getElementById("fTitle").value=x.title; document.getElementById("fDate").value=x.date; const sel=document.getElementById("fStatus"); if((x.status||"").toUpperCase().indexOf("CONFIRMED")!==-1) sel.value="CONFIRMED ✅"; else if((x.status||"").toUpperCase().indexOf("LEAK")!==-1) sel.value="LEAK ⚠️"; else sel.value="EXPECTED"; document.getElementById("fSource").value=x.source||""; document.getElementById("fDetails").value=x.details||""; document.getElementById("fRewards").value=x.rewards||""; document.getElementById("saveBtn").textContent="💾 වෙනස්කම් Save කරන්න"; }
function cancelEdit(){ const e=document.getElementById("editId"); if(e) e.value=""; const b=document.getElementById("saveBtn"); if(b) b.textContent="➕ Update එක දාන්න"; }
function delUpdate(id){ if(confirm("මේක delete කරන්නද?")){ data=data.filter(d=>d.id!==id); saveData(); render(); renderManage(); } }
function subscribe(){ const v=document.getElementById("email")?.value||""; const m=document.getElementById("newsMsg"); if(m) m.textContent=v.indexOf("@")!==-1?"Subscribed! ✅":"Email එක හරියට ගහන්න 😊"; }
// ===== NEW: 1-Click Publish for Netlify =====
function downloadForNetlify(){
  // දැන් තියෙන data ටිකම DEFAULTS එකට දාලා අලුත් script.js එකක් හදනවා
  const newDefaults = "const DEFAULTS = " + JSON.stringify(data, null, 1) + ";";
  // මේ file එකේම අනිත් code ටික (DEFAULTS එකෙන් පස්සේ තියෙන ටික) අරගෙන, DEFAULTS එක අලුත් එකෙන් replace කරනවා
  // සරල විදිය: මුළු file එකම නැවත හදනවා - මේ function එක තියෙන file එකේ text එක ගන්න බැරි නිසා, data එක JSON විදිහට download කරනවා + උපදෙස් දෙනවා
  // ඒ වෙනුවට මෙතනදී කරන්නේ: data එකත් එක්ක අලුත් script.js එකක් browser එකෙන්ම හදලා download කරන එක
  const full = document.currentScript ? "" : "";
  const header = "// GameUpdate LK - script.js - Netlify Publish Version - " + new Date().toLocaleString("en-GB") + "\n// Admin එකෙන් දාපු අලුත් data ටික මේකේ තියෙනවා. මේ file එක Netlify folder එකට replace කරන්න.\n";
  // window එකේ තියෙන අනිත් functions ටික නැවත ලියන්නේ නැතුව, data එක විතරක් වෙනම file එකක් විදිහටත් දෙනවා - නමුත් පහසුම විදිය:
  // 1) data.json download + 2) මේ script.js එකේ DEFAULTS එක අලුත් data එකෙන් replace කරන්න කියලා user ට කියනවා
  // ඇත්තටම වැඩ කරනම විදිය: fetch() එකෙන් මේ script.js එක ගෙනල්ලා DEFAULTS replace කරලා download කරනවා
  fetch("script.js").then(r=>r.text()).then(oldText=>{
    const start = oldText.indexOf("const DEFAULTS =");
    const end = oldText.indexOf("];", start) + 2;
    if(start===-1){ alert("script.js එක හම්බවුණේ නෑ. VS Code එකේ Live Server එකෙන් open කරලා තියෙනවද බලන්න."); return; }
    const updated = oldText.slice(0,start) + newDefaults + oldText.slice(end);
    const blob = new Blob([updated], {type:"text/javascript"});
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "script.js"; a.click(); URL.revokeObjectURL(a.href);
    const m=document.getElementById("publishMsg"); if(m) m.textContent="✅ අලුත් script.js එක download වුණා! දැන් ඒක Netlify folder එකට replace කරලා ආපහු Netlify එකට drag කරන්න.";
  }).catch(()=>{ alert("Live Server එකෙන් open කරලා නැත්තම් මේක වැඩ කරන්නේ නෑ. VS Code > Open with Live Server කරලා බලන්න."); });
}

// ===== GitHub Auto Publish (Option 2) =====
function getGithubSettings(){
  return {
    user: (document.getElementById("ghUser")?.value || localStorage.getItem("gulk_gh_user") || "").trim(),
    repo: (document.getElementById("ghRepo")?.value || localStorage.getItem("gulk_gh_repo") || "gameupdate-lk").trim(),
    branch: (document.getElementById("ghBranch")?.value || localStorage.getItem("gulk_gh_branch") || "main").trim(),
    token: (document.getElementById("ghToken")?.value || localStorage.getItem("gulk_gh_token") || "").trim()
  };
}
function saveGithubSettings(){
  const s = getGithubSettings();
  if(!s.user || !s.repo || !s.token){ alert("Username, Repo, Token තුනම දාන්න 😊"); return; }
  localStorage.setItem("gulk_gh_user", s.user);
  localStorage.setItem("gulk_gh_repo", s.repo);
  localStorage.setItem("gulk_gh_branch", s.branch);
  localStorage.setItem("gulk_gh_token", s.token);
  const m=document.getElementById("ghMsg"); if(m) m.textContent="✅ GitHub Settings save වුණා! දැන් Publish කරන්න පුළුවන්.";
}
function loadGithubSettings(){
  const u=localStorage.getItem("gulk_gh_user"); if(u && document.getElementById("ghUser")) document.getElementById("ghUser").value=u;
  const r=localStorage.getItem("gulk_gh_repo"); if(r && document.getElementById("ghRepo")) document.getElementById("ghRepo").value=r;
  const b=localStorage.getItem("gulk_gh_branch"); if(b && document.getElementById("ghBranch")) document.getElementById("ghBranch").value=b;
  const t=localStorage.getItem("gulk_gh_token"); if(t && document.getElementById("ghToken")) document.getElementById("ghToken").value=t;
}
async function publishToGithub(){
  const s = getGithubSettings();
  const m = document.getElementById("ghMsg");
  if(!s.user || !s.repo || !s.token){ if(m) m.textContent="❌ මුලින් Username, Repo, Token දාලා Save කරන්න."; return; }
  if(m) m.textContent="⏳ GitHub එකට upload කරනවා... විනාඩි 1ක් ඉන්න...";
  try{
    // 1. දැන් තියෙන script.js එක GitHub එකෙන් ගන්න - SHA එක ඕනේ update කරන්න
    const getUrl = `https://api.github.com/repos/${s.user}/${s.repo}/contents/script.js?ref=${s.branch}`;
    const getRes = await fetch(getUrl, { headers: { Authorization: "Bearer " + s.token, Accept: "application/vnd.github+json" } });
    if(!getRes.ok) throw new Error("Repo එක හම්බවුණේ නෑ. Username / Repo / Token හරියට බලන්න. (" + getRes.status + ")");
    const getJson = await getRes.json();
    // 2. අලුත් script.js content එක හදනවා - දැනට තියෙන file එකේ DEFAULTS එක අලුත් data එකෙන් replace කරලා
    const oldText = atob(getJson.content.replace(/\n/g,""));
    const start = oldText.indexOf("const DEFAULTS =");
    const end = oldText.indexOf("];", start) + 2;
    if(start===-1) throw new Error("GitHub එකේ script.js එකේ DEFAULTS හම්බවුණේ නෑ.");
    const newDefaults = "const DEFAULTS = " + JSON.stringify(data, null, 1) + ";";
    const updated = oldText.slice(0,start) + newDefaults + oldText.slice(end);
    // 3. GitHub එකට PUT කරනවා
    const putRes = await fetch(`https://api.github.com/repos/${s.user}/${s.repo}/contents/script.js`, {
      method: "PUT",
      headers: { Authorization: "Bearer " + s.token, Accept: "application/vnd.github+json", "Content-Type": "application/json" },
      body: JSON.stringify({ message: "Update via GameUpdate LK Admin - " + new Date().toLocaleString("en-GB"), content: btoa(unescape(encodeURIComponent(updated))), sha: getJson.sha, branch: s.branch })
    });
    if(!putRes.ok){ const e=await putRes.json(); throw new Error(e.message || ("Upload failed: "+putRes.status)); }
    saveGithubSettings();
    if(m) m.textContent="✅ GitHub එකට ගියා! Netlify තනියම 1-2 විනාඩියෙන් live කරයි. Netlify site එක refresh කරලා බලන්න.";
  }catch(err){ if(m) m.textContent="❌ "+err.message; }
}
// Admin open වෙද්දී GitHub settings auto load කරන්න
const _oldOpenAdmin = openAdmin;
openAdmin = function(){ _oldOpenAdmin(); setTimeout(loadGithubSettings, 50); };

document.addEventListener("DOMContentLoaded", render);
render();
console.log("GameUpdate LK loaded ✅", data.length);
