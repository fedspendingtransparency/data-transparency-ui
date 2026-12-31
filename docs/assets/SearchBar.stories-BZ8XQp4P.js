import{a,n}from"./rolldown-runtime-Dxh6kD9_.js";import{t}from"./react-DDri-pVZ.js";import{n as r,t as i}from"./throttle-DuJOtPhG.js";import{t as e}from"./prop-types-Nm3kPKt2.js";import{t as o}from"./jsx-runtime-CKGfaFLx.js";import{n as s,t as c}from"./dist-CFK58Xtf.js";var l,u;function d(){return(d=n((()=>{l=(a,n,t)=>!(a&&n===a||n&&a.length<t),u=(a,n)=>!(!n||a.target.value)})))()}var f,p,m,h,g;function _(){return(_=n((()=>{f=a(t(),1),i(),p=a(e(),1),s(),d(),m=o(),h={onSearch:p.default.func,minChars:p.default.number,isDisabled:p.default.bool,throttleOnChange:p.default.number,inputTitle:p.default.string,placeholder:p.default.string},g=({onSearch:a,minChars:n=2,isDisabled:t=!1,throttleOnChange:i=500,inputTitle:e=`Search Input`,placeholder:o=``})=>{let[s,d]=f.useState(``),[p,h]=f.useState(``),g=()=>{d(``),a(``),h(``)},_=r(a=>u(a,p)?g():d(a.target.value),i),v=()=>{let n=s.trim();a(n),d(n),h(n)},y=a=>(a.preventDefault(),l(s,p,n)?v():g()),b=`search`;return(s&&p===s||p&&s.length<n)&&(b=`times`),m.jsxs(`form`,{className:`usa-dt-search-bar`,children:[m.jsx(`input`,{className:`usa-dt-search-bar__input`,"aria-label":`Search Input`,title:e,value:s,type:`text`,disabled:t,onChange:_,placeholder:o}),m.jsx(`button`,{disabled:s.length<n&&!p||t,"aria-label":`Search Button`,title:b===`search`?`Submit Search Button`:`Remove Input Value Button`,onClick:y,className:`usa-dt-search-bar__button`,children:m.jsx(c,{icon:b})})]})},g.propTypes=h,g.__docgenInfo={description:``,methods:[],displayName:`SearchBar`,props:{minChars:{defaultValue:{value:`2`,computed:!1},description:``,type:{name:`number`},required:!1},isDisabled:{defaultValue:{value:`false`,computed:!1},description:``,type:{name:`bool`},required:!1},throttleOnChange:{defaultValue:{value:`500`,computed:!1},description:``,type:{name:`number`},required:!1},inputTitle:{defaultValue:{value:`'Search Input'`,computed:!1},description:``,type:{name:`string`},required:!1},placeholder:{defaultValue:{value:`''`,computed:!1},description:``,type:{name:`string`},required:!1},onSearch:{description:``,type:{name:`func`},required:!1}}}})))()}var v,y,b,x,S,C;function w(){return(w=n((()=>{_(),{within:v,userEvent:y,expect:b}=__STORYBOOK_MODULE_TEST__,x={title:`Tables/SearchBar`,component:g,tags:[`autodocs`]},S={play:async({canvasElement:a,step:n})=>{let t=v(a);await n(`Enter text & submit`,async()=>{await y.type(t.getByTitle(`Search Input`),`hello`,{delay:500}),await y.click(t.getByTitle(`Submit Search Button`)),b(t.getByTitle(`Remove Input Value Button`)).toBeTruthy()}),await n(`Clear submitted text`,async()=>{await y.click(t.getByTitle(`Remove Input Value Button`)),b(t.getByTitle(`Submit Search Button`)).toBeTruthy()}),await n(`Text too short`,async()=>{await y.type(t.getByTitle(`Search Input`),`hi`),b(t.getByTitle(`Submit Search Button`)).toBeDisabled()})},args:{minChars:5,isDisabled:!1,throttleOnChange:250,inputTitle:`Search Input`,placeholder:`Placeholder`,onSearch:()=>{}}},C=[`Default`],S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement,
    step
  }) => {
    const canvas = within(canvasElement);
    await step('Enter text & submit', async () => {
      await userEvent.type(canvas.getByTitle("Search Input"), 'hello', {
        delay: 500
      });
      await userEvent.click(canvas.getByTitle("Submit Search Button"));
      expect(canvas.getByTitle("Remove Input Value Button")).toBeTruthy();
    });
    await step('Clear submitted text', async () => {
      await userEvent.click(canvas.getByTitle("Remove Input Value Button"));
      expect(canvas.getByTitle("Submit Search Button")).toBeTruthy();
    });
    await step('Text too short', async () => {
      await userEvent.type(canvas.getByTitle("Search Input"), 'hi');
      expect(canvas.getByTitle("Submit Search Button")).toBeDisabled();
    });
  },
  args: {
    minChars: 5,
    isDisabled: false,
    throttleOnChange: 250,
    inputTitle: "Search Input",
    placeholder: "Placeholder",
    onSearch: () => {}
  }
}`,...S.parameters?.docs?.source}}}})))()}w();export{S as Default,C as __namedExportsOrder,x as default};