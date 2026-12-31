import{R as t}from"./iframe-f4ZFO1qE.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-Cq_EH6Ib.js";import{B as p}from"./BarChart-BC1EN6RG.js";import{X as l}from"./XAxis-C2qoT1c0.js";import{Y as h}from"./YAxis-BkZWouez.js";import{B as x}from"./Brush-0CoFBs_F.js";import{B as c}from"./Bar-B4MZITC3.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DfCWt--k.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-o3ziQrtA.js";import"./index-Cd2rHm5F.js";import"./index-GS2h1_rv.js";import"./RechartsWrapper-DSLS4b1U.js";import"./axisSelectors-B9EctDpw.js";import"./viewport-BFa8nmo5.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-sGlXbvsc.js";import"./index-D3ta5Wa3.js";import"./renderedTicksSlice-ByfgWlvS.js";import"./index-BVtxxyjy.js";import"./fillDefinitions-CM1uAbk2.js";import"./CartesianChart-C1Lax6L5.js";import"./chartDataContext-De4yz6S5.js";import"./CategoricalChart-BhD9oJwx.js";import"./CartesianAxis-C0bB1vRc.js";import"./tags-1ets24TJ.js";import"./Layer-kCnlZwv3.js";import"./Text-CTKxgMl0.js";import"./ZIndexLayer-DfoegKLc.js";import"./Label-4YYiEqjZ.js";import"./types-BS9pOx6A.js";import"./getTicks-Du0dx4IF.js";import"./zoomAnimationRegistry-B31MBr_I.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-AF7d8j3z.js";import"./Rectangle-CRQ_rRkv.js";import"./useAnimationId-CjSY_6kL.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CvlAKh0u.js";import"./tooltipContext-BM8aBQqS.js";import"./ErrorBarContext-B2jG9ahW.js";import"./activeRowSelectors-o2njfVdr.js";import"./activeStyles-BoIFUXeM.js";import"./SetGraphicalItem-BzOJFnUC.js";import"./getZIndexFromUnknown-CzH3UaGP.js";import"./useEffectiveDataKey-Bf5x_1OI.js";const ht={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,m]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:d=>{m(d)}}),t.createElement(c,{dataKey:"value"}))))}},xt=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
  render: () => {
    const [dragIndexes, setDragIndexes] = React.useState<BrushStartEndIndex>({
      startIndex: 0,
      endIndex: dateWithValueData.length - 1
    });
    return (
      // Calc compensates for the text above the chart
      <div style={{
        width: '100%',
        height: 'calc(100% - 84px)'
      }}>
        <div>
          Start index:
          {dragIndexes.startIndex}
        </div>
        <div>
          End index:
          {dragIndexes.endIndex}
        </div>
        <ResponsiveContainer>
          <BarChart data={dateWithValueData}>
            <XAxis dataKey="value" />
            <YAxis />
            <Brush dataKey="name" height={30} onDragEnd={indexes => {
              setDragIndexes(indexes as BrushStartEndIndex);
            }} />
            <Bar dataKey="value" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    );
  }
}`,...(o=(i=e.parameters)==null?void 0:i.docs)==null?void 0:o.source}}};export{e as WithBrushAndOnDragEnd,xt as __namedExportsOrder,ht as default};
