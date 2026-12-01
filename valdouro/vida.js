const locations = ['Forja', 'Abadia', 'Feira', 'Castelo'];
const positions = [32, 103, 156, 282];
const seasons = ['Primavera', 'Verão', 'Outono', 'Inverno'];
const attributes = ['Moedas', 'Ofício', 'Letras', 'Laços'];
const key = 'valdouro-vida-2';
const fresh = () => ({turn:0, place:0, values:[3,0,0,0], records:[], recent:{}, promises:[], active:null});
let life;
try { life = JSON.parse(localStorage.getItem(key)) || fresh(); } catch { life = fresh(); }
let x=positions[life.place],target=x,held=0;
const option=(label,effects,after)=>({label,effects,after});
const cards=[];
function event(place,title,text,left,right,eligible=()=>true){
  cards.push({place,title,text,options:[left,right],eligible});
}
event(0,'As mãos do mestre','O fole está parado e há ferraduras por entregar. Bento oferece pagamento pelo turno ou uma aula depois do expediente.',option('Ganhar o jornal',[2,0,0,0]),option('Aprender a temperar ferro',[0,2,0,0]));
event(0,'Uma dobradiça partida','A porta da padaria pende de um só pino. A padeira procura quem tente o conserto.',option('Trabalhar pela vizinhança',[0,1,0,1]),option('Vender um pino novo',[2,0,0,0]));
event(0,'Sua marca no metal','Bento deixa você assinar uma encomenda. A oficina terá de cumprir o prazo.',option('Aceitar a encomenda',[0,1,0,0],'metal'),option('Ensinar um aprendiz',[0,0,0,2]),s=>s.values[1]>=3);
event(1,'Tinta de fuligem','A copista deixou um banco livre. Há folhas para copiar e ervas para levar aos doentes.',option('Copiar uma página',[0,0,2,0]),option('Distribuir as ervas',[0,0,0,2]));
event(1,'Uma carta sem selo','Uma viajante procura alguém que leia uma carta. A irmã Inês oferece ajuda.',option('Ler com Inês',[0,0,1,1]),option('Guiar a viajante até casa',[1,0,0,1]));
event(1,'O livro de rendas','Inês reconhece sua letra e confia a você as contas da abadia.',option('Revisar os registros',[3,0,1,0]),option('Abrir uma roda de leitura',[0,0,1,2]),s=>s.values[2]>=3);
event(2,'Antes que feche a feira','Uma banca ainda tem sacos para descarregar. Ao lado, uma viúva vende sementes para a próxima safra.',option('Carregar os sacos',[2,1,0,0]),option('Comprar sementes',[-2,0,0,0],'crop'),s=>s.values[0]>=2);
event(2,'O lugar na banca','Um vendedor precisa de companhia na estrada. A dona da banca ao lado prefere que você cuide das cestas.',option('Negociar na estrada',[2,0,0,0]),option('Cuidar das cestas',[0,0,0,2]));
event(2,'Lenha sob a neve','As carroças chegaram no frio. Cada feixe precisa encontrar uma casa.',option('Vender na praça',[3,0,0,0]),option('Aquecer os vizinhos',[0,0,0,3]),s=>s.turn%4===3);
event(3,'No portão da guarda','Carroças esperam para entrar. O porteiro precisa de braços na rampa e de olhos na lista.',option('Empurrar carroças',[2,1,0,0]),option('Conferir os nomes',[0,0,1,1]));
event(3,'A mesa do conselho','Os vizinhos pediram que você os represente na discussão sobre o uso do poço.',option('Defender acesso comum',[0,0,0,3]),option('Registrar o acordo',[2,0,2,0]),s=>s.values[3]>=4);
event(3,'O mensageiro atrasado','Há um pergaminho para levar à abadia e um cavalo precisando de ferraduras.',option('Entregar a mensagem',[1,0,1,0]),option('Ajudar no estábulo',[1,1,0,0]));
const returns={
 crop:['O fruto da semeadura','As sementes compradas duas estações atrás encheram um cesto.',option('Vender a safra',[5,0,0,0]),option('Dividir com a vila',[0,0,0,4])],
 metal:['A encomenda ficou pronta','O comprador veio buscar o trabalho que leva sua marca.',option('Receber o pagamento',[5,1,0,0]),option('Expor a peça na vila',[0,1,0,3])]
};
function save(){try{localStorage.setItem(key,JSON.stringify(life))}catch{}}
function selectCard(){
 const due=life.promises.find(p=>p.at<=life.turn);
 if(due){life.active=due.id;return}
 const pool=cards.map((c,i)=>i).filter(i=>cards[i].place===life.place&&cards[i].eligible(life));
 const other=pool.filter(i=>i!==life.recent[life.place]);
 const choices=other.length?other:pool;
 life.active=choices[Math.floor(Math.random()*choices.length)];
}
function visit(i){if(life.place===i)return;life.place=i;target=positions[i];selectCard();render()}
function act(o){
 const change=o.effects.map((n,i)=>n?attributes[i]+' '+(n>0?'+':'')+n:'').filter(Boolean).join(' · ');
 life.records.push(seasons[life.turn%4]+', '+(14+Math.floor(life.turn/4))+' anos — '+o.label+' ('+change+')');
 o.effects.forEach((n,i)=>life.values[i]+=n);
 if(typeof life.active==='string')life.promises.splice(life.promises.findIndex(p=>p.id===life.active&&p.at<=life.turn),1);
 else life.recent[life.place]=life.active;
 if(o.after)life.promises.push({id:o.after,at:life.turn+2});
 life.turn++;selectCard();render();
}
function render(){
 if(life.active===null)selectCard();
 const follow=returns[life.active];
 const c=follow?{title:follow[0],text:follow[1],options:follow.slice(2)}:cards[life.active];
 age.textContent=seasons[life.turn%4].toUpperCase()+' · '+(14+Math.floor(life.turn/4))+' ANOS · '+locations[life.place].toUpperCase();
 document.querySelector('#title').textContent=c.title;story.textContent=c.text;
 choices.replaceChildren(...c.options.map(o=>{const b=document.createElement('button');b.textContent=o.label;b.onclick=()=>act(o);return b}));
 places.replaceChildren(...locations.map((name,i)=>{const b=document.createElement('button');b.textContent=name;b.setAttribute('aria-pressed',life.place===i);b.onclick=()=>visit(i);return b}));
 stats.replaceChildren(...attributes.map((name,i)=>Object.assign(document.createElement('span'),{textContent:name+' '+life.values[i]})));
 result.textContent=life.records.at(-1)||'Escolha onde passar sua primeira estação.';
 log.replaceChildren(...life.records.slice().reverse().map(t=>Object.assign(document.createElement('li'),{textContent:t})));save()
}
let startX=null;
card.addEventListener('touchstart',e=>startX=e.touches[0].clientX,{passive:true});
card.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-startX;if(Math.abs(dx)>55){if(e.cancelable)e.preventDefault();choices.children[+(dx>0)].click()}},{passive:false});
onkeydown=e=>{if(e.repeat)return;if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();choices.children[+(e.key==='ArrowRight')].click()}if(['a','d'].includes(e.key.toLowerCase()))held=e.key.toLowerCase()==='a'?-1:1};
function nearest(px){return positions.indexOf(positions.reduce((a,b)=>Math.abs(px-a)<Math.abs(px-b)?a:b))}
onkeyup=e=>{if(held&&['a','d'].includes(e.key.toLowerCase())){held=0;visit(nearest(x))}};onblur=()=>held=0;
scene.onclick=e=>visit(nearest((e.clientX-scene.getBoundingClientRect().left)*320/scene.clientWidth));
