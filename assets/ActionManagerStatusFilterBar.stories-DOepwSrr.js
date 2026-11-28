import{j as u}from"./jsx-runtime-DFAAy_2V.js";import{r as i}from"./index-Bc2G9s8g.js";import{A as e}from"./ActionManagerStatusFilterBar-tUJd-Bm5.js";import"./cn-DOIGBiOF.js";import"./createLucideIcon-B_AfoRjS.js";import"./circle-BMSDTYTK.js";import"./circle-check-big-_47MqO2-.js";import"./circle-pause-wd3rsMjQ.js";import"./trash-2-DVbRFama.js";const g={title:"Organisms/ActionManagerStatusFilterBar",component:e,tags:["autodocs"]},t={render:()=>{const[n,o]=i.useState("ALL");return u.jsx(e,{activeStatus:n,onStatusChange:o,counts:{ALL:12,INITIAL:2,ACTIVE:5,PAUSED:2,ARCHIVED:2,DELETED:1}})}};var r,a,s;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
  render: () => {
    const [status, setStatus] = useState<ActionStatusFilterValue>('ALL');
    return <ActionManagerStatusFilterBar activeStatus={status} onStatusChange={setStatus} counts={{
      ALL: 12,
      INITIAL: 2,
      ACTIVE: 5,
      PAUSED: 2,
      ARCHIVED: 2,
      DELETED: 1
    }} />;
  }
}`,...(s=(a=t.parameters)==null?void 0:a.docs)==null?void 0:s.source}}};const l=["Interactive"];export{t as Interactive,l as __namedExportsOrder,g as default};
