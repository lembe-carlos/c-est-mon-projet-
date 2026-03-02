
// ═══════════════ CONFIGURATION BOUTIQUE ═══════════════
var CFG_DEFAULT = {
  nom:      'SuperMarché CM',
  desc:     'La première plateforme de courses en ligne au Cameroun. Produits frais, prix compétitifs, livraison rapide partout au pays.',
  adresse:  'Avenue Kennedy, Yaoundé',
  tel:      '+237 690 000 000',
  email:    'contact@supermarche.cm',
  wa:       '237690000000',
  annee:    '2025',
  devise:   'FCFA',
  mtn:      '690 000 000',
  orange:   '699 000 000'
};

var CFG = Object.assign({}, CFG_DEFAULT);

function chargerConfig() {
  try {
    var saved = JSON.parse(localStorage.getItem('sm_config') || 'null');
    if (saved) CFG = Object.assign({}, CFG_DEFAULT, saved);
  } catch(e) {}
  // Remplir les champs du formulaire
  var champs = ['nom','desc','adresse','tel','email','wa','annee','devise','mtn','orange'];
  champs.forEach(function(k) {
    var el = document.getElementById('cfg-' + k);
    if (el) el.value = CFG[k] || '';
  });
  mettreAJourApercu();
}

function sauvegarderConfig() {
  CFG.nom     = document.getElementById('cfg-nom').value.trim()     || CFG_DEFAULT.nom;
  CFG.desc    = document.getElementById('cfg-desc').value.trim()    || CFG_DEFAULT.desc;
  CFG.adresse = document.getElementById('cfg-adresse').value.trim() || CFG_DEFAULT.adresse;
  CFG.tel     = document.getElementById('cfg-tel').value.trim()     || CFG_DEFAULT.tel;
  CFG.email   = document.getElementById('cfg-email').value.trim()   || CFG_DEFAULT.email;
  CFG.wa      = document.getElementById('cfg-wa').value.trim()      || CFG_DEFAULT.wa;
  CFG.annee   = document.getElementById('cfg-annee').value.trim()   || CFG_DEFAULT.annee;
  CFG.devise  = document.getElementById('cfg-devise').value         || 'FCFA';
  CFG.mtn     = document.getElementById('cfg-mtn').value.trim()     || CFG_DEFAULT.mtn;
  CFG.orange  = document.getElementById('cfg-orange').value.trim()  || CFG_DEFAULT.orange;

  try { localStorage.setItem('sm_config', JSON.stringify(CFG)); } catch(e) {}

  mettreAJourApercu();
  toast('Paramètres sauvegardés ! La boutique est mise à jour.', 'success');
  addNotif('Paramètres boutique mis à jour', 'green');
}

function sauvegarderNotifs() {
  var notifs = {
    rupture: document.getElementById('notif-rupture').checked,
    cmd:     document.getElementById('notif-cmd').checked,
    client:  document.getElementById('notif-client').checked,
    resume:  document.getElementById('notif-resume').checked
  };
  try { localStorage.setItem('sm_notifs', JSON.stringify(notifs)); } catch(e) {}
  toast('Préférences de notifications sauvegardées !', 'success');
}

function mettreAJourApercu() {
  // Mettre à jour l'aperçu en temps réel dans Paramètres
  var getNom  = function() { var el = document.getElementById('cfg-nom');     return el ? el.value || CFG.nom : CFG.nom; };
  var getDesc = function() { var el = document.getElementById('cfg-desc');    return el ? el.value || CFG.desc : CFG.desc; };
  var getAdr  = function() { var el = document.getElementById('cfg-adresse'); return el ? el.value || CFG.adresse : CFG.adresse; };
  var getTel  = function() { var el = document.getElementById('cfg-tel');     return el ? el.value || CFG.tel : CFG.tel; };
  var getEm   = function() { var el = document.getElementById('cfg-email');   return el ? el.value || CFG.email : CFG.email; };
  var getAn   = function() { var el = document.getElementById('cfg-annee');   return el ? el.value || CFG.annee : CFG.annee; };

  var set = function(id, txt) { var el = document.getElementById(id); if(el) el.innerHTML = txt; };
  set('ap-nom',     getNom());
  set('ap-desc',    getDesc());
  set('ap-adresse', '<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#7EC8A0\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"vertical-align:middle;margin-right:5px\"><path d=\"M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z\"></path><circle cx=\"12\" cy=\"10\" r=\"3\"></circle></svg> ' + getAdr());
  set('ap-tel',     '<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#7EC8A0\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"vertical-align:middle;margin-right:5px\"><path d=\"M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 1.18h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.77a16 16 0 0 0 6.29 6.29l.95-.95a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z\"></path></svg> ' + getTel());
  set('ap-email',   '<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#7EC8A0\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"vertical-align:middle;margin-right:5px\"><path d=\"M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z\"></path><polyline points=\"22,6 12,13 2,6\"></polyline></svg> ' + getEm());
  set('ap-copy',    '© ' + getAn() + ' ' + getNom() + ' — Tous droits réservés <svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#7EC8A0\" stroke-width=\"2\" style=\"vertical-align:middle;margin-right:3px\"><rect x=\"3\" y=\"3\" width=\"7\" height=\"18\" fill=\"#007A3D\"></rect><rect x=\"10\" y=\"3\" width=\"4\" height=\"18\" fill=\"#CE1126\"></rect><rect x=\"14\" y=\"3\" width=\"7\" height=\"18\" fill=\"#FCD116\"></rect></svg>');

  // Magasins dans l'aperçu
  var apMag = document.getElementById('ap-magasins');
  if (apMag) apMag.innerHTML = STORES.map(function(s){ return '<div>' + s.nom + '</div>'; }).join('');
}

// Mise à jour en direct pendant la frappe
function initConfigLivePreview() {
  var champs = ['cfg-nom','cfg-desc','cfg-adresse','cfg-tel','cfg-email','cfg-annee'];
  champs.forEach(function(id) {
    var el = document.getElementById(id);
    if (el) el.addEventListener('input', mettreAJourApercu);
  });
}

// ═══════════════ COMPTES ═══════════════
var ACCOUNTS = [
  {email:'admin@supermarche.cm', pwd:'Admin123!', nom:'Administrateur', prenom:'Admin', role:'Admin', sm:'SuperMarché CM Group'}
];
var currentUser = null;

function doDemo() { loginSuccess(ACCOUNTS[0]); }

function showScreen(name) {
  document.getElementById('screen-login').classList.toggle('hidden', name !== 'login');
  document.getElementById('screen-register').classList.toggle('hidden', name !== 'register');
}

function doLogin() {
  var email = document.getElementById('l-email').value.trim();
  var pwd = document.getElementById('l-pwd').value;
  var errEl = document.getElementById('login-err');
  errEl.classList.remove('show');
  if (!email && !pwd) { loginSuccess(ACCOUNTS[0]); return; }
  if (!email) { showErr(errEl, 'Veuillez entrer votre adresse e-mail.'); return; }
  var acc = ACCOUNTS.find(function(a){ return a.email.toLowerCase() === email.toLowerCase(); });
  if (!acc) { showErr(errEl, 'Aucun compte trouvé avec cet e-mail. Créez un compte ou utilisez la connexion démo.'); return; }
  if (pwd && acc.pwd !== pwd) { showErr(errEl, 'Mot de passe incorrect. Réessayez.'); return; }
  currentUser = acc; loginSuccess(acc);
}

function doRegister() {
  var prenom = val('r-prenom'), nom = val('r-nom'), email = val('r-email');
  var tel = val('r-tel'), sm = val('r-sm'), ville = val('r-ville');
  var pwd = val('r-pwd'), pwd2 = val('r-pwd2');
  var cgu = document.getElementById('r-cgu');
  var errEl = document.getElementById('reg-err'), sucEl = document.getElementById('reg-suc');
  errEl.classList.remove('show'); sucEl.classList.remove('show');
  if (!prenom || !nom) { showErr(errEl, 'Prénom et nom requis.'); return; }
  if (!email || !email.includes('@')) { showErr(errEl, 'Adresse e-mail invalide.'); return; }
  if (!sm) { showErr(errEl, 'Entrez le nom de votre supermarché.'); return; }
  if (!ville) { showErr(errEl, 'Sélectionnez votre ville.'); return; }
  if (pwd.length < 8) { showErr(errEl, 'Mot de passe trop court (8 caractères minimum).'); return; }
  if (pwd !== pwd2) { showErr(errEl, 'Les mots de passe ne correspondent pas.'); return; }
  if (!cgu || !cgu.checked) { showErr(errEl, "Acceptez les conditions d'utilisation."); return; }
  if (ACCOUNTS.find(function(a){ return a.email.toLowerCase() === email.toLowerCase(); })) { showErr(errEl, 'Un compte existe déjà avec cet e-mail.'); return; }
  var newAcc = {email:email, pwd:pwd, nom:nom, prenom:prenom, role:val('r-role')||'Gérant(e)', sm:sm+' — '+ville};
  ACCOUNTS.push(newAcc);
  sucEl.textContent = 'Compte créé ! Connexion en cours...';
  sucEl.classList.add('show');
  setTimeout(function(){ currentUser = newAcc; loginSuccess(newAcc); }, 1200);
}

function loginSuccess(acc) {
  document.getElementById('screen-login').classList.add('hidden');
  document.getElementById('screen-register').classList.add('hidden');
  document.getElementById('app').classList.add('show');
  var initials = ((acc.prenom||'')[0]||(acc.nom||'')[0]||acc.email[0]).toUpperCase();
  var ava = document.getElementById('user-ava');
  var uname = document.getElementById('user-name');
  var uemail = document.getElementById('user-email');
  if (ava) ava.textContent = initials||'U';
  if (uname) uname.textContent = (acc.prenom&&acc.nom) ? acc.prenom+' '+acc.nom : acc.nom||acc.email.split('@')[0];
  if (uemail) uemail.textContent = acc.email;
  toast('Bienvenue '+(acc.prenom||acc.nom||'')+' !', 'success');
  setTimeout(function(){ toast('Alerte : Stock critique — Huile palme 5L', 'error'); }, 2000);
}

function doLogout() {
  currentUser = null;
  document.getElementById('app').classList.remove('show');
  document.getElementById('screen-login').classList.remove('hidden');
  document.getElementById('screen-register').classList.add('hidden');
  document.getElementById('l-email').value = '';
  document.getElementById('l-pwd').value = '';
  document.getElementById('login-err').classList.remove('show');
  PANIER = []; updatePanierUI();
  toast('Déconnexion réussie. À bientôt !', 'success');
}

function showErr(el, msg) { el.textContent = msg; el.classList.add('show'); }
function val(id) { var e = document.getElementById(id); return e ? e.value.trim() : ''; }

function checkPwd(v) {
  var fill = document.getElementById('pw-fill'), lbl = document.getElementById('pw-lbl');
  if (!fill||!lbl) return;
  var score = 0;
  if (v.length >= 8) score++; if (/[A-Z]/.test(v)) score++; if (/[0-9]/.test(v)) score++; if (/[^A-Za-z0-9]/.test(v)) score++;
  var colors = ['#ccc','var(--r)','#F77737','var(--y)','var(--g)'];
  var labels = ['Entrez un mot de passe','Trop court','Faible','Moyen','Fort'];
  fill.style.width = (score/4*100)+'%'; fill.style.background = colors[score]||colors[4];
  lbl.textContent = v.length===0 ? 'Entrez un mot de passe' : (labels[score]||'Très fort');
  lbl.style.color = colors[score]||colors[4];
}

// ═══════════════ NAVIGATION ═══════════════
var TITLES = {
  dashboard:'Tableau de bord', supermarches:'Supermarchés', produits:'Produits & Stock',
  achats:'Achats', commandes:'Commandes', ventes:'Ventes & Caisse',
  employes:'Employés', fournisseurs:'Fournisseurs', rapports:'Rapports',
  ia:'Assistant IA', parametres:'Paramètres',
  reseaux:'Réseaux Sociaux', livraison:'Conditions de Livraison',
  confidentialite:'Politique de Confidentialité', faq:'FAQ & Centre d\'aide'
};

function goPage(p) {
  document.querySelectorAll('.page').forEach(function(x){ x.classList.remove('active'); });
  document.querySelectorAll('.nv').forEach(function(x){ x.classList.remove('active'); });
  var el = document.getElementById('page-'+p); if (el) el.classList.add('active');
  var ttl = document.getElementById('page-title'); if (ttl) ttl.textContent = TITLES[p]||p;
  document.querySelectorAll('.nv').forEach(function(n){
    if (n.getAttribute('onclick')&&n.getAttribute('onclick').indexOf("'"+p+"'")>-1) n.classList.add('active');
  });
  if (p==='achats') renderCat();
  if (p==='commandes') renderCmds();
  if (p==='produits') renderProds();
  if (p==='ia') { updateAIStats(); if (AI_MSGS.length===0) showWelcomeMsg(); }
  if (p==='faq') renderFaq();
  if (p==='rapports') { var e=document.getElementById('rpt-c'); if(e) e.textContent=CMDS.filter(function(c){return['en_attente','confirmee','livraison'].includes(c.statut);}).length; }
}

// ═══════════════ TOAST ═══════════════
function toast(msg, type) {
  type = type||'success';
  var icons = {success:'<img src="https://img.icons8.com/ios/18/007A3D/checkmark.png" alt="ok" style="width:14px;height:14px;vertical-align:middle">', error:'<img src="https://img.icons8.com/ios/18/CE1126/delete-sign.png" alt="non" style="width:14px;height:14px;vertical-align:middle">', warning:'!'};
  var w = document.getElementById('tw2'); if (!w) return;
  var el = document.createElement('div'); el.className = 'tst '+type;
  el.innerHTML = '<span class="tst-ico">'+icons[type]+'</span> '+msg;
  w.appendChild(el);
  setTimeout(function(){ el.style.opacity='0'; el.style.transform='translateY(14px)'; el.style.transition='all .3s'; setTimeout(function(){ el.remove(); },300); }, 3500);
}

// ═══════════════ MODAL ═══════════════
function openM(id) { document.getElementById(id).classList.add('open'); }
function closeM(id) { document.getElementById(id).classList.remove('open'); }
document.addEventListener('click', function(e){ if (e.target&&e.target.classList.contains('mo')) e.target.classList.remove('open'); });

// ═══════════════ NOTIFS ═══════════════
function toggleNotif() { document.getElementById('nov').classList.toggle('open'); document.getElementById('nbg2').classList.toggle('open'); }
function closeNotif() { document.getElementById('nov').classList.remove('open'); document.getElementById('nbg2').classList.remove('open'); }
function markRead() {
  document.querySelectorAll('.ni.unread').forEach(function(el){ el.classList.remove('unread'); });
  document.querySelectorAll('.ndtxt').forEach(function(el){ el.remove(); });
  var dot = document.getElementById('ndot'); if (dot) dot.style.display='none';
  toast('Toutes les notifications lues', 'success');
}
function addNotif(msg, type) {
  var nl = document.getElementById('nlist'); if (!nl) return;
  var el = document.createElement('div'); el.className = 'ni unread';
  el.innerHTML = '<div class="nico '+type+'"></div><div class="ntxt"><p>'+msg+'</p><span>À l\'instant</span></div><div class="ndtxt"></div>';
  nl.insertBefore(el, nl.firstChild);
  var dot = document.getElementById('ndot'); if (dot) dot.style.display='';
}

// ═══════════════ DARK MODE ═══════════════
var dark = false;
function toggleDark() {
  dark = !dark;
  var r = document.documentElement.style;
  r.setProperty('--bg', dark?'#0F1A12':'#F5F7F2'); r.setProperty('--tx', dark?'#E8F5EF':'#1A2A1A');
  r.setProperty('--br', dark?'#1E3A24':'#D8E8D8'); r.setProperty('--mu', dark?'#6B9B7B':'#6B7B6B');
  document.querySelectorAll('.cd,.sc,.smi,.acd,.cmdcd,.pp,.np,.ai-chat,.ai-topics,.ai-stats,.mdl,.ls,.faq-item,.dv,.social-card,.ss-card').forEach(function(el){ el.style.background = dark?'#162B1A':''; });
  toast(dark?'Mode sombre activé':'Mode clair activé', 'success');
}

// ═══════════════ MINI-BARS ═══════════════
function makeBars(id, vals, clrFn) {
  var el = document.getElementById(id); if (!el) return;
  var mx = Math.max.apply(null,vals)||1;
  el.innerHTML = vals.map(function(v,i){ var h=Math.round((v/mx)*100); return '<div class="mbar" style="height:'+h+'%;background:'+(clrFn?clrFn(i,v):'var(--g)')+'"></div>'; }).join('');
}

// ═══════════════ DONNÉES PRODUITS (avec vraies images) ═══════════════
var PRODS = [
  {id:1, nom:'Riz parfumé 25kg', img:'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=120&h=120&fit=crop', cat:'Alimentation', prix:18000, stock:87, sm:'Spar Bafoussam'},
  {id:2, nom:'Huile palme 5L', img:'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=120&h=120&fit=crop', cat:'Alimentation', prix:3500, stock:3, sm:'Auchan Yaoundé'},
  {id:3, nom:'Sucre cristal 1kg', img:'https://images.unsplash.com/photo-1581996322890-f59ee5f254c0?w=120&h=120&fit=crop', cat:'Alimentation', prix:800, stock:15, sm:'Casino Garoua'},
  {id:4, nom:'Farine de blé 5kg', img:'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=120&h=120&fit=crop', cat:'Alimentation', prix:4200, stock:45, sm:'Mahima Douala'},
  {id:5, nom:'Lait Dano 400g', img:'https://images.unsplash.com/photo-1563636619-e9143da7973b?w=120&h=120&fit=crop', cat:'Laitiers', prix:2200, stock:8, sm:'Mahima Douala'},
  {id:6, nom:'Yaourt Danone 125g', img:'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=120&h=120&fit=crop', cat:'Laitiers', prix:600, stock:60, sm:'Auchan Yaoundé'},
  {id:7, nom:'Coca-Cola 1.5L', img:'https://images.unsplash.com/photo-1554866585-cd94860890b7?w=120&h=120&fit=crop', cat:'Boissons', prix:1200, stock:245, sm:'Mahima Douala'},
  {id:8, nom:'Eau minérale 1.5L', img:'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=120&h=120&fit=crop', cat:'Boissons', prix:400, stock:500, sm:'Auchan Yaoundé'},
  {id:9, nom:'Bière Castel 65cl', img:'https://images.unsplash.com/photo-1608270586620-248524c67de9?w=120&h=120&fit=crop', cat:'Boissons', prix:800, stock:120, sm:'Casino Garoua'},
  {id:10, nom:'Jus Rani Mango', img:'https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=120&h=120&fit=crop', cat:'Boissons', prix:500, stock:88, sm:'Spar Bafoussam'},
  {id:11, nom:'Savon Omo 1kg', img:'https://images.unsplash.com/photo-1583947215259-38e31be8751f?w=120&h=120&fit=crop', cat:'Hygiène', prix:1500, stock:134, sm:'Auchan Yaoundé'},
  {id:12, nom:'Dentifrice Colgate', img:'https://images.unsplash.com/photo-1559591935-c0cfe8c7e6b8?w=120&h=120&fit=crop', cat:'Hygiène', prix:1200, stock:75, sm:'Mahima Douala'},
  {id:13, nom:'Pain de mie 500g', img:'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=120&h=120&fit=crop', cat:'Boulangerie', prix:600, stock:0, sm:'Mahima Douala'},
  {id:14, nom:'Croissant beurre', img:'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=120&h=120&fit=crop', cat:'Boulangerie', prix:350, stock:28, sm:'Auchan Yaoundé'},
  {id:15, nom:'Shampoing H&S', img:'https://images.unsplash.com/photo-1585751119414-ef2636f8aede?w=120&h=120&fit=crop', cat:'Beauté', prix:3800, stock:67, sm:'Spar Bafoussam'},
  {id:16, nom:'Crème Nivea 200ml', img:'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=120&h=120&fit=crop', cat:'Beauté', prix:2500, stock:42, sm:'Casino Garoua'},
  {id:17, nom:'Sel iodé 1kg', img:'https://images.unsplash.com/photo-1518110925495-5fe2fda0442c?w=120&h=120&fit=crop', cat:'Alimentation', prix:300, stock:200, sm:'Casino Garoua'},
  {id:18, nom:'Poisson fumé 500g', img:'https://images.unsplash.com/photo-1510130387422-82bed34b37e9?w=120&h=120&fit=crop', cat:'Alimentation', prix:2800, stock:30, sm:'Spar Bafoussam'},
  {id:19, nom:'Tomates concentrées 400g', img:'https://images.unsplash.com/photo-1546554137-f86b9593a222?w=120&h=120&fit=crop', cat:'Alimentation', prix:700, stock:95, sm:'Mahima Douala'},
  {id:20, nom:'Café Nescafé 200g', img:'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=120&h=120&fit=crop', cat:'Boissons', prix:4500, stock:55, sm:'Auchan Yaoundé'},
];

var CMDS = [
  {id:'CMD-001',date:'28/02/2025 09:12',client:'Jean-Baptiste Mvondo',tel:'+237 690 111 222',sm:'Auchan Yaoundé',pay:'Mobile Money',statut:'livree',type:'achat',items:[{nom:'Riz parfumé 25kg',img:'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=40&h=40&fit=crop',qty:2,prix:18000},{nom:'Huile palme 5L',img:'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=40&h=40&fit=crop',qty:1,prix:3500}],total:39500,notes:''},
  {id:'CMD-002',date:'28/02/2025 11:30',client:'Marie-Claire Atangana',tel:'+237 699 333 444',sm:'Mahima Douala',pay:'Carte bancaire',statut:'livraison',type:'achat',items:[{nom:'Coca-Cola 1.5L',img:'https://images.unsplash.com/photo-1554866585-cd94860890b7?w=40&h=40&fit=crop',qty:6,prix:1200},{nom:'Lait Dano 400g',img:'https://images.unsplash.com/photo-1563636619-e9143da7973b?w=40&h=40&fit=crop',qty:3,prix:2200}],total:13800,notes:'Livrer avant 15h'},
  {id:'CMD-003',date:'28/02/2025 13:45',client:'Paul Essomba',tel:'+237 677 555 666',sm:'Spar Bafoussam',pay:'Espèces',statut:'en_attente',type:'reservation',items:[{nom:'Farine de blé 5kg',img:'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=40&h=40&fit=crop',qty:4,prix:4200},{nom:'Sucre cristal 1kg',img:'https://images.unsplash.com/photo-1581996322890-f59ee5f254c0?w=40&h=40&fit=crop',qty:10,prix:800}],total:24800,notes:"Réserver jusqu'au 02/03"},
  {id:'CMD-004',date:'27/02/2025 16:20',client:'Sylvie Ngo Biyong',tel:'+237 656 777 888',sm:'Casino Garoua',pay:'Virement',statut:'confirmee',type:'achat',items:[{nom:'Eau minérale 1.5L',img:'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=40&h=40&fit=crop',qty:12,prix:400},{nom:'Savon Omo 1kg',img:'https://images.unsplash.com/photo-1583947215259-38e31be8751f?w=40&h=40&fit=crop',qty:3,prix:1500}],total:9300,notes:''},
];


// ═══════════════ SUPERMARCHÉS ═══════════════
var STORES = [
  { id:1, nom:'Auchan Yaoundé',  ville:'Yaoundé',    adresse:'Avenue Kennedy',          gerant:'M. Mbarga Paul',    tel:'+237 690 000 001', statut:'ouvert',      ca:'58M', employes:34, img:'https://images.unsplash.com/photo-1534723452862-4c874018d66d?w=200&h=200&fit=crop' },
  { id:2, nom:'Mahima Douala',   ville:'Douala',     adresse:'Rue Njo Njo, Akwa',       gerant:'Mme Fotso Claire',  tel:'+237 690 000 002', statut:'ouvert',      ca:'48M', employes:41, img:'https://images.unsplash.com/photo-1519566335946-e6f65f0f4fdf?w=200&h=200&fit=crop' },
  { id:3, nom:'Spar Bafoussam',  ville:'Bafoussam',  adresse:'Carrefour Commercial',    gerant:'M. Kamga Eric',     tel:'+237 690 000 003', statut:'maintenance', ca:'18M', employes:22, img:'https://images.unsplash.com/photo-1511388936680-5bbc5d0eb94e?w=200&h=200&fit=crop' },
  { id:4, nom:'Casino Garoua',   ville:'Garoua',     adresse:'Avenue de la République', gerant:'M. Hamadou',        tel:'+237 690 000 004', statut:'ouvert',      ca:'12M', employes:18, img:'https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=200&h=200&fit=crop' },
];
var smSeq = 5;

// Retourne la liste des noms pour les <select>
function getStoreNames() {
  return STORES.map(function(s){ return s.nom; });
}

// Remplit tous les <select> qui ont l'attribut data-sm-select
function refreshAllSMSelects() {
  var selects = document.querySelectorAll('[data-sm-select]');
  selects.forEach(function(sel) {
    var current = sel.value;
    sel.innerHTML = STORES.map(function(s){
      return '<option value="'+s.nom+'"'+(s.nom===current?' selected':'')+'>'+s.nom+'</option>';
    }).join('');
  });
}

// Rendu de la liste des supermarchés
function renderStores() {
  var list = document.getElementById('sml');
  if (!list) return;
  list.innerHTML = STORES.map(function(s){
    var stCls = s.statut==='ouvert' ? 'bgg' : s.statut==='maintenance' ? 'bgy' : 'bgr';
    var stLbl = s.statut==='ouvert' ? 'Ouvert' : s.statut==='maintenance' ? 'Maintenance' : 'Fermé';
    return '<div class="smi" id="smi-'+s.id+'">' +
      '<img src="'+s.img+'" class="sma" alt="'+s.nom+'">' +
      '<div class="sminf">' +
        '<h4>'+s.nom+'</h4>' +
        '<p>'+s.adresse+' — '+s.gerant+'</p>' +
        '<p style="font-size:11px;color:var(--mu)">'+s.tel+'</p>' +
        '<span class="badge '+stCls+'">'+stLbl+'</span>' +
      '</div>' +
      '<div class="smst">' +
        '<div><div class="smv">'+s.ca+'</div><div class="smlb">CA FCFA</div></div>' +
        '<div><div class="smv">'+s.employes+'</div><div class="smlb">Employés</div></div>' +
      '</div>' +
      '<div style="display:flex;gap:6px;margin-top:8px">' +
        '<button class="btn bo bsm" onclick="editSM('+s.id+')">Modifier</button>' +
        '<button class="btn bd bsm" onclick="supprimerSM('+s.id+')">Supprimer</button>' +
      '</div>' +
    '</div>';
  }).join('');

  // Mettre à jour le badge nb supermarchés dans le dashboard
  var nb = document.getElementById('nb-sm');
  if (nb) nb.textContent = STORES.length;
}

function ajouterSM() {
  var nom     = val('sm-n'); if (!nom) { toast('Entrez le nom du supermarché', 'warning'); return; }
  var ville   = document.getElementById('sm-v').value;
  var adresse = val('sm-a') || '';
  var gerant  = val('sm-g') || '';
  var tel     = val('sm-t') || '';
  var statut  = document.getElementById('sm-st').value || 'ouvert';
  var img     = val('sm-img') || 'https://images.unsplash.com/photo-1534723452862-4c874018d66d?w=200&h=200&fit=crop';

  STORES.push({ id:smSeq++, nom:nom, ville:ville, adresse:adresse, gerant:gerant, tel:tel, statut:statut, ca:'0', employes:0, img:img });

  // Sauvegarder dans localStorage
  try { localStorage.setItem('sm_stores', JSON.stringify(STORES)); } catch(e){}

  renderStores();
  refreshAllSMSelects();
  closeM('m-sm');
  toast('Supermarché "'+nom+'" ajouté !', 'success');
  addNotif('Nouveau supermarché : '+nom, 'green');
  // Réinitialiser le formulaire
  ['sm-n','sm-a','sm-g','sm-t','sm-img'].forEach(function(id){ var el=document.getElementById(id); if(el) el.value=''; });
}

function editSM(id) {
  var s = STORES.find(function(x){ return x.id===id; }); if (!s) return;
  // Pré-remplir le formulaire
  var n=document.getElementById('sm-n'), v=document.getElementById('sm-v'),
      a=document.getElementById('sm-a'), g=document.getElementById('sm-g'),
      t=document.getElementById('sm-t'), st=document.getElementById('sm-st'),
      img=document.getElementById('sm-img');
  if(n) n.value=s.nom; if(v) v.value=s.ville; if(a) a.value=s.adresse;
  if(g) g.value=s.gerant; if(t) t.value=s.tel; if(st) st.value=s.statut;
  if(img) img.value=s.img;
  // Changer le bouton pour "Modifier"
  var btn = document.getElementById('sm-save-btn');
  if (btn) { btn.textContent='Enregistrer modifications'; btn.onclick=function(){ saveSM(id); }; }
  var mh = document.querySelector('#m-sm .mh h3');
  if (mh) mh.textContent = 'Modifier le supermarché';
  openM('m-sm');
}

function saveSM(id) {
  var s = STORES.find(function(x){ return x.id===id; }); if (!s) return;
  s.nom     = val('sm-n') || s.nom;
  s.ville   = document.getElementById('sm-v').value;
  s.adresse = val('sm-a') || s.adresse;
  s.gerant  = val('sm-g') || s.gerant;
  s.tel     = val('sm-t') || s.tel;
  s.statut  = document.getElementById('sm-st').value;
  s.img     = val('sm-img') || s.img;
  try { localStorage.setItem('sm_stores', JSON.stringify(STORES)); } catch(e){}
  renderStores(); refreshAllSMSelects();
renderUsers();
renderPromos();
renderFideliteClients();
renderLivraisons();
renderRetours();
renderStatsClients();
renderVueLivreur();
applyRoleRestrictions();
initConfigLivePreview(); closeM('m-sm');
  toast('Supermarché modifié !', 'success');
  // Réinitialiser le bouton
  var btn = document.getElementById('sm-save-btn');
  if (btn) { btn.textContent='Ajouter'; btn.onclick=ajouterSM; }
  var mh = document.querySelector('#m-sm .mh h3');
  if (mh) mh.textContent = 'Nouveau supermarché';
}

function supprimerSM(id) {
  var s = STORES.find(function(x){ return x.id===id; }); if (!s) return;
  if (!confirm('Supprimer "'+s.nom+'" ? Cette action est irréversible.')) return;
  STORES = STORES.filter(function(x){ return x.id!==id; });
  try { localStorage.setItem('sm_stores', JSON.stringify(STORES)); } catch(e){}
  renderStores(); refreshAllSMSelects();
renderUsers();
renderPromos();
renderFideliteClients();
renderLivraisons();
renderRetours();
renderStatsClients();
renderVueLivreur();
applyRoleRestrictions();
initConfigLivePreview();
  toast('Supermarché supprimé', 'error');
}

function chargerStoresLocalStorage() {
  try {
    var stored = JSON.parse(localStorage.getItem('sm_stores') || 'null');
    if (stored && stored.length > 0) {
      STORES = stored;
      smSeq = Math.max.apply(null, STORES.map(function(s){ return s.id; })) + 1;
    }
  } catch(e) {}
}

var PANIER = [];
var cSeq = 5, cFilter = '';

// ═══════════════ PRODUITS ═══════════════
function fmt(n) { return n.toLocaleString('fr-FR')+' FCFA'; }

function renderProds() {
  var tb = document.getElementById('prod-tbody'); if (!tb) return;
  tb.innerHTML = PRODS.map(function(p){
    var scls = p.stock===0?'bgr':p.stock<10?'bgy':'bgg';
    var slbl = p.stock===0?'Rupture':p.stock<10?'Critique':'En stock';
    var col = p.stock===0?'var(--r)':p.stock<10?'#B8860B':'var(--tx)';
    var btn = p.stock<10 ? '<button class="btn bp bsm" onclick="reappro('+p.id+')">Réappro</button>' : '<button class="btn bo bsm">Modifier</button>';
    return '<tr><td><div style="display:flex;align-items:center;gap:9px"><img src="'+p.img+'" alt="'+p.nom+'" style="width:36px;height:36px;border-radius:7px;object-fit:cover;flex-shrink:0"> <span>'+p.nom+'</span></div></td><td>'+p.cat+'</td><td>'+p.prix.toLocaleString('fr-FR')+' FCFA</td><td style="font-weight:700;color:'+col+'">'+p.stock+'</td><td>'+p.sm+'</td><td><span class="badge '+scls+'">'+slbl+'</span></td><td>'+btn+'</td></tr>';
  }).join('');
  updateBadgeProd();
}

function reappro(id) {
  var p = PRODS.find(function(x){ return x.id===id; }); if (!p) return;
  p.stock += 50;
  toast('Réappro commandé pour '+p.nom, 'success');
  addNotif('Réappro : '+p.nom, 'green');
  renderProds(); renderCat();
}

function updateBadgeProd() {
  var n = PRODS.filter(function(p){ return p.stock<10; }).length;
  var b = document.getElementById('b-prod'); if (b) b.textContent = n;
  var rb = document.getElementById('rupt-badge'); if (rb) rb.textContent = n+' ruptures';
}

function ajouterProd() {
  var nom = val('pn'), prix = parseFloat((document.getElementById('pp')||{}).value)||0;
  var stock = parseInt((document.getElementById('ps')||{}).value)||0;
  if (!nom||prix<=0) { toast('Nom et prix requis', 'warning'); return; }
  var imgUrl = val('pimg') || 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=120&h=120&fit=crop';
  PRODS.push({id:PRODS.length+1, nom:nom, img:imgUrl, cat:document.getElementById('pc').value, prix:prix, stock:stock, sm:document.getElementById('psm').value});
  closeM('m-prod'); renderProds(); renderCat();
  toast('Produit "'+nom+'" ajouté !', 'success');
  ['pn','pp','ps','psl','pimg'].forEach(function(id){ var el=document.getElementById(id); if(el) el.value=''; });
}

// ═══════════════ PANIER ═══════════════
function getPanierTotal() { return PANIER.reduce(function(a,item){ var p=PRODS.find(function(x){ return x.id===item.id; }); return a+(p?p.prix*item.qty:0); },0); }
function getPanierCount() { return PANIER.reduce(function(a,i){ return a+i.qty; },0); }
function getPanierItem(id) { return PANIER.find(function(p){ return p.id===id; }); }

function updatePanierUI() {
  var cnt = getPanierCount(), tot = getPanierTotal();
  ['b-pan','pb-cnt','cf-cnt'].forEach(function(id){ var e=document.getElementById(id); if(e) e.textContent=cnt; });
  var fmtTot = fmt(tot);
  ['pb-tot','p-st','p-tot','cf-tot'].forEach(function(id){ var e=document.getElementById(id); if(e) e.textContent=fmtTot; });
  var cf = document.getElementById('cf'); if (cf) { if (cnt>0) cf.classList.add('show'); else cf.classList.remove('show'); }
}

function addToCart(id, qty) {
  qty = qty||1;
  var prod = PRODS.find(function(p){ return p.id===id; }); if (!prod) return;
  if (prod.stock===0) { toast('Rupture de stock !', 'error'); return; }
  var ex = getPanierItem(id);
  if (ex) { if (ex.qty+qty>prod.stock) { toast('Max : '+prod.stock+' unités', 'warning'); return; } ex.qty+=qty; }
  else PANIER.push({id:id, qty:qty});
  updatePanierUI();
  toast(prod.nom+' ajouté au panier', 'success');
}

function removeFromCart(id) { PANIER = PANIER.filter(function(p){ return p.id!==id; }); updatePanierUI(); renderPanier(); renderCat(); }

function updateCartQty(id, d) {
  var prod=PRODS.find(function(p){ return p.id===id; }), item=getPanierItem(id); if (!item) return;
  var nq = item.qty+d;
  if (nq<=0) { removeFromCart(id); return; }
  if (nq>prod.stock) { toast('Max: '+prod.stock, 'warning'); return; }
  item.qty = nq; updatePanierUI(); renderPanier();
}

function viderPanier() {
  if (PANIER.length===0) return;
  PANIER = []; updatePanierUI(); renderPanier(); renderCat();
  toast('Panier vidé', 'warning');
}

function renderPanier() {
  var b = document.getElementById('pbody'); if (!b) return;
  if (PANIER.length===0) {
    b.innerHTML = '<div class="empty"><img src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=80&h=80&fit=crop" style="width:70px;height:70px;border-radius:12px;object-fit:cover;margin-bottom:10px"><h3>Panier vide</h3><p>Parcourez le catalogue pour ajouter des produits</p></div>';
    return;
  }
  b.innerHTML = PANIER.map(function(item){
    var p = PRODS.find(function(x){ return x.id===item.id; }); if (!p) return '';
    return '<div class="pit"><img src="'+p.img+'" alt="'+p.nom+'" class="pit-img"><div class="pinf"><div class="pnm">'+p.nom+'</div><div class="pun">'+p.prix.toLocaleString('fr-FR')+' FCFA/u</div></div>'+
      '<div class="pqt"><div class="qb" onclick="updateCartQty('+p.id+',-1)">−</div><span>'+item.qty+'</span><div class="qb" onclick="updateCartQty('+p.id+',1)">+</div></div>'+
      '<div class="ptot">'+(p.prix*item.qty).toLocaleString('fr-FR')+' FCFA</div><div class="prm" onclick="removeFromCart('+p.id+')"><img src="https://img.icons8.com/ios/18/CE1126/delete-sign.png" alt="fermer" style="width:14px;height:14px;vertical-align:middle"></div></div>';
  }).join('');
}

function openPanier() { renderPanier(); document.getElementById('pov').classList.add('open'); }
function closePanier() { document.getElementById('pov').classList.remove('open'); }

// ═══════════════ CATALOGUE ═══════════════
function renderCat() {
  var sm = (document.getElementById('f-sm')||{}).value||'';
  var cat = (document.getElementById('f-cat')||{}).value||'';
  var srch = ((document.getElementById('f-srch')||{}).value||'').toLowerCase();
  var liste = PRODS.filter(function(p){ return (!sm||p.sm===sm)&&(!cat||p.cat===cat)&&(!srch||p.nom.toLowerCase().includes(srch)); });
  var grid = document.getElementById('agrid'); if (!grid) return;
  if (liste.length===0) {
    grid.innerHTML = '<div class="empty" style="grid-column:1/-1"><img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop" style="width:60px;height:60px;border-radius:10px;object-fit:cover;margin-bottom:10px"><h3>Aucun produit trouvé</h3><p>Modifiez vos critères</p></div>';
    return;
  }
  grid.innerHTML = liste.map(function(p){
    var inCart = getPanierItem(p.id); var qic = inCart?inCart.qty:0;
    var sc = p.stock===0?'var(--r)':p.stock<10?'#B8860B':'#6B7B6B';
    var sl = p.stock===0?'Rupture de stock':p.stock<10?p.stock+' restants en stock':p.stock+' en stock';
    var statusBadge = p.stock===0?'<span class="psbadge red">Rupture</span>':p.stock<10?'<span class="psbadge orange">Stock faible</span>':'<span class="psbadge green">Disponible</span>';
    var btn;
    if (p.stock===0) btn = '<button class="acbtn" disabled>Indisponible</button>';
    else if (inCart) btn = '<div class="qc"><div class="qb" onclick="chQty('+p.id+',-1)">−</div><span class="qv" id="lq'+p.id+'">'+(qic||1)+'</span><div class="qb" onclick="chQty('+p.id+',1)">+</div></div><button class="acbtn rm" onclick="removeFromCart('+p.id+');renderCat()">Retirer ('+qic+')</button>';
    else btn = '<div class="qc"><div class="qb" onclick="chQty('+p.id+',-1)">−</div><span class="qv" id="lq'+p.id+'">1</span><div class="qb" onclick="chQty('+p.id+',1)">+</div></div><button class="acbtn" onclick="addFromCard('+p.id+')">Ajouter au panier</button>';
    return '<div class="acd'+(inCart?' ic':'')+'"><div class="aimg-wrap"><img src="'+p.img+'" alt="'+p.nom+'" class="acd-img" onerror="this.src=\'https://images.unsplash.com/photo-1542838132-92c53300491e?w=120&h=120&fit=crop\'">'+statusBadge+'</div><div class="anm">'+p.nom+'</div><div class="acat">'+p.cat+'</div><div class="apr">'+p.prix.toLocaleString('fr-FR')+' FCFA</div>'+btn+'</div>';
  }).join('');
}

function chQty(id, d) { var el=document.getElementById('lq'+id); if (!el) return; var p=PRODS.find(function(x){ return x.id===id; }); el.textContent=Math.max(1,Math.min(parseInt(el.textContent)+d,p.stock)); }
function addFromCard(id) { var el=document.getElementById('lq'+id); addToCart(id, el?parseInt(el.textContent):1); renderCat(); }

// ═══════════════ COMMANDES ═══════════════
var ST = {en_attente:{lbl:'En attente',cls:'bgy'}, confirmee:{lbl:'Confirmée',cls:'bgb'}, livraison:{lbl:'En livraison',cls:'bgy'}, livree:{lbl:'Livrée',cls:'bgg'}, annulee:{lbl:'Annulée',cls:'bgr'}};
var TLS = ['En attente','Confirmée','En livraison','Livrée'];
var STS = {en_attente:0, confirmee:1, livraison:2, livree:3, annulee:-1};

function filterCmd(f, btn) {
  cFilter = f;
  document.querySelectorAll('.ft').forEach(function(t){ t.classList.remove('active'); });
  if (btn) btn.classList.add('active');
  renderCmds();
}

function updateBadgeCmd() {
  var n = CMDS.filter(function(c){ return ['en_attente','confirmee','livraison'].includes(c.statut); }).length;
  var b = document.getElementById('b-cmd'); if (b) b.textContent = n;
}

function renderCmds() {
  var list = document.getElementById('cmd-list'); if (!list) return;
  var fil = cFilter ? CMDS.filter(function(c){ return c.statut===cFilter; }) : CMDS;
  if (fil.length===0) {
    list.innerHTML = '<div class="empty"><h3>Aucune commande</h3><p>Aucune commande dans cette catégorie</p><button class="btn bp" onclick="openM(\'m-cmd\')">Créer une commande</button></div>';
    return;
  }
  list.innerHTML = fil.map(function(cmd){
    var st = ST[cmd.statut], step = STS[cmd.statut];
    var tl = cmd.type==='reservation' ? '<span class="badge bgb" style="margin-left:7px">Réservation</span>' : '';
    var tlh = '';
    if (cmd.statut!=='annulee') {
      tlh = '<div class="tl">';
      TLS.forEach(function(s,i){
        if (i>0) tlh += '<div class="tlln'+(i<=step?' done':'')+'"></div>';
        tlh += '<div class="tls"><div class="tld'+(i<step?' done':i===step?' curr':'')+'">'+( i<step?'<img src="https://img.icons8.com/ios/18/007A3D/checkmark.png" alt="ok" style="width:14px;height:14px;vertical-align:middle">':i+1)+'</div><div class="tll">'+s+'</div></div>';
      });
      tlh += '</div>';
    }
    var acts = '';
    if (cmd.statut==='en_attente') acts = '<button class="btn bp bsm" onclick="updSt(\''+cmd.id+'\',\'confirmee\')">Confirmer</button><button class="btn bd bsm" onclick="updSt(\''+cmd.id+'\',\'annulee\')">Annuler</button>';
    else if (cmd.statut==='confirmee') acts = '<button class="btn bp bsm" onclick="updSt(\''+cmd.id+'\',\'livraison\')">Expédier</button><button class="btn bd bsm" onclick="updSt(\''+cmd.id+'\',\'annulee\')">Annuler</button>';
    else if (cmd.statut==='livraison') acts = '<button class="btn bp bsm" onclick="updSt(\''+cmd.id+'\',\'livree\')">Marquer livrée</button>';
    var items = cmd.items.map(function(it){ return '<div class="cmdr"><div style="display:flex;align-items:center;gap:7px"><img src="'+it.img+'" style="width:28px;height:28px;border-radius:5px;object-fit:cover"> <span>'+it.nom+' × '+it.qty+'</span></div><span style="font-weight:700">'+(it.prix*it.qty).toLocaleString('fr-FR')+' FCFA</span></div>'; }).join('');
    if (cmd.notes) items += '<div style="font-size:11px;color:var(--mu);margin-top:4px;font-style:italic">'+cmd.notes+'</div>';
    return '<div class="cmdcd"><div class="cmdh"><div><div class="cmdid">'+cmd.id+' '+tl+'</div><div class="cmdm">'+cmd.date+' — '+cmd.sm+' — '+cmd.pay+'</div><div class="cmdm">'+cmd.client+' — '+cmd.tel+'</div></div><span class="badge '+st.cls+'">'+st.lbl+'</span></div>'+tlh+'<div class="cmdi">'+items+'</div><div class="cmdf"><div class="cmdt">'+cmd.total.toLocaleString('fr-FR')+' FCFA</div><div style="display:flex;gap:6px">'+acts+'<button class="btn bo bsm" onclick="toast(\'Impression '+cmd.id+'...\',\'success\')">Imprimer</button></div></div></div>';
  }).join('');
}

function updSt(id, ns) {
  var cmd = CMDS.find(function(c){ return c.id===id; }); if (!cmd) return;
  cmd.statut = ns; updateBadgeCmd(); renderCmds();
  var msgs = {confirmee:'Commande '+id+' confirmée', livraison:'Commande '+id+' expédiée', livree:'Commande '+id+' livrée', annulee:'Commande '+id+' annulée'};
  var types = {confirmee:'success', livraison:'warning', livree:'success', annulee:'error'};
  toast(msgs[ns], types[ns]);
  addNotif(msgs[ns], types[ns]==='success'?'green':types[ns]==='error'?'red':'yellow');

  // Mise à jour Supabase + SMS automatique au client
  if (typeof DB !== 'undefined') {
    DB.mettreAJourStatut(id, ns);
  }
  if (typeof PAIEMENT !== 'undefined' && cmd.tel) {
    PAIEMENT.notifierChangementStatut(cmd, ns).then(function(r){
      if (r && !r.simule) toast('SMS envoyé à '+cmd.client, 'success');
    });
  }
}

function passerCmd(type) {
  if (PANIER.length===0) { toast('Panier vide !', 'warning'); return; }
  var sm = document.getElementById('p-sm').value;
  var pay = document.getElementById('p-pay').value;
  var client = (document.getElementById('p-cli').value.trim())||'Client Comptoir';
  var tel = (document.getElementById('p-tel').value.trim())||'—';
  var items = PANIER.map(function(item){ var p=PRODS.find(function(x){ return x.id===item.id; }); return {nom:p.nom,img:p.img,qty:item.qty,prix:p.prix}; });
  var total = getPanierTotal();
  var now = new Date();
  var ds = now.toLocaleDateString('fr-FR')+' '+now.toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'});
  var newCmd = {id:'CMD-00'+cSeq++,date:ds,client:client,tel:tel,sm:sm,pay:pay,statut:'en_attente',type:type,items:items,total:total,notes:''};
  CMDS.unshift(newCmd); viderPanier(); closePanier(); updateBadgeCmd();
  toast((type==='reservation'?'Réservation ':'Commande ')+newCmd.id+' créée !', 'success');
  addNotif(newCmd.id+' — '+client, 'green');
  goPage('commandes');
}

function creerCmdManuelle() {
  var client = val('cc'), produits = val('cprod'), montant = parseFloat((document.getElementById('cmt')||{}).value)||0;
  var type = (document.getElementById('cty')||{}).value||'achat';
  if (!client||!produits||montant<=0) { toast('Remplissez tous les champs', 'warning'); return; }
  var now = new Date();
  var ds = now.toLocaleDateString('fr-FR')+' '+now.toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'});
  var newCmd = {id:'CMD-00'+cSeq++,date:ds,client:client,tel:val('ctel')||'—',sm:document.getElementById('csm').value,pay:document.getElementById('cpay').value,statut:'en_attente',type:type,items:[{nom:produits,img:'https://images.unsplash.com/photo-1583947215259-38e31be8751f?w=40&h=40&fit=crop',qty:1,prix:montant}],total:montant,notes:val('cnotes')};
  CMDS.unshift(newCmd); updateBadgeCmd(); closeM('m-cmd'); renderCmds();
  toast((type==='reservation'?'Réservation ':'Commande ')+newCmd.id+' créée !', 'success');
  ['cc','ctel','cprod','cmt','cnotes'].forEach(function(id){ var el=document.getElementById(id); if(el) el.value=''; });
}

// ═══════════════ FORMULAIRES ═══════════════
// ajouterSM moved to STORES section above

function ajouterEmp() {
  var p = val('ep'), n = val('en');
  if (!p||!n) { toast('Prénom et nom requis', 'warning'); return; }
  var tb = document.getElementById('emp-tbody');
  if (tb) {
    var tr = document.createElement('tr');
    tr.innerHTML = '<td>'+p+' '+n+'</td><td>'+document.getElementById('epo').value+'</td><td>'+document.getElementById('esm').value+'</td><td>'+(val('et')||'—')+'</td><td>'+(parseInt((document.getElementById('esal')||{}).value)||0).toLocaleString('fr-FR')+' FCFA</td><td><span class="badge bgg">Actif</span></td>';
    tb.insertBefore(tr, tb.firstChild);
  }
  closeM('m-emp'); toast(p+' '+n+' ajouté !', 'success');
  ['ep','en','et','esal'].forEach(function(id){ var el=document.getElementById(id); if(el) el.value=''; });
}

function ajouterFour() {
  var n = val('fn'); if (!n) { toast('Nom requis', 'warning'); return; }
  closeM('m-four'); toast('Fournisseur "'+n+'" ajouté !', 'success');
  document.getElementById('fn').value = '';
}

// ═══════════════ ASSISTANT IA ═══════════════
var AI_MSGS = [];
var AI_THINKING = false;

function getAppContext() {
  var ruptures = PRODS.filter(function(p){ return p.stock===0; });
  var critiques = PRODS.filter(function(p){ return p.stock>0&&p.stock<10; });
  var cmdActives = CMDS.filter(function(c){ return ['en_attente','confirmee','livraison'].includes(c.statut); });
  return 'Tu es l\'Assistant IA de SuperMarché CM, expert en gestion de supermarchés au Cameroun. Réponds toujours en français, de façon concise avec des recommandations pratiques adaptées au contexte camerounais (FCFA, Mobile Money).\n\nDONNÉES ACTUELLES :\n- 8 supermarchés (Yaoundé, Douala, Bafoussam, Garoua...)\n- CA mensuel : 142 millions FCFA (+18%)\n- 247 employés\n- Ruptures ('+ruptures.length+') : '+ruptures.map(function(p){ return p.nom+'('+p.sm+')'; }).join(', ')+'\n- Stock critique ('+critiques.length+') : '+critiques.map(function(p){ return p.nom+'('+p.stock+'u)'; }).join(', ')+'\n- Commandes actives : '+cmdActives.length;
}

function showWelcomeMsg() {
  var msgs = document.getElementById('ai-msgs'); if (!msgs) return;
  var now = new Date();
  var timeStr = now.getHours()+':'+String(now.getMinutes()).padStart(2,'0');
  var el = document.createElement('div'); el.className = 'msg ai';
  el.innerHTML = '<div class="msg-ava ai-ava-sm"><img src="https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=40&h=40&fit=crop" style="width:100%;height:100%;border-radius:50%;object-fit:cover"></div><div><div class="msg-bub">Bonjour ! Je suis votre <strong>Assistant IA SuperMarché CM</strong>, propulsé par Claude.<br><br>Je connais vos données en temps réel — stocks, ventes, commandes — et peux vous aider à prendre de meilleures décisions. Que souhaitez-vous analyser ?</div><div class="msg-time">'+timeStr+'</div></div>';
  msgs.appendChild(el);
  AI_MSGS.push({role:'assistant', content:'Bonjour ! Je suis votre Assistant IA. Que souhaitez-vous analyser ?'});
}

function askAI(question) {
  goPage('ia');
  setTimeout(function(){ var inp=document.getElementById('ai-inp'); if(inp){ inp.value=question; sendAI(); } }, 200);
}

function clearChat() {
  AI_MSGS = [];
  var msgs = document.getElementById('ai-msgs'); if (msgs) msgs.innerHTML = '';
  showWelcomeMsg();
  toast('Conversation effacée', 'success');
}

function aiKeyDown(e) { if (e.key==='Enter'&&!e.shiftKey) { e.preventDefault(); sendAI(); } }

async function sendAI() {
  var inp = document.getElementById('ai-inp');
  var sendBtn = document.getElementById('ai-send-btn');
  var msgs = document.getElementById('ai-msgs');
  if (!inp||!msgs||AI_THINKING) return;
  var question = inp.value.trim(); if (!question) return;
  inp.value = ''; inp.style.height = '44px';
  AI_THINKING = true; if (sendBtn) sendBtn.disabled = true;
  var now = new Date();
  var timeStr = now.getHours()+':'+String(now.getMinutes()).padStart(2,'0');
  var initials = currentUser ? ((currentUser.prenom||currentUser.nom||'V')[0]).toUpperCase() : 'V';
  var userEl = document.createElement('div'); userEl.className = 'msg user';
  userEl.innerHTML = '<div class="msg-ava" style="background:var(--y);color:var(--gd);font-weight:700;font-size:11px">'+initials+'</div><div><div class="msg-bub">'+question.replace(/</g,'&lt;').replace(/>/g,'&gt;')+'</div><div class="msg-time">'+timeStr+'</div></div>';
  msgs.appendChild(userEl); msgs.scrollTop = msgs.scrollHeight;
  AI_MSGS.push({role:'user', content:question});
  var typingEl = document.createElement('div'); typingEl.className = 'msg ai';
  typingEl.innerHTML = '<div class="msg-ava ai-ava-sm"><img src="https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=40&h=40&fit=crop" style="width:100%;height:100%;border-radius:50%;object-fit:cover"></div><div><div class="msg-bub"><div class="tdots"><span></span><span></span><span></span></div></div></div>';
  msgs.appendChild(typingEl); msgs.scrollTop = msgs.scrollHeight;
  try {
    var response = await fetch('https://api.anthropic.com/v1/messages', {
      method:'POST', headers:{'Content-Type':'application/json'},
      body:JSON.stringify({model:'claude-sonnet-4-20250514', max_tokens:1000, system:getAppContext(), messages:AI_MSGS.filter(function(m){ return m.content; })})
    });
    var data = await response.json();
    var reply = data.content&&data.content.length>0 ? data.content.map(function(b){ return b.text||''; }).join('') : data.error ? 'Erreur : '+(data.error.message||'Erreur inconnue') : 'Réponse inattendue. Réessayez.';
    typingEl.remove();
    var aiEl = document.createElement('div'); aiEl.className = 'msg ai';
    aiEl.innerHTML = '<div class="msg-ava ai-ava-sm"><img src="https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=40&h=40&fit=crop" style="width:100%;height:100%;border-radius:50%;object-fit:cover"></div><div><div class="msg-bub">'+reply.replace(/\n/g,'<br>').replace(/\*\*(.*?)\*\*/g,'<strong>$1</strong>')+'</div><div class="msg-time">'+timeStr+'</div></div>';
    msgs.appendChild(aiEl); msgs.scrollTop = msgs.scrollHeight;
    AI_MSGS.push({role:'assistant', content:reply});
  } catch(err) {
    typingEl.remove();
    var errEl2 = document.createElement('div'); errEl2.className = 'msg ai';
    errEl2.innerHTML = '<div class="msg-ava ai-ava-sm"><img src="https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=40&h=40&fit=crop" style="width:100%;height:100%;border-radius:50%;object-fit:cover"></div><div><div class="msg-bub">Impossible de contacter l\'IA. Vérifiez votre connexion internet.</div></div>';
    msgs.appendChild(errEl2); msgs.scrollTop = msgs.scrollHeight;
  }
  AI_THINKING = false; if (sendBtn) sendBtn.disabled = false; if (inp) inp.focus();
}

function updateAIStats() {
  var rupt = PRODS.filter(function(p){ return p.stock<10; }).length;
  var cmdsAct = CMDS.filter(function(c){ return ['en_attente','confirmee','livraison'].includes(c.statut); }).length;
  var e1=document.getElementById('ai-rupt'), e2=document.getElementById('ai-cmds');
  if(e1) e1.textContent=rupt; if(e2) e2.textContent=cmdsAct;
}

document.addEventListener('input', function(e){
  if (e.target&&e.target.classList.contains('ai-inp')) {
    e.target.style.height='44px'; e.target.style.height=Math.min(e.target.scrollHeight,110)+'px';
  }
});

// ═══════════════ FAQ ═══════════════
var FAQ_DATA = [
  {cat:'compte', q:'Comment créer mon compte SuperMarché CM ?', a:'<p>Cliquez sur <strong>"Créer un compte gratuit"</strong> depuis la page de connexion, remplissez vos informations et choisissez un mot de passe sécurisé. Connexion automatique après validation.</p>'},
  {cat:'compte', q:'Comment me connecter à mon compte ?', a:'<p>Entrez votre <strong>adresse e-mail</strong> et votre <strong>mot de passe</strong>, puis cliquez sur "Se connecter". Pour une démo sans compte, cliquez sur le bouton <strong>"Démo sans inscription"</strong>.</p>'},
  {cat:'compte', q:"J'ai oublié mon mot de passe. Comment le récupérer ?", a:'<p>Cliquez sur "Mot de passe oublié ?" sur la page de connexion. Vous recevrez un lien de réinitialisation par email dans les 5 minutes.</p>'},
  {cat:'compte', q:'Puis-je gérer plusieurs supermarchés avec un seul compte ?', a:'<p>Oui. Depuis votre tableau de bord, administrez plusieurs supermarchés avec leurs propres données. Allez dans <strong>Supermarchés → Ajouter</strong>.</p>'},
  {cat:'commande', q:'Comment passer une commande ?', a:'<p>Via le module <strong>Achats</strong> : parcourez le catalogue avec les vraies photos des produits, ajoutez au panier, confirmez ou réservez. Vous recevez une confirmation par SMS et WhatsApp.</p>'},
  {cat:'commande', q:'Quelle est la différence entre "Achat" et "Réservation" ?', a:'<p><strong>Achat :</strong> paiement immédiat, commande préparée tout de suite.<br><strong>Réservation :</strong> produits mis de côté, paiement à la livraison ou au retrait. Badge bleu dans votre liste.</p>'},
  {cat:'commande', q:'Comment suivre ma commande ?', a:'<p>Page <strong>Commandes</strong>, statuts en temps réel :<br>En attente → Confirmée → En livraison → Livrée</p>'},
  {cat:'commande', q:'Puis-je annuler une commande ?', a:'<ul><li><strong>En attente :</strong> annulation gratuite</li><li><strong>Confirmée :</strong> frais de 1 000 FCFA</li><li><strong>En livraison :</strong> impossible</li></ul>'},
  {cat:'livraison', q:'Quelles sont les zones de livraison ?', a:'<p>8 villes : Yaoundé, Douala (express 2-4h) · Bafoussam, Garoua, Maroua, Ngaoundéré (24h) · Kribi, Limbé (48h). Zones rurales : devis sur demande.</p>'},
  {cat:'livraison', q:'Combien coûte la livraison ?', a:'<ul><li>Zone 1 centre-ville : 2 000 FCFA</li><li>Zone 2 périphérie : 3 500 FCFA</li><li>Zone 3 grandes villes : 5 000 FCFA</li><li>Zone 4 villes secondaires : 7 500 FCFA</li></ul><p style="background:#E8F5EF;padding:8px;border-radius:6px;margin-top:6px"><strong>Gratuit</strong> pour commandes ≥ 50 000 FCFA (zones 1 & 2)</p>'},
  {cat:'livraison', q:'Quels sont les horaires de livraison ?', a:'<ul><li>Lundi — Samedi : 8h à 20h</li><li>Dimanche : 9h à 17h (zones principales)</li><li>Jours fériés : service réduit</li></ul>'},
  {cat:'paiement', q:'Quels modes de paiement acceptez-vous ?', a:'<ul><li>Espèces à la livraison ou en magasin</li><li>MTN Mobile Money</li><li>Orange Money</li><li>Carte bancaire (Visa, Mastercard)</li><li>Virement bancaire (B2B)</li></ul>'},
  {cat:'paiement', q:'Le paiement Mobile Money est-il sécurisé ?', a:'<p>Oui. Nous utilisons les API officielles de MTN Cameroun et Orange Cameroun. Votre numéro n\'est jamais partagé avec des tiers.</p>'},
  {cat:'ia', q:"Comment fonctionne l'Assistant IA ?", a:'<p>Propulsé par <strong>Claude d\'Anthropic</strong>, il connaît vos données en temps réel et peut analyser vos performances, recommander des réapprovisionnements et conseiller sur la gestion.</p>'},
  {cat:'ia', q:'Mes conversations avec l\'IA sont-elles confidentielles ?', a:'<p>Oui : chiffrement HTTPS, suppression automatique après 30 jours, jamais utilisées sans consentement pour entraîner des modèles.</p>'},
  {cat:'stock', q:'Comment gérer les alertes de rupture de stock ?', a:'<p>Le tableau de bord affiche toutes les alertes avec les photos des produits. Dans <strong>Produits & Stock</strong>, cliquez sur <strong>Réappro</strong> pour commander 50 unités supplémentaires.</p>'},
  {cat:'technique', q:"L'application fonctionne-t-elle sur mobile ?", a:'<p>Oui, entièrement responsive sur Android, iOS, tablettes et desktop. Application mobile native prévue au 2ème trimestre 2025.</p>'},
  {cat:'technique', q:"Que faire si l'application est lente ou buggée ?", a:'<p>Rechargez la page (F5), videz le cache navigateur, essayez Chrome. Si le problème persiste : support@supermarche.cm</p>'},
];

var currentFaqCat = 'all';
function filterFaq(cat, btn) {
  currentFaqCat = cat;
  document.querySelectorAll('.faq-cat').forEach(function(b){ b.classList.remove('active'); });
  if (btn) btn.classList.add('active');
  renderFaq();
}
function renderFaq() {
  var list = document.getElementById('faq-list'); if (!list) return;
  var filtered = currentFaqCat==='all' ? FAQ_DATA : FAQ_DATA.filter(function(f){ return f.cat===currentFaqCat; });
  var icons = {compte:'<img src="https://img.icons8.com/ios/24/007A3D/user.png" alt="utilisateur" style="width:20px;height:20px;vertical-align:middle">', commande:'<img src="https://img.icons8.com/ios/24/007A3D/clipboard.png" alt="liste" style="width:20px;height:20px;vertical-align:middle">', livraison:'<img src="https://img.icons8.com/ios/24/007A3D/delivery-truck.png" alt="livraison" style="width:20px;height:20px;vertical-align:middle">', paiement:'<img src="https://img.icons8.com/ios/24/007A3D/bank-card.png" alt="paiement" style="width:20px;height:20px;vertical-align:middle">', ia:'<img src="https://img.icons8.com/ios/24/007A3D/robot.png" alt="ia" style="width:20px;height:20px;vertical-align:middle">', stock:'<img src="https://img.icons8.com/ios/24/007A3D/box.png" alt="produit" style="width:20px;height:20px;vertical-align:middle">', technique:'<img src="https://img.icons8.com/ios/24/007A3D/settings.png" alt="parametres" style="width:20px;height:20px;vertical-align:middle">'};
  list.innerHTML = filtered.map(function(f,i){
    return '<div class="faq-item" id="faq-'+i+'"><div class="faq-q" onclick="toggleFaq('+i+')"><span class="ico">'+icons[f.cat]+'</span><span style="flex:1">'+f.q+'</span><span class="arr">&#9660;</span></div><div class="faq-a">'+f.a+'</div></div>';
  }).join('');
}
function toggleFaq(i) {
  var el = document.getElementById('faq-'+i); if (!el) return;
  var isOpen = el.classList.contains('open');
  document.querySelectorAll('.faq-item.open').forEach(function(e){ e.classList.remove('open'); });
  if (!isOpen) el.classList.add('open');
}

// ═══════════════ SYNC BOUTIQUE EN LIGNE ═══════════════
// Charge les commandes passées depuis la boutique client (boutique.html)
async function syncBoutiqueOrders() {
  // Charger depuis Supabase si actif
  if (typeof DB !== 'undefined' && DB.estActif()) {
    try {
      var cmdsDb = await DB.chargerCommandes();
      if (cmdsDb && cmdsDb.length > 0) {
        cmdsDb.forEach(function(cmd) {
          var exists = CMDS.find(function(c){ return c.id === cmd.id; });
          if (!exists) {
            var items = (cmd.items || []).map(function(it) {
              return { nom:it.nom, img:it.img||'https://images.unsplash.com/photo-1542838132-92c53300491e?w=40&h=40&fit=crop', qty:it.qte||it.qty||1, prix:it.prix };
            });
            CMDS.unshift({ id:cmd.id, date:cmd.date, client:cmd.client, tel:cmd.tel, sm:cmd.supermarche||'Auchan Yaoundé', pay:cmd.paiement||'Mobile Money', statut:cmd.statut||'en_attente', type:'achat', items:items, total:cmd.total||0, notes:(cmd.notes||'')+(cmd.source==='boutique_en_ligne'?' | <img src="https://img.icons8.com/ios/24/007A3D/globe.png" alt="web" style="width:20px;height:20px;vertical-align:middle"> En ligne':'') });
          }
        });
        updateBadgeCmd(); renderCmds();
        return;
      }
    } catch(e) { console.warn('Supabase sync error:', e); }
  }

  // Fallback localStorage
  try {
    var stored = JSON.parse(localStorage.getItem('sm_commandes') || '[]');
    stored.forEach(function(cmd) {
      // Vérifier que la commande n'est pas déjà dans CMDS
      var exists = CMDS.find(function(c){ return c.id === cmd.id; });
      if (!exists && cmd.source === 'boutique_en_ligne') {
        // Adapter le format boutique -> format gérant
        var items = (cmd.items || []).map(function(it) {
          return {
            nom:   it.nom,
            img:   it.img || 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=40&h=40&fit=crop',
            qty:   it.qte || it.qty || 1,
            prix:  it.prix
          };
        });
        CMDS.unshift({
          id:     cmd.id,
          date:   cmd.date,
          client: cmd.client,
          tel:    cmd.tel,
          sm:     cmd.supermarche || cmd.sm || 'Auchan Yaoundé',
          pay:    cmd.paiement || cmd.pay || 'Mobile Money',
          statut: cmd.statut || 'en_attente',
          type:   'achat',
          items:  items,
          total:  cmd.total,
          notes:  (cmd.notes ? cmd.notes + ' | ' : '') + '<img src="https://img.icons8.com/ios/24/007A3D/globe.png" alt="web" style="width:20px;height:20px;vertical-align:middle"> Commande en ligne' + (cmd.ville ? ' — ' + cmd.ville : '') + (cmd.adresse ? ' — ' + cmd.adresse : '')
        });
      }
    });
  } catch(e) { console.warn('Sync boutique:', e); }
}

// Écouter les nouvelles commandes en temps réel (autre onglet)
window.addEventListener('storage', function(e) {
  if (e.key === 'sm_commandes') {
    syncBoutiqueOrders();
    renderCmds();
    updateBadgeCmd();
    toast('Nouvelle commande en ligne reçue !', 'success');
  }
});

// Écoute temps réel Supabase (nouvelles commandes depuis n'importe où)
if (typeof DB !== 'undefined') {
  DB.ecouterNouvellesCommandes(function(nouvelleCmd) {
    toast('<img src="https://img.icons8.com/ios/24/007A3D/shopping-cart.png" alt="panier" style="width:20px;height:20px;vertical-align:middle"> Nouvelle commande en ligne : ' + nouvelleCmd.id, 'success');
    addNotif('Nouvelle commande : ' + nouvelleCmd.client + ' — ' + (nouvelleCmd.total||0).toLocaleString('fr-FR') + ' FCFA', 'green');
    syncBoutiqueOrders();
  });
}

// Lien rapide vers la boutique dans le dashboard
function openBoutique() {
  window.open('boutique.html', '_blank');
}

// ═══════════════ INIT ═══════════════
chargerStoresLocalStorage();
chargerConfig();
initUsers();
initPromos();
initFidelite();
initLivraisons();
initRetours();
syncBoutiqueOrders();
makeBars('weekBars',[32,48,41,55,70,88,44],function(i){ return i===5?'var(--y)':'var(--g)'; });
makeBars('monthBars',[68,75,82,78,0,0,0,0,0,0,0,0],function(i,v){ return v>0?'var(--g)':'rgba(0,0,0,.08)'; });
renderProds(); renderCat(); renderCmds(); updatePanierUI(); updateBadgeCmd(); updateBadgeProd();
renderFaq();
renderStores(); refreshAllSMSelects();
renderUsers();
renderPromos();
renderFideliteClients();
renderLivraisons();
renderRetours();
renderStatsClients();
renderVueLivreur();
applyRoleRestrictions();
initConfigLivePreview();
