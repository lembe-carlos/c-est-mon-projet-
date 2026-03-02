
// ═══════════════ CODE PROMO ═══════════════
var promoAppliquee = null;

function appliquerPromoCode() {
  var code = document.getElementById('promo-input').value.trim().toUpperCase();
  var msgEl = document.getElementById('promo-msg');
  var rowEl = document.getElementById('promo-row');
  var redEl = document.getElementById('promo-reduction');
  if (!code) { showPromoMsg('Entrez un code promo', 'error'); return; }

  // Charger promos depuis localStorage (partagé avec le tableau de bord)
  try {
    var saved = JSON.parse(localStorage.getItem('sm_promos') || 'null');
    if (!saved) { showPromoMsg('Code invalide', 'error'); return; }
    var montant = getTotal();
    var promo = saved.liste.find(function(p){ return p.code===code && p.actif; });
    if (!promo) { showPromoMsg('Code promo invalide ou expiré', 'error'); promoAppliquee=null; updateRecap(); return; }
    if (promo.uses >= promo.max_uses) { showPromoMsg('Ce code a atteint sa limite d’utilisation', 'error'); return; }
    if (montant < promo.min_achat) { showPromoMsg('Achat minimum requis : '+promo.min_achat.toLocaleString('fr-FR')+' FCFA', 'error'); return; }
    if (new Date(promo.expire) < new Date()) { showPromoMsg('Code expiré', 'error'); return; }

    var reduction = 0;
    if (promo.type==='pourcentage') reduction = Math.round(montant * promo.valeur / 100);
    if (promo.type==='montant') reduction = Math.min(promo.valeur, montant);
    if (promo.type==='livraison') reduction = 0;

    promoAppliquee = { code:code, promo:promo, reduction:reduction };

    if (rowEl && reduction>0) { rowEl.style.display='flex'; }
    if (redEl) redEl.textContent = '-'+reduction.toLocaleString('fr-FR')+' FCFA';
    showPromoMsg('<img src="https://img.icons8.com/ios/18/007A3D/checkmark.png" alt="ok" style="width:14px;height:14px;vertical-align:middle"> '+promo.desc, 'success');
    updateTotal();
  } catch(e) { showPromoMsg('Erreur lors de la vérification', 'error'); }
}

function showPromoMsg(msg, type) {
  var el = document.getElementById('promo-msg');
  if (!el) return;
  el.style.display = 'block';
  el.style.color = type==='success' ? '#007A3D' : '#ef4444';
  el.textContent = msg;
}

function updateTotal() {
  var sous = getTotal();
  var ville = document.getElementById('cli-ville') ? document.getElementById('cli-ville').value : '';
  var liv = getLivraisonFrais(ville);
  var promo_liv = promoAppliquee && promoAppliquee.promo.type==='livraison' ? liv : 0;
  var reduction = promoAppliquee ? promoAppliquee.reduction : 0;
  var total = sous + liv - reduction - promo_liv;
  var totEl = document.getElementById('pay-total-val');
  if (totEl) totEl.textContent = total.toLocaleString('fr-FR')+' FCFA';
  var totEl2 = document.getElementById('pay-total-esp');
  if (totEl2) totEl2.textContent = total.toLocaleString('fr-FR')+' FCFA';
}


// ── Charger et appliquer la config depuis localStorage ──
function appliquerConfigBoutique() {
  try {
    var cfg = JSON.parse(localStorage.getItem('sm_config') || 'null');
    if (!cfg) return;

    // Footer
    var set = function(id, txt) { var el = document.getElementById(id); if(el) el.innerHTML = txt; };
    var setHtml = function(id, html) { var el = document.getElementById(id); if(el) el.innerHTML = html; };

    if(cfg.nom)     set('footer-nom', cfg.nom);
    if(cfg.desc)    set('footer-desc', cfg.desc);
    if(cfg.adresse) set('footer-adresse', '<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#7EC8A0\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"vertical-align:middle;margin-right:5px\"><path d=\"M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z\"></path><circle cx=\"12\" cy=\"10\" r=\"3\"></circle></svg> ' + cfg.adresse);
    if(cfg.tel)     set('footer-tel', '<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#7EC8A0\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"vertical-align:middle;margin-right:5px\"><path d=\"M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 1.18h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.77a16 16 0 0 0 6.29 6.29l.95-.95a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z\"></path></svg> ' + cfg.tel);
    if(cfg.email)   set('footer-email', '<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#7EC8A0\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"vertical-align:middle;margin-right:5px\"><path d=\"M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z\"></path><polyline points=\"22,6 12,13 2,6\"></polyline></svg> ' + cfg.email);
    if(cfg.annee || cfg.nom) {
      var nom = cfg.nom || 'SuperMarché CM';
      var an  = cfg.annee || '2025';
      set('footer-copy', '© ' + an + ' ' + nom + ' — Tous droits réservés <img src="https://flagcdn.com/w20/cm.png" alt="Cameroun" style="width:20px;height:14px;vertical-align:middle">');
    }

    // Magasins dans footer depuis STORES localStorage
    var stores = JSON.parse(localStorage.getItem('sm_stores') || 'null');
    if (stores && stores.length > 0) {
      var mag = document.getElementById('footer-magasins');
      if (mag) mag.innerHTML = stores.map(function(s){
        return '<a href="#">' + s.nom + '</a>';
      }).join('');
    }

    // Bouton WhatsApp flottant
    if (cfg.wa) {
      var btw = document.getElementById('btw');
      if (btw) btw.innerHTML = '<a href="https://wa.me/'+cfg.wa+'" target="_blank" style="display:flex;align-items:center;gap:8px;color:#fff;text-decoration:none;font-size:13px;font-weight:600"><img src="https://img.icons8.com/ios/24/007A3D/chat.png" alt="message" style="width:20px;height:20px;vertical-align:middle"> Commander via WhatsApp</a>';
    }

    // Numéros marchands dans instructions paiement
    if (cfg.mtn) {
      document.querySelectorAll('.mtn-num').forEach(function(el){ el.textContent = cfg.mtn; });
    }
    if (cfg.orange) {
      document.querySelectorAll('.orange-num').forEach(function(el){ el.textContent = cfg.orange; });
    }

  } catch(e) { console.warn('Config boutique non disponible:', e); }
}


// ── Charger les supermarchés depuis localStorage (sync avec tableau de bord) ──
function chargerStoresBoutique() {
  try {
    var stored = JSON.parse(localStorage.getItem('sm_stores') || 'null');
    if (stored && stored.length > 0) {
      // Mettre à jour le select du supermarché préféré
      var sel = document.getElementById('cli-sm');
      if (sel) {
        sel.innerHTML = stored.map(function(s){
          return '<option value="'+s.nom+'">'+s.nom+'</option>';
        }).join('');
      }
    }
  } catch(e) {}
}

// ═══════════════════════════════════════════════════
//  SuperMarché CM — boutique.js
//  Logique boutique publique client
// ═══════════════════════════════════════════════════

// ── Catalogue produits (synchronisé avec script.js) ──
var PRODUITS = [
  { id:1,  nom:'Riz parfumé 25kg',       cat:'Alimentation', prix:18500, stock:87,  sm:'Auchan Yaoundé',   img:'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400&h=400&fit=crop' },
  { id:2,  nom:'Huile palme 5L',          cat:'Alimentation', prix:6800,  stock:3,   sm:'Auchan Yaoundé',   img:'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=400&h=400&fit=crop' },
  { id:3,  nom:'Sucre cristal 1kg',       cat:'Alimentation', prix:850,   stock:15,  sm:'Mahima Douala',    img:'https://images.unsplash.com/photo-1581996322890-f59ee5f254c0?w=400&h=400&fit=crop' },
  { id:4,  nom:'Farine de blé 5kg',       cat:'Alimentation', prix:4200,  stock:42,  sm:'Mahima Douala',    img:'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&h=400&fit=crop' },
  { id:5,  nom:'Lait Dano 400g',          cat:'Laitiers',     prix:3200,  stock:8,   sm:'Auchan Yaoundé',   img:'https://images.unsplash.com/photo-1563636619-e9143da7973b?w=400&h=400&fit=crop' },
  { id:6,  nom:'Yaourt Camlait 500g',     cat:'Laitiers',     prix:1200,  stock:34,  sm:'Mahima Douala',    img:'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400&h=400&fit=crop' },
  { id:7,  nom:'Coca-Cola 1.5L',          cat:'Boissons',     prix:950,   stock:120, sm:'Spar Bafoussam',   img:'https://images.unsplash.com/photo-1554866585-cd94860890b7?w=400&h=400&fit=crop' },
  { id:8,  nom:'Eau minérale Supermont',  cat:'Boissons',     prix:400,   stock:200, sm:'Casino Garoua',    img:'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=400&h=400&fit=crop' },
  { id:9,  nom:'Bière Castel 65cl',       cat:'Boissons',     prix:800,   stock:60,  sm:'Auchan Yaoundé',   img:'https://images.unsplash.com/photo-1608270586620-248524c67de9?w=400&h=400&fit=crop' },
  { id:10, nom:'Jus Rani Mangue 1L',      cat:'Boissons',     prix:1500,  stock:45,  sm:'Mahima Douala',    img:'https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=400&h=400&fit=crop' },
  { id:11, nom:'Savon Omo 1kg',           cat:'Hygiène',      prix:2800,  stock:78,  sm:'Auchan Yaoundé',   img:'https://images.unsplash.com/photo-1583947215259-38e31be8751f?w=400&h=400&fit=crop' },
  { id:12, nom:'Dentifrice Signal 75ml',  cat:'Hygiène',      prix:950,   stock:55,  sm:'Casino Garoua',    img:'https://images.unsplash.com/photo-1559591935-c0cfe8c7e6b8?w=400&h=400&fit=crop' },
  { id:13, nom:'Pain de mie 500g',        cat:'Boulangerie',  prix:1100,  stock:30,  sm:'Spar Bafoussam',   img:'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&h=400&fit=crop' },
  { id:14, nom:'Croissant beurre x6',     cat:'Boulangerie',  prix:2200,  stock:18,  sm:'Auchan Yaoundé',   img:'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400&h=400&fit=crop' },
  { id:15, nom:'Shampoing Pantene 400ml', cat:'Beauté',       prix:4500,  stock:22,  sm:'Mahima Douala',    img:'https://images.unsplash.com/photo-1585751119414-ef2636f8aede?w=400&h=400&fit=crop' },
  { id:16, nom:'Crème Nivea 400ml',       cat:'Beauté',       prix:3800,  stock:40,  sm:'Auchan Yaoundé',   img:'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400&h=400&fit=crop' },
  { id:17, nom:'Sel iodé 1kg',            cat:'Alimentation', prix:350,   stock:90,  sm:'Casino Garoua',    img:'https://images.unsplash.com/photo-1518110925495-5fe2fda0442c?w=400&h=400&fit=crop' },
  { id:18, nom:'Poisson fumé 500g',       cat:'Alimentation', prix:4500,  stock:25,  sm:'Mahima Douala',    img:'https://images.unsplash.com/photo-1510130387422-82bed34b37e9?w=400&h=400&fit=crop' },
  { id:19, nom:'Tomates fraîches 1kg',    cat:'Alimentation', prix:800,   stock:50,  sm:'Spar Bafoussam',   img:'https://images.unsplash.com/photo-1546554137-f86b9593a222?w=400&h=400&fit=crop' },
  { id:20, nom:'Café Nescafé 200g',       cat:'Boissons',     prix:3200,  stock:35,  sm:'Auchan Yaoundé',   img:'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=400&h=400&fit=crop' },
];

// ── État global ──
var panier   = [];
var catActif = '';
var searchQ  = '';
var step     = 1;
var payMode  = 'mtn';
var cmdNumero = '';

// ── Utilitaire : formater prix ──
function fmt(n){ return Number(n).toLocaleString('fr-FR') + ' FCFA'; }

// ── Statut stock ──
function statutStock(p){
  if(p.stock === 0)  return { lbl:'Rupture',    cls:'rupture', disabled:true };
  if(p.stock < 10)   return { lbl:'Stock limité', cls:'faible',  disabled:false };
  return               { lbl:'Disponible',   cls:'dispo',   disabled:false };
}

// ════════ AFFICHAGE PRODUITS ════════
function renderProduits(){
  var grid = document.getElementById('bpgrid');
  var prods = PRODUITS.filter(function(p){
    var matchCat  = !catActif || p.cat === catActif;
    var matchSrch = !searchQ  || p.nom.toLowerCase().includes(searchQ.toLowerCase()) || p.cat.toLowerCase().includes(searchQ.toLowerCase());
    return matchCat && matchSrch;
  });

  if(prods.length === 0){
    grid.innerHTML = '<div style="grid-column:1/-1;text-align:center;padding:60px 20px;color:var(--mu)"><div style="font-size:48px;margin-bottom:14px"><img src="https://img.icons8.com/ios/24/007A3D/search.png" alt="recherche" style="width:20px;height:20px;vertical-align:middle"></div><div style="font-size:16px;font-weight:700;color:var(--tx);margin-bottom:6px">Aucun produit trouvé</div><div style="font-size:13px">Essayez une autre catégorie ou un autre mot-clé</div></div>';
    return;
  }

  grid.innerHTML = prods.map(function(p){
    var st  = statutStock(p);
    var qte = getPanierQte(p.id);
    return '<div class="bpc" id="bpc-'+p.id+'">' +
      '<div class="bpc-img-wrap">' +
        '<img class="bpc-img" src="'+p.img+'" alt="'+p.nom+'" onerror="this.src=\'https://images.unsplash.com/photo-1542838132-92c53300491e?w=400&h=400&fit=crop\'">' +
        '<span class="bpc-badge '+st.cls+'">'+st.lbl+'</span>' +
        (p.id % 4 === 0 ? '<span class="bpc-badge promo">-10%</span>' : '') +
      '</div>' +
      '<div class="bpc-body">' +
        '<div class="bpc-cat">'+p.cat+'</div>' +
        '<div class="bpc-nom">'+p.nom+'</div>' +
        '<div class="bpc-sm">'+p.sm+'</div>' +
        '<div class="bpc-prix">'+fmt(p.prix)+' <span>/ unité</span></div>' +
        '<div class="bpc-qrow">' +
          '<button class="bqb" onclick="changeQteBoutique('+p.id+',-1)" '+(qte===0?'disabled':'')+'>−</button>' +
          '<span class="bqv" id="bqv-'+p.id+'">'+qte+'</span>' +
          '<button class="bqb" onclick="changeQteBoutique('+p.id+',1)" '+(st.disabled?'disabled':'')+'>+</button>' +
        '</div>' +
        '<button class="badd-btn '+(qte>0?'added':'')+'" id="badd-'+p.id+'" onclick="addPanier('+p.id+')" '+(st.disabled?'disabled':'')+'>'+
          (st.disabled ? 'Rupture de stock' : (qte>0 ? 'Ajouté au panier <img src="https://img.icons8.com/ios/18/007A3D/checkmark.png" alt="ok" style="width:14px;height:14px;vertical-align:middle">' : 'Ajouter au panier')) +
        '</button>' +
      '</div>' +
    '</div>';
  }).join('');
}

// ── Filtrage catégorie ──
function filterCat(cat, el){
  catActif = cat;
  document.querySelectorAll('.bcat').forEach(function(b){ b.classList.remove('active'); });
  if(el) el.classList.add('active');
  renderProduits();
}

// ── Filtrage recherche ──
function filterSearch(){
  searchQ = document.getElementById('search-input').value;
  renderProduits();
}

// ════════ GESTION PANIER ════════
function getPanierQte(id){
  var item = panier.find(function(x){ return x.id===id; });
  return item ? item.qte : 0;
}

function changeQteBoutique(id, delta){
  var idx = panier.findIndex(function(x){ return x.id===id; });
  if(idx === -1){
    if(delta > 0){
      var p = PRODUITS.find(function(x){ return x.id===id; });
      if(p) panier.push({ id:p.id, nom:p.nom, prix:p.prix, img:p.img, cat:p.cat, sm:p.sm, qte:1 });
    }
  } else {
    panier[idx].qte += delta;
    if(panier[idx].qte <= 0) panier.splice(idx, 1);
  }
  updateCart();
  updateProdCard(id);
}

function addPanier(id){
  var idx = panier.findIndex(function(x){ return x.id===id; });
  if(idx === -1){
    var p = PRODUITS.find(function(x){ return x.id===id; });
    if(p){ panier.push({ id:p.id, nom:p.nom, prix:p.prix, img:p.img, cat:p.cat, sm:p.sm, qte:1 }); }
  } else {
    panier[idx].qte++;
  }
  updateCart();
  updateProdCard(id);
  btoast(PRODUITS.find(function(p){ return p.id===id; }).nom + ' ajouté au panier', 'success');
}

function updateProdCard(id){
  var qte = getPanierQte(id);
  var qv  = document.getElementById('bqv-'+id);
  var btn = document.getElementById('badd-'+id);
  var p   = PRODUITS.find(function(x){ return x.id===id; });
  var st  = statutStock(p);
  if(qv)  qv.textContent = qte;
  if(btn && !st.disabled){
    btn.innerHTML = qte > 0 ? 'Ajouté au panier <img src="https://img.icons8.com/ios/18/007A3D/checkmark.png" alt="ok" style="width:14px;height:14px;vertical-align:middle">' : 'Ajouter au panier';
    btn.className   = 'badd-btn ' + (qte > 0 ? 'added' : '');
  }
}

function updateCart(){
  // Badge header
  var total_qte = panier.reduce(function(s,x){ return s+x.qte; }, 0);
  var total_prix = panier.reduce(function(s,x){ return s+x.prix*x.qte; }, 0);
  document.getElementById('cart-cnt').textContent = total_qte;
  document.getElementById('cart-st').textContent  = fmt(total_prix);
  document.getElementById('cart-tot').textContent = fmt(total_prix);
  document.getElementById('cart-cmd-btn').disabled = panier.length === 0;

  // Liste items panier
  var el = document.getElementById('cart-items');
  if(panier.length === 0){
    el.innerHTML = '<div class="cart-empty"><img src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=200&h=200&fit=crop" alt=""><h4>Votre panier est vide</h4><p>Ajoutez des produits depuis la boutique</p></div>';
    return;
  }
  el.innerHTML = panier.map(function(item){
    return '<div class="citem">' +
      '<img class="citem-img" src="'+item.img+'" alt="'+item.nom+'" onerror="this.src=\'https://images.unsplash.com/photo-1542838132-92c53300491e?w=200&h=200&fit=crop\'">' +
      '<div class="citem-inf">' +
        '<div class="citem-nom">'+item.nom+'</div>' +
        '<div class="citem-prix">'+fmt(item.prix)+' / u.</div>' +
        '<div class="citem-qrow">' +
          '<button class="cqb" onclick="changeQteBoutique('+item.id+',-1)">−</button>' +
          '<span class="cqv">'+item.qte+'</span>' +
          '<button class="cqb" onclick="changeQteBoutique('+item.id+',1)">+</button>' +
        '</div>' +
      '</div>' +
      '<div class="citem-tot">'+fmt(item.prix*item.qte)+'</div>' +
      '<div class="citem-del" onclick="retirerItem('+item.id+')"><img src="https://img.icons8.com/ios/18/CE1126/delete-sign.png" alt="fermer" style="width:14px;height:14px;vertical-align:middle"></div>' +
    '</div>';
  }).join('');
}

function retirerItem(id){
  panier = panier.filter(function(x){ return x.id !== id; });
  updateCart();
  updateProdCard(id);
}

function openCart(){
  document.getElementById('cart-ov').classList.add('open');
  updateCart();
}
function closeCart(){
  document.getElementById('cart-ov').classList.remove('open');
}

// ════════ MODAL COMMANDE — ÉTAPES ════════
function openCmdModal(){
  closeCart();
  step = 1;
  renderStep();
  document.getElementById('cmd-ov').classList.add('open');
}
function closeCmdModal(){
  document.getElementById('cmd-ov').classList.remove('open');
}

function renderStep(){
  // Afficher/cacher sections
  document.getElementById('step-1').style.display = step===1 ? 'block' : 'none';
  document.getElementById('step-2').style.display = step===2 ? 'block' : 'none';
  document.getElementById('step-3').style.display = step===3 ? 'block' : 'none';
  document.getElementById('cmd-foot').style.display = step===3 ? 'none' : 'flex';

  // Titres
  var titres = { 1:'Informations de livraison', 2:'Mode de paiement', 3:'Commande confirmée !' };
  document.getElementById('cmd-modal-title').textContent = titres[step];

  // Dots étapes
  for(var i=1; i<=3; i++){
    var dot  = document.getElementById('step-dot-'+i);
    var line = document.getElementById('step-line-'+i);
    dot.className = 'cmd-step-dot ' + (i<step?'done':i===step?'active':'');
    dot.innerHTML = i < step ? '<img src="https://img.icons8.com/ios/18/007A3D/checkmark.png" alt="ok" style="width:14px;height:14px;vertical-align:middle">' : i;
    if(line) line.className = 'cmd-step-line ' + (i<step?'done':'');
  }

  // Bouton retour
  var btnRet = document.getElementById('btn-retour');
  if(btnRet) btnRet.style.display = step > 1 ? 'flex' : 'none';

  // Bouton suivant
  var btnSuiv = document.getElementById('btn-suivant');
  if(btnSuiv){
    btnSuiv.textContent = step===2 ? 'Confirmer la commande' : 'Continuer';
  }

  // Montant dans instructions paiement
  if(step === 2){
    var total = getTotal();
    var el1 = document.getElementById('pay-montant');
    var el2 = document.getElementById('pay-montant-esp');
    if(el1) el1.textContent = fmt(total);
    if(el2) el2.textContent = fmt(total);
    buildRecap();
  }
}

function stepNext(){
  if(step === 1){
    // Valider infos client
    var prenom = document.getElementById('cli-prenom').value.trim();
    var nom    = document.getElementById('cli-nom').value.trim();
    var tel    = document.getElementById('cli-tel').value.trim();
    var ville  = document.getElementById('cli-ville').value;
    var adr    = document.getElementById('cli-adresse').value.trim();
    if(!prenom || !nom){ btoast('Entrez votre prénom et nom', 'error'); return; }
    if(!tel){ btoast('Entrez votre numéro de téléphone', 'error'); return; }
    if(!ville){ btoast('Sélectionnez votre ville', 'error'); return; }
    if(!adr && ville !== 'Retrait magasin'){ btoast('Entrez votre adresse de livraison', 'error'); return; }
    step = 2;
    renderStep();
    return;
  }
  if(step === 2){
    // Valider paiement
    if(payMode !== 'especes'){
      var num = document.getElementById('pay-num').value.trim();
      var numChiffres = num.replace(/[\s\-\+\(\)\.]/g, ''); // Enlever espaces, tirets, +, parenthèses
      if(!num || numChiffres.length < 8){
        // Mettre le champ en rouge et le faire défiler à l'écran
        var inp = document.getElementById('pay-num');
        var wrap = document.getElementById('pay-num-wrap');
        if(inp){ inp.style.borderColor='#dc2626'; inp.focus(); inp.scrollIntoView({behavior:'smooth',block:'center'}); }
        if(wrap){ wrap.style.borderColor='#dc2626'; wrap.style.background='#fef2f2'; }
        btoast('<img src="https://img.icons8.com/ios/20/e6a817/warning.png" alt="attention" style="width:18px;height:18px;vertical-align:middle"> Entrez votre numéro ' + (payMode==='mtn'?'MTN':'Orange') + ' Mobile Money', 'error');
        return;
      }
      // Remettre la couleur normale si OK
      var inp2 = document.getElementById('pay-num');
      var wrap2 = document.getElementById('pay-num-wrap');
      if(inp2) inp2.style.borderColor='#e6a817';
      if(wrap2){ wrap2.style.borderColor='#e6a817'; wrap2.style.background='#fff3cd'; }
    }
    confirmerCommande();
    return;
  }
}

function stepBack(){
  if(step > 1){ step--; renderStep(); }
}

// ── Tarif livraison ──
function getTarifLiv(){
  var ville = document.getElementById('cli-ville') ? document.getElementById('cli-ville').value : '';
  if(!ville || ville === 'Retrait magasin') return 0;
  if(ville.includes('Centre') || ville.includes('Akwa')) return 2000;
  if(ville.includes('Banlieue')) return 3500;
  if(ville === 'Bafoussam' || ville === 'Garoua') return 5000;
  return 7500;
}

function getTotal(){
  var sous_total = panier.reduce(function(s,x){ return s+x.prix*x.qte; }, 0);
  var liv = getTarifLiv();
  if(sous_total >= 50000 && (liv === 2000 || liv === 3500)) liv = 0;
  return sous_total + liv;
}

function buildRecap(){
  var sous_total = panier.reduce(function(s,x){ return s+x.prix*x.qte; }, 0);
  var liv = getTarifLiv();
  var gratuit = sous_total >= 50000 && (liv === 2000 || liv === 3500);
  if(gratuit) liv = 0;

  var html = '<h4>Récapitulatif</h4>';
  html += panier.map(function(item){
    return '<div class="recap-item">' +
      '<img src="'+item.img+'" alt="" onerror="this.src=\'https://images.unsplash.com/photo-1542838132-92c53300491e?w=100&h=100&fit=crop\'">' +
      '<span>'+item.nom+' × '+item.qte+'</span>' +
      '<strong>'+fmt(item.prix*item.qte)+'</strong>' +
    '</div>';
  }).join('');
  html += '<div style="border-top:1px dashed var(--br);padding-top:8px;margin-top:4px">';
  html += '<div style="display:flex;justify-content:space-between;font-size:13px;margin-bottom:3px"><span>Sous-total</span><span>'+fmt(sous_total)+'</span></div>';
  html += '<div style="display:flex;justify-content:space-between;font-size:13px;margin-bottom:4px"><span>Livraison</span><span style="color:var(--g);font-weight:700">'+(liv===0?'GRATUITE':fmt(liv))+'</span></div>';
  html += '</div>';
  html += '<div class="recap-total"><span>TOTAL À PAYER</span><span>'+fmt(sous_total+liv)+'</span></div>';
  document.getElementById('recap-items').innerHTML = html;
}

// ── Sélection mode paiement ──
function selectPay(mode){
  payMode = mode;
  ['mtn','orange','especes'].forEach(function(m){
    var opt = document.getElementById('opt-'+m);
    var chk = document.getElementById('chk-'+m);
    if(opt) opt.className = 'pay-opt ' + (m===mode?'selected':'');
    if(chk) chk.innerHTML = m===mode ? '<img src="https://img.icons8.com/ios/18/007A3D/checkmark.png" alt="ok" style="width:14px;height:14px;vertical-align:middle">' : '';
  });
  // Afficher/cacher champs
  var numWrap = document.getElementById('pay-num-wrap');
  var payInst = document.getElementById('pay-instruction');
  var espInst = document.getElementById('especes-instruction');
  if(mode === 'especes'){
    numWrap.style.display = 'none';
    payInst.style.display = 'none';
    espInst.style.display = 'block';
  } else {
    numWrap.style.display = 'block';
    payInst.style.display = 'block';
    espInst.style.display = 'none';
    var lbl = document.getElementById('pay-num-label');
    var inp = document.getElementById('pay-num');
    if(lbl) lbl.textContent = mode==='mtn'
      ? '<img src="https://img.icons8.com/ios/20/e6a817/warning.png" alt="attention" style="width:18px;height:18px;vertical-align:middle"> NUMÉRO MTN MOBILE MONEY OBLIGATOIRE *'
      : '<img src="https://img.icons8.com/ios/20/e6a817/warning.png" alt="attention" style="width:18px;height:18px;vertical-align:middle"> NUMÉRO ORANGE MONEY OBLIGATOIRE *';
    // Focus automatique sur le champ numéro
    if(inp) setTimeout(function(){ inp.focus(); inp.scrollIntoView({ behavior:'smooth', block:'center' }); }, 200);
  }
  // Mettre à jour montant
  var el1 = document.getElementById('pay-montant');
  var el2 = document.getElementById('pay-montant-esp');
  var total = getTotal();
  if(el1) el1.textContent = fmt(total);
  if(el2) el2.textContent = fmt(total);
}


// Effacer l'erreur quand l'utilisateur commence à taper
function clearPayNumError() {
  var inp = document.getElementById('pay-num');
  var wrap = document.getElementById('pay-num-wrap');
  if(inp) inp.style.borderColor = '#e6a817';
  if(wrap){ wrap.style.borderColor='#e6a817'; wrap.style.background='#fff3cd'; }
}

// ════════ CONFIRMER COMMANDE ════════
function confirmerCommande(){
  var prenom   = document.getElementById('cli-prenom').value.trim();
  var nom      = document.getElementById('cli-nom').value.trim();
  var tel      = document.getElementById('cli-tel').value.trim();
  var ville    = document.getElementById('cli-ville').value;
  var adresse  = document.getElementById('cli-adresse').value.trim();
  var smChoice = document.getElementById('cli-sm').value;
  var notes    = document.getElementById('cli-notes').value.trim();
  var payNum   = payMode !== 'especes' ? document.getElementById('pay-num').value.trim() : 'Espèces';

  var sous_total = panier.reduce(function(s,x){ return s+x.prix*x.qte; }, 0);
  var liv_tarif  = getTarifLiv();
  var gratuit    = sous_total >= 50000 && (liv_tarif===2000||liv_tarif===3500);
  if(gratuit) liv_tarif = 0;
  var total = sous_total + liv_tarif;

  // Générer numéro commande
  cmdNumero = '#CM-' + Date.now().toString().slice(-6);
  var maintenant = new Date();
  var dateStr = maintenant.toLocaleDateString('fr-FR') + ' à ' + maintenant.toLocaleTimeString('fr-FR', {hour:'2-digit',minute:'2-digit'});

  // Créer objet commande
var totalFinal = getTotal() + getLivraisonFrais(ville) - promoRed;
  var commande = {
    id:          cmdNumero,
    date:        dateStr,
    client:      prenom + ' ' + nom,
    tel:         tel,
    ville:       ville,
    adresse:     adresse,
    supermarche: smChoice,
    paiement:    payMode === 'mtn' ? 'MTN Mobile Money ('+payNum+')' : payMode === 'orange' ? 'Orange Money ('+payNum+')' : 'Espèces à la livraison',
    items:       panier.slice(),
    sous_total:  sous_total,
    livraison:   liv_tarif,
    total:       total,
    statut:      'en_attente',
    notes:       notes,
    source:      'boutique_en_ligne'
  };

  // ── Traitement via service paiement (CinetPay + SMS + Supabase) ──
  if (typeof PAIEMENT !== 'undefined') {
    // Afficher indicateur de chargement
    var btnSuiv = document.getElementById('btn-suivant');
    if (btnSuiv) { btnSuiv.disabled = true; btnSuiv.textContent = 'Traitement en cours...'; }

    PAIEMENT.traiterCommande(commande, payMode,
      function(result) {
        // Succès
        afficherSucces(commande, payMode);
      },
      function(erreur) {
        // Erreur paiement
        btoast('Erreur paiement : ' + erreur, 'error');
        if (btnSuiv) { btnSuiv.disabled = false; btnSuiv.textContent = 'Confirmer la commande'; }
      }
    );
    return; // La suite est gérée dans les callbacks
  }

  // Fallback sans PAIEMENT (localStorage uniquement)
  try {
    var cmds = JSON.parse(localStorage.getItem('sm_commandes') || '[]');
    cmds.unshift(commande);
    localStorage.setItem('sm_commandes', JSON.stringify(cmds));
  } catch(e) { console.warn('localStorage non disponible'); }

  afficherSucces(commande, payMode);
}

// ── Afficher écran de succès ──
function afficherSucces(commande, payMode) {
  var prenom = commande.client.split(' ')[0];
  var payLabel = payMode==='mtn' ? 'MTN Mobile Money' : payMode==='orange' ? 'Orange Money' : 'Espèces à la livraison';
  cmdNumero = commande.id;

  // ── Afficher écran succès ──
  var payLabel = payMode==='mtn' ? 'MTN Mobile Money' : payMode==='orange' ? 'Orange Money' : 'Espèces à la livraison';
  document.getElementById('success-num').textContent = cmdNumero;
  document.getElementById('success-details').innerHTML =
    '<strong>Client :</strong> '+prenom+' '+nom+'<br>' +
    '<strong>Téléphone :</strong> '+tel+'<br>' +
    '<strong>Livraison :</strong> '+ville+(adresse?' — '+adresse:'')+'<br>' +
    '<strong>Paiement :</strong> '+payLabel+'<br>' +
    '<strong>Total :</strong> <span style="color:var(--g);font-weight:900">'+fmt(total)+'</span><br>' +
    '<strong>Date :</strong> '+dateStr;

  // Lien WhatsApp pré-rempli
  var msgWA = 'Bonjour SuperMarché CM !\n\nJe viens de passer la commande *'+cmdNumero+'*\n\n';
  msgWA += '*Client :* '+prenom+' '+nom+'\n';
  msgWA += '*Téléphone :* '+tel+'\n';
  msgWA += '*Livraison :* '+ville+'\n';
  msgWA += '*Produits :*\n';
  panier.forEach(function(item){ msgWA += '  • '+item.nom+' × '+item.qte+' = '+fmt(item.prix*item.qte)+'\n'; });
  msgWA += '*Total :* '+fmt(total)+'\n';
  msgWA += '*Paiement :* '+payLabel+'\n\n';
  msgWA += 'Merci !';
  // Lien WhatsApp via service paiement ou fallback
  var lienWA;
  if (typeof PAIEMENT !== 'undefined') {
    lienWA = PAIEMENT.whatsappLienClient(commande);
  } else {
    var msgWA = 'Commande ' + commande.id + ' — ' + commande.client + ' — Total : ' + commande.total.toLocaleString('fr-FR') + ' FCFA';
    lienWA = 'https://wa.me/237690000000?text=' + encodeURIComponent(msgWA);
  }
  document.getElementById('wa-confirm').href = lienWA;

  step = 3;
  renderStep();
  btoast('Commande ' + commande.id + ' enregistrée !', 'success');
}

// ── Réinitialiser boutique après commande ──
function resetBoutique(){
  panier = [];
  updateCart();
  renderProduits();
  closeCmdModal();
  step = 1;
}

// ════════ TOAST ════════
function btoast(msg, type){
  var tw = document.getElementById('btw');
  var t  = document.createElement('div');
  t.className = 'btst ' + (type||'');
  t.innerHTML = (type==='success'?'<img src="https://img.icons8.com/ios/18/007A3D/checkmark.png" alt="ok" style="width:14px;height:14px;vertical-align:middle">':type==='error'?'<img src="https://img.icons8.com/ios/18/CE1126/delete-sign.png" alt="fermer" style="width:14px;height:14px;vertical-align:middle">':'!')+'  '+msg;
  tw.appendChild(t);
  setTimeout(function(){ t.remove(); }, 3500);
}

// ════════ INIT ════════
document.addEventListener('DOMContentLoaded', function(){
  chargerStoresBoutique();
  appliquerConfigBoutique();
  renderProduits();
  updateCart();

  // Recalculer livraison si ville change
  var villeEl = document.getElementById('cli-ville');
  if(villeEl){
    villeEl.addEventListener('change', function(){
      var adrWrap = document.getElementById('adresse-wrap');
      if(adrWrap) adrWrap.style.display = this.value==='Retrait magasin' ? 'none' : 'flex';
    });
  }
});
