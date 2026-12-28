(function(){
var b=document.querySelector('.abrir'),t=document.querySelector('.topo');
if(b){b.addEventListener('click',function(){var a=t.classList.toggle('aberto');b.setAttribute('aria-expanded',a?'true':'false');b.setAttribute('aria-label',a?'Fechar menu':'Abrir menu');});}
var TEL='5521981831248',EMAIL='contato@cometafitness.com.br';
function wa(x){return 'https://wa.me/'+TEL+'?text='+encodeURIComponent(x);}
var ch=document.querySelector('.chamado');
if(ch){var p1=ch.querySelector('.passo-1'),p2=ch.querySelector('.passo-2'),esc=ch.querySelector('[data-escolha]'),env=ch.querySelector('[data-enviar]'),
 inB=ch.querySelector('input[name=bairro]'),inD=ch.querySelector('input[name=detalhe]'),msg='',local='';
 function monta(){var x='Olá! Vim pelo site da Cometa Fitness: '+msg+'.';if(local)x+='\nLocal: '+local+'.';if(inB.value.trim())x+='\nBairro/cidade: '+inB.value.trim()+'.';if(inD.value.trim())x+='\nAparelhos: '+inD.value.trim()+'.';env.href=wa(x);}
 ch.querySelectorAll('.tile').forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();msg=a.dataset.msg;esc.textContent=a.querySelector('strong').textContent;p1.hidden=true;p2.hidden=false;monta();ch.scrollIntoView({behavior:'smooth',block:'start'});});});
 ch.querySelector('.voltar').addEventListener('click',function(){p2.hidden=true;p1.hidden=false;});
 ch.querySelectorAll('.chip').forEach(function(c){c.setAttribute('aria-pressed','false');c.addEventListener('click',function(){ch.querySelectorAll('.chip').forEach(function(x){x.classList.remove('on');x.setAttribute('aria-pressed','false');});c.classList.add('on');c.setAttribute('aria-pressed','true');local=c.dataset.local;monta();});});
 [inB,inD].forEach(function(i){i.addEventListener('input',monta);});
}
var f=document.getElementById('pedido');
if(f){f.addEventListener('submit',function(e){e.preventDefault();var d=new FormData(f);
 var x='Olá! Vim pelo site da Cometa Fitness.\nNome: '+(d.get('nome')||'')+'\nPreciso de: '+d.get('precisa')+'\nLocal: '+d.get('local')+'\nBairro/cidade: '+(d.get('bairro')||'')+'\nDetalhes: '+(d.get('detalhes')||'');
 window.open(wa(x),'_blank','noopener');});}
var c=document.getElementById('cliente');
if(c){var sel=c.querySelector('select[name=acao]');
 document.querySelectorAll('.ac-card').forEach(function(k){k.addEventListener('click',function(){sel.value=k.dataset.acao;document.querySelectorAll('.ac-card').forEach(function(z){z.classList.remove('on');});k.classList.add('on');c.querySelector('input[name=doc]').focus();});});
 var doc=c.querySelector('input[name=doc]');
 doc.addEventListener('input',function(){var v=doc.value.replace(/\D/g,'').slice(0,14);
  if(v.length>11)v=v.replace(/^(\d{2})(\d{3})(\d{3})(\d{4})(\d{0,2}).*/,'$1.$2.$3/$4-$5');
  else if(v.length>9)v=v.replace(/^(\d{3})(\d{3})(\d{3})(\d{0,2}).*/,'$1.$2.$3-$4');
  doc.value=v;});
 c.addEventListener('submit',function(e){e.preventDefault();var d=new FormData(c);
  if(!(d.get('doc')||'').trim()||!(d.get('nome')||'').trim()){c.reportValidity&&c.reportValidity();return;}
  var x='Olá! Sou cliente da Cometa Fitness.\nPedido: '+d.get('acao')+'\nCNPJ/CPF: '+d.get('doc')+'\nNome: '+d.get('nome')+(d.get('detalhe')?'\nDetalhe: '+d.get('detalhe'):'');
  if(d.get('canal')==='email'){location.href='mailto:'+EMAIL+'?subject='+encodeURIComponent(d.get('acao')+' - '+d.get('nome'))+'&body='+encodeURIComponent(x);}
  else{window.open(wa(x),'_blank','noopener');}});}
var m=document.querySelector('.v-modal');
if(m){var q=m.querySelector('.v-quadro'),lk=m.querySelector('.v-link');
 function fecha(){q.innerHTML='';if(m.open)m.close();}
 var emJanela=false;try{emJanela=window.top!==window.self;}catch(e){emJanela=true;}
 var web=/^https?:$/.test(location.protocol)&&!!m.showModal;
 document.querySelectorAll('.story').forEach(function(s){s.addEventListener('click',function(e){
  if(!web)return;
  e.preventDefault();var id=s.dataset.video;
  q.className='v-quadro '+(s.dataset.formato==='v'?'vert':'hor');
  if(emJanela){
   q.innerHTML='<img src="'+s.querySelector('img').getAttribute('src')+'" alt=""><p class="v-aviso">Na prévia o vídeo não toca. No site publicado, ele abre aqui mesmo, nesta janela.</p>';
  }else{
   q.innerHTML='<iframe src="https://www.youtube-nocookie.com/embed/'+id+'?autoplay=1&playsinline=1&rel=0&modestbranding=1&origin='+encodeURIComponent(location.origin)+'" title="Vídeo" referrerpolicy="strict-origin-when-cross-origin" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>';
  }
  lk.href=s.href;m.showModal();});});
 m.querySelector('.v-fechar').addEventListener('click',fecha);
 m.addEventListener('click',function(e){if(e.target===m)fecha();});
 m.addEventListener('close',function(){q.innerHTML='';});}
var pc=document.getElementById('pc');
if(pc){
 var URL_API=pc.dataset.url,pn=document.getElementById('painel');
 var $=function(q){return pc.querySelector(q);};
 var EX={nome:'Condomínio Exemplo',cobrancas:[
  {venc:'2026-12-10',valor:450,desc:'Manutenção preventiva de dezembro',situacao:'Vencido',aberto:true,fatura:'#',boleto:'#',nota:{num:'312',pdf:'#'}},
  {venc:'2027-01-10',valor:450,desc:'Manutenção preventiva de janeiro',situacao:'Em aberto',aberto:true,fatura:'#',boleto:'#',nota:{num:'',pdf:'',emEmissao:true}},
  {venc:'2026-11-10',valor:450,desc:'Manutenção preventiva de novembro',situacao:'Pago',aberto:false,fatura:'#',boleto:'',nota:{num:'298',pdf:'#'}},
  {venc:'2026-10-10',valor:1280,desc:'Troca de lona da esteira',situacao:'Pago',aberto:false,fatura:'#',boleto:'',nota:{num:'281',pdf:'#'}}],
  notas:[{num:'275',data:'2026-09-15',valor:180,pdf:'#'}]};
 function esc(x){return String(x==null?'':x).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
 function brl(v){return Number(v||0).toLocaleString('pt-BR',{style:'currency',currency:'BRL'});}
 function dt(s){return s?String(s).split('-').reverse().join('/'):'';}
 function lk(href,cls,txt,ex){if(ex)return '<a class="'+cls+'" href="#" aria-disabled="true" onclick="return false">'+txt+'</a>';
  if(!/^https:\/\//.test(href))return '';return '<a class="'+cls+'" href="'+esc(href)+'" target="_blank" rel="noopener noreferrer">'+txt+'</a>';}
 function notaBt(n,ex){if(!n)return '';if(n.pdf)return lk(n.pdf,'btn btn-linha btn-g','Baixar nota'+(n.parcelamento?' do parcelamento':''),ex);
  return n.emEmissao?'<span class="pc-emissao">'+(n.previsao?'A nota sai em '+dt(n.previsao):'Nota em emissão')+'</span>':'';}
 function desenha(d,ex){
  var ab=d.cobrancas.filter(function(c){return c.aberto;}),pg=d.cobrancas.filter(function(c){return !c.aberto;}),h='';
  h+='<h2 class="pc-tit">Boletos para pagar</h2>';
  var prox=ab.filter(function(c){return c.situacao!=='Vencido';})[0];
  h+=ab.length?ab.map(function(c){var bts=(c.boleto?lk(c.boleto,'btn btn-rosa btn-g','Baixar boleto',ex):'')+notaBt(c.nota,ex);
   return '<article class="pc-card'+(c.situacao==='Vencido'?' venc':'')+(c===prox?' prox':'')+'">'+(c===prox?'<p class="pc-prox">Próximo vencimento</p>':'')+'<div class="pc-linha"><span class="pc-sit">'+esc(c.situacao)+'</span><span class="pc-data">Vence em '+dt(c.venc)+'</span></div><p class="pc-valor">'+brl(c.valor)+'</p>'+(c.desc?'<p class="pc-desc">'+esc(c.desc)+'</p>':'')+
   (bts?'<div class="pc-bts">'+bts+'</div>':'')+(c.fatura?lk(c.fatura,'pc-link','Pagar com Pix ou ver a fatura',ex):'')+'</article>';}).join(''):'<p class="pc-vazio">Nenhum boleto em aberto. Tudo em dia.</p>';
  var hj=new Date(),mA=hj.getFullYear()*12+hj.getMonth();
  var mi=function(v){var p=String(v||'').split('-');return Number(p[0])*12+Number(p[1])-1;};
  var reg=d.cobrancas.filter(function(c){var m=mi(c.venc);return (m>=mA-3&&m<mA)||(m===mA&&!c.aberto);}).sort(function(a,b){return a.venc<b.venc?1:-1;});
  h+='<h2 class="pc-tit">Registro dos últimos 3 meses</h2>'+(reg.length?reg.map(function(c){var ok=!c.aberto,vn=c.situacao==='Vencido';
   var bts=ok?((c.nota&&c.nota.pdf?lk(c.nota.pdf,'btn btn-linha btn-g','Baixar nota',ex):'<span class="pc-emissao">Nota em emissão</span>')+(c.fatura?lk(c.fatura,'btn btn-cinza btn-g','Ver comprovante',ex):''))
    :((c.boleto?lk(c.boleto,'btn btn-rosa btn-g','Baixar boleto',ex):'')+notaBt(c.nota,ex));
   return '<article class="pc-card'+(ok?' pc-pago-c':(vn?' venc':''))+'"><div class="pc-linha"><span class="pc-sit'+(ok?' pc-ok-sit':'')+'">'+esc(c.situacao)+'</span><span class="pc-data">'+(ok||vn?'Venceu em ':'Vence em ')+dt(c.venc)+'</span></div><p class="pc-valor'+(ok?' pc-valor-p':'')+'">'+brl(c.valor)+'</p>'+(c.desc?'<p class="pc-desc">'+esc(c.desc)+'</p>':'')+(bts?'<div class="pc-bts">'+bts+'</div>':'')+'</article>';}).join(''):'<p class="pc-vazio">Ainda não há cobranças dos três meses anteriores.</p>');
  if(d.notas.length){h+='<h2 class="pc-tit">Outras notas</h2>'+d.notas.map(function(n){return '<article class="pc-card pc-nota"><div><p class="pc-nnum">Nota '+esc(n.num)+'</p><p class="pc-data">'+dt(n.data)+' · '+brl(n.valor)+'</p></div>'+lk(n.pdf,'btn btn-linha','Baixar nota',ex)+'</article>';}).join('');}
  h+='<p class="pc-obs">Nota de venda de peças e equipamentos: peça pelo WhatsApp.</p>';
  pn.innerHTML=h;$('[data-nome]').textContent=d.nome;$('[data-area]').hidden=false;
  var aj=pc.querySelector('[data-ajuda]');if(aj&&d.nome)aj.href='https://wa.me/5521991833636?text='+encodeURIComponent('Olá! Sou do(a) '+d.nome+', cliente da Cometa Fitness, e preciso de ajuda com boleto ou nota.');
 }
 function chama(corpo,ok,erro){
  var feito=false,t=setTimeout(function(){if(!feito){feito=true;erro();}},20000);
  fetch(URL_API,{method:'POST',body:JSON.stringify(corpo),referrerPolicy:'no-referrer'})
   .then(function(r){return r.json();}).then(function(j){if(!feito){feito=true;clearTimeout(t);ok(j);}})
   .catch(function(){if(!feito){feito=true;clearTimeout(t);erro();}});
 }
 var m=(location.hash||'').match(/k=([A-Za-z0-9_-]{20,80})/),chave=m&&m[1];
 if(!URL_API){desenha(EX,true);$('[data-entrada]').hidden=false;}
 else if(chave){$('[data-carregando]').hidden=false;
  chama({acao:'dados',chave:chave},function(j){$('[data-carregando]').hidden=true;
   if(j&&j.ok){desenha(j,false);}else{$('[data-erro]').hidden=false;$('[data-entrada]').hidden=false;}},
   function(){$('[data-carregando]').hidden=true;var e=$('[data-erro]');e.querySelector('h2').textContent='Não conseguimos carregar agora';e.querySelector('p').textContent='Tente de novo em alguns minutos ou chame no WhatsApp.';e.hidden=false;});}
 else{$('[data-entrada]').hidden=false;}
 var fr=document.getElementById('reenvio');
 if(fr){var di=fr.querySelector('input[name=doc]');
  di.addEventListener('input',function(){var v=di.value.replace(/\D/g,'').slice(0,14);
   if(v.length>11)v=v.replace(/^(\d{2})(\d{3})(\d{3})(\d{4})(\d{0,2}).*/,'$1.$2.$3/$4-$5');
   else if(v.length>9)v=v.replace(/^(\d{3})(\d{3})(\d{3})(\d{0,2}).*/,'$1.$2.$3-$4');di.value=v;});
  fr.addEventListener('submit',function(e){e.preventDefault();var doc=di.value.replace(/\D/g,'');
   if(doc.length!==11&&doc.length!==14){di.focus();return;}
   var bt=fr.querySelector('button');bt.disabled=true;
   var fim=function(){fr.querySelector('[data-ok]').hidden=false;bt.hidden=true;};
   if(!URL_API){fim();return;}
   chama({acao:'reenviar',doc:doc,site_url:fr.querySelector('input[name=site_url]').value},fim,fim);});}
}
})();