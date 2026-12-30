// ── Sauvegarde ─────────────────────────────────────────────
// Dans Claude : base de données de la page (synchronisée entre appareils).
// Hors de Claude (fichier ouvert seul) : mémoire de ce navigateur uniquement.
function ouvrirStore(cle, cols, peindre){
  const D={},attente={},enCours={},recu=new Set();cols.forEach(c=>D[c]={});
  const S={D,pret:false,mode:'attente',msg:'Chargement de tes données…',erreur:''};
  const change=()=>peindre();
  const horsClaude=!(window.claude&&window.claude.use);
  if(horsClaude){
    S.mode='local';S.pret=true;S.msg='';
    try{const s=JSON.parse(localStorage.getItem(cle)||'{}');cols.forEach(c=>Object.assign(D[c],s[c]||{}))}catch{}
    const garder=()=>{try{localStorage.setItem(cle,JSON.stringify(D))}catch{S.erreur='Ce navigateur refuse d’enregistrer.'}};
    S.put=(c,id,o)=>{D[c][id]=structuredClone(o);garder();change()};
    S.del=(c,id)=>{delete D[c][id];garder();change()};
    queueMicrotask(change);return S;
  }
  let db=null;
  const pousser=async p=>{
    if(enCours[p])return;enCours[p]=true;
    while(p in attente){
      const v=attente[p];
      try{v===null?await db.doc(p).delete():await db.doc(p).set(v);S.erreur='';}
      catch(e){
        if(e&&e.code==='unavailable'&&!(enCours[p]==='bis')){enCours[p]='bis';await new Promise(r=>setTimeout(r,900+Math.random()*900));continue}
        S.erreur=e&&e.code==='invalid_argument'?'Tu n’as pas le droit de modifier ici. Demande un accès Éditeur.':'Pas enregistré : vérifie ta connexion, puis réessaie.';
        if(attente[p]===v)delete attente[p];change();break}
      if(attente[p]===v)delete attente[p];
    }
    delete enCours[p];
  };
  S.put=(c,id,o)=>{if(!S.pret)return;const v=JSON.parse(JSON.stringify(o));D[c][id]=v;attente[c+'/'+id]=v;pousser(c+'/'+id);change()};
  S.del=(c,id)=>{if(!S.pret)return;delete D[c][id];attente[c+'/'+id]=null;pousser(c+'/'+id);change()};
  const minuteur=setTimeout(()=>{if(!S.pret){S.msg='Tes données mettent du temps à arriver. Vérifie ta connexion.';change()}},10000);
  window.claude.use('db').then(d=>{
    if(!d){clearTimeout(minuteur);S.mode='absent';S.msg='Tes données ne sont pas accessibles ici. Ouvre la page en étant connecté à ton compte Claude.';change();return}
    db=d;S.mode='claude';
    cols.forEach(c=>db.collection(c).limit(1000).onSnapshot(s=>{
      const n={};s.docs.forEach(x=>{n[x.id]=JSON.parse(JSON.stringify(x.data()))});
      for(const p in attente){const[a,b]=p.split('/');if(a===c){if(attente[p]===null)delete n[b];else n[b]=attente[p]}}
      D[c]=n;if(!s.metadata.fromCache)recu.add(c);
      if(!S.pret&&recu.size===cols.length){S.pret=true;S.msg='';clearTimeout(minuteur)}
      change();
    },e=>{clearTimeout(minuteur);S.erreur='La connexion aux données est coupée. Recharge la page.';if(!S.pret)S.msg=S.erreur;change()}));
  }).catch(()=>{S.mode='absent';S.msg='Tes données ne sont pas accessibles pour le moment.';change()});
  return S;
}
// ── Outils ────────────────────────────────────────────────
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const nb=v=>{const n=parseFloat(String(v??'').replace(/[\s\u202f\u00a0€]/g,'').replace(',','.'));return isFinite(n)?n:0};
const r2=n=>Math.round((n+Number.EPSILON)*100)/100;
const eur=n=>{n=r2(n||0);if(Object.is(n,-0))n=0;return new Intl.NumberFormat('fr-FR',{style:'currency',currency:'EUR',minimumFractionDigits:Number.isInteger(n)?0:2}).format(n)};
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const jour=s=>{const[a,m,j]=s.split('-').map(Number);return new Date(a,m-1,j||1)};
const auj=()=>iso(new Date());
// ── Graphiques ────────────────────────────────────────────
// Une page déclare <div data-g="id"></div> et range la config dans G[id] ; dessiner() trace tout.
// type 'colonnes' : series [{nom,coul,v[]}] ; type 'courbe' : une série cumulée + ligne repère {nom,val}.
const G={};const gF=(g,v)=>g.f?g.f(v):eur(v);
const joli=m=>{if(m<=0)return 100;const p=10**Math.floor(Math.log10(m));return [1,1.5,2,3,4,5,6,8,10].map(k=>k*p).find(k=>k>=m)};
function dessiner(){
  $$('[data-g]').forEach(el=>{
    const g=G[el.dataset.g];if(!g)return;const W=Math.max(260,el.clientWidth),H=g.h||190,gx=8,gd=8,ht=22,bas=24,n=g.labels.length;
    const max=joli(Math.max(...g.series.flatMap(s=>s.v.map(v=>v??0)),g.repere?g.repere.val*1.12:0)),y=v=>ht+(H-ht-bas)*(1-Math.max(0,v)/max),pas=(W-gx-gd)/n,cx=i=>gx+pas*(i+.5);
    const colle=f=>g.type==='colonnes'&&g.repere&&Math.abs(y(max*f)-y(g.repere.val))<16;
    let s=[0,.5,1].filter(f=>!colle(f)).map(f=>`<line x1="${gx}" x2="${W-gd}" y1="${y(max*f)}" y2="${y(max*f)}" class="gr"/><text x="${gx}" y="${y(max*f)-4}" class="ax">${f?esc(gF(g,max*f)):''}</text>`).join('');
    if(g.type==='colonnes'){
      const k=g.series.length,l=Math.min(24,(pas*.62-2*(k-1))/k),tot=l*k+2*(k-1);
      g.series.forEach((se,j)=>se.v.forEach((v,i)=>{if(!v||v<0)return;const x=cx(i)-tot/2+j*(l+2),t=y(v),b=y(0),r=Math.min(4,l/2,b-t);s+=`<path d="M${x},${b}V${t+r}Q${x},${t} ${x+r},${t}H${x+l-r}Q${x+l},${t} ${x+l},${t+r}V${b}Z" style="fill:var(${se.coul})" data-i="${i}"/>`}));
      if(g.repere)s+=`<line x1="${gx}" x2="${W-gd}" y1="${y(g.repere.val)}" y2="${y(g.repere.val)}" class="rep-l"/>`;
      else if(k===1){const i=g.series[0].v.length-1,v=g.series[0].v[i];if(v>0)s+=`<text x="${cx(i)}" y="${y(v)-6}" text-anchor="middle" class="et">${esc(gF(g,Math.round(v)))}</text>`}
    }else{
      const se=g.series[0],P=se.v.map((v,i)=>v==null?null:[cx(i),y(v)]).filter(Boolean);
      if(P.length){const d=P.map((p,i)=>(i?'L':'M')+p[0].toFixed(1)+','+p[1].toFixed(1)).join('');s+=`<path d="${d}L${P.at(-1)[0]},${y(0)}L${P[0][0]},${y(0)}Z" style="fill:var(${se.coul});opacity:.1"/>`;
      if(g.repere)s+=`<line x1="${gx}" x2="${W-gd}" y1="${y(g.repere.val)}" y2="${y(g.repere.val)}" class="rep-l"/><text x="${W-gd}" y="${y(g.repere.val)-5}" text-anchor="end" class="et">${esc(g.repere.nom)} ${esc(gF(g,g.repere.val))}</text>`;
      s+=`<path d="${d}" style="fill:none;stroke:var(${se.coul});stroke-width:2;stroke-linejoin:round;stroke-linecap:round"/><circle cx="${P.at(-1)[0]}" cy="${P.at(-1)[1]}" r="5" style="fill:var(${se.coul});stroke:var(--bg);stroke-width:2"/>`}
    }
    const saut=Math.ceil(n/Math.floor(W/(g.type==='courbe'?34:44)));
    g.labels.forEach((t,i)=>{if((g.type==='courbe'?i%saut===0:(n-1-i)%saut===0))s+=`<text x="${cx(i)}" y="${H-6}" text-anchor="middle" class="ax">${esc(t)}</text>`});
    s+=`<line class="cur" x1="0" x2="0" y1="${ht}" y2="${H-bas}" visibility="hidden"/>`;
    el.innerHTML=(g.type==='colonnes'&&g.repere?`<div class="lg"><span><i class="tir"></i>${esc(g.repere.nom)} ${esc(gF(g,g.repere.val))} par jour</span></div>`:g.series.length>1?`<div class="lg">${g.series.map(se=>`<span><i style="background:var(${se.coul})"></i>${esc(se.nom)}</span>`).join('')}</div>`:'')+
      `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" tabindex="0" aria-label="${esc(g.titre)}. Les chiffres sont dans le tableau juste dessous.">${s}</svg><div class="bulle" hidden></div>`+
      `<details><summary>Voir les chiffres</summary><div class="scroll"><table class="tg"><tr><th></th>${g.series.map(se=>`<th>${esc(se.nom)}</th>`).join('')}</tr>${g.longs.map((t,i)=>g.series.some(se=>se.v[i]!=null)?`<tr><td>${esc(t)}</td>${g.series.map(se=>`<td>${se.v[i]==null?'':esc(gF(g,se.v[i]))}</td>`).join('')}</tr>`:'').join('')}${g.repere?`<tr><td>${esc(g.repere.nom)}</td><td>${esc(gF(g,g.repere.val))}</td></tr>`:''}</table></div></details>`;
    const svg=el.querySelector('svg'),bu=el.querySelector('.bulle'),cur=el.querySelector('.cur');let k=-1;
    const montre=i=>{i=Math.max(0,Math.min(n-1,i));while(i>0&&g.series.every(se=>se.v[i]==null))i--;k=i;bu.hidden=false;bu.textContent='';const t=document.createElement('div');t.textContent=g.longs[i];bu.append(t);
      g.series.forEach(se=>{const l=document.createElement('div'),c=document.createElement('i'),b=document.createElement('b');c.style.background=`var(${se.coul})`;b.textContent=gF(g,se.v[i]||0);l.append(c,b,' '+se.nom.toLowerCase());bu.append(l)});
      if(g.repere){const l=document.createElement('div');l.textContent=`${g.repere.nom} ${gF(g,g.repere.val)}`;bu.append(l)}
      const w=bu.offsetWidth;bu.style.left=Math.max(0,Math.min(W-w,cx(i)-w/2))+'px';
      if(g.type==='courbe'){cur.setAttribute('x1',cx(i));cur.setAttribute('x2',cx(i));cur.setAttribute('visibility','visible')}
      svg.querySelectorAll('[data-i]').forEach(p=>p.style.opacity=+p.dataset.i===i?1:.45)};
    const cache=()=>{bu.hidden=true;k=-1;cur.setAttribute('visibility','hidden');svg.querySelectorAll('[data-i]').forEach(p=>p.style.opacity=1)};
    svg.onpointermove=svg.onpointerdown=e=>montre(Math.floor((e.clientX-svg.getBoundingClientRect().left-gx)/pas));
    svg.onpointerleave=cache;svg.onblur=cache;svg.onfocus=()=>{if(svg.matches(':focus-visible'))montre(n-1)};
    svg.onkeydown=e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();montre((k<0?n:k)+(e.key==='ArrowLeft'?-1:1))}};
  });
}
let largeurG=innerWidth;addEventListener('resize',()=>{if(innerWidth!==largeurG){largeurG=innerWidth;dessiner()}});
