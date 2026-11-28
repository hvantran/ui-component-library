import{j as e}from"./jsx-runtime-DFAAy_2V.js";import{c as u}from"./cn-DOIGBiOF.js";import{T as l}from"./Tooltip-DRcnShFR.js";import{c as k}from"./createLucideIcon-B_AfoRjS.js";import{C as N}from"./circle-plus-CYouhRyA.js";import{C as S}from"./circle-BMSDTYTK.js";import"./index-Bc2G9s8g.js";/**
 * @license lucide-react v0.454.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const T=k("Radio",[["path",{d:"M4.9 19.1C1 15.2 1 8.8 4.9 4.9",key:"1vaf9d"}],["path",{d:"M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5",key:"u1ii0m"}],["circle",{cx:"12",cy:"12",r:"2",key:"1c9p78"}],["path",{d:"M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5",key:"1j5fej"}],["path",{d:"M19.1 4.9C23 8.8 23 15.1 19.1 19",key:"10b0cb"}]]),p=({jobName:r,jobStatus:y,hasActiveConsumer:A=!1,onViewConfig:n,onCreateConfig:o,showLabel:i=!1,className:c})=>A?e.jsx("div",{className:u("inline-flex items-center gap-2 font-sans",c),children:e.jsx(l,{content:"Active Kafka consumer detected - Click to view configuration",children:e.jsxs("button",{type:"button","aria-label":`View Kafka consumer configuration for ${r}`,onClick:m=>{m.stopPropagation(),n==null||n()},className:"inline-flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400 hover:opacity-80 transition-opacity cursor-pointer",children:[e.jsx(T,{className:"w-4 h-4 shrink-0"}),i&&e.jsx("span",{className:"text-xs font-medium",children:"Active"})]})})}):y==="ACTIVE"?e.jsx("div",{className:u("inline-flex items-center gap-2 font-sans",c),children:e.jsx(l,{content:"No active Kafka consumer - Click to create notifier",children:e.jsxs("button",{type:"button","aria-label":`Create Kafka notifier for ${r}`,onClick:m=>{m.stopPropagation(),o==null||o()},className:"inline-flex items-center gap-1.5 text-amber-600 dark:text-amber-400 hover:opacity-80 transition-opacity cursor-pointer",children:[e.jsx(N,{className:"w-4 h-4 shrink-0"}),i&&e.jsx("span",{className:"text-xs font-medium",children:"Configure"})]})})}):e.jsx("div",{className:u("inline-flex items-center gap-2 font-sans",c),children:e.jsx(l,{content:"No active Kafka consumer",children:e.jsxs("span",{"aria-label":`No active Kafka consumer for ${r}`,className:"inline-flex items-center gap-1.5 text-secondary-400 dark:text-secondary-500",children:[e.jsx(S,{className:"w-4 h-4 shrink-0"}),i&&e.jsx("span",{className:"text-xs font-medium",children:"Inactive"})]})})});p.displayName="ActionManagerJobConsumerStatus";p.__docgenInfo={description:"",methods:[],displayName:"ActionManagerJobConsumerStatus",props:{jobName:{required:!0,tsType:{name:"string"},description:""},jobStatus:{required:!0,tsType:{name:"string"},description:""},hasActiveConsumer:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},onViewConfig:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},onCreateConfig:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},showLabel:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},className:{required:!1,tsType:{name:"string"},description:""}}};const K={title:"Organisms/ActionManagerJobConsumerStatus",component:p,tags:["autodocs"]},a={args:{jobName:"lazada-price-poller",jobStatus:"ACTIVE",hasActiveConsumer:!0,showLabel:!0,onViewConfig:()=>{}}},s={args:{jobName:"hasaki-deal-scraper",jobStatus:"ACTIVE",hasActiveConsumer:!1,showLabel:!0,onCreateConfig:()=>{}}},t={args:{jobName:"paused-job",jobStatus:"PAUSED",hasActiveConsumer:!1,showLabel:!0}};var d,f,b;a.parameters={...a.parameters,docs:{...(d=a.parameters)==null?void 0:d.docs,source:{originalSource:`{
  args: {
    jobName: 'lazada-price-poller',
    jobStatus: 'ACTIVE',
    hasActiveConsumer: true,
    showLabel: true,
    onViewConfig: () => {}
  }
}`,...(b=(f=a.parameters)==null?void 0:f.docs)==null?void 0:b.source}}};var h,x,g;s.parameters={...s.parameters,docs:{...(h=s.parameters)==null?void 0:h.docs,source:{originalSource:`{
  args: {
    jobName: 'hasaki-deal-scraper',
    jobStatus: 'ACTIVE',
    hasActiveConsumer: false,
    showLabel: true,
    onCreateConfig: () => {}
  }
}`,...(g=(x=s.parameters)==null?void 0:x.docs)==null?void 0:g.source}}};var j,v,C;t.parameters={...t.parameters,docs:{...(j=t.parameters)==null?void 0:j.docs,source:{originalSource:`{
  args: {
    jobName: 'paused-job',
    jobStatus: 'PAUSED',
    hasActiveConsumer: false,
    showLabel: true
  }
}`,...(C=(v=t.parameters)==null?void 0:v.docs)==null?void 0:C.source}}};const L=["ActiveConsumer","MissingConsumerActiveJob","InactiveJob"];export{a as ActiveConsumer,t as InactiveJob,s as MissingConsumerActiveJob,L as __namedExportsOrder,K as default};
