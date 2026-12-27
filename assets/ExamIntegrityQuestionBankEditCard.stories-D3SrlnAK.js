import{j as t}from"./jsx-runtime-DFAAy_2V.js";import{r as f}from"./index-Bc2G9s8g.js";import{B as x}from"./Button-CHA6iI3F.js";import{S as Q}from"./Select-MzxQnoU9.js";import{E as D}from"./ExamIntegrityMcqOptionsForm-CwoCG_Z7.js";import{E as V,v as F}from"./ExamIntegrityMatchingEditor-C40v7s_2.js";import{c as l}from"./cn-DOIGBiOF.js";import"./image-BiFBNdzW.js";import"./createLucideIcon-B_AfoRjS.js";import"./trash-2-DVbRFama.js";import"./x-DiakLl4d.js";import"./plus-a76MUymE.js";const P=[{value:"Easy",label:"Easy"},{value:"Medium",label:"Medium"},{value:"Hard",label:"Hard"}],c="border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100",k=({idPrefix:M="edit",initialValues:j,onSave:w,onCancel:N,isSaving:m=!1,difficultyOptions:A=P,className:S})=>{const[a,u]=f.useState(j),[p,g]=f.useState(null),s=(e,n)=>u(r=>({...r,[e]:n})),T=(e,n)=>u(r=>{const i=[...r.options];return i[e]=n,{...r,options:i}}),q=(e,n)=>u(r=>{const i=[...r.optionImages];return i[e]=n,{...r,optionImages:i}});return t.jsxs("div",{className:l("rounded-lg p-4 shadow-lg bg-white dark:bg-gray-900 border-2 border-l-4 border-primary-500",S),children:[t.jsx("p",{className:"text-xs font-semibold tracking-wide uppercase mb-2 text-primary-600 dark:text-primary-400",children:"Edit Question"}),t.jsx("textarea",{className:l(c,"resize-y min-h-[72px] w-full mb-2"),placeholder:"Question Content",rows:3,value:a.content,onChange:e=>s("content",e.target.value)}),t.jsx("div",{className:"flex gap-2 mb-2",children:t.jsx(Q,{value:a.difficulty,onChange:e=>s("difficulty",e.target.value),options:A,className:"flex-1"})}),a.type==="MCQ"&&t.jsx(D,{options:a.options,optionImages:a.optionImages,correctAnswer:a.correctAnswer,idPrefix:M,onOptionChange:T,onOptionImageChange:q,onCorrectAnswerChange:e=>s("correctAnswer",e)}),a.type.startsWith("MATCHING_")&&t.jsx(V,{value:a.matching,onChange:e=>s("matching",e)}),t.jsxs("div",{className:"flex gap-2 mb-3",children:[t.jsx("input",{type:"number",className:l(c,"w-24"),placeholder:"Points",min:0,value:a.points,onChange:e=>s("points",Number(e.target.value))}),t.jsx("input",{className:l(c,"flex-1"),placeholder:"Tags / Keywords (comma separated)",value:a.tags,onChange:e=>s("tags",e.target.value)})]}),t.jsxs("label",{className:"inline-flex items-center gap-1.5 mb-2 px-3 py-1.5 text-sm border border-gray-300 dark:border-gray-600 rounded-lg cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800 transition text-gray-700 dark:text-gray-300",children:["Upload Image",t.jsx("input",{type:"file",accept:"image/*",className:"hidden",onChange:async e=>{var i;const n=(i=e.target.files)==null?void 0:i[0];if(!n)return;const r=new FileReader;r.onload=O=>{var y;s("imageData",(y=O.target)==null?void 0:y.result)},r.readAsDataURL(n)}})]}),a.imageData&&t.jsx("div",{className:"mb-2",children:t.jsx("img",{src:a.imageData,alt:"Preview",className:"max-h-40 rounded-lg border border-gray-300 dark:border-gray-700"})}),p&&t.jsx("p",{role:"alert",className:"text-sm text-red-600",children:p}),t.jsxs("div",{className:"flex gap-2 justify-end",children:[t.jsx(x,{variant:"outlined",size:"sm",onClick:N,disabled:m,children:"Cancel"}),t.jsx(x,{variant:"primary",size:"sm",onClick:()=>{const e=a.type.startsWith("MATCHING_")?F(a.matching):null;if(e){g(e);return}g(null),w(a)},disabled:m,children:m?"Saving…":"Save Changes"})]})]})};k.__docgenInfo={description:"",methods:[],displayName:"ExamIntegrityQuestionBankEditCard",props:{idPrefix:{required:!1,tsType:{name:"string"},description:"",defaultValue:{value:"'edit'",computed:!1}},initialValues:{required:!0,tsType:{name:"ExamIntegrityQuestionBankEditFormState"},description:""},onSave:{required:!0,tsType:{name:"signature",type:"function",raw:"(values: ExamIntegrityQuestionBankEditFormState) => void",signature:{arguments:[{type:{name:"ExamIntegrityQuestionBankEditFormState"},name:"values"}],return:{name:"void"}}},description:""},onCancel:{required:!0,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},isSaving:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},difficultyOptions:{required:!1,tsType:{name:"Array",elements:[{name:"signature",type:"object",raw:"{ value: string; label: string }",signature:{properties:[{key:"value",value:{name:"string",required:!0}},{key:"label",value:{name:"string",required:!0}}]}}],raw:"{ value: string; label: string }[]"},description:"",defaultValue:{value:`[
  { value: 'Easy', label: 'Easy' },
  { value: 'Medium', label: 'Medium' },
  { value: 'Hard', label: 'Hard' },
]`,computed:!1}},className:{required:!1,tsType:{name:"string"},description:""}}};const X={title:"Organisms/ExamIntegrityQuestionBankEditCard",component:k,parameters:{layout:"padded"}},o={args:{initialValues:{content:"What is the purpose of React keys?",type:"MCQ",difficulty:"Medium",options:["Identify unique items","Performance only","Styling hooks","Routing"],optionImages:[void 0,void 0,void 0,void 0],correctAnswer:"A",points:1,tags:"React, Virtual DOM"},onSave:()=>{},onCancel:()=>{},isSaving:!1}},d={args:{...o.args,initialValues:{content:"Match the animals",type:"MATCHING_1",difficulty:"Medium",options:[],optionImages:[],correctAnswer:"",points:2,tags:"",matching:{leftParts:[{id:"l1",text:"Cat"}],rightParts:[{id:"r1",text:"Animal"}],correctLinks:[{leftId:"l1",rightId:"r1"}]}}}};var h,v,b;o.parameters={...o.parameters,docs:{...(h=o.parameters)==null?void 0:h.docs,source:{originalSource:`{
  args: {
    initialValues: {
      content: 'What is the purpose of React keys?',
      type: 'MCQ',
      difficulty: 'Medium',
      options: ['Identify unique items', 'Performance only', 'Styling hooks', 'Routing'],
      optionImages: [undefined, undefined, undefined, undefined],
      correctAnswer: 'A',
      points: 1,
      tags: 'React, Virtual DOM'
    },
    onSave: () => {},
    onCancel: () => {},
    isSaving: false
  }
}`,...(b=(v=o.parameters)==null?void 0:v.docs)==null?void 0:b.source}}};var I,C,E;d.parameters={...d.parameters,docs:{...(I=d.parameters)==null?void 0:I.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    initialValues: {
      content: 'Match the animals',
      type: 'MATCHING_1',
      difficulty: 'Medium',
      options: [],
      optionImages: [],
      correctAnswer: '',
      points: 2,
      tags: '',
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
    }
  }
}`,...(E=(C=d.parameters)==null?void 0:C.docs)==null?void 0:E.source}}};const Z=["Default","Matching"];export{o as Default,d as Matching,Z as __namedExportsOrder,X as default};
