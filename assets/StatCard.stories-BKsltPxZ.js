import{j as e}from"./jsx-runtime-DFAAy_2V.js";import{S as s}from"./StatCard-Dk4ap0Ap.js";import{A as n}from"./activity-CqX9Hcxv.js";import{C as d}from"./circle-check-big-_47MqO2-.js";import{Z as u}from"./zap-Aj5EZB9c.js";import{C as p}from"./clock-CNNG55KQ.js";import"./index-Bc2G9s8g.js";import"./cn-DOIGBiOF.js";import"./Card-C-7XTUWd.js";import"./createLucideIcon-B_AfoRjS.js";const A={title:"Molecules/StatCard",component:s,parameters:{layout:"centered"},tags:["autodocs"]},t={args:{title:"Total Templates",value:"2,845",change:{value:"+8.4%",isPositive:!0},description:"Active templates in system",icon:e.jsx(n,{className:"w-5 h-5"})}},a={render:()=>e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4 w-full max-w-4xl",children:[e.jsx(s,{title:"Completed Tasks",value:"14,290",change:{value:"+15.2%",isPositive:!0},icon:e.jsx(d,{className:"w-5 h-5 text-green-500"}),footer:"Updated 5m ago"}),e.jsx(s,{title:"Avg. Latency",value:"142ms",change:{value:"-3.8%",isPositive:!0},icon:e.jsx(u,{className:"w-5 h-5 text-blue-500"}),footer:"Across 12 endpoints"}),e.jsx(s,{title:"Pending Retries",value:"18",change:{value:"+4.1%",isPositive:!1},icon:e.jsx(p,{className:"w-5 h-5 text-amber-500"}),footer:"Requires attention"})]})};var r,i,o;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
  args: {
    title: 'Total Templates',
    value: '2,845',
    change: {
      value: '+8.4%',
      isPositive: true
    },
    description: 'Active templates in system',
    icon: <Activity className="w-5 h-5" />
  }
}`,...(o=(i=t.parameters)==null?void 0:i.docs)==null?void 0:o.source}}};var l,c,m;a.parameters={...a.parameters,docs:{...(l=a.parameters)==null?void 0:l.docs,source:{originalSource:`{
  render: () => <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full max-w-4xl">
      <StatCard title="Completed Tasks" value="14,290" change={{
      value: '+15.2%',
      isPositive: true
    }} icon={<CheckCircle className="w-5 h-5 text-green-500" />} footer="Updated 5m ago" />
      <StatCard title="Avg. Latency" value="142ms" change={{
      value: '-3.8%',
      isPositive: true
    }} icon={<Zap className="w-5 h-5 text-blue-500" />} footer="Across 12 endpoints" />
      <StatCard title="Pending Retries" value="18" change={{
      value: '+4.1%',
      isPositive: false
    }} icon={<Clock className="w-5 h-5 text-amber-500" />} footer="Requires attention" />
    </div>
}`,...(m=(c=a.parameters)==null?void 0:c.docs)==null?void 0:m.source}}};const S=["Default","MetricsRow"];export{t as Default,a as MetricsRow,S as __namedExportsOrder,A as default};
