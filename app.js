(() => {
  "use strict";
  const PREFIX = "ㅤㅤㅤ", SUFFIX = "ㅤ 07";
  const smallCaps = {a:"ᴀ",b:"ʙ",c:"ᴄ",d:"ᴅ",e:"ᴇ",f:"ꜰ",g:"ɢ",h:"ʜ",i:"ɪ",j:"ᴊ",k:"ᴋ",l:"ʟ",m:"ᴍ",n:"ɴ",o:"ᴏ",p:"ᴘ",q:"ǫ",r:"ʀ",s:"ꜱ",t:"ᴛ",u:"ᴜ",v:"ᴠ",w:"ᴡ",x:"x",y:"ʏ",z:"ᴢ"};
  const $ = id => document.getElementById(id);
  const loader=$("loader"), app=$("app"), input=$("playerName"), result=$("resultText"), area=$("resultArea");
  let tag="";
  function convert(text){return Array.from(text.trim()).map(ch=>smallCaps[ch.toLowerCase()]||ch).join("");}
  function updateCount(){$("charCount").textContent=`${input.value.length} / 20`;}
  function generate(){
    const name=input.value.trim().replace(/\s+/g," ");
    if(!name){$("resultState").textContent="NAME REQUIRED";$("resultMessage").textContent="ENTER YOUR PLAYER NAME FIRST";input.focus();return;}
    tag=PREFIX+convert(name)+SUFFIX;result.textContent=tag;area.classList.add("has-result");
    $("resultState").textContent="IDENTITY CREATED";$("resultMessage").textContent="YOUR TAG IS READY TO COPY";
  }
  async function copy(){
    if(!tag){$("resultState").textContent="NOTHING TO COPY";$("resultMessage").textContent="GENERATE A TAG FIRST";return;}
    try{
      if(navigator.clipboard&&window.isSecureContext) await navigator.clipboard.writeText(tag);
      else {const el=document.createElement("textarea");el.value=tag;el.style.position="fixed";el.style.opacity="0";document.body.appendChild(el);el.select();const ok=document.execCommand("copy");el.remove();if(!ok)throw Error("Copy failed");}
      $("resultState").textContent="COPIED";$("resultMessage").textContent="TAG COPIED — READY TO USE";
    }catch{$("resultState").textContent="COPY UNAVAILABLE";$("resultMessage").textContent="SELECT THE TAG AND COPY IT MANUALLY";}
  }
  function reset(){input.value="";tag="";result.textContent=PREFIX+"ᴀᴄᴄᴜꜱᴇᴅ"+SUFFIX;area.classList.remove("has-result");$("resultState").textContent="AWAITING INPUT";$("resultMessage").textContent="YOUR TAG WILL APPEAR HERE";updateCount();input.focus();}
  $("generateBtn").addEventListener("click",generate);$("copyBtn").addEventListener("click",copy);$("clearBtn").addEventListener("click",reset);
  input.addEventListener("input",updateCount);input.addEventListener("keydown",e=>{if(e.key==="Enter")generate();});
  const start=performance.now(),duration=3000;
  const timer=setInterval(()=>{const elapsed=performance.now()-start,p=Math.min(100,Math.floor(elapsed/duration*100));$("loadPercent").textContent=String(p).padStart(2,"0")+"%";if(elapsed>=duration){clearInterval(timer);loader.classList.add("hide");app.classList.add("visible");app.setAttribute("aria-hidden","false");setTimeout(()=>input.focus({preventScroll:true}),700);}},30);
  updateCount();
})();
