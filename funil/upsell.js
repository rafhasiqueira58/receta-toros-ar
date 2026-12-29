(function(){
  var $ = function(id){ return document.getElementById(id); };
  var etapa = document.body.getAttribute('data-etapa');
  var F = window.FUNIL || {}, cfg = F[etapa] || {}, d = F[(etapa||'').replace('up','down')] || {};
  var qs = location.search || '';
  var previa = /[?&]ver=1(&|$)/.test(qs);   // ?ver=1 = vista previa: mostra os botões mesmo sem link
  var qsSig = qs.replace(/([?&])pop=1(&|$)/, '$1').replace(/[?&]$/, '');   // pop=1 não passa para a próxima página
  function conQS(u){ return !u||!qsSig ? u : u + (u.indexOf('?')>-1 ? '&'+qsSig.slice(1) : qsSig); }
  function boton(b, link){
    link = (link||'').trim();
    if (link) b.href = conQS(link);
    else if (previa) b.addEventListener('click', function(e){ e.preventDefault(); });
    b.style.display = (link || previa) ? 'block' : 'none';
    return !!(link || previa);
  }
  document.querySelectorAll('.btn-aceptar').forEach(function(b){ boton(b, cfg.aceptar); });
  var no = $('btn-rechazar');
  no.href = conQS(cfg.siguiente || '/funil/obrigado');
  if (previa) {
    var t = document.createElement('div'); t.className = 'previa';
    t.textContent = 'Vista previa: los botones sin link no llevan a ningún lado';
    document.body.insertBefore(t, document.body.firstChild);
  }

  // Pop-up do downsell (down1 no up1, down2 no up2, down3 no up3), só quando clica em "No, gracias"
  var fondo = $('pop-fondo');
  if (fondo) {
    $('pop-rechazar').href = conQS(d.siguiente || '/funil/obrigado');
    var acc = $('pop-aceptar');
    if (!boton(acc, d.aceptar)) {   // sem link ainda: mostra o botão e avisa ao clicar
      acc.style.display = 'block';
      acc.addEventListener('click', function(e){ e.preventDefault(); acc.textContent = 'Link de pago pendiente'; });
    }
    var abrir = function(){ fondo.classList.add('abierto'); document.body.style.overflow='hidden'; $('pop-aceptar').focus({preventScroll:true}); };
    no.addEventListener('click', function(e){ e.preventDefault(); abrir(); });
    if (/[?&]pop=1/.test(qs)) abrir();
  }

  // Cronômetro: não reinicia ao recarregar e NUNCA muda de página sozinho.
  var clave = 'fin_oferta_' + etapa, fin;
  try { fin = parseInt(localStorage.getItem(clave),10); } catch(e){}
  if (previa || !fin) { fin = Date.now() + 600000; if (!previa) try { localStorage.setItem(clave, fin); } catch(e){} }
  (function tic(){
    var r = fin - Date.now();
    if (r <= 0) { $('timer').textContent = 'Todavía puedes agregarlo mientras estés en esta página.'; return; }
    var m = Math.floor(r/60000), s = Math.floor(r%60000/1000);
    $('timer-num').textContent = (m<10?'0':'')+m+':'+(s<10?'0':'')+s;
    setTimeout(tic, 500);
  })();
})();
