import { asset } from "./assets"

export const introBootScript = `(()=>{
  const base=${JSON.stringify(process.env.NEXT_PUBLIC_BASE_PATH || "")};
  const route=location.pathname.replace(/\\/$/,'');
  if(route!==base&&route!==base+'/en')return;
  if(location.hash&&location.hash!=='#home')return;
  const root=document.documentElement;
  root.classList.add('intro-pending','intro-running');root.dataset.introBoot='pending';
  const expiry=setTimeout(()=>{
    root.dataset.introBoot='expired';root.classList.remove('intro-pending','intro-running');
    const stage=document.getElementById('intro-stage');if(stage)stage.hidden=true;
    const content=document.getElementById('site-content');if(content)content.inert=false;
  },12000);
  window.addEventListener('nv:intro-started',()=>clearTimeout(expiry),{once:true});
})();`

export const introBootCss = `
html.intro-pending,html.intro-pending body{background:#160308;height:100%;overflow:hidden!important}
html.intro-pending #site-content{visibility:hidden!important}
html.intro-pending #intro-stage{display:block!important;position:fixed;inset:0;z-index:10000;width:100%;height:100dvh;overflow:hidden;background:#160308}
html.intro-pending #loader{display:grid;place-items:center;position:absolute;inset:0;background:#160308 url('${asset('/assets/intro/midnight-burgundy.opt.webp')}') center/cover no-repeat}
html.intro-pending #curtain{position:absolute;inset:0;visibility:hidden;opacity:0}
html.intro-pending #whistle-fallback{visibility:hidden}
html.intro-pending #load-status{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
`
