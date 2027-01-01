import{j as t}from"./jsx-runtime-DFAAy_2V.js";import{r as h}from"./index-Bc2G9s8g.js";import{B as x}from"./Button-CHA6iI3F.js";import{S as Q}from"./Select-MzxQnoU9.js";import{E as R}from"./ExamIntegrityMcqOptionsForm-CwoCG_Z7.js";import{E as H,v as F}from"./ExamIntegrityMatchingEditor-C40v7s_2.js";import{c as l}from"./cn-DOIGBiOF.js";import"./image-BiFBNdzW.js";import"./createLucideIcon-B_AfoRjS.js";import"./trash-2-DVbRFama.js";import"./x-DiakLl4d.js";import"./plus-a76MUymE.js";const B=[{value:"Easy",label:"Easy"},{value:"Medium",label:"Medium"},{value:"Hard",label:"Hard"}],g="border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100",A=({idPrefix:j="edit",initialValues:N,onSave:T,onCancel:O,isSaving:m=!1,difficultyOptions:D=B,className:_})=>{const[a,u]=h.useState(N),[p,y]=h.useState(null),n=(e,i)=>u(r=>({...r,[e]:i})),V=(e,i)=>u(r=>{const s=[...r.options];return s[e]=i,{...r,options:s}}),q=(e,i)=>u(r=>{const s=[...r.optionImages];return s[e]=i,{...r,optionImages:s}});return t.jsxs("div",{className:l("rounded-lg p-4 shadow-lg bg-white dark:bg-gray-900 border-2 border-l-4 border-primary-500",_),children:[t.jsx("p",{className:"text-xs font-semibold tracking-wide uppercase mb-2 text-primary-600 dark:text-primary-400",children:"Edit Question"}),t.jsx("textarea",{className:l(g,"resize-y min-h-[72px] w-full mb-2"),placeholder:"Question Content",rows:3,value:a.content,onChange:e=>n("content",e.target.value)}),t.jsx("div",{className:"flex gap-2 mb-2",children:t.jsx(Q,{value:a.difficulty,onChange:e=>n("difficulty",e.target.value),options:D,className:"flex-1"})}),a.type==="MCQ"&&t.jsx(R,{options:a.options,optionImages:a.optionImages,correctAnswer:a.correctAnswer,idPrefix:j,onOptionChange:V,onOptionImageChange:q,onCorrectAnswerChange:e=>n("correctAnswer",e)}),a.type.startsWith("MATCHING_")&&t.jsx(H,{value:a.matching,onChange:e=>n("matching",e)}),t.jsxs("div",{className:"flex gap-2 mb-3",children:[t.jsx("input",{type:"number",className:l(g,"w-24"),placeholder:"Points",min:0,value:a.points,onChange:e=>n("points",Number(e.target.value))}),t.jsx("input",{className:l(g,"flex-1"),placeholder:"Tags / Keywords (comma separated)",value:a.tags,onChange:e=>n("tags",e.target.value)})]}),t.jsxs("label",{className:"inline-flex items-center gap-1.5 mb-2 px-3 py-1.5 text-sm border border-gray-300 dark:border-gray-600 rounded-lg cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800 transition text-gray-700 dark:text-gray-300",children:["Upload Image",t.jsx("input",{type:"file",accept:"image/*",className:"hidden",onChange:async e=>{var s;const i=(s=e.target.files)==null?void 0:s[0];if(!i)return;const r=new FileReader;r.onload=P=>{var f;n("imageData",(f=P.target)==null?void 0:f.result)},r.readAsDataURL(i)}})]}),a.imageData&&t.jsx("div",{className:"mb-2",children:t.jsx("img",{src:a.imageData,alt:"Preview",className:"max-h-40 rounded-lg border border-gray-300 dark:border-gray-700"})}),a.imageData&&(a.type==="ESSAY_SHORT"||a.type==="ESSAY_LONG")&&t.jsxs("label",{className:"flex items-center gap-2 mb-3 text-sm text-gray-700 dark:text-gray-300",children:[t.jsx("input",{type:"checkbox",checked:a.coloringEnabled??!1,onChange:e=>n("coloringEnabled",e.target.checked)}),"Enable picture coloring"]}),p&&t.jsx("p",{role:"alert",className:"text-sm text-red-600",children:p}),t.jsxs("div",{className:"flex gap-2 justify-end",children:[t.jsx(x,{variant:"outlined",size:"sm",onClick:O,disabled:m,children:"Cancel"}),t.jsx(x,{variant:"primary",size:"sm",onClick:()=>{const e=a.type.startsWith("MATCHING_")?F(a.matching):null;if(e){y(e);return}y(null),T(a)},disabled:m,children:m?"Saving…":"Save Changes"})]})]})};A.__docgenInfo={description:"",methods:[],displayName:"ExamIntegrityQuestionBankEditCard",props:{idPrefix:{required:!1,tsType:{name:"string"},description:"",defaultValue:{value:"'edit'",computed:!1}},initialValues:{required:!0,tsType:{name:"ExamIntegrityQuestionBankEditFormState"},description:""},onSave:{required:!0,tsType:{name:"signature",type:"function",raw:"(values: ExamIntegrityQuestionBankEditFormState) => void",signature:{arguments:[{type:{name:"ExamIntegrityQuestionBankEditFormState"},name:"values"}],return:{name:"void"}}},description:""},onCancel:{required:!0,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},isSaving:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},difficultyOptions:{required:!1,tsType:{name:"Array",elements:[{name:"signature",type:"object",raw:"{ value: string; label: string }",signature:{properties:[{key:"value",value:{name:"string",required:!0}},{key:"label",value:{name:"string",required:!0}}]}}],raw:"{ value: string; label: string }[]"},description:"",defaultValue:{value:`[
  { value: 'Easy', label: 'Easy' },
  { value: 'Medium', label: 'Medium' },
  { value: 'Hard', label: 'Hard' },
]`,computed:!1}},className:{required:!1,tsType:{name:"string"},description:""}}};const te={title:"Organisms/ExamIntegrityQuestionBankEditCard",component:A,parameters:{layout:"padded"}},o={args:{initialValues:{content:"What is the purpose of React keys?",type:"MCQ",difficulty:"Medium",options:["Identify unique items","Performance only","Styling hooks","Routing"],optionImages:[void 0,void 0,void 0,void 0],correctAnswer:"A",points:1,tags:"React, Virtual DOM"},onSave:()=>{},onCancel:()=>{},isSaving:!1}},c={args:{...o.args,initialValues:{content:"Match the animals",type:"MATCHING_1",difficulty:"Medium",options:[],optionImages:[],correctAnswer:"",points:2,tags:"",matching:{leftParts:[{id:"l1",text:"Cat"}],rightParts:[{id:"r1",text:"Animal"}],correctLinks:[{leftId:"l1",rightId:"r1"}]}}}},d={args:{...o.args,initialValues:{content:"Color the picture",type:"ESSAY_SHORT",difficulty:"Medium",options:[],optionImages:[],correctAnswer:"",points:2,tags:"",imageData:'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="100" height="100"%3E%3Ccircle cx="50" cy="50" r="40" fill="white" stroke="black"/%3E%3C/svg%3E',coloringEnabled:!0}}};var v,b,E;o.parameters={...o.parameters,docs:{...(v=o.parameters)==null?void 0:v.docs,source:{originalSource:`{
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
}`,...(E=(b=o.parameters)==null?void 0:b.docs)==null?void 0:E.source}}};var C,w,I;c.parameters={...c.parameters,docs:{...(C=c.parameters)==null?void 0:C.docs,source:{originalSource:`{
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
}`,...(I=(w=c.parameters)==null?void 0:w.docs)==null?void 0:I.source}}};var k,S,M;d.parameters={...d.parameters,docs:{...(k=d.parameters)==null?void 0:k.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    initialValues: {
      content: 'Color the picture',
      type: 'ESSAY_SHORT',
      difficulty: 'Medium',
      options: [],
      optionImages: [],
      correctAnswer: '',
      points: 2,
      tags: '',
      imageData: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="100" height="100"%3E%3Ccircle cx="50" cy="50" r="40" fill="white" stroke="black"/%3E%3C/svg%3E',
      coloringEnabled: true
    }
  }
}`,...(M=(S=d.parameters)==null?void 0:S.docs)==null?void 0:M.source}}};const ae=["Default","Matching","EssayWithPictureColoring"];export{o as Default,d as EssayWithPictureColoring,c as Matching,ae as __namedExportsOrder,te as default};
