/* AI와 과학을 IT다 | STEMbooth 전용 네컷 프레임.
 * 출력용 캔버스의 사진 좌표는 원래 geo()에서 그대로 받는다.
 * 장식에 외부 이미지를 사용하지 않아 오프라인 인쇄와 JPEG 저장이 가능하다.
 */
(() => {
  'use strict';
  const themes = {
    netzero:{ name:'넷제로 4컷', title:'넷제로', en:'NET ZERO CITY', bg:'#99E3D4', cell:'#EBFAF6',
      ink:'#073F42', muted:'#3A7D77', accent:'#007766', hair:'#C3ECE2', light:'#CEFA8F', bright:'#00856B' },
    fossil:{ name:'화석수사대 4컷', title:'화석수사대', en:'FOSSIL DETECTIVES', bg:'#F6BE74', cell:'#FFF5DF',
      ink:'#522B20', muted:'#A36644', accent:'#994326', hair:'#F5D6A5', light:'#FFE283', bright:'#C75423' }
  };
  const cream='#FFFBEA', white='#FFF', sea='#07474A', earth='#542E22', slate='#122D39';
  const round=Math.PI*2;
  // Local drawing helpers use artwork coordinates, independent of print resolution.
  function pen(c) {
    c.lineCap='round'; c.lineJoin='round';
    function paint(fill,stroke,sw=4){
      if (fill){ c.fillStyle=fill; c.fill(); }
      if (stroke){c.strokeStyle=stroke;c.lineWidth=sw;c.stroke()}
    }
    function path(d,fill,stroke,sw=4){
      const p=new Path2D(d);
      if(fill){c.fillStyle=fill;c.fill(p)}
      if(stroke){c.strokeStyle=stroke;c.lineWidth=sw;c.stroke(p)}
    }
    function oval(x,y,a,b,f,s,w) {c.beginPath();c.ellipse(x,y,a,b,0,0,round);paint(f,s,w)}
    function dot(x,y,r,f,s,w){oval(x,y,r,r,f,s,w)}
    function box(x,y,w,h,r,f,s,sw){c.beginPath();c.roundRect(x,y,w,h,r);paint(f,s,sw)}
    function at(x,y,k,rot,fn){c.save();c.translate(x,y);c.scale(k,k);c.rotate(rot);fn();c.restore()}
    function grad(y,end,...colors){const g=c.createLinearGradient(0,y,0,end);colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));return g}
    function shine(x,y,s,col=cream){
      at(x,y,s,0,()=>path('M0 -1 Q.08 -.14 .82 0 Q.09 .1 0 1 Q-.12 .12 -.82 0 Q-.1 -.13 0 -1Z',col))
    }
    function cloud(x,y,k,fill){
      at(x,y,k,0,()=>path('M-68 0Q-74 -11 -49 -17Q-49 -41 -21 -35C-9 -78 50 -57 43 -23Q67 -22 73 0Z',fill))
    }
    function leaf(x,y,k,angle,lime='#9DE356',ink=sea){
      at(x,y,k,angle,()=>{
        path('M0 0 Q-36 -43 7 -74 C14 -63 54 -31 0 0Z',lime,ink,5);
        path('M0 4 Q-5 -22 4 -46',null,ink,4)
      })
    }
    function shell(x,y,k,rot,ink=earth){
      at(x,y,k,rot,()=>{
        path('M82 -5C90 -58 39 -95 -11 -92C-84 -88 -112 -14 -85 40C-53 105 29 103 69 63L100 54L90 -4Z',white,white,21);
        path('M82 -5C90 -58 39 -95 -11 -92C-84 -88 -112 -14 -85 40C-53 105 29 103 69 63L100 54L90 -4Z','#F89548',ink,7);
        for(let i=0;i<17;i++) at(-5,-3,1,.28*i+.90,()=>{
          const h=75+i*.75;
          path('M'+(h-27)+' 0 Q'+(h-15)+' 11 '+h+' 3',null,'#B84E30',7);
          path('M'+(h-24)+' -5 Q'+(h-13)+' 5 '+h+' -1',null,'#FFCB74',6)
        });
        path('M84 -5 C67 -64 -8 -75 -40 -29C-80 33 14 76 36 18C52 -21 -1 -40 -14 -8Q-22 16 2 12Q15 9 7 1',null,ink,7);
        path('M90 -4 L100 54Q72 58 63 66Q75 32 63 -2Z','#FFD67D',ink,6);
        path('M18 -78 Q38 -74 48 -62',null,cream,7)
      })
    }
    function planet(x,y,k){
      at(x,y,k,-.16,()=>{
        dot(0,4,89,white,white,14);dot(0,4,88,'#55C9EB',sea,7);
        path('M-79 -20Q-53 -68 -24 -65L-15 -43L-33 -32L-29 -15L-57 -9L-61 8L-75 4Z M-43 27L-23 24L-9 36L6 38L3 56L-12 60L-17 76L-32 66L-33 48L-49 41Z M16 -66Q56 -58 71 -20L49 -18L51 2L29 5L16 -10L-1 -6L-4 -26L18 -41Z M52 20L69 30L62 48L39 55L29 39Z','#B1EA65',sea,4);
        path('M-70 45 Q-22 106 46 70',null,'#2598AF',6);
        path('M5 -66V-95',null,sea,7);
        leaf(5,-82,.95,-.91,'#79D55B');leaf(5,-80,.86,.87,'#D4F358');
        path('M-62 -30 Q-52 -51 -33 -56',null,white,6);
        shine(-91,34,20);shine(89,-42,24,'#FFF280')
      })
    }
    function track(x,y,k,rot,col) {
      at(x,y,k,rot,()=>{
        path('M0 25C-9 25 -15 12 -15 5Q0 -12 15 5C15 12 10 25 0 25Z',col);
        for(const a of [-.71,0,.71])at(0,7,1,a,()=>oval(0,-23,5.4,11.7,col))
      })
    }
    function robot(x,y,k,eco) {
      // 태양광 패널을 단 에코 / 호박색 눈과 돋보기의 화석 탐사 로봇
      at(x,y,k,0,()=>{
        const ink=eco?sea:slate, trim=eco?'#208879':'#356C77', lit=eco?'#65FFF1':'#FFCD5F';
        path('M-62 92L-57 45Q-50 19 0 25Q53 17 62 55L69 92Z',white,ink,7);
        box(-40,26,81,67,19,trim,ink,6);
        dot(1,63,20,eco?'#CDFFAD':'#FCCE5A',ink,4);
        if(eco){
          path('M1 75L1 64Q-18 66 -14 51Q1 51 1 62Q2 47 14 51Q17 65 1 65',ink,ink,2);
        }else path('M15 63A14 14 0 1 0 1 76A11 11 0 1 0 0 54A7 7 0 1 0 1 68Q6 67 4 62',null,ink,3);
        at(0,-19,1,eco?-.08:.075,()=>{
          box(-103,-29,206,64,27,trim,ink,7);
          box(-89,-66,178,135,56,grad(-65,64,'#FFFEF6','#E7ECDE','#AFCDCA'),ink,7);
          box(-69,-47,140,97,39,'#203F49',ink,5);
          box(-64,-42,130,80,34,slate);
          path('M-54 -13Q-48 -38 -25 -36L25 -36Q-35 -29 -54 -13Z','#4A6970');
          for(const dx of [-28,28]) {
            if(eco)at(dx,0,1,0,()=>path('M-10 11 Q-8 -18 0 -15Q10 -16 11 11',null,lit,10));
            else box(dx-7,-15,14,32,7,lit);
            oval(dx*1.49,19,8,4,eco?'#FBA38F':'#F0855D')
          }
          if(eco){
            path('M-6 -65V-86',null,ink,10);
            at(0,-80,1,.13,()=>{
              path('M-73 -30H59L82 0H-59Z','#3D71A2',ink,6);
              path('M-41 -26L-26 -3 M-9 -26L6 -3 M24 -26L41 -3M-63 -15H68',null,'#9FD3FF',3)
            })
          }else{
            path('M-77 -36Q-76 -97 0 -98Q78 -97 80 -35Z','#E9AA54',ink,6);
            path('M-17 -94Q-32 -75 -27 -54 M17 -94Q33 -72 30 -53',null,'#FFF4C6',5);
            path('M-89 -36Q-96 -50 -70 -55Q-23 -66 64 -56Q91 -55 91 -37Q87 -29 69 -32Q-6 -41 -72 -31Q-83 -29 -89 -36Z','#FFE5A1',ink,6);
            box(-13,-86,27,27,10,cream,ink,5);dot(0,-73,6,'#F38439')
          }
        });
        at(-65,71,1,-.08,()=>box(-24,-13,48,36,16,white,ink,6));
        if(eco){
          at(81,26,.86,.32,()=>{
            box(-21,14,41,62,21,'#D8EDE5',ink,6);
            path('M-25 14 Q-40 -11 -26 -13 L-15 -8L-21 -37C-23 -54 -5 -56 -3 -38L1 -19L14 -43Q23 -55 33 -43Q36 -38 18 -10 Q42 -1 25 20Q1 41 -25 14Z',cream,ink,6);
            path('M-10 -4Q15 -12 10 1L0 8',null,ink,4)
          })
        }else{
          at(91,22,1,.32,()=>{
            box(-10,29,20,52,7,'#BD5436',ink,5);
            dot(0,-5,40,'#FFCF6B',ink,6);
            dot(0,-5,29,'#99E7E3',ink,5);
            path('M-14 1L1 -14M-2 9L11 -4',null,cream,5);
            box(-20,42,37,24,10,white,ink,5)
          })
        }
      })
    }
    return {path,oval,dot,box,at,grad,shine,cloud,leaf,shell,planet,track,robot}
  }
  // Illustrated riverfront and desert valley. Both stop at the last photo's lower edge.
  function city(c,d,W){
    const {path,box,at,oval,grad,dot,cloud,shine}=d;
    const green='#16796B';
    box(0,0,W,350,0,grad(0,350,'#9BE5D8','#FFE9A6','#62BBA9'));
    dot(W-195,111,87,'#FFE183');dot(W-195,111,66,'#FFF6C4');
    cloud(144,71,.82,cream);cloud(361,112,.64,cream);cloud(W-338,84,.74,cream);cloud(W-39,126,1,cream);
    function tower(x,y,w,h,a,b,side) {
      at(x,y,1,0,()=>{
        box(0,0,w,h,3,a,sea,3.5);
        box(w*.7,1,w*.3-1,h-1,1,b);
        for(let i=0;i<3;i++) for(let j=0;j<Math.floor((h-8)/22);j++)
          box(8+i*w*.198,13+j*22,w*.113,11,2,side);
        box(-5,-3,w+10,8,3,cream,sea,3)
      })
    }
    function wind(x,y,s,rot){
      at(x,y,s,0,()=>{
        path('M-4 0L-12 174H11L4 0Z',cream,green,3);
        for (let i=0;i<3;i++) at(0,0,1,rot+i*round/3,()=>{
          path('M0 0L-7 -34Q-6 -55 0 -89 Q5 -95 6 -80L7 -38L5 -8Z',white,sea,3.5);
          path('M-2 -62L4 -62',null,'#FC8461',6)
        });
        dot(0,0,12,cream,sea,4);dot(0,0,4,'#00A799')
      })
    }
    function tree(x,y,k,lime){
      at(x,y,k,0,()=>{
        oval(0,-39,25,39,lime,sea,3);
        path('M0 -47V5M0 -20L10 -33',null,sea,4)
      })
    }
    // Far skyline, then two rows of greenery.
    for(let i=0;i<=W;i+=54){
      const h=25+(Math.sin(i*1.73)+1)*35;
      box(i,228-h,48,h,5,'#75BEB1')
    }
    path('M0 197 Q160 74 410 202 Q620 244 '+(W-270)+' 164 Q'+(W-116)+' 117 '+W+' 186V330H0Z','#6EC38B');
    tower(-24,121,104,141,'#FCB272','#DE7553','#FFFCE5');
    tower(71,70,94,190,'#F7FAE8','#99CBB4','#409F9C');
    tower(151,141,135,119,'#F9D76F','#DB964A','#FFFEE5');
    path('M77 69L87 39H160L148 69Z','#267894',sea,4);
    path('M96 65L103 43M115 65L122 43M135 65L142 43M85 55H150',null,'#A3E8FF',2);
    wind(W-311,130,.73,-.15);wind(W-118,114,1,.26);
    tree(35,241,1.29,'#6BC17A'); tree(176,251,.85,'#1B9675');tree(260,240,1.4,'#B3DF64');
    path('M0 234 Q225 206 418 242 T'+(W-332)+' 233 Q'+(W-150)+' 169 '+W+' 210V346H0Z','#8FCF50',green,4);
    path('M0 286 Q246 218 485 260 T'+(W-334)+' 257 Q'+(W-96)+' 267 '+W+' 248V373H0Z','#2A9C79');
    tree(W-32,264,1.1,'#B1E580');tree(W-211,271,.94,'#A3DF5F');tree(97,279,.85,'#E8EF8C');
    path('M0 301 Q182 263 378 298 Q698 343 '+W+' 288V380H0Z','#3DB7AF');
    for(let i=0;i<W;i+=117)box(i,315+Math.sin(i*.07)*13,43+i%35,5,2,'#96F1DA');
    path('M80 265H220L185 321H35Z','#246087',sea,5);
    path('M70 315L102 270M112 315L141 270M151 315L182 270M66 291H200',null,'#97D7EB',3);
    path('M109 323V350M163 323V350',null,sea,9);
    shine(209,94,22,white);shine(W-236,55,17,white)
  }
  function valley(c,d,W){
    const {path,at,box,grad,dot,oval,shine,cloud,shell}=d;
    box(0,0,W,360,0,grad(0,350,'#F7C080','#FFE3A3','#E17842'));
    dot(158,129,95,'#FFDC7A');dot(158,129,75,'#FFF2BF');
    cloud(290,108,.85,'#FFF3C8');cloud(W-217,85,1,'#FFF3C8');
    for(const [x,y,s] of [[306,56,1],[360,81,.63],[W-342,104,.87]])at(x,y,s,0,()=>path('M-31 -9Q-10 -10 0 4Q13 -10 34 -13Q15 -3 3 14L-3 18Q-11 0 -31 -9','#833F2C'));
    path('M0 164L131 202L213 180L255 178L269 142L344 142L368 195L'+(W-260)+' 188L'+(W-237)+' 113L'+(W-123)+' 113L'+(W-85)+' 182L'+W+' 120V364H0Z','#DB7B4D');
    path('M0 196Q198 247 411 219T'+(W-215)+' 214Q'+(W-100)+' 236 '+W+' 157V360H0Z','#C36341');
    path('M0 209Q195 260 392 235M'+(W-368)+' 228Q'+(W-140)+' 276 '+W+' 194',null,'#FFBA70',10);
    // A long-necked dinosaur and a three-toed trail.
    at(-20,11,1,0,()=>{
      path('M-40 204Q20 218 64 177Q85 156 130 158C174 155 136 40 204 30Q226 26 238 41Q260 42 257 61Q252 76 214 68C181 82 205 174 167 212L161 262H135L127 212H107L92 261H61L65 203Q-8 235 -40 215Z','#216E69',earth,5);
      path('M177 59Q154 81 164 126M66 193Q97 165 116 176',null,'#68A67F',8);
      dot(216,45,5,earth);dot(246,54,2,earth);
      for (let i=0;i<5;i++)dot(173,101+i*13,4,'#A7CF84')
    });
    function fern(x,y,k,rot){
      at(x,y,k,rot,()=>{
        for(let i=0;i<6;i++){
          const w=42-i*4;
          for (const sign of [-1,1]) at(0,-15*i,1,sign*.91,()=>oval(0,-w/2,7,w/2,i%2?'#39735D':'#205344',earth,2))
        }
        path('M0 33V-94',null,earth,3)
      })
    }
    fern(26,270,1.2,-.12);fern(W-66,240,1.3,.34);fern(W-118,252,.9,-.44);
    path('M0 261Q228 228 430 274T'+(W-137)+' 265L'+W+' 239V360H0Z','#914931');
    path('M0 298Q210 247 410 302 M'+(W-396)+' 297L'+W+' 277',null,'#C97547',10);
    at(158,293,.91,-.27,()=>{
      path('M-60 -10C-85 -45 -112 -12 -89 0C-105 18 -78 36 -59 12H59C84 38 109 10 89 0C107 -24 77 -38 59 -10Z','#FFEEB9',earth,5)
    });
    shell(W-201,222,.96,-.25);
    for(let i=0;i<22;i++){
      const x=(i*239)%W;
      if(x<269||x>W-260)oval(x,322-(i%6)*6,4+i%8,3,'#F3B460')
    }
    shine(266,142,18,cream);shine(W-80,94,21,cream)
  }
  // Fixed title outlines (Pretendard Black). No dependency on network font loading.
  const art = {"넷제로":[[122,-1652,5427.648,198],"M438 -1494H122V-580H254C482 -580 676 -594 880 -648L850 -900C714 -865 581 -850 438 -846ZM1656 -1648H1352V-408H1656ZM1270 -1622H970V-1276H682V-1026H970V-568H1270ZM1150 -458V-496H834V-458C834 -298 704 -104 262 -56L378 190C681 153 880 44 992 -104C1104 44 1305 153 1610 190L1726 -56C1280 -104 1150 -298 1150 -458ZM3500 -1652H3198V198H3500ZM3118 -1628H2820V-1038H2620V-780H2820V-428C2562 -591 2500 -886 2502 -1176V-1226H2744V-1480H1924V-1226H2194V-1176C2194 -876 2124 -548 1842 -372L2032 -136C2188 -232 2289 -392 2352 -582C2411 -408 2509 -266 2662 -178L2820 -380V120H3118ZM5428 -252H4740V-488H5288V-746H4244V-894H5246V-1542H3920V-1286H4928V-1142H3922V-488H4422V-252H3738V8H5428Z"],"화석수사대":[[22,-1652,9043.296,198],"M1548 -1652H1224V198H1548V-658H1756V-922H1548ZM22 -342 60 -84C364 -84 780 -84 1168 -160L1146 -390C1024 -374 894 -363 764 -356V-476C948 -520 1070 -645 1070 -808C1070 -1014 874 -1158 606 -1158C332 -1158 140 -1014 140 -808C140 -646 258 -521 442 -476V-344C290 -342 146 -342 22 -342ZM1144 -1458H764V-1636H442V-1458H58V-1208H1144ZM606 -918C700 -916 762 -882 762 -808C762 -730 700 -698 606 -698C508 -698 444 -730 446 -808C444 -882 508 -916 606 -918ZM2622 -1366V-1554H2296V-1388C2294 -1156 2198 -918 1866 -820L2040 -564C2241 -632 2375 -759 2458 -920C2533 -770 2660 -652 2852 -590L3018 -844C2710 -936 2620 -1152 2622 -1366ZM3464 -474H2178V-222H3144V198H3464ZM3464 -1652H3144V-1334H2840V-1074H3144V-544H3464ZM4752 -1524V-1604H4414V-1524C4414 -1336 4266 -1082 3790 -1024L3914 -768C4245 -812 4462 -953 4582 -1136C4701 -952 4921 -812 5256 -768L5380 -1024C4900 -1082 4752 -1332 4752 -1524ZM5426 -668H3738V-408H4416V198H4734V-408H5426ZM6305 -1282V-1520H5981V-1282C5981 -934 5877 -582 5537 -432L5731 -172C5934 -268 6064 -437 6143 -646C6215 -452 6335 -296 6523 -206L6715 -462C6395 -614 6303 -946 6305 -1282ZM7061 -1652H6739V198H7061V-692H7311V-962H7061ZM9043 -1652H8741V-956H8621V-1624H8329V114H8621V-702H8741V198H9043ZM8163 -1444H7475V-196H7611C7829 -196 8031 -202 8259 -244L8237 -502C8081 -475 7939 -466 7797 -462V-1188H8163Z"],"4컷":[[84,-1648,3161.824,190],"M84 -230H788V0H1152V-230H1320V-528H1152V-1448H670L84 -526ZM460 -528V-538L784 -1052H796V-528ZM3084 -1648H2764V-1160H2490V-906H2764V-418H3084ZM2602 -514V-548H2282V-514C2282 -340 2154 -120 1720 -62L1844 190C2136 146 2329 26 2440 -132C2550 27 2743 147 3038 190L3162 -66C2730 -124 2600 -340 2602 -514ZM2496 -1536H1628V-1284H2156C2151 -1247 2143 -1211 2134 -1176L1534 -1160L1578 -912L1992 -944C1893 -847 1744 -766 1526 -698L1650 -450C2276 -648 2496 -992 2496 -1536Z"],"AI와과학을IT다 연구회":[[44,-1660,19469.888000000003,204],"M456 0 542 -284H1028L1114 0H1524L1044 -1448H526L44 0ZM630 -572 778 -1058H790L940 -572ZM2126 -1448H1746V0H2126ZM2892 -1548C2596 -1548 2372 -1352 2374 -1082C2372 -861 2520 -692 2734 -636V-412C2587 -409 2446 -409 2324 -408L2362 -152C2668 -148 3072 -144 3452 -222L3430 -456C3309 -440 3182 -429 3054 -422V-638C3259 -696 3406 -864 3406 -1082C3406 -1352 3176 -1548 2892 -1548ZM2892 -1276C3002 -1276 3090 -1212 3092 -1082C3090 -954 3002 -886 2892 -888C2774 -886 2686 -954 2686 -1082C2686 -1212 2774 -1276 2892 -1276ZM3838 -1652H3516V198H3838V-682H4058V-950H3838ZM5239 -1478H4269V-1224H4921C4918 -1053 4914 -871 4877 -628L5191 -604C5239 -888 5239 -1104 5239 -1298ZM4793 -946H4479V-416C4372 -414 4270 -413 4177 -412L4203 -160C4523 -158 4931 -164 5305 -230L5285 -466C5129 -446 4960 -434 4793 -426ZM5679 -1652H5353V198H5679V-662H5899V-928H5679ZM7131 -1506H6745V-1660H6423V-1506H6037V-1256H7131ZM6583 -1220C6315 -1220 6117 -1078 6117 -876C6117 -670 6315 -530 6583 -530C6853 -530 7045 -670 7045 -876C7045 -1078 6853 -1220 6583 -1220ZM6583 -984C6677 -984 6741 -950 6741 -876C6741 -800 6677 -770 6583 -772C6491 -770 6431 -800 6431 -876C6431 -950 6491 -984 6583 -984ZM7519 -1652H7197V-488H7519V-932H7749V-1190H7519ZM7519 -426H6253V-172H7197V198H7519ZM8731 -1628C8295 -1628 8043 -1518 8045 -1316C8043 -1112 8295 -1002 8731 -1002C9165 -1002 9413 -1112 9415 -1316C9413 -1518 9165 -1628 8731 -1628ZM8731 -1396C8983 -1396 9083 -1372 9083 -1316C9083 -1248 8983 -1236 8731 -1234C8481 -1236 8381 -1248 8381 -1316C8381 -1372 8481 -1396 8731 -1396ZM9575 -940H7887V-686H9575ZM9375 -616H8077V-382H9059V-326H8075V190H9419V-46H8389V-106H9375ZM10171 -1448H9791V0H10171ZM10403 -1140H10839V0H11215V-1140H11651V-1448H10403ZM13303 -1652H12981V204H13303V-732H13553V-992H13303ZM12765 -1486H11897V-236H12057C12369 -234 12627 -240 12911 -288L12877 -552C12655 -516 12446 -503 12215 -500V-1228H12765ZM15772 -1648H15452V-1410H15066C14976 -1497 14853 -1548 14718 -1548C14436 -1548 14216 -1340 14218 -1056C14216 -778 14436 -568 14718 -568C14852 -568 14974 -619 15064 -704H15452V-306H15772ZM15812 -84H14840V-438H14520V172H15812ZM14718 -1262C14824 -1264 14908 -1194 14910 -1056C14908 -922 14824 -854 14718 -852C14602 -854 14520 -922 14522 -1056C14520 -1194 14602 -1264 14718 -1262ZM15204 -958C15210 -989 15214 -1022 15214 -1056C15214 -1091 15210 -1124 15204 -1156H15452V-958ZM17552 -1550H16228V-1298H17232C17231 -1150 17224 -982 17184 -768H16046V-512H16716V200H17040V-512H17734V-768H17506C17550 -1023 17550 -1210 17552 -1382ZM19470 -1652H19152V198H19470ZM17900 -342 17940 -84C18262 -84 18686 -86 19084 -158L19064 -394C18931 -376 18793 -364 18654 -358V-476C18845 -519 18970 -645 18970 -808C18970 -1014 18772 -1158 18492 -1158C18218 -1158 18022 -1014 18022 -808C18022 -644 18146 -519 18334 -476V-346C18178 -343 18030 -343 17900 -342ZM19052 -1458H18656V-1638H18334V-1458H17936V-1210H19052ZM18492 -918C18594 -916 18662 -882 18662 -808C18662 -730 18594 -698 18492 -698C18396 -698 18328 -730 18328 -808C18328 -882 18396 -916 18492 -918Z"]};
  const glyphs = Object.fromEntries(Object.entries(art).map(([key,[bounds,data]])=>[key,{bounds,path:new Path2D(data)}]));
  function lettering(c,key,x,y,h,fill,stroke,width=0){
    const {bounds:[l,t,r,b],path}=glyphs[key],scale=h/(b-t);
    c.save(); c.translate(x,y); c.scale(scale,scale); c.translate(-(l+r)/2,-(t+b)/2);
    if(stroke){c.lineWidth=width/scale;c.strokeStyle=stroke;c.stroke(path)}
    if(fill){c.fillStyle=fill;c.fill(path)}
    c.restore()
  }
  function header(c,d,W,th,eco){
    const {at,cloud,shine,robot,planet,shell}=d;
    const mid=W/2, ink=th.ink, ratio=W/1200, left=132*ratio, right=W-left;
    cloud(77,180,1.75,'#FFFFFF73');cloud(W-94,206,2.3,'#FFFFFF68');
    robot(left-2,151,.94,eco);
    if(eco)planet(right-3,149,.88);else shell(right-5,140,.95,-.24);
    const w1=eco?2.87:4.88, w2=1.68;
    const h=Math.min(144,(W-left*2-320)/(w1+w2+.31));
    const words=[[th.title,mid-(w2+.31)*h/2,cream],['4컷',mid+(w1+.31)*h/2,eco?'#D3FF66':'#FFCF46']];
    const y=149;
    for(const [dy,col,width] of [[7,white,36],[8,ink,21],[0,ink,17]]){
      for(const [word,x] of words)lettering(c,word,x,y+dy,h,col,col,width);
    }
    for(const [word,x,col] of words)lettering(c,word,x,y,h,col,col,1);
    c.textAlign='center'; c.textBaseline='middle'; c.font='900 31px Arial, sans-serif';
    if('letterSpacing' in c)c.letterSpacing='5px';
    c.fillStyle=ink;c.fillText(th.en,mid,41);
    const offset=c.measureText(th.en).width/2+32;
    shine(mid-offset,40,18,th.bright);shine(mid+offset,40,18,th.bright);
    if('letterSpacing' in c)c.letterSpacing='0px';
    shine(38,49,24);shine(W-46,67,23);shine(left+112,65,14,white);
    if(!eco){shine(W-214,64,19);shine(W-47,215,12,white)}
  }
  function footer(c,d,W,th,eco,date){
    if(eco)city(c,d,W);else valley(c,d,W);
    const mid=W/2, ink=th.ink;
    // Painted sign set into the landscape.
    d.box(mid-271,103,542,159,42,ink,ink,9);
    d.box(mid-271,94,542,157,42,cream,ink,7);
    d.box(mid-258,107,516,132,32,null,eco?'#87CCAF':'#E9AE63',4);
    lettering(c,'AI와과학을IT다 연구회',mid,152,44,ink);
    c.textBaseline='middle';c.textAlign='center';c.font='bold 32px Arial,sans-serif';c.fillStyle=ink;
    if('letterSpacing' in c)c.letterSpacing='2px';
    c.fillText(date,mid,206,305);
    d.shine(mid-185,205,14,th.bright);d.shine(mid+185,205,14,th.bright);
    if(eco){
      d.leaf(mid-256,103,.91,-.62,'#63D585');d.leaf(mid-250,100,.73,.73,'#BAE946');
      d.shine(mid+237,110,25,white);
    }else{
      d.track(mid-259,82,.92,-.52,earth);d.track(mid-202,50,.76,.15,earth);
      d.shine(mid+255,92,29,cream)
    }
  }

  function draw(c,o,g,cover,placeholder,date){
    const {W,H,pad,cells,rad,lab}=g, th=themes[o.theme], eco=o.theme==='netzero';
    c.save();c.setTransform(1,0,0,1,0,0);
    const d=pen(c),top=cells[0].y, y0=g.foot.y;
    const fills=eco?['#ADF0E0','#6ED4C6','#9BE5D8']:['#FFE1A2','#F5AC61','#F7C080'];
    c.fillStyle=d.grad(0,y0,...fills);c.fillRect(0,0,W,H);
    // Margin pattern ends outside the photographic windows, including the retake crops.
    for(let j=0;j<2;j++){
      const x=j?W-pad/2:pad/2;
      const n=o.layout==='grid'?12:18;
      for(let i=0;i<n;i++){
        const y=top+(i+.45)*(y0-top)/n;
        const k=pad/64;
        if (i%3===1) {
          if(eco)d.leaf(x+(j?7:-7)*k,y+15*k,.46*k,j?-.47:.47,'#DCFF96','#278F7B');
          else d.track(x,y,.63*k,j?.41:-.34,'#AB5D32');
        } else if (i%3===0){
          d.shine(x,y,17*k,cream);
          d.dot(x,y+32*k,5*k,'#FFFFFFB0')
        } else{
          d.dot(x-4*k,y-15*k,5*k,'#FFFFFFAA');
          d.dot(x+4*k,y+11*k,7*k,'#FFFFFFC9')
        }
      }
    }
    d.at(0,0,top/268,0,()=>header(c,d,W*268/top,th,eco));
    d.at(0,y0,(H-y0)/360,0,()=>footer(c,d,W*360/(H-y0),th,eco,date));
    cells.forEach((r,i)=>{
      const p=o.photos?.[i];
      const rim=lab*.18;
      d.box(r.x-rim,r.y-rim+4,r.w+2*rim,r.h+2*rim,rad+rim,eco?'#389E96':'#CA744A');
      d.box(r.x-rim,r.y-rim,r.w+2*rim,r.h+2*rim,rad+rim,cream);
      if(p)cover(c,p,r,rad,o.gray); else placeholder(c,r,rad,th,i);
      const x=r.x+r.w/2, y=r.y+r.h+lab*.54;
      c.save();c.textBaseline='middle';c.textAlign='center';
      c.fillStyle=th.ink;c.font='bold '+Math.round(lab*.47)+'px Arial, sans-serif';
      c.fillText('0'+(i+1),x,y);
      for(const v of [-1,1]){
        d.dot(x+v*lab*.64,y-1,lab*.06,th.ink);
        d.box(x+v*lab*1.5-lab*.55,y-2,lab*1.1,3,1.5,th.ink)
      }
      c.restore()
    });
    c.restore()
  }

  function icon(name){
    const icon=document.createElement('canvas');
    icon.width=icon.height=160;
    const c=icon.getContext('2d'),d=pen(c);
    if (name==='netzero')d.planet(80,96,.59);
    else d.shell(80,80,.70,-.2);
    return icon.toDataURL()
  }
  const icons={};
  function decorate(key,layout){
    const theme=themes[key];
    document.title=theme.name+' · AI와과학을IT다 연구회';
    document.querySelector('.nav .brand').textContent='AI와과학을IT다 연구회';
    document.querySelector('#app-credit').textContent='AI와과학을IT다 연구회';
    document.querySelector('.nav .meta').textContent='과학 네컷 포토부스';
    document.querySelector('.hero .eyebrow').textContent=theme.en;
    document.querySelector('.hero h1').textContent=theme.name;
    document.querySelector('.hero .lead').textContent='사진 네 장을 찍고 스티커로 꾸며 보세요.';
    document.querySelector('#colorChips').previousElementSibling.textContent='프레임';
    document.querySelector('#finalImg').alt='완성한 '+theme.name;
    document.querySelector('#startCv').setAttribute('aria-label',theme.name+' '+(layout==='grid'?'2×2':'세로')+' 미리보기');
    const u=new URL(location.href);
    if(u.protocol==='http:' || u.protocol==='https:'){
      u.searchParams.set('frame',key);
      if(layout==='grid')u.searchParams.set('layout','grid');else u.searchParams.delete('layout');
      if(u.href!==location.href)history.replaceState(history.state,'',u)
    }
    for(const btn of document.querySelectorAll('#colorChips .chip,#decoColors .chip')){
      const id=btn.dataset.theme;
      if(!themes[id]) continue;
      if(!btn.querySelector('img')){
        const img=document.createElement('img');
        img.alt='';img.src=icons[id]??=icon(id);img.width=img.height=34;
        btn.replaceChildren(img,document.createTextNode(themes[id].name))
      }
      btn.setAttribute('aria-pressed',String(id===key));
      btn.classList.toggle('sel',id===key)
    }
    document.documentElement.dataset.photoFrame=key;
    document.documentElement.style.setProperty('--frame-ink',theme.ink);
    document.documentElement.style.setProperty('--frame-bg',theme.bg);
    document.documentElement.style.setProperty('--frame-accent',theme.accent)
  }
  window.ScienceFrames={themes,draw,decorate,pen};
})();
