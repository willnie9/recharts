import{R as e}from"./iframe-f4ZFO1qE.js";import{R as i}from"./zIndexSlice-Cq_EH6Ib.js";import{C as n}from"./ComposedChart-Bx51j1ch.js";import{p}from"./Page-Cj8EiXz7.js";import{C as a}from"./CartesianGrid-uiwrNumj.js";import{X as s}from"./XAxis-C2qoT1c0.js";import{Y as c}from"./YAxis-BkZWouez.js";import{L as d}from"./Line-D0LOoHzD.js";import{R as g}from"./ReferenceLine-C0gipuyU.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DfCWt--k.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-o3ziQrtA.js";import"./index-Cd2rHm5F.js";import"./index-GS2h1_rv.js";import"./RechartsWrapper-DSLS4b1U.js";import"./axisSelectors-B9EctDpw.js";import"./viewport-BFa8nmo5.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-sGlXbvsc.js";import"./index-D3ta5Wa3.js";import"./renderedTicksSlice-ByfgWlvS.js";import"./index-BVtxxyjy.js";import"./fillDefinitions-CM1uAbk2.js";import"./CartesianChart-C1Lax6L5.js";import"./chartDataContext-De4yz6S5.js";import"./CategoricalChart-BhD9oJwx.js";import"./getTicks-Du0dx4IF.js";import"./Text-CTKxgMl0.js";import"./ZIndexLayer-DfoegKLc.js";import"./CartesianAxis-C0bB1vRc.js";import"./tags-1ets24TJ.js";import"./Layer-kCnlZwv3.js";import"./Label-4YYiEqjZ.js";import"./types-BS9pOx6A.js";import"./zoomAnimationRegistry-B31MBr_I.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./Curve-CnA8TOQI.js";import"./step-B6HZ3hft.js";import"./path-BBMZd4YL.js";import"./useAnimationId-CjSY_6kL.js";import"./dataEntryStyles-AF7d8j3z.js";import"./ActivePoints-JPC3OOdp.js";import"./Dot-QYhnMgSt.js";import"./Symbols-_GmS0Z4K.js";import"./symbol-B1T8X7EU.js";import"./activeStyles-BoIFUXeM.js";import"./ErrorBarContext-B2jG9ahW.js";import"./SetGraphicalItem-BzOJFnUC.js";import"./useIsDotOffScreen-BdiJscBZ.js";import"./ActiveShapeUtils-CvlAKh0u.js";import"./useEffectiveDataKey-Bf5x_1OI.js";import"./CartesianScaleHelper-C9Oze4oB.js";const he={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:p,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(a,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},le=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
  render: () => {
    return <ResponsiveContainer width="100%" height={500}>
        <ComposedChart data={pageData} margin={{
        top: 5,
        right: 30,
        left: 20,
        bottom: 5
      }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis type="number" />
          <Line dataKey="uv" />
          <ReferenceLine segment={[{
          x: 'Page A',
          y: 0
        }, {
          x: 'Page E',
          y: 1500
        }]} />
        </ComposedChart>
      </ResponsiveContainer>;
  }
}`,...(m=(o=t.parameters)==null?void 0:o.docs)==null?void 0:m.source}}};export{t as Segment,le as __namedExportsOrder,he as default};
