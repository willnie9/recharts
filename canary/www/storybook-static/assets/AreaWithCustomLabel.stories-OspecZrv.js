import{R as r}from"./iframe-f4ZFO1qE.js";import{R as c}from"./zIndexSlice-Cq_EH6Ib.js";import{C as d}from"./ComposedChart-Bx51j1ch.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-BeUXUMYp.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DfCWt--k.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-o3ziQrtA.js";import"./index-Cd2rHm5F.js";import"./index-GS2h1_rv.js";import"./RechartsWrapper-DSLS4b1U.js";import"./axisSelectors-B9EctDpw.js";import"./viewport-BFa8nmo5.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-sGlXbvsc.js";import"./index-D3ta5Wa3.js";import"./renderedTicksSlice-ByfgWlvS.js";import"./index-BVtxxyjy.js";import"./fillDefinitions-CM1uAbk2.js";import"./CartesianChart-C1Lax6L5.js";import"./chartDataContext-De4yz6S5.js";import"./CategoricalChart-BhD9oJwx.js";import"./once-Cymp7K-m.js";import"./Layer-kCnlZwv3.js";import"./dataEntryStyles-AF7d8j3z.js";import"./Label-4YYiEqjZ.js";import"./Text-CTKxgMl0.js";import"./ZIndexLayer-DfoegKLc.js";import"./ActivePoints-JPC3OOdp.js";import"./Dot-QYhnMgSt.js";import"./types-BS9pOx6A.js";import"./Symbols-_GmS0Z4K.js";import"./symbol-B1T8X7EU.js";import"./path-BBMZd4YL.js";import"./activeStyles-BoIFUXeM.js";import"./useAnimationId-CjSY_6kL.js";import"./SetGraphicalItem-BzOJFnUC.js";import"./useIsDotOffScreen-BdiJscBZ.js";import"./zoomAnimationRegistry-B31MBr_I.js";import"./ActiveShapeUtils-CvlAKh0u.js";import"./Curve-CnA8TOQI.js";import"./step-B6HZ3hft.js";import"./useEffectiveDataKey-Bf5x_1OI.js";const pt={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},st=["CustomizedLabel"];var m,a,p;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
  render: () => {
    return <ResponsiveContainer width="100%" height={surfaceHeight}>
        <ComposedChart width={surfaceWidth} height={surfaceHeight} margin={{
        top: 20,
        right: 20,
        bottom: 20,
        left: 20
      }} data={coordinateWithValueData}>
          <Area dataKey="y" isAnimationActive={false} label={renderLabel} />
        </ComposedChart>
      </ResponsiveContainer>;
  }
}`,...(p=(a=t.parameters)==null?void 0:a.docs)==null?void 0:p.source}}};export{t as CustomizedLabel,st as __namedExportsOrder,pt as default};
