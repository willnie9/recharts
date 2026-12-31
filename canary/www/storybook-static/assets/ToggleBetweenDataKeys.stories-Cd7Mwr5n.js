import{r as p,R as t}from"./iframe-f4ZFO1qE.js";import{L as n}from"./LineChart-DHZJDffY.js";import{R as s}from"./zIndexSlice-Cq_EH6Ib.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-uiwrNumj.js";import{X as d}from"./XAxis-C2qoT1c0.js";import{Y as y}from"./YAxis-BkZWouez.js";import{L as u}from"./Legend-RdrTIDuH.js";import{L as h}from"./Line-D0LOoHzD.js";import{T as g}from"./Tooltip-B-VH65z7.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-DSLS4b1U.js";import"./resolveDefaultProps-DfCWt--k.js";import"./get-DkFe6FfX.js";import"./axisSelectors-B9EctDpw.js";import"./redux-toolkit.esm-o3ziQrtA.js";import"./index-Cd2rHm5F.js";import"./index-GS2h1_rv.js";import"./viewport-BFa8nmo5.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-sGlXbvsc.js";import"./index-D3ta5Wa3.js";import"./renderedTicksSlice-ByfgWlvS.js";import"./index-BVtxxyjy.js";import"./fillDefinitions-CM1uAbk2.js";import"./CartesianChart-C1Lax6L5.js";import"./chartDataContext-De4yz6S5.js";import"./CategoricalChart-BhD9oJwx.js";import"./getTicks-Du0dx4IF.js";import"./Text-CTKxgMl0.js";import"./ZIndexLayer-DfoegKLc.js";import"./CartesianAxis-C0bB1vRc.js";import"./tags-1ets24TJ.js";import"./Layer-kCnlZwv3.js";import"./Label-4YYiEqjZ.js";import"./types-BS9pOx6A.js";import"./zoomAnimationRegistry-B31MBr_I.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-_GmS0Z4K.js";import"./symbol-B1T8X7EU.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./Curve-CnA8TOQI.js";import"./step-B6HZ3hft.js";import"./useAnimationId-CjSY_6kL.js";import"./dataEntryStyles-AF7d8j3z.js";import"./ActivePoints-JPC3OOdp.js";import"./Dot-QYhnMgSt.js";import"./activeStyles-BoIFUXeM.js";import"./ErrorBarContext-B2jG9ahW.js";import"./SetGraphicalItem-BzOJFnUC.js";import"./useIsDotOffScreen-BdiJscBZ.js";import"./ActiveShapeUtils-CvlAKh0u.js";import"./useEffectiveDataKey-Bf5x_1OI.js";import"./Cross-MMBtWgrK.js";import"./Rectangle-CRQ_rRkv.js";import"./util-Dxo8gN5i.js";import"./Sector-Ce4G25dF.js";const wt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},xt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
  render: () => {
    const [dataKey, setDataKey] = useState('pv');
    return <>
        <button type="button" onClick={() => {
        if (dataKey === 'pv') {
          setDataKey('uv');
        } else {
          setDataKey('pv');
        }
      }}>
          Change Data Key
        </button>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart width={500} height={400} data={pageData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Legend />
            <Line type="monotone" dataKey={dataKey} stroke="#8884d8" activeDot={{
            r: 8
          }} />
            <Tooltip />
          </LineChart>
        </ResponsiveContainer>
      </>;
  }
}`,...(m=(i=e.parameters)==null?void 0:i.docs)==null?void 0:m.source}}};export{e as ToggleBetweenDataKeys,xt as __namedExportsOrder,wt as default};
