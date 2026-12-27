// Lake Michigan, in two inks. Draw at low resolution to keep every pixel intentional.
function drawCity(night) {
 const canvas=document.querySelector('#city'), g=canvas.getContext('2d');
 const W=360,H=232;canvas.width=W;canvas.height=H;
 let seed=452;
 const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
 const pick=(a,b)=>Math.floor(a+rand()*(b-a+1));
 const ink=night?'#080b10':'#171819', paper=night?'#1c1e23':'#faf9f6', accent=night?'#ff754b':'#ff5429',
 mist=night?'#44434a':'#e6e4de',fog=night?'#69656a':'#c8c7c2',stone=night?'#98918d':'#aaa9a4',iron=night?'#303038':'#595b5b', light=night?'#ffae7b':paper;
 function rect(x,y,w,h,c=ink){g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))}
 function line(x,y,a,b,c=ink){const n=Math.max(1,Math.abs(x-a),Math.abs(y-b));for(let i=0;i<=n;i++)rect(x+(a-x)*i/n,y+(b-y)*i/n,1,1,c)}
 function dot(x,y,c){rect(x,y,1,1,c)}
 function disc(x,y,r,c){for(let j=-r;j<=r;j++){let s=Math.round(Math.sqrt(r*r-j*j));rect(x-s,y+j,2*s+1,1,c)}}
 g.clearRect(0,0,W,H);
 if(night){for(let i=0;i<93;i++)dot(pick(9,351),pick(2,149),i%4?fog:light)}
 const sun=night?'#ff9761':accent;
 disc(194,100,83,sun);
 if(night)disc(224,71,69,paper);
 if(!night){
 for(let k=0;k<4100;k++){let x=pick(-83,83),y=pick(-83,83);if(x*x+y*y<6800&&rand()<(88+y)/290)dot(194+x,100+y,'#ff6941')}
 for(let i=0;i<10;i++)rect(107,105+i*6,174,i<4?1:2,paper);
 }
 function cloud(x,y,w,h){
 let blocks=[],a=0;while(a<w){let b=pick(3,10);blocks.push([a,b]);a+=b}
 for(let [a,b] of blocks){let v=Math.max(1,Math.round(h*Math.sin(a/w*Math.PI)*rand()));rect(x+a,y-v,b,v,mist)}
 rect(x-8,y,w+21,1,mist);rect(x+5,y+2,w*.5,1,mist);
 }
 cloud(48,65,43,7);cloud(259,48,37,7);cloud(26,117,44,6);cloud(294,95,39,6);
 for(let [x,y,w] of [[111,89,26],[241,77,53],[253,74,29],[92,124,72],[191,112,49],[241,125,54],[104,55,36],[251,52,29]])rect(x,y,w,1,paper)
 function bird(x,y,b){line(x,y,x+b,y+2);line(x+b,y+2,x+b*2,y-1);rect(x+b-1,y+1,3,1)}
 bird(74,91,4);bird(88,84,3);bird(63,87,2);bird(297,68,3);bird(310,60,4);bird(322,65,2);
 // Two layers of lakefront buildings behind the towers.
 for(let layer=0;layer<2;layer++)for(let x=14;x<342;){
 let w=pick(5,13),h=Math.round((1-Math.abs(x-180)/200)*pick(20,79))+9,y=181-h;
 rect(x,y,w,h,layer?stone:fog);rect(x+2,y-2,w-4,2,layer?stone:fog);
 for(let j=y+2;j<178;j+=3)for(let k=x+1;k<x+w-1;k+=2)if(rand()>.28)dot(k,j,layer?iron:mist);x+=w+pick(0,2)
 }
 function tower(x,y,w,kind=0,base=181,shade=ink){
 let side=Math.max(2,Math.round(w*.28));
 rect(x,y,w,base-y,shade);rect(x,y,side,base-y,iron);
 rect(x,y,w,1);rect(x+side,y,1,base-y);rect(x,y,1,base-y);
 if(kind===0||kind===3){
 for(let a=x+2;a<x+w-1;a+=kind?2:3){
 for(let b=y+2;b<base-1;b+=3){
 let c=a<x+side?fog:rand()>.32?iron:stone;
 if(rand()>.16)rect(a,b,1,kind?2:1,night&&rand()>.83?light:c)
 }
 }
 } else if(kind===1){
 for(let a=1;a<w-1;a+=3)rect(x+a,y+1,1,base-y-1,a<side?stone:iron)
 for(let b=y+4;b<base;b+=9)rect(x,b,w,1,shade)
 }else{
 for(let b=y+2;b<base;b+=3){rect(x+1,b,w-2,1,stone);rect(x+side,b,w-side-1,1,iron)}
 for(let a=x+3;a<x+w;a+=6)rect(a,y,1,base-y,shade)
 }
 rect(x,y,1,base-y,night?'#67554f':stone);
 }
 function antenna(x,y,h){rect(x,y-h,1,h);rect(x-1,y-h*.36,3,h*.36);dot(x,y-h-1,accent)}
 // Willis Tower's stepped bundle of tubes and twin masts
 antenna(119,43,32);antenna(130,43,37);
 rect(115,40,19,7);tower(114,44,22,1);tower(106,77,12,1);tower(134,93,11,1);
 tower(117,113,13,1);tower(129,132,13,1);
 for(let j of [48,50,83,85,119,121])rect(j>70?107:114,j,j>90?38:j>70?29:22,1);
 for(let j of [45,87,124])rect(115,j,18,1,iron)
 tower(81,104,15,2);tower(84,99,8,0,105);tower(63,127,16,3);tower(46,141,12);
 // Stepped stone and glass facades along the river
 tower(151,98,17,3);tower(154,91,11,1,99);rect(158,87,3,4);antenna(159,88,6);
 tower(175,85,18,2);tower(179,72,14,2,93);tower(171,121,23,2);
 antenna(190,73,22);rect(186,70,7,4)
 tower(204,87,19,1);rect(204,88,18,1,stone);
 tower(229,116,14,2);tower(231,111,10,0,117);
 // Tapered Hancock Center with exterior braces
 antenna(261,79,27);antenna(274,79,23);
 for(let y=78;y<181;y++){let k=Math.floor((y-78)/17);rect(258-k,y,19+2*k,1);if(y%3===1)rect(259-k,y,17+2*k,1,iron);rect(259-k,y,3,1,iron)}
 for(let i=0;i<5;i++){let y=80+i*20;let k=i;line(262-k,y,275+k,y+18,stone);line(275+k,y,262-k,y+18,stone);rect(259-k,y,17+2*k,1,stone)}
 tower(288,129,14,1);tower(291,123,8,1,130);tower(308,139,11,2);tower(314,150,15,0);
 // Foreground, roofs, and the tree line.
 for(let x=21;x<336;){let w=pick(8,15),y=pick(139,166)+Math.floor(Math.abs(178-x)/15);rect(x+3,y-3,5,3);tower(x,y,w,pick(0,3));x+=w+pick(1,3)}
 for(let j=0;j<95;j++){let x=pick(8,349);disc(x,pick(177,181),pick(1,4),ink)}
 rect(6,180,349,4);rect(16,185,319,1);rect(44,183,91,1,iron)
 // Reflections in the lake
 for(let y=186;y<228;y++){
 let p=(y-186)/42;
 for(let i=0;i<(1-p)*54;i++){
 let x=pick(4+42*p,339-42*p),w=pick(1,14);
 rect(x,y,w,1,Math.abs(x-183)<19+24*p&&rand()>.29?accent:rand()<.37?ink:rand()>.5?fog:iron)
 }
 }
 // A sloop on the lake
 let x=61,y=195;
 rect(x-1,y-32,1,31);for(let i=0;i<28;i++){rect(x-2-Math.floor(i*.47),y-30+i,Math.floor(i*.47)+1,1,paper);rect(x+1,y-26+i*.86,Math.floor(i*.37),1,paper)}
 line(x-2,y-30,x-15,y-3);line(x+1,y-26,x+11,y-3);rect(x-16,y-2,29,2,paper);
 rect(x-16,y,29,2);rect(x-13,y+2,22,2);rect(x-13,y+2,15,1,accent);rect(x-12,y+5,21,1,iron)
}

