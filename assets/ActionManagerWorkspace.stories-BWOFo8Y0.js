import{j as m}from"./jsx-runtime-DFAAy_2V.js";import{r as p}from"./index-Bc2G9s8g.js";import{A as a}from"./ActionManagerWorkspace-Ahjb8AMG.js";import"./cn-DOIGBiOF.js";import"./Button-CHA6iI3F.js";import"./Skeleton-BFTnpoLa.js";import"./Spinner-C2aUPMhl.js";import"./EmptyState-D1RQUAPS.js";import"./createLucideIcon-B_AfoRjS.js";import"./SearchBar-BepS7f8w.js";import"./search-BA6qmz_L.js";import"./x-DiakLl4d.js";import"./ActionManagerCard-C6zlDSSc.js";import"./ProgressBar-COXiRCBm.js";import"./Chart-D1qOowQn.js";import"./Card-C-7XTUWd.js";import"./trash-2-DVbRFama.js";import"./circle-pause-wd3rsMjQ.js";import"./circle-check-big-_47MqO2-.js";import"./circle-BMSDTYTK.js";import"./star-B-_-sMi4.js";import"./rotate-ccw-BEUduWBi.js";import"./download-BiTzWxBw.js";import"./arrow-right-DkUy8Jrt.js";const V={title:"Organisms/ActionManagerWorkspace",component:a,tags:["autodocs"],parameters:{layout:"padded"}},t=[{hash:"e94c8b2a",name:"Lazada Price Poller",status:"ACTIVE",numberOfJobs:142,numberOfSuccessJobs:139,numberOfFailureJobs:3,numberOfPendingJobs:0,numberOfScheduleJobs:1,createdAt:17e8,isFavorite:!0,description:"Monitors electronic product prices and notifies Slack channel."},{hash:"a71f3c09",name:"Hasaki Deal Scraper",status:"PAUSED",numberOfJobs:48,numberOfSuccessJobs:36,numberOfFailureJobs:12,numberOfPendingJobs:0,numberOfScheduleJobs:0,createdAt:17e8}],e={render:()=>{const[r,c]=p.useState(t[0].hash);return m.jsx(a,{actions:t,selectedHash:r,onSelectAction:i=>c(i.hash),onOpenDetail:()=>{},recentJobs:[{hash:"j-1",name:"job-sync-10294",status:"ACTIVE",executionStatus:"SUCCESS",startedAt:17e8},{hash:"j-2",name:"job-sync-10293",status:"ACTIVE",executionStatus:"FAILED",startedAt:169999e4}],callbacks:{onToggleFavorite:()=>{},onPause:()=>{},onRestore:()=>{},onArchive:()=>{},onExport:()=>{},onDelete:()=>{}}})}};var s,o,n;e.parameters={...e.parameters,docs:{...(s=e.parameters)==null?void 0:s.docs,source:{originalSource:`{
  render: () => {
    const [selectedHash, setSelectedHash] = useState(sampleActions[0].hash);
    return <ActionManagerWorkspace actions={sampleActions} selectedHash={selectedHash} onSelectAction={a => setSelectedHash(a.hash)} onOpenDetail={() => {}} recentJobs={[{
      hash: 'j-1',
      name: 'job-sync-10294',
      status: 'ACTIVE',
      executionStatus: 'SUCCESS',
      startedAt: 1700000000
    }, {
      hash: 'j-2',
      name: 'job-sync-10293',
      status: 'ACTIVE',
      executionStatus: 'FAILED',
      startedAt: 1699990000
    }]} callbacks={{
      onToggleFavorite: () => {},
      onPause: () => {},
      onRestore: () => {},
      onArchive: () => {},
      onExport: () => {},
      onDelete: () => {}
    }} />;
  }
}`,...(n=(o=e.parameters)==null?void 0:o.docs)==null?void 0:n.source}}};const M=["Interactive"];export{e as Interactive,M as __namedExportsOrder,V as default};
