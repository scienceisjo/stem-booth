/* 연구회 네컷. 원본 사진 좌표에 효과를 저장해 레이아웃이 달라져도 같은 곳을 가린다. */
(() => {
  'use strict';
  // 가로와 세로로 세 번씩 평균을 내서 경계까지 부드럽게 흐린다.
  // 캔버스 filter를 지원하지 않는 태블릿에서도 같은 방식으로 처리한다.
  function soften(pixels,w,h){
    const tmp=new Uint8ClampedArray(pixels.length);
    function pass(from,to,rows,cols,dy,dx){
      const radius=4;
      for(let y=0;y<rows;y++){
        for(let c=0;c<4;c++){
          const start=y*dy+c;
          let sum=from[start]*(radius+1);
          for(let k=1;k<=radius;k++)sum+=from[start+Math.min(cols-1,k)*dx];
          for(let x=0;x<cols;x++){
            to[start+x*dx]=sum/(radius*2+1);
            sum+=from[start+Math.min(cols-1,x+radius+1)*dx]-from[start+Math.max(0,x-radius)*dx];
          }
        }
      }
    }
    for(let i=0;i<3;i++){
      pass(pixels,tmp,h,w,4*w,4);
      pass(tmp,pixels,w,h,4,4*w);
    }
  }
  function blurAt(ctx,{x,y,rx,ry},sparkle){
    const w=ctx.canvas.width,h=ctx.canvas.height;
    const x0=Math.max(0,Math.floor(x-rx)),y0=Math.max(0,Math.floor(y-ry));
    const bw=Math.min(w,Math.ceil(x+rx))-x0,bh=Math.min(h,Math.ceil(y+ry))-y0;
    if(bw<1||bh<1)return;
    const patch=document.createElement('canvas');
    patch.width=Math.max(1,Math.ceil(24*bw/(2*rx)));
    patch.height=Math.max(1,Math.ceil(24*bh/(2*ry)));
    const p=patch.getContext('2d',{willReadFrequently:true});
    p.imageSmoothingQuality='high';
    p.drawImage(ctx.canvas,x0,y0,bw,bh,0,0,patch.width,patch.height);
    const data=p.getImageData(0,0,patch.width,patch.height);
    soften(data.data,data.width,data.height);p.putImageData(data,0,0);
    const mask=document.createElement('canvas');mask.width=bw;mask.height=bh;
    const m=mask.getContext('2d');
    m.imageSmoothingEnabled=true;m.imageSmoothingQuality='high';
    m.drawImage(patch,0,0,bw,bh);
    m.translate(x-x0,y-y0);m.scale(rx,ry);
    if(sparkle){
      const glow=m.createLinearGradient(-.65,-.8,.55,.7);
      glow.addColorStop(0,'#fff6da55');glow.addColorStop(1,'#ffb8c555');
      m.fillStyle=glow;m.fillRect(-1,-1,2,2);
    }
    // 눈, 코, 입은 전부 덮고 바깥쪽에만 부드러운 경계를 준다.
    const alpha=m.createRadialGradient(0,0,0,0,0,1);
    alpha.addColorStop(0,'#fff');alpha.addColorStop(.68,'#fff');
    alpha.addColorStop(.86,'#ffffff72');alpha.addColorStop(1,'#ffffff00');
    m.globalCompositeOperation='destination-in';m.fillStyle=alpha;m.fillRect(-1,-1,2,2);
    ctx.drawImage(mask,x0,y0);
    if(sparkle){
      ctx.save();ctx.translate(x,y);const d=ScienceFrames.pen(ctx),r=Math.min(rx,ry);
      d.shine(.48*r,-.43*r,.17*r,'#fffbe8');d.shine(.65*r,-.22*r,.078*r,'#fffbe8');
      d.shine(-.56*r,.21*r,.11*r,'#fff');d.dot(-.41*r,.33*r,.034*r,'#fff');
      ctx.restore();
    }
  }
  function create({state,findFaces,axes,toFrame,geometry,redraw,notify}){
    // 원본 캔버스가 바뀌면 다시 찍은 사진에는 이전 블러가 적용되지 않는다.
    let masks=new WeakMap(),sparkle=false,manualSize=.32,scan=0;
    const el=s=>document.querySelector(s);
    const marks=src=>masks.get(src)||[];
    const active=()=>state.photos.some(src=>marks(src).length);
    function change(src,fn){masks.set(src,fn(marks(src)))}
    function face(lm,k){
      const a=axes(lm);
      const xs=lm.map(p=>p.x),ys=lm.map(p=>p.y);
      const l=Math.min(...xs),r=Math.max(...xs),t=Math.min(...ys),b=Math.max(...ys);
      const width=Math.max(10,r-l,a.fw,.77*a.fh),height=Math.max(10,b-t,a.fh);
      return {k,x:(l+r)/2,y:(t+b)/2-height*.055,rx:width*.84,ry:height*.86};
    }
    function reset(){
      scan++;sparkle=false;manualSize=.32;masks=new WeakMap();
      el('#toFinal').disabled=false;
    }
    function spots(box,on){
      box.classList.toggle('blur-pick',on);
      box.onclick=null;
      el('#decoHint').hidden=on;
      el('#pickHint').hidden=!on;
      if(!on)return;
      el('#pickHint').textContent='가릴 곳을 누르세요. 다시 누르면 지워져요.';
      const g=geometry();
      function marker(i,item,selected){
        const pos=toFrame(i,item);if(!pos.inside)return;
        const button=document.createElement('button');
        button.className='fspot'+(selected?' on':'');
        button.setAttribute('aria-pressed',String(selected));
        button.setAttribute('aria-label',(i+1)+'컷 '+(selected?'블러 지우기':'얼굴 흐리게'));
        button.style.left=pos.x/g.W*100+'%';button.style.top=pos.y/g.H*100+'%';
        button.style.width=Math.min(item.rx*1.55*pos.k,g.cells[i].w*.93)/g.W*100+'%';
        button.style.aspectRatio='1';
        button.onclick=e=>{
          e.stopPropagation();
          change(state.photos[i],list=>selected?list.filter(m=>m!==item):[...list,item]);
          redraw();
        };
        box.append(button);
      }
      state.photos.forEach((src,i)=>{
        if(!src)return;
        const saved=marks(src),info=state.info[i];
        if(info?.src===src)info.faces.forEach((lm,k)=>{
          if(!saved.some(m=>m.k===k))marker(i,face(lm,k),false);
        });
        saved.forEach(item=>marker(i,item,true));
      });
      box.onclick=e=>{
        const bounds=box.getBoundingClientRect();
        const x=(e.clientX-bounds.left)*g.W/bounds.width,y=(e.clientY-bounds.top)*g.H/bounds.height;
        const i=g.cells.findIndex(r=>x>=r.x&&x<=r.x+r.w&&y>=r.y&&y<=r.y+r.h);
        if(i<0||!state.photos[i])return;
        const src=state.photos[i],r=g.cells[i],k=Math.max(r.w/src.width,r.h/src.height);
        if(marks(src).length>=24){notify('이 컷에 블러가 24개 있어요. 지운 후 다시 눌러 주세요.');return}
        const radius=r.h*manualSize/k;
        const item={x:src.width/2+(x-r.x-r.w/2)/k,y:src.height/2+(y-r.y-r.h/2)/k,rx:radius,ry:radius};
        change(src,list=>[...list,item]);redraw();
      };
    }
    function panel(b){
      b.innerHTML=`<div class="blur-ui">
        <div class="chips" id="blurStyles"><button class="chip" data-glow="0">소프트 블러</button><button class="chip" data-glow="1">반짝 블러</button></div>
        <p class="sect">직접 누를 때 블러 크기</p>
        <div class="chips" id="blurSizes"><button class="chip" data-size=".19">작게</button><button class="chip" data-size=".32">보통</button><button class="chip" data-size=".49">크게</button></div>
        <div class="chips blur-actions"><button class="chip" id="mzAll" disabled>찾은 얼굴 모두 가리기</button><button class="chip" id="mzNone">모두 지우기</button></div>
        <p class="fx-note" role="status" id="blurNote">얼굴을 찾고 있어요. 가릴 곳을 직접 눌러도 돼요.</p>
      </div>`;
      const all=el('#mzAll'),note=el('#blurNote');
      function sync(){
        b.querySelectorAll('[data-glow],[data-size]').forEach(btn=>{
          const isOn=btn.dataset.size?+btn.dataset.size===manualSize:+btn.dataset.glow===Number(sparkle);
          btn.classList.toggle('sel',isOn);btn.setAttribute('aria-pressed',String(isOn));
        });
      }
      b.querySelectorAll('[data-glow]').forEach(btn=>btn.onclick=()=>{sparkle=!!+btn.dataset.glow;sync();redraw()});
      b.querySelectorAll('[data-size]').forEach(btn=>btn.onclick=()=>{manualSize=+btn.dataset.size;sync()});
      sync();
      el('#mzNone').onclick=()=>{masks=new WeakMap();redraw()};
      all.onclick=()=>{
        state.photos.forEach((src,i)=>{
          const info=state.info[i];if(!src||info?.src!==src)return;
          change(src,list=>list.filter(m=>m.k===undefined).concat(info.faces.map(face)));
        });
        redraw();
      };
      const token=++scan;
      findFaces().then(ok=>{
        if(scan!==token||!note.isConnected)return;
        const count=ok?state.info.reduce((n,v)=>n+(v?.faces.length||0),0):0;
        all.disabled=!count;
        note.textContent=count?'네 장에서 얼굴 '+count+'개를 찾았어요. 표시가 없는 곳도 누르면 흐려져요.':'사진에서 가릴 곳을 직접 눌러 주세요.';
        redraw();
      });
    }
    return {reset,panel,spots,active,marks,draw(ctx,src){for(const mark of marks(src))blurAt(ctx,mark,sparkle)}};
  }
  window.createScienceBlur=create;
})();
