import{j as W}from"./jsx-runtime-DFAAy_2V.js";import{I as C}from"./ImageViewer-DFXH3esM.js";import"./index-Bc2G9s8g.js";import"./x-DiakLl4d.js";import"./createLucideIcon-B_AfoRjS.js";const M=`data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="800" height="500"><rect width="800" height="500" fill="#e0f2fe"/><circle cx="400" cy="250" r="160" fill="#0284c7"/></svg>')}`,k={title:"Molecules/ImageViewer",component:C,parameters:{layout:"centered"},args:{src:M,alt:"Blue circle",className:"max-h-48 max-w-full rounded object-contain"}},a={render:t=>W.jsx(C,{...t})},r={args:{src:`data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="300" height="700"><rect width="300" height="700" fill="#dcfce7"/><rect x="50" y="100" width="200" height="500" fill="#16a34a"/></svg>')}`,alt:"Tall green rectangle"}},i={args:{src:`data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="250"><rect width="1000" height="250" fill="#fef3c7"/><rect x="100" y="50" width="800" height="150" fill="#d97706"/></svg>')}`,alt:"Wide orange rectangle"}},s={args:{src:`data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="2400" height="1600"><rect width="2400" height="1600" fill="#fce7f3"/><circle cx="1200" cy="800" r="600" fill="#db2777"/></svg>')}`,alt:"Large pink circle"}},g={args:{src:`data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="100" height="60"><rect width="100" height="60" fill="#e0f2fe"/><circle cx="50" cy="30" r="20" fill="#0284c7"/></svg>')}`},play:async({canvasElement:t})=>{const c=t.querySelector("button");if(!c)throw new Error("Image preview trigger is missing");c.click();const e=t.querySelector("dialog img");if(!(e instanceof HTMLImageElement))throw new Error("Preview image is missing");await e.decode();const o=e.getBoundingClientRect(),E=Math.min(o.width/e.naturalWidth,o.height/e.naturalHeight),R=Math.min((Math.min(window.innerWidth*.9,1024)-32)/e.naturalWidth,window.innerHeight*.8/e.naturalHeight);if(getComputedStyle(e).objectFit!=="contain"||E<R*.95)throw new Error("Small image does not fill the available preview area")}};var n,l,m;a.parameters={...a.parameters,docs:{...(n=a.parameters)==null?void 0:n.docs,source:{originalSource:`{
  render: args => <ImageViewer {...args} />
}`,...(m=(l=a.parameters)==null?void 0:l.docs)==null?void 0:m.source}}};var h,d,w;r.parameters={...r.parameters,docs:{...(h=r.parameters)==null?void 0:h.docs,source:{originalSource:`{
  args: {
    src: \`data:image/svg+xml,\${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="300" height="700"><rect width="300" height="700" fill="#dcfce7"/><rect x="50" y="100" width="200" height="500" fill="#16a34a"/></svg>')}\`,
    alt: 'Tall green rectangle'
  }
}`,...(w=(d=r.parameters)==null?void 0:d.docs)==null?void 0:w.source}}};var p,f,u;i.parameters={...i.parameters,docs:{...(p=i.parameters)==null?void 0:p.docs,source:{originalSource:`{
  args: {
    src: \`data:image/svg+xml,\${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="250"><rect width="1000" height="250" fill="#fef3c7"/><rect x="100" y="50" width="800" height="150" fill="#d97706"/></svg>')}\`,
    alt: 'Wide orange rectangle'
  }
}`,...(u=(f=i.parameters)==null?void 0:f.docs)==null?void 0:u.source}}};var v,x,I;s.parameters={...s.parameters,docs:{...(v=s.parameters)==null?void 0:v.docs,source:{originalSource:`{
  args: {
    src: \`data:image/svg+xml,\${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="2400" height="1600"><rect width="2400" height="1600" fill="#fce7f3"/><circle cx="1200" cy="800" r="600" fill="#db2777"/></svg>')}\`,
    alt: 'Large pink circle'
  }
}`,...(I=(x=s.parameters)==null?void 0:x.docs)==null?void 0:I.source}}};var S,y,b;g.parameters={...g.parameters,docs:{...(S=g.parameters)==null?void 0:S.docs,source:{originalSource:`{
  args: {
    src: \`data:image/svg+xml,\${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="100" height="60"><rect width="100" height="60" fill="#e0f2fe"/><circle cx="50" cy="30" r="20" fill="#0284c7"/></svg>')}\`
  },
  play: async ({
    canvasElement
  }) => {
    const trigger = canvasElement.querySelector('button');
    if (!trigger) throw new Error('Image preview trigger is missing');
    trigger.click();
    const image = canvasElement.querySelector('dialog img');
    if (!(image instanceof HTMLImageElement)) throw new Error('Preview image is missing');
    await image.decode();
    const bounds = image.getBoundingClientRect();
    const actualScale = Math.min(bounds.width / image.naturalWidth, bounds.height / image.naturalHeight);
    const expectedScale = Math.min((Math.min(window.innerWidth * 0.9, 1024) - 32) / image.naturalWidth, window.innerHeight * 0.8 / image.naturalHeight);
    if (getComputedStyle(image).objectFit !== 'contain' || actualScale < expectedScale * 0.95) {
      throw new Error('Small image does not fill the available preview area');
    }
  }
}`,...(b=(y=g.parameters)==null?void 0:y.docs)==null?void 0:b.source}}};const q=["Default","Portrait","WideLandscape","LargeImage","SmallImage"];export{a as Default,s as LargeImage,r as Portrait,g as SmallImage,i as WideLandscape,q as __namedExportsOrder,k as default};
