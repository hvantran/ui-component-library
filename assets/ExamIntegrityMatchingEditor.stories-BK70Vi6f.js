import{j as m}from"./jsx-runtime-DFAAy_2V.js";import{r as g}from"./index-Bc2G9s8g.js";import{E as c}from"./ExamIntegrityMatchingEditor-C40v7s_2.js";import"./trash-2-DVbRFama.js";import"./createLucideIcon-B_AfoRjS.js";import"./x-DiakLl4d.js";import"./plus-a76MUymE.js";const y={title:"Organisms/ExamIntegrityMatchingEditor",component:c},t={args:{value:{leftParts:[{id:"l1",text:"Cat"},{id:"l2",text:"Rose"}],rightParts:[{id:"r1",text:"Animal"},{id:"r2",text:"Plant"}],correctLinks:[{leftId:"l1",rightId:"r1"}]},onChange:()=>{}},render:function(e){const[d,u]=g.useState(e.value);return m.jsx(c,{...e,value:d,onChange:u})}},r={args:{value:{leftParts:[],rightParts:[],correctLinks:[]},onChange:()=>{}},render:t.render};var n,a,s;t.parameters={...t.parameters,docs:{...(n=t.parameters)==null?void 0:n.docs,source:{originalSource:`{
  args: {
    value: {
      leftParts: [{
        id: 'l1',
        text: 'Cat'
      }, {
        id: 'l2',
        text: 'Rose'
      }],
      rightParts: [{
        id: 'r1',
        text: 'Animal'
      }, {
        id: 'r2',
        text: 'Plant'
      }],
      correctLinks: [{
        leftId: 'l1',
        rightId: 'r1'
      }]
    },
    onChange: () => {}
  },
  render: function EditorStory(args) {
    const [value, setValue] = useState<MatchingQuestion | null | undefined>(args.value);
    return <ExamIntegrityMatchingEditor {...args} value={value} onChange={setValue} />;
  }
}`,...(s=(a=t.parameters)==null?void 0:a.docs)==null?void 0:s.source}}};var o,i,l;r.parameters={...r.parameters,docs:{...(o=r.parameters)==null?void 0:o.docs,source:{originalSource:`{
  args: {
    value: {
      leftParts: [],
      rightParts: [],
      correctLinks: []
    },
    onChange: () => {}
  },
  render: Default.render
}`,...(l=(i=r.parameters)==null?void 0:i.docs)==null?void 0:l.source}}};const I=["Default","Empty"];export{t as Default,r as Empty,I as __namedExportsOrder,y as default};
