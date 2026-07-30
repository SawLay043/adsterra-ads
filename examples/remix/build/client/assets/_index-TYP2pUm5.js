import{r as s,j as r}from"./jsx-runtime-56DGgGmo.js";var L={"300x250":{key:"a63df507acd2eab9674d17bcafcb2514",width:300,height:250},"160x300":{key:"83f5b4a71b8b75054de5c9410db5ec31",width:160,height:300},"728x90":{key:"608c40ac4f99ec5b1f15de546417ccba",width:728,height:90},"468x60":{key:"c85b776db3a5e6ded7f73f9f205dda69",width:468,height:60},"320x50":{key:"8d6509c38d17a8bb29933c4ef9cd4327",width:320,height:50},"160x600":{key:"b609dd6697e15c82d9600af75401fbcc",width:160,height:600},native:{key:"a03627a5221f2054c614d3cc3e9ab09c",width:"100%",height:"auto"}},g={};function R(e){g={...g,...e}}function z(e){return g[e]}function q(e){const t=typeof e.width=="number"?`${e.width}px`:e.width,i=typeof e.height=="number"?`${e.height}px`:e.height;return`width: ${t}; height: ${i};`}function w(e){const t=typeof e.width=="number"?`${e.width}px`:e.width,i=typeof e.height=="number"?`${e.height}px`:e.height;return`width:${t};height:${i};`}function k(e){return`margin:0;padding:0;overflow:hidden;${w(e)}`}function I({bannerId:e,format:t,provider:i}){return`
<script>
function report(type, reason) {
  window.parent.postMessage({ type, bannerId: '${e}', format: '${t}', provider: '${i}', reason }, '*');
}
var observer = new MutationObserver(function() {
  var body = document.body;
  if (body) {
    var hasAdElement = body.querySelector('iframe') || body.querySelector('a') || body.querySelector('img');
    if (hasAdElement) {
      report('ad-load-success');
      observer.disconnect();
      clearTimeout(timeoutId);
    }
  }
});
observer.observe(document.documentElement, { childList: true, subtree: true });
var timeoutId = setTimeout(function() {
  report('ad-load-error', 'timeout');
  observer.disconnect();
}, 3000);
window.onerror = function(msg) {
  var isSecurityError = msg && msg.indexOf('SecurityError') !== -1;
  var isSandboxError = msg && msg.indexOf('sandboxed') !== -1;
  report('ad-load-error', isSecurityError ? 'security-error' : isSandboxError ? 'sandbox-error' : 'generic-error');
  return true;
};
<\/script>`}function H(e){const{format:t,provider:i,config:n,bannerId:a}=e,o="<script",d="<\/script>";return t==="native"?`
<html style="${w(n)}"><head>${I({bannerId:a,format:t,provider:i})}</head>
<body style="${k(n)}">
${o} async="async" data-cfasync="false" src="https://pl28807911.effectivegatecpm.com/${n.key}/invoke.js">${d}
<div id="container-${n.key}"></div>
</body></html>`:`
<html style="${w(n)}"><head>${I({bannerId:a,format:t,provider:i})}</head>
<body style="${k(n)}">
${o} type="text/javascript">
atOptions = { 'key': '${n.key}', 'format': 'iframe', 'height': ${n.height}, 'width': ${n.width}, 'params': {} };
${d}
${o} type="text/javascript" src="https://www.highperformanceformat.com/${n.key}/invoke.js">${d}
</body></html>`}function N(){return Math.random().toString(36).slice(2,9)}function K(e,t){return t?{...e,key:t}:e}function U(e,t){const i=L[e],n=t||z(e);return K(i,n)}function E({format:e,provider:t="adsterra",className:i,adKey:n,adLabel:a="Advertisement",showAdLabel:o=!0,adLabelPosition:d="top-left",showFallbackPlaceholder:c=!1,fallbackPlaceholderText:b="Test advertisement",onLoad:l,onError:h}){const[v,f]=s.useState(!1),u=s.useRef(null);u.current||(u.current=N());const[y,M]=s.useState(t),[W,S]=s.useState(!1),[x,$]=s.useState(!1);s.useEffect(()=>{f(!0)},[]),s.useEffect(()=>{M(t),S(!1),$(!1)},[t,e,n]);const p=U(e,n),D=s.useMemo(()=>H({format:e,provider:y,config:p,bannerId:u.current}),[e,y,p]);if(s.useEffect(()=>{const A=T=>{const m=T.data;if(!(!m||m.bannerId!==u.current)){if(m.type==="ad-load-success"){S(!0),l==null||l();return}m.type==="ad-load-error"&&($(!0),h==null||h())}};if(typeof window<"u")return window.addEventListener("message",A),()=>window.removeEventListener("message",A)},[l,h]),x&&!c)return null;const O=V(p),j=J(d),B=C(W||x&&c),F={...G(q(p)),overflow:"hidden"};return r.jsxs("div",{className:`${i??""}`.trim(),style:{...O,...B},children:[o&&d.startsWith("top")?r.jsx("span",{style:j,children:a}):null,r.jsx("div",{"data-testid":"ad-banner",style:F,children:x&&c?r.jsx(P,{format:e,text:b}):r.jsx("iframe",{title:"Advertisement",srcDoc:D,width:"100%",height:"100%",frameBorder:0,scrolling:"no",sandbox:"allow-scripts allow-forms allow-same-origin allow-popups allow-modals",style:{display:"block",width:"100%",height:"100%"}})}),o&&d.startsWith("bottom")?r.jsx("span",{style:j,children:a}):null]})}function _({format:e,provider:t="adsterra",className:i,adKey:n,adLabel:a,showAdLabel:o,adLabelPosition:d,showFallbackPlaceholder:c,fallbackPlaceholderText:b,containerClassName:l}){const[h,v]=s.useState(!1),[f,u]=s.useState(!1);if(f&&!c)return null;const y=C(h||f&&!!c);return r.jsx("div",{className:`${l??""}`.trim(),style:y,children:r.jsx(E,{format:e,provider:t,className:i,adKey:n,adLabel:a,showAdLabel:o,adLabelPosition:d,showFallbackPlaceholder:c,fallbackPlaceholderText:b,onLoad:()=>v(!0),onError:()=>u(!0)})})}function G(e){const t=e.match(/width:\s*([^;]+);/),i=e.match(/height:\s*([^;]+);/);return{width:t?t[1]:void 0,height:i?i[1]:void 0,display:"flex",alignItems:"center",justifyContent:"center"}}function V(e){return{display:"inline-flex",flexDirection:"column",alignItems:"flex-start",width:typeof e.width=="number"?`${e.width}px`:e.width}}function J(e){return{fontSize:10,fontWeight:600,letterSpacing:"0.1em",textTransform:"uppercase",opacity:.6,marginBottom:e.startsWith("top")?4:0,marginTop:e.startsWith("bottom")?4:0,textAlign:e.endsWith("left")?"left":e.endsWith("right")?"right":"center",width:"100%"}}function C(e){return e?{opacity:1,transform:"scale(1)"}:{opacity:0,transform:"scale(0.95)",pointerEvents:"none",position:"absolute",width:0,height:0,overflow:"hidden"}}function P({format:e,text:t}){return r.jsxs("div",{role:"img","aria-label":`${t} placeholder`,style:{width:"100%",height:"100%",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:6,boxSizing:"border-box",padding:12,border:"1px dashed currentColor",opacity:.7,background:"transparent",textAlign:"center",fontFamily:'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif'},children:[r.jsx("strong",{style:{fontSize:13,lineHeight:1.2},children:t}),r.jsx("span",{style:{fontSize:11,lineHeight:1.2},children:e})]})}R({"300x250":"a63df507acd2eab9674d17bcafcb2514","728x90":"608c40ac4f99ec5b1f15de546417ccba"});function X(){return r.jsxs("div",{style:{maxWidth:800,margin:"0 auto",display:"flex",flexDirection:"column",gap:24},children:[r.jsx("h1",{children:"Adsterra Ads - Remix SSR Example"}),r.jsxs("section",{children:[r.jsx("h2",{children:"300x250 Ad Banner (SSR Hydration Safe)"}),r.jsx(E,{format:"300x250",adLabel:"Sponsored Ad",showAdLabel:!0,adLabelPosition:"top-left",showFallbackPlaceholder:!0})]}),r.jsxs("section",{children:[r.jsx("h2",{children:"728x90 Ad Container"}),r.jsx(_,{format:"728x90",showAdLabel:!1,showFallbackPlaceholder:!0})]})]})}export{X as default};
