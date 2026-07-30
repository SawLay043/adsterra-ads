import{r as s,j as r}from"./jsx-runtime-56DGgGmo.js";var B={"300x250":{key:"a63df507acd2eab9674d17bcafcb2514",width:300,height:250},"160x300":{key:"83f5b4a71b8b75054de5c9410db5ec31",width:160,height:300},"728x90":{key:"608c40ac4f99ec5b1f15de546417ccba",width:728,height:90},"468x60":{key:"c85b776db3a5e6ded7f73f9f205dda69",width:468,height:60},"320x50":{key:"8d6509c38d17a8bb29933c4ef9cd4327",width:320,height:50},"160x600":{key:"b609dd6697e15c82d9600af75401fbcc",width:160,height:600},native:{key:"a03627a5221f2054c614d3cc3e9ab09c",width:"100%",height:"auto"}},m={};function T(e){m={...m,...e}}function R(e){return m[e]}function z(e){const t=typeof e.width=="number"?`${e.width}px`:e.width,i=typeof e.height=="number"?`${e.height}px`:e.height;return`width: ${t}; height: ${i};`}function b(e){const t=typeof e.width=="number"?`${e.width}px`:e.width,i=typeof e.height=="number"?`${e.height}px`:e.height;return`width:${t};height:${i};`}function A(e){return`margin:0;padding:0;overflow:hidden;${b(e)}`}function k({bannerId:e,format:t,provider:i}){return`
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
<\/script>`}function q(e){const{format:t,provider:i,config:n,bannerId:d}=e,o="<script",a="<\/script>";return t==="native"?`
<html style="${b(n)}"><head>${k({bannerId:d,format:t,provider:i})}</head>
<body style="${A(n)}">
${o} async="async" data-cfasync="false" src="https://pl28807911.effectivegatecpm.com/${n.key}/invoke.js" onerror="report('ad-load-error', 'script-error')">${a}
<div id="container-${n.key}"></div>
</body></html>`:`
<html style="${b(n)}"><head>${k({bannerId:d,format:t,provider:i})}</head>
<body style="${A(n)}">
${o} type="text/javascript">
atOptions = { 'key': '${n.key}', 'format': 'iframe', 'height': ${n.height}, 'width': ${n.width}, 'params': {} };
${a}
${o} type="text/javascript" src="https://www.highperformanceformat.com/${n.key}/invoke.js" onerror="report('ad-load-error', 'script-error')">${a}
</body></html>`}function H(){return Math.random().toString(36).slice(2,9)}function N(e,t){return t?{...e,key:t}:e}function K(e,t){const i=B[e],n=t||R(e);return N(i,n)}function I({format:e,provider:t="adsterra",className:i,adKey:n,adLabel:d="Advertisement",showAdLabel:o=!0,adLabelPosition:a="top-left",showFallbackPlaceholder:h=!1,fallbackPlaceholderText:p="Test advertisement",onLoad:c,onError:l}){const[x,E]=s.useState(!1),u=s.useRef(null);u.current||(u.current=H());const[g,C]=s.useState(t),[J,w]=s.useState(!1),[v,S]=s.useState(!1);s.useEffect(()=>{E(!0)},[]),s.useEffect(()=>{C(t),w(!1),S(!1)},[t,e,n]);const f=K(e,n),F=s.useMemo(()=>q({format:e,provider:g,config:f,bannerId:u.current}),[e,g,f]);if(s.useEffect(()=>{const j=O=>{const y=O.data;if(!(!y||y.bannerId!==u.current)){if(y.type==="ad-load-success"){w(!0),c==null||c();return}y.type==="ad-load-error"&&(S(!0),l==null||l())}};if(typeof window<"u")return window.addEventListener("message",j),()=>window.removeEventListener("message",j)},[c,l]),v&&!h)return null;const M=U(f),$=_(a),W=G(),D={...P(z(f)),overflow:"hidden"};return r.jsxs("div",{className:`${i??""}`.trim(),style:{...M,...W},children:[o&&a.startsWith("top")?r.jsx("span",{style:$,children:d}):null,r.jsx("div",{"data-testid":"ad-banner",style:D,children:v&&h?r.jsx(V,{format:e,text:p}):r.jsx("iframe",{title:"Advertisement",srcDoc:F,width:"100%",height:"100%",frameBorder:0,scrolling:"no",sandbox:"allow-scripts allow-forms allow-same-origin allow-popups allow-modals",style:{display:"block",width:"100%",height:"100%"}})}),o&&a.startsWith("bottom")?r.jsx("span",{style:$,children:d}):null]})}function L({format:e,provider:t="adsterra",className:i,adKey:n,adLabel:d,showAdLabel:o,adLabelPosition:a,showFallbackPlaceholder:h,fallbackPlaceholderText:p,containerClassName:c}){const[l,x]=s.useState(!1);return l&&!h?null:r.jsx("div",{className:`${c??""}`.trim(),children:r.jsx(I,{format:e,provider:t,className:i,adKey:n,adLabel:d,showAdLabel:o,adLabelPosition:a,showFallbackPlaceholder:h,fallbackPlaceholderText:p,onError:()=>x(!0)})})}function P(e){const t=e.match(/width:\s*([^;]+);/),i=e.match(/height:\s*([^;]+);/);return{width:t?t[1]:void 0,height:i?i[1]:void 0,display:"flex",alignItems:"center",justifyContent:"center"}}function U(e){return{display:"inline-flex",flexDirection:"column",alignItems:"flex-start",width:typeof e.width=="number"?`${e.width}px`:e.width}}function _(e){return{fontSize:10,fontWeight:600,letterSpacing:"0.1em",textTransform:"uppercase",opacity:.6,marginBottom:e.startsWith("top")?4:0,marginTop:e.startsWith("bottom")?4:0,textAlign:e.endsWith("left")?"left":e.endsWith("right")?"right":"center",width:"100%"}}function G(){return{opacity:1,transform:"scale(1)"}}function V({format:e,text:t}){return r.jsxs("div",{role:"img","aria-label":`${t} placeholder`,style:{width:"100%",height:"100%",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:6,boxSizing:"border-box",padding:12,border:"1px dashed currentColor",opacity:.7,background:"transparent",textAlign:"center",fontFamily:'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif'},children:[r.jsx("strong",{style:{fontSize:13,lineHeight:1.2},children:t}),r.jsx("span",{style:{fontSize:11,lineHeight:1.2},children:e})]})}T({"300x250":"a63df507acd2eab9674d17bcafcb2514","728x90":"608c40ac4f99ec5b1f15de546417ccba"});function X(){return r.jsxs("div",{style:{maxWidth:800,margin:"0 auto",display:"flex",flexDirection:"column",gap:24},children:[r.jsx("h1",{children:"Adsterra Ads - Remix SSR Example"}),r.jsxs("section",{children:[r.jsx("h2",{children:"300x250 Ad Banner (SSR Hydration Safe)"}),r.jsx(I,{format:"300x250",adLabel:"Sponsored Ad",showAdLabel:!0,adLabelPosition:"top-left",showFallbackPlaceholder:!0})]}),r.jsxs("section",{children:[r.jsx("h2",{children:"728x90 Ad Container"}),r.jsx(L,{format:"728x90",showAdLabel:!1,showFallbackPlaceholder:!0})]})]})}export{X as default};
