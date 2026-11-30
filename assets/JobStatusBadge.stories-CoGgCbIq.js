import{j as s}from"./jsx-runtime-DFAAy_2V.js";import{J as t}from"./JobStatusBadge-Dxij4o6k.js";import"./index-Bc2G9s8g.js";import"./cn-DOIGBiOF.js";import"./Tooltip-DRcnShFR.js";import"./createLucideIcon-B_AfoRjS.js";import"./clock-CNNG55KQ.js";import"./circle-alert-26rSYgxk.js";import"./circle-check-C1tGLS6g.js";const B={title:"Molecules/JobStatusBadge",component:t,parameters:{layout:"centered"},tags:["autodocs"]},a={args:{status:"SUCCESS"}},e={render:()=>s.jsxs("div",{className:"flex flex-wrap gap-3 items-center",children:[s.jsx(t,{status:"SUCCESS"}),s.jsx(t,{status:"RUNNING"}),s.jsx(t,{status:"PROCESSING"}),s.jsx(t,{status:"PENDING"}),s.jsx(t,{status:"FAILED"}),s.jsx(t,{status:"FAILURE"}),s.jsx(t,{status:"CANCELLED"})]})},r={render:()=>s.jsxs("div",{className:"flex items-center gap-3",children:[s.jsx(t,{status:"RUNNING",size:"sm"}),s.jsx(t,{status:"RUNNING",size:"md"}),s.jsx(t,{status:"RUNNING",size:"lg"})]})},o={render:()=>s.jsxs("div",{className:"flex items-center gap-3",children:[s.jsx(t,{status:"SUCCESS",showLabel:!1}),s.jsx(t,{status:"RUNNING",showLabel:!1}),s.jsx(t,{status:"PENDING",showLabel:!1}),s.jsx(t,{status:"FAILED",showLabel:!1}),s.jsx(t,{status:"CANCELLED",showLabel:!1})]})};var u,n,l;a.parameters={...a.parameters,docs:{...(u=a.parameters)==null?void 0:u.docs,source:{originalSource:`{
  args: {
    status: 'SUCCESS'
  }
}`,...(l=(n=a.parameters)==null?void 0:n.docs)==null?void 0:l.source}}};var d,c,N;e.parameters={...e.parameters,docs:{...(d=e.parameters)==null?void 0:d.docs,source:{originalSource:`{
  render: () => <div className="flex flex-wrap gap-3 items-center">
      <JobStatusBadge status="SUCCESS" />
      <JobStatusBadge status="RUNNING" />
      <JobStatusBadge status="PROCESSING" />
      <JobStatusBadge status="PENDING" />
      <JobStatusBadge status="FAILED" />
      <JobStatusBadge status="FAILURE" />
      <JobStatusBadge status="CANCELLED" />
    </div>
}`,...(N=(c=e.parameters)==null?void 0:c.docs)==null?void 0:N.source}}};var m,S,i;r.parameters={...r.parameters,docs:{...(m=r.parameters)==null?void 0:m.docs,source:{originalSource:`{
  render: () => <div className="flex items-center gap-3">
      <JobStatusBadge status="RUNNING" size="sm" />
      <JobStatusBadge status="RUNNING" size="md" />
      <JobStatusBadge status="RUNNING" size="lg" />
    </div>
}`,...(i=(S=r.parameters)==null?void 0:S.docs)==null?void 0:i.source}}};var p,g,x;o.parameters={...o.parameters,docs:{...(p=o.parameters)==null?void 0:p.docs,source:{originalSource:`{
  render: () => <div className="flex items-center gap-3">
      <JobStatusBadge status="SUCCESS" showLabel={false} />
      <JobStatusBadge status="RUNNING" showLabel={false} />
      <JobStatusBadge status="PENDING" showLabel={false} />
      <JobStatusBadge status="FAILED" showLabel={false} />
      <JobStatusBadge status="CANCELLED" showLabel={false} />
    </div>
}`,...(x=(g=o.parameters)==null?void 0:g.docs)==null?void 0:x.source}}};const G=["Default","AllStatuses","Sizes","IconOnly"];export{e as AllStatuses,a as Default,o as IconOnly,r as Sizes,G as __namedExportsOrder,B as default};
