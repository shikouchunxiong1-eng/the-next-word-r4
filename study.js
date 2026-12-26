(() => {
 const $=id=>document.getElementById(id), canvas=$('studyCanvas'), screen=canvas.getContext('2d')
 const {sprites,palette,spines}=window.pixelArt, art={}
 const make=(w,h)=>Object.assign(document.createElement('canvas'),{width:w,height:h})
 for(const [key,rows] of Object.entries(sprites)){
  let c=art[key]=make(rows[0].length,rows.length),g=c.getContext('2d')
  rows.forEach((row,y)=>[...row].forEach((p,x)=>{if(p!=='.'){g.fillStyle='#'+palette[p];g.fillRect(x,y,1,1)}}))
 }
 const mobile=make(188,282),m=mobile.getContext('2d')
 function roomBase(){
   const put=(id,x,y)=>m.drawImage(art[id],x,y)
   const rect=(x,y,w,h,c)=>{m.fillStyle='#'+palette[c];m.fillRect(x,y,w,h)}
   rect(0,0,188,282,cold?'A':'a')
   put(cold?'E1':'D1',16,0)
   for(const x of [0,172]){
     rect(x,0,16,110,cold?'G':'b')
     rect(x+2,0,2,110,cold?'H':'c')
     rect(x+11,0,2,110,cold?'A':'a')
   }
   put(cold?'E3':'D3',0,110);put(cold?'rcold':'right',122,110)
   rect(66,110,56,110,cold?'B':'b')
   for(const y of [110,155,204]){
    rect(66,y,56,6,cold?'G':'c')
    rect(66,y,56,1,cold?'H':'d')
    rect(66,y+5,56,4,cold?'A':'a')
   }
   if(!cold){
    put('B3',2,69);put('B3',157,69);put('A5',81,129);put('A2',70,173);put('A4',97,180)
    if(cycle.returned){rect(128,183,54,36,'a');put('C4b',132,196)}
   }else{
    m.drawImage(art.E1,12,48,47,25,70,124,47,25)
    put('E6',72,178)
   }
   put(cold?'E5':'D5',0,265);put(cold?'E4':'D4',-50,230)
   if(cold)put('E6',7,224)
   else{put('B1',3,220);if(cycle.returned)put('C5',32,216)}
   put(cold?'C6':'A3',cold?134:127,cold?232:218)
 }
 const scene=make(288,162),g=scene.getContext('2d'),guide=$('guideBooks').getContext('2d')
 function drawGuide(returned){
  guide.clearRect(0,0,106,46)
  guide.drawImage(art.B4,returned?1:10,10)
  if(returned)guide.drawImage(art.home1,42,2)
  else guide.drawImage(art.B5,52,18)
 }
 const vols=[
    { id: 1, roman: 'I', titleEn: 'A Small Question', titleZh: '一个小问题' },
    { id: 2, roman: 'II', titleEn: 'Borrowed Words', titleZh: '借来的词句' },
    { id: 3, roman: 'III', titleEn: 'The Space Between Us', titleZh: '我们之间的空隙' },
    { id: 4, roman: 'IV', titleEn: 'What We Leave Unsaid', titleZh: '那些没有说出口的' },
    { id: 5, roman: 'V', titleEn: 'A Voice of My Own', titleZh: '属于我的声音' }
 ].map((v,i)=>({...v,color:['#3e634e','#934636','#534469','#5f3935','#293d58'][i],key:'vol-'+v.id}))
 const cycle=window.libraryCycle, reduce=matchMedia('(prefers-reduced-motion: reduce)')
 let cold=false,open=false,small=false,lang='en',petUntil=0,feedTime=-10000,food=24,lamp=true,coffee,progress=0,hover=null
 const cat=$('petCat'),intro=$('deskGuideButton')
 function layout(){
  const top=document.querySelector('.toolbar').offsetHeight,space=$('musicBar').offsetTop-top
  small=innerWidth/space<1.04
  const w=small?188:288,h=small?282:162
  canvas.width=w*2;canvas.height=h*2
  screen.scale(2,2)
  screen.imageSmoothingEnabled=false
  const scale=Math.min(innerWidth/w,space/h),dx=(innerWidth-w*scale)/2,dy=top+(space-h*scale)/2
  function place(el,x,y,w,h){
   Object.assign(el.style,{left:dx+x*scale+'px',top:dy+y*scale+'px',width:w*scale+'px',height:h*scale+'px'})
  }
  place(canvas,0,0,w,h)
  place(cat,small?60:102,small?218:94,62,38)
  if(cold)place(intro,small?134:186,small?232:109,41,26)
  else place(intro,small?127:190,small?218:97,44,38)
  intro.setAttribute('aria-controls',cold?'bookSelector':'deskGuide')
  hover=null;roomBase()
 }
 function identify(e){
  const b=canvas.getBoundingClientRect()
  let x=Math.floor((e.clientX-b.left)*canvas.width/(2*b.width)),y=Math.floor((e.clientY-b.top)*canvas.height/(2*b.height))
  if(small){
   if(y<110)return
   if(cold&&y>=224&&y<247&&x>=7&&x<50){x+=10;y-=124}
   else if(!cold&&y>=217&&x<59){x+=8;y-=124}
   else if(y>220)return
   else if(x<66||x>=122){if(x>=122)x+=100;y-=110}
   else if(cold&&x>=72&&x<=115&&y>=178&&y<=201){x-=55;y-=78}
   else if(!cold&&x>=70&&x<96&&y>175){x+=5;y-=87}
   else if(!cold&&x>=97&&x<117&&y>178){x+=160;y-=73}
   else return
  }
  if(cold&&y>=100&&y<=123&&((x>=17&&x<60)||(x>=229&&x<272))){
   return {id:Math.min(5,1+Math.floor((x-(x<100?17:229))/8))}
  }
  if(!cold&&x>=11&&x<=62&&y>=96&&y<=130)return {action:'fish',x}
  if(!cold&&x>=75&&x<=100&&y>=90&&y<122)return {action:'lamp'}
  if(!cold&&x>=256&&x<=278&&y>107&&y<=132)return {action:'coffee'}
  if(x>=226&&y>=74&&y<109)return {action:'music'}
  if(cold){
   if(y>110||x>65&&x<222)return
   const id=(x>=222?4:1)+(y>71?2:y>36?1:0)
   if(id<=5)return {id}
  }else{
   if(x>=228&&x<265&&y>=47&&y<69)return {id:5,idx:1+Math.floor((y-47)/8)}
   const found=spines.find(([a,b,w,h])=>x>=a&&x<a+w&&y>=b&&y<b+h)
   if(found)return {id:found[4],idx:spines.filter(s=>s[4]===found[4]).indexOf(found),rect:found}
  }
 }
 canvas.onpointermove=e=>{
  hover=identify(e);canvas.style.cursor=hover?'pointer':'default'
  canvas.title=hover?.id?vols[hover.id-1][lang==='en'?'titleEn':'titleZh']:''
 }
 canvas.onpointerleave=()=>{hover=null}
 canvas.onclick=e=>{
  if(open)return
  const hit=identify(e)
  if(!hit)return
  if(hit.id){
   const vol=vols[hit.id-1]
   window.openStudyBook({...vol,key:hit.idx?vol.key+'-'+(hit.rect?'spine':'stack')+hit.idx:vol.key})
  }else if(hit.action==='music')window.toggleMusicBar()
  else if(hit.action==='coffee')window.openCoffeeStation()
  else if(hit.action==='lamp')lamp=!lamp
  else if(hit.action==='fish'){feedTime=performance.now();food=Math.min(47,Math.max(24,hit.x));window.studyAudio?.sfxBubble()}
 }
 cat.onclick=()=>{petUntil=performance.now()+1650;window.studyAudio?.sfxPurr(cold)}
 const mark=(c,x,y,w=1,h=1)=>{g.fillStyle='#'+palette[c];g.fillRect(Math.round(x),Math.round(y),w,h)}
 function fish(t){
  const since=t-feedTime,f=Math.max(0,Math.min(1,since/950,(3600-since)/1300))
  for(let i=0;i<2;i++){
   const a=t/2900+i*Math.PI,dir=f>.3?i:Math.cos(a)<0
   let x=(30+13*Math.sin(a))*(1-f)+(food+(i?0:-13))*f
   let y=(110+5*Math.sin(a*2+i*3))*(1-f)+(103+3*i)*f
   g.save();g.translate(Math.round(x)+(dir?14:0),Math.round(y));g.scale(dir?-1:1,1);g.drawImage(art.B2,0,0);g.restore()
  }
  for(let n=0;n<4;n++)if(since<950+190*n)mark('f',food+n%2,101+since/170-n*.6)
  if(cycle.returned&&t-feedTime>14500&&!open&&!reduce.matches){food=45;feedTime=t}
 }
 function draw(t){
  const elapsed=reduce.matches?0:t, back=cycle.returned, tick=Math.floor(elapsed/110)
  g.drawImage(cold?art.archive:back?art.alt:art.winter,0,0)
  const n=cold?cycle.racks.size:cycle.books.size
  if(n)g.drawImage(cold?art.D2:art.E2,0,0,27*n+4,24,72,6,27*n+4,24)
  if(cold){
   for(let id of cycle.racks){
    let x=id>3?222:0,y=[0,0,39,74,0,39][id]
    g.drawImage(art.winter,x+5,y,55,30,x+5,y,55,30)
    mark('f',x+5,y+28,55)
   }
   for(let i=0;i<6;i++)mark('K',75+(tick+i*7)%138,92+Math.sin(i+elapsed/300)*5)
  }else{
   if(!lamp&&!small){g.fillStyle='#160e2c69';g.fillRect(0,0,288,162)}
   for(let i=0;i<42;i++){
    let x=74+(i*53+Math.floor(elapsed/570))%139,y=10+(i*23+Math.floor(elapsed/165))%86
    if(y>34&&!(x%40<3||Math.abs(y-42)<3||Math.abs(y-75)<3))mark(i%2?'D':'F',x,y)
   }
   fish(elapsed||t)
   if(coffee){g.fillStyle=coffee.liquidColor;g.fillRect(259,111,12,1)}
   if(hover?.rect&&!open){const [x,y,w,h]=hover.rect;mark('h',x,y,w-1);mark('g',x,y,1,h-1)}
   const angle=(20+progress*8)*Math.PI/6
   for(let j=0;j<5;j++)mark('a',175+Math.sin(angle)*j,107-Math.cos(angle)*j)
  }
  const pet=t<petUntil, frame=pet?2:tick%(back||cold?29:40)<13?1:0
  g.drawImage(art[(cold?'unit':back?'home':'nap')+frame],102,94)
  if(cold||back){
   const x=110+(pet?Math.floor((t+1650-petUntil)/74):tick)%18
   if((cold&&!reduce.matches)||pet)mark('K',x,128,2)
   if(pet){mark('J',110,128,19);mark('K',x,128,2);mark('K',x+1,127)}
  }
  if(pet){
   const y=87+Math.floor((petUntil-t)/320)
   for(const [i,w] of [2,5,5,3,1].entries())mark(cold?'J':'t',116+(i===0?0:(5-w)/2),y+i,w)
   mark(cold?'J':'t',119,y,2)
  }
  if(!small)screen.drawImage(scene,0,0)
  else{
   screen.drawImage(mobile,0,0)
   screen.drawImage(cold?art.E2:art.D2,22,6)
   if(n)screen.drawImage(cold?art.D2:art.E2,0,0,27*n+4,24,22,6,27*n+4,24)
   screen.drawImage(scene,74,32,139,53,24,32,139,53)
   if(cold)for(const id of cycle.racks){
     const y=[0,0,39,74,0,39][id]
     screen.drawImage(art[id>3?'right':'D3'],5,y,55,33,id>3?127:5,110+y,55,33)
   }
   if(!cold)screen.drawImage(scene,14,101,46,25,6,225,46,25)
   screen.drawImage(art[(cold?'unit':back?'home':'nap')+frame],60,218)
   if(cold||back)screen.drawImage(scene,110,127,20,2,68,251,20,2)
   if(pet)screen.drawImage(scene,116,87,6,11,74,211,6,11)
   if(!lamp&&!cold){screen.fillStyle='#160e2c69';screen.fillRect(0,0,188,282)}
  }
  // Draw the title in half-size pixels even when a reader covers the guide.
  if(!cold)screen.drawImage(art.title,(small?127:190)+11.5,(small?218:97)+10,24,10.5)
 }
 let last=-100
 function animate(t){if(t-last>=65){draw(t);last=t}requestAnimationFrame(animate)}
 window.studyRoom={
  drawGuide,isAwakened:()=>cold,getVolumes:()=>vols,awakenRoom(){cold=true;layout()},restoreRoom(){cold=false;layout()},
  setLanguage(l){lang=l;cat.setAttribute('aria-label',l==='en'?(cold?'Pet the robot cat':'Pet the tabby'):(cold?'摸摸机械猫':'摸摸橘猫'));layout()},
  setCoffeeDrink(d){coffee=d},setTimeState(o){progress=o.progress},
  setBookOpen(v){open=v;cat.hidden=intro.hidden=v;hover=null;layout()}
 }
 addEventListener('resize',layout);layout();requestAnimationFrame(animate)
})()
