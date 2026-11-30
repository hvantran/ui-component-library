import{T as g}from"./TextTruncate-DodaOre3.js";import"./jsx-runtime-DFAAy_2V.js";import"./index-Bc2G9s8g.js";import"./Tooltip-DRcnShFR.js";import"./cn-DOIGBiOF.js";const T={title:"Molecules/TextTruncate",component:g,parameters:{layout:"centered"},tags:["autodocs"],argTypes:{maxLength:{control:"number"},tooltipVisible:{control:"boolean"}}},t={args:{text:"A very long identifier or commit SHA that needs to be truncated for UI presentation",maxLength:24}},e={args:{text:"Short string",maxLength:24}},o={args:{text:"A long string without tooltip display on hover",maxLength:20,tooltipVisible:!1}};var r,a,n;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
  args: {
    text: 'A very long identifier or commit SHA that needs to be truncated for UI presentation',
    maxLength: 24
  }
}`,...(n=(a=t.parameters)==null?void 0:a.docs)==null?void 0:n.source}}};var s,i,c;e.parameters={...e.parameters,docs:{...(s=e.parameters)==null?void 0:s.docs,source:{originalSource:`{
  args: {
    text: 'Short string',
    maxLength: 24
  }
}`,...(c=(i=e.parameters)==null?void 0:i.docs)==null?void 0:c.source}}};var m,p,l;o.parameters={...o.parameters,docs:{...(m=o.parameters)==null?void 0:m.docs,source:{originalSource:`{
  args: {
    text: 'A long string without tooltip display on hover',
    maxLength: 20,
    tooltipVisible: false
  }
}`,...(l=(p=o.parameters)==null?void 0:p.docs)==null?void 0:l.source}}};const S=["Default","ShortText","WithoutTooltip"];export{t as Default,e as ShortText,o as WithoutTooltip,S as __namedExportsOrder,T as default};
