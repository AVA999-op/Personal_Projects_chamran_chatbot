const {useState,useRef,useEffect}=React;
const html=htm.bind(React.createElement);
const HK="facultyAssistantHistory";
const ls={get(k,d){try{var v=localStorage.getItem(k);return v==null?d:v}catch(e){return d}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
const loadHist=()=>{try{var a=JSON.parse(ls.get(HK,"[]"));return Array.isArray(a)?a:[]}catch(e){return[]}};
const EX={
fa:{start:"شروع گفتگو با دستیار",send:"ارسال",menu:"منو",attach:"افزودن فایل",lightMode:"حالت روشن",darkMode:"حالت تیره",other:"EN",big:"حجم فایل نباید بیشتر از ۱۰ مگابایت باشد.",panel:"خدمات دانشکده",retry:"تلاش دوباره",fsel:function(n){return "فایل «"+n+"» انتخاب شد. "}},
en:{start:"Start chatting",send:"Send",menu:"Menu",attach:"Attach file",lightMode:"Light mode",darkMode:"Dark mode",other:"FA",big:"File size must not exceed 10 MB.",panel:"Faculty services",retry:"Try again",fsel:function(n){return 'File "'+n+'" selected. '}}};
const QQ={
fa:["تقویم آموزشی این ترم چیست؟","شرایط و قوانین انتخاب واحد چیست؟","آیین‌نامه‌های آموزشی دانشکده را معرفی کن.","آخرین اطلاعیه‌های دانشکده چیست؟","اطلاعات استادان دانشکده را می‌خواهم.","راه‌های ارتباط با بخش آموزش دانشکده چیست؟"],
en:["What is the academic calendar for this semester?","What are the course registration rules and requirements?","Introduce the faculty's academic regulations.","What are the latest faculty announcements?","I would like information about the faculty members.","How can I contact the faculty's education office?"]};
const QI=["cal","chk","book","bell","user","phone"];
const P={plus:"M12 5v14M5 12h14",send:"M4 12L20 4l-5 16-3-7-8-1z",clip:"M20 11l-8.5 8.5a5 5 0 0 1-7-7L13 4a3.5 3.5 0 0 1 5 5l-8.5 8.5a2 2 0 0 1-3-3L14 7",sun:"M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4",moon:"M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z",panel:"M4 5h16v14H4zM9 5v14",menu:"M4 7h16M4 12h16M4 17h16",book:"M5 4h10a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3zM5 17a3 3 0 0 1 3-3h10",cal:"M4 6h16v14H4zM4 10h16M8 3v4M16 3v4",chk:"M4 4h16v16H4zM8 12l3 3 5-6",bell:"M6 17v-6a6 6 0 0 1 12 0v6l2 2H4zM10 21h4",user:"M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM5 20a7 7 0 0 1 14 0",phone:"M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z",x:"M6 6l12 12M18 6L6 18",chev:"M6 9l6 6 6-6",arr:"M19 12H5M11 6l-6 6 6 6",home:"M4 11l8-7 8 7M6 10v10h12V10",help:"M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.4-1 .9-1 1.7M12 17v.01",info:"M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 11v5M12 8v.01",hist:"M4 12a8 8 0 1 0 3-6.2M4 4v4h4M12 8v5l3 2"};
const Icon=({n,s=20,cls=""})=>html`<svg class=${"ic "+cls} width=${s} height=${s} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d=${P[n]}/></svg>`;

function AIOrb({size,onClick,label,mini}){
  const mv=e=>{const t=e.currentTarget,r=t.getBoundingClientRect();t.style.setProperty("--mx",((e.clientX-r.left)/r.width*100)+"%");t.style.setProperty("--my",((e.clientY-r.top)/r.height*100)+"%")};
  const lv=e=>{e.currentTarget.style.removeProperty("--mx");e.currentTarget.style.removeProperty("--my")};
  const T=onClick?"button":"div";
  return html`<div class=${mini?"":"orbf"}><${T} class=${"orb"+(mini?" sm":"")} style=${size?{"--s":size+"px"}:null} onClick=${onClick} onMouseMove=${onClick?mv:null} onMouseLeave=${onClick?lv:null} aria-label=${onClick?label:null} aria-hidden=${onClick?null:"true"}>
    <i class="o-glow"/><i class="o-ring r3"/><i class="o-ring r2"/><i class="o-ring r1"/><i class="o-core"/><i class="o-sw"/><i class="o-sw b"/>
  <//></div>`;
}
const Tools=({t,ex,theme,toggleTheme,toggleLang})=>html`<${React.Fragment}>
  <button class="tb" onClick=${toggleLang} aria-label=${t.language} title=${t.language}>${ex.other}</button>
  <button class="ib" onClick=${toggleTheme} aria-label=${theme==="dark"?ex.lightMode:ex.darkMode} title=${theme==="dark"?ex.lightMode:ex.darkMode}><${Icon} n=${theme==="dark"?"sun":"moon"}/></button>
<//>`;

/* ---------- chat state + backend call ---------- */
function useChat(lang){
  const [convs,setConvs]=useState(loadHist),[msgs,setMsgs]=useState([]),[busy,setBusy]=useState(false);
  const idR=useRef(null),mR=useRef([]),bR=useRef(false),ep=useRef(0);
  const set=m=>{mR.current=m;setMsgs(m)};
  const persist=m=>{
    const first=m.find(x=>x.role==="user");if(!first)return;
    if(!idR.current)idR.current=Date.now();
    const c={id:idR.current,title:first.content.slice(0,45),date:new Date().toLocaleString(),messages:m};
    setConvs(p=>{const n=[c,...p.filter(x=>x.id!==c.id)].sort((a,b)=>b.id-a.id).slice(0,30);ls.set(HK,JSON.stringify(n));return n});
  };
  const send=async(q,retry)=>{
    q=(q||"").trim();if(!q||bR.current)return;
    const my=ep.current;
    let base=mR.current;
    if(retry){base=base.slice(0,-1)}              /* drop the failed answer, keep the question */
    const hist=(retry?base.slice(0,-1):base).filter(x=>!x.err).slice(-10).map(x=>({role:x.role,content:x.content}));
    let m=retry?base:[...base,{role:"user",content:q}];
    set(m);persist(m);bR.current=true;setBusy(true);
    const cfg=window.CHAMRAN_CONFIG||{},ctl=new AbortController(),to=setTimeout(()=>ctl.abort(),cfg.timeoutMs||60000);
    try{
      const r=await fetch(cfg.apiUrl||"/api/chat",{method:"POST",signal:ctl.signal,headers:{"Content-Type":"application/json"},body:JSON.stringify({question:q,language:lang,history:hist})});
      if(!r.ok)throw new Error("http");
      const d=await r.json();
      if(typeof d.answer!=="string"||!d.answer.trim())throw new Error("bad");
      m=[...m,{role:"assistant",content:d.answer,sources:Array.isArray(d.sources)?d.sources:[]}];
    }catch(e){m=[...m,{role:"assistant",content:translations[lang].connectionError,err:true,q}]}
    clearTimeout(to);
    bR.current=false;setBusy(false);
    if(my!==ep.current)return;
    set(m);persist(m);
  };
  const reset=(id,m)=>{ep.current++;idR.current=id;bR.current=false;setBusy(false);set(m)};
  return{convs,msgs,busy,send,retry:q=>send(q,true),newChat:()=>reset(null,[]),load:c=>reset(c.id,c.messages||[]),activeId:idR.current,
    del:id=>{setConvs(p=>{const n=p.filter(x=>x.id!==id);ls.set(HK,JSON.stringify(n));return n});if(idR.current===id)reset(null,[])}};
}
const safeUrl=s=>{try{const u=new URL(s.url);return["http:","https:"].includes(u.protocol)?u.href:null}catch(e){return null}};

/* very small, XSS-safe formatter: **bold**, `code`, bullet lines, auto-links (React escapes all text) */
function inline(txt,key){
  const out=[],re=/(\*\*[^*]+\*\*|`[^`]+`|https?:\/\/[^\s<>"')\]]+)/g;let last=0,mt,i=0;
  while((mt=re.exec(txt))){
    if(mt.index>last)out.push(txt.slice(last,mt.index));
    const tk=mt[0];
    if(tk[0]==="*")out.push(html`<b key=${key+"b"+i}>${tk.slice(2,-2)}</b>`);
    else if(tk[0]==="`")out.push(html`<code key=${key+"c"+i}>${tk.slice(1,-1)}</code>`);
    else out.push(html`<a key=${key+"a"+i} href=${tk} target="_blank" rel="noopener noreferrer">${tk}</a>`);
    last=mt.index+tk.length;i++;
  }
  if(last<txt.length)out.push(txt.slice(last));
  return out;
}
function Rich({text}){
  const lines=String(text).split("\n");
  return html`<div class="rt">${lines.map((l,i)=>{
    const b=l.match(/^\s*(?:[-*•]|\d+[.)])\s+(.*)$/);
    if(b)return html`<div class="li" key=${i}><span class="bu">•</span><span>${inline(b[1],"l"+i)}</span></div>`;
    return l.trim()===""?html`<div class="sp" key=${i}/>`:html`<div key=${i}>${inline(l,"p"+i)}</div>`;
  })}</div>`;
}
function Msg({m,t,ex,onRetry}){
  if(m.role==="user")return html`<div class="m u"><div class="bb">${m.content}</div></div>`;
  const links=(m.sources||[]).map(s=>[safeUrl(s),s.title]).filter(x=>x[0]);
  return html`<div class="m a"><div class=${"am"+(m.err?" er":"")}>${m.err?m.content:html`<${Rich} text=${m.content}/>`}
    ${m.err&&m.q&&html`<button class="rty" onClick=${()=>onRetry(m.q)}>${ex.retry}</button>`}
    ${links.length>0&&html`<div class="src"><b>${t.sources}</b>${links.map(([u,ti],i)=>html`<a key=${i} href=${u} target="_blank" rel="noopener noreferrer">${ti||u}</a>`)}</div>`}</div></div>`;
}

/* ---------- modals ---------- */
function Modal({label,close,onClose,children}){
  useEffect(()=>{const k=e=>{if(e.key==="Escape")onClose()};addEventListener("keydown",k);return()=>removeEventListener("keydown",k)},[]);
  return html`<div class="mdl-ov" onClick=${e=>{if(e.target===e.currentTarget)onClose()}}><div class="mdl" role="dialog" aria-modal="true" aria-label=${label}>
    <button class="ib mdl-x" onClick=${onClose} aria-label=${close} autoFocus><${Icon} n="x"/></button>${children}</div></div>`;
}
function AboutModal({t,onClose}){
  return html`<${Modal} label=${t.aboutTitle} close=${t.close} onClose=${onClose}>
    <span class="chip">${t.aboutEyebrow}</span><h2>${t.aboutTitle}</h2><p class="mp">${t.aboutDescription}</p>
    <div class="mg">${[1,2,3].map(i=>html`<div class="mc" key=${i}><h3>${t["aboutCard"+i+"Title"]}</h3><p>${t["aboutCard"+i+"Text"]}</p></div>`)}</div>
    <p class="mf">${t.aboutFooter}</p><//>`;
}
function HelpModal({t,onClose}){
  return html`<${Modal} label=${t.helpTitle} close=${t.close} onClose=${onClose}>
    <h2>${t.helpTitle}</h2><p class="mp">${t.helpWelcome}</p>
    ${[1,2,3].map(i=>html`<div class="hs" key=${i}><span>${i}</span><div><h3>${t["helpStep"+i+"Title"]}</h3><p>${t["helpStep"+i+"Text"]}</p></div></div>`)}
    <div class="hc"><div><h3>${t.helpContactTitle}</h3><p>${t.helpContactText}</p></div>
    <a class="cta sm" href="https://t.me/Yoko_kkkk" target="_blank" rel="noopener noreferrer">${t.helpTelegram}</a></div>
    <p class="mf">${t.helpFooter}</p><//>`;
}

/* ---------- welcome ---------- */
function Welcome({t,ex,lang,out,onEnter,theme,toggleTheme,toggleLang,openHelp,openAbout}){
  return html`<section class=${"wl"+(out?" out":"")} aria-label=${t.assistant}>
    <header class="wl-top"><div class="brand-t">${t.brand}<small>${t.faculty}</small></div>
      <div class="tbs"><button class="tb" onClick=${openHelp}>${t.help}</button><button class="tb" onClick=${openAbout}>${t.about}</button>
      <${Tools} t=${t} ex=${ex} theme=${theme} toggleTheme=${toggleTheme} toggleLang=${toggleLang}/></div></header>
    <div class="wl-main">
      <div class="wl-copy">
        <span class="chip">${t.eyebrow}</span>
        <h1>${t.heroTitle}<br/>${t.heroEm}</h1>
        <p>${t.heroDescription}</p>
        <div class="tags"><span>${t.tag1}</span><span>${t.tag2}</span><span>${t.tag3}</span></div>
        <button class="cta" onClick=${()=>onEnter()}>${ex.start}<${Icon} n="arr" cls=${lang==="en"?"flip":""}/></button>
      </div>
      <div class="stage"><${AIOrb} onClick=${()=>onEnter()} label=${ex.start}/>
        ${[0,1,2,3].map(i=>html`<button key=${i} class=${"sat s"+i} onClick=${()=>onEnter(QQ[lang][i])}>${t["quick"+(i+1)]}</button>`)}
      </div>
    </div>
    <footer class="wl-ft">${t.footer1} | ${t.brand}</footer>
  </section>`;
}

/* ---------- workspace ---------- */
function Sidebar({t,open,chat,onClose,goHome,openHelp,openAbout}){
  return html`<aside class=${"sb"+(open?" open":"")} aria-label=${t.assistant}>
    <div class="br"><div class="sm-w"><${AIOrb} mini=${true}/></div><div><b>${t.assistant}</b><small>${t.brand}</small></div><button class="ib cl" style=${{marginInlineStart:"auto"}} onClick=${onClose} aria-label=${t.close}><${Icon} n="x"/></button></div>
    <button class="nb" onClick=${()=>{chat.newChat();onClose()}}><${Icon} n="plus" s=${18}/>${t.newChat}</button>
    <nav><button class="ni" onClick=${goHome}><${Icon} n="home" s=${18}/>${t.home}</button>
      <button class="ni" onClick=${openHelp}><${Icon} n="help" s=${18}/>${t.help}</button>
      <button class="ni" onClick=${openAbout}><${Icon} n="info" s=${18}/>${t.about}</button></nav>
    <div class="hd">${t.historyTitle}</div>
    <div class="hl">${chat.convs.length?chat.convs.map(c=>html`<div class="hr" key=${c.id}>
      <button class=${"hi"+(c.id===chat.activeId?" on":"")} onClick=${()=>{chat.load(c);onClose()}} title=${c.title+" · "+c.date}>${c.title}</button>
      <button class="ib dl" onClick=${()=>chat.del(c.id)} aria-label=${t.delete} title=${t.delete}><${Icon} n="x" s=${16}/></button></div>`):html`<div class="emp">${t.noHistory}</div>`}</div>
    <div class="stt"><span class="pulse"/>${t.ready}</div>
  </aside>`;
}
function Panel({t,ex,lang,open,onClose,pick}){
  return html`<aside class=${"cp"+(open?" open":"")} aria-label=${ex.panel}><div class="cp-in">
    <div class="cph"><b>${t.dashboardTitle}</b><button class="ib cl" onClick=${onClose} aria-label=${t.close}><${Icon} n="x"/></button></div>
    <div class="cn">${t.dashboardDescription}</div>
    ${[1,2,3,4,5,6].map(i=>html`<button key=${i} class="qc" onClick=${()=>pick(QQ[lang][i-1])}><span class="qi"><${Icon} n=${QI[i-1]} s=${18}/></span><span><b>${t["quick"+i]}</b><small>${t["quick"+i+"Desc"]}</small></span></button>`)}
    <div class="hd" style=${{marginTop:"16px"}}>${t.faqTitle}</div>
    ${[1,2,3,4].map(i=>html`<details key=${i}><summary>${t["faq"+i]}<${Icon} n="chev" s=${16}/></summary><p class="fa">${t["faq"+i+"Answer"]}</p></details>`)}
  </div></aside>`;
}
function ChatWorkspace({t,ex,lang,chat,entering,theme,toggleTheme,toggleLang,goHome,openHelp,openAbout}){
  const [d,setD]=useState(""),[ctx,setCtx]=useState(true),[dr,setDr]=useState(null),[toast,setToast]=useState("");
  const bx=useRef(),ta=useRef(),fi=useRef(),tm=useRef();
  const mob=()=>matchMedia("(max-width:980px)").matches;
  useEffect(()=>{bx.current&&(bx.current.scrollTop=bx.current.scrollHeight)},[chat.msgs.length,chat.busy]);
  useEffect(()=>{const e=ta.current;if(e){e.style.height="auto";e.style.height=Math.min(e.scrollHeight,140)+"px"}},[d]);
  const say=m=>{setToast(m);clearTimeout(tm.current);tm.current=setTimeout(()=>setToast(""),3600)};
  const go=q=>{q=q.trim();if(q){chat.send(q);setD("")}};
  const key=e=>{if(e.key==="Enter"&&!e.shiftKey&&!e.nativeEvent.isComposing){e.preventDefault();go(d)}};
  const onFile=e=>{const f=e.target.files[0];if(!f)return;if(f.size>10*1024*1024)say(ex.big);else say(ex.fsel(f.name)+t.fileError);e.target.value=""};
  const cur=chat.convs.find(c=>c.id===chat.activeId);
  const ctxOn=mob()?dr==="ctx":ctx;
  return html`<div class=${"ws"+(ctx?"":" cx")+(entering?" in":"")}>
    <${Sidebar} t=${t} open=${dr==="nav"} chat=${chat} onClose=${()=>setDr(null)} goHome=${goHome} openHelp=${openHelp} openAbout=${openAbout}/>
    <main class="ca">
      <header class="ch">
        <button class="ib mo" onClick=${()=>setDr("nav")} aria-label=${ex.menu}><${Icon} n="menu"/></button>
        <h2>${cur?cur.title:t.assistant}</h2>
        <span class="pv"><span class="pulse"/>${t.online} · ${t.status}</span>
        <${Tools} t=${t} ex=${ex} theme=${theme} toggleTheme=${toggleTheme} toggleLang=${toggleLang}/>
        <button class=${"ib"+(ctxOn?" on":"")} onClick=${()=>mob()?setDr(dr==="ctx"?null:"ctx"):setCtx(!ctx)} aria-label=${ex.panel} aria-pressed=${ctxOn} title=${ex.panel}><${Icon} n="panel"/></button>
      </header>
      <div class="cb" ref=${bx}><div class="inner" aria-live="polite">
        ${!chat.msgs.length?html`<div class="em"><div class="sm-w"><${AIOrb} mini=${true}/></div><h2>${t.hello} ${t.welcome}</h2><p>${t.welcomeText}</p>
          <div class="sg">${[1,2,3,4].map(i=>html`<button key=${i} onClick=${()=>go(t["question"+i])}>${t["question"+i]}</button>`)}</div></div>`
        :chat.msgs.map((m,i)=>html`<${Msg} key=${i} m=${m} t=${t} ex=${ex} onRetry=${chat.retry}/>`)}
        ${chat.busy&&html`<div class="m a"><div class="am"><span class="dots" role="status" aria-label=${t.typing}><i/><i/><i/></span></div></div>`}
      </div></div>
      <div class="cm"><div class="cbx">
        <button class="ib" onClick=${()=>fi.current.click()} aria-label=${ex.attach} title=${ex.attach}><${Icon} n="clip"/></button>
        <input type="file" ref=${fi} hidden onChange=${onFile}/>
        <textarea ref=${ta} rows="1" value=${d} onInput=${e=>setD(e.target.value)} onKeyDown=${key} placeholder=${t.placeholder} aria-label=${t.placeholder}/>
        <button class="sd" disabled=${!d.trim()||chat.busy} onClick=${()=>go(d)} aria-label=${ex.send}><${Icon} n="send" s=${18} cls=${lang==="fa"?"flip":""}/></button>
      </div><div class="ft">${t.disclaimer}</div></div>
    </main>
    <${Panel} t=${t} ex=${ex} lang=${lang} open=${dr==="ctx"} onClose=${()=>setDr(null)} pick=${q=>{chat.send(q);setDr(null)}}/>
    ${dr&&html`<div class="scrim" onClick=${()=>setDr(null)}/>`}
    ${toast&&html`<div class="toast" role="status">${toast}</div>`}
  </div>`;
}

function App(){
  const [stage,setStage]=useState("welcome"),[modal,setModal]=useState(null);
  const [theme,setTheme]=useState(()=>ls.get("facultyTheme","dark")==="light"?"light":"dark");
  const [lang,setLang]=useState(()=>ls.get("facultyLanguage","fa")==="en"?"en":"fa");
  const t=translations[lang],ex=EX[lang],chat=useChat(lang);
  useEffect(()=>{document.documentElement.dataset.theme=theme;ls.set("facultyTheme",theme)},[theme]);
  useEffect(()=>{const h=document.documentElement;h.lang=lang;h.dir=lang==="fa"?"rtl":"ltr";document.title=t.assistant+" · "+t.brand;ls.set("facultyLanguage",lang)},[lang]);
  const toggleTheme=()=>setTheme(x=>x==="dark"?"light":"dark"),toggleLang=()=>setLang(x=>x==="fa"?"en":"fa");
  const enter=q=>{
    if(stage==="leaving")return;
    if(stage==="welcome"){window.__warp=performance.now();setStage("leaving");setTimeout(()=>setStage("chat"),1100)}
    if(typeof q==="string")chat.send(q);
  };
  const common={t,ex,lang,theme,toggleTheme,toggleLang,openHelp:()=>setModal("help"),openAbout:()=>setModal("about")};
  return html`<${React.Fragment}>
    ${stage!=="welcome"&&html`<${ChatWorkspace} ...${common} chat=${chat} entering=${stage==="leaving"} goHome=${()=>setStage("welcome")}/>`}
    ${stage!=="chat"&&html`<${Welcome} ...${common} out=${stage==="leaving"} onEnter=${enter}/>`}
    ${modal==="about"&&html`<${AboutModal} t=${t} onClose=${()=>setModal(null)}/>`}
    ${modal==="help"&&html`<${HelpModal} t=${t} onClose=${()=>setModal(null)}/>`}
  <//>`;
}
ReactDOM.createRoot(document.getElementById("root")).render(html`<${App}/>`);
