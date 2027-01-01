import{j as t}from"./jsx-runtime-DFAAy_2V.js";import{M as q}from"./Modal-COnLWL7L.js";import{B as I}from"./Button-CHA6iI3F.js";import{S as l}from"./Skeleton-BFTnpoLa.js";import{I as C}from"./ImageViewer-DFXH3esM.js";import{E as M}from"./ExamIntegrityQuestionPanel-uJZyTOTM.js";import{E}from"./ExamIntegrityMatchingPreview-BV-ZEPCM.js";import{c as P}from"./cn-DOIGBiOF.js";import"./index-Bc2G9s8g.js";import"./x-DiakLl4d.js";import"./createLucideIcon-B_AfoRjS.js";import"./ExamIntegrityStudentQuestionPanelHeader-0KrnfkTn.js";import"./flag-BUX11eTT.js";import"./ExamIntegrityPictureColoring-BWQz36FE.js";import"./MathQuestionInput-Z46UVl3n.js";import"./mathFormulaAnalyzer-Cyo9rCiR.js";import"./SplitMergeArithmeticInput-B4pjuku-.js";import"./BridgeTenArithmeticInput-Dg3QYGiq.js";import"./circle-check-C1tGLS6g.js";import"./arrow-right-DkUy8Jrt.js";import"./rotate-ccw-BEUduWBi.js";const A=s=>s==="MATCHING_1"||s==="MATCHING_2"||s==="MATCHING_3"||s==="MATCHING_4",T=({isOpen:s,onClose:m,questions:d=[],totalElements:p=0,isLoading:b=!1,isLoadingMore:c=!1,hasMore:u=!1,onLoadMore:n,selectedAnswers:k={},onAnswerChange:o,className:N})=>{const j=e=>{if(!u||c)return;const a=e.currentTarget;a.scrollHeight-a.scrollTop-a.clientHeight<180&&(n==null||n())};return t.jsxs(q,{isOpen:s,onClose:m,title:"Question Preview (Student View)",className:P("!max-w-6xl w-full",N),footer:t.jsx("div",{className:"flex justify-end",children:t.jsx(I,{variant:"primary",size:"sm",onClick:m,children:"Close"})}),children:[t.jsxs("div",{className:"text-xs text-gray-500 dark:text-gray-400 mb-3",children:["Previewing ",d.length," / ",p," questions"]}),t.jsx("div",{className:"max-h-[65vh] overflow-y-auto pr-2",onScroll:j,"data-testid":"preview-scroll-container",children:t.jsxs("div",{className:"space-y-5",children:[b&&t.jsx(l,{height:340}),d.map((e,a)=>t.jsx("div",{className:"overflow-x-auto pb-1",children:A(e.questionType)?t.jsxs("div",{className:"space-y-5 rounded-2xl border border-slate-200 border-l-4 border-l-sky-600 bg-white p-4 shadow-sm dark:border-slate-700 dark:border-l-sky-500 dark:bg-slate-900 sm:p-6",children:[t.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[t.jsxs("span",{className:"rounded-full bg-sky-100 px-3 py-1 text-xs font-bold text-sky-800 dark:bg-sky-950 dark:text-sky-200",children:["Question ",e.questionNumber||a+1]}),t.jsxs("span",{className:"text-xs font-medium text-slate-500 dark:text-slate-400",children:["Matching · ",e.points??1," ",(e.points??1)===1?"point":"points"]})]}),t.jsx("p",{className:"whitespace-pre-wrap text-base font-semibold leading-relaxed text-slate-900 dark:text-slate-100",children:e.questionText}),e.imageData&&t.jsx(C,{src:e.imageData,alt:"Question",className:"max-h-40 max-w-full rounded-xl object-contain"}),e.matching?t.jsx(E,{matching:e.matching,layout:e.questionType,points:e.points??1}):t.jsx("p",{role:"alert",children:"Matching data is missing."})]}):t.jsx(M,{questionNumber:e.questionNumber||a+1,questionText:e.questionText,questionStem:e.questionStem,questionType:e.questionType,options:e.options,questionParts:e.questionParts,selectedAnswer:k[e.id]??"",onAnswerChange:g=>o==null?void 0:o(e.id,g),imageData:e.imageData})},e.id)),c&&t.jsxs("div",{className:"w-full flex flex-col gap-4","aria-label":"Loading preview questions",children:[t.jsx(l,{height:340}),t.jsx(l,{height:340})]}),!u&&p>0&&t.jsx("p",{className:"text-center text-sm text-gray-500 dark:text-gray-400 py-2",children:"All questions loaded"})]})})]})};T.__docgenInfo={description:"",methods:[],displayName:"ExamIntegrityQuestionBankPreviewModal",props:{isOpen:{required:!0,tsType:{name:"boolean"},description:""},onClose:{required:!0,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},questions:{required:!1,tsType:{name:"Array",elements:[{name:"QuestionBankPreviewItem"}],raw:"QuestionBankPreviewItem[]"},description:"",defaultValue:{value:"[]",computed:!1}},totalElements:{required:!1,tsType:{name:"number"},description:"",defaultValue:{value:"0",computed:!1}},isLoading:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},isLoadingMore:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},hasMore:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},onLoadMore:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},selectedAnswers:{required:!1,tsType:{name:"Record",elements:[{name:"string"},{name:"string"}],raw:"Record<string, string>"},description:"",defaultValue:{value:"{}",computed:!1}},onAnswerChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(questionId: string, answer: string) => void",signature:{arguments:[{type:{name:"string"},name:"questionId"},{type:{name:"string"},name:"answer"}],return:{name:"void"}}},description:""},className:{required:!1,tsType:{name:"string"},description:""}}};const ee={title:"Organisms/ExamIntegrityQuestionBankPreviewModal",component:T,parameters:{layout:"padded"}},r={args:{isOpen:!0,onClose:()=>{},totalElements:2,questions:[{id:"1",questionNumber:1,questionText:"What is TypeScript?",questionType:"MCQ",options:[{key:"A",text:"Typed superset of JavaScript"},{key:"B",text:"A database"}]}]}},i={args:{isOpen:!0,onClose:()=>{},questions:[{id:"matching",questionText:"Match the animals",questionType:"MATCHING_1",imageData:'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="200" height="120"%3E%3Ccircle cx="100" cy="60" r="50" fill="%230284c7"/%3E%3C/svg%3E',points:2,matching:{leftParts:[{id:"l1",text:"Cat"}],rightParts:[{id:"r1",text:"Animal"}],correctLinks:[{leftId:"l1",rightId:"r1"}]}}]}};var x,f,h;r.parameters={...r.parameters,docs:{...(x=r.parameters)==null?void 0:x.docs,source:{originalSource:`{
  args: {
    isOpen: true,
    onClose: () => {},
    totalElements: 2,
    questions: [{
      id: '1',
      questionNumber: 1,
      questionText: 'What is TypeScript?',
      questionType: 'MCQ',
      options: [{
        key: 'A',
        text: 'Typed superset of JavaScript'
      }, {
        key: 'B',
        text: 'A database'
      }]
    }]
  }
}`,...(h=(f=r.parameters)==null?void 0:f.docs)==null?void 0:h.source}}};var y,v,w;i.parameters={...i.parameters,docs:{...(y=i.parameters)==null?void 0:y.docs,source:{originalSource:`{
  args: {
    isOpen: true,
    onClose: () => {},
    questions: [{
      id: 'matching',
      questionText: 'Match the animals',
      questionType: 'MATCHING_1',
      imageData: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="200" height="120"%3E%3Ccircle cx="100" cy="60" r="50" fill="%230284c7"/%3E%3C/svg%3E',
      points: 2,
      matching: {
        leftParts: [{
          id: 'l1',
          text: 'Cat'
        }],
        rightParts: [{
          id: 'r1',
          text: 'Animal'
        }],
        correctLinks: [{
          leftId: 'l1',
          rightId: 'r1'
        }]
      }
    }]
  }
}`,...(w=(v=i.parameters)==null?void 0:v.docs)==null?void 0:w.source}}};const te=["Open","Matching"];export{i as Matching,r as Open,te as __namedExportsOrder,ee as default};
