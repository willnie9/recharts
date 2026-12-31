import{R as t}from"./iframe-f4ZFO1qE.js";import{g as c}from"./utils-ePvtT4un.js";import{S as a}from"./ScatterChartArgs-NHaQNN0b.js";import{a as d}from"./Coordinate-geWwP0Ct.js";import{S as i}from"./ScatterChart-DESyQVjb.js";import{R as g}from"./zIndexSlice-Cq_EH6Ib.js";import{X as S}from"./XAxis-C2qoT1c0.js";import{Y as h}from"./YAxis-BkZWouez.js";import{S as A}from"./Scatter-Dwe8Df49.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-DSLS4b1U.js";import"./resolveDefaultProps-DfCWt--k.js";import"./get-DkFe6FfX.js";import"./axisSelectors-B9EctDpw.js";import"./redux-toolkit.esm-o3ziQrtA.js";import"./index-Cd2rHm5F.js";import"./index-GS2h1_rv.js";import"./viewport-BFa8nmo5.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-sGlXbvsc.js";import"./index-D3ta5Wa3.js";import"./renderedTicksSlice-ByfgWlvS.js";import"./index-BVtxxyjy.js";import"./fillDefinitions-CM1uAbk2.js";import"./CartesianChart-C1Lax6L5.js";import"./chartDataContext-De4yz6S5.js";import"./CategoricalChart-BhD9oJwx.js";import"./CartesianAxis-C0bB1vRc.js";import"./tags-1ets24TJ.js";import"./Layer-kCnlZwv3.js";import"./Text-CTKxgMl0.js";import"./ZIndexLayer-DfoegKLc.js";import"./Label-4YYiEqjZ.js";import"./types-BS9pOx6A.js";import"./getTicks-Du0dx4IF.js";import"./zoomAnimationRegistry-B31MBr_I.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./dataEntryStyles-AF7d8j3z.js";import"./tooltipContext-BM8aBQqS.js";import"./Curve-CnA8TOQI.js";import"./step-B6HZ3hft.js";import"./path-BBMZd4YL.js";import"./Symbols-_GmS0Z4K.js";import"./symbol-B1T8X7EU.js";import"./ActiveShapeUtils-CvlAKh0u.js";import"./ErrorBarContext-B2jG9ahW.js";import"./activeRowSelectors-o2njfVdr.js";import"./activeStyles-BoIFUXeM.js";import"./useAnimationId-CjSY_6kL.js";import"./SetGraphicalItem-BzOJFnUC.js";import"./useEffectiveDataKey-Bf5x_1OI.js";const At={argTypes:a,component:i},r={name:"Simple",render:p=>{const{data:n,...s}=p;return t.createElement(g,{width:"100%",height:400},t.createElement(i,{...s},t.createElement(S,{dataKey:"x"}),t.createElement(h,{dataKey:"y"}),t.createElement(A,{data:n})))},args:{...c(a),data:d,margin:{top:0,right:0,bottom:0,left:0}}},ft=["API"];var o,e,m;r.parameters={...r.parameters,docs:{...(o=r.parameters)==null?void 0:o.docs,source:{originalSource:`{
  name: 'Simple',
  render: (args: Args) => {
    const {
      data,
      ...rest
    } = args;
    return <ResponsiveContainer width="100%" height={400}>
        <ScatterChart {...rest}>
          <XAxis dataKey="x" />
          <YAxis dataKey="y" />
          <Scatter data={data} />
        </ScatterChart>
      </ResponsiveContainer>;
  },
  args: {
    ...getStoryArgsFromArgsTypesObject(ScatterChartArgs),
    data: coordinateData,
    margin: {
      top: 0,
      right: 0,
      bottom: 0,
      left: 0
    }
  }
}`,...(m=(e=r.parameters)==null?void 0:e.docs)==null?void 0:m.source}}};export{r as API,ft as __namedExportsOrder,At as default};
