function X(){const d=document.getElementById("ws-seed-data");if(!d?.dataset.words)return[];try{const n=JSON.parse(d.dataset.words);return Array.isArray(n)?n:[]}catch{return[]}}const U=X();function W(d){const n=String(d||"").trim().toUpperCase().match(/^W\.?(\d+)/);return n?parseInt(n[1],10):0}function F(d,n){if(n&&(n.classList.remove("is-speaking"),n.offsetWidth,n.classList.add("is-speaking"),window.setTimeout(()=>n.classList.remove("is-speaking"),950)),!("speechSynthesis"in window))return;window.speechSynthesis.cancel();const o=d.replace(/-/g,""),g=new SpeechSynthesisUtterance(o);g.lang="de-DE",g.rate=.95,window.speechSynthesis.speak(g)}function V(d,n){const o=W(d);return o>=1&&o<=14?`ws-wave-w${o}`:n&&n.startsWith("w")?`ws-wave-${n}`:"ws-wave-none"}const B=`
    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M3 10v4h4l5 4V6L7 10H3zm13.5 2c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/>
    </svg>
  `;function C(){const d=document.querySelector(".ws-page");if(!d||d.dataset.wsInitialized==="true")return;d.dataset.wsInitialized="true";const n=document.getElementById("ws-word-list"),o=document.getElementById("ws-detail-card"),g=document.getElementById("ws-detail-aside"),S=document.getElementById("ws-mobile-backdrop"),j=document.getElementById("ws-close-sheet-btn"),O=document.getElementById("ws-prev-word-btn"),G=document.getElementById("ws-next-word-btn"),D=document.getElementById("ws-sheet-pos-indicator"),f=document.getElementById("ws-main-heading"),P=document.getElementById("ws-count-badge"),q=document.getElementById("ws-search-input"),b=document.getElementById("ws-wave-select"),H=document.getElementById("ws-wave-dot");if(!n||!o||!f)return;function J(){const dk=document.getElementById("dt-floating-dock-root");window.innerWidth>=1024||(g?.classList.add("is-open"),S?.classList.add("is-open"),document.body.style.overflow="hidden",dk&&(dk.style.display="none"))}function A(){const dk=document.getElementById("dt-floating-dock-root");g?.classList.remove("is-open"),S?.classList.remove("is-open"),document.body.style.overflow="",dk&&(dk.style.display="")}j?.addEventListener("click",A),S?.addEventListener("click",A),window.addEventListener("resize",()=>{window.innerWidth>=1024&&A()});const x=document.querySelector(".ws-case-float"),y=x?.querySelector(".ws-case-btn");x&&y&&!y.dataset.bound&&(y.dataset.bound="true",y.addEventListener("click",e=>{e.stopPropagation(),x.classList.toggle("is-open")}),document.addEventListener("click",e=>{x.contains(e.target)||x.classList.remove("is-open")}));const _sp=new URLSearchParams(window.location.search),k=(_sp.get("level")||"").trim().toUpperCase(),_wq=(_sp.get("wave")||_sp.get("lek")||"").trim(),_wn=parseInt(_wq,10),_pq=(_sp.get("pos")||"").trim(),_fq=(_sp.get("from")||"").trim(),_chapterOnly=_wn>=1&&_wn<=14;let h=k==="A1"||k==="A2"||k==="B1"?k:"A1",$=["Verben","Nomen","Adjektive","Adverbien"].includes(_pq)?_pq:"Verben",w=_chapterOnly?String(_wn):"ALL",L="",r=null,m=!0,u=[];if(b){if(_chapterOnly){Array.from(b.options).forEach(opt=>{if(opt.value!==w){opt.remove()}});b.disabled=!0;b.style.opacity="0.9";b.style.cursor="default"}b.value=w}if($!=="Verben"){document.querySelectorAll("[data-pos]").forEach(s=>s.classList.toggle("is-active",s.dataset.pos===$))}const _resolvedBack=_fq&&_fq.startsWith("/")?_fq:(_chapterOnly?(h==="B1"?"/b1":`/${h.toLowerCase()}/lektion-${_wn}`):"");if(_resolvedBack){const bk=document.getElementById("ws-back-link");if(bk){bk.href=_resolvedBack;const sp=bk.querySelectorAll("span");if(sp[0])sp[0].textContent="Kembali ke Materi";if(sp[1])sp[1].textContent=_chapterOnly?`• ${h} Bab ${_wn}`:`• ${h}`}}document.title=w!=="ALL"?`Kosakata Bab ${w} • ${h} (W${w})`:`Wortschatz ${h} • DeutscheTermin`;const M=document.getElementById("ws-schreibstudio-link"),T=document.getElementById("ws-schreibstudio-label"),GL=document.getElementById("ws-games-link");M&&(M.href=`/schreibstudio/?level=${h}`),T&&(T.textContent=`Schreibstudio ${h}`),GL&&(GL.href=w!=="ALL"?`/games/?level=${h}&wave=${w}`:`/games/?level=${h}`);function z(){const e=U.filter(s=>s.level===h&&s.pos===$);b&&Array.from(b.options).forEach(s=>{if(s.value==="ALL")s.textContent=`Alle Wave (W1–W14) (${e.length})`;else{const a=parseInt(s.value,10),l=e.filter(t=>W(t.code)===a).length;s.textContent=_chapterOnly?`Khusus Bab ${a} (W${a}) • ${l} kata`:`Wave ${a} (W${a}) • ${l}`}}),H&&(H.className=w==="ALL"?"pointer-events-none absolute left-3 w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-zinc-400 transition-transform duration-200 group-hover:scale-125":`pointer-events-none absolute left-3 w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full ws-dot-w${w} transition-transform duration-200 group-hover:scale-125`)}b?.addEventListener("change",()=>{if(_chapterOnly)return;w=b.value||"ALL",m=!0,z(),E()}),q?.addEventListener("input",()=>{L=String(q.value||"").trim().toLowerCase(),m=!1,E()});function K(){let e=U.filter(s=>s.level===h&&s.pos===$);if(w!=="ALL"){const s=parseInt(w,10);e=e.filter(a=>W(a.code)===s)}return L&&(e=e.filter(s=>s.word.toLowerCase().includes(L)||s.meaningId.toLowerCase().includes(L)||s.rule.toLowerCase().includes(L))),e}function R(e){const s=e.split(/\s+\/(?![^<]*>)\s+|\n+/).map(a=>a.trim()).filter(Boolean);return s.length<=1?e:`<div class="space-y-0.5">${s.map(a=>`<div>${a}</div>`).join("")}</div>`}function I(e){const s=e?u.findIndex(i=>i.id===e.id):-1;if(D&&(D.textContent=s>=0?`${s+1} / ${u.length}`:"0 / 0"),!e){o.innerHTML=`
          <div class="ws-detail-animate">
            <p class="text-sm text-zinc-500">Tidak ada kata yang cocok dengan filter ini.</p>
          </div>
        `;return}const a=e.pos==="Nomen",l=R(e.meaningId),t=e.ruleHtml||e.rule,c=R(t),p=e.pos==="Verben"?`
            <div class="ws-tense-grid">
              <div class="ws-tense-box">
                <span class="ws-tense-label">Präsens</span>
                <span class="ws-tense-value">${e.praesens||"-"}</span>
              </div>
              <div class="ws-tense-box">
                <span class="ws-tense-label">Präteritum</span>
                <span class="ws-tense-value">${e.praeteritum||"-"}</span>
              </div>
              <div class="ws-tense-box">
                <span class="ws-tense-label">Perfekt</span>
                <span class="ws-tense-value">${e.perfekt||"-"}</span>
              </div>
            </div>
          `:"";o.innerHTML=`
        <div class="ws-detail-animate">
          <div class="flex items-center justify-between gap-2">
            <h2 class="text-xl sm:text-[26px] font-bold tracking-tight text-zinc-900 flex items-center gap-2">
              <span>${a?e.word:`Infinitiv: ${e.word}`}</span>
              <button type="button" data-speak="${e.word}" aria-label="Dengarkan ${e.word}" class="ws-audio-btn shrink-0">
                ${B}
              </button>
            </h2>
            ${e.code?`<span class="ws-tag-pill shrink-0 ${V(e.code,e.codeStyle)}">${e.code}</span>`:""}
          </div>

          ${p}

          <div class="mt-4 sm:mt-5 rounded-xl border border-zinc-200 bg-zinc-50/60 px-3.5 py-2.5 sm:px-4 sm:py-3 text-sm text-zinc-800">
            <span class="font-semibold">Regel:</span>
            <div class="mt-1 leading-relaxed">${c}</div>
          </div>

          <div class="mt-5 sm:mt-6 space-y-3.5 sm:space-y-4 text-sm">
            <div>
              <p class="font-semibold text-zinc-900">Indonesian meaning:</p>
              <div class="mt-0.5 text-zinc-600 leading-relaxed">${l}</div>
            </div>

            <div>
              <p class="font-semibold text-zinc-900">Example:</p>
              <p class="mt-0.5 text-zinc-600 leading-relaxed">${e.example||"-"}</p>
            </div>

            ${a?"":`
              <div class="pt-0.5">
                <div class="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-500">
                  <span>Notiz</span>
                </div>
                <p class="mt-0.5 text-sm text-zinc-700">${e.note}</p>
              </div>
            `}
          </div>
        </div>
      `,o.querySelectorAll("[data-speak]").forEach(i=>{i.addEventListener("click",v=>{v.stopPropagation(),i.dataset.speak&&F(i.dataset.speak,i)})})}function N(e){if(u.length===0)return;const s=u.findIndex(t=>t.id===r),a=s<0?0:(s+e+u.length)%u.length,l=u[a];l&&(r=l.id,n.querySelectorAll("[data-word-id]").forEach(t=>{t.classList.toggle("is-selected",t.dataset.wordId===r)}),I(l))}O?.addEventListener("click",()=>N(-1)),G?.addEventListener("click",()=>N(1));function E(){const e=w==="ALL"?"":` • Bab ${w} (W${w})`,s=w!=="ALL"?`Kosakata ${h}${e} - ${$}`:`Wortschatz ${h} - ${$}`;f.textContent!==s&&(f.textContent=s,f.classList.remove("is-changing"),f.offsetWidth,f.classList.add("is-changing")),z();const a=K();if(u=a,P&&(P.textContent=`${a.length} Wörter`),a.some(t=>t.id===r)||(r=a[0]?.id??null),a.length===0){n.innerHTML=`
          <div class="ws-detail-animate rounded-2xl border border-dashed border-zinc-300 bg-white p-8 text-center text-sm text-zinc-500">
            Kosakata tidak ditemukan. Coba ubah kata kunci pencarian, Wave, atau jenis kata.
          </div>
        `,I(void 0),m=!1;return}n.innerHTML=a.map((t,c)=>{const p=t.id===r,i=t.code?`<span class="ws-tag-pill ${V(t.code,t.codeStyle)}">${t.code}</span>`:"",v=m&&c<22?"is-entering":"",Q=m&&c<22?`style="animation-delay: ${c*22}ms;"`:"",_=String(t.meaningId||"").split(/\s+\/\s+|\r?\n/)[0]||"";return`
            <div
              role="button"
              tabindex="0"
              data-word-id="${t.id}"
              class="ws-word-row ${v} ${p?"is-selected":""}"
              ${Q}
            >
              <div class="ws-row-top lg:hidden">
                <span class="ws-badge-slot shrink-0">${i}</span>
                <button
                  type="button"
                  data-speak="${t.word}"
                  aria-label="Ucapkan ${t.word}"
                  class="ws-audio-btn !w-7 !h-7 shrink-0"
                >
                  ${B}
                </button>
              </div>
              <div class="ws-row-body flex items-center gap-2.5 sm:gap-3 min-w-0 lg:pr-2">
                <span class="ws-badge-slot hidden lg:inline-flex shrink-0">${i}</span>
                <div class="min-w-0 w-full">
                  <div class="text-[14px] sm:text-[15px] font-bold lg:font-medium text-zinc-900 truncate">${t.word}</div>
                  <div class="lg:hidden mt-0.5 text-[11.5px] leading-snug text-zinc-500 line-clamp-2">${_}</div>
                </div>
              </div>
              <div class="hidden lg:flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  data-speak="${t.word}"
                  aria-label="Ucapkan ${t.word}"
                  class="ws-audio-btn"
                >
                  ${B}
                </button>
              </div>
            </div>
          `}).join(""),m=!1,n.querySelectorAll("[data-word-id]").forEach(t=>{const c=()=>{r=t.dataset.wordId||null,n.querySelectorAll("[data-word-id]").forEach(v=>{v.classList.toggle("is-selected",v.dataset.wordId===r)});const i=a.find(v=>v.id===r);I(i),J()};t.addEventListener("click",c),t.addEventListener("keydown",p=>{(p.key==="Enter"||p.key===" ")&&(p.preventDefault(),c())})}),n.querySelectorAll("[data-speak]").forEach(t=>{t.addEventListener("click",c=>{c.stopPropagation(),t.dataset.speak&&F(t.dataset.speak,t)})});const l=a.find(t=>t.id===r);I(l)}document.querySelectorAll("[data-pos]").forEach(e=>{e.addEventListener("click",()=>{$=e.dataset.pos||"Verben",m=!0,document.querySelectorAll("[data-pos]").forEach(s=>s.classList.remove("is-active")),e.classList.add("is-active"),E()})}),z(),E()}document.addEventListener("DOMContentLoaded",C);document.addEventListener("astro:page-load",C);C();
