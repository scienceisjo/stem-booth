/* 과학 네컷 전용 스티커. 프레임의 캐릭터를 그대로 쓰고 흰 테두리를 한 번만 만든다. */
(() => {
  'use strict';
  const cache = new Map();
  function sticker(name, draw) {
    const c = document.createElement('canvas');
    c.width = c.height = 512;
    const x = c.getContext('2d');
    x.scale(2,2);
    draw(ScienceFrames.pen(x));
    const out = document.createElement('canvas');
    out.width = out.height = c.width;
    const o = out.getContext('2d');
    o.drawImage(c,0,0);
    for (let i=0;i<24;i++){
      const angle=i*Math.PI/12;
      o.drawImage(c,Math.cos(angle)*15,Math.sin(angle)*15);
    }
    o.globalCompositeOperation='source-in';
    o.fillStyle='#fff';
    o.fillRect(0,0,512,512);
    o.globalCompositeOperation='source-over';
    o.drawImage(c,0,0);
    return {name,w:512,h:512,url:out.toDataURL()};
  }
  function phrases(theme){
    return theme==='netzero'
      ? ['오늘부터 넷제로','지구야 사랑해','우리 반 생태도시','에너지 충전 완료','햇빛으로 충전 중','같이 심자!','자전거 타자','나랑 지구 지킬래?']
      : ['화석 발견!','단서 찾았다','우린 화석수사대','공룡이 지나갔어','발자국 따라가자','이건 무슨 화석?','수사 완료!','다음 발굴도 같이'];
  }
  function pack(theme){
    if (cache.has(theme)) return cache.get(theme);
    const eco=theme==='netzero', ink=eco?'#073F42':'#522B20', milk='#fff9e8';
    const sun='#ffce48', pink='#ff8293', aqua='#65dfce', lime='#bcea59', sky='#93e1fa', clay='#ef9351';
    const pieces=[];
    const add=(label,draw)=>pieces.push(sticker(label,draw));
    function smile(d,x,y,k,wink=false){
      d.at(x,y,k,0,()=>{
        d.oval(-36,9,10,5,pink);d.oval(36,9,10,5,pink);
        d.oval(-25,-6,5,9,ink);
        if(wink)d.path('M17 -10L31 -6L17 0',null,ink,5);
        else d.oval(25,-6,5,9,ink);
        d.path('M-9 2Q0 17 9 2',null,ink,4)
      })
    }
    function heart(d,x,y,k,fill,angle=0){
      d.at(x,y,k,angle,()=>{
        d.path('M0 83C-25 69 -96 18 -96 -30C-96 -87 -31 -97 0 -52C31 -97 96 -87 96 -30C96 18 25 69 0 83Z',fill,ink,7);
        d.path('M-73 -30Q-71 -53 -48 -56',null,milk,10)
      })
    }
    add(eco?'태양광 로봇':'화석 탐사 로봇',d=>d.robot(119,141,.90,eco));
    if (eco) {
      add('새싹 지구',d=>d.planet(128,150,.89));
      add('햇살 가득',d=>{
        for(let i=0;i<10;i++)d.at(128,128,1,i*Math.PI/5,()=>d.box(-7,-106,14,25,7,sun,ink,5));
        d.dot(128,128,70,sun,ink,7);d.path('M81 105Q88 86 110 81',null,milk,8);
        smile(d,128,139,1.23,true)
      });
      add('두 잎 하트',d=>{
        d.leaf(120,79,1.1,-1.12,'#6fce84');d.leaf(119,83,1.1,.81,lime);
        heart(d,128,148,1,aqua,-.09);smile(d,128,139,1.1)
      });
      add('풍력 발전기',d=>{
        d.path('M111 212L125 91H134L146 212',milk,ink,7);
        d.path('M43 220Q66 180 111 202Q148 164 212 220Z',lime,ink,6);
        for(let i=0;i<3;i++)d.at(128,103,1,.3+i*2*Math.PI/3,()=>{
          d.path('M-5 -6L-15 -42L-5 -91Q-3 -99 2 -93L10 -33L6 -6Z',milk,ink,6);
          d.path('M-6 -55L-2 -76',null,aqua,6)
        });
        d.dot(128,103,18,sun,ink,6);d.shine(52,74,22,sun);d.shine(199,164,16,aqua)
      });
      add('충전 완료',d=>{
        d.at(125,133,1,-.29,()=>{
          d.box(73,-25,28,50,9,aqua,ink,7);d.box(-92,-58,174,116,22,milk,ink,8);
          for(let i=0;i<3;i++)d.box(-78+i*50,-43,44,86,9,['#5bdca9','#78e69e',lime][i]);
          d.path('M4 -80L-44 9H-9L-22 77L43 -11H7L35 -80Z',sun,ink,7)
        })
      });
      add('태양광 지붕',d=>{
        d.dot(173,70,39,sun,ink,6);d.shine(75,42,21,sun);d.shine(40,71,13,aqua);
        d.box(56,88,148,123,12,milk,ink,7);
        d.path('M64 70H190L227 140H28Z','#3777a9',ink,8);
        d.path('M79 76L58 135M111 76L105 135M144 76L153 135M175 76L197 135M55 102H200',null,'#ace8ff',5);
        smile(d,130,177,1);d.leaf(196,218,.65,.76,lime)
      });
      add('지구를 위한 한 잔',d=>{
        d.at(127,126,1,.12,()=>{
          d.path('M15 -65V-101L48 -107',null,ink,14);d.path('M15 -65V-101L48 -107',null,pink,5);
          d.path('M-71 -59H71L51 100H-51Z',aqua,ink,7);d.box(-86,-74,172,28,12,milk,ink,7);
          d.path('M-63 -11H63L54 60H-54Z',milk,ink,6);smile(d,0,21,.98,true)
        })
      });
      add('자전거 한 바퀴',d=>{
        for(const x of [65,191]){d.dot(x,161,44,sky,ink,7);d.dot(x,161,31,milk)}
        d.path('M65 161L104 103L128 161H65M128 161L173 103H104M93 78L128 161M191 161L162 66H188',null,ink,13);
        d.path('M65 161L104 103L128 161H65M128 161L173 103H104M93 78L128 161M191 161L162 66H188',null,aqua,5);
        d.box(68,71,47,15,7,sun,ink,6);d.dot(128,161,11,sun,ink,6);heart(d,128,46,.28,pink,.1)
      });
      add('나무 친구',d=>{
        d.box(110,155,38,70,12,'#bf8052',ink,7);
        d.path('M67 179C17 172 20 106 56 95C43 49 97 19 129 39C169 10 206 56 197 94C250 116 225 193 173 177Q130 202 67 179Z','#70df92',ink,7);
        d.path('M77 81Q79 54 107 55',null,lime,12);smile(d,128,123,1.28);d.shine(208,55,20,sun)
      });
      add('물방울',d=>{
        d.path('M128 24C109 56 46 112 46 153A82 76 0 0 0 210 153C210 114 151 57 128 24Z',sky,ink,8);
        d.path('M72 145Q72 126 91 105',null,milk,11);smile(d,130,162,1.23,true);d.shine(194,71,22,sun)
      });
      add('나란히 새싹',d=>{
        d.path('M118 163Q115 103 126 84',null,ink,10);
        d.leaf(121,108,1.33,-1.15,'#6edd93');d.leaf(120,100,1.32,.92,lime);
        d.path('M37 194Q37 125 110 128Q150 102 184 139Q224 147 221 194Q143 235 37 194Z',milk,ink,7);
        smile(d,130,168,1.24);d.shine(197,105,19,sun)
      });
    } else {
      add('암모나이트',d=>d.shell(128,129,1.01,-.24));
      add('알에서 나온 공룡',d=>{
        for(let i=0;i<3;i++)d.path(['M65 81L48 49L92 56','M86 55L96 23L122 48','M131 44L155 26L160 61'][i],clay,ink,6);
        d.box(53,44,149,138,58,'#82cf97',ink,7);smile(d,128,103,1.26,true);
        d.path('M41 141L84 160L104 128L136 159L161 133L181 165L218 142Q215 224 128 226Q44 226 41 141Z',milk,ink,7);
        d.dot(108,192,13,'#e6b777');d.dot(170,184,8,'#e6b777');d.shine(212,62,17,sun)
      });
      add('발자국 단서',d=>{
        d.path('M36 129L68 52L144 27L213 73L229 162L175 222L75 213L30 168Z','#e4985b',ink,7);
        d.path('M36 129L68 52L144 27L205 80L209 150L162 200L77 194L30 168Z','#ffcf88',ink,6);
        d.track(123,128,2.12,.25,ink);d.shine(66,90,20,milk);d.shine(168,164,13,milk)
      });
      add('수사대 돋보기',d=>{
        d.at(105,100,1,-.7,()=>{
          d.box(-16,60,32,102,12,'#ed7545',ink,7);d.box(-20,78,40,24,5,sun,ink,6);
          d.dot(0,0,73,sun,ink,8);d.dot(0,0,55,sky,ink,6);d.path('M-35 -19Q-28 -34 -12 -37',null,milk,9)
        });d.track(108,108,1.17,.12,ink);d.shine(203,60,21,sun)
      });
      add('뼈 화석',d=>{
        d.at(130,128,1,-.64,()=>{
          d.path('M-69 -22C-98 -82 -149 -23 -108 0C-151 28 -90 77 -69 22H63C97 80 148 23 104 0C145 -26 95 -76 63 -22Z',milk,ink,8);
          d.path('M-57 10H45',null,'#f1cf97',8)
        });d.shine(57,61,30,sun);d.shine(86,38,13,clay);d.shine(194,195,22,clay)
      });
      add('긴목 공룡',d=>{
        d.path('M23 151Q45 175 77 142Q108 111 141 136L135 79C120 20 198 14 221 63Q248 102 181 106L194 166L186 220H151L144 188H110L105 220H72L68 184Q31 184 23 151Z','#81d5c2',ink,7);
        d.dot(166,66,6,ink);d.oval(161,81,9,5,pink);d.path('M198 86Q208 89 217 81',null,ink,5);
        for(let i=0;i<3;i++)d.dot(95+20*i,155-i*2,6,lime);heart(d,74,73,.35,pink,-.19)
      });
      add('지질 망치',d=>{
        d.at(128,132,1,.65,()=>{
          d.box(-13,-55,26,172,9,'#e5a164',ink,7);d.box(-21,36,42,81,10,'#499d99',ink,7);
          d.path('M-16 58H17M-16 73H17M-16 88H17',null,'#214952',5);
          d.path('M-88 -99H-22Q74 -96 105 -44Q51 -62 8 -51H-88Z','#89abc1',ink,8);
          d.box(-90,-101,29,54,4,'#d0e8e8',ink,6);d.path('M-39 -84H8',null,milk,6)
        });d.shine(58,71,24,sun)
      });
      add('탐사 모자',d=>{
        d.at(128,130,1,-.1,()=>{
          d.oval(0,49,107,34,'#d39754',ink,7);
          d.path('M-80 39L-65 -55Q-54 -89 -11 -71Q55 -89 65 -55L81 39Q8 74 -80 39Z','#ffda89',ink,7);
          d.path('M-78 9Q0 33 77 9L81 39Q0 65 -81 39Z',clay,ink,6);
          d.box(-31,-17,62,62,21,milk,ink,6);d.track(0,15,.81,0,ink)
        })
      });
      add('발굴 붓',d=>{
        d.at(129,132,1,.7,()=>{
          d.box(-16,-121,32,151,16,clay,ink,7);
          d.path('M-35 27L-50 90Q-27 112 48 91L35 26Z','#ffd786',ink,7);
          d.path('M-25 89L-20 59M8 95L7 69M29 92L23 50',null,'#bf7239',5);
          d.box(-40,-7,80,48,6,'#9dcccd',ink,7);d.path('M-26 6H23',null,milk,6)
        });d.shine(50,97,24,sun);d.shine(179,179,18,clay)
      });
      add('삼엽충',d=>{
        d.at(127,128,1,.32,()=>{
          d.oval(0,0,69,104,'#c87c55',ink,7);
          for(let i=0;i<7;i++){
            const w=66-i*i*.65,y=-34+i*16;
            d.box(-w,y,w*2,23,11,'#eeac65',ink,5);d.box(-20,y,40,23,8,'#ffd680',ink,5)
          }
          d.path('M-74 -27Q-70 -103 0 -104Q70 -103 74 -27Q0 -40 -74 -27Z','#ffcd84',ink,7);
          smile(d,0,-61,1.03)
        });d.shine(211,76,15,sun)
      });
      add('화석수사대 하트',d=>{
        heart(d,128,130,1.05,pink,.08);d.track(127,125,1.94,-.1,milk);
        d.shine(190,46,24,sun);d.shine(211,66,10,sun)
      });
    }
    const bubbles=phrases(theme);
    const emoji=eco
      ? ['🌍','🌱','🍃','☀️','🌳','💧','🌈','🚲','🐳','🌻','🔋','💚']
      : ['🦕','🦖','🦴','🔎','🐚','🪨','🌋','🥚','🏜️','🧭','⛏️','🧡'];
    const value={pieces,bubbles,emoji:emoji.concat(['🫶','✌️','💗','✨','⭐','😎','🥳','👀'])};
    cache.set(theme,value);
    return value;
  }
  pack.phrases=phrases;
  window.scienceStickers=pack;
})();
