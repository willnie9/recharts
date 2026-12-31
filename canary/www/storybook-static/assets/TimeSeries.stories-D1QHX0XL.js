import{R as e}from"./iframe-f4ZFO1qE.js";import{t as m}from"./Time-CZh6Vidc.js";import{X as s}from"./XAxis-C2qoT1c0.js";import{R as h}from"./zIndexSlice-Cq_EH6Ib.js";import{C as g}from"./ComposedChart-Bx51j1ch.js";import{L as x}from"./Line-D0LOoHzD.js";import{t as T,s as A,a as C,b as E,c as M,d as b,e as w,f as D,g as r}from"./diverging-Dlnc71xB.js";import{T as V}from"./Tooltip-B-VH65z7.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DfCWt--k.js";import"./get-DkFe6FfX.js";import"./CartesianAxis-C0bB1vRc.js";import"./tags-1ets24TJ.js";import"./redux-toolkit.esm-o3ziQrtA.js";import"./index-Cd2rHm5F.js";import"./index-GS2h1_rv.js";import"./Layer-kCnlZwv3.js";import"./Text-CTKxgMl0.js";import"./ZIndexLayer-DfoegKLc.js";import"./Label-4YYiEqjZ.js";import"./PolarUtils-CTnnDHZv.js";import"./viewport-BFa8nmo5.js";import"./types-BS9pOx6A.js";import"./getTicks-Du0dx4IF.js";import"./zoomAnimationRegistry-B31MBr_I.js";import"./renderedTicksSlice-ByfgWlvS.js";import"./index-sGlXbvsc.js";import"./index-D3ta5Wa3.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./axisSelectors-B9EctDpw.js";import"./RechartsWrapper-DSLS4b1U.js";import"./index-BVtxxyjy.js";import"./fillDefinitions-CM1uAbk2.js";import"./CartesianChart-C1Lax6L5.js";import"./chartDataContext-De4yz6S5.js";import"./CategoricalChart-BhD9oJwx.js";import"./once-Cymp7K-m.js";import"./Curve-CnA8TOQI.js";import"./step-B6HZ3hft.js";import"./path-BBMZd4YL.js";import"./useAnimationId-CjSY_6kL.js";import"./dataEntryStyles-AF7d8j3z.js";import"./ActivePoints-JPC3OOdp.js";import"./Dot-QYhnMgSt.js";import"./Symbols-_GmS0Z4K.js";import"./symbol-B1T8X7EU.js";import"./activeStyles-BoIFUXeM.js";import"./ErrorBarContext-B2jG9ahW.js";import"./SetGraphicalItem-BzOJFnUC.js";import"./useIsDotOffScreen-BdiJscBZ.js";import"./ActiveShapeUtils-CvlAKh0u.js";import"./useEffectiveDataKey-Bf5x_1OI.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-MMBtWgrK.js";import"./Rectangle-CRQ_rRkv.js";import"./util-Dxo8gN5i.js";import"./Sector-Ce4G25dF.js";const Pt={component:s},S={render:t=>e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,domain:["auto","auto"]}),e.createElement(x,{dataKey:"y"}))),args:{data:m}},i={...S,parameters:{controls:{include:["type","scale","domain","data"]}},argTypes:{scale:{options:[void 0,"auto","ordinal","time","point","linear"],control:{type:"radio"}},type:{options:[void 0,"category","number"],control:{type:"radio"}}}},k=r(".%L"),O=r(":%S"),K=r("%I:%M"),R=r("%I %p"),F=r("%a %d"),L=r("%b %d"),W=r("%B"),X=r("%Y");function B(t){return A(t)<t?k(t):C(t)<t?O(t):E(t)<t?K(t):M(t)<t?R(t):b(t)<t?w(t)<t?F(t):L(t):D(t)<t?W(t):X(t)}const a={...S,render:t=>{const p=t.data.map(o=>o.x).map(o=>o.valueOf()),n=T().domain([Math.min(...p),Math.max(...p)]).nice(),v={domain:n.domain().map(o=>o.valueOf()),scale:n,type:"number",ticks:n.ticks(5).map(o=>o.valueOf()),tickFormatter:B};return e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,...v}),e.createElement(x,{dataKey:"y"}),e.createElement(V,null)))},parameters:{controls:{include:["data"]}}},jt=["DefaultBehaviour","WithD3Scale"];var c,l,u;i.parameters={...i.parameters,docs:{...(c=i.parameters)==null?void 0:c.docs,source:{originalSource:`{
  ...StoryTemplate,
  parameters: {
    controls: {
      include: ['type', 'scale', 'domain', 'data']
    }
  },
  argTypes: {
    scale: {
      options: [undefined, 'auto', 'ordinal', 'time', 'point', 'linear'],
      control: {
        type: 'radio'
      }
    },
    type: {
      options: [undefined, 'category', 'number'],
      control: {
        type: 'radio'
      }
    }
  }
}`,...(u=(l=i.parameters)==null?void 0:l.docs)==null?void 0:u.source}}};var d,f,y;a.parameters={...a.parameters,docs:{...(d=a.parameters)==null?void 0:d.docs,source:{originalSource:`{
  ...StoryTemplate,
  render: (args: Args) => {
    const timeValues = args.data.map(row => row.x);
    // The d3 scaleTime domain requires numeric values
    const numericValues = timeValues.map(time => time.valueOf());
    // With .nice() we extend the domain nicely.
    const timeScale = scaleTime().domain([Math.min(...numericValues), Math.max(...numericValues)]).nice();
    const xAxisArgs: XAxisProps = {
      domain: timeScale.domain().map(date => date.valueOf()),
      // @ts-expect-error we need to wrap the d3 scales in unified interface
      scale: timeScale,
      type: 'number',
      ticks: timeScale.ticks(5).map(date => date.valueOf()),
      tickFormatter: multiFormat
    };
    return <ResponsiveContainer width="100%" height={400}>
        <ComposedChart data={timeData} margin={{
        top: 20,
        right: 20,
        bottom: 20,
        left: 20
      }}>
          <XAxis dataKey="x" {...args} {...xAxisArgs} />
          <Line dataKey="y" />
          <Tooltip />
        </ComposedChart>
      </ResponsiveContainer>;
  },
  parameters: {
    controls: {
      include: ['data']
    }
  }
}`,...(y=(f=a.parameters)==null?void 0:f.docs)==null?void 0:y.source}}};export{i as DefaultBehaviour,a as WithD3Scale,jt as __namedExportsOrder,Pt as default};
