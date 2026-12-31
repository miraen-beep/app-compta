// ── Dessins : personnages aliments à gros traits, et bols dessinés d’après les ingrédients ──
const C={turq:'#6fe3dd',orange:'#f8a130',citron:'#e6fb4d',vert:'#5fd878',rose:'#fbc4b0',bleu:'#4a90ff',rouge:'#ee4b3a',jaune:'#ffe04a',blanc:'#fff',lilas:'#c9b2f5'};
const T0='stroke="#000" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"';
// Bras et jambes : un trait noir épais, puis la couleur par-dessus. m = [chemin, épaisseur]
const membre=(l,col)=>l.map(([d,w])=>`<path d="${d}" fill="none" stroke="#000" stroke-width="${w+6}" stroke-linecap="round" stroke-linejoin="round"/>`).join('')+l.map(([d,w])=>`<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`).join('');
// Main ouverte au bout d’un bras : paume et quatre doigts, tournés de a degrés.
const doigts=(x,y,a,o=1)=>{const p=(r,t)=>{const g=(a+t)*Math.PI/180;return `${(x+Math.cos(g)*r).toFixed(1)} ${(y+Math.sin(g)*r).toFixed(1)}`};return[[`M${x} ${y}L${p(4,0)}`,13],...[-46,-15,15,46].map(t=>[`M${p(5,t*o)}L${p(15,t*o*.86)}`,4.5]),[`M${p(3,96*o)}L${p(13,82*o)}`,4.5]]};
const index=(x,y,a)=>{const p=(r,t)=>{const g=(a+t)*Math.PI/180;return `${(x+Math.cos(g)*r).toFixed(1)} ${(y+Math.sin(g)*r).toFixed(1)}`};return[[`M${x} ${y}L${p(3,0)}`,14],[`M${p(5,-18)}L${p(23,-9)}`,5],[`M${p(6,28)}L${p(12,36)}`,5],[`M${p(3,-92)}L${p(12,-62)}`,5]]};
const oeil=(x,y,r,peau,o={})=>`<g transform="rotate(${o.a||0} ${x} ${y})"><ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r*1.06}" fill="#fff" ${T0}/><circle class="pup" cx="${x+(o.dx||0)*r*.4}" cy="${y+(o.dy??.35)*r*.55}" r="${r*.36}"/>${o.ouvert?'':`<path d="M${x-r} ${y}A${r} ${r*1.06} 0 0 1 ${x+r} ${y}Z" fill="${peau}" ${T0}/>`}</g>`;
const bouche=(x,y,w,h,a=0,dents=0)=>`<g transform="rotate(${a} ${x} ${y})"><ellipse cx="${x}" cy="${y}" rx="${w}" ry="${h}" fill="#f07f1d" ${T0}/><path d="M${x-w*.62} ${y}Q${x} ${y+h*(dents?1:.5)} ${x+w*.62} ${y}Q${x} ${y-h*.36} ${x-w*.62} ${y}Z" fill="#3a0d0d" stroke="#000" stroke-width="2"/>${dents?`<path d="M${x-w*.2} ${y-h*.12}h${w*.36}v${h*.34}h${-w*.36}z" fill="#fff" stroke="#000" stroke-width="1.6"/>`:''}</g>`;
const sourcil=(x,y,w,a,col)=>`<rect x="${x-w/2}" y="${y-4}" width="${w}" height="8" rx="4" fill="${col}" ${T0} transform="rotate(${a} ${x} ${y})"/>`;
const botte=(x,y,s,col)=>`<path d="M${x-7*s} ${y-9}h${14*s}v9q${s*16} 0 ${s*17} 11h${-31*s}z" fill="${col}" ${T0}/>`;
const PERSO={
// Couchée sur le dos, elle porte les lettres du jour.
carotte:()=>({v:'0 0 380 150',d:`<path d="M6 143H374" ${T0} stroke-width="3.5"/>
<g fill="#38b45a" ${T0}><path d="M74 104C46 70 22 78 14 96c18-4 28 2 34 12C28 100 8 108 4 126c18-8 36-6 48 2C36 128 26 134 22 142h58z"/></g>
${membre([['M252 116C276 96 280 62 300 58C318 62 316 100 318 124',13]],'#f28a22')}${botte(318,132,1,C.bleu)}
<path d="M66 118C62 88 92 72 128 76C190 80 262 96 270 116C272 134 214 143 140 143C94 143 68 140 66 118Z" fill="#fb9a30" ${T0}/>
<path d="M180 84q6 8 2 17M208 90q5 7 2 14M196 142q-4-7 0-13M236 101q3 6 0 11" fill="none" ${T0}/>
${membre([['M236 124C250 96 268 70 280 78C296 90 284 112 286 128',13]],'#fb9a30')}${botte(287,132,1,C.rouge)}
${oeil(104,93,11,'#fb9a30',{a:-78,dx:.4})}${oeil(107,117,12,'#fb9a30',{a:-82,dx:.4})}${sourcil(88,92,18,94,'#38b45a')}${sourcil(90,118,18,86,'#38b45a')}${bouche(136,105,11,9,-80,1)}
${membre([['M160 92C150 66 124 52 118 28',11],...doigts(117,22,-96)],'#fb9a30')}${membre([['M176 94C180 64 198 50 204 26',11],...doigts(205,20,-84,-1)],'#fb9a30')}`}),
// Zen : rien à faire aujourd’hui.
oeuf:()=>({v:'0 0 260 230',d:`<path d="M20 222H240" ${T0} stroke-width="3.5"/>
${membre([['M86 128C52 132 40 156 22 150',11],...doigts(20,146,-120)],'#fff8ea')}${membre([['M174 128C208 132 220 156 238 150',11],...doigts(240,146,-60,-1)],'#fff8ea')}
<path d="M130 22C174 22 200 86 200 130C200 176 170 204 130 204C90 204 60 176 60 130C60 86 86 22 130 22Z" fill="#fff8ea" ${T0}/>
<path d="M84 62l14 14 12-16 14 18 14-18 14 17 12-16 12 13C168 34 150 14 130 14S92 32 84 62Z" fill="${C.jaune}" ${T0}/>
${membre([['M92 196C60 206 70 220 118 214',13],['M168 196C200 206 190 220 140 214',13]],'#fff8ea')}
${oeil(107,104,17,'#fff8ea',{dx:.2})}${oeil(153,104,17,'#fff8ea',{dx:-.2})}${sourcil(105,80,26,-8,'#f8a130')}${sourcil(155,80,26,8,'#f8a130')}
<path d="M130 104c-6 14-9 18 0 20" fill="none" ${T0}/>${bouche(130,144,24,12,0)}<path d="M96 160v6M108 166v6M152 166v6M164 160v6" ${T0} fill="none" stroke-width="2"/>`}),
// Il court : pour les protéines et le sport.
brocoli:()=>({v:'0 0 240 240',d:`${membre([['M112 176C92 186 74 184 56 200',14]],'#b9e88a')}<path d="M62 190l-16 22 11 9q-4 8 6 10l18-28z" fill="${C.rouge}" ${T0}/>
${membre([['M80 134C54 132 48 154 26 142',11],...doigts(24,140,200)],'#b9e88a')}
<path d="M84 104C82 140 80 170 92 188C108 200 140 200 152 186C162 166 158 136 158 104Z" fill="#b9e88a" ${T0}/>
<path d="M86 168c22 9 46 9 70-1l-3 22c-16 16-44 16-61 0z" fill="${C.bleu}" ${T0}/>
${membre([['M140 188C162 192 170 206 160 222',14]],'#b9e88a')}${botte(160,226,1,C.rouge)}
<path d="M54 100C28 98 26 66 50 62C46 34 78 22 94 38C106 12 146 14 152 38C178 26 204 46 194 70C216 78 208 106 184 104C170 116 74 116 54 100Z" fill="#35a853" ${T0}/>
<path d="M76 50q8-6 16 0M118 36q8-7 16-1M166 58q8-3 13 4M58 78q6-6 13-2" fill="none" ${T0}/>
<path d="M56 88c40 12 88 12 132 0l2 15c-44 12-94 12-136 0z" fill="${C.jaune}" ${T0}/>
${oeil(108,124,14,'#b9e88a',{dx:.7,ouvert:1,dy:0})}${oeil(139,124,14,'#b9e88a',{dx:.7,ouvert:1,dy:0})}${bouche(130,152,15,10,-6,1)}
${membre([['M154 138C182 140 184 114 200 110',11],...doigts(204,107,-50)],'#b9e88a')}`}),
// Peinard : le goûter de 16 h.
banane:()=>({v:'0 0 200 210',d:`<path d="M70 16C62 6 78 0 86 6L92 24C130 48 158 98 150 150C146 180 118 204 78 200C62 198 60 186 72 182C100 172 104 140 92 104C82 72 66 50 70 16Z" fill="#ffd93b" ${T0}/>
<path d="M92 24C112 62 128 112 114 160" fill="none" ${T0}/><path d="M70 16C62 6 78 0 86 6L91 22L72 28Z" fill="#7a5a22" ${T0}/>
<path d="M84 80q22-10 32-2l4 16q-2 13-16 12q-14-1-16-14zM124 78q14-6 22 0l3 15q-2 11-12 10q-10-1-12-12zM114 84l10-3" fill="#111" ${T0}/><path d="M92 86l8-3M131 84l6-2" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
${sourcil(98,68,22,-14,'#7a5a22')}${sourcil(134,66,18,6,'#7a5a22')}${bouche(122,122,15,9,-14,1)}
${membre([['M96 142C66 142 58 120 40 112',11],...doigts(36,109,-150)],'#ffd93b')}${membre([['M146 140C168 144 174 128 178 112',11],...doigts(179,106,-84,-1)],'#ffd93b')}`}),
// Mal réveillé, avec sa tasse.
toast:()=>({v:'0 0 220 200',d:`<path d="M58 188C46 188 48 170 50 150L52 96C30 90 28 48 62 42C92 34 138 34 166 42C200 48 196 90 176 96L178 150C180 176 182 188 168 188Z" fill="#c9822f" ${T0}/>
<path d="M66 178L68 90C48 84 48 58 72 54C98 48 134 48 158 54C182 58 180 84 162 90L164 178Z" fill="#ffdf9e" ${T0}/>
${oeil(97,88,17,'#ffdf9e',{dx:-.3})}${oeil(136,88,17,'#ffdf9e',{dx:-.3,dy:.6})}${sourcil(94,64,26,-10,'#c9822f')}${sourcil(138,62,26,14,'#c9822f')}<path d="M116 88c-7 13-10 17 0 19" fill="none" ${T0}/>${bouche(116,128,20,11,4)}
<path d="M18 124h40v26q0 14-14 14H32q-14 0-14-14z" fill="${C.bleu}" ${T0}/><path d="M18 130q-13-2-12 10t14 10" fill="none" ${T0}/><path class="fum" d="M28 112q-8-9 0-17t0-17M46 112q-8-9 0-17t0-17" fill="none" ${T0}/>
${membre([['M62 158C56 168 52 160 48 152',11],...doigts(50,146,190,-1)],'#ffdf9e')}`}),
// La marmite du soir.
marmite:()=>({v:'0 0 230 210',d:`${membre([['M50 124C24 122 22 96 14 80',11],...doigts(12,75,-104)],'#ff6f5c')}${membre([['M182 124C206 122 208 96 214 82',11],...index(215,76,-86)],'#ff6f5c')}
<path d="M46 82H186L180 158C178 180 164 190 144 190H88C68 190 54 180 52 158Z" fill="#ff6f5c" ${T0}/><path d="M38 72h156q7 0 7 7v3q0 8-7 8H38q-7 0-7-8v-3q0-7 7-7z" fill="#ff9c86" ${T0}/>
<path d="M62 70C66 44 96 36 116 36S168 44 172 70Z" fill="#ff9c86" ${T0}/><circle cx="117" cy="28" r="10" fill="${C.jaune}" ${T0}/>
<path class="fum" d="M80 28q-8-9 0-17M154 28q-8-9 0-17" fill="none" ${T0}/>
${oeil(96,118,16,'#ff6f5c',{dx:.3})}${oeil(136,118,16,'#ff6f5c',{dx:.3})}${sourcil(94,96,24,8,'#7c1f14')}${sourcil(138,96,24,-8,'#7c1f14')}${bouche(116,152,24,13,0,1)}`}),
// Deux petits pois : on est deux cette semaine.
pois:()=>({v:'0 0 150 96',d:`<path d="M8 58C16 88 48 92 76 92S136 86 143 56C120 70 34 72 8 58Z" fill="#35a853" ${T0}/><circle cx="50" cy="48" r="27" fill="#8fe06a" ${T0}/><circle cx="100" cy="48" r="27" fill="#8fe06a" ${T0}/>${oeil(42,42,8,'#8fe06a',{dx:.6})}${oeil(59,42,8,'#8fe06a',{dx:.6})}${bouche(51,58,8,5)}${oeil(92,42,8,'#8fe06a',{dx:-.6})}${oeil(109,42,8,'#8fe06a',{dx:-.6})}${bouche(100,58,8,5,0,1)}<path d="M8 58C16 88 48 92 76 92S136 86 143 56C124 78 32 80 8 58Z" fill="#4cc766" ${T0}/><path d="M143 56q6-10 3-20" fill="none" ${T0}/>`}),
seul:()=>({v:'0 0 100 96',d:`<path d="M8 58C16 88 30 92 50 92S84 86 93 56C80 70 24 72 8 58Z" fill="#35a853" ${T0}/><circle cx="50" cy="46" r="29" fill="#8fe06a" ${T0}/>${oeil(40,40,9,'#8fe06a')}${oeil(60,40,9,'#8fe06a')}${bouche(50,58,9,6)}<path d="M8 58C16 88 30 92 50 92S84 86 93 56C80 79 24 80 8 58Z" fill="#4cc766" ${T0}/><path d="M93 56q5-9 3-18" fill="none" ${T0}/>`}),
doigt:()=>({v:'0 0 120 70',d:membre([['M-6 12C30 14 52 30 76 34',13],...index(80,35,14)],'#fb9a30')}),
plateau:()=>({v:'0 0 180 120',d:`<path d="M10 74h160l-10 26q-3 8-12 8H32q-9 0-12-8z" fill="#9aa7b5" ${T0}/><path d="M22 74c0-26 20-36 40-36s40 10 40 36z" fill="#fff" ${T0}/><path d="M36 60q10-13 26-12" fill="none" ${T0}/><circle cx="50" cy="38" r="8" fill="#8fe06a" ${T0}/><circle cx="66" cy="33" r="9" fill="#f8a130" ${T0}/><circle cx="82" cy="40" r="7" fill="#8fe06a" ${T0}/><path d="M118 74V44h34v30z" fill="${C.turq}" ${T0}/><path d="M118 54h34" ${T0}/><circle cx="110" cy="66" r="9" fill="${C.rouge}" ${T0}/>`})};
const perso=(n,cl='')=>{const p=PERSO[n]();return `<svg class="perso ${cl}" viewBox="${p.v}" aria-hidden="true">${p.d}</svg>`};
// Le bol, vu du dessus : chaque ingrédient a sa forme.
const FORME={riz:['g','#fffdf3'],avoine:['g','#ecd3a0'],semoule:['g','#ffe28a'],pates:['t','#ffd873'],gnocchi:['o','#fbe3a6'],corail:['g','#f58a2c'],vertes:['r','#7b8a3c'],pc:['r','#f2cd86'],hr:['o','#8c2b22'],hb:['o','#fff2d8'],mais:['r','#ffd21f'],pois:['r','#5cc94a'],epinard:['f','#2f9a4c'],brocoli:['b','#35a853'],poivron:['t','#ee4b3a'],carotte:['d','#ff9327'],patate:['c','#ff8a3c'],oignon:['a','#f3d7f0'],tofu:['c','#fff6e0'],kiri:['c','#fff'],oeuf:['e'],jaune:['j','#ffb81c'],blanc:['m','#fff'],banane:['d','#fff0a8'],pomme:['q','#ee4b3a'],clem:['q','#ff9327'],citron:['q','#ffe04a'],rouges:['r','#d3274f'],raisin:['o','#5d2f5e'],amande:['f','#b8732e'],chocolat:['c','#6b3a1e'],cacahuete:['o','#d79a4c'],miel:['l','#f2a51e'],skyr:['m','#fff'],pain:['p','#e3a552'],wrap:['w','#f6dca8'],houmous:['m','#eed09a'],lait:null,cremesoja:null,proteine:null,margarine:null,speculoos:['c','#c98429'],coco:null,sucre:null,tomate:['d','#ee4b3a']};
function bol(k,r){r??=rec(k);let s=7;for(const x of k+'')s=(s*31+x.charCodeAt(0))%2147483647||7;const a=()=>(s=s*16807%2147483647)/2147483647,n=v=>v.toFixed(1),S='stroke="#000" stroke-width="1.7" stroke-linejoin="round"';
 const L=Object.keys(r.i||{}).map(i=>FORME[i]||(ING[i]?null:['r','#8fc7ff'])).filter(Boolean),gr=L.filter(f=>'gl'.includes(f[0])),gros=L.filter(f=>!'gl'.includes(f[0])),fond=r.c?.[0]||'#ffd27a';let o='';
 const P=[];for(let i=0;i<(gr.length?26:0);i++){const f=gr[i%gr.length],t=a()*6.283,d=Math.sqrt(a())*33,x=50+Math.cos(t)*d,y=50+Math.sin(t)*d;o+=f[0]==='g'?`<ellipse cx="${n(x)}" cy="${n(y)}" rx="3.6" ry="1.9" fill="${f[1]}" stroke="#000" stroke-width="1" transform="rotate(${a()*180|0} ${n(x)} ${n(y)})"/>`:`<path d="M${n(x-6)} ${n(y)}q6-5 12 1" fill="none" stroke="#000" stroke-width="4.6" stroke-linecap="round"/><path d="M${n(x-6)} ${n(y)}q6-5 12 1" fill="none" stroke="${f[1]}" stroke-width="2.4" stroke-linecap="round"/>`}
 const tot=gros.length?Math.max(9,Math.min(15,gros.length*4)):0;for(let i=0;i<tot;i++){const f=gros[i%gros.length];let x,y,z=0;do{const t=a()*6.283,d=Math.sqrt(a())*29;x=50+Math.cos(t)*d;y=50+Math.sin(t)*d}while(z++<24&&P.some(p=>Math.hypot(p[0]-x,p[1]-y)<11));P.push([x,y]);const q=a()*360|0,g=d=>`<g transform="translate(${n(x)} ${n(y)}) rotate(${q})">${d}</g>`,F=f[1];
  o+=g({r:`<circle r="5" fill="${F}" ${S}/><path d="M-2-2q2-1.500 4 0" fill="none" stroke="#000" stroke-width="1.1"/>`,o:`<ellipse rx="6.500" ry="4.200" fill="${F}" ${S}/>`,d:`<circle r="7" fill="${F}" ${S}/><circle r="2.800" fill="none" stroke="#000" stroke-width="1.100"/>`,c:`<path d="M-6-3l5-4 7 3v7l-5 4-7-3z" fill="${F}" ${S}/><path d="M-6-3l7 3 5-4M1 0v7" fill="none" stroke="#000" stroke-width="1.100"/>`,t:`<rect x="-8" y="-3" width="16" height="6" rx="2.500" fill="${F}" ${S}/>`,f:`<path d="M-9 0Q0-9 9 0Q0 9-9 0Z" fill="${F}" ${S}/><path d="M-6 0H6" stroke="#000" stroke-width="1.100"/>`,b:`<path d="M-2 8v-6h4v6z" fill="#b9e88a" ${S}/><path d="M-7 3a4.500 4.500 0 011-8a5 5 0 0111-1a4.500 4.500 0 012 9z" fill="${F}" ${S}/>`,a:`<path d="M-6 2a6 6 0 0112 0M-3 2a3 3 0 016 0" fill="none" stroke="#000" stroke-width="3.600"/><path d="M-6 2a6 6 0 0112 0M-3 2a3 3 0 016 0" fill="none" stroke="${F}" stroke-width="1.700"/>`,e:`<path d="M-11 1c-1-9 7-12 12-9 8-2 12 6 9 11-1 8-9 9-13 6-6 2-9-3-8-8z" fill="#fff" ${S}/><circle r="4.600" fill="#ffb81c" ${S}/>`,j:`<circle r="6.500" fill="${F}" ${S}/>`,m:`<path d="M-9 1c0-7 6-8 9-6 5-3 10 2 9 6-1 6-6 6-9 4-4 3-9 1-9-4z" fill="${F}" ${S}/><path d="M-3 1q3-4 6 0" fill="none" stroke="#000" stroke-width="1.100"/>`,q:`<path d="M-8-3a8 8 0 0016 0z" fill="${F}" ${S}/><path d="M-5-2a5 5 0 0010 0z" fill="#fff6dc" stroke="#000" stroke-width="1"/>`,p:`<path d="M-9 8V-3c-4-2-2-8 3-8H6c5 0 7 6 3 8V8z" fill="${F}" ${S}/><path d="M-6 5V-4H6v9z" fill="#ffe3ac" stroke="#000" stroke-width="1"/>`,w:`<rect x="-14" y="-6" width="28" height="12" rx="6" fill="${F}" ${S}/><path d="M7-6q-5 6 0 12" fill="none" stroke="#000" stroke-width="1.300"/>`}[f[0]])}
 const B=[C.turq,C.bleu,C.rose,C.lilas,C.jaune,C.vert];let h=0;for(const x of k+'')h=(h*31+x.charCodeAt(0))%997;
 return `<svg class="bol" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="47.500" fill="${B[h%6]}" stroke="#000" stroke-width="3"/><circle cx="50" cy="50" r="38.500" fill="${esc(fond)}" stroke="#000" stroke-width="2"/>${o}</svg>`}
