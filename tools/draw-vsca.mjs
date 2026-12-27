// Draws assets/images/vsca-codesign.svg. Run: node tools/draw-vsca.mjs
// Left: designers, developers and users each keep their own value. Right: they build one chatbot from all three.
import fs from 'node:fs'; import path from 'node:path'; import {fileURLToPath} from 'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const labels=JSON.parse(fs.readFileSync(path.join(root,'tools/vsca-labels.json'),'utf8')); // Outfit outlines at 100px, so no font is needed
const C={honey:'#EFD349',comb:'#FBF3CB',blue:'#12508A',ink:'#000000',paper:'#FFFFFF',orange:'#E27B36',shade:'#DDBF2F',sand:'#EFE2A3'};
const W=1640,H=1180,n=v=>+v.toFixed(1);
const label=(t,x,y,s,anchor='middle')=>{const l=labels[t],k=s/100;return `<path transform="translate(${n(x-(anchor==='middle'?l.w*k/2:0))} ${y}) scale(${k})" d="${l.d}"/>`};
const hexPts=(x,y,r)=>[0,1,2,3,4,5].map(i=>[x+r*Math.sin(i*Math.PI/3),y-r*Math.cos(i*Math.PI/3)]);
// rounded hexagon
const hex=(x,y,r,q=.14)=>{const p=hexPts(x,y,r);let d='';p.forEach((a,i)=>{const b=p[(i+5)%6],c=p[(i+1)%6],m=(u,v)=>[n(u[0]+(v[0]-u[0])*q),n(u[1]+(v[1]-u[1])*q)];const s=m(a,b),e=m(a,c);d+=`${i?'L':'M'}${s}Q${n(a[0])} ${n(a[1])} ${e}`});return d+'Z'};
const icons={ // drawn in a 100 x 100 box centred on 0,0
 heart:c=>`<path d="M0 34C-46 4-40-34-17-34C-7-34-1-27 0-20C1-27 7-34 17-34C40-34 46 4 0 34Z" fill="${c}"/>`,
 lock:(c,b)=>`<path d="M-17-6V-17A17 17 0 0 1 17-17V-6" fill="none" stroke="${c}" stroke-width="9"/><rect x="-28" y="-7" width="56" height="42" rx="8" fill="${c}"/><circle cy="10" r="6" fill="${b}"/><path d="M0 10V22" stroke="${b}" stroke-width="6" stroke-linecap="round"/>`,
 scales:c=>`<g fill="none" stroke="${c}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"><path d="M0-34V32M-18 34H18M-32-22H32M-32-22L-44 6M-32-22L-20 6M32-22L20 6M32-22L44 6"/></g><path d="M-47 6H-17A15 15 0 0 1-47 6ZM17 6H47A15 15 0 0 1 17 6Z" fill="${c}"/>`};
const roles={
 designer:{label:'Designers',tile:C.orange,icon:'heart',skin:'#8D5638',hair:'#1C1310',top:'#8DBBE3',legs:'#0C3A66',shoe:C.ink,style:'curls'},
 developer:{label:'Developers',tile:C.ink,icon:'lock',skin:'#F0BD97',hair:'#7A3B1C',top:C.orange,legs:'#2B2B2B',shoe:C.paper,style:'beard'},
 user:{label:'Users',tile:C.blue,icon:'scales',skin:'#C98A5E',hair:C.blue,top:C.blue,legs:C.paper,shoe:C.ink,style:'scarf'}};
const tile=(r,x,y,s,rot=0)=>`<g transform="translate(${n(x)} ${n(y)}) rotate(${rot}) scale(${s})"><path d="${hex(0,0,88)}" fill="${r.tile}" stroke="${C.ink}" stroke-width="${n(6/s)}" stroke-linejoin="round"/>${icons[r.icon](C.paper,r.tile)}</g>`;
const limb=(pts,w,c)=>`<path d="M${pts[0]}Q${pts[1]} ${pts[2]}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
// A person stands with feet at 0,0 and is 480 tall. Arms are [shoulder, elbow, hand].
function person(r,{arms,look=0,back=''}){
 const hy=-428,h=look*5;
 const behind={curls:`<g fill="${r.hair}">${[[-40,-8,24],[-33,-36,25],[-8,-52,27],[20,-49,25],[39,-25,24],[42,2,20],[-44,16,19]].map(([x,y,q])=>`<circle cx="${x}" cy="${hy+y}" r="${q}"/>`).join('')}</g>`,beard:'',scarf:`<path d="M-54 ${hy+6}C-56 ${hy-70} 56 ${hy-70} 54 ${hy+6}C54 ${hy+42} 54 ${hy+58} 46 ${hy+84}H-46C-54 ${hy+58}-54 ${hy+42}-54 ${hy+6}Z" fill="#0C3A66"/>`}[r.style];
 const front={curls:`<path d="M-39 ${hy-12}C-36 ${hy-62} 36 ${hy-62} 39 ${hy-12}C18 ${hy-22}-10 ${hy-20}-37 ${hy-14}Z" fill="${r.hair}"/>`,
  beard:`<path d="M-41 ${hy+2}C-48 ${hy-58} 6 ${hy-66} 30 ${hy-48}C46 ${hy-42} 44 ${hy-10} 41 ${hy+2}C36 ${hy-14} 30 ${hy-22} 20 ${hy-24}C2 ${hy-18}-22 ${hy-20}-32 ${hy-24}C-36 ${hy-16}-38 ${hy-8}-41 ${hy+2}Z" fill="${r.hair}"/><path d="M-40 ${hy+2}C-40 ${hy+58} 40 ${hy+58} 40 ${hy+2}C34 ${hy+14} 24 ${hy+14} 14 ${hy+12}H-14C-24 ${hy+14}-34 ${hy+14}-40 ${hy+2}Z" fill="${r.hair}"/>`,
  scarf:`<path d="M-46 ${hy+14}C-50 ${hy-62} 50 ${hy-62} 46 ${hy+14}C44 ${hy+34} 28 ${hy+52} 0 ${hy+54}C-28 ${hy+52}-44 ${hy+34}-46 ${hy+14}ZM-33 ${hy+4}C-33 ${hy+58} 33 ${hy+58} 33 ${hy+4}C33 ${hy-40}-33 ${hy-40}-33 ${hy+4}Z" fill="#0C3A66" fill-rule="evenodd"/>`}[r.style];
 const mouth=r.style==='beard'?`<path d="M${h-9} ${hy+23}Q${h} ${hy+31} ${h+9} ${hy+23}" stroke="${C.paper}" stroke-width="5" fill="none" stroke-linecap="round"/>`:`<path d="M${h-10} ${hy+17}Q${h} ${hy+27} ${h+10} ${hy+17}" stroke="${C.ink}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
 const legs=r.style==='scarf'?`<path d="M-40-200H40L62-26H-62Z" fill="${r.legs}"/><path d="M-26-26V-8M26-26V-8" stroke="${r.skin}" stroke-width="20"/>`:`<path d="M-44-205H44L42-14H8L0-150L-8-14H-42Z" fill="${r.legs}"/>`;
 return `<g>${behind}${legs}<path d="M-50 0C-50-20-34-24-12-20V0ZM50 0C50-20 34-24 12-20V0Z" fill="${r.shoe}"/>
<path d="M-15-400H15V-366H-15Z" fill="${r.skin}"/><path d="M-34-376Q0-352 34-376Q62-372 62-342L50-190Q0-180-50-190L-62-342Q-62-372-34-376Z" fill="${r.top}"/>
${back}${arms.map(a=>`<circle cx="${a[2][0]}" cy="${a[2][1]}" r="17" fill="${r.skin}"/>${limb(a,32,r.top)}<circle cx="${a[2][0]}" cy="${a[2][1]}" r="16.5" fill="${r.skin}"/>`).join('')}
<ellipse cx="0" cy="${hy}" rx="38" ry="44" fill="${r.skin}"/>${front}<circle cx="${h-14}" cy="${hy-1}" r="4.5"/><circle cx="${h+14}" cy="${hy-1}" r="4.5"/>${mouth}</g>`;
}
const at=(x,y,s,g)=>`<g transform="translate(${x} ${y})${s===1?'':` scale(${s})`}">${g}</g>`;
// the lab's hexagon speech bubble
const bubble='M270 28Q300 12 330 28L548 140Q576 155 576 187L576 470Q576 500 552 515L508 543Q488 556 499 578L532 632Q544 656 516 646L428 606Q405 592 382 604L330 630Q300 645 270 630L52 518Q24 503 24 471L24 187Q24 155 52 140Z';
const bubbleAt=(x,y,a,b)=>{let i=0;return bubble.replace(/[\d.]+/g,v=>n(i++%2?y+v*b:x+v*a))};
const face=(x,y,k,mood)=>`<path d="M${n(x-165*k)} ${y}H${n(x+165*k)}" stroke="${C.ink}" stroke-width="${n(10*k)}" stroke-linecap="round"/>${[-1,1].map(d=>`<circle cx="${n(x+d*80*k)}" cy="${y}" r="${n(38*k)}"/>${mood==='happy'?`<circle cx="${n(x+d*80*k+12*k)}" cy="${n(y-13*k)}" r="${n(10*k)}" fill="${C.paper}"/>`:''}`).join('')}<path d="${mood==='happy'?`M${n(x-38*k)} ${n(y+38*k)}Q${x} ${n(y+82*k)} ${n(x+38*k)} ${n(y+38*k)}`:`M${n(x-30*k)} ${n(y+68*k)}H${n(x+30*k)}`}" fill="none" stroke="${C.ink}" stroke-width="${n(11*k)}" stroke-linecap="round"/>`;
// robot parts that sit behind the bubble
const tube=(d,w)=>`<path d="${d}" fill="none" stroke="${C.ink}" stroke-width="${w+13}" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${C.paper}" stroke-width="${w}" stroke-linecap="round"/>`;
const ink=`stroke="${C.ink}" stroke-width="7"`;
const awake=(x,top,side,half)=>{const L=x-half,R=x+half;return `<path d="M${x} ${top+12}V${top-34}" ${ink.replace('7','10')}/><circle cx="${x}" cy="${top-46}" r="19" fill="${C.orange}" ${ink}/><path d="M${x-36} ${top-50}H${x-54}M${x+36} ${top-50}H${x+54}M${x-27} ${top-74}L${x-38} ${top-86}M${x+27} ${top-74}L${x+38} ${top-86}" stroke="${C.ink}" stroke-width="7" stroke-linecap="round"/>
${tube(`M${R+8} ${side}Q${R+72} ${side-12} ${R+58} ${side-96}`,20)}<circle cx="${R+56}" cy="${side-112}" r="24" fill="${C.blue}" ${ink}/>
${tube(`M${L-8} ${side}Q${L-52} ${side-8} ${L-34} ${side-98}`,20)}<circle cx="${L-31}" cy="${side-114}" r="24" fill="${C.blue}" ${ink}/>
<rect x="${L-20}" y="${side-38}" width="40" height="76" rx="12" fill="${C.blue}" ${ink}/><rect x="${R-20}" y="${side-38}" width="40" height="76" rx="12" fill="${C.blue}" ${ink}/>`};
const asleep=(x,top,side,half)=>{const L=x-half,R=x+half;const o=`fill="none" stroke="${C.ink}" stroke-width="5" stroke-dasharray="10 9" stroke-linecap="round"`;return `<path d="M${x} ${top}C${x} ${top-34} ${x+44} ${top-40} ${x+52} ${top-12}" ${o}/><circle cx="${x+54}" cy="${top+4}" r="11" fill="${C.comb}" stroke="${C.ink}" stroke-width="5"/>
<path d="M${R} ${side}Q${R+36} ${side+8} ${R+30} ${side+74}M${L} ${side}Q${L-36} ${side+8} ${L-30} ${side+74}" ${o}/><circle cx="${R+30}" cy="${side+86}" r="11" fill="${C.comb}" stroke="${C.ink}" stroke-width="5"/><circle cx="${L-30}" cy="${side+86}" r="11" fill="${C.comb}" stroke="${C.ink}" stroke-width="5"/>`};
const shadow=(x,y,w,c)=>`<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${n(w*.16)}" fill="${c}"/>`;
// honeycomb seam between the two halves
const seam=(()=>{const r=118,w=r*Math.sqrt(3)/2;let d='M0 0H700',y=0,o=0;d+=`V${r/2}`;y=r/2;while(y<H){o^=1;d+=`L${n(700+(o?w:0))} ${y+=r/2}V${y+=r}`}return d+`V${H}H0Z`})();
const {designer:D,developer:V,user:U}=roles;
const S=.66;
const alone=(r,x,y,arms,look,tx,ty,rot)=>shadow(x,y,70,C.sand)+at(x,y,S,person(r,{arms,look}))+tile(r,x+tx,y+ty,.56,rot)+`<circle cx="${x+tx}" cy="${y+ty+47}" r="11" fill="${r.skin}"/>`+label(r.label,x,y+62,40);
const cx=1190,ty=402;
const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-labelledby="t d">
<title id="t">Co-designing a value-sensitive chatbot</title>
<desc id="d">Before: a designer, a developer and a user stand apart, each holding a tile with their own value, and the robot chatbot is a limp, unfinished outline. After: the three stand together and fit their tiles into one finished robot chatbot, which smiles and raises its arms.</desc>
<clipPath id="r"><rect width="${W}" height="${H}" rx="8"/></clipPath>
<g clip-path="url(#r)"><rect width="${W}" height="${H}" fill="${C.honey}"/><path d="${seam}" fill="${C.comb}"/>
${label('Before',56,92,58,'start')}${label('After',836,92,58,'start')}
${asleep(374,148,268,138)}<path d="${bubbleAt(224,140,.5,.43)}" fill="${C.paper}" stroke="${C.ink}" stroke-width="5" stroke-dasharray="15 12" stroke-linecap="round"/>${face(374,216,.45,'flat')}
${[-74,0,74].map(d=>`<path d="${hex(374+d,322,39)}" fill="none" stroke="${C.ink}" stroke-width="4" stroke-dasharray="9 8" stroke-linecap="round"/>`).join('')}
${alone(D,140,850,[[[-50,-345],[-96,-280],[-60,-215]],[[50,-345],[104,-300],[62,-262]]],-1,42,-218,-8)}
${alone(V,374,1040,[[[-50,-345],[-104,-300],[-62,-262]],[[50,-345],[96,-280],[60,-215]]],0,-42,-218,7)}
${alone(U,592,850,[[[-50,-345],[-96,-280],[-60,-215]],[[50,-345],[104,-300],[62,-262]]],1,42,-218,8)}
${awake(cx,117,330,318)}<path d="${bubbleAt(cx-345,105,1.15,.76)}" fill="${C.paper}" stroke="${C.ink}" stroke-width="7"/>${face(cx,220,.92,'happy')}
${shadow(945,1090,100,C.shade)}${shadow(cx,1090,100,C.shade)}${shadow(1435,1090,100,C.shade)}
${tile(D,cx-165,ty,1)}${tile(V,cx,ty,1)}${tile(U,cx+165,ty,1)}
${at(945,1090,1,person(D,{look:1,arms:[[[-50,-345],[-104,-280],[-58,-214]],[[50,-348],[92,-470],[58,-618]]]}))}
${at(cx,1090,1,person(V,{look:0,arms:[[[-50,-348],[-108,-450],[-50,-606]],[[50,-348],[108,-450],[50,-606]]]}))}
${at(1435,1090,1,person(U,{look:-1,arms:[[[-50,-348],[-92,-470],[-58,-618]],[[50,-345],[104,-280],[58,-214]]]}))}
${label('Designers',945,1152,44)}${label('Developers',cx,1152,44)}${label('Users',1435,1152,44)}
</g></svg>`;
fs.writeFileSync(path.join(root,'assets/images/vsca-codesign.svg'),svg.replace(/\n+/g,'\n'));console.log('drawn',svg.length,'bytes');
