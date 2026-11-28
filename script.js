(() => {
  const gate=document.getElementById("gate"), home=document.getElementById("home");
  document.getElementById("unlockBtn").addEventListener("click",()=>{
    gate.classList.add("hidden");home.classList.remove("hidden");
    updateCounter();setInterval(updateCounter,1000);window.scrollTo(0,0);
  });
  const bn=n=>Math.floor(n).toLocaleString("bn-BD");
  const start=new Date(2026,7,28,0,0,0,0);
  function updateCounter(){
    const elapsed=Math.max(0,Date.now()-start.getTime()), totalSeconds=Math.floor(elapsed/1000);
    const days=Math.floor(totalSeconds/86400),hours=Math.floor(totalSeconds%86400/3600);
    const minutes=Math.floor(totalSeconds%3600/60),seconds=totalSeconds%60;
    document.getElementById("days").textContent=bn(days);
    document.getElementById("hours").textContent=bn(hours).padStart(2,"০");
    document.getElementById("minutes").textContent=bn(minutes).padStart(2,"০");
    document.getElementById("seconds").textContent=bn(seconds).padStart(2,"০");
    document.getElementById("totalMinutes").textContent=bn(Math.floor(totalSeconds/60));
    document.getElementById("totalSeconds").textContent=bn(totalSeconds);
  }
  document.getElementById("hugBtn").addEventListener("click",()=>{
    const hugMessage=document.getElementById("hugMessage");
    hugMessage.replaceChildren();
    const caption=document.createElement("span");
    caption.textContent="একটা অনেক বড়্ট্ট্ট Hug! 🧸💗 দূরে থেকেও অনেক ভালোবাসি!";
    hugMessage.appendChild(caption);
    const gif=document.createElement("img");
    gif.src="https://media.tenor.com/ivlixHuP8r0AAAAj/dudu-dudu-bubu.gif";
    gif.alt="Dudu and Bubu giving a warm hug";
    gif.loading="lazy";
    gif.style.cssText="display:block;width:min(100%,280px);height:auto;margin:12px auto 0;border-radius:18px";
    hugMessage.appendChild(gif);
  });
})();