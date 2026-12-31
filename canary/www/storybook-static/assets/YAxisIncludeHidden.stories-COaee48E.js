import{r as f,R as e}from"./iframe-f4ZFO1qE.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-BkZWouez.js";import{p as n}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-Cq_EH6Ib.js";import{C as k}from"./ComposedChart-Bx51j1ch.js";import{X as K}from"./XAxis-C2qoT1c0.js";import{L as v}from"./Legend-RdrTIDuH.js";import{B as a}from"./Bar-B4MZITC3.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DfCWt--k.js";import"./get-DkFe6FfX.js";import"./Label-4YYiEqjZ.js";import"./Text-CTKxgMl0.js";import"./ZIndexLayer-DfoegKLc.js";import"./index-Cd2rHm5F.js";import"./index-GS2h1_rv.js";import"./PolarUtils-CTnnDHZv.js";import"./viewport-BFa8nmo5.js";import"./redux-toolkit.esm-o3ziQrtA.js";import"./zoomAnimationRegistry-B31MBr_I.js";import"./renderedTicksSlice-ByfgWlvS.js";import"./index-sGlXbvsc.js";import"./index-D3ta5Wa3.js";import"./axisSelectors-B9EctDpw.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-C0bB1vRc.js";import"./tags-1ets24TJ.js";import"./Layer-kCnlZwv3.js";import"./types-BS9pOx6A.js";import"./getTicks-Du0dx4IF.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./RechartsWrapper-DSLS4b1U.js";import"./index-BVtxxyjy.js";import"./fillDefinitions-CM1uAbk2.js";import"./CartesianChart-C1Lax6L5.js";import"./chartDataContext-De4yz6S5.js";import"./CategoricalChart-BhD9oJwx.js";import"./Symbols-_GmS0Z4K.js";import"./symbol-B1T8X7EU.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-AF7d8j3z.js";import"./Rectangle-CRQ_rRkv.js";import"./useAnimationId-CjSY_6kL.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CvlAKh0u.js";import"./tooltipContext-BM8aBQqS.js";import"./ErrorBarContext-B2jG9ahW.js";import"./activeRowSelectors-o2njfVdr.js";import"./activeStyles-BoIFUXeM.js";import"./SetGraphicalItem-BzOJFnUC.js";import"./getZIndexFromUnknown-CzH3UaGP.js";import"./useEffectiveDataKey-Bf5x_1OI.js";const He={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(n[0]),[o,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:n},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!o.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!o.includes("amt")}))))},args:A(d)},Le=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
  render: () => {
    const allKeys = Object.keys(pageData[0]);
    const [activeKeys, setActiveKeys] = useState(allKeys);

    /*
     * Toggles displayed bars when clicking on a legend item
     */
    const handleLegendClick: ComponentProps<typeof Legend>['onClick'] = (e: any) => {
      const key: string = e.dataKey;
      setActiveKeys(prev => prev.includes(key) ? prev.filter(k => k !== key) : [...prev, key]);
    };
    return <>
        <h4>
          Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if
          \`includeHidden\`
        </h4>
        <ResponsiveContainer width="100%" height={500}>
          <ComposedChart data={pageData}>
            <XAxis dataKey="name" scale="band" />
            <YAxis includeHidden />
            <Legend onClick={handleLegendClick} />
            <Bar dataKey="pv" fill="blue" hide={!activeKeys.includes('pv')} />
            <Bar dataKey="amt" fill="green" hide={!activeKeys.includes('amt')} />
          </ComposedChart>
        </ResponsiveContainer>
      </>;
  },
  args: getStoryArgsFromArgsTypesObject(YAxisArgs)
}`,...(p=(m=t.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};export{t as WithIncludeHidden,Le as __namedExportsOrder,He as default};
