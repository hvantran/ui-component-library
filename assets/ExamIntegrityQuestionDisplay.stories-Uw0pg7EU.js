import{j as e}from"./jsx-runtime-DFAAy_2V.js";import{C}from"./Chip-fSVeVCeF.js";import{S as o}from"./Skeleton-BFTnpoLa.js";import{I as G}from"./ImageViewer-DFXH3esM.js";import{T as q}from"./triangle-alert-6PYshL0S.js";import{T as K}from"./trash-2-DVbRFama.js";import{I as U}from"./image-BiFBNdzW.js";import"./index-Bc2G9s8g.js";import"./cn-DOIGBiOF.js";import"./x-DiakLl4d.js";import"./createLucideIcon-B_AfoRjS.js";const A=/([.…_]{3,})/g;function N(t){const n=t.split(A);return e.jsx(e.Fragment,{children:n.map((r,s)=>A.test(r)?e.jsx("span",{className:"inline-block min-w-[72px] border-b-2 border-blue-600 mx-1 align-bottom h-[1.15em]"},s):e.jsx("span",{children:r},s))})}function Z(t){return/\d/.test(t)&&/[+\-x×÷:]/.test(t)}function J(t){return t.split(/[;\n]/).map(n=>n.trim()).filter(Boolean)}const X=["A","B","C","D","E","F"];function ee({q:t,selectedAnswer:n,onCorrectAnswerChange:r}){return e.jsxs("div",{children:[e.jsx("p",{className:"text-[0.95rem] font-medium text-slate-800 mb-4 whitespace-pre-wrap leading-relaxed",children:N(t.content)}),e.jsx("div",{className:"flex flex-col gap-2",children:(t.options??[]).map((s,a)=>{const i=X[a]??String(a+1),u=n&&n===i||t.correctAnswer===i||t.correctAnswer===s||(t.correctAnswer??"").toUpperCase().startsWith(i),p=s.startsWith("data:image/"),x=s.includes("data:image/");let c=s,m=null;if(p)c="",m=s;else if(x){const h=s.indexOf("data:image/");c=s.substring(0,h).trim(),m=s.substring(h).trim()}return e.jsxs("div",{className:`flex items-start gap-3 px-4 py-2 rounded-lg border transition-all ${u?"border-blue-600 bg-blue-50 text-blue-950":"border-slate-200 bg-slate-50 text-slate-800"} ${r?"cursor-pointer hover:border-blue-400":"cursor-default"}`,onClick:()=>r==null?void 0:r(i),children:[e.jsx("div",{className:`min-w-[26px] h-[26px] rounded-full border-2 flex items-center justify-center shrink-0 mt-0.5 ${u?"border-blue-600 bg-blue-600 text-white":"border-slate-300 text-slate-600"}`,children:e.jsx("span",{className:"text-[0.72rem] font-bold",children:i})}),e.jsxs("div",{className:"flex-1 flex flex-col gap-1.5 pt-0.5",children:[c?e.jsx("span",{className:"text-[0.9rem] leading-relaxed",children:N(c)}):null,m?e.jsx("div",{className:"rounded border border-slate-200 overflow-hidden bg-white max-h-36 max-w-xs flex items-center justify-center p-1",children:e.jsx("img",{src:m,alt:`Option ${i}`,className:"max-h-32 object-contain"})}):null]})]},a)})})]})}function te({q:t}){const n=J(t.content),r=n.length>0&&!Z(n[0])?n[0]:null,s=r?n.slice(1):n;return e.jsxs("div",{children:[r&&e.jsx("p",{className:"text-[0.95rem] font-medium text-slate-800 mb-3",children:r}),e.jsx("div",{className:"grid grid-cols-[repeat(auto-fill,minmax(240px,1fr))] gap-3",children:s.map((a,i)=>e.jsx("div",{className:"p-3 rounded-lg border border-slate-200 bg-slate-50 font-mono text-[0.9rem] text-slate-800 leading-loose break-words",children:N(a)},i))})]})}function se({q:t}){var r;const n=((r=t.rubric)==null?void 0:r.keywords)??[];return e.jsxs("div",{children:[e.jsx("p",{className:"text-[0.95rem] font-medium text-slate-800 whitespace-pre-wrap leading-relaxed mb-4",children:N(t.content)}),n.length>0&&e.jsxs("div",{className:"flex flex-wrap gap-1.5 items-center",children:[e.jsx("span",{className:"text-xs text-slate-500",children:"Rubric keywords:"}),n.map(s=>e.jsx(C,{label:s,size:"sm",variant:"outlined"},s))]})]})}const H=({question:t,index:n,isLoading:r=!1,questionScore:s="",onQuestionScoreChange:a,onQuestionScoreBlur:i,questionImageData:u,onQuestionImageUpload:p,onQuestionImageRemove:x,onColoringEnabledChange:c,selectedCorrectAnswer:m,onCorrectAnswerChange:h,onCorrectAnswerBlur:P})=>{if(r)return e.jsxs("div",{className:"mb-6",children:[e.jsxs("div",{className:"flex items-center gap-2 mb-3",children:[e.jsx(o,{height:22,width:92}),e.jsx(o,{height:22,width:108}),e.jsx(o,{height:22,width:56})]}),e.jsxs("div",{className:"p-4 rounded-lg border border-slate-200 bg-white",children:[e.jsx(o,{height:18,width:"88%",className:"mb-2"}),e.jsx(o,{height:18,width:"96%",className:"mb-2"}),e.jsx(o,{height:18,width:"64%",className:"mb-4"}),e.jsx(o,{height:46,width:"100%",className:"mb-2"}),e.jsx(o,{height:46,width:"100%",className:"mb-2"}),e.jsx(o,{height:46,width:"100%"})]})]});const $=t.type==="MCQ"?"Multiple Choice":t.type==="ESSAY_SHORT"?"Short Answer":t.type==="ESSAY_LONG"?"Long Answer":"Essay / Calculation",V=t.type!=="MCQ"&&(t.content.includes(";")||/\d[^a-zA-ZÀ-ỹ]{0,10}[.…_]{3,}/.test(t.content)||/[+\-x×÷:]\s*\d.*[.…_]{3,}/.test(t.content)),S=t.parserWarnings??[],E=(t.parserConfidence??1)<.7,f=!!u;return e.jsxs("div",{className:"mb-6",children:[e.jsxs("div",{className:"flex items-center justify-between mb-3",children:[e.jsxs("div",{className:"flex items-center flex-wrap gap-2",children:[e.jsx("div",{className:"px-3 py-0.5 rounded-lg bg-blue-50 border border-blue-200",children:e.jsx("span",{className:"text-xs font-bold text-blue-700",children:`Question ${t.questionNumber>0?t.questionNumber:n+1}`})}),e.jsx(C,{label:$,size:"sm",variant:"outlined",className:"text-[0.7rem] h-[22px]"}),E&&e.jsxs("div",{className:"flex items-center gap-1",children:[e.jsx(q,{size:15,className:"text-amber-500"}),e.jsxs("span",{className:"text-[0.7rem] text-amber-600",children:["Low confidence (",Math.round((t.parserConfidence??0)*100),"%)"]})]})]}),e.jsxs("div",{className:"flex items-center gap-2",children:[a&&e.jsxs("div",{className:"flex items-center gap-1.5",children:[e.jsx("label",{className:"text-xs font-semibold text-slate-600",children:"Score:"}),e.jsx("input",{type:"number",min:.5,step:.5,value:s,onChange:l=>{const d=l.target.value;if(d===""){a("");return}const g=Number(d);Number.isFinite(g)&&a(Math.max(0,g))},onBlur:i,className:"w-14 px-1.5 py-1 border border-slate-300 rounded text-sm font-semibold focus:outline-none focus:ring-1 focus:ring-blue-500"})]}),p&&e.jsxs("div",{className:"flex items-center gap-1",children:[f&&x&&e.jsx("button",{type:"button",onClick:x,className:"p-1 text-red-500 hover:text-red-700 transition",title:"Remove image",children:e.jsx(K,{size:16})}),e.jsxs("label",{className:"flex items-center gap-1 cursor-pointer px-2 py-1 rounded border border-slate-300 bg-slate-50 hover:bg-slate-100 text-xs font-semibold text-slate-700 transition",children:[e.jsx(U,{size:14}),e.jsx("input",{type:"file",accept:"image/*",onChange:l=>{var g;const d=(g=l.target.files)==null?void 0:g[0];d&&p&&p(d),l.currentTarget.value=""},className:"hidden"}),e.jsx("span",{children:f?"Change":"Upload"})]})]})]})]}),e.jsxs("div",{className:`p-4 rounded-lg border bg-white ${E?"border-amber-300":"border-slate-200"}`,children:[f&&e.jsx("div",{className:"mb-4",children:e.jsx(G,{src:u,alt:"Question",className:"max-h-48 max-w-full rounded border border-slate-200 object-contain"})}),f&&c&&(t.type==="ESSAY_SHORT"||t.type==="ESSAY_LONG")&&e.jsxs("label",{className:"mb-4 flex items-center gap-2 text-sm text-slate-700",children:[e.jsx("input",{type:"checkbox",checked:t.coloringEnabled??!1,onChange:l=>c(l.target.checked)}),"Enable picture coloring"]}),t.type==="MCQ"?e.jsx("div",{onBlur:P,children:e.jsx(ee,{q:t,selectedAnswer:m,onCorrectAnswerChange:h})}):V?e.jsx(te,{q:t}):e.jsx(se,{q:t})]}),S.length>0&&e.jsx("div",{className:"mt-2 flex flex-wrap gap-1",children:S.map((l,d)=>e.jsx(C,{icon:e.jsx(q,{size:13}),label:l,size:"sm",color:"warning",variant:"outlined",className:"text-[0.7rem] h-[22px]"},d))})]})};H.__docgenInfo={description:"",methods:[],displayName:"ExamIntegrityQuestionDisplay",props:{question:{required:!0,tsType:{name:"DraftQuestionDTO"},description:""},index:{required:!0,tsType:{name:"number"},description:""},isLoading:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},questionScore:{required:!1,tsType:{name:"union",raw:"number | ''",elements:[{name:"number"},{name:"literal",value:"''"}]},description:"",defaultValue:{value:"''",computed:!1}},onQuestionScoreChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(value: number | '') => void",signature:{arguments:[{type:{name:"union",raw:"number | ''",elements:[{name:"number"},{name:"literal",value:"''"}]},name:"value"}],return:{name:"void"}}},description:""},onQuestionScoreBlur:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},questionImageData:{required:!1,tsType:{name:"string"},description:""},onQuestionImageUpload:{required:!1,tsType:{name:"signature",type:"function",raw:"(file: File) => void",signature:{arguments:[{type:{name:"File"},name:"file"}],return:{name:"void"}}},description:""},onQuestionImageRemove:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},onColoringEnabledChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(enabled: boolean) => void",signature:{arguments:[{type:{name:"boolean"},name:"enabled"}],return:{name:"void"}}},description:""},selectedCorrectAnswer:{required:!1,tsType:{name:"string"},description:""},onCorrectAnswerChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(value: string) => void",signature:{arguments:[{type:{name:"string"},name:"value"}],return:{name:"void"}}},description:""},onCorrectAnswerBlur:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""}}};const ge={title:"Organisms/ExamIntegrityQuestionDisplay",component:H,parameters:{layout:"padded"},tags:["autodocs"]},b={args:{index:0,question:{id:"q-1",questionNumber:1,content:"Chữ số 5 trong số 45 678 có giá trị là bao nhiêu?",type:"MCQ",points:1,options:["5","50","500","5000"],correctAnswer:"D",parserConfidence:.95,truncated:!1},questionScore:1,selectedCorrectAnswer:"D",questionImageData:'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="200" height="120"%3E%3Ccircle cx="100" cy="60" r="50" fill="%230284c7"/%3E%3C/svg%3E'}},w={args:{index:1,question:{id:"q-2",questionNumber:2,content:`Đặt tính rồi tính;
125 + 345;
678 - 234`,type:"ESSAY_SHORT",points:2,parserConfidence:.88,truncated:!1},questionScore:2}},v={args:{index:2,question:{id:"q-3",questionNumber:3,content:"Nêu ý nghĩa lịch sử của chiến thắng Điện Biên Phủ.",type:"ESSAY_LONG",points:3,rubric:{keywords:["lừng lẫy năm châu","chấn động địa cầu","1954","thực dân Pháp"]},parserConfidence:.65,parserWarnings:["Low OCR confidence on source page 4"],truncated:!1},questionScore:3}},y={args:{index:0,question:{id:"coloring-question",questionNumber:1,content:"Color the circle.",type:"ESSAY_SHORT",points:1,parserConfidence:1,truncated:!1,coloringEnabled:!0},questionImageData:'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="240" height="120"%3E%3Ccircle cx="120" cy="60" r="50" fill="white" stroke="black"/%3E%3C/svg%3E',onColoringEnabledChange:()=>{}}},j={args:{index:3,question:{id:"q-4",questionNumber:4,content:"Chọn biển báo chỉ dẫn hướng đi bắt buộc:",type:"MCQ",points:1,options:['Biển 1 data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80" viewBox="0 0 80 80"><circle cx="40" cy="40" r="35" fill="%232563eb"/><path d="M25 40h30M45 30l10 10-10 10" stroke="%23ffffff" stroke-width="6" fill="none"/></svg>','Biển 2 data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80" viewBox="0 0 80 80"><circle cx="40" cy="40" r="35" fill="%23dc2626"/><path d="M25 25l30 30M55 25l-30 30" stroke="%23ffffff" stroke-width="6"/></svg>'],correctAnswer:"A",parserConfidence:.99,truncated:!1},questionScore:1,selectedCorrectAnswer:"A"}};var k,T,M;b.parameters={...b.parameters,docs:{...(k=b.parameters)==null?void 0:k.docs,source:{originalSource:`{
  args: {
    index: 0,
    question: {
      id: 'q-1',
      questionNumber: 1,
      content: 'Chữ số 5 trong số 45 678 có giá trị là bao nhiêu?',
      type: 'MCQ',
      points: 1,
      options: ['5', '50', '500', '5000'],
      correctAnswer: 'D',
      parserConfidence: 0.95,
      truncated: false
    },
    questionScore: 1,
    selectedCorrectAnswer: 'D',
    questionImageData: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="200" height="120"%3E%3Ccircle cx="100" cy="60" r="50" fill="%230284c7"/%3E%3C/svg%3E'
  }
}`,...(M=(T=b.parameters)==null?void 0:T.docs)==null?void 0:M.source}}};var O,B,_;w.parameters={...w.parameters,docs:{...(O=w.parameters)==null?void 0:O.docs,source:{originalSource:`{
  args: {
    index: 1,
    question: {
      id: 'q-2',
      questionNumber: 2,
      content: 'Đặt tính rồi tính;\\n125 + 345;\\n678 - 234',
      type: 'ESSAY_SHORT',
      points: 2,
      parserConfidence: 0.88,
      truncated: false
    },
    questionScore: 2
  }
}`,...(_=(B=w.parameters)==null?void 0:B.docs)==null?void 0:_.source}}};var I,Q,D;v.parameters={...v.parameters,docs:{...(I=v.parameters)==null?void 0:I.docs,source:{originalSource:`{
  args: {
    index: 2,
    question: {
      id: 'q-3',
      questionNumber: 3,
      content: 'Nêu ý nghĩa lịch sử của chiến thắng Điện Biên Phủ.',
      type: 'ESSAY_LONG',
      points: 3,
      rubric: {
        keywords: ['lừng lẫy năm châu', 'chấn động địa cầu', '1954', 'thực dân Pháp']
      },
      parserConfidence: 0.65,
      parserWarnings: ['Low OCR confidence on source page 4'],
      truncated: false
    },
    questionScore: 3
  }
}`,...(D=(Q=v.parameters)==null?void 0:Q.docs)==null?void 0:D.source}}};var L,R,W;y.parameters={...y.parameters,docs:{...(L=y.parameters)==null?void 0:L.docs,source:{originalSource:`{
  args: {
    index: 0,
    question: {
      id: 'coloring-question',
      questionNumber: 1,
      content: 'Color the circle.',
      type: 'ESSAY_SHORT',
      points: 1,
      parserConfidence: 1,
      truncated: false,
      coloringEnabled: true
    },
    questionImageData: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="240" height="120"%3E%3Ccircle cx="120" cy="60" r="50" fill="white" stroke="black"/%3E%3C/svg%3E',
    onColoringEnabledChange: () => {}
  }
}`,...(W=(R=y.parameters)==null?void 0:R.docs)==null?void 0:W.source}}};var Y,z,F;j.parameters={...j.parameters,docs:{...(Y=j.parameters)==null?void 0:Y.docs,source:{originalSource:`{
  args: {
    index: 3,
    question: {
      id: 'q-4',
      questionNumber: 4,
      content: 'Chọn biển báo chỉ dẫn hướng đi bắt buộc:',
      type: 'MCQ',
      points: 1,
      options: ['Biển 1 data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80" viewBox="0 0 80 80"><circle cx="40" cy="40" r="35" fill="%232563eb"/><path d="M25 40h30M45 30l10 10-10 10" stroke="%23ffffff" stroke-width="6" fill="none"/></svg>', 'Biển 2 data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80" viewBox="0 0 80 80"><circle cx="40" cy="40" r="35" fill="%23dc2626"/><path d="M25 25l30 30M55 25l-30 30" stroke="%23ffffff" stroke-width="6"/></svg>'],
      correctAnswer: 'A',
      parserConfidence: 0.99,
      truncated: false
    },
    questionScore: 1,
    selectedCorrectAnswer: 'A'
  }
}`,...(F=(z=j.parameters)==null?void 0:z.docs)==null?void 0:F.source}}};const xe=["MultipleChoice","Calculation","EssayWithRubric","ColoringQuestion","MultipleChoiceWithOptionsImages"];export{w as Calculation,y as ColoringQuestion,v as EssayWithRubric,b as MultipleChoice,j as MultipleChoiceWithOptionsImages,xe as __namedExportsOrder,ge as default};
