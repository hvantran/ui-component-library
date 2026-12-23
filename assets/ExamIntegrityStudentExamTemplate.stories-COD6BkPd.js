import{j as e}from"./jsx-runtime-DFAAy_2V.js";import{r as s}from"./index-Bc2G9s8g.js";import{c as x}from"./cn-DOIGBiOF.js";import{c as B}from"./createLucideIcon-B_AfoRjS.js";import{X as z}from"./x-DiakLl4d.js";import{C as u}from"./Card-C-7XTUWd.js";import{B as p}from"./Button-CHA6iI3F.js";import{T as F}from"./TimerDisplay-CBS_2x-y.js";import"./clock-CNNG55KQ.js";/**
 * @license lucide-react v0.454.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const L=B("PanelRight",[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["path",{d:"M15 3v18",key:"14nvp0"}]]),o=({headerSlot:i,bannerSlot:t,questTrailSlot:f,navigationSlot:g,contentSlot:y,sidebarSlot:b,footerSlot:h,children:c,className:v,pageAccentClass:_,headerClass:A})=>{const[n,w]=s.useState(!1),N=s.useRef(null),j=s.useRef(null),k=s.useRef(null);s.useEffect(()=>{var a;n&&((a=j.current)==null||a.focus())},[n]);const m=()=>{var a;w(!1),(a=N.current)==null||a.focus()};return c&&!i&&!y?e.jsx("div",{className:x("min-h-screen bg-gradient-to-b from-[#f7fafc] to-[#e9eef6] dark:from-gray-900 dark:to-gray-800",v),children:c}):e.jsxs("div",{className:x("min-h-screen flex flex-col bg-gray-50 dark:bg-gray-900",_,v),children:[i&&e.jsx("header",{className:x("sticky top-0 z-40 w-full border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-800 shadow-[0_2px_8px_0_rgba(0,0,0,0.04)]",A),children:i}),t&&e.jsx("div",{className:"w-full",children:t}),f&&e.jsx("div",{className:"w-full",children:f}),g&&e.jsx("nav",{className:"w-full border-b border-gray-200 dark:border-gray-800 bg-gray-50/70 dark:bg-gray-900/70 px-3 sm:px-4 py-2",children:e.jsx("div",{className:"max-w-7xl mx-auto",children:g})}),e.jsx("div",{className:"flex-1 max-w-screen-2xl w-full mx-auto px-3 sm:px-6 md:px-8 py-4 sm:py-6 pb-24",children:e.jsx("main",{className:"flex flex-col gap-5 min-w-0",children:y})}),b&&e.jsxs(e.Fragment,{children:[e.jsxs("button",{type:"button",ref:N,"data-testid":"mobile-sidebar-toggle-btn",onClick:()=>w(!0),"aria-label":"Open exam tools and flagged questions","aria-expanded":n,className:"fixed bottom-4 right-4 z-30 p-3 rounded-full bg-blue-600 hover:bg-blue-700 text-white shadow-xl transition-transform active:scale-95 flex items-center gap-1.5 text-xs font-bold",children:[e.jsx(L,{size:16}),e.jsx("span",{children:"Overview"})]}),n&&e.jsxs(e.Fragment,{children:[e.jsx("div",{"data-testid":"mobile-exam-sidebar-backdrop",onClick:m,className:"fixed inset-0 bg-black/50 z-50","aria-hidden":"true"}),e.jsxs("aside",{"data-testid":"mobile-exam-sidebar",ref:k,role:"dialog","aria-modal":"true","aria-label":"Exam overview and tools",onKeyDown:a=>{var R;if(a.key==="Escape")m();else if(a.key==="Tab"){const r=(R=k.current)==null?void 0:R.querySelectorAll('button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])');if(!(r!=null&&r.length))return;const S=r[0],E=r[r.length-1];a.shiftKey&&document.activeElement===S?(a.preventDefault(),E.focus()):!a.shiftKey&&document.activeElement===E&&(a.preventDefault(),S.focus())}},className:"fixed inset-y-0 right-0 z-50 w-96 max-w-[90vw] bg-white dark:bg-gray-800 p-4 shadow-2xl overflow-y-auto flex flex-col",children:[e.jsxs("div",{className:"flex items-center justify-between pb-3 mb-3 border-b border-gray-200 dark:border-gray-700 shrink-0",children:[e.jsx("span",{className:"font-bold text-sm text-gray-900 dark:text-gray-100",children:"Exam Overview & Tools"}),e.jsx("button",{type:"button",ref:j,onClick:m,className:"p-1.5 rounded-lg text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-700","aria-label":"Close sidebar",children:e.jsx(z,{size:18})})]}),e.jsx("div",{className:"flex-1 overflow-y-auto",children:b})]})]})]}),h&&e.jsx("footer",{className:"sticky bottom-0 z-30 w-full border-t border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-800 py-3 px-3 sm:px-6 shadow-md",children:e.jsx("div",{className:"max-w-7xl mx-auto flex items-center justify-between",children:h})}),c]})};o.displayName="ExamIntegrityStudentExamTemplate";o.__docgenInfo={description:"",methods:[],displayName:"ExamIntegrityStudentExamTemplate",props:{headerSlot:{required:!1,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:""},bannerSlot:{required:!1,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:""},questTrailSlot:{required:!1,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:""},navigationSlot:{required:!1,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:""},contentSlot:{required:!1,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:""},sidebarSlot:{required:!1,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:""},footerSlot:{required:!1,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:""},children:{required:!1,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:""},className:{required:!1,tsType:{name:"string"},description:""},pageAccentClass:{required:!1,tsType:{name:"string"},description:""},headerClass:{required:!1,tsType:{name:"string"},description:""}}};const J={title:"Templates/ExamIntegrityStudentExamTemplate",component:o,tags:["autodocs"],parameters:{layout:"fullscreen"}},l={parameters:{docs:{description:{story:"The question uses the full workspace. Open Overview to access exam tools."}}},render:()=>e.jsx(o,{headerSlot:e.jsxs("div",{className:"max-w-7xl mx-auto px-6 py-4 flex items-center justify-between",children:[e.jsx("div",{className:"font-semibold text-lg text-gray-900 dark:text-gray-100",children:"CS301: Advanced Operating Systems Final"}),e.jsx(F,{initialSeconds:3540})]}),navigationSlot:e.jsx("div",{className:"flex items-center gap-2 overflow-x-auto",children:Array.from({length:10}).map((i,t)=>e.jsx("button",{className:`w-8 h-8 rounded-full text-xs font-semibold flex items-center justify-center ${t===2?"bg-blue-600 text-white":"bg-gray-200 text-gray-700 hover:bg-gray-300"}`,children:t+1},t))}),contentSlot:e.jsxs(u,{className:"p-6 space-y-4",children:[e.jsx("h2",{className:"text-xl font-bold text-gray-900 dark:text-gray-100",children:"Question 3 of 10"}),e.jsx("p",{className:"text-gray-700 dark:text-gray-300",children:"Explain the difference between preemptive and cooperative multitasking in modern kernels."}),e.jsx("textarea",{rows:8,className:"w-full border rounded-lg p-3 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none dark:bg-gray-800 dark:border-gray-700",placeholder:"Type your answer here..."})]}),sidebarSlot:e.jsxs(u,{className:"p-4 space-y-3",children:[e.jsx("h4",{className:"font-semibold text-sm text-gray-700 dark:text-gray-200",children:"Exam Instructions"}),e.jsx("p",{className:"text-xs text-gray-500",children:"Ensure webcam is visible at all times. Do not switch browser tabs or open external developer tools."})]}),footerSlot:e.jsxs(e.Fragment,{children:[e.jsx(p,{variant:"secondary",children:"Previous"}),e.jsxs("div",{className:"flex gap-3",children:[e.jsx(p,{variant:"outline",children:"Save Draft"}),e.jsx(p,{variant:"primary",children:"Next Question"})]})]})})},d={render:()=>e.jsx(o,{children:e.jsxs("div",{className:"max-w-4xl mx-auto py-12 px-6 space-y-6",children:[e.jsx("h1",{className:"text-2xl font-bold text-gray-900 dark:text-white",children:"Exam Session Active"}),e.jsx(u,{className:"p-6",children:e.jsx("p",{className:"text-gray-600 dark:text-gray-300",children:"This mode matches the exact StudentManExamLayout container used across exam sessions."})})]})})};var T,C,q;l.parameters={...l.parameters,docs:{...(T=l.parameters)==null?void 0:T.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: 'The question uses the full workspace. Open Overview to access exam tools.'
      }
    }
  },
  render: () => <ExamIntegrityStudentExamTemplate headerSlot={<div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="font-semibold text-lg text-gray-900 dark:text-gray-100">
            CS301: Advanced Operating Systems Final
          </div>
          <TimerDisplay initialSeconds={3540} />
        </div>} navigationSlot={<div className="flex items-center gap-2 overflow-x-auto">
          {Array.from({
      length: 10
    }).map((_, i) => <button key={i} className={\`w-8 h-8 rounded-full text-xs font-semibold flex items-center justify-center \${i === 2 ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}\`}>
              {i + 1}
            </button>)}
        </div>} contentSlot={<Card className="p-6 space-y-4">
          <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100">Question 3 of 10</h2>
          <p className="text-gray-700 dark:text-gray-300">
            Explain the difference between preemptive and cooperative multitasking in modern kernels.
          </p>
          <textarea rows={8} className="w-full border rounded-lg p-3 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none dark:bg-gray-800 dark:border-gray-700" placeholder="Type your answer here..." />
        </Card>} sidebarSlot={<Card className="p-4 space-y-3">
          <h4 className="font-semibold text-sm text-gray-700 dark:text-gray-200">Exam Instructions</h4>
          <p className="text-xs text-gray-500">
            Ensure webcam is visible at all times. Do not switch browser tabs or open external developer tools.
          </p>
        </Card>} footerSlot={<>
          <Button variant="secondary">Previous</Button>
          <div className="flex gap-3">
            <Button variant="outline">Save Draft</Button>
            <Button variant="primary">Next Question</Button>
          </div>
        </>} />
}`,...(q=(C=l.parameters)==null?void 0:C.docs)==null?void 0:q.source}}};var I,O,D;d.parameters={...d.parameters,docs:{...(I=d.parameters)==null?void 0:I.docs,source:{originalSource:`{
  render: () => <ExamIntegrityStudentExamTemplate>
      <div className="max-w-4xl mx-auto py-12 px-6 space-y-6">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Exam Session Active</h1>
        <Card className="p-6">
          <p className="text-gray-600 dark:text-gray-300">
            This mode matches the exact StudentManExamLayout container used across exam sessions.
          </p>
        </Card>
      </div>
    </ExamIntegrityStudentExamTemplate>
}`,...(D=(O=d.parameters)==null?void 0:O.docs)==null?void 0:D.source}}};const U=["Default","LayoutWrapperMode"];export{l as Default,d as LayoutWrapperMode,U as __namedExportsOrder,J as default};
