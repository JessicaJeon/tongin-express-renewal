/**
 * .reveal 등장 처리 — HTML 이 읽히자마자 실행되는 작은 인라인 스크립트 (원본 revealIO 와 같은 기준).
 * - IntersectionObserver threshold .12 · rootMargin 0 0 -40px 0, 한 번 보이면 data-in 을 붙이고 관찰 종료
 * - 페이지 이동 등으로 새로 생긴 .reveal 은 MutationObserver 로 이어서 관찰
 * - IntersectionObserver 가 없으면 바로 모두 표시 · prefers-reduced-motion 은 CSS 에서 즉시 표시
 */
const CODE = `(()=>{var s='.reveal:not([data-in])',show=function(e){e.setAttribute('data-in','')};
if(!('IntersectionObserver'in window)){document.querySelectorAll('.reveal').forEach(show);return}
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){show(e.target);io.unobserve(e.target)}})},{threshold:.12,rootMargin:'0px 0px -40px 0px'});
var seen=new WeakSet(),scan=function(){document.querySelectorAll(s).forEach(function(e){if(!seen.has(e)){seen.add(e);io.observe(e)}})},q=0;
scan();new MutationObserver(function(){if(!q){q=1;requestAnimationFrame(function(){q=0;scan()})}}).observe(document.body,{childList:true,subtree:true})})()`;

export default function RevealScript() {
  return <script dangerouslySetInnerHTML={{ __html: CODE }} />;
}
