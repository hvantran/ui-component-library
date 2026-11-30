import{C as W}from"./Chart-D1qOowQn.js";import"./jsx-runtime-DFAAy_2V.js";import"./index-Bc2G9s8g.js";import"./cn-DOIGBiOF.js";import"./Card-C-7XTUWd.js";const j={title:"Molecules/Chart",component:W,tags:["autodocs"],argTypes:{type:{control:"select",options:["donut","pie","bar","column","line","area"]},height:{control:{type:"range",min:180,max:500,step:20}}}},e={args:{type:"donut",title:"Job Execution Status",subtitle:"Distribution across all tracked jobs",centerValue:48,centerLabel:"Total Jobs",data:[{label:"Success",value:36,color:"#22c55e"},{label:"Failure",value:6,color:"#ef4444"},{label:"Pending",value:4,color:"#f59e0b"},{label:"Processing",value:2,color:"#3b82f6"}]}},a={args:{type:"pie",title:"Jobs by Category",subtitle:"IO vs CPU workload split",data:[{label:"IO Jobs",value:42,color:"#3b82f6"},{label:"CPU Jobs",value:18,color:"#8b5cf6"}]}},t={args:{type:"bar",title:"Top Failing Actions",subtitle:"Failed jobs per action",data:[{label:"Lazada Price Poller",value:5,color:"#ef4444",hint:"5 / 10 failed"},{label:"Hasaki Sync",value:2,color:"#f59e0b",hint:"2 / 8 failed"},{label:"Health Check",value:1,color:"#3b82f6",hint:"1 / 12 failed"}]}},n={args:{type:"column",title:"Action Execution Breakdown",subtitle:"Success vs Failure counts per action",yAxisTitle:"Jobs",categories:["Lazada Poller","Hasaki Sync","Tiki Scraper","Health Check"],series:[{name:"Success",data:[14,18,9,25],color:"#22c55e"},{name:"Failure",data:[5,2,1,0],color:"#ef4444"},{name:"Pending",data:[1,0,2,1],color:"#f59e0b"}]}},o={args:{type:"line",title:"Average Execution Duration",subtitle:"7-day trend in milliseconds",yAxisTitle:"Elapsed (ms)",categories:["Mon","Tue","Wed","Thu","Fri","Sat","Sun"],series:[{name:"IO Jobs",data:[1250,1180,1420,1310,1190,980,1050],color:"#3b82f6"},{name:"CPU Jobs",data:[420,460,410,510,490,390,405],color:"#8b5cf6"}]}},r={args:{type:"area",title:"Daily Job Throughput",subtitle:"Completed executions per day",yAxisTitle:"Executions",categories:["00:00","04:00","08:00","12:00","16:00","20:00"],series:[{name:"Completed",data:[18,24,52,68,61,39],color:"#06b6d4"}]}},s={args:{type:"column",title:"Stacked Job Status (Custom Highcharts Options)",subtitle:"Demonstrates full Highcharts.Options override support",categories:["Week 1","Week 2","Week 3","Week 4"],series:[{name:"Success",data:[40,45,52,48],color:"#22c55e"},{name:"Failure",data:[5,3,4,2],color:"#ef4444"}],options:{plotOptions:{column:{stacking:"normal"}}}}},l={args:{type:"bar",title:"Top Failing Actions",subtitle:"When no failures exist",data:[],emptyMessage:"No failures recorded"}};var i,c,u;e.parameters={...e.parameters,docs:{...(i=e.parameters)==null?void 0:i.docs,source:{originalSource:`{
  args: {
    type: 'donut',
    title: 'Job Execution Status',
    subtitle: 'Distribution across all tracked jobs',
    centerValue: 48,
    centerLabel: 'Total Jobs',
    data: [{
      label: 'Success',
      value: 36,
      color: '#22c55e'
    }, {
      label: 'Failure',
      value: 6,
      color: '#ef4444'
    }, {
      label: 'Pending',
      value: 4,
      color: '#f59e0b'
    }, {
      label: 'Processing',
      value: 2,
      color: '#3b82f6'
    }]
  }
}`,...(u=(c=e.parameters)==null?void 0:c.docs)==null?void 0:u.source}}};var d,p,b;a.parameters={...a.parameters,docs:{...(d=a.parameters)==null?void 0:d.docs,source:{originalSource:`{
  args: {
    type: 'pie',
    title: 'Jobs by Category',
    subtitle: 'IO vs CPU workload split',
    data: [{
      label: 'IO Jobs',
      value: 42,
      color: '#3b82f6'
    }, {
      label: 'CPU Jobs',
      value: 18,
      color: '#8b5cf6'
    }]
  }
}`,...(b=(p=a.parameters)==null?void 0:p.docs)==null?void 0:b.source}}};var m,g,y;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
  args: {
    type: 'bar',
    title: 'Top Failing Actions',
    subtitle: 'Failed jobs per action',
    data: [{
      label: 'Lazada Price Poller',
      value: 5,
      color: '#ef4444',
      hint: '5 / 10 failed'
    }, {
      label: 'Hasaki Sync',
      value: 2,
      color: '#f59e0b',
      hint: '2 / 8 failed'
    }, {
      label: 'Health Check',
      value: 1,
      color: '#3b82f6',
      hint: '1 / 12 failed'
    }]
  }
}`,...(y=(g=t.parameters)==null?void 0:g.docs)==null?void 0:y.source}}};var f,h,S;n.parameters={...n.parameters,docs:{...(f=n.parameters)==null?void 0:f.docs,source:{originalSource:`{
  args: {
    type: 'column',
    title: 'Action Execution Breakdown',
    subtitle: 'Success vs Failure counts per action',
    yAxisTitle: 'Jobs',
    categories: ['Lazada Poller', 'Hasaki Sync', 'Tiki Scraper', 'Health Check'],
    series: [{
      name: 'Success',
      data: [14, 18, 9, 25],
      color: '#22c55e'
    }, {
      name: 'Failure',
      data: [5, 2, 1, 0],
      color: '#ef4444'
    }, {
      name: 'Pending',
      data: [1, 0, 2, 1],
      color: '#f59e0b'
    }]
  }
}`,...(S=(h=n.parameters)==null?void 0:h.docs)==null?void 0:S.source}}};var k,v,C;o.parameters={...o.parameters,docs:{...(k=o.parameters)==null?void 0:k.docs,source:{originalSource:`{
  args: {
    type: 'line',
    title: 'Average Execution Duration',
    subtitle: '7-day trend in milliseconds',
    yAxisTitle: 'Elapsed (ms)',
    categories: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    series: [{
      name: 'IO Jobs',
      data: [1250, 1180, 1420, 1310, 1190, 980, 1050],
      color: '#3b82f6'
    }, {
      name: 'CPU Jobs',
      data: [420, 460, 410, 510, 490, 390, 405],
      color: '#8b5cf6'
    }]
  }
}`,...(C=(v=o.parameters)==null?void 0:v.docs)==null?void 0:C.source}}};var T,x,J;r.parameters={...r.parameters,docs:{...(T=r.parameters)==null?void 0:T.docs,source:{originalSource:`{
  args: {
    type: 'area',
    title: 'Daily Job Throughput',
    subtitle: 'Completed executions per day',
    yAxisTitle: 'Executions',
    categories: ['00:00', '04:00', '08:00', '12:00', '16:00', '20:00'],
    series: [{
      name: 'Completed',
      data: [18, 24, 52, 68, 61, 39],
      color: '#06b6d4'
    }]
  }
}`,...(J=(x=r.parameters)==null?void 0:x.docs)==null?void 0:J.source}}};var P,A,F;s.parameters={...s.parameters,docs:{...(P=s.parameters)==null?void 0:P.docs,source:{originalSource:`{
  args: {
    type: 'column',
    title: 'Stacked Job Status (Custom Highcharts Options)',
    subtitle: 'Demonstrates full Highcharts.Options override support',
    categories: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
    series: [{
      name: 'Success',
      data: [40, 45, 52, 48],
      color: '#22c55e'
    }, {
      name: 'Failure',
      data: [5, 3, 4, 2],
      color: '#ef4444'
    }],
    options: {
      plotOptions: {
        column: {
          stacking: 'normal'
        }
      }
    }
  }
}`,...(F=(A=s.parameters)==null?void 0:A.docs)==null?void 0:F.source}}};var O,E,H;l.parameters={...l.parameters,docs:{...(O=l.parameters)==null?void 0:O.docs,source:{originalSource:`{
  args: {
    type: 'bar',
    title: 'Top Failing Actions',
    subtitle: 'When no failures exist',
    data: [],
    emptyMessage: 'No failures recorded'
  }
}`,...(H=(E=l.parameters)==null?void 0:E.docs)==null?void 0:H.source}}};const w=["Donut","Pie","Bar","MultiSeriesColumn","LineTrend","AreaThroughput","StackedColumnOverride","Empty"];export{r as AreaThroughput,t as Bar,e as Donut,l as Empty,o as LineTrend,n as MultiSeriesColumn,a as Pie,s as StackedColumnOverride,w as __namedExportsOrder,j as default};
