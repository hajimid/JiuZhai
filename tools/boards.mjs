// Optional art source. Use Node with sharp installed and Noto Sans SC on the
// font path. The compiled WebP is included, so builds don't depend on fontconfig.
import sharp from 'sharp';
const items=[];
function rect(x,y,w,h,c,r=0){
 items.push('<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+c+'" rx="'+r+'"/>');
}
function text(x,y,s,pt,c='#fff',weight=600){
 items.push('<text x="'+x+'" y="'+y+'" font-size="'+pt+'" font-weight="'+weight+'" text-anchor="middle" fill="'+c+'">'+s+'</text>');
}
function arc(x,y,a,b,c,rot=0){
 items.push('<ellipse cx="'+x+'" cy="'+y+'" rx="'+a+'" ry="'+b+'" fill="'+c+'" transform="rotate('+rot+' '+x+' '+y+')"/>');
}
rect(0,0,2048,512,'#07181c');
let boards=[
  [['请持本人身份证入园','Please use your own ID card'],['套 票 通 道','Combined Tickets'],['套 票 通 道','Combined Tickets'],['护 照 通 道','Passport Holders'],['观光车乘车区 ↑','Sightseeing Bus'],['游客服务中心 →','Visitor Service Center']],
  [['← 无障碍通道','Accessible Entrance'],['二 层 检 票 口','Ticket Check   2F'],['检 票 通 道','Ticket Check'],['检 票 通 道','Ticket Check'],['检 票 通 道','Ticket Check'],['↑ 乘车区','Bus Boarding']],
  [['一 层 候 车 区','Waiting Hall   1F'],['↑ 观光车发车区','Bus Departure'],['二 层 乘 车 区','Boarding Area   2F'],['九寨沟风景名胜区','JIUZHAIGOU   VALLEY'],['观 光 车','SIGHTSEEING  BUS'],['验票入园 ↑','Boarding Gate']]
];
boards.forEach((row,i)=>row.forEach(([cn,en],j)=>{
 const x=j*340,y=104*i;
 const bg=i<2?(j===0?'#075ebc':j===5?'#1356c5':'#1236bc'):j<3?'#124952':'#101718';
 rect(x,y,340,102,bg);
 rect(x,y,340,3,i<2?'#159fff':'#367785');
 const c=i<2?'#effaff':j===3?'#fcd781':j===4?'#ff471e':j===5?'#45ffa5':'#fff5ce';
 text(x+170,y+54,cn,cn.length>7?34:38,c,640);
 text(x+170,y+85,en,en.length>24?17:20,c,470);
 if(j<5)rect(x+337,y+21,1.6,66,i<2?'#548ff2':'#284345');
}));
rect(0,312,1200,200,'#55bb30');
items.push('<path fill="#90d642" d="M0 430 Q130 366 244 396 T520 402 Q724 434 822 386 T1200 411 V512 H0Z" transform="translate(0 0)"/>');
items.push('<path fill="#23903d" d="M0 480 Q180 389 380 465 T775 450 T1200 460 V512 H0Z"/><path fill="#086437" d="M0 495 Q170 409 369 477 T775 470 T1200 469 V512 H0Z"/>');
for(let x=1;x<190;x+=16){
 const h=39+31*Math.sin(.07*x);
 items.push('<path fill="#157a40" d="M'+x+' 455 l20 -'+h+' 20 '+h+'Z"/>');
}
text(505,413,'九 寨 沟',76,'#f5fff0',780);
text(505,451,'J I U Z H A I G O U',25,'#f0ffe9',640);
const k='#131b1a',w='#ffffef';
arc(908,445,109,55,k,-5);arc(922,435,79,55,w,-7);
arc(941,468,36,24,k,14);arc(844,479,32,17,k,-4);
arc(906,388,24,24,k);arc(1010,394,23,23,k);
arc(958,424,69,56,w,8);arc(925,422,16,24,k,31);arc(984,424,17,23,k,-21);
arc(929,420,5,4,w);arc(981,422,5,4,w);arc(953,439,10,6,k);
items.push('<path d="M939 445 Q945 456 953 448 Q960 457 967 446 M953 439 V448" fill="none" stroke="#112117" stroke-width="3"/>');
rect(1200,312,420,200,'#232c2f');rect(1211,324,398,176,'#081315',8);
text(1410,411,'入 园 通 道',62,'#58ff9b');
text(1410,467,'↓   绿 色 通 道   ↓',36,'#92ffb5');
rect(1622,312,200,200,'#f8fcf7');rect(1633,323,178,181,'#0f63bc',12);
items.push('<path d="M1690 399 H1754 V438 H1690 Z M1670 393 V377 H1687 M1756 377 H1773 V393 M1670 444 V459 H1687 M1756 459 H1773 V444" fill="none" stroke="white" stroke-width="6"/>');
text(1722,483,'请 验 票',18);
rect(1824,312,224,200,'#e2ecdf');rect(1833,322,205,180,'#125884',6);
text(1935,386,'上客区',49);
text(1935,426,'BOARDING',27);text(1935,483,'↑',58);
const svg='<svg xmlns="http://www.w3.org/2000/svg" width="2048" height="512" font-family="Noto Sans SC">'+items.join('')+'</svg>';
await sharp(Buffer.from(svg)).webp({quality:96,smartSubsample:true}).toFile(new URL('../dist/assets/boards.webp',import.meta.url).pathname);

