import{j as u}from"./jsx-runtime-DFAAy_2V.js";import{r as w}from"./index-Bc2G9s8g.js";import{E as c}from"./ExamIntegrityPictureColoring-BWQz36FE.js";const g='data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="480" height="240"%3E%3Crect width="480" height="240" fill="white"/%3E%3Ccircle cx="240" cy="120" r="95" fill="none" stroke="black" stroke-width="3"/%3E%3C/svg%3E',h={title:"Organisms/ExamIntegrityPictureColoring",component:c},r={render:()=>{const[m,d]=w.useState({strokes:[]});return u.jsx(c,{imageData:g,drawing:m,onChange:d})}},e={args:{imageData:g,readOnly:!0,drawing:{strokes:[{color:"#2563eb",width:.01,points:[{x:.3,y:.5},{x:.7,y:.5}]}]}}};var t,n,a;r.parameters={...r.parameters,docs:{...(t=r.parameters)==null?void 0:t.docs,source:{originalSource:`{
  render: () => {
    const [drawing, setDrawing] = useState<PictureDrawing>({
      strokes: []
    });
    return <ExamIntegrityPictureColoring imageData={imageData} drawing={drawing} onChange={setDrawing} />;
  }
}`,...(a=(n=r.parameters)==null?void 0:n.docs)==null?void 0:a.source}}};var s,o,i;e.parameters={...e.parameters,docs:{...(s=e.parameters)==null?void 0:s.docs,source:{originalSource:`{
  args: {
    imageData,
    readOnly: true,
    drawing: {
      strokes: [{
        color: '#2563eb',
        width: 0.01,
        points: [{
          x: 0.3,
          y: 0.5
        }, {
          x: 0.7,
          y: 0.5
        }]
      }]
    }
  }
}`,...(i=(o=e.parameters)==null?void 0:o.docs)==null?void 0:i.source}}};const E=["Interactive","Submitted"];export{r as Interactive,e as Submitted,E as __namedExportsOrder,h as default};
