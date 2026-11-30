import{j as e}from"./jsx-runtime-DFAAy_2V.js";import{r as q,R as l}from"./index-Bc2G9s8g.js";import{c as F}from"./cn-DOIGBiOF.js";import{B as H}from"./Breadcrumbs-DO4WTt5L.js";import{B as G}from"./Button-CHA6iI3F.js";import{V as P}from"./ViewModeToggle-D4HFJqYL.js";import{A as _}from"./ActionManagerCardGrid-B6cZI0Y4.js";import{A as W}from"./ActionManagerStatusFilterBar-CT2B7EeV.js";import{A as U}from"./ActionManagerWorkspace-Ahjb8AMG.js";import{D as K}from"./DataTable-rIY-BZBy.js";import{B as Q}from"./BoardView-BJ3JOmHF.js";import{F as X}from"./FloatingActions-CQe26Bj4.js";import{P as Y}from"./PageHeader-CjsV4vCz.js";import{c as Z}from"./createLucideIcon-B_AfoRjS.js";import{L as J}from"./layout-grid-Cgbzx6dM.js";import{L}from"./list-BwDpmaGF.js";import"./Skeleton-BFTnpoLa.js";import"./EmptyState-D1RQUAPS.js";import"./Pagination-zHtGXpsb.js";import"./chevron-left-CKd1PQWo.js";import"./chevron-right-DDBX69dD.js";import"./SearchBar-BepS7f8w.js";import"./search-BA6qmz_L.js";import"./x-DiakLl4d.js";import"./ActionManagerCard-C6zlDSSc.js";import"./ProgressBar-COXiRCBm.js";import"./Chart-D1qOowQn.js";import"./Card-C-7XTUWd.js";import"./trash-2-DVbRFama.js";import"./circle-pause-wd3rsMjQ.js";import"./circle-check-big-_47MqO2-.js";import"./circle-BMSDTYTK.js";import"./star-B-_-sMi4.js";import"./rotate-ccw-BEUduWBi.js";import"./download-BiTzWxBw.js";import"./layers-DLO7n8Zg.js";import"./Spinner-C2aUPMhl.js";import"./arrow-right-DkUy8Jrt.js";import"./Tooltip-DRcnShFR.js";import"./BoardColumn-CjAsaD2B.js";import"./Badge-An41I-r3.js";import"./plus-a76MUymE.js";/**
 * @license lucide-react v0.454.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $=Z("Columns2",[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["path",{d:"M12 3v18",key:"108xh3"}]]),ee=[{value:"board",label:"Board",icon:l.createElement(J,{size:16})},{value:"list",label:"List",icon:l.createElement(L,{size:16})}],r=({pageTitle:y="Action Summary",pageSubtitle:g,breadcrumbs:t,headerActions:s,tableProps:D,boardProps:o,workspaceProps:n,gridProps:m,statusFilterBarProps:S,viewMode:h,defaultViewMode:V="board",onViewModeChange:f,floatingActions:x,className:N})=>{const[z,R]=q.useState(V),i=h??z,A=a=>{h===void 0&&R(a),f==null||f(a)},d=!!(n||m),T=d?[...n?[{value:"workspace",label:"Workspace",icon:l.createElement($,{size:16})}]:[],...m?[{value:"grid",label:"Cards",icon:l.createElement(J,{size:16})}]:[],{value:"list",label:"List",icon:l.createElement(L,{size:16})}]:ee;return e.jsxs("div",{role:"main",className:F("w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-6 font-sans",N),children:[S?e.jsxs(e.Fragment,{children:[((t==null?void 0:t.length)||o||d||(s==null?void 0:s.length))&&e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3 pb-3 mb-4 border-b border-secondary-200 dark:border-secondary-800",children:[e.jsx("div",{children:t&&t.length>0&&e.jsx(H,{items:t})}),e.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[(o||d)&&e.jsx(P,{mode:i,modes:T,onChange:A,size:"sm"}),s==null?void 0:s.map(a=>e.jsx(G,{variant:a.isSecondary?"secondary":"primary",size:"sm",disabled:a.disabled,onClick:a.onClick,icon:a.actionIcon,children:a.actionLabel},a.actionName))]})]}),e.jsxs("div",{className:"flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-5",children:[e.jsxs("div",{className:"flex flex-col gap-0.5",children:[e.jsx("h1",{className:"text-2xl font-bold tracking-tight text-secondary-900 dark:text-white",children:y}),g&&e.jsx("p",{className:"text-xs text-secondary-500 dark:text-secondary-400",children:g})]}),e.jsx(W,{...S,className:"shrink-0"})]})]}):e.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-5",children:[e.jsx(Y,{title:y,subtitle:g,breadcrumbs:t,actions:s,className:"mb-0 pb-0 border-b-0"}),(o||d)&&e.jsx("div",{className:"shrink-0 self-start sm:self-center",children:e.jsx(P,{mode:i,modes:T,onChange:A})})]}),e.jsx("div",{className:"w-full",children:i==="workspace"&&n?e.jsx(U,{...n}):i==="grid"&&m?e.jsx(_,{...m}):i==="board"&&o?e.jsx(Q,{...o}):e.jsx(K,{...D})}),x&&x.length>0&&e.jsx(X,{actions:x})]})};r.displayName="ActionSummaryTemplate";r.__docgenInfo={description:"",methods:[],displayName:"ActionSummaryTemplate",props:{pageTitle:{required:!1,tsType:{name:"string"},description:"",defaultValue:{value:"'Action Summary'",computed:!1}},pageSubtitle:{required:!1,tsType:{name:"string"},description:""},breadcrumbs:{required:!1,tsType:{name:"Array",elements:[{name:"BreadcrumbItem"}],raw:"BreadcrumbItem[]"},description:""},headerActions:{required:!1,tsType:{name:"Array",elements:[{name:"GenericActionMetadata"}],raw:"GenericActionMetadata[]"},description:""},tableProps:{required:!0,tsType:{name:"DataTableProps",elements:[{name:"T"}],raw:"DataTableProps<T>"},description:""},boardProps:{required:!1,tsType:{name:"BoardViewProps"},description:""},workspaceProps:{required:!1,tsType:{name:"ActionManagerWorkspaceProps"},description:""},gridProps:{required:!1,tsType:{name:"ActionManagerCardGridProps"},description:""},statusFilterBarProps:{required:!1,tsType:{name:"ActionManagerStatusFilterBarProps"},description:""},viewMode:{required:!1,tsType:{name:"union",raw:"'workspace' | 'grid' | 'board' | 'list'",elements:[{name:"literal",value:"'workspace'"},{name:"literal",value:"'grid'"},{name:"literal",value:"'board'"},{name:"literal",value:"'list'"}]},description:""},defaultViewMode:{required:!1,tsType:{name:"union",raw:"'workspace' | 'grid' | 'board' | 'list'",elements:[{name:"literal",value:"'workspace'"},{name:"literal",value:"'grid'"},{name:"literal",value:"'board'"},{name:"literal",value:"'list'"}]},description:"",defaultValue:{value:"'board'",computed:!1}},onViewModeChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(mode: ActionSummaryViewMode) => void",signature:{arguments:[{type:{name:"union",raw:"'workspace' | 'grid' | 'board' | 'list'",elements:[{name:"literal",value:"'workspace'"},{name:"literal",value:"'grid'"},{name:"literal",value:"'board'"},{name:"literal",value:"'list'"}]},name:"mode"}],return:{name:"void"}}},description:""},floatingActions:{required:!1,tsType:{name:"Array",elements:[{name:"SpeedDialActionMetadata"}],raw:"SpeedDialActionMetadata[]"},description:""},className:{required:!1,tsType:{name:"string"},description:""}}};const He={title:"Templates/ActionSummaryTemplate",component:r,tags:["autodocs"],parameters:{layout:"fullscreen"}},B=[{id:"todo",title:"To Do",cardIds:["1"]},{id:"in_progress",title:"In Progress",cardIds:["2"]},{id:"done",title:"Done",cardIds:["3"]}],b={1:{id:"1",title:"Run database migration",subtitle:"Ops Team",status:"TODO"},2:{id:"2",title:"Sync product inventory",subtitle:"Poller Service",status:"IN_PROGRESS"},3:{id:"3",title:"Backup cluster volumes",subtitle:"Infra",status:"DONE"}},c={render:()=>e.jsx(r,{breadcrumbs:[{label:"Home",href:"#"},{label:"Action Board"}],defaultViewMode:"board",boardProps:{columns:B,cards:b,onCardClick:()=>{}},tableProps:{name:"Actions",columns:[{id:"id",label:"Action ID",isSortable:!0},{id:"title",label:"Title"},{id:"status",label:"Status"}],keyColumn:"id",pagingResult:{totalElements:3,content:Object.values(b)},pagingOptions:{pageIndex:0,pageSize:10,orderBy:"id",searchText:"",rowsPerPageOptions:[10,20,50],onPageChange:()=>{}}}})},u={render:()=>e.jsx(r,{breadcrumbs:[{label:"Home",href:"#"},{label:"Action List"}],defaultViewMode:"list",boardProps:{columns:B,cards:b},tableProps:{name:"Actions",columns:[{id:"id",label:"Action ID",isSortable:!0},{id:"title",label:"Title"},{id:"status",label:"Status"}],keyColumn:"id",pagingResult:{totalElements:3,content:Object.values(b)},pagingOptions:{pageIndex:0,pageSize:10,orderBy:"id",searchText:"",rowsPerPageOptions:[10,20,50],onPageChange:()=>{}}}})},p={render:()=>e.jsx(r,{pageTitle:"Actions",pageSubtitle:"Manage action lifecycles, monitor job health, and trigger runs.",breadcrumbs:[{label:"Actions",href:"#"},{label:"Summary"}],defaultViewMode:"workspace",statusFilterBarProps:{activeStatus:"ALL",onStatusChange:()=>{},counts:{ALL:2,INITIAL:0,ACTIVE:1,PAUSED:1,ARCHIVED:0,DELETED:0}},workspaceProps:{actions:[{hash:"e94c8b2a",name:"Lazada Price Poller",status:"ACTIVE",numberOfJobs:142,numberOfSuccessJobs:139,numberOfFailureJobs:3,numberOfPendingJobs:0,numberOfScheduleJobs:1},{hash:"c882a10f",name:"Tiki Review Harvester",status:"PAUSED",numberOfJobs:31,numberOfSuccessJobs:31,numberOfFailureJobs:0,numberOfPendingJobs:0,numberOfScheduleJobs:0}],selectedHash:"e94c8b2a",onSelectAction:()=>{}},gridProps:{actions:[{hash:"e94c8b2a",name:"Lazada Price Poller",status:"ACTIVE",numberOfJobs:142,numberOfSuccessJobs:139,numberOfFailureJobs:3,numberOfPendingJobs:0,numberOfScheduleJobs:1}],totalCount:1},tableProps:{name:"Actions",columns:[{id:"id",label:"Action ID",isSortable:!0},{id:"title",label:"Title"},{id:"status",label:"Status"}],keyColumn:"id",pagingResult:{totalElements:0,content:[]},pagingOptions:{pageIndex:0,pageSize:10,orderBy:"id",searchText:"",rowsPerPageOptions:[10,20,50],onPageChange:()=>{}}}})};var O,v,w;c.parameters={...c.parameters,docs:{...(O=c.parameters)==null?void 0:O.docs,source:{originalSource:`{
  render: () => <ActionSummaryTemplate breadcrumbs={[{
    label: 'Home',
    href: '#'
  }, {
    label: 'Action Board'
  }]} defaultViewMode="board" boardProps={{
    columns: sampleColumns,
    cards: sampleCards,
    onCardClick: () => {}
  }} tableProps={{
    name: 'Actions',
    columns: [{
      id: 'id',
      label: 'Action ID',
      isSortable: true
    }, {
      id: 'title',
      label: 'Title'
    }, {
      id: 'status',
      label: 'Status'
    }],
    keyColumn: 'id',
    pagingResult: {
      totalElements: 3,
      content: Object.values(sampleCards)
    },
    pagingOptions: {
      pageIndex: 0,
      pageSize: 10,
      orderBy: 'id',
      searchText: '',
      rowsPerPageOptions: [10, 20, 50],
      onPageChange: () => {}
    }
  }} />
}`,...(w=(v=c.parameters)==null?void 0:v.docs)==null?void 0:w.source}}};var C,I,j;u.parameters={...u.parameters,docs:{...(C=u.parameters)==null?void 0:C.docs,source:{originalSource:`{
  render: () => <ActionSummaryTemplate breadcrumbs={[{
    label: 'Home',
    href: '#'
  }, {
    label: 'Action List'
  }]} defaultViewMode="list" boardProps={{
    columns: sampleColumns,
    cards: sampleCards
  }} tableProps={{
    name: 'Actions',
    columns: [{
      id: 'id',
      label: 'Action ID',
      isSortable: true
    }, {
      id: 'title',
      label: 'Title'
    }, {
      id: 'status',
      label: 'Status'
    }],
    keyColumn: 'id',
    pagingResult: {
      totalElements: 3,
      content: Object.values(sampleCards)
    },
    pagingOptions: {
      pageIndex: 0,
      pageSize: 10,
      orderBy: 'id',
      searchText: '',
      rowsPerPageOptions: [10, 20, 50],
      onPageChange: () => {}
    }
  }} />
}`,...(j=(I=u.parameters)==null?void 0:I.docs)==null?void 0:j.source}}};var k,E,M;p.parameters={...p.parameters,docs:{...(k=p.parameters)==null?void 0:k.docs,source:{originalSource:`{
  render: () => <ActionSummaryTemplate pageTitle="Actions" pageSubtitle="Manage action lifecycles, monitor job health, and trigger runs." breadcrumbs={[{
    label: 'Actions',
    href: '#'
  }, {
    label: 'Summary'
  }]} defaultViewMode="workspace" statusFilterBarProps={{
    activeStatus: 'ALL',
    onStatusChange: () => {},
    counts: {
      ALL: 2,
      INITIAL: 0,
      ACTIVE: 1,
      PAUSED: 1,
      ARCHIVED: 0,
      DELETED: 0
    }
  }} workspaceProps={{
    actions: [{
      hash: 'e94c8b2a',
      name: 'Lazada Price Poller',
      status: 'ACTIVE',
      numberOfJobs: 142,
      numberOfSuccessJobs: 139,
      numberOfFailureJobs: 3,
      numberOfPendingJobs: 0,
      numberOfScheduleJobs: 1
    }, {
      hash: 'c882a10f',
      name: 'Tiki Review Harvester',
      status: 'PAUSED',
      numberOfJobs: 31,
      numberOfSuccessJobs: 31,
      numberOfFailureJobs: 0,
      numberOfPendingJobs: 0,
      numberOfScheduleJobs: 0
    }],
    selectedHash: 'e94c8b2a',
    onSelectAction: () => {}
  }} gridProps={{
    actions: [{
      hash: 'e94c8b2a',
      name: 'Lazada Price Poller',
      status: 'ACTIVE',
      numberOfJobs: 142,
      numberOfSuccessJobs: 139,
      numberOfFailureJobs: 3,
      numberOfPendingJobs: 0,
      numberOfScheduleJobs: 1
    }],
    totalCount: 1
  }} tableProps={{
    name: 'Actions',
    columns: [{
      id: 'id',
      label: 'Action ID',
      isSortable: true
    }, {
      id: 'title',
      label: 'Title'
    }, {
      id: 'status',
      label: 'Status'
    }],
    keyColumn: 'id',
    pagingResult: {
      totalElements: 0,
      content: []
    },
    pagingOptions: {
      pageIndex: 0,
      pageSize: 10,
      orderBy: 'id',
      searchText: '',
      rowsPerPageOptions: [10, 20, 50],
      onPageChange: () => {}
    }
  }} />
}`,...(M=(E=p.parameters)==null?void 0:E.docs)==null?void 0:M.source}}};const Ge=["BoardMode","ListMode","WorkspaceAndGridMode"];export{c as BoardMode,u as ListMode,p as WorkspaceAndGridMode,Ge as __namedExportsOrder,He as default};
