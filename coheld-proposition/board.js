/* Planche « Coheld · proposition » : copie de la maquette Coheld où se font les propositions de design.
   La maquette d’origine (coheld/) reste figée. Système de design de la copie : coheld-proposition/ds/. */
/* Coheld dans le board : onglet projet + sélection des pages sur le côté. Aucun autre projet n'est modifié. */
(function(){
 const tabbar=document.getElementById('tabbar');if(!tabbar)return;
 /* Menu de gauche : [groupe, [[titre, fichier sans .html], …]]. Ajouter une page = une ligne ici + un fichier .html. */
 const groups=[
  ["0 · Itérations (audit, références, propositions)", [["Itération 1 · Audit de l’accueil", "audit-accueil-1"], ["Itération 1 · Proposition pour l’accueil", "proposition-accueil-1"], ["Itération 1 · Accueil en anglais", "home-en"], ["Itération 2 · Polices industrielles", "polices-industrielles"], ["Itération 3 · Audit de la connexion", "audit-login-1"], ["Itération 3 · Proposition pour la connexion", "proposition-login-1"], ["Itération 4 · Audit des pages du propriétaire", "audit-admin-1"], ["Itération 4 · Proposition pour les pages du propriétaire", "proposition-admin-1"], ["Itération 5 · Typographie par rôle", "proposition-typo-1"], ["Itération 6 · Polices du thème industriel", "proposition-typo-2"], ["Itération 7 · Jeu A sur toutes les pages", "proposition-typo-3"], ["Itération 8 · Accueil mélangé", "home-mix"], ["Itération 8 · Accueil mélangé (anglais)", "home-mix-en"], ["Itération 9 · Audit noté des pages produit", "audit-produit-1"], ["Itération 9 · Accueil connecté v1", "proposition-dashboard-1"], ["Itération 9 · Accueil connecté v2", "proposition-dashboard-2"], ["Itération 9 · Accueil connecté v3 (19/20)", "proposition-dashboard-3"]]],
  ["1 · Système de design", [["Jetons et composants", "ds-overview"]]],
  ["2 · Site public", [["Accueil du site", "home"], ["Direction artistique", "brand"], ["Guide de démarrage", "guide"], ["FAQ", "faq"], ["Vos données", "your-data"], ["Ce qu’on entend", "research"]]],
  ["3 · Pages légales", [["Mentions légales", "legal"], ["Confidentialité", "privacy"], ["Conditions", "terms"], ["Sous-traitants", "subprocessors"], ["Traitement des données", "dpa"]]],
  ["4 · Connexion et compte", [["Se connecter : e-mail", "login"], ["Se connecter : mot de passe", "login-password"], ["Mot de passe incorrect", "login-wrong"], ["Créer un compte", "signup"], ["Inscription : vérifiez vos e-mails", "signup-sent"], ["Mot de passe oublié", "forgot"], ["Mot de passe oublié : lien envoyé", "forgot-sent"], ["Choisir un nouveau mot de passe", "reset"]]],
  ["5 · Accueil", [["Depuis votre visite", "dashboard"]]],
  ["6 · Projets", [["Projets", "projects"], ["Fenêtre : nouveau projet", "dlg-new-project"], ["Projet : vue d’ensemble", "project"], ["Projet : tous les fichiers", "project-files"], ["Fenêtre : ajouter du texte", "dlg-add-text"], ["Fenêtre : ajouter un fichier", "dlg-add-file"], ["Fenêtre : qui a accès, inviter", "dlg-access"], ["Projet personnel", "project-personal"], ["Projet d’équipe : Salon de mars", "project-team"]]],
  ["7 · Documents", [["Brief (2 versions)", "doc-brief"], ["Décision", "doc-decision"], ["Décision avec options écartées", "doc-decision-options"], ["Fait de référence avec source", "doc-fact"], ["Fait de référence sans source", "doc-fact-nosource"], ["Leçon", "doc-lesson"], ["Consigne", "doc-instruction"], ["Question ouverte", "doc-question"], ["Document", "doc-document"], ["Document à relire", "doc-review"], ["Tâche en cours", "doc-task"], ["Fichier PDF importé", "doc-pdf"], ["Fichier privé partagé", "doc-private"], ["Écrit par l’agent de Karim", "doc-agent"], ["Fenêtre : proposer à un collègue", "dlg-propose"]]],
  ["8 · Mémoire et recherche", [["Mémoire", "memory"], ["Recherche", "search"]]],
  ["9 · Équipe et agents IA", [["Équipe et accès", "team"], ["Gérer l’équipe", "team-manage"], ["Connexions IA", "connections"], ["Fenêtre : connecter un agent", "dlg-connect-agent"]]],
  ["10 · Partages", [["Boîte de réception", "inbox"], ["Partages", "shares"]]],
  ["11 · Réglages et compte", [["Réglages", "settings"], ["Fenêtre : supprimer mon compte", "dlg-delete-account"], ["Abonnement", "billing"], ["Exports", "exports"], ["Importer", "import"], ["Corbeille", "trash"]]],
  ["12 · Propriétaire", [["Indicateurs d’usage", "metrics"], ["Administration", "admin"], ["Écran d’erreur après une mise à jour", "error-update"]]],
  ["13 · Karim (membre de l’équipe)", [["Accueil", "karim-dashboard"], ["Boîte de réception", "karim-inbox"], ["Projets", "karim-projects"]]],
  ["14 · Léa (invitée, lecture seule)", [["Accueil", "lea-dashboard"], ["Projet en lecture seule", "lea-project"], ["Document en lecture seule", "lea-doc"]]],
  ["15 · Sacha (nouveau compte)", [["Premiers pas", "sacha-first-steps"], ["Aucun projet", "sacha-projects"], ["Aucun agent", "sacha-connections"]]],
  ["16 · Connecteur pour agents IA", [["Accueil du connecteur", "mcp-home"], ["Se connecter : e-mail", "mcp-login"], ["Se connecter : mot de passe", "mcp-password"], ["Mot de passe incorrect", "mcp-wrong"], ["Autoriser l’agent", "mcp-consent"], ["Erreur : reconnecter l’agent", "mcp-err-reconnect"], ["Erreur : lien invalide", "mcp-err-link"], ["Erreur : page introuvable", "mcp-err-404"], ["Erreur : trop d’essais", "mcp-err-rate"]]]
 ];
 const base=new URL('./',document.currentScript?document.currentScript.src:location.href).href;
 let language='fr';
 let shell,frame,stage,title,current='ds-overview',viewport=1440,actual=false,open=false;
 const make=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
 const label=id=>{for(const[,items]of groups)for(const i of items)if(i[1]===id)return i[0];return id};
 function resize(){if(!shell||shell.hidden)return;const area=shell.querySelector('.ch-stage'),scale=actual?1:Math.min(1,(area.clientWidth-32)/viewport);frame.style.width=viewport+'px';frame.style.height=Math.max(600,area.clientHeight-80)/Math.max(.1,scale)+'px';frame.style.transform='scale('+Math.max(.1,scale)+')';const sp=shell.querySelector('.ch-space');sp.style.width=viewport*Math.max(.1,scale)+'px';sp.style.height=parseFloat(frame.style.height)*Math.max(.1,scale)+'px'}
 function mark(id){current=id;shell.querySelectorAll('.ch-page').forEach(b=>b.classList.toggle('active',b.dataset.page===id));title.textContent=label(id)}
 function show(id){mark(id);frame.src=base+id+'.html'+(language==='en'?'?lang=en':'');resize()}
 function build(){
  const st=make('style');st.textContent=`body[data-coheld] #tabbar{display:flex!important;position:fixed!important;z-index:100!important;top:16px;left:16px}body[data-coheld] #viewport,body[data-coheld] #subbar,body[data-coheld] #hxsub,body[data-coheld] #iup-side,body[data-coheld] #hud,body[data-coheld] #themebar,body[data-coheld] #controls{display:none!important}#coheld-prop-board{position:fixed;inset:58px 0 0;z-index:26;display:grid;grid-template-columns:240px minmax(0,1fr);background:#efefed;color:#222;font:13px/1.4 Arial,sans-serif}#coheld-prop-board[hidden]{display:none}#coheld-prop-board .ch-global{position:fixed;top:12px;left:16px;display:flex;z-index:101}#coheld-prop-board .ch-global button{padding:10px 16px;border:1px solid #222;background:white;color:#222;font-weight:700}#coheld-prop-board .ch-global button:disabled{background:#222;color:white;cursor:default}#coheld-prop-board nav{overflow:auto;background:#fafafa;border-right:1px solid #ddd;padding:16px 10px}#coheld-prop-board h2{font:700 12px Arial;margin:20px 10px 6px}#coheld-prop-board h2:first-child{margin-top:4px}#coheld-prop-board button{font:13px Arial;cursor:pointer}.ch-page{display:block;width:100%;padding:9px 12px;text-align:left;border:0;background:none;color:#444;border-radius:5px}.ch-page.active{background:#dfe2df;color:#111;font-weight:700}.ch-stage{overflow:auto;padding:16px}.ch-tools{display:flex;gap:6px;align-items:center;margin-bottom:12px;flex-wrap:wrap}.ch-tools button,.ch-tools a{padding:6px 10px;border:1px solid #bbb;background:white;color:#222;text-decoration:none;font:13px Arial}.ch-title{font-weight:700;margin-right:12px}.ch-space{position:relative;background:white;overflow:hidden}#coheld-prop-board iframe{display:block;border:0;max-width:none;transform-origin:top left;background:white}@media(max-width:900px){#coheld-prop-board{grid-template-columns:160px minmax(0,1fr)}}`;
  document.head.append(st);
  shell=make('section');shell.id='coheld-prop-board';shell.hidden=true;
  const top=make('header','ch-global');
  for(const[t,id]of [['PLANCHE HX','tab-hx'],['InstaFrame','tab-insta'],['InstaFrame - copie','tab-insta-copy'],['InstaFrame mobile','tab-insta-mobile'],['Coheld','tab-coheld'],['Coheld · proposition','']]){const b=make('button','',t);if(id)b.onclick=()=>leave(id);else b.disabled=true;top.append(b)}
  shell.append(top);
  const nav=make('nav');nav.setAttribute('aria-label','Pages Coheld · proposition');
  for(const[g,items]of groups){nav.append(make('h2','',g+' · '+items.length));for(const it of items){const b=make('button','ch-page',it[0]);b.dataset.page=it[1];b.onclick=()=>show(it[1]);nav.append(b)}}
  stage=make('main','ch-stage');const tools=make('header','ch-tools');title=make('span','ch-title');tools.append(title);
  for(const[t,fn]of [['1440',()=>{viewport=1440;actual=false;resize()}],['iPad 768',()=>{viewport=768;actual=false;resize()}],['390',()=>{viewport=390;actual=false;resize()}],['Ajuster',()=>{actual=false;resize()}],['100 %',()=>{actual=true;resize()}]]){const b=make('button','',t);b.onclick=fn;tools.append(b)}
  const ext=make('a','','Ouvrir la page seule');ext.target='_blank';ext.rel='noopener';tools.append(ext);
  const sp=make('div','ch-space');frame=make('iframe');frame.setAttribute('sandbox','allow-scripts allow-same-origin allow-downloads');
  frame.addEventListener('load',()=>{try{const m=frame.contentWindow.location.pathname.match(/\/coheld-proposition\/([^/.]+)/);if(m&&m[1]!=='board'){mark(m[1]);ext.href=base+m[1]+'.html'+(language==='en'?'?lang=en':'')}}catch(e){}});
  sp.append(frame);stage.append(tools,sp);shell.append(nav,stage);document.body.append(shell);
  shell._ext=ext;window.addEventListener('resize',resize)}
 function openCoheld(id){
  if(!shell){build()}
  window.__cosDesign&&window.__cosDesign.deactivate&&window.__cosDesign.deactivate();
  document.body.removeAttribute('data-fresh-insta');document.querySelectorAll('#fresh-instaframe').forEach(e=>e.hidden=true);
  document.querySelectorAll('[data-code-on-screen-os]').forEach(e=>e.style.display='none');document.querySelectorAll('html>button').forEach(e=>{if(e.textContent==='Co·D'){e.dataset.chHidden='';e.style.display='none'}});document.body.setAttribute('data-coheld','');shell.hidden=false;open=true;
  tabbar.querySelectorAll('button').forEach(b=>b.classList.remove('on'));document.getElementById('tab-coheld-proposition')&&document.getElementById('tab-coheld-proposition').classList.add('on');
  shell._ext.href=base+(id||current)+'.html'+(language==='en'?'?lang=en':'');
  show(id||current);history.replaceState(null,'','#coheld-proposition');document.documentElement.classList.remove('instaframe-loading')}
 function closeCoheld(){if(!open)return;open=false;if(shell)shell.hidden=true;document.body.removeAttribute('data-coheld');document.documentElement.classList.remove('coheld-start');document.querySelectorAll('[data-code-on-screen-os]').forEach(e=>e.style.display='');document.querySelectorAll('[data-ch-hidden]').forEach(e=>{e.style.display='';e.removeAttribute('data-ch-hidden')});const t=document.getElementById('tab-coheld-proposition');t&&t.classList.remove('on')}
 function leave(id){closeCoheld();if(id==='tab-hx'){if(typeof window.showTab==='function')window.showTab('hx');return}const b=document.getElementById(id);b&&b.click();if(/^tab-insta/.test(id))setTimeout(()=>{typeof window.openFreshInsta==='function'&&window.openFreshInsta();addBtn()},0)}
 /* Le cadre InstaFrame a sa propre barre du haut : on y ajoute l'onglet Coheld pour revenir. */
 function addBtn(){const h=document.querySelector('#fresh-instaframe .fresh-global');if(!h||h.querySelector('[data-chp]'))return;const b=document.createElement('button');b.dataset.chp='1';b.textContent='Coheld · proposition';b.onclick=()=>openCoheld();h.append(b)}
 new MutationObserver(addBtn).observe(document.body,{childList:true});addBtn();
 window.openCoheldProposition=openCoheld;
 const tab=document.getElementById('tab-coheld-proposition');if(tab){tab.removeAttribute('onclick');tab.onclick=()=>openCoheld();tabbar.append(tab)}
 /* Un clic sur un autre onglet referme Coheld, puis laisse l'onglet choisi faire son travail. */
 tabbar.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.id==='tab-coheld-proposition'||!open)return;closeCoheld();if(/^tab-insta/.test(b.id)&&typeof window.openFreshInsta==='function')setTimeout(()=>window.openFreshInsta(),0)},true);
 const prev=window.showTab;if(typeof prev==='function')window.showTab=function(t){closeCoheld();return prev.apply(this,arguments)};
 if(location.hash==='#coheld-proposition')openCoheld();
})();
