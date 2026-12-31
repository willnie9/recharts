import{R as t}from"./iframe-f4ZFO1qE.js";import{E as a}from"./RechartsWrapper-DSLS4b1U.js";import{R as p}from"./zIndexSlice-Cq_EH6Ib.js";import{C as n}from"./ComposedChart-Bx51j1ch.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-D0LOoHzD.js";import{X as l}from"./XAxis-C2qoT1c0.js";import{Y as h}from"./YAxis-BkZWouez.js";import{L as c}from"./Legend-RdrTIDuH.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DfCWt--k.js";import"./get-DkFe6FfX.js";import"./axisSelectors-B9EctDpw.js";import"./redux-toolkit.esm-o3ziQrtA.js";import"./index-Cd2rHm5F.js";import"./index-GS2h1_rv.js";import"./viewport-BFa8nmo5.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-sGlXbvsc.js";import"./index-D3ta5Wa3.js";import"./renderedTicksSlice-ByfgWlvS.js";import"./index-BVtxxyjy.js";import"./fillDefinitions-CM1uAbk2.js";import"./CartesianChart-C1Lax6L5.js";import"./chartDataContext-De4yz6S5.js";import"./CategoricalChart-BhD9oJwx.js";import"./once-Cymp7K-m.js";import"./Layer-kCnlZwv3.js";import"./Curve-CnA8TOQI.js";import"./types-BS9pOx6A.js";import"./step-B6HZ3hft.js";import"./path-BBMZd4YL.js";import"./zoomAnimationRegistry-B31MBr_I.js";import"./useAnimationId-CjSY_6kL.js";import"./dataEntryStyles-AF7d8j3z.js";import"./Label-4YYiEqjZ.js";import"./Text-CTKxgMl0.js";import"./ZIndexLayer-DfoegKLc.js";import"./ActivePoints-JPC3OOdp.js";import"./Dot-QYhnMgSt.js";import"./Symbols-_GmS0Z4K.js";import"./symbol-B1T8X7EU.js";import"./activeStyles-BoIFUXeM.js";import"./ErrorBarContext-B2jG9ahW.js";import"./SetGraphicalItem-BzOJFnUC.js";import"./useIsDotOffScreen-BdiJscBZ.js";import"./ActiveShapeUtils-CvlAKh0u.js";import"./useEffectiveDataKey-Bf5x_1OI.js";import"./CartesianAxis-C0bB1vRc.js";import"./tags-1ets24TJ.js";import"./getTicks-Du0dx4IF.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";const ut={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},At=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
  name: 'usePlotAreaExample',
  render: (args: Args) => {
    return <ResponsiveContainer width={args.width} height={args.height}>
        <ComposedChart data={pageData} margin={args.margin} style={args.style}>
          <Line dataKey="pv" />
          <XAxis dataKey="name" />
          <YAxis />
          <Legend />
        </ComposedChart>
      </ResponsiveContainer>;
  },
  args: {
    width: '100%',
    height: 400,
    margin: {
      top: 30,
      right: 170,
      bottom: 30,
      left: 120
    },
    style: {
      border: '1px solid #ccc'
    }
  }
}`,...(m=(i=e.parameters)==null?void 0:i.docs)==null?void 0:m.source}}};export{e as UsePlotArea,At as __namedExportsOrder,ut as default};
