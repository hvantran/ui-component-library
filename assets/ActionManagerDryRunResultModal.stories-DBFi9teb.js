import{j as e}from"./jsx-runtime-DFAAy_2V.js";import{r as j}from"./index-Bc2G9s8g.js";import{M as I}from"./Modal-COnLWL7L.js";import{B as U}from"./Button-CHA6iI3F.js";import{L as q,J as b}from"./JobStatusBadge-Dxij4o6k.js";import{C as z}from"./clock-CNNG55KQ.js";import{c as D}from"./createLucideIcon-B_AfoRjS.js";import{C as k}from"./check-My_ONosZ.js";import{T as P}from"./triangle-alert-6PYshL0S.js";import{C as B}from"./chevron-down-DPSciuAw.js";import{C as J}from"./chevron-right-DDBX69dD.js";import"./cn-DOIGBiOF.js";import"./Tooltip-DRcnShFR.js";import"./circle-alert-26rSYgxk.js";import"./circle-check-C1tGLS6g.js";/**
 * @license lucide-react v0.454.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const N=D("Copy",[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]]);/**
 * @license lucide-react v0.454.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const w=D("Terminal",[["polyline",{points:"4 17 10 11 4 5",key:"akl6gq"}],["line",{x1:"12",x2:"20",y1:"19",y2:"19",key:"q2wloq"}]]),_=a=>{if(a==null)return"";if(typeof a=="string")return a;try{return JSON.stringify(a,null,2)}catch{return String(a)}},m=({isOpen:a,onClose:p,loading:i,result:r,requestError:c})=>{const[x,u]=j.useState(null),[g,F]=j.useState(!1),s=_(r==null?void 0:r.result),t=c||(r==null?void 0:r.errorMessage)||"",y=!!c||(r==null?void 0:r.status)==="FAILURE",h=(l,L)=>{var f;typeof navigator<"u"&&((f=navigator==null?void 0:navigator.clipboard)!=null&&f.writeText)&&navigator.clipboard.writeText(l),u(L),setTimeout(()=>u(null),2e3)};return e.jsx(I,{isOpen:a,onClose:p,maxWidth:"xl",title:e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx(w,{className:"w-5 h-5 text-primary-600"}),e.jsx("span",{children:"Dry-Run Result"}),!i&&r&&e.jsx(b,{status:r.status}),!i&&!r&&c&&e.jsx(b,{status:"FAILURE"})]}),footer:e.jsx(U,{variant:"outlined",onClick:p,children:"Close"}),children:i?e.jsxs("div",{className:"flex flex-col items-center justify-center py-10 gap-3 text-secondary-600 dark:text-secondary-300",role:"status","aria-live":"polite",children:[e.jsx(q,{className:"w-7 h-7 animate-spin text-primary-600"}),e.jsx("span",{className:"text-sm font-medium",children:"Executing dry-run..."})]}):e.jsxs("div",{className:"space-y-4",children:[r&&e.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-3 p-3 rounded-lg bg-secondary-50 dark:bg-secondary-900/50 border border-secondary-200 dark:border-secondary-800 text-xs",children:[e.jsxs("div",{children:[e.jsx("div",{className:"text-secondary-500 uppercase tracking-wider font-medium",children:"Job"}),e.jsx("div",{className:"mt-0.5 font-mono text-secondary-900 dark:text-secondary-100 truncate",children:r.jobName||"-"})]}),e.jsxs("div",{children:[e.jsx("div",{className:"text-secondary-500 uppercase tracking-wider font-medium",children:"Status"}),e.jsx("div",{className:"mt-0.5 font-mono text-secondary-900 dark:text-secondary-100",children:r.status})]}),e.jsxs("div",{children:[e.jsxs("div",{className:"text-secondary-500 uppercase tracking-wider font-medium flex items-center gap-1",children:[e.jsx(z,{className:"w-3.5 h-3.5"}),e.jsx("span",{children:"Duration"})]}),e.jsx("div",{className:"mt-0.5 font-mono text-secondary-900 dark:text-secondary-100",children:`${r.elapsedTimeMs} ms`})]})]}),!y||s?e.jsxs("div",{className:"rounded-lg border border-secondary-200 dark:border-secondary-800 overflow-hidden",children:[e.jsxs("div",{className:"flex items-center justify-between px-3 py-2 bg-secondary-50 dark:bg-secondary-900/60 border-b border-secondary-200 dark:border-secondary-800",children:[e.jsxs("div",{className:"flex items-center gap-2 text-sm font-medium text-secondary-900 dark:text-white",children:[e.jsx(w,{className:"w-4 h-4 text-primary-600"}),e.jsx("span",{children:"Output"})]}),s&&e.jsx("button",{type:"button",onClick:()=>h(s,"output"),className:"inline-flex items-center gap-1 text-xs text-secondary-600 hover:text-secondary-900 dark:text-secondary-300",children:x==="output"?e.jsxs(e.Fragment,{children:[e.jsx(k,{className:"w-3.5 h-3.5 text-emerald-600"}),e.jsx("span",{children:"Copied"})]}):e.jsxs(e.Fragment,{children:[e.jsx(N,{className:"w-3.5 h-3.5"}),e.jsx("span",{children:"Copy"})]})})]}),e.jsx("pre",{className:"p-3 text-xs font-mono bg-secondary-50 dark:bg-secondary-900 text-secondary-900 dark:text-secondary-100 overflow-x-auto max-h-72 whitespace-pre-wrap break-words",children:s||"No output returned."})]}):null,y&&e.jsxs("div",{className:"rounded-lg border border-red-200 dark:border-red-900 overflow-hidden",children:[e.jsxs("div",{className:"flex items-center justify-between px-3 py-2 bg-red-50 dark:bg-red-950/60 border-b border-red-200 dark:border-red-900",children:[e.jsxs("div",{className:"flex items-center gap-2 text-sm font-medium text-red-900 dark:text-red-100",children:[e.jsx(P,{className:"w-4 h-4 text-error-600"}),e.jsx("span",{children:"Error Details"})]}),t&&e.jsx("button",{type:"button",onClick:()=>h(r!=null&&r.stackTrace?`${t}

${r.stackTrace}`:t,"error"),className:"inline-flex items-center gap-1 text-xs text-red-700 hover:text-red-900 dark:text-red-200",children:x==="error"?e.jsxs(e.Fragment,{children:[e.jsx(k,{className:"w-3.5 h-3.5 text-emerald-600"}),e.jsx("span",{children:"Copied"})]}):e.jsxs(e.Fragment,{children:[e.jsx(N,{className:"w-3.5 h-3.5"}),e.jsx("span",{children:"Copy"})]})})]}),e.jsx("pre",{className:"p-3 text-xs font-mono bg-red-50 dark:bg-red-950 text-red-900 dark:text-red-100 overflow-x-auto max-h-60 whitespace-pre-wrap break-words",children:t||"Dry run failed with an unknown error."}),(r==null?void 0:r.stackTrace)&&e.jsxs("div",{className:"border-t border-red-200 dark:border-red-900",children:[e.jsxs("button",{type:"button",onClick:()=>F(l=>!l),className:"w-full flex items-center gap-2 px-3 py-2 text-xs font-medium text-red-800 dark:text-red-200 bg-red-50/70 dark:bg-red-950/40 hover:bg-red-100/70",children:[g?e.jsx(B,{className:"w-3.5 h-3.5"}):e.jsx(J,{className:"w-3.5 h-3.5"}),e.jsx("span",{children:"Stack Trace"})]}),g&&e.jsx("pre",{className:"p-3 text-xs font-mono bg-red-50 dark:bg-red-950 text-red-900 dark:text-red-100 overflow-x-auto max-h-64 whitespace-pre-wrap break-words border-t border-red-200 dark:border-red-900",children:r.stackTrace})]})]})]})})};m.displayName="ActionManagerDryRunResultModal";m.__docgenInfo={description:"",methods:[],displayName:"ActionManagerDryRunResultModal",props:{isOpen:{required:!0,tsType:{name:"boolean"},description:""},onClose:{required:!0,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},loading:{required:!0,tsType:{name:"boolean"},description:""},result:{required:!0,tsType:{name:"union",raw:"ActionManagerDryRunResult | null",elements:[{name:"ActionManagerDryRunResult"},{name:"null"}]},description:""},requestError:{required:!1,tsType:{name:"union",raw:"string | null",elements:[{name:"string"},{name:"null"}]},description:""}}};const ne={title:"Organisms/ActionManagerDryRunResultModal",component:m,tags:["autodocs"]},n={args:{isOpen:!0,loading:!0,result:null,onClose:()=>{}}},o={args:{isOpen:!0,loading:!1,result:{jobName:"lazada-price-poller",status:"SUCCESS",elapsedTimeMs:142,result:{matchedItems:5,minPrice:199e3}},onClose:()=>{}}},d={args:{isOpen:!0,loading:!1,result:{jobName:"lazada-price-poller",status:"FAILURE",elapsedTimeMs:38,errorMessage:"ReferenceError: payload is not defined",stackTrace:`org.graalvm.polyglot.PolyglotException: ReferenceError: payload is not defined
	at <js>.run(Unnamed:4)`},onClose:()=>{}}};var v,C,R;n.parameters={...n.parameters,docs:{...(v=n.parameters)==null?void 0:v.docs,source:{originalSource:`{
  args: {
    isOpen: true,
    loading: true,
    result: null,
    onClose: () => {}
  }
}`,...(R=(C=n.parameters)==null?void 0:C.docs)==null?void 0:R.source}}};var T,M,S;o.parameters={...o.parameters,docs:{...(T=o.parameters)==null?void 0:T.docs,source:{originalSource:`{
  args: {
    isOpen: true,
    loading: false,
    result: {
      jobName: 'lazada-price-poller',
      status: 'SUCCESS',
      elapsedTimeMs: 142,
      result: {
        matchedItems: 5,
        minPrice: 199000
      }
    },
    onClose: () => {}
  }
}`,...(S=(M=o.parameters)==null?void 0:M.docs)==null?void 0:S.source}}};var E,O,A;d.parameters={...d.parameters,docs:{...(E=d.parameters)==null?void 0:E.docs,source:{originalSource:`{
  args: {
    isOpen: true,
    loading: false,
    result: {
      jobName: 'lazada-price-poller',
      status: 'FAILURE',
      elapsedTimeMs: 38,
      errorMessage: 'ReferenceError: payload is not defined',
      stackTrace: 'org.graalvm.polyglot.PolyglotException: ReferenceError: payload is not defined\\n\\tat <js>.run(Unnamed:4)'
    },
    onClose: () => {}
  }
}`,...(A=(O=d.parameters)==null?void 0:O.docs)==null?void 0:A.source}}};const oe=["Loading","Success","Failure"];export{d as Failure,n as Loading,o as Success,oe as __namedExportsOrder,ne as default};
