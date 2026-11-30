import{j as e}from"./jsx-runtime-DFAAy_2V.js";import{c as R}from"./cn-DOIGBiOF.js";import{B as m}from"./Badge-An41I-r3.js";import{B as o}from"./Button-CHA6iI3F.js";import{C as g}from"./Card-C-7XTUWd.js";import{S as $}from"./Spinner-C2aUPMhl.js";import{E as j}from"./EmptyState-D1RQUAPS.js";import{C as y}from"./Chart-D1qOowQn.js";import{S as n}from"./StatCard-BcKg_obT.js";import{T as B}from"./TextTruncate-DodaOre3.js";import{D as J}from"./DataTable-Bju379WW.js";import{P as H}from"./PageHeader-CjsV4vCz.js";import{L as O}from"./layers-DLO7n8Zg.js";import{C as V}from"./circle-check-C1tGLS6g.js";import{T as u}from"./triangle-alert-6PYshL0S.js";import{C as _}from"./clock-CNNG55KQ.js";import{c as b}from"./createLucideIcon-B_AfoRjS.js";import{A as U}from"./activity-CqX9Hcxv.js";import{R as K}from"./refresh-cw-CGqbG-AS.js";import"./index-Bc2G9s8g.js";import"./Tooltip-DRcnShFR.js";import"./Skeleton-BFTnpoLa.js";import"./Pagination-zHtGXpsb.js";import"./chevron-left-CKd1PQWo.js";import"./chevron-right-DDBX69dD.js";import"./SearchBar-BepS7f8w.js";import"./search-BA6qmz_L.js";import"./x-DiakLl4d.js";import"./Breadcrumbs-DO4WTt5L.js";/**
 * @license lucide-react v0.454.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const G=b("ExternalLink",[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"M10 14 21 3",key:"gplh6r"}],["path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",key:"a6xqqp"}]]);/**
 * @license lucide-react v0.454.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Q=b("Loader",[["path",{d:"M12 2v4",key:"3427ic"}],["path",{d:"m16.2 7.8 2.9-2.9",key:"r700ao"}],["path",{d:"M18 12h4",key:"wj9ykh"}],["path",{d:"m16.2 16.2 2.9 2.9",key:"1bxg5t"}],["path",{d:"M12 18v4",key:"jadmvz"}],["path",{d:"m4.9 19.1 2.9-2.9",key:"bwix9q"}],["path",{d:"M2 12h4",key:"j09sii"}],["path",{d:"m4.9 4.9 2.9 2.9",key:"giyufr"}]]);/**
 * @license lucide-react v0.454.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const W=b("Timer",[["line",{x1:"10",x2:"14",y1:"2",y2:"2",key:"14vaq8"}],["line",{x1:"12",x2:"15",y1:"14",y2:"11",key:"17fdiu"}],["circle",{cx:"12",cy:"14",r:"8",key:"1e1u0o"}]]),x=({summary:s,loading:p=!1,error:f=null,onRefresh:h,onNavigateToJob:t,onNavigateToAction:i,onNavigateToFailingJobs:r,actionsHref:w="/actions",className:T})=>{const L=[{label:"Actions",href:w},{label:"Statistics"}],E=s&&s.totalJobs>0?`${(s.successJobs/s.totalJobs*100).toFixed(1)}%`:"0.0%",P=[{id:"jobId",label:"Job ID",isHidden:!0,isKeyColumn:!0},{id:"jobName",label:"Job Name",renderCell:a=>e.jsx(o,{variant:"ghost",size:"sm",onClick:()=>t==null?void 0:t(a.actionId,a.jobId),className:"px-0 font-medium text-primary-600 dark:text-primary-400 hover:underline",children:a.jobName||a.jobId})},{id:"actionName",label:"Action",renderCell:a=>e.jsx(o,{variant:"ghost",size:"sm",onClick:()=>i==null?void 0:i(a.actionId),className:"px-0 text-secondary-700 dark:text-secondary-300 hover:underline",children:a.actionName||a.actionId})},{id:"failureNotes",label:"Failure Notes",renderCell:a=>e.jsx(B,{text:a.failureNotes||"No failure notes",maxLength:60})},{id:"elapsedTimeMs",label:"Duration",renderCell:a=>e.jsx("span",{children:`${a.elapsedTimeMs} ms`})},{id:"updatedAt",label:"Updated",renderCell:a=>e.jsx("span",{children:a.updatedAt?new Date(a.updatedAt).toLocaleString():"-"})},{id:"actions",label:"Inspect",renderCell:a=>e.jsx(o,{variant:"outlined",size:"sm",icon:e.jsx(G,{className:"w-3.5 h-3.5"}),onClick:()=>t==null?void 0:t(a.actionId,a.jobId),children:"View Job"})}],z=[{id:"actionId",label:"Action ID",isHidden:!0,isKeyColumn:!0},{id:"actionName",label:"Action Name",renderCell:a=>e.jsx(o,{variant:"ghost",size:"sm",onClick:()=>i==null?void 0:i(a.actionId),className:"px-0 font-medium text-primary-600 dark:text-primary-400 hover:underline",children:a.actionName||a.actionId})},{id:"failedJobsCount",label:"Failed Jobs",renderCell:a=>e.jsx(m,{variant:"danger",children:a.failedJobsCount})},{id:"totalJobsCount",label:"Total Jobs",renderCell:a=>e.jsx("span",{children:a.totalJobsCount})},{id:"failureRate",label:"Failure Rate",renderCell:a=>{const D=a.totalJobsCount>0?`${(a.failedJobsCount/a.totalJobsCount*100).toFixed(1)}%`:"0.0%";return e.jsx("span",{children:D})}}],q=[...r?[{actionName:"all-failing-jobs",actionLabel:"All Failing Jobs",isSecondary:!0,onClick:r,actionIcon:e.jsx(u,{className:"w-4 h-4"})}]:[],...h?[{actionName:"refresh-statistics",actionLabel:"Refresh",disabled:p,onClick:h,actionIcon:e.jsx(K,{className:`w-4 h-4 ${p?"animate-spin":""}`})}]:[]];return e.jsxs("div",{className:R("max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6",T),children:[e.jsx(H,{title:"Statistics & Metrics",subtitle:"Job execution health, average duration, and failing job insights",breadcrumbs:L,actions:q}),f&&e.jsx(g,{className:"p-4 border-error-300 bg-error-50 dark:bg-error-950/30 text-error-700 dark:text-error-300",children:f}),p&&!s?e.jsxs("div",{className:"flex flex-col items-center justify-center py-16 gap-3",children:[e.jsx($,{size:"lg"}),e.jsx("p",{className:"text-sm text-secondary-500",children:"Loading statistics..."})]}):s?e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4",children:[e.jsx(n,{title:"Total Jobs",value:s.totalJobs,description:`${s.totalActions} actions`,icon:e.jsx(O,{className:"w-4 h-4"})}),e.jsx(n,{title:"Success",value:s.successJobs,description:`${E} success rate`,icon:e.jsx(V,{className:"w-4 h-4 text-success-600"})}),e.jsx(n,{title:"Failed",value:s.failedJobs,icon:e.jsx(u,{className:"w-4 h-4 text-error-600"}),footer:r?e.jsx(o,{variant:"ghost",size:"sm",onClick:r,className:"px-0 h-auto text-xs text-error-600 dark:text-error-400 hover:underline",children:"Inspect failed jobs"}):void 0}),e.jsx(n,{title:"Pending",value:s.pendingJobs,icon:e.jsx(_,{className:"w-4 h-4 text-warning-600"})}),e.jsx(n,{title:"Processing",value:s.processingJobs,icon:e.jsx(Q,{className:"w-4 h-4 text-primary-600"})}),e.jsx(n,{title:"Avg Duration",value:s.averageElapsedTime,description:`${Math.round(s.averageElapsedTimeMs)} ms`,icon:e.jsx(W,{className:"w-4 h-4"})})]}),e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-2 gap-6",children:[e.jsx(y,{type:"donut",title:"Job Status Distribution",subtitle:"Breakdown across all tracked jobs",centerValue:s.totalJobs,centerLabel:"Total Jobs",emptyMessage:"No jobs recorded yet",data:[{label:"Success",value:s.successJobs,color:"#22c55e"},{label:"Failed",value:s.failedJobs,color:"#ef4444"},{label:"Pending",value:s.pendingJobs,color:"#f59e0b"},{label:"Processing",value:s.processingJobs,color:"#3b82f6"}]}),e.jsx(y,{type:"bar",title:"Failures by Action",subtitle:"Top failing actions by failed job count",emptyMessage:"No failing actions",data:s.topFailingActions.map(a=>({label:a.actionName||a.actionId,value:a.failedJobsCount,color:"#ef4444",hint:`${a.failedJobsCount} / ${a.totalJobsCount} failed`}))})]}),e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-3 gap-6",children:[e.jsxs(g,{className:"lg:col-span-2 p-5 space-y-4",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx(U,{className:"w-5 h-5 text-error-500"}),e.jsx("h2",{className:"text-lg font-semibold text-secondary-900 dark:text-white",children:"Recent Failing Jobs"})]}),e.jsx(m,{variant:"danger",children:s.recentFailingJobs.length})]}),s.recentFailingJobs.length>0?e.jsx(J,{name:"recent-failing-jobs",keyColumn:"jobId",columns:P,pagingOptions:{pageIndex:0,pageSize:10,orderBy:"-updatedAt",rowsPerPageOptions:[10,25,50],onPageChange:()=>{}},pagingResult:{content:s.recentFailingJobs,totalElements:s.recentFailingJobs.length}}):e.jsx(j,{title:"No failing jobs",description:"All jobs are currently healthy."})]}),e.jsxs(g,{className:"p-5 space-y-4",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx(u,{className:"w-5 h-5 text-warning-500"}),e.jsx("h2",{className:"text-lg font-semibold text-secondary-900 dark:text-white",children:"Top Failing Actions"})]}),e.jsx(m,{variant:"warning",children:s.topFailingActions.length})]}),s.topFailingActions.length>0?e.jsx(J,{name:"top-failing-actions",keyColumn:"actionId",columns:z,pagingOptions:{pageIndex:0,pageSize:10,orderBy:"-failedJobsCount",rowsPerPageOptions:[10,25,50],onPageChange:()=>{}},pagingResult:{content:s.topFailingActions,totalElements:s.topFailingActions.length}}):e.jsx(j,{title:"No failing actions",description:"No actions have failed jobs."})]})]})]}):null]})};x.displayName="ActionManagerStatisticsDashboard";x.__docgenInfo={description:"",methods:[],displayName:"ActionManagerStatisticsDashboard",props:{summary:{required:!0,tsType:{name:"union",raw:"ActionManagerStatisticsSummary | null",elements:[{name:"ActionManagerStatisticsSummary"},{name:"null"}]},description:""},loading:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},error:{required:!1,tsType:{name:"union",raw:"string | null",elements:[{name:"string"},{name:"null"}]},description:"",defaultValue:{value:"null",computed:!1}},onRefresh:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},onNavigateToJob:{required:!1,tsType:{name:"signature",type:"function",raw:"(actionId: string, jobId: string) => void",signature:{arguments:[{type:{name:"string"},name:"actionId"},{type:{name:"string"},name:"jobId"}],return:{name:"void"}}},description:""},onNavigateToAction:{required:!1,tsType:{name:"signature",type:"function",raw:"(actionId: string) => void",signature:{arguments:[{type:{name:"string"},name:"actionId"}],return:{name:"void"}}},description:""},onNavigateToFailingJobs:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},actionsHref:{required:!1,tsType:{name:"string"},description:"",defaultValue:{value:"'/actions'",computed:!1}},className:{required:!1,tsType:{name:"string"},description:""}}};const Ie={title:"Organisms/ActionManagerStatisticsDashboard",component:x,tags:["autodocs"]},l={args:{summary:{totalActions:4,totalJobs:18,successJobs:12,failedJobs:3,pendingJobs:2,processingJobs:1,averageElapsedTimeMs:1450,averageElapsedTime:"00:00:01.450",recentFailingJobs:[{jobId:"job-1",jobName:"Fetch Lazada Price",actionId:"act-1",actionName:"Lazada Poller",failureNotes:"HTTP 503 Service Unavailable",elapsedTimeMs:2100,updatedAt:17e11}],topFailingActions:[{actionId:"act-1",actionName:"Lazada Poller",failedJobsCount:3,totalJobsCount:6}]},loading:!1}},c={args:{summary:{totalActions:2,totalJobs:8,successJobs:8,failedJobs:0,pendingJobs:0,processingJobs:0,averageElapsedTimeMs:420,averageElapsedTime:"00:00:00.420",recentFailingJobs:[],topFailingActions:[]},loading:!1}},d={args:{summary:null,loading:!0}};var C,v,N;l.parameters={...l.parameters,docs:{...(C=l.parameters)==null?void 0:C.docs,source:{originalSource:`{
  args: {
    summary: {
      totalActions: 4,
      totalJobs: 18,
      successJobs: 12,
      failedJobs: 3,
      pendingJobs: 2,
      processingJobs: 1,
      averageElapsedTimeMs: 1450,
      averageElapsedTime: '00:00:01.450',
      recentFailingJobs: [{
        jobId: 'job-1',
        jobName: 'Fetch Lazada Price',
        actionId: 'act-1',
        actionName: 'Lazada Poller',
        failureNotes: 'HTTP 503 Service Unavailable',
        elapsedTimeMs: 2100,
        updatedAt: 1700000000000
      }],
      topFailingActions: [{
        actionId: 'act-1',
        actionName: 'Lazada Poller',
        failedJobsCount: 3,
        totalJobsCount: 6
      }]
    },
    loading: false
  }
}`,...(N=(v=l.parameters)==null?void 0:v.docs)==null?void 0:N.source}}};var k,I,A;c.parameters={...c.parameters,docs:{...(k=c.parameters)==null?void 0:k.docs,source:{originalSource:`{
  args: {
    summary: {
      totalActions: 2,
      totalJobs: 8,
      successJobs: 8,
      failedJobs: 0,
      pendingJobs: 0,
      processingJobs: 0,
      averageElapsedTimeMs: 420,
      averageElapsedTime: '00:00:00.420',
      recentFailingJobs: [],
      topFailingActions: []
    },
    loading: false
  }
}`,...(A=(I=c.parameters)==null?void 0:I.docs)==null?void 0:A.source}}};var F,S,M;d.parameters={...d.parameters,docs:{...(F=d.parameters)==null?void 0:F.docs,source:{originalSource:`{
  args: {
    summary: null,
    loading: true
  }
}`,...(M=(S=d.parameters)==null?void 0:S.docs)==null?void 0:M.source}}};const Ae=["Default","EmptyFailures","Loading"];export{l as Default,c as EmptyFailures,d as Loading,Ae as __namedExportsOrder,Ie as default};
