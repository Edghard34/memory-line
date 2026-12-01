const g=scene.getContext('2d');function rect(x,y,w,h,c){g.fillStyle=c;g.fillRect(Math.round(x),y,w,h)}
function peak(cx,base,w,h,c){for(let i=0;i<h;i++){let half=Math.ceil(w*(i+1)/h);rect(cx-half,base-h+i,half*2,1,c)}}
let previous=0;function draw(t){let step=Math.min(3,(t-previous)*.047);previous=t;if(held)target=Math.max(4,Math.min(316,x+held*8));let moving=Math.abs(target-x)>1;x+=Math.sign(target-x)*Math.min(Math.abs(target-x),step);
rect(0,0,320,90,['#e8be9c','#ecc587','#cb9983','#b6c9cf'][life.turn%4]);rect(212,6,19,16,'#f7d69e');for(let i=0;i<9;i++)peak(i*47,60,54,35+i*7%21,'#9b9991');for(let i=0;i<38;i++)peak(i*9,66,12,15+i*11%19,'#526b63');rect(0,65,320,25,['#879465','#989352','#a87e50','#d3dad1'][life.turn%4]);rect(0,76,320,7,'#bf9d70');
for(const a of [14,87,208]){rect(a,46,32,25,'#d1ae80');peak(a+16,48,22,17,'#895647');for(const dx of [0,14,29])rect(a+dx,48,3,23,'#58483d');rect(a,56,32,3,'#58483d');rect(a+4,50,6,5,'#384948');rect(a+19,60,7,11,'#483e36')}
for(const a of [264,291]){rect(a,30,14,40,'#7d8076');for(let i=0;i<3;i++)rect(a+i*5,26,4,5,'#7d8076');rect(a+5,37,3,7,'#384948')}rect(276,44,16,26,'#85867b');for(let i=0;i<110;i++){let px=i*73%320,py=68+i*17%22;rect(px,py,2,1,py<76||py>82?'#526a51':'#997d60')}
// Smoke drifts above the forge and pennants flutter over the keep.
for(let i=0;i<4;i++){let rise=(t/360+i*4)%16;rect(32+Math.sin(rise/4)*2,32-Math.floor(rise),3,2,'#c3aaa0')}
rect(277,17,1,14,'#51473e');rect(278,17,7,3,'#a04b40');rect(282,18+Math.floor(t/400)%2,4,2,'#a04b40');
for(let i=0;i<4;i++){let bx=(t/230+i*11)%350-10;rect(bx,10+i%3*2,2,1,'#686760');rect(bx+2,9+i%3*2,1,1,'#686760')}
for(let i=0;i<5;i++){rect(145+5*i,62,5,3,i%2?'#dbba81':'#9d5750')}rect(146,65,1,8,'#624a3f');rect(167,65,1,8,'#624a3f');rect(146,70,21,2,'#885f47');
let leg=moving&&Math.floor(t/110)%2?2:0;rect(x-3-leg,72,2,5,'#353530');rect(x+1+leg,72,2,5,'#353530');rect(x-4,65,8,8,'#a84e3e');rect(x-2,60,5,5,'#e5b688');rect(x-3,59,6,3,'#43382f');requestAnimationFrame(draw)}render();requestAnimationFrame(draw)
