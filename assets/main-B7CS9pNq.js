import{c as f,A as v}from"./screen-CE5wwxku.js";import{a as I,R as x}from"./Geometry-KRuiSbyB.js";import{S as k}from"./Ticker-C6Ydh-CZ.js";import"./init-CIckC5L7.js";import"./ImageSource-BsPruUg7.js";import"./Cache-WXIYq4ew.js";import"./GraphicsContext-CcUlKp81.js";import"./GCManagedHash-DKzrxHj2.js";import"./getTextureBatchBindGroup-C4fJ99fv.js";import"./globalHooks-B4oadnII.js";const C=document.getElementById("app");C.innerHTML=`
  <header>
    <h1>火爆狂飙 H5 · 资源浏览</h1>
    <p id="stats">加载中…</p>
  </header>
  <section class="demo">
    <h2>渲染基座冒烟测试（240×320 等比缩放）</h2>
    <div id="game-mount"></div>
  </section>
  <section>
    <div class="toolbar">
      <input id="search" type="search" placeholder="按名称过滤，如 car / far / UI…" />
      <label><input id="keyed-only" type="checkbox" /> 只看抠色图</label>
    </div>
    <div id="grid"></div>
  </section>
  <div id="modal" hidden><div id="modal-inner"></div></div>
`;const s=await(await fetch("assets/frames.json")).json(),c=Object.values(s.frames),$=await Promise.all(s.pages.map(t=>new Promise((a,n)=>{const e=new Image;e.onload=()=>a(e),e.onerror=n,e.src=`assets/${t}`}))),y=c.filter(t=>!t.opaque).length;document.getElementById("stats").textContent=`${c.length} 帧 · ${s.pages.length} 张图集 · ${y} 张抠色 / ${c.length-y} 张不透明`;const B=document.getElementById("game-mount"),b=await f(B),d=s.frames["240/car_0.bmp"]??c[0],L=await v.load(`assets/${s.pages[d.page]}`),M=new I({source:L.source,frame:new x(d.x,d.y,d.w,d.h)}),i=new k(M);i.anchor.set(.5);i.x=120;i.y=250;b.app.stage.addChild(i);const m=document.getElementById("grid"),l=document.getElementById("modal"),r=document.getElementById("modal-inner");function w(t,a){const n=document.createElement("canvas");n.width=t.w*a,n.height=t.h*a;const e=n.getContext("2d");return e.imageSmoothingEnabled=!1,e.drawImage($[t.page],t.x,t.y,t.w,t.h,0,0,t.w*a,t.h*a),n}function p(){const t=document.getElementById("search").value.trim().toLowerCase(),a=document.getElementById("keyed-only").checked;m.innerHTML="";const n=c.filter(e=>(!t||e.name.toLowerCase().includes(t))&&(!a||!e.opaque));for(const e of n){const o=document.createElement("figure");o.className="cell checker";const E=Math.max(1,Math.min(3,Math.floor(160/Math.max(e.w,e.h))));o.appendChild(w(e,E));const h=document.createElement("figcaption");h.textContent=`${e.name} · ${e.w}×${e.h}${e.key?` · 键${e.key}`:""}`,o.appendChild(h),o.onclick=()=>{r.innerHTML="";const g=w(e,6);g.classList.add("checker"),r.appendChild(g);const u=document.createElement("p");u.textContent=e.name,r.appendChild(u),l.hidden=!1},m.appendChild(o)}n.length||(m.innerHTML='<p class="empty">无匹配结果</p>')}l.onclick=()=>{l.hidden=!0};document.getElementById("search").addEventListener("input",p);document.getElementById("keyed-only").addEventListener("change",p);p();
