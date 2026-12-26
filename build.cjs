const {PNG}=require('pngjs'),fs=require('fs')
const p={k:'211625',a:'37202d',b:'562b36',c:'824036',d:'ad5939',e:'db7c42',f:'ffb550',g:'ffe39a',h:'fff2c4',
 r:'782337',s:'b63d3c',t:'ed6951',u:'ffad72',v:'963a26',o:'ef8535',w:'ffd795',l:'bc825a',
 m:'153037',n:'1b5045',i:'2f8063',j:'82b557',q:'cee77b',y:'778342',z:'486043',
 A:'121831',B:'1e294e',C:'344675',D:'576ca0',E:'93a7ce',F:'d0dff0',G:'18455c',H:'216584',I:'3496ae',J:'6edcd1',K:'bffff3',L:'45354e',M:'695171',N:'bb8480',O:'f8c6a3'}
let target;function start(w,h){target={w,h,rows:Array.from({length:h},()=>Array(w).fill('.'))};return target}
function px(x,y,c){if(x>=0&&x<target.w&&y>=0&&y<target.h)target.rows[y][x]=c}
function r(x,y,w,h,c){for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++)px(i,j,c)}
function line(x,y,X,Y,c){let n=Math.max(Math.abs(x-X),Math.abs(y-Y),1);for(let i=0;i<=n;i++)px(Math.round(x+(X-x)*i/n),Math.round(y+(Y-y)*i/n),c)}
function dot(x,y,radX,radY,c){for(let j=-radY;j<=radY;j++){let a=Math.round(Math.sqrt(1-j*j/((radY+.08)**2))*radX);r(x-a,y+j,2*a+1,1,c)}}
function sprite(x,y,s){s.trim().split('\n').forEach((row,j)=>[...row.trim()].forEach((c,i)=>{if(c!=='.')px(x+i,y+j,c)}))}
function paste(obj,x,y,z=1){obj.rows.forEach((row,j)=>row.forEach((c,i)=>{if(c!=='.')r(x+i*z,y+j*z,z,z,c)}))}
function edge(){const marks=[];target.rows.forEach((row,j)=>row.forEach((c,i)=>{if(c==='.'&&[[0,1],[1,0],[-1,0],[0,-1]].some(([dx,dy])=>(target.rows[j+dy]?.[i+dx]||'.')!=='.'))marks.push([i,j])}));for(const a of marks)px(...a,'k')}
const objects={}
function make(id,w,h,draw,border=true){const o=start(w,h);draw();if(border)edge();objects[id]=o;return o}
function exportPNG(file,obj,scale=1,bg=null){let png=new PNG({width:obj.w*scale,height:obj.h*scale});for(let j=0;j<png.height;j++)for(let i=0;i<png.width;i++){let c=obj.rows[Math.floor(j/scale)][Math.floor(i/scale)];let color=p[c]||bg;if(!color)continue;png.data.writeUInt32BE(parseInt(color+'ff',16),4*(j*png.width+i))}fs.writeFileSync(file+'.png',PNG.sync.write(png))}
make('A2',26,32,()=>{
 sprite(1,1,`
......cccccccccc
.....egggggggggfc
....gf.........ec
....fc
....ec`)
 r(4,6,3,20,'c');r(5,6,1,20,'f')
 sprite(1,4,`
.......nnnnnnnnnnnnn
......ijjjjjjjjjjjjin
.....ijiiiiiiiiiiqqjin
....niiiiiiiiiiiiiiqin
....niiiiiiiiiiiiiiiin
.fffcniinnnnnnnnnnnnnnn
.ggednnnnnnnnnnnnnnnnnn
....mggggghhhhhhhggggggm
...........fffff`)
 r(18,13,1,7,'l');r(17,19,3,2,'f');px(18,19,'g')
 r(3,16,5,2,'d');r(3,16,4,1,'g');r(3,24,5,2,'d');r(4,24,2,1,'g')
 sprite(1,26,`
..cggggfffc
.cffeddddddc
cgggfffggfeec
cddccdddeedcc`)
})
function sheet(keys,name,w=64,h=48,cols=3,scale=6){
 let c=start(w*cols,Math.ceil(keys.length/cols)*h)
 keys.forEach((k,i)=>{let obj=objects[k],x=(i%cols)*w,y=Math.floor(i/cols)*h;r(x,y,w,h,(i+Math.floor(i/cols))%2===0?'L':'b');paste(obj,x+Math.floor((w-obj.w)/2),y+Math.floor((h-obj.h)/2))})
 exportPNG(name,c,scale)
}
make('A4',20,25,()=>{sprite(1,1,`
.......l
......l
.......l
........l
.......l
.....ll
.....l
...ggggggggg
..gkkkkkkkkkg
..gwbbbbbbblgggg
..wgggggggggl..wg
..whhhhhhwwll..wg
..whhshhhwwll..lg
..whssshsswll..lg
..whhshhsswll.ll
..whhhswswwllll
..whhhs swwll
..whhwwwwwlll
.ggwwwwwwlllggg
gwwllllllllllwwg
.wwwwwwwwwwwwwl
...llllllllll`.replace('s s','ssw'))})
make('A5',26,26,()=>{
 dot(12,12,10,10,'b');r(2,12,21,10,'b');dot(12,11,9,9,'d');dot(12,12,9,9,'c');r(4,12,17,10,'c');dot(12,12,7,7,'a');dot(12,12,6,6,'w')
 r(11,1,3,2,'f');r(12,7,1,2,'b');r(12,16,1,2,'b');px(7,12,'b');px(17,12,'b');line(12,12,9,10,'k');line(12,12,14,9,'k');px(12,12,'d')
 for(let x of [1,21]){r(x,13,3,9,'b');r(x+1,13,1,9,'l');r(x,12,3,2,'d');r(x,12,2,1,'f');r(x,20,3,1,'e')}
 r(1,22,24,2,'b');r(1,22,23,1,'d');r(3,24,4,1,'a');r(19,24,4,1,'a')
})
make('A6',40,37,()=>{
 r(25,12,7,3,'d');line(31,12,35,16,'d');line(31,13,35,17,'f');line(31,14,35,18,'c');r(34,17,2,9,'d');r(34,17,1,6,'g')
 r(30,22,5,2,'d');r(30,22,4,1,'f');r(28,22,2,4,'l')
 sprite(3,1,`
.........fff...ff
.......ffegffgffeff
......fefeeddeedddef
....fffedddeccdcdddeff
..ffefdeddccbcbbcccddff
.fefddccdcbbaabbbcbccde
.feeddccbbbaaaaabbccdde
.fedddcbbbaaaaakabbccef
fefddccbbbaaaakkabbccef
feddccbbbaakkkkkabccef
gedddccbbbaakkkabbccef
.fffeedcccbbbaabbccef
gfddddeedccbbbbcccef
gfeedddccedccbbccfg
.feeeddcceeedcccfg
.fggeddddeeecccfg
.fegffffdeeffggg
..gffeeeeffggff
...fffggggffee
.....fffffgfg
.......gggg`)
 r(6,26,27,7,'b');r(5,26,29,2,'d');r(5,26,28,1,'e');r(8,25,21,1,'k');r(11,24,15,1,'a');r(11,25,8,1,'L');r(17,24,5,1,'s');px(19,23,'f')
 for(let x of [7,30]){r(x,28,2,5,'l');r(x,28,1,5,'g');r(x,34,3,2,'c')}
 r(12,28,15,5,'c');r(16,29,7,3,'d');r(17,29,5,1,'g');r(15,30,9,1,'f')
 r(5,33,29,2,'c');r(6,33,26,1,'l');r(33,29,4,1,'f');r(36,27,2,3,'d')
})
make('B1',52,34,()=>{
 r(1,2,50,30,'m');r(3,3,46,27,'G');r(4,5,44,12,'H');r(4,5,44,3,'I');r(4,5,21,1,'J');r(4,4,37,1,'m')
 r(2,1,48,2,'a');r(4,1,40,1,'l');r(2,31,48,2,'a');r(4,31,42,1,'c');r(4,29,43,2,'l')
 for(let [x,h] of [[6,9],[9,16],[13,8],[42,11],[39,7],[44,17]]){
 for(let j=0;j<h;j++){let dx=x+Math.round(1.1*Math.sin(j*.55));r(dx,29-j,2,1,'n');px(dx,28-j,j>h-4?'j':'i')}}
 for(let x of [4,10,16,27,35,40]){dot(x+2,28,3,1,'m');r(x,27,4,1,'D');px(x+1,27,'E')}
 r(2,6,1,18,'I');r(3,6,1,8,'J');r(48,7,1,20,'H');r(17,9,3,1,'J');r(37,6,6,1,'K');r(28,26,2,1,'I')
 for(let [x,y] of [[18,20],[20,16],[17,13],[35,13],[33,9]])px(x,y,'J')
})
make('B2',14,9,()=>{sprite(1,1,`
.....ttt
t...ooooo
uo.ooffffo
.oofffffkfo
uo.oooowww
s...sttt
......s`)},false)
make('B3',28,27,()=>{
 r(8,11,17,3,'d');r(8,11,16,1,'u');r(10,14,13,8,'c');r(11,15,9,7,'d');r(11,22,11,2,'c');r(11,15,3,4,'e')
 line(3,10,3,23,'n');line(6,5,22,11,'n')
 for(let [x,y] of [[5,6],[11,4],[20,4],[17,7],[9,8],[24,9],[14,9],[5,12],[1,16],[5,20],[2,22]]){
 sprite(x,y,`.yz
yyzz
zzzn
.zz
.z`);px(x+1,y,'j')}
})
const books=[['r','s','t'],['m','n','i'],['c','d','e'],['B','C','D'],['n','z','y'],['a','b','c']]
const spines=[];let shelfStage=0
function spine(x,b,w,h,j){
 if(shelfStage)spines.push([x+(shelfStage>3?222:0),b-h,w,h,shelfStage])
 const [s,m,l]=books[j%6],y=b-h
 r(x,y,w,h,s);r(x+1,y,w-2,h-1,m);r(x+1,y,1,h-2,l);r(x,y,w-1,1,l)
 r(x+1,b-4,w-2,1,'l');r(x+1,y+3,w-2,1,'l')
 if(w>=6){r(x+2,y+6,w-4,4,s);r(x+2,y+6,w-4,1,'w');r(x+2,y+8,w-5,1,'f')}
 else px(x+2,y+6,'w')
 if(j%3===2)r(x+1,b-6,w-2,1,'d')
}
make('B4',39,28,()=>{let x=1;for(let [w,h,i] of [[6,20,1],[5,24,2],[8,26,0],[7,22,3],[5,18,4],[6,23,5]]){spine(x,27,w,h,i);x+=w}})
function stack(){for(let [x,y,w,j] of [[1,14,33,1],[4,8,31,0],[2,1,29,2]]){r(x,y,w,6,books[j][1]);r(x+3,y+1,w-4,4,'l');r(x+4,y+1,w-6,2,'w');r(x+1,y,3,1,books[j][2]);r(x,y+6,w,1,'a')}r(22,4,2,7,'s');px(22,11,'s')}
make('B5',36,22,stack)
make('B6',23,28,()=>{dot(11,10,9,8,'d');dot(11,10,8,7,'.');for(let i=0;i<99;i++){let a=i/99*Math.PI*2;px(11+Math.round(9*Math.cos(a)),10+Math.round(3*Math.sin(a)-4*Math.cos(a)),i<50?'g':'l')}
line(7,1,15,19,'e');dot(11,10,2,2,'f');r(10,9,2,2,'g');r(10,18,3,6,'d');r(10,19,1,5,'f');r(7,23,9,2,'e');r(5,25,13,2,'c');r(5,25,12,1,'l')},false)
make('C4',47,26,()=>{
 for(let x of [1,33]){
 r(x,1,13,24,'c');r(x+1,2,11,22,'k');r(x,1,12,1,'l')
 for(let [y,w] of [[8,3],[18,5]]){dot(x+6,y,w,w,'L');dot(x+6,y,w-1,w-1,'A');dot(x+6,y,1,1,'D');px(x+5,y-1,'E')}
 }
 r(14,12,19,13,'B');r(14,14,19,1,'D');r(16,16,14,4,'A');r(16,21,12,1,'L');r(17,21,1,1,'s')
 for(let j=0;j<6;j++){let h=[2,1,3,2,2,1][j];r(17+2*j,19-h,1,h,'J')}
 dot(29,22,2,2,'M');px(29,21,'F')
})
make('C5',15,12,()=>{r(1,1,12,6,'E');r(1,1,12,2,'F');r(1,5,12,3,'C');r(5,6,4,4,'A');r(9,3,3,1,'I');px(11,3,'K');r(11,6,3,5,'D');r(6,9,2,1,'I')})
let rand=1;function rnd(n){rand=(rand*16807)%2147483647;return rand%n}
// A clothbound guide, shortened in perspective toward the far edge of the desk.
Object.assign(p,{'!':'113139','@':'194541','#':'235b4e','$':'36715a','%':'57906b','&':'c59351','*':'885638','+':'e9c67a','~':'6c3930'})
make('A3',56,39,()=>{
 // Shadow, bottom board, curved spine, exposed text block
 r(8,31,39,5,'~');r(10,36,34,1,'~')
 r(4,25,39,9,'k');r(6,33,37,2,'k')
 r(6,31,36,3,'!');r(7,33,34,1,'#')
 r(10,28,31,5,'*');r(11,29,29,3,'w')
 r(12,29,27,1,'h');r(13,31,8,1,'+');r(25,31,12,1,'l')
 r(12,32,11,1,'l');r(33,32,7,1,'&')
 r(6,27,4,6,'@');r(6,28,2,4,'#');r(9,29,2,4,'!')
 // Narrow silk bookmark
 r(30,31,4,7,'r');r(30,31,3,5,'s');r(30,32,1,4,'t');px(31,37,'~');px(32,37,'~')
 // The binding rolls gently into the front board.
 for(let y=1;y<=28;y++){
  const x=1+Math.floor(y/7),end=36+Math.floor(y/5)
  r(x-1,y,end-x+3,1,'k');r(x,y,end-x+1,1,'!')
  r(x+1,y,3,1,'#');r(x+1,y,1,1,'$')
  r(x+5,y,end-x-5,1,'#');px(x+5,y,'$')
  if([4,6,23,25].includes(y)){r(x,y,4,1,'&');px(x+1,y,'+')}
  if(y===1||y===27)r(x+5,y,end-x-5,1,y===1?'%':'$')
  if(y===28)r(x+4,y,end-x-4,1,'!')
  if(y===3||y===25)r(x+8,y,end-x-11,1,'&')
  if(y>3&&y<25&&(y<15||y>20)){px(x+7,y,'&');px(end-3,y,'&')}
  if(y===4||y===24){px(x+8,y,'+');px(end-4,y,'+')}
 }
 r(1,0,36,1,'k');r(9,28,32,1,'!');r(11,29,29,1,'l')
 // Gold tooling — the moon above the window and a printer's fleuron
 sprite(19,5,'.++...+.\n++......\n++..+...\n.++++...')
 sprite(19,22,'...&+&...\n.&&+++&&.')

 // Pencil with a pink eraser beside the book
 for(let j=0;j<23;j++){
  const x=45+Math.floor(j/3)
  r(x+1,8+j,4,1,'~')
  if(j<4){r(x+1,7+j,1+j%2,1,j<2?'k':'w');continue}
  r(x,7+j,4,1,'a');px(x+1,7+j,'f');px(x+2,7+j,'d')
  if(j>=18){px(x+1,7+j,j<20?'h':'t');px(x+2,7+j,j<20?'l':'s')}
 }
},false)
// Two rows of hand-lettered capitals on the half-pixel grid of the cover.
const capitals={
 I:'####/####/.##./.##./.##./.##./.##./####/####',
 N:'##..##/##..##/###.##/###.##/######/##.###/##.###/##..##/##..##',
 T:'######/######/..##../..##../..##../..##../..##../..##../..##..',
 R:'#####./######/##..##/##..##/#####./####../##.##./##..##/##..##',
 O:'.####./######/##..##/##..##/##..##/##..##/##..##/######/.####.',
 D:'#####./######/##..##/##..##/##..##/##..##/##..##/######/#####.',
 U:'##..##/##..##/##..##/##..##/##..##/##..##/##..##/######/.####.',
 C:'.####./######/##..##/##..../##..../##..../##..##/######/.####.'
}
make('title',48,21,()=>{
 for(const [text,y,center] of [['INTRO',0,22],['DUCTION',12,24]]){
  const letters=[...text].map(char=>capitals[char].split('/'))
  const width=letters.reduce((w,glyph)=>w+glyph[0].length+1,-1)
  let x=center-width/2
  for(const glyph of letters){
   sprite(x,y,glyph.join('\n').replaceAll('#','h'))
   x+=glyph[0].length+1
  }
 }
},false)
make('C6',41,25,()=>{
 for(let y=1;y<=23;y++){
 let x=1+Math.floor(y/6),w=36
 let trim=(y==1||y==23)?2:(y==2||y==22)?1:0
 r(x+trim,y,w-2*trim,1,'D')
 if(y===23)continue
 r(x+trim,y,w-2*trim,1,'A')
 if(y>=3&&y<=19){
  r(x+2,y,32,1,'H');r(x+3,y,30,1,'G')
  if(y<10)r(x+2,y,10-y,1,'I')
  r(x+4,y,1,1,'I')
 }
 }
 px(19,2,'E');r(19,21,7,1,'F')
 r(10,6,8,1,'K');r(10,8,18,1,'I')
 for(let i=0;i<3;i++){r(11+i*8,11,6,5,'I');r(12+i*8,12,4,2,['J','E','K'][i]);r(12+i*8,17,4,1,'J')}
})
make('A6',48,36,()=>{
 // Curved tone pipe and flared horn, seen from the front left.
 sprite(19,6,`
...dd
...fffd
...effffdd
...ddefffffdd
...ccddeggffffddd
...bccddefffffgfffd
...bcccddeeeffeffffffd
...bccccdddeeddddeeeffd
...cddddeeeedcccccdddefd
...deffffedc.......cdefd
...fffdec...........cefd
...edc..............cefd
....................cddc
....................lgge
....................cefc
....................cddc`)
 sprite(1,1,`
.........eeegggggeee
......efgggfffffggggfe
.....fgffeeddddddeeffgf
....fgfeeeeddccccccdeegf
...fgfeffeedddccbbccdefg
..egfefeefeedddcbbbacdefg
..gffeffdeeeedccbbbaddefg
.gfefeeffdddedccbbaaaacegf
.gfeeeeddefdedcbbbaakkcefg
gfeeddddceedddcbbaakkkcefg
gfedddddccddcccbaaakkkcefg
gfedccccccccccbaaakkkacefg
gfedbbbbbbbbaaakkkkkkbdefg
gfedddcccccbbbaaakkkaadegf
gfeedddddcccbbaaaaaabcefg
.gffeeeeedddccbaaabbcdefg
.gfefffeeeddccbbbbccdefg
..gffeeeedddccccdddeeffg
..egffeeedddddeeeeefffg
...eggfffeeefffffgfffg
.....egggfffffgggggg
.......eeeggggeee`)
 line(5,6,14,11,'d');line(4,12,14,12,'c');line(6,18,14,13,'d')
 line(11,20,16,14,'d');line(11,3,16,10,'d');line(17,3,18,8,'c')
 r(12,2,4,1,'g');r(20,6,2,2,'c')
 // broad sections of spun brass
 sprite(3,2,`
........gggggggg
.....gggfffffffggg
....gffffeeeeeefefg
...gfffeeeddccceedfg
..gfffeeeddccbbccdffg
.gffeeefeedccbbbccdfg
.gffeeeeeedccbbbacdeg
gffedddddeedcbbaabcefg
gfeeddddddddcbaakabefg
gfeeeeeeddddcbakkkbefg
gfedddddccccbaakkabefg
gfedccccbbbbaaakabdefg
gfeeeedddccbaaaaabdefg
.gffeeeedcccbbaabcdfg
.gfffeeeededdbbccdefg
..gffeeeffeedccdeeffg
...gffeeeffeeedffggg
....ggffeeefffgggg
......gggggggggg`)

 // Rim ribs, light breaks and collar.
 r(5,3,3,1,'g');r(2,9,1,5,'h');r(8,21,6,1,'h');r(22,4,2,1,'h')
 r(30,10,2,6,'d');r(30,11,1,3,'g');r(36,11,1,4,'e')
 r(38,19,4,5,'c');r(39,19,2,5,'e');r(38,22,4,1,'g')
 r(7,25,36,9,'b');r(6,25,38,2,'d');r(7,25,33,1,'l')
 r(10,24,27,1,'k');r(13,23,20,1,'k');r(12,24,7,1,'L');r(30,24,4,1,'L')
 r(20,23,6,1,'f');px(23,22,'w')
 r(33,21,7,1,'f');r(31,22,4,1,'d');r(31,23,2,1,'g')
 r(10,27,30,5,'c');r(13,28,24,3,'b');r(19,29,11,1,'d');r(21,28,7,3,'d');r(22,28,5,1,'g');r(21,29,7,1,'f')
 for(let x of [8,39]){r(x,27,2,5,'l');r(x,27,1,5,'f');r(x-1,27,4,1,'e');r(x,34,3,1,'c')}
 r(6,32,38,2,'c');r(7,32,35,1,'l')
 r(43,28,3,1,'l');r(45,28,1,3,'f');r(45,30,2,1,'d')
})
function speaker(x,y){
 r(x,y,14,23,'b');r(x,y,13,21,'c');r(x,y,13,1,'l');r(x+1,y+2,11,18,'a')
 dot(x+6,y+14,5,5,'d');dot(x+6,y+14,4,4,'k');dot(x+6,y+14,3,3,'L');dot(x+6,y+14,2,2,'a')
 px(x+5,y+13,'l');r(x+4,y+10,4,1,'l');dot(x+6,y+5,2,2,'k');dot(x+6,y+5,1,1,'l');px(x+6,y+4,'g')
 r(x+2,y+22,10,1,'k')
}
make('C4',49,25,()=>{
 speaker(1,1);speaker(34,1)
 r(15,10,19,13,'c');r(15,10,19,1,'l');r(15,12,19,9,'m');r(16,13,17,7,'k')
 r(17,15,10,1,'D');r(18,15,4,1,'J');r(20,14,1,3,'I')
 r(18,18,6,1,'l');px(25,18,'f');dot(30,17,2,2,'l');r(29,16,2,2,'w');px(29,16,'h')
})
make('C4b',47,23,()=>{
 r(1,3,45,17,'b');r(2,2,43,19,'c');r(3,1,41,20,'d');r(3,1,41,1,'l')
 r(3,4,41,16,'l');r(3,4,40,1,'O');r(4,5,39,14,'n')
 for(let x of [6,31]){r(x,7,10,10,'m');for(let j=0;j<4;j++)r(x+1,8+2*j,8,1,'z');r(x,17,10,1,'i')}
 r(18,6,11,12,'m');r(19,8,9,1,'H');r(22,8,3,1,'J');dot(23,13,3,3,'d');dot(23,12,2,2,'w');px(23,11,'h')
 r(5,21,7,1,'a');r(35,21,7,1,'a')
})

function pane(cold){
 let a=cold?'A':'a',b=cold?'G':'b',c=cold?'H':'c',d=cold?'I':'d'
 r(0,0,156,110,a);r(2,2,152,104,b)
 for(let x=6;x<150;x++){
 let z=(x-77.5)/72,h=5+Math.round(32*(1-Math.sqrt(1-z*z)))
 r(x,h-3,1,105-h,c);r(x,h-1,1,105-h,'k');r(x,h+2,1,99-h,cold?'A':'B')
 if(!cold){r(x,51,1,51,'C');r(x,69,1,33,'D')}
 }
 if(!cold){
 for(let i=0;i<65;i++){let x=11+rnd(134),y=13+rnd(60);if(target.rows[y][x]==='B'||target.rows[y][x]==='C')px(x,y,i%4?'D':'E')}
 dot(127,30,5,5,'g');dot(130,28,5,5,'B')
 for(let layer=0;layer<2;layer++)for(let x=6;x<147;){
 let h=layer?80+rnd(12):60+rnd(14),w=Math.min(13+rnd(13),150-x),wall=layer?'A':'B',roof=layer?'D':'E';r(x,h,w,102-h,wall);r(x,h,w,2,roof)
 if(w>12){r(x+4,h-7,4,7,wall);r(x+3,h-8,6,2,wall);r(x+3,h-9,6,1,roof)}
 for(let xx=x+3;xx<x+w-3;xx+=5){let col=rnd(3)?'C':layer?'f':'l';r(xx,h+6,2,3,col);if(h<89)r(xx,h+12,2,2,'C')}
 x+=w}
 for(let i=0;i<78;i++){let x=7+rnd(142),y=42+rnd(60);px(x,y,'E')}
 r(90,56,11,20,'A');r(92,51,7,6,'A');line(92,50,95,35,'A');line(98,50,95,35,'A');r(94,42,3,13,'A');r(95,31,1,12,'A');r(93,58,1,4,'f');r(97,58,1,4,'f')
 for(let [x,y] of [[6,81],[124,91],[46,89]]){r(x,y,25,11,'A');for(let k=0;k<11;k++){r(x+k,y-k,25-2*k,1,'A');r(x+k,y-k,2,1,'E');r(x+24-k,y-k,2,1,'D')}r(x+11,y-4,4,5,'e');r(x+11,y-4,1,5,'g')}
 }else{
 for(let y=41;y<=102;y+=6)r(7,y,142,1,'G')
 for(let x=10;x<149;x+=8)r(x,40,1,61,'G')
 let py=63;for(let x=7;x<149;x++){let y=63+Math.round(Math.sin(x/7)*4+Math.sin(x/14)*9);line(x-1,py,x,y,'I');py=y
 if(x%3===1){r(x,85-rnd(9),1,8,'H');px(x,y,'K')}
 if(x%9===1){r(x,94,4,1,'I');px(x,96,'H')}
 }
 for(let y=24;y<35;y+=4)for(let x=29;x<=124;x+=7)r(x,y,rnd(5),1,'H')
 }
 for(let x of [36,76,116]){
 let y=x===76?5:10;r(x,y,4,102-y,'k');r(x+1,y,2,101-y,b);r(x+1,y,1,101-y,c)}
 for(let y of [40,73]){r(5,y,146,5,'k');r(6,y+1,144,3,b);r(6,y+1,144,1,d);if(!cold)for(let x of [8,41,81,123])r(x,y-1,7+rnd(12),1,'E')}
 r(0,102,156,7,a);r(0,103,156,4,c);r(1,103,153,1,d);r(4,107,147,1,b)
 if(!cold){r(74,100,8,2,'l');r(76,99,4,1,'g')}
}
function lamps(cold){let py=1;for(let i=1;i<=142;i++){let y=1+Math.round(12*Math.sin(i*Math.PI/142));line(i-1,py,i,y,'k');py=y}
 for(let x of [17,44,71,98,125]){let y=1+Math.round(12*Math.sin(x*Math.PI/142));r(x,y,1,5,'k');r(x-2,y+4,5,6,'k');r(x-1,y+5,3,5,cold?'I':'e');r(x-2,y+6,5,3,cold?'J':'f');r(x-1,y+6,2,3,cold?'K':'h');px(x+1,y+4,cold?'C':'c')}
}
make('D1',156,110,()=>pane(false),false);make('E1',156,110,()=>pane(true),false)
make('D2',143,24,()=>lamps(false),false);make('E2',143,24,()=>lamps(true),false)
function shelf(cold,side){
 let a=cold?'A':'a',b=cold?'G':'b',c=cold?'H':'c',d=cold?'I':'d'
 r(0,0,66,121,'k');r(5,2,56,116,cold?'A':'a')
 for(let x of [0,60]){
 r(x,0,6,120,b);r(x+2,0,1,118,c);r(x,0,1,120,'k');r(x+1,43,3,24,a);r(x+1,97,3,5,c)
 }
 for(let [i,y] of [34,69,109].entries()){
 shelfStage=cold?0:i+1+(side===2?3:0)
 r(5,i===0?0:i===1?39:74,55,6,'k')
 if(!cold){
 if(side===1&&i===0){paste(objects.B6,31,y-27);spine(9,y,8,23,1);spine(18,y,6,27,0);spine(24,y,4,20,2)}
 else if(side===2&&i===2){paste(objects.A6,9,y-36)}
 else if(side===2&&i===1){paste(objects.B5,7,y-22);spine(43,y,7,24,1);spine(50,y,7,28,0)}
 else{let x=7;while(x<56){let w=Math.min(60-x,4+rnd(5)),h=17+rnd(11);spine(x,y,w,h,rnd(6));x+=w+rnd(2)}}
 }else{
 for(let k=0;k<3;k++){let u=y-27+k*9;r(7,u,51,8,'B');r(7,u,51,1,'C');for(let j=11;j<41;j+=3)r(j,u+2,2,4,'A');r(49,u+3,6,1,'I');px(45,u+3,k===0?'J':'D')}
 let index=side===1?i+1:i+4
 if(index<6){let x=side===1?43:6;r(x,y-20,15,14,'k');r(x+1,y-19,13,12,'H');r(x+2,y-18,11,10,'A')
 sprite(x+3,y-16,['....J\n....J\n....J\n....J\n....J','...J.J\n...J.J\n...J.J\n...J.J\n...J.J','..J.J.J\n..J.J.J\n..J.J.J\n..J.J.J\n..J.J.J','.J.J...J\n.J.J...J\n.J..J.J\n.J..J.J\n.J...J','..J...J\n..J...J\n...J.J\n...J.J\n....J'][index-1])}
 else {r(7,y-26,51,25,'A');r(11,y-23,43,2,'G');r(11,y-18,37,1,'H');r(11,y-14,27,1,'H')}
 }
 r(2,y,62,5,a);r(2,y,62,3,c);r(3,y,54,1,d);r(5,y+2,55,1,b)
 if(!cold){r(6,y+1,12,1,'d');px(44,y,'l')}
 }
}
make('E6',43,23,()=>{for(let i=0;i<5;i++){let x=1+i*8;r(x,2,7,20,'C');r(x,3,6,18,'B');r(x+1,5,4,6,books[i][1]);r(x+1,5,4,1,books[i][2]);r(x+2,17,2,1,'J')}})
make('D3',66,121,()=>shelf(false,1),false);make('right',66,121,()=>shelf(false,2),false);make('E3',66,121,()=>shelf(true,1),false);make('rcold',66,121,()=>shelf(true,2),false)
function writing(cold){
 let a=cold?'A':'a',b=cold?'B':'b',c=cold?'C':'c',d=cold?'G':'d'
 r(0,0,288,42,a);r(0,0,288,25,c);r(0,1,288,1,b)
 if(!cold){
 for(let i=0;i<24;i++){let w=Math.floor(Math.sqrt(1-((i-12)/12)**2)*74);r(101-w,i,w*2,1,'d');if(w>44)r(139-w,i,w*2-78,1,'e')}
 for(let i=0;i<65;i++){let x=rnd(288),y=rnd(24);r(x,y,2+rnd(13),1,target.rows[y][x]==='e'?'d':target.rows[y][x]==='d'?'e':'d')}
 }else{for(let x=0;x<288;x+=48){line(x+8,0,x,24,'A');line(x+9,0,x+1,24,'H');r(x+12,4,23,1,'B');r(x+23,22,10,1,'I')}}
 r(0,24,288,1,cold?'H':'l');r(0,25,288,2,b);r(0,27,288,1,a)
 for(let x of [5,98,191]){r(x,29,90,12,b);r(x,29,90,1,c);r(x+1,30,1,10,c);r(x+3,31,84,9,a);r(x+4,32,82,7,b)
 if(cold){for(let i=9;i<81;i+=3)r(x+i,33,1,5,'A');r(x+35,35,18,1,'I')}
 else{r(x+38,34,2,3,'l');r(x+50,34,2,3,'l');r(x+39,37,12,1,'f');r(x+40,38,10,1,'a');px(x+38,34,'g');px(x+50,34,'g')}
 }
}
function floor(cold){r(0,0,288,17,cold?'B':'b');for(let y=0;y<17;y+=8){r(0,y,288,1,cold?'A':'a');for(let x=y*2;x<289;x+=38){line(x,y,x+Math.floor((x-144)/36),y+7,cold?'A':'a');r(x+5,y+3,18,1,cold?'G':'c');if(cold)r(x+22,y+5,8,1,'H')}}}
make('D4',288,42,()=>writing(false),false);make('E4',288,42,()=>writing(true),false);make('D5',288,17,()=>floor(false),false);make('E5',288,17,()=>floor(true),false)
make('D6',42,40,()=>{
 r(2,4,35,34,'m');r(4,1,31,5,'B');r(2,4,35,10,'i');r(2,4,35,2,'j');r(4,6,31,7,'n')
 for(let x of [4,30]){r(x,14,5,20,'n');r(x,14,1,20,'i');r(x,32,5,2,'l')}
 r(9,14,21,20,'a');r(11,14,17,5,'l');r(14,16,20,2,'k');r(15,19,9,2,'D');r(17,21,5,2,'l');r(19,23,1,6,'e')
 r(14,27,11,6,'w');r(24,27,4,4,'w');r(25,28,2,2,'a');r(14,27,10,1,'h');r(12,32,15,1,'h')
 r(2,34,35,2,'i');r(6,35,26,1,'F');dot(19,9,4,4,'l');dot(19,9,3,3,'g');line(19,9,20,7,'k');r(6,8,5,2,'t');r(27,8,5,2,'g');r(36,9,3,3,'l');r(38,11,1,17,'E');r(37,26,3,4,'D')
})
function room(id,cold,returned,mini){
 make(id,288,162,()=>{
 r(0,0,288,162,cold?'A':'b');paste(objects[cold?'E1':'D1'],66,0);paste(objects[cold?'E2':'D2'],72,6)
 paste(objects[cold?'E3':'D3'],0,0);paste(objects[cold?'rcold':'right'],222,0)
 paste(objects[cold?'E5':'D5'],0,145);paste(objects[cold?'E4':'D4'],0,110)
 if(returned){r(227,73,55,36,'a');r(227,74,55,5,'k');if(id==='alt')paste(objects.C4b,231,86);else paste(objects.C4,230,84)}
 if(!cold){
 paste(objects.B3,43,11);paste(objects.B3,214,46)
 paste(objects.B1,11,96)
 if(returned)paste(objects.C5,40,92)
 dot(86,121,17,2,'c');paste(objects[mini?'mini-lamp':'A2'],75,mini?100:90)
 dot(177,119,14,2,'b');paste(objects.A5,162,94)
 dot(267,131,13,2,'b');paste(objects.A4,257,107)
 }else{
 paste(objects.E6,17,100);paste(objects.E6,229,100)
 for(let x of [75,153]){r(x,110,30,8,'A');r(x+2,111,26,6,'B');for(let i=0;i<6;i++){r(x+5+i*4,113,2,1,'H');r(x+4+i*4,115,2,1,i%3===1?'I':'C')}}
 }
 dot(137,127,23,2,cold?'A':'c')
 paste(objects[cold?'C6':'A3'],cold?186:190,cold?109:97)
 },false)
}
room('winter',false,false,false)
room('archive',true,false,false)
room('alt',false,true,false)
// R4 • one-pixel ink, a tilted face and three different resting places
Object.assign(p,{'1':'551c2a','2':'ffb361','3':'f08340','4':'d45732','5':'ffefce','6':'ff9c87','7':'eb605e','8':'805e5e','9':'b48b77','0':'513944'})
const face=[
'..................11',
'.................1521',
'................152621',
'...............1527621',
'..............15276521',
'..1111....111552265521',
'..15525515223222222221',
'..12663322223223222221',
'..126763322232232222321',
'...126553223223225222321',
'...126522322225252222221',
'....132222225222222222221',
'....122222222522222111121',
'....122222225552221222211',
'....122211112555512266621',
'....122122221555555567661',
'....12666255557755555551',
'....1676655555155555551',
'....155555551515155551',
'.....1555555515155551',
'......11555555555511',
'........1115555111',
'...........1111']
function nap(mode,frame){
 const metal=mode==='unit',back=mode==='home',lift=frame===1?1:0,pet=frame===2
 const ink=metal?'A':'1',fur=metal?'E':'2',shade=metal?'C':'3',deep=metal?'G':'4',cream=metal?'F':'5'
 make(mode+frame,62,39,()=>{
 // piping, plaid and woven-in charge indicator
 for(let y=20;y<=36;y++){
  let x=Math.max(0,Math.abs(y-27)-5),end=61-x
  r(x,y,end-x+1,1,metal?'A':'0')
  if(y<34&&y>20)for(let i=x+1;i<end;i++){
   let j=(i+Math.floor(y/2))%10<4,k=y%7<3
   px(i,y,metal?(y===33?'H':'B'):j&&k?'0':j||k?'8':'9')
  }
  if(y===34)r(x+1,y,end-x-1,1,metal?'C':'8')
 }
 if(metal||back){
  r(7,34,22,2,metal?'A':'0')
  r(8,34,18,1,metal?'H':'G')
  for(let x of [8,14,20])r(x,34,4,1,back&&!pet?'H':frame===0?'I':'J')
  px(27,34,back&&!pet?'J':'K');if(metal){r(49,34,8,1,'J');r(53,32,3,1,'H')}
 }
 const oval=(x,y,w,h,c)=>{dot(x,y,w,h,ink);dot(x,y,w-1,h-1,c)}
 // A high curved back, round flank and paws tucked into the bib.
 const top=5-lift
 oval(32,17,18,17-top,fur)
 dot(31,24,13,4,cream)
 for(const [x,height,offset] of [[26,6,1],[31,9,1],[37,7,1],[42,5,3]]){
   for(let j=0;j<height;j++){
     const dx=Math.floor(j/3)*(x<32?1:-1)
     r(x+dx,top+offset+j,j<2?3:j<5?2:1,1,shade)
   }
 }
 r(29,top+1,3,1,cream);r(34,top+1,3,1,cream)
 oval(41,20,10,9,fur)
 for(let j=0;j<3;j++){
   let x=33+j*2,y=19+j*3
   line(x,y,x+5,y-4,shade);r(x+5,y-4,4,1,shade)
   line(x+1,y,x+5,y-3,shade)
 }
 if(metal){r(38,16,7,6,'C');r(39,17,5,4,'A');r(40,18,3,1,'J');px(40,19,'I')}
 oval(36,27,5,2,cream);r(38,25,4,1,fur)
 oval(24,23,8,6,fur);line(27,21,29,25,shade);line(24,22,26,26,shade)
 for(let x of [10,18]){oval(x,26,4,3,cream);px(x-1,27,shade);px(x+1,27,shade)}
 // Tail sweeps in against the belly, then flicks up when petted.
 const tail=[[47,14],[49,16],[50,19],[50,22],[49,24],[47,26],[44,28],[41,29],[38,30],[35,30],[32,31],[29,31],[26,31]]
 if(pet){tail[11][1]--;tail[12][1]-=2}
 tail.forEach(([x,y])=>dot(x,y,4,3,ink))
 tail.forEach(([x,y],i)=>{dot(x,y,3,2,fur);if(i>5)r(x-1,y+2,3,1,deep)})
 for(let [x,y] of [[29,pet?30:31],[37,30],[45,28],[49,21]]){
   if(y===21)r(x-1,y,5,2,shade)
   else{line(x-1,y-2,x+1,y+1,shade);line(x,y-2,x+2,y+1,shade)}
 }
 if(metal){r(29,pet?29:30,2,3,'J');r(40,28,2,4,'C')}
 // The closed crescents do not open when stroked.
 let y=2-(pet?2:0),x=3
 const mask={'1':'A','2':'E','3':'C','4':'H','5':'F','6':'I','7':'K'}
 sprite(x,y,face.map(row=>metal?row.replace(/[1-7]/g,c=>mask[c]):row).join('\n'))
 if(metal){
  for(let j=0;j<9;j++){let n=[5,8,9,10,10,10,9,8,5][j]
    for(let a=-n;a<=n;a++)px(x+14+a,y+10+j-Math.round(a*.23),'A')}
  sprite(x+6,y+13,'..JJJ\n.J...J\nJ')
  sprite(x+16,y+11,'..JJJ\n.J...J\nJ')
  r(x+13,y+17,2,1,'I')
  r(x+9,y+8,2,2,'J')
 }else{
  r(x+1,y+17,5,1,cream);line(x+2,y+20,x+5,y+19,cream)
  r(x+23,y+14,5,1,cream);line(x+23,y+16,x+26,y+16,cream)
  if(pet)r(x+13,y+19,2,1,'7')
 }
 },false)
}
for(const key of ['nap','unit','home'])for(let i=0;i<3;i++)nap(key,i)
sheet(['nap0','unit1','home2'],'cats',68,44,3,7)
const keys=['winter','archive','alt','D2','E2','B2','B4','B5','D1','E1','D3','right','E3','rcold','A2','A4','A5','B1','B3','C5','C4b','E6','D4','E4','D5','E5','A3','title','C6',...Object.keys(objects).filter(k=>/^(nap|unit|home)/.test(k))]
fs.writeFileSync('sprites.js','window.pixelArt='+JSON.stringify({spines,palette:p,sprites:Object.fromEntries(keys.map(k=>[k,objects[k].rows.map(row=>row.join(''))]))})+';')
