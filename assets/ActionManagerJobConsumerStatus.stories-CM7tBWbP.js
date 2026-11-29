import{j as e}from"./jsx-runtime-DFAAy_2V.js";import{c as l}from"./cn-DOIGBiOF.js";import{B as p}from"./Button-CHA6iI3F.js";import{T as u}from"./Tooltip-DRcnShFR.js";import{c as N}from"./createLucideIcon-B_AfoRjS.js";import{C as S}from"./circle-plus-CYouhRyA.js";import{C as T}from"./circle-BMSDTYTK.js";import"./index-Bc2G9s8g.js";/**
 * @license lucide-react v0.454.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const w=N("Radio",[["path",{d:"M4.9 19.1C1 15.2 1 8.8 4.9 4.9",key:"1vaf9d"}],["path",{d:"M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5",key:"u1ii0m"}],["circle",{cx:"12",cy:"12",r:"2",key:"1c9p78"}],["path",{d:"M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5",key:"1j5fej"}],["path",{d:"M19.1 4.9C23 8.8 23 15.1 19.1 19",key:"10b0cb"}]]),d=({jobName:t,jobStatus:A,hasActiveConsumer:y=!1,onViewConfig:o,onCreateConfig:n,showLabel:i=!1,className:c})=>y?e.jsx("div",{className:l("inline-flex items-center gap-2 font-sans",c),children:e.jsx(u,{content:"Active Kafka consumer detected - Click to view configuration",children:e.jsx(p,{variant:"ghost",size:"sm","aria-label":`View Kafka consumer configuration for ${t}`,onClick:m=>{m.stopPropagation(),o==null||o()},icon:e.jsx(w,{className:"w-4 h-4 shrink-0"}),className:"px-1.5 py-1 gap-1.5 text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 dark:hover:text-emerald-300 hover:bg-emerald-50 dark:hover:bg-emerald-950/40 transition-colors cursor-pointer",children:i?e.jsx("span",{className:"text-xs font-medium",children:"Active"}):void 0})})}):A==="ACTIVE"?e.jsx("div",{className:l("inline-flex items-center gap-2 font-sans",c),children:e.jsx(u,{content:"No active Kafka consumer - Click to create notifier",children:e.jsx(p,{variant:"ghost",size:"sm","aria-label":`Create Kafka notifier for ${t}`,onClick:m=>{m.stopPropagation(),n==null||n()},icon:e.jsx(S,{className:"w-4 h-4 shrink-0"}),className:"px-1.5 py-1 gap-1.5 text-amber-600 dark:text-amber-400 hover:text-amber-700 dark:hover:text-amber-300 hover:bg-amber-50 dark:hover:bg-amber-950/40 transition-colors cursor-pointer",children:i?e.jsx("span",{className:"text-xs font-medium",children:"Configure"}):void 0})})}):e.jsx("div",{className:l("inline-flex items-center gap-2 font-sans",c),children:e.jsx(u,{content:"No active Kafka consumer",children:e.jsxs("span",{"aria-label":`No active Kafka consumer for ${t}`,className:"inline-flex items-center gap-1.5 text-secondary-400 dark:text-secondary-500",children:[e.jsx(T,{className:"w-4 h-4 shrink-0"}),i&&e.jsx("span",{className:"text-xs font-medium",children:"Inactive"})]})})});d.displayName="ActionManagerJobConsumerStatus";d.__docgenInfo={description:"",methods:[],displayName:"ActionManagerJobConsumerStatus",props:{jobName:{required:!0,tsType:{name:"string"},description:""},jobStatus:{required:!0,tsType:{name:"string"},description:""},hasActiveConsumer:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},onViewConfig:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},onCreateConfig:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},showLabel:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},className:{required:!1,tsType:{name:"string"},description:""}}};const P={title:"Organisms/ActionManagerJobConsumerStatus",component:d,tags:["autodocs"]},a={args:{jobName:"lazada-price-poller",jobStatus:"ACTIVE",hasActiveConsumer:!0,showLabel:!0,onViewConfig:()=>{}}},r={args:{jobName:"hasaki-deal-scraper",jobStatus:"ACTIVE",hasActiveConsumer:!1,showLabel:!0,onCreateConfig:()=>{}}},s={args:{jobName:"paused-job",jobStatus:"PAUSED",hasActiveConsumer:!1,showLabel:!0}};var f,h,b;a.parameters={...a.parameters,docs:{...(f=a.parameters)==null?void 0:f.docs,source:{originalSource:`{
  args: {
    jobName: 'lazada-price-poller',
    jobStatus: 'ACTIVE',
    hasActiveConsumer: true,
    showLabel: true,
    onViewConfig: () => {}
  }
}`,...(b=(h=a.parameters)==null?void 0:h.docs)==null?void 0:b.source}}};var g,v,x;r.parameters={...r.parameters,docs:{...(g=r.parameters)==null?void 0:g.docs,source:{originalSource:`{
  args: {
    jobName: 'hasaki-deal-scraper',
    jobStatus: 'ACTIVE',
    hasActiveConsumer: false,
    showLabel: true,
    onCreateConfig: () => {}
  }
}`,...(x=(v=r.parameters)==null?void 0:v.docs)==null?void 0:x.source}}};var j,C,k;s.parameters={...s.parameters,docs:{...(j=s.parameters)==null?void 0:j.docs,source:{originalSource:`{
  args: {
    jobName: 'paused-job',
    jobStatus: 'PAUSED',
    hasActiveConsumer: false,
    showLabel: true
  }
}`,...(k=(C=s.parameters)==null?void 0:C.docs)==null?void 0:k.source}}};const z=["ActiveConsumer","MissingConsumerActiveJob","InactiveJob"];export{a as ActiveConsumer,s as InactiveJob,r as MissingConsumerActiveJob,z as __namedExportsOrder,P as default};
