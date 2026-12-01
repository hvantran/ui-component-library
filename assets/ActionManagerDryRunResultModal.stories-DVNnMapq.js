import{j as e}from"./jsx-runtime-DFAAy_2V.js";import{M as k}from"./Modal-COnLWL7L.js";import{B as C}from"./Button-CHA6iI3F.js";import{L as E,J as u}from"./JobStatusBadge-Dxij4o6k.js";import{T as d,a as S}from"./Terminal-jk1DOEJ8.js";import{C as b}from"./clock-CNNG55KQ.js";import{T as x}from"./triangle-alert-6PYshL0S.js";import"./index-Bc2G9s8g.js";import"./cn-DOIGBiOF.js";import"./Tooltip-DRcnShFR.js";import"./createLucideIcon-B_AfoRjS.js";import"./circle-alert-26rSYgxk.js";import"./circle-check-C1tGLS6g.js";import"./check-My_ONosZ.js";import"./chevron-down-DPSciuAw.js";import"./chevron-right-DDBX69dD.js";const w=a=>{if(a==null)return"";if(typeof a=="string")return a;try{return JSON.stringify(a,null,2)}catch{return String(a)}},l=({isOpen:a,onClose:m,loading:i,result:r,requestError:c})=>{const p=w(r==null?void 0:r.result),M=c||(r==null?void 0:r.errorMessage)||"",s=!!c||(r==null?void 0:r.status)==="FAILURE";return e.jsx(k,{isOpen:a,onClose:m,maxWidth:"xl",title:e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx(S,{className:"w-5 h-5 text-primary-600"}),e.jsx("span",{children:"Dry-Run Result"}),!i&&r&&e.jsx(u,{status:r.status}),!i&&!r&&c&&e.jsx(u,{status:"FAILURE"})]}),footer:e.jsx(C,{variant:"outlined",onClick:m,children:"Close"}),children:i?e.jsxs("div",{className:"flex flex-col items-center justify-center py-10 gap-3 text-secondary-600 dark:text-secondary-300",role:"status","aria-live":"polite",children:[e.jsx(E,{className:"w-7 h-7 animate-spin text-primary-600"}),e.jsx("span",{className:"text-sm font-medium",children:"Executing dry-run..."})]}):e.jsxs("div",{className:"space-y-4",children:[r&&e.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-3 p-3 rounded-lg bg-secondary-50 dark:bg-secondary-900/50 border border-secondary-200 dark:border-secondary-800 text-xs",children:[e.jsxs("div",{children:[e.jsx("div",{className:"text-secondary-500 uppercase tracking-wider font-medium",children:"Job"}),e.jsx("div",{className:"mt-0.5 font-mono text-secondary-900 dark:text-secondary-100 truncate",children:r.jobName||"-"})]}),e.jsxs("div",{children:[e.jsx("div",{className:"text-secondary-500 uppercase tracking-wider font-medium",children:"Status"}),e.jsx("div",{className:"mt-0.5 font-mono text-secondary-900 dark:text-secondary-100",children:r.status})]}),e.jsxs("div",{children:[e.jsxs("div",{className:"text-secondary-500 uppercase tracking-wider font-medium flex items-center gap-1",children:[e.jsx(b,{className:"w-3.5 h-3.5"}),e.jsx("span",{children:"Duration"})]}),e.jsx("div",{className:"mt-0.5 font-mono text-secondary-900 dark:text-secondary-100",children:`${r.elapsedTimeMs} ms`})]})]}),(!s||p)&&e.jsx(d,{title:"Output",variant:s?"default":"success",content:p,emptyText:"No output returned."}),s&&e.jsx(d,{title:"Error Details",variant:"error",icon:e.jsx(x,{className:"w-3.5 h-3.5 text-rose-400"}),content:M||"Dry run failed with an unknown error.",maxHeightClassName:"max-h-60"}),s&&(r==null?void 0:r.stackTrace)&&e.jsx(d,{title:"Stack Trace",variant:"error",icon:e.jsx(x,{className:"w-3.5 h-3.5 text-rose-400"}),content:r.stackTrace,collapsible:!0,defaultExpanded:!1,maxHeightClassName:"max-h-64"})]})})};l.displayName="ActionManagerDryRunResultModal";l.__docgenInfo={description:"",methods:[],displayName:"ActionManagerDryRunResultModal",props:{isOpen:{required:!0,tsType:{name:"boolean"},description:""},onClose:{required:!0,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},loading:{required:!0,tsType:{name:"boolean"},description:""},result:{required:!0,tsType:{name:"union",raw:"ActionManagerDryRunResult | null",elements:[{name:"ActionManagerDryRunResult"},{name:"null"}]},description:""},requestError:{required:!1,tsType:{name:"union",raw:"string | null",elements:[{name:"string"},{name:"null"}]},description:""}}};const G={title:"Organisms/ActionManagerDryRunResultModal",component:l,tags:["autodocs"]},n={args:{isOpen:!0,loading:!0,result:null,onClose:()=>{}}},t={args:{isOpen:!0,loading:!1,result:{jobName:"lazada-price-poller",status:"SUCCESS",elapsedTimeMs:142,result:{matchedItems:5,minPrice:199e3}},onClose:()=>{}}},o={args:{isOpen:!0,loading:!1,result:{jobName:"lazada-price-poller",status:"FAILURE",elapsedTimeMs:38,errorMessage:"ReferenceError: payload is not defined",stackTrace:`org.graalvm.polyglot.PolyglotException: ReferenceError: payload is not defined
	at <js>.run(Unnamed:4)`},onClose:()=>{}}};var g,f,y;n.parameters={...n.parameters,docs:{...(g=n.parameters)==null?void 0:g.docs,source:{originalSource:`{
  args: {
    isOpen: true,
    loading: true,
    result: null,
    onClose: () => {}
  }
}`,...(y=(f=n.parameters)==null?void 0:f.docs)==null?void 0:y.source}}};var j,h,N;t.parameters={...t.parameters,docs:{...(j=t.parameters)==null?void 0:j.docs,source:{originalSource:`{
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
}`,...(N=(h=t.parameters)==null?void 0:h.docs)==null?void 0:N.source}}};var v,R,T;o.parameters={...o.parameters,docs:{...(v=o.parameters)==null?void 0:v.docs,source:{originalSource:`{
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
}`,...(T=(R=o.parameters)==null?void 0:R.docs)==null?void 0:T.source}}};const K=["Loading","Success","Failure"];export{o as Failure,n as Loading,t as Success,K as __namedExportsOrder,G as default};
