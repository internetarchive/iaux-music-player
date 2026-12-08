const Ei=function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerpolicy&&(s.referrerPolicy=r.referrerpolicy),r.crossorigin==="use-credentials"?s.credentials="include":r.crossorigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}};Ei();const Ti="modulepreload",$t={},Mi="./",Q=function(e,t){return!t||t.length===0?e():Promise.all(t.map(i=>{if(i=`${Mi}${i}`,i in $t)return;$t[i]=!0;const r=i.endsWith(".css"),s=r?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${i}"]${s}`))return;const a=document.createElement("link");if(a.rel=r?"stylesheet":Ti,r||(a.as="script",a.crossOrigin=""),a.href=i,document.head.appendChild(a),r)return new Promise((l,n)=>{a.addEventListener("load",l),a.addEventListener("error",()=>n(new Error(`Unable to preload CSS for ${i}`)))})})).then(()=>e())};function d(o,e,t,i){var r=arguments.length,s=r<3?e:i===null?i=Object.getOwnPropertyDescriptor(e,t):i,a;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")s=Reflect.decorate(o,e,t,i);else for(var l=o.length-1;l>=0;l--)(a=o[l])&&(s=(r<3?a(s):r>3?a(e,t,s):a(e,t))||s);return r>3&&s&&Object.defineProperty(e,t,s),s}/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Ae=window,at=Ae.ShadowRoot&&(Ae.ShadyCSS===void 0||Ae.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,nt=Symbol(),_t=new WeakMap;class ei{constructor(e,t,i){if(this._$cssResult$=!0,i!==nt)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o;const t=this.t;if(at&&e===void 0){const i=t!==void 0&&t.length===1;i&&(e=_t.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),i&&_t.set(t,e))}return e}toString(){return this.cssText}}const Pi=o=>new ei(typeof o=="string"?o:o+"",void 0,nt),U=(o,...e)=>{const t=o.length===1?o[0]:e.reduce((i,r,s)=>i+(a=>{if(a._$cssResult$===!0)return a.cssText;if(typeof a=="number")return a;throw Error("Value passed to 'css' function must be a 'css' function result: "+a+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(r)+o[s+1],o[0]);return new ei(t,o,nt)},Ii=(o,e)=>{at?o.adoptedStyleSheets=e.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet):e.forEach(t=>{const i=document.createElement("style"),r=Ae.litNonce;r!==void 0&&i.setAttribute("nonce",r),i.textContent=t.cssText,o.appendChild(i)})},kt=at?o=>o:o=>o instanceof CSSStyleSheet?(e=>{let t="";for(const i of e.cssRules)t+=i.cssText;return Pi(t)})(o):o;/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Fe;const Te=window,xt=Te.trustedTypes,Bi=xt?xt.emptyScript:"",St=Te.reactiveElementPolyfillSupport,Xe={toAttribute(o,e){switch(e){case Boolean:o=o?Bi:null;break;case Object:case Array:o=o==null?o:JSON.stringify(o)}return o},fromAttribute(o,e){let t=o;switch(e){case Boolean:t=o!==null;break;case Number:t=o===null?null:Number(o);break;case Object:case Array:try{t=JSON.parse(o)}catch{t=null}}return t}},ti=(o,e)=>e!==o&&(e==e||o==o),je={attribute:!0,type:String,converter:Xe,reflect:!1,hasChanged:ti};class te extends HTMLElement{constructor(){super(),this._$Ei=new Map,this.isUpdatePending=!1,this.hasUpdated=!1,this._$El=null,this.u()}static addInitializer(e){var t;this.finalize(),((t=this.h)!==null&&t!==void 0?t:this.h=[]).push(e)}static get observedAttributes(){this.finalize();const e=[];return this.elementProperties.forEach((t,i)=>{const r=this._$Ep(i,t);r!==void 0&&(this._$Ev.set(r,i),e.push(r))}),e}static createProperty(e,t=je){if(t.state&&(t.attribute=!1),this.finalize(),this.elementProperties.set(e,t),!t.noAccessor&&!this.prototype.hasOwnProperty(e)){const i=typeof e=="symbol"?Symbol():"__"+e,r=this.getPropertyDescriptor(e,i,t);r!==void 0&&Object.defineProperty(this.prototype,e,r)}}static getPropertyDescriptor(e,t,i){return{get(){return this[t]},set(r){const s=this[e];this[t]=r,this.requestUpdate(e,s,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)||je}static finalize(){if(this.hasOwnProperty("finalized"))return!1;this.finalized=!0;const e=Object.getPrototypeOf(this);if(e.finalize(),e.h!==void 0&&(this.h=[...e.h]),this.elementProperties=new Map(e.elementProperties),this._$Ev=new Map,this.hasOwnProperty("properties")){const t=this.properties,i=[...Object.getOwnPropertyNames(t),...Object.getOwnPropertySymbols(t)];for(const r of i)this.createProperty(r,t[r])}return this.elementStyles=this.finalizeStyles(this.styles),!0}static finalizeStyles(e){const t=[];if(Array.isArray(e)){const i=new Set(e.flat(1/0).reverse());for(const r of i)t.unshift(kt(r))}else e!==void 0&&t.push(kt(e));return t}static _$Ep(e,t){const i=t.attribute;return i===!1?void 0:typeof i=="string"?i:typeof e=="string"?e.toLowerCase():void 0}u(){var e;this._$E_=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$Eg(),this.requestUpdate(),(e=this.constructor.h)===null||e===void 0||e.forEach(t=>t(this))}addController(e){var t,i;((t=this._$ES)!==null&&t!==void 0?t:this._$ES=[]).push(e),this.renderRoot!==void 0&&this.isConnected&&((i=e.hostConnected)===null||i===void 0||i.call(e))}removeController(e){var t;(t=this._$ES)===null||t===void 0||t.splice(this._$ES.indexOf(e)>>>0,1)}_$Eg(){this.constructor.elementProperties.forEach((e,t)=>{this.hasOwnProperty(t)&&(this._$Ei.set(t,this[t]),delete this[t])})}createRenderRoot(){var e;const t=(e=this.shadowRoot)!==null&&e!==void 0?e:this.attachShadow(this.constructor.shadowRootOptions);return Ii(t,this.constructor.elementStyles),t}connectedCallback(){var e;this.renderRoot===void 0&&(this.renderRoot=this.createRenderRoot()),this.enableUpdating(!0),(e=this._$ES)===null||e===void 0||e.forEach(t=>{var i;return(i=t.hostConnected)===null||i===void 0?void 0:i.call(t)})}enableUpdating(e){}disconnectedCallback(){var e;(e=this._$ES)===null||e===void 0||e.forEach(t=>{var i;return(i=t.hostDisconnected)===null||i===void 0?void 0:i.call(t)})}attributeChangedCallback(e,t,i){this._$AK(e,i)}_$EO(e,t,i=je){var r;const s=this.constructor._$Ep(e,i);if(s!==void 0&&i.reflect===!0){const a=(((r=i.converter)===null||r===void 0?void 0:r.toAttribute)!==void 0?i.converter:Xe).toAttribute(t,i.type);this._$El=e,a==null?this.removeAttribute(s):this.setAttribute(s,a),this._$El=null}}_$AK(e,t){var i;const r=this.constructor,s=r._$Ev.get(e);if(s!==void 0&&this._$El!==s){const a=r.getPropertyOptions(s),l=typeof a.converter=="function"?{fromAttribute:a.converter}:((i=a.converter)===null||i===void 0?void 0:i.fromAttribute)!==void 0?a.converter:Xe;this._$El=s,this[s]=l.fromAttribute(t,a.type),this._$El=null}}requestUpdate(e,t,i){let r=!0;e!==void 0&&(((i=i||this.constructor.getPropertyOptions(e)).hasChanged||ti)(this[e],t)?(this._$AL.has(e)||this._$AL.set(e,t),i.reflect===!0&&this._$El!==e&&(this._$EC===void 0&&(this._$EC=new Map),this._$EC.set(e,i))):r=!1),!this.isUpdatePending&&r&&(this._$E_=this._$Ej())}async _$Ej(){this.isUpdatePending=!0;try{await this._$E_}catch(t){Promise.reject(t)}const e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){var e;if(!this.isUpdatePending)return;this.hasUpdated,this._$Ei&&(this._$Ei.forEach((r,s)=>this[s]=r),this._$Ei=void 0);let t=!1;const i=this._$AL;try{t=this.shouldUpdate(i),t?(this.willUpdate(i),(e=this._$ES)===null||e===void 0||e.forEach(r=>{var s;return(s=r.hostUpdate)===null||s===void 0?void 0:s.call(r)}),this.update(i)):this._$Ek()}catch(r){throw t=!1,this._$Ek(),r}t&&this._$AE(i)}willUpdate(e){}_$AE(e){var t;(t=this._$ES)===null||t===void 0||t.forEach(i=>{var r;return(r=i.hostUpdated)===null||r===void 0?void 0:r.call(i)}),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$Ek(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$E_}shouldUpdate(e){return!0}update(e){this._$EC!==void 0&&(this._$EC.forEach((t,i)=>this._$EO(i,this[i],t)),this._$EC=void 0),this._$Ek()}updated(e){}firstUpdated(e){}}te.finalized=!0,te.elementProperties=new Map,te.elementStyles=[],te.shadowRootOptions={mode:"open"},St?.({ReactiveElement:te}),((Fe=Te.reactiveElementVersions)!==null&&Fe!==void 0?Fe:Te.reactiveElementVersions=[]).push("1.6.1");/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var We;const Me=window,se=Me.trustedTypes,At=se?se.createPolicy("lit-html",{createHTML:o=>o}):void 0,Pe="$lit$",L=`lit$${(Math.random()+"").slice(9)}$`,lt="?"+L,Oi=`<${lt}>`,ae=document,ve=()=>ae.createComment(""),me=o=>o===null||typeof o!="object"&&typeof o!="function",ii=Array.isArray,ri=o=>ii(o)||typeof o?.[Symbol.iterator]=="function",qe=`[ 	
\f\r]`,ue=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Ct=/-->/g,Et=/>/g,q=RegExp(`>|${qe}(?:([^\\s"'>=/]+)(${qe}*=${qe}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Tt=/'/g,Mt=/"/g,oi=/^(?:script|style|textarea|title)$/i,Ri=o=>(e,...t)=>({_$litType$:o,strings:e,values:t}),f=Ri(1),F=Symbol.for("lit-noChange"),b=Symbol.for("lit-nothing"),Pt=new WeakMap,re=ae.createTreeWalker(ae,129,null,!1),si=(o,e)=>{const t=o.length-1,i=[];let r,s=e===2?"<svg>":"",a=ue;for(let n=0;n<t;n++){const c=o[n];let g,h,y=-1,w=0;for(;w<c.length&&(a.lastIndex=w,h=a.exec(c),h!==null);)w=a.lastIndex,a===ue?h[1]==="!--"?a=Ct:h[1]!==void 0?a=Et:h[2]!==void 0?(oi.test(h[2])&&(r=RegExp("</"+h[2],"g")),a=q):h[3]!==void 0&&(a=q):a===q?h[0]===">"?(a=r??ue,y=-1):h[1]===void 0?y=-2:(y=a.lastIndex-h[2].length,g=h[1],a=h[3]===void 0?q:h[3]==='"'?Mt:Tt):a===Mt||a===Tt?a=q:a===Ct||a===Et?a=ue:(a=q,r=void 0);const O=a===q&&o[n+1].startsWith("/>")?" ":"";s+=a===ue?c+Oi:y>=0?(i.push(g),c.slice(0,y)+Pe+c.slice(y)+L+O):c+L+(y===-2?(i.push(void 0),n):O)}const l=s+(o[t]||"<?>")+(e===2?"</svg>":"");if(!Array.isArray(o)||!o.hasOwnProperty("raw"))throw Error("invalid template strings array");return[At!==void 0?At.createHTML(l):l,i]};class ge{constructor({strings:e,_$litType$:t},i){let r;this.parts=[];let s=0,a=0;const l=e.length-1,n=this.parts,[c,g]=si(e,t);if(this.el=ge.createElement(c,i),re.currentNode=this.el.content,t===2){const h=this.el.content,y=h.firstChild;y.remove(),h.append(...y.childNodes)}for(;(r=re.nextNode())!==null&&n.length<l;){if(r.nodeType===1){if(r.hasAttributes()){const h=[];for(const y of r.getAttributeNames())if(y.endsWith(Pe)||y.startsWith(L)){const w=g[a++];if(h.push(y),w!==void 0){const O=r.getAttribute(w.toLowerCase()+Pe).split(L),he=/([.?@])?(.*)/.exec(w);n.push({type:1,index:s,name:he[2],strings:O,ctor:he[1]==="."?ni:he[1]==="?"?li:he[1]==="@"?di:ke})}else n.push({type:6,index:s})}for(const y of h)r.removeAttribute(y)}if(oi.test(r.tagName)){const h=r.textContent.split(L),y=h.length-1;if(y>0){r.textContent=se?se.emptyScript:"";for(let w=0;w<y;w++)r.append(h[w],ve()),re.nextNode(),n.push({type:2,index:++s});r.append(h[y],ve())}}}else if(r.nodeType===8)if(r.data===lt)n.push({type:2,index:s});else{let h=-1;for(;(h=r.data.indexOf(L,h+1))!==-1;)n.push({type:7,index:s}),h+=L.length-1}s++}}static createElement(e,t){const i=ae.createElement("template");return i.innerHTML=e,i}}function J(o,e,t=o,i){var r,s,a,l;if(e===F)return e;let n=i!==void 0?(r=t._$Co)===null||r===void 0?void 0:r[i]:t._$Cl;const c=me(e)?void 0:e._$litDirective$;return n?.constructor!==c&&((s=n?._$AO)===null||s===void 0||s.call(n,!1),c===void 0?n=void 0:(n=new c(o),n._$AT(o,t,i)),i!==void 0?((a=(l=t)._$Co)!==null&&a!==void 0?a:l._$Co=[])[i]=n:t._$Cl=n),n!==void 0&&(e=J(o,n._$AS(o,e.values),n,i)),e}class ai{constructor(e,t){this.u=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}v(e){var t;const{el:{content:i},parts:r}=this._$AD,s=((t=e?.creationScope)!==null&&t!==void 0?t:ae).importNode(i,!0);re.currentNode=s;let a=re.nextNode(),l=0,n=0,c=r[0];for(;c!==void 0;){if(l===c.index){let g;c.type===2?g=new ce(a,a.nextSibling,this,e):c.type===1?g=new c.ctor(a,c.name,c.strings,this,e):c.type===6&&(g=new ci(a,this,e)),this.u.push(g),c=r[++n]}l!==c?.index&&(a=re.nextNode(),l++)}return s}p(e){let t=0;for(const i of this.u)i!==void 0&&(i.strings!==void 0?(i._$AI(e,i,t),t+=i.strings.length-2):i._$AI(e[t])),t++}}class ce{constructor(e,t,i,r){var s;this.type=2,this._$AH=b,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=i,this.options=r,this._$Cm=(s=r?.isConnected)===null||s===void 0||s}get _$AU(){var e,t;return(t=(e=this._$AM)===null||e===void 0?void 0:e._$AU)!==null&&t!==void 0?t:this._$Cm}get parentNode(){let e=this._$AA.parentNode;const t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=J(this,e,t),me(e)?e===b||e==null||e===""?(this._$AH!==b&&this._$AR(),this._$AH=b):e!==this._$AH&&e!==F&&this.g(e):e._$litType$!==void 0?this.$(e):e.nodeType!==void 0?this.T(e):ri(e)?this.k(e):this.g(e)}S(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.S(e))}g(e){this._$AH!==b&&me(this._$AH)?this._$AA.nextSibling.data=e:this.T(ae.createTextNode(e)),this._$AH=e}$(e){var t;const{values:i,_$litType$:r}=e,s=typeof r=="number"?this._$AC(e):(r.el===void 0&&(r.el=ge.createElement(r.h,this.options)),r);if(((t=this._$AH)===null||t===void 0?void 0:t._$AD)===s)this._$AH.p(i);else{const a=new ai(s,this),l=a.v(this.options);a.p(i),this.T(l),this._$AH=a}}_$AC(e){let t=Pt.get(e.strings);return t===void 0&&Pt.set(e.strings,t=new ge(e)),t}k(e){ii(this._$AH)||(this._$AH=[],this._$AR());const t=this._$AH;let i,r=0;for(const s of e)r===t.length?t.push(i=new ce(this.S(ve()),this.S(ve()),this,this.options)):i=t[r],i._$AI(s),r++;r<t.length&&(this._$AR(i&&i._$AB.nextSibling,r),t.length=r)}_$AR(e=this._$AA.nextSibling,t){var i;for((i=this._$AP)===null||i===void 0||i.call(this,!1,!0,t);e&&e!==this._$AB;){const r=e.nextSibling;e.remove(),e=r}}setConnected(e){var t;this._$AM===void 0&&(this._$Cm=e,(t=this._$AP)===null||t===void 0||t.call(this,e))}}class ke{constructor(e,t,i,r,s){this.type=1,this._$AH=b,this._$AN=void 0,this.element=e,this.name=t,this._$AM=r,this.options=s,i.length>2||i[0]!==""||i[1]!==""?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=b}get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}_$AI(e,t=this,i,r){const s=this.strings;let a=!1;if(s===void 0)e=J(this,e,t,0),a=!me(e)||e!==this._$AH&&e!==F,a&&(this._$AH=e);else{const l=e;let n,c;for(e=s[0],n=0;n<s.length-1;n++)c=J(this,l[i+n],t,n),c===F&&(c=this._$AH[n]),a||(a=!me(c)||c!==this._$AH[n]),c===b?e=b:e!==b&&(e+=(c??"")+s[n+1]),this._$AH[n]=c}a&&!r&&this.j(e)}j(e){e===b?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}}class ni extends ke{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===b?void 0:e}}const Ni=se?se.emptyScript:"";class li extends ke{constructor(){super(...arguments),this.type=4}j(e){e&&e!==b?this.element.setAttribute(this.name,Ni):this.element.removeAttribute(this.name)}}class di extends ke{constructor(e,t,i,r,s){super(e,t,i,r,s),this.type=5}_$AI(e,t=this){var i;if((e=(i=J(this,e,t,0))!==null&&i!==void 0?i:b)===F)return;const r=this._$AH,s=e===b&&r!==b||e.capture!==r.capture||e.once!==r.once||e.passive!==r.passive,a=e!==b&&(r===b||s);s&&this.element.removeEventListener(this.name,this,r),a&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){var t,i;typeof this._$AH=="function"?this._$AH.call((i=(t=this.options)===null||t===void 0?void 0:t.host)!==null&&i!==void 0?i:this.element,e):this._$AH.handleEvent(e)}}class ci{constructor(e,t,i){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(e){J(this,e)}}const Di={P:Pe,A:L,M:lt,C:1,L:si,D:ai,R:ri,V:J,I:ce,H:ke,N:li,U:di,F:ni,B:ci},It=Me.litHtmlPolyfillSupport;It?.(ge,ce),((We=Me.litHtmlVersions)!==null&&We!==void 0?We:Me.litHtmlVersions=[]).push("2.7.0");const hi=(o,e,t)=>{var i,r;const s=(i=t?.renderBefore)!==null&&i!==void 0?i:e;let a=s._$litPart$;if(a===void 0){const l=(r=t?.renderBefore)!==null&&r!==void 0?r:null;s._$litPart$=a=new ce(e.insertBefore(ve(),l),l,void 0,t??{})}return a._$AI(o),a};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Ke,Ye;class P extends te{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){var e,t;const i=super.createRenderRoot();return(e=(t=this.renderOptions).renderBefore)!==null&&e!==void 0||(t.renderBefore=i.firstChild),i}update(e){const t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=hi(t,this.renderRoot,this.renderOptions)}connectedCallback(){var e;super.connectedCallback(),(e=this._$Do)===null||e===void 0||e.setConnected(!0)}disconnectedCallback(){var e;super.disconnectedCallback(),(e=this._$Do)===null||e===void 0||e.setConnected(!1)}render(){return F}}P.finalized=!0,P._$litElement$=!0,(Ke=globalThis.litElementHydrateSupport)===null||Ke===void 0||Ke.call(globalThis,{LitElement:P});const Bt=globalThis.litElementPolyfillSupport;Bt?.({LitElement:P});((Ye=globalThis.litElementVersions)!==null&&Ye!==void 0?Ye:globalThis.litElementVersions=[]).push("3.3.0");/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const X=o=>e=>typeof e=="function"?((t,i)=>(customElements.define(t,i),i))(o,e):((t,i)=>{const{kind:r,elements:s}=i;return{kind:r,elements:s,finisher(a){customElements.define(t,a)}}})(o,e);/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Li=(o,e)=>e.kind==="method"&&e.descriptor&&!("value"in e.descriptor)?{...e,finisher(t){t.createProperty(e.key,o)}}:{kind:"field",key:Symbol(),placement:"own",descriptor:{},originalKey:e.key,initializer(){typeof e.initializer=="function"&&(this[e.key]=e.initializer.call(this))},finisher(t){t.createProperty(e.key,o)}};function m(o){return(e,t)=>t!==void 0?((i,r,s)=>{r.constructor.createProperty(s,i)})(o,e,t):Li(o,e)}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function Hi(o){return m({...o,state:!0})}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Ui=({finisher:o,descriptor:e})=>(t,i)=>{var r;if(i===void 0){const s=(r=t.originalKey)!==null&&r!==void 0?r:t.key,a=e!=null?{kind:"method",placement:"prototype",key:s,descriptor:e(t.key)}:{...t,key:s};return o!=null&&(a.finisher=function(l){o(l,s)}),a}{const s=t.constructor;e!==void 0&&Object.defineProperty(t,i,e(i)),o?.(s,i)}};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function j(o,e){return Ui({descriptor:t=>{const i={get(){var r,s;return(s=(r=this.renderRoot)===null||r===void 0?void 0:r.querySelector(o))!==null&&s!==void 0?s:null},enumerable:!0,configurable:!0};if(e){const r=typeof t=="symbol"?Symbol():"__"+t;i.get=function(){var s,a;return this[r]===void 0&&(this[r]=(a=(s=this.renderRoot)===null||s===void 0?void 0:s.querySelector(o))!==null&&a!==void 0?a:null),this[r]}}return i}})}/**
 * @license
 * Copyright 2021 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Ze;((Ze=window.HTMLSlotElement)===null||Ze===void 0?void 0:Ze.prototype.assignedElements)!=null;function u(o){let e,t,i;return typeof o=="object"?(e=o.hashFunction,t=o.expiring,i=o.tags):e=o,(r,s,a)=>{if(a.value!=null)a.value=Ot(a.value,e,t,i);else if(a.get!=null)a.get=Ot(a.get,e,t,i);else throw"Only put a Memoize() decorator on a method or get accessor."}}const Je=new Map;function Ot(o,e,t=0,i){const r=Symbol("__memoized_map__");return function(...s){let a;this.hasOwnProperty(r)||Object.defineProperty(this,r,{configurable:!1,enumerable:!1,writable:!1,value:new Map});let l=this[r];if(Array.isArray(i))for(const n of i)Je.has(n)?Je.get(n).push(l):Je.set(n,[l]);if(e||s.length>0||t>0){let n;e===!0?n=s.map(h=>h.toString()).join("!"):e?n=e.apply(this,s):n=s[0];const c=`${n}__timestamp`;let g=!1;if(t>0)if(!l.has(c))g=!0;else{let h=l.get(c);g=Date.now()-h>t}l.has(n)&&!g?a=l.get(n):(a=o.apply(this,s),l.set(n,a),t>0&&l.set(c,Date.now()))}else{const n=this;l.has(n)?a=l.get(n):(a=o.apply(this,s),l.set(n,a))}return a}}class et{parseValue(e){return typeof e=="string"&&(e==="false"||e==="0")?!1:Boolean(e)}}et.shared=new et;class z{parseValue(e){if(typeof e=="number")return e;if(typeof e=="boolean")return;const t=parseFloat(e);if(!Number.isNaN(t))return t}}z.shared=new z;class Ie{parseValue(e){return z.shared.parseValue(e)}}Ie.shared=new Ie;class ye{parseValue(e){return this.parseJSDate(e)||this.parseBracketDate(e)}parseBracketDate(e){if(typeof e!="string")return;const t=e.match(/\[([0-9]{4})\]/);if(!(!t||t.length<2))return this.parseJSDate(t[1])}parseJSDate(e){if(typeof e!="string")return;let t=e;t.match(/^[0-9]{4}-[0-9]{2}-[0-9]{2}\s{1}[0-9]{2}:[0-9]{2}:[0-9]{2}$/)&&(t=t.replace(" ","T"));const i=Date.parse(t);if(Number.isNaN(i))return;let r=new Date(t);return(t.indexOf("Z")>-1||t.indexOf("+")>-1||t.match(/^[0-9]{4}$/)||t.match(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)||t.match(/^.*?-[0-9]{2}:[0-9]{2}$/)||t.match(/^.*?-[0-9]{4}$/))&&(r=new Date(r.getTime()+r.getTimezoneOffset()*1e3*60)),r}}ye.shared=new ye;class Be{parseValue(e){if(typeof e=="number")return e;if(typeof e=="boolean")return;const t=e.split(":");let i;return t.length===1?i=this.parseNumberFormat(t[0]):i=this.parseColonSeparatedFormat(t),i}parseNumberFormat(e){let t=parseFloat(e);return Number.isNaN(t)&&(t=void 0),t}parseColonSeparatedFormat(e){let t=!1;const i=e.map((r,s)=>{const a=parseFloat(r);if(Number.isNaN(a))return t=!0,0;const l=e.length-1-s,n=60**l;return a*Math.floor(n)}).reduce((r,s)=>r+s,0);return t?void 0:i}}Be.shared=new Be;class tt{parseValue(e){if(typeof e=="string")return e}}tt.shared=new tt;class Vi{constructor(e,t){this.separators=[";",","],this.parser=e,t&&t.separators&&(this.separators=t.separators)}parseValue(e){const t=String(e);let i=[];for(const r of this.separators)if(i=t.split(r),i.length>1)break;return this.parseListValues(i)}parseListValues(e){const i=e.map(s=>s.trim()).map(s=>this.parser.parseValue(s)),r=[];return i.forEach(s=>{s!==void 0&&r.push(s)}),r}}class it{parseValue(e){if(typeof e=="string")return e}}it.shared=new it;class Oe{parseValue(e){return String(e)}}Oe.shared=new Oe;class R{constructor(e,t){this.parser=e,this.rawValue=t}get values(){return this.parseRawValue()}get value(){return this.values[0]}parseRawValue(){if(this.rawValue===void 0)return[];const e=Array.isArray(this.rawValue)?this.rawValue:[this.rawValue],t=[];return e.forEach(i=>{const r=this.parser.parseValue(i);Array.isArray(r)?t.push(...r):r!==void 0&&t.push(r)}),t}}d([u()],R.prototype,"values",null);d([u()],R.prototype,"value",null);class zi extends R{constructor(e){super(et.shared,e)}}class D extends R{constructor(e){super(ye.shared,e)}}class Ge extends R{constructor(e){super(Be.shared,e)}}class B extends R{constructor(e){super(z.shared,e)}}class $ extends R{constructor(e){super(Oe.shared,e)}}class Fi extends R{constructor(e){super(it.shared,e)}}class Rt extends R{constructor(e){super(Ie.shared,e)}}class ji extends R{constructor(e){super(tt.shared,e)}}class Wi extends R{constructor(e,t){super(t,e)}}class qi extends Wi{constructor(e){const t=new Vi(Oe.shared);super(e,t)}}class v{constructor(e){this.rawMetadata=e}get identifier(){var e;return(e=this.rawMetadata)===null||e===void 0?void 0:e.identifier}get addeddate(){var e;return!((e=this.rawMetadata)===null||e===void 0)&&e.addeddate?new D(this.rawMetadata.addeddate):void 0}get audio_codec(){var e;return!((e=this.rawMetadata)===null||e===void 0)&&e.audio_codec?new $(this.rawMetadata.audio_codec):void 0}get audio_sample_rate(){var e;return!((e=this.rawMetadata)===null||e===void 0)&&e.audio_sample_rate?new B(this.rawMetadata.audio_sample_rate):void 0}get avg_rating(){var e;return!((e=this.rawMetadata)===null||e===void 0)&&e.avg_rating?new B(this.rawMetadata.avg_rating):void 0}get collection(){var e;return!((e=this.rawMetadata)===null||e===void 0)&&e.collection?new $(this.rawMetadata.collection):void 0}get collections_raw(){var e;return!((e=this.rawMetadata)===null||e===void 0)&&e.collections_raw?new $(this.rawMetadata.collections_raw):void 0}get collection_size(){var e;return!((e=this.rawMetadata)===null||e===void 0)&&e.collection_size?new Rt(this.rawMetadata.collection_size):void 0}get contributor(){var e;return!((e=this.rawMetadata)===null||e===void 0)&&e.contributor?new $(this.rawMetadata.contributor):void 0}get coverage(){var e;return!((e=this.rawMetadata)===null||e===void 0)&&e.coverage?new $(this.rawMetadata.coverage):void 0}get creator(){var e;return!((e=this.rawMetadata)===null||e===void 0)&&e.creator?new $(this.rawMetadata.creator):void 0}get date(){var e;return!((e=this.rawMetadata)===null||e===void 0)&&e.date?new D(this.rawMetadata.date):void 0}get description(){var e;return!((e=this.rawMetadata)===null||e===void 0)&&e.description?new $(this.rawMetadata.description):void 0}get downloads(){var e;return!((e=this.rawMetadata)===null||e===void 0)&&e.downloads?new B(this.rawMetadata.downloads):void 0}get duration(){var e;return!((e=this.rawMetadata)===null||e===void 0)&&e.duration?new Ge(this.rawMetadata.duration):void 0}get"external-identifier"(){var e,t;return!((e=this.rawMetadata)===null||e===void 0)&&e["external-identifier"]?new $((t=this.rawMetadata)===null||t===void 0?void 0:t["external-identifier"]):void 0}get files_count(){var e;return!((e=this.rawMetadata)===null||e===void 0)&&e.files_count?new B(this.rawMetadata.files_count):void 0}get indexdate(){var e;return!((e=this.rawMetadata)===null||e===void 0)&&e.indexdate?new D(this.rawMetadata.indexdate):void 0}get isbn(){var e;return!((e=this.rawMetadata)===null||e===void 0)&&e.isbn?new $(this.rawMetadata.isbn):void 0}get issue(){var e;return!((e=this.rawMetadata)===null||e===void 0)&&e.issue?new $(this.rawMetadata.issue):void 0}get item_count(){var e;return!((e=this.rawMetadata)===null||e===void 0)&&e.item_count?new B(this.rawMetadata.item_count):void 0}get item_size(){var e;return!((e=this.rawMetadata)===null||e===void 0)&&e.item_size?new Rt(this.rawMetadata.item_size):void 0}get language(){var e;return!((e=this.rawMetadata)===null||e===void 0)&&e.language?new $(this.rawMetadata.language):void 0}get length(){var e;return!((e=this.rawMetadata)===null||e===void 0)&&e.length?new Ge(this.rawMetadata.length):void 0}get lineage(){var e;return!((e=this.rawMetadata)===null||e===void 0)&&e.lineage?new $(this.rawMetadata.lineage):void 0}get month(){var e;return!((e=this.rawMetadata)===null||e===void 0)&&e.month?new B(this.rawMetadata.month):void 0}get mediatype(){var e;return!((e=this.rawMetadata)===null||e===void 0)&&e.mediatype?new ji(this.rawMetadata.mediatype):void 0}get noindex(){var e;return!((e=this.rawMetadata)===null||e===void 0)&&e.noindex?new zi(this.rawMetadata.noindex):void 0}get notes(){var e;return!((e=this.rawMetadata)===null||e===void 0)&&e.notes?new $(this.rawMetadata.notes):void 0}get num_favorites(){var e;return!((e=this.rawMetadata)===null||e===void 0)&&e.num_favorites?new B(this.rawMetadata.num_favorites):void 0}get num_reviews(){var e;return!((e=this.rawMetadata)===null||e===void 0)&&e.num_reviews?new B(this.rawMetadata.num_reviews):void 0}get openlibrary_edition(){var e;return!((e=this.rawMetadata)===null||e===void 0)&&e.openlibrary_edition?new $(this.rawMetadata.openlibrary_edition):void 0}get openlibrary_work(){var e;return!((e=this.rawMetadata)===null||e===void 0)&&e.openlibrary_work?new $(this.rawMetadata.openlibrary_work):void 0}get page_progression(){var e;return!((e=this.rawMetadata)===null||e===void 0)&&e.page_progression?new Fi(this.rawMetadata.page_progression):void 0}get partner(){var e;return!((e=this.rawMetadata)===null||e===void 0)&&e.partner?new $(this.rawMetadata.partner):void 0}get ppi(){var e;return!((e=this.rawMetadata)===null||e===void 0)&&e.ppi?new B(this.rawMetadata.ppi):void 0}get publicdate(){var e;return!((e=this.rawMetadata)===null||e===void 0)&&e.publicdate?new D(this.rawMetadata.publicdate):void 0}get publisher(){var e;return!((e=this.rawMetadata)===null||e===void 0)&&e.publisher?new $(this.rawMetadata.publisher):void 0}get reviewdate(){var e;return!((e=this.rawMetadata)===null||e===void 0)&&e.reviewdate?new D(this.rawMetadata.reviewdate):void 0}get runtime(){var e;return!((e=this.rawMetadata)===null||e===void 0)&&e.runtime?new Ge(this.rawMetadata.runtime):void 0}get scanner(){var e;return!((e=this.rawMetadata)===null||e===void 0)&&e.scanner?new $(this.rawMetadata.scanner):void 0}get source(){var e;return!((e=this.rawMetadata)===null||e===void 0)&&e.source?new $(this.rawMetadata.source):void 0}get start_localtime(){var e;return!((e=this.rawMetadata)===null||e===void 0)&&e.start_localtime?new D(this.rawMetadata.start_localtime):void 0}get start_time(){var e;return!((e=this.rawMetadata)===null||e===void 0)&&e.start_time?new D(this.rawMetadata.start_time):void 0}get stop_time(){var e;return!((e=this.rawMetadata)===null||e===void 0)&&e.stop_time?new D(this.rawMetadata.stop_time):void 0}get subject(){var e;return!((e=this.rawMetadata)===null||e===void 0)&&e.subject?new qi(this.rawMetadata.subject):void 0}get taper(){var e;return!((e=this.rawMetadata)===null||e===void 0)&&e.taper?new $(this.rawMetadata.taper):void 0}get title(){var e;return!((e=this.rawMetadata)===null||e===void 0)&&e.title?new $(this.rawMetadata.title):void 0}get transferer(){var e;return!((e=this.rawMetadata)===null||e===void 0)&&e.transferer?new $(this.rawMetadata.transferer):void 0}get track(){var e;return!((e=this.rawMetadata)===null||e===void 0)&&e.track?new B(this.rawMetadata.track):void 0}get type(){var e;return!((e=this.rawMetadata)===null||e===void 0)&&e.type?new $(this.rawMetadata.type):void 0}get uploader(){var e;return!((e=this.rawMetadata)===null||e===void 0)&&e.uploader?new $(this.rawMetadata.uploader):void 0}get utc_offset(){var e;return!((e=this.rawMetadata)===null||e===void 0)&&e.utc_offset?new B(this.rawMetadata.utc_offset):void 0}get venue(){var e;return!((e=this.rawMetadata)===null||e===void 0)&&e.venue?new $(this.rawMetadata.venue):void 0}get volume(){var e;return!((e=this.rawMetadata)===null||e===void 0)&&e.volume?new $(this.rawMetadata.volume):void 0}get week(){var e;return!((e=this.rawMetadata)===null||e===void 0)&&e.week?new B(this.rawMetadata.week):void 0}get year(){var e;return!((e=this.rawMetadata)===null||e===void 0)&&e.year?new D(this.rawMetadata.year):void 0}}d([u()],v.prototype,"addeddate",null);d([u()],v.prototype,"audio_codec",null);d([u()],v.prototype,"audio_sample_rate",null);d([u()],v.prototype,"avg_rating",null);d([u()],v.prototype,"collection",null);d([u()],v.prototype,"collections_raw",null);d([u()],v.prototype,"collection_size",null);d([u()],v.prototype,"contributor",null);d([u()],v.prototype,"coverage",null);d([u()],v.prototype,"creator",null);d([u()],v.prototype,"date",null);d([u()],v.prototype,"description",null);d([u()],v.prototype,"downloads",null);d([u()],v.prototype,"duration",null);d([u()],v.prototype,"external-identifier",null);d([u()],v.prototype,"files_count",null);d([u()],v.prototype,"indexdate",null);d([u()],v.prototype,"isbn",null);d([u()],v.prototype,"issue",null);d([u()],v.prototype,"item_count",null);d([u()],v.prototype,"item_size",null);d([u()],v.prototype,"language",null);d([u()],v.prototype,"length",null);d([u()],v.prototype,"lineage",null);d([u()],v.prototype,"month",null);d([u()],v.prototype,"mediatype",null);d([u()],v.prototype,"noindex",null);d([u()],v.prototype,"notes",null);d([u()],v.prototype,"num_favorites",null);d([u()],v.prototype,"num_reviews",null);d([u()],v.prototype,"openlibrary_edition",null);d([u()],v.prototype,"openlibrary_work",null);d([u()],v.prototype,"page_progression",null);d([u()],v.prototype,"partner",null);d([u()],v.prototype,"ppi",null);d([u()],v.prototype,"publicdate",null);d([u()],v.prototype,"publisher",null);d([u()],v.prototype,"reviewdate",null);d([u()],v.prototype,"runtime",null);d([u()],v.prototype,"scanner",null);d([u()],v.prototype,"source",null);d([u()],v.prototype,"start_localtime",null);d([u()],v.prototype,"start_time",null);d([u()],v.prototype,"stop_time",null);d([u()],v.prototype,"subject",null);d([u()],v.prototype,"taper",null);d([u()],v.prototype,"title",null);d([u()],v.prototype,"transferer",null);d([u()],v.prototype,"track",null);d([u()],v.prototype,"type",null);d([u()],v.prototype,"uploader",null);d([u()],v.prototype,"utc_offset",null);d([u()],v.prototype,"venue",null);d([u()],v.prototype,"volume",null);d([u()],v.prototype,"week",null);d([u()],v.prototype,"year",null);class W{constructor(e){this.rawValue=e}get name(){return this.rawValue.name}get source(){return this.rawValue.source}get btih(){return this.rawValue.btih}get md5(){return this.rawValue.md5}get format(){return this.rawValue.format}get mtime(){return this.rawValue.mtime}get crc32(){return this.rawValue.crc32}get sha1(){return this.rawValue.sha1}get original(){return this.rawValue.original}get size(){return this.rawValue.size?Ie.shared.parseValue(this.rawValue.size):void 0}get title(){return this.rawValue.title}get length(){return this.rawValue.length?Be.shared.parseValue(this.rawValue.length):void 0}get height(){return this.rawValue.height?z.shared.parseValue(this.rawValue.height):void 0}get width(){return this.rawValue.width?z.shared.parseValue(this.rawValue.width):void 0}get track(){return this.rawValue.track?z.shared.parseValue(this.rawValue.track):void 0}get external_identifier(){return this.rawValue.external_identifier}get creator(){return this.rawValue.creator}get album(){return this.rawValue.album}}d([u()],W.prototype,"size",null);d([u()],W.prototype,"length",null);d([u()],W.prototype,"height",null);d([u()],W.prototype,"width",null);d([u()],W.prototype,"track",null);class He{constructor(e){this.rawValue=e}get reviewbody(){return this.rawValue.reviewbody}get reviewtitle(){return this.rawValue.reviewtitle}get reviewer(){return this.rawValue.reviewer}get reviewdate(){return this.rawValue.reviewdate?ye.shared.parseValue(this.rawValue.reviewdate):void 0}get createdate(){return this.rawValue.createdate?ye.shared.parseValue(this.rawValue.createdate):void 0}get stars(){return this.rawValue.stars?z.shared.parseValue(this.rawValue.stars):void 0}}d([u()],He.prototype,"reviewdate",null);d([u()],He.prototype,"createdate",null);d([u()],He.prototype,"stars",null);class dt{constructor(e){var t,i;this.rawResponse=e,this.created=e.created,this.d1=e.d1,this.d2=e.d2,this.dir=e.dir,this.files=(t=e.files)===null||t===void 0?void 0:t.map(r=>new W(r)),this.files_count=e.files_count,this.item_last_updated=e.item_last_updated,this.item_size=e.item_size,this.metadata=new v(e.metadata),this.server=e.server,this.uniq=e.uniq,this.workable_servers=e.workable_servers,this.speech_vs_music_asr=e.speech_vs_music_asr,this.reviews=(i=e.reviews)===null||i===void 0?void 0:i.map(r=>new He(r))}}class Ki{constructor(e){this.numFound=e.numFound,this.start=e.start,this.docs=e.docs.map(t=>new v(t)),this.aggregations=e.aggregations}}class Yi{constructor(e){this.rawResponse=e,this.responseHeader=e.responseHeader,this.response=new Ki(e.response)}}var Z;(function(o){o.networkError="SearchService.NetworkError",o.itemNotFound="SearchService.ItemNotFound",o.decodingError="SearchService.DecodingError",o.searchEngineError="SearchService.SearchEngineError"})(Z||(Z={}));class rt extends Error{constructor(e,t,i){super(t),this.name=e,this.type=e,this.details=i}}class Zi{static aggregateSearchParamsAsString(e){if(e.advancedParams){const t=e.advancedParams.map(r=>({terms:r}));return JSON.stringify(t)}if(e.simpleParams)return e.simpleParams.join(",")}static sortParamsAsString(e){return`${e.field} ${e.direction}`}static generateURLSearchParams(e){const t=new URLSearchParams;if(t.append("q",e.query),t.append("output","json"),e.rows&&t.append("rows",String(e.rows)),e.page&&t.append("page",String(e.page)),e.fields&&t.append("fl",e.fields.join(",")),e.sort){const r=e.sort.map(s=>this.sortParamsAsString(s));t.append("sort",r.join(","))}const i=e.aggregations;if(i){const r=this.aggregateSearchParamsAsString(i);r&&t.append("user_aggs",r)}return t}}class Ji{constructor(e){var t;if(this.baseUrl=(t=e?.baseUrl)!==null&&t!==void 0?t:"archive.org",e?.includeCredentials!==void 0?this.includeCredentials=e.includeCredentials:this.includeCredentials=window.location.href.match(/^https?:\/\/.*archive\.org(:[0-9]+)?/)!==null,e?.scope!==void 0)this.requestScope=e.scope;else{const r=new URL(window.location.href).searchParams.get("scope");r&&(this.requestScope=r)}}async performSearch(e){const i=Zi.generateURLSearchParams(e).toString(),r=`https://${this.baseUrl}/advancedsearch.php?${i}`;return this.fetchUrl(r)}async fetchMetadata(e,t){const i=t?`/${t}`:"",r=`https://${this.baseUrl}/metadata/${e}${i}`;return this.fetchUrl(r,{requestOptions:{credentials:"omit"}})}async fetchUrl(e,t){var i;const r=new URL(e);this.requestScope&&r.searchParams.set("scope",this.requestScope);let s;try{const a=(i=t?.requestOptions)!==null&&i!==void 0?i:{credentials:this.includeCredentials?"include":"same-origin"};s=await fetch(r.href,a)}catch(a){const l=a instanceof Error?a.message:typeof a=="string"?a:"Unknown error";return this.getErrorResult(Z.networkError,l)}try{const a=await s.json(),l=a.error;if(l){const n=a.forensics;return this.getErrorResult(Z.searchEngineError,l,n)}else return{success:a}}catch(a){const l=a instanceof Error?a.message:typeof a=="string"?a:"Unknown error";return this.getErrorResult(Z.decodingError,l)}}getErrorResult(e,t,i){return{error:new rt(e,t,i)}}}class Nt{constructor(e){this.searchBackend=e}async search(e){const t=await this.searchBackend.performSearch(e);return t.error?t:{success:new Yi(t.success)}}async fetchMetadata(e){var t;const i=await this.searchBackend.fetchMetadata(e);return i.error?i:((t=i.success)===null||t===void 0?void 0:t.metadata)===void 0?{error:new rt(Z.itemNotFound)}:{success:new dt(i.success)}}async fetchMetadataValue(e,t){var i;const r=await this.searchBackend.fetchMetadata(e,t);return r.error?r:((i=r.success)===null||i===void 0?void 0:i.result)===void 0?{error:new rt(Z.itemNotFound)}:{success:r.success.result}}}Nt.default=new Nt(new Ji);var Gi=f`
  <svg
    viewBox="0 0 12 12"
    xmlns="http://www.w3.org/2000/svg"
  >
    <title id="closeCircleTitleID">Close circle icon</title>
    <desc id="closeCircleTitleID">A line drawing of an X in a circle</desc>
    <path
      d="m6 0c3.3137085 0 6 2.6862915 6 6s-2.6862915 6-6 6-6-2.6862915-6-6 2.6862915-6 6-6zm-2.3406945 2.96359116c-.19486814-.13499605-.46429254-.1157109-.63785889.05785545-.19526215.19526215-.19526215.51184463 0 .70710678l2.27155339 2.27144661-2.20567981 2.20557302-.05785545.06924789c-.13499605.19486814-.1157109.46429254.05785545.6378589.19526215.19526214.51184464.19526214.70710679 0l2.20557302-2.20567981 2.20557302 2.20567981.06924789.05785545c.19486814.13499605.46429254.1157109.6378589-.05785545.19526214-.19526215.19526214-.51184464 0-.70710679l-2.20567981-2.20557302 2.27155339-2.27144661.05785545-.06924789c.13499605-.19486814.1157109-.46429254-.05785545-.63785889-.19526215-.19526215-.51184463-.19526215-.70710678 0l-2.27144661 2.27155339-2.27144661-2.27155339z"
      class="fill-color"
      fill-rule="evenodd"
    />
  </svg>
`;class Qi extends P{static get styles(){return U`
      :host {
        width: var(--iconWidth, 'auto');
        height: var(--iconHeight, 'auto');
      }

      .fill-color {
        fill: var(--iconFillColor, #999);
      }
    `}render(){return Gi}}customElements.define("ia-icon-close-circle",Qi);function ui(){return{el:"#BookReader",showToolbar:!1,onePage:{autofit:"height"},enableFSLogoShortcut:!0,enableBookmarks:!1,enablePageResume:!1,enableTtsPlugin:!1,enableUrlPlugin:!1,defaults:"mode/1up",enableSearch:!0,searchInsideUrl:"/fulltext/inside.php",initialSearchTerm:null,imagesBaseURL:"/bookreader/BookReader/images/",defaultStartLeaf:0,titleLeaf:0,controls:{twoPage:{visible:!1},viewmode:{visible:!1},bookLeft:{visible:!1},bookRight:{visible:!1}},bookType:"linerNotes"}}function Xi(o){var e;const t=o.brOptions,i={...ui(),...t},r=new window.BookReader(i),s=window.BookReader.prototype.getPageURI;r.getPageURI=(l,n=1,c=0)=>{const g=Math.pow(2,Math.floor(Math.log2(Math.max(1,n)))),h=s.call(r,l,g,c);if(!h)return h;const y=h.indexOf("?")>-1?"&":"?";return`${h}${y}scale=${g}&rotate=${c}`},window.br=r;const a=(e=o?.data)===null||e===void 0?void 0:e.isRestricted;return window.dispatchEvent(new CustomEvent("contextmenu",{detail:{isRestricted:a}})),r}async function er(o){return await new Promise((t,i)=>{const r=new Image;r.onload=()=>t(r),r.onerror=i,r.src=o})}async function tr(o){const e=[];return await Promise.all(o.map(async t=>{let i;try{i=await er(t.uri)}catch{i=new Image(300,300)}console.log("^^^^^^^^^^^^^^ FETCH IMAGE ~~~~~~~",i,i.height,i.width);const r=o.indexOf(t);e[r]={...t,width:i.width,height:i.height}})),e}async function ir({images:o=[],itemIdentifier:e="",itemTitle:t="",baseHost:i="archive.org"}){const r=(await fetch(`https://${i}/metadata/${e}/metadata`).then(y=>y.json())).result||{},s=o.map((y,w)=>{const O=w%2===1?"L":"R";return console.log("imgPath",y),{uri:`https://${i}/download/${e}${y}`,leafNum:w,pageType:"Normal",pageSide:O}}),a=await tr(s),l=[];a.forEach((y,w)=>{if(w===0){l.push([y]);return}if(w%2===1){l.push([y]);return}w%2===0&&l[l.length-1].push(y)});const c={...{bookId:e,bookPath:`/download/${e}`,bookTitle:t,defaults:"mode/1up",dfaultStartLeaf:0,ppi:200,data:l},...ui(),enableSearch:!1,plugins:{textSelection:{enabled:!1}}},h={data:{streamOnly:!1,isRestricted:!1,id:e,subPrefix:e,bookUrl:`/details/${e}`},brOptions:c,metadata:r};return console.log("**** MANIFEST _---",h,c),h}var rr=f`
<svg
  viewBox="0 0 40 40"
  version="1.1"
  xmlns="http://www.w3.org/2000/svg"
  aria-labelledby="audioTitleID audioDescID"
>
  <title id="audioTitleID">Audio icon</title>
  <desc id="audioDescID">An illustration of an audio speaker.</desc>
  <g stroke="none" stroke-width="1" fill="none" fill-rule="evenodd">
    <g transform="translate(10, 8)" class="fill-color">
      <path
        d="M19.4264564,11.8585048 L19.4264564,20.7200433 C19.4264564,22.3657576 18.8838179,23.2519114 16.8489237,23.2519114 C12.2364969,23.125318 7.75972977,23.125318 3.14730298,23.2519114 C1.24806842,23.2519114 0.569770368,22.492351 0.569770368,20.7200433 L0.569770368,2.74377955 C0.569770368,1.09806526 1.11240881,0.211911416 3.14730298,0.211911416 C7.75972977,0.338504822 12.2364969,0.338504822 16.8489237,0.211911416 C18.7481583,0.211911416 19.4264564,0.971471855 19.4264564,2.74377955 C19.2907967,5.78202131 19.4264564,8.82026306 19.4264564,11.8585048 L19.4264564,11.8585048 Z M10.0659432,2.74377955 C8.16670861,2.74377955 6.67445288,4.13630702 6.67445288,5.90861471 C6.67445288,7.6809224 8.16670861,9.07344988 10.0659432,9.07344988 C11.9651777,9.07344988 13.4574335,7.6809224 13.4574335,5.90861471 C13.4574335,4.13630702 11.8295181,2.74377955 10.0659432,2.74377955 L10.0659432,2.74377955 Z M10.0659432,11.4787246 C7.21709133,11.4787246 5.04653754,13.6308125 5.04653754,16.1626806 C5.04653754,18.8211422 7.35275094,20.8466367 10.0659432,20.8466367 C12.914795,20.8466367 15.0853488,18.6945488 15.0853488,16.1626806 C15.0853488,13.6308125 12.7791354,11.4787246 10.0659432,11.4787246 L10.0659432,11.4787246 Z"
      ></path>
      <ellipse cx="10.2016028" cy="16.5690777" rx="1.35659611" ry="1.34075134"></ellipse>
    </g>
  </g>
</svg>
`;class or extends P{static get styles(){return U`
      :host {
        width: var(--iconWidth, 'auto');
        height: var(--iconHeight, 'auto');
      }

      .fill-color {
        fill: var(--iconFillColor);
      }

      .stroke-color {
        stroke: var(--iconStrokeColor);
      }
    `}render(){return rr}}customElements.define("ia-icon-audio",or);let be=class extends P{constructor(){super(...arguments),this.iaIdentifier="",this.gradType=""}updated(e){e.has("iaIdentifier")&&this.setGradType()}hashStrToInt(e){return e.split("").reduce((t,i)=>t+i.charCodeAt(0),0)}setGradType(){let e=0;this.iaIdentifier?(e=this.hashStrToInt(this.iaIdentifier)%6,this.gradType=`grad${e}`):this.gradType="grad0",this.dispatchEvent(new CustomEvent("iaMusicNoImageAvailable",{detail:{gradient:e,gradType:this.gradType,identifier:this.iaIdentifier},bubbles:!0,composed:!0}))}render(){return f`
      <div class="no-image">
        <ia-icon-audio class=${this.gradType}></ia-icon-audio>
      </div>
    `}};be.styles=U`
    ia-icon-audio {
      margin: auto;
      display: block;
      height: var(--imageHeight, 100%);
      width: var(--imageWidth, 100%);
      opacity: 0.8;
    }
    :host {
      height: 100%;
      width: 100%;
    }

    ia-icon-audio {
      border: 1px solid #fff8;
    }

    ia-icon-audio.grad0 {
      background: linear-gradient(
        hsl(300, 80%, 55%),
        hsl(330, 80%, 33%) 35%,
        hsl(330, 80%, 22%) 70%,
        hsl(0, 0%, 0%)
      );
    }

    ia-icon-audio.grad1 {
      background: linear-gradient(
        hsl(200, 80%, 55%),
        hsl(230, 80%, 33%) 35%,
        hsl(230, 80%, 22%) 70%,
        hsl(0, 0%, 0%)
      );
    }

    ia-icon-audio.grad2 {
      background: linear-gradient(
        hsl(160, 80%, 55%),
        hsl(190, 80%, 33%) 35%,
        hsl(190, 80%, 22%) 70%,
        hsl(0, 0%, 0%)
      );
    }

    ia-icon-audio.grad3 {
      background: linear-gradient(
        hsl(250, 80%, 55%),
        hsl(280, 80%, 33%) 35%,
        hsl(280, 80%, 22%) 70%,
        hsl(0, 0%, 0%)
      );
    }

    ia-icon-audio.grad4 {
      background: linear-gradient(
        hsl(280, 80%, 55%),
        hsl(310, 80%, 33%) 35%,
        hsl(310, 80%, 22%) 70%,
        hsl(0, 0%, 0%)
      );
    }

    ia-icon-audio.grad5 {
      background: linear-gradient(
        hsl(340, 80%, 55%),
        hsl(0, 80%, 33%) 35%,
        hsl(0, 80%, 22%) 70%,
        hsl(0, 0%, 0%)
      );
    }
  `;d([m({type:String,reflect:!0,attribute:!0})],be.prototype,"iaIdentifier",void 0);d([m({type:String,reflect:!0})],be.prototype,"gradType",void 0);be=d([X("iamusic-noimage")],be);var sr=f`
  <svg
    id="more-inside-icon"
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 100 100"
  >
    <path
      d="m96.8125698 30.0518396-12.4391845 11.1531924c-6.4532715-6.3905169-12.9677985-11.5730208-19.5435809-15.5475116s-12.5677954-6.5813314-17.976039-7.8205218c-5.4082436-1.2391903-10.6069142-1.851437-15.5960116-1.8369986-4.9890974.0149552-9.3415934.6580779-13.0574879 1.9296264-3.7158945 1.2715486-6.9635733 2.5779337-9.74303641 3.9191553-2.77946307 1.3412217-4.90933068 2.5788117-6.38960283 3.7127699l-2.06762666 1.7089107c7.29513996.9354669 14.2472986 2.8747038 20.856476 5.8177108 6.6091773 2.9430069 12.0620941 6.1781707 16.3587501 9.7054913 4.2966561 3.5273205 8.0790367 6.9908189 11.3471418 10.3904951 3.2681052 3.3996761 5.6276868 6.2214567 7.0787448 8.4653416l2.1765871 3.3658274-13.0786842 11.7265792 55.2609844 8.2580923z"
      fill-rule="evenodd"
      class="fill-color"
    />
  </svg>
`;let A=class extends P{constructor(){super(...arguments),this.showAllPhotos=!1,this.baseHost="archive.org",this.signedIn=!1,this.itemIdentifier="",this.fullscreenActive=!1,this.reInitBrAtFullscreen=!1,this.noImageAvailable=!1,this.backgroundTheme="dark",this.bindBrEvents=()=>{window.addEventListener("BookReader:PostInit",this.handleBrPostInit),window.addEventListener("BookReader:fullscreenToggled",()=>{var e;this.fullscreenActive=((e=this.bookreader)===null||e===void 0?void 0:e.isFullscreen())||!1;const t=this.fullscreenActive?"fullscreenOpened":"fullscreenClosed";this.dispatchEvent(new Event(t))})}}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener("BookReader:PostInit",this.handleBrPostInit)}firstUpdated(){this.bindBrEvents()}updated(e){e.has("linerNotesManifest")&&this.linerNotesManifest&&this.loadFreshBookReaderFromManifest(),e.has("showAllPhotos")&&this.showAllPhotos&&(this.bookreader?setTimeout(()=>{var t;return(t=this.bookreader)===null||t===void 0?void 0:t.resize()},500):this.initBr(500))}render(){if(this.noImageAvailable)return f`
        <div class="no-images">
          <iamusic-noimage .iaIdentifier=${this.itemIdentifier}
            >no image available</iamusic-noimage
          >
        </div>
      `;const e=this.backgroundTheme==="light"?"light":"",t=this.showAllPhotos?"show-back":"",i=this.fullscreenActive?"fullscreenActive":"";return f`
      <div
        class=${`flip-card ${t} ${i} ${e}`}
      >
        <div class="flip-card-inner">
          <div class="flip-card-front">${this.photoAlbumCover}</div>
          <div class="flip-card-back">${this.linerNotesView}</div>
        </div>
      </div>
    `}togglePhotoViewer(){this.showAllPhotos=!this.showAllPhotos,this.showAllPhotos||(this.fullscreenActive=!1,this.dispatchEvent(new Event("fullscreenClosed")))}get imageBaseUrl(){return`https://${this.baseHost}/download/${this.itemIdentifier}`}get primaryImage(){var e;if(this.linerNotesManifest){const t=(e=this.linerNotesManifest.brOptions.data)===null||e===void 0?void 0:e.flat()[0];return t?.uri||void 0}}get linerNotesView(){return f`
      <div class=${"photo-viewer-container"}>
        <button
          id="close-photo-viewer"
          @click=${()=>{var e;(e=this.bookreader)===null||e===void 0||e.exitFullScreen(),this.togglePhotoViewer()}}
        >
          <span class="sr-only">Click to close Photo Viewer.</span>
          <ia-icon-close-circle></ia-icon-close-circle>
        </button>
        <ia-bookreader
          .item=${this.linerNotesManifest}
          .baseHost=${this.baseHost}
          .signedIn=${this.signedIn}
          ><div slot="main"><slot name="main"></slot></div
        ></ia-bookreader>
      </div>
    `}get photoAlbumCover(){var e,t;const i=(t=(e=this.itemMD)===null||e===void 0?void 0:e.title)!==null&&t!==void 0?t:this.itemIdentifier,r=this.primaryImage?this.primaryImage:`//${this.baseHost}/services/img/${this.itemIdentifier}`;return f`
      <div class="cover-art">
        <button
          class="click-for-photos"
          @click=${async()=>{this.togglePhotoViewer()}}
        >
          <img
            src=${r}
            alt=${`primary image for ${i}`}
            @load=${s=>{const a=s.target,{width:l,height:n}=a.getBoundingClientRect();this.dispatchEvent(new CustomEvent("coverImageLoaded",{detail:{width:l,height:n,target:a}}))}}
          />
          <span class="sr-only">See all photos for ${i}</span>
          <div id="see-more-cta">
            <p><span>See more</span> <span>${sr}</span></p>
          </div>
        </button>
      </div>
    `}handleBrPostInit(e){this.bookreader=e?.detail.props,window.br=this.bookreader,setTimeout(()=>{var t,i;(t=this.bookreader)===null||t===void 0||t.jumpToIndex(0),(i=this.bookreader)===null||i===void 0||i.resize()},1e3)}prepareLightDomHook(){var e,t;const i=(e=this.lightDomHook)===null||e===void 0?void 0:e.querySelector("div.bookreader-slot");i&&((t=this.lightDomHook)===null||t===void 0||t.removeChild(i))}async loadFreshBookReaderFromManifest(){await this.mountBookReaderLightDomHook(),await this.initBr()}async initBr(e=0){var t,i;console.log("&&&& INIT BR"),await new Promise(r=>{setTimeout(r,e)}),this.bookreader=this.linerNotesManifest&&Xi(this.linerNotesManifest),console.log("&&&& BR OPTIONS",(t=this.bookreader)===null||t===void 0?void 0:t.options),(i=this.bookreader)===null||i===void 0||i.init()}async mountBookReaderLightDomHook(){await new Promise(e=>{var t,i,r;const s=(t=this.lightDomHook)===null||t===void 0?void 0:t.querySelector("div.bookreader-slot");s&&((i=this.lightDomHook)===null||i===void 0||i.removeChild(s));const a=document.createElement("div");a.setAttribute("slot","main"),a.classList.add("bookreader-slot");const l=document.createElement("div");l.classList.add("liner-notes"),a.append(l),(r=this.lightDomHook)===null||r===void 0||r.append(a),l.setAttribute("id","BookReader"),l.classList.add("BookReader"),e(!0)})}};A.styles=U`
    :host {
      display: block;
    }

    :host[fullscreenactive],
    .flip-card.fullscreenActive {
      position: absolute;
      inset: 0;
      height: var(--linerNotesFullscreenHeight, 100vh);
    }

    div.no-images {
      display: flex;
      height: inherit;
    }
    div.no-images * {
      --iconFillColor: white;
      --iconHeight: 250px;
      --iconWidth: 250px;
      margin: auto;
    }

    ia-icon-texts {
      height: 50px;
      width: 50px;
      --iconFillColor: white;
      display: block;
    }

    button {
      cursor: pointer;
      border: 1px solid transparent;
      background-color: transparent;
    }

    .cover-art,
    button.click-for-photos {
      height: inherit;
      position: relative;
      padding: 0;
    }

    button.click-for-photos {
      display: flex;
      margin: auto;
      min-height: 30%;
      min-width: 25%;
    }

    button.click-for-photos img {
      display: block;
      overflow: hidden;
      object-fit: contain;
      object-position: top;
      max-width: 100%;
      margin-top: 18px;
      max-height: calc(var(--linerNotesInTheaterHeight, 100%) - 30px);
    }

    button.click-for-photos ia-icon-texts,
    button#close-photo-viewer {
      position: absolute;
      top: 0;
      right: 0;
    }

    button span.sr-only {
      position: absolute;
      height: 1px;
      width: 1px;
      top: 0;
      left: 0;
      visibility: hidden;
    }

    button#close-photo-viewer {
      border: none;
      z-index: 2;
      padding: 0;
    }

    button#close-photo-viewer ia-icon-close-circle {
      display: block;
      padding: 10px;
      --iconHeight: 20px;
      --iconWidth: 20px;
      --iconFillColor: #fff;
    }

    .flip-card {
      width: 100%;
      height: 100%;
      perspective: 1000px;
    }

    .flip-card-inner {
      position: relative;
      width: 100%;
      height: 100%;
      text-align: center;
      transition: transform 0.6s;
      transform-style: preserve-3d;
    }

    .flip-card.show-back .flip-card-inner {
      transform: rotateY(180deg);
    }

    .flip-card.show-back .flip-card-front .cover-art {
      transition: height 0.5s;
      height: 100%;
      visibility: hidden;
    }

    .flip-card-front,
    .flip-card-back {
      position: absolute;
      width: 100%;
      height: 100%;
      background-color: transparent;
      -webkit-backface-visibility: hidden;
      backface-visibility: hidden;
    }

    .flip-card-back {
      transform: rotateY(180deg);
    }

    .photo-viewer-container {
      height: inherit;
    }

    ia-bookreader {
      display: block;
      background-color: transparent;
    }

    /* see more cta */
    .flip-card #see-more-cta {
      font-family: 'Helvetica Neue Bold', Helvetica, Arial, sans-serif;
      font-weight: bold;
      font-size: 14px;
      align-self: end;
      margin: 0;
      position: absolute;
      top: 0;
      right: 0;
    }
    .flip-card #see-more-cta p {
      display: inline-block;
      margin: 0;
      width: 90px;
    }
    .flip-card #see-more-cta svg {
      position: absolute;
      width: 16px;
      margin-left: 0px;
      top: 0;
      right: 0;
      margin-top: -2px;
    }

    .flip-card #see-more-cta {
      color: white;
    }
    .flip-card #see-more-cta .fill-color {
      fill: white;
    }

    .flip-card.light #see-more-cta {
      color: #222;
    }
    .flip-card.light #see-more-cta .fill-color {
      fill: #222;
    }
  `;d([m({type:Boolean,reflect:!0})],A.prototype,"showAllPhotos",void 0);d([m({type:String,attribute:!0,reflect:!0})],A.prototype,"baseHost",void 0);d([m({type:Boolean,reflect:!0})],A.prototype,"signedIn",void 0);d([m({type:String,reflect:!0,attribute:!0})],A.prototype,"itemIdentifier",void 0);d([m({type:Object})],A.prototype,"itemMD",void 0);d([m({type:Object})],A.prototype,"linerNotesManifest",void 0);d([m({type:Object})],A.prototype,"bookreader",void 0);d([m({type:Boolean,reflect:!0})],A.prototype,"fullscreenActive",void 0);d([m({type:Boolean})],A.prototype,"reInitBrAtFullscreen",void 0);d([m({type:Boolean,reflect:!0})],A.prototype,"noImageAvailable",void 0);d([m({attribute:!0,type:String,reflect:!0})],A.prototype,"backgroundTheme",void 0);d([m({type:Object})],A.prototype,"lightDomHook",void 0);d([j("button.click-for-photos img")],A.prototype,"coverImage",void 0);A=d([X("iaux-photo-viewer")],A);function k(o,e,t,i){var r=arguments.length,s=r<3?e:i===null?i=Object.getOwnPropertyDescriptor(e,t):i,a;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")s=Reflect.decorate(o,e,t,i);else for(var l=o.length-1;l>=0;l--)(a=o[l])&&(s=(r<3?a(s):r>3?a(e,t,s):a(e,t))||s);return r>3&&s&&Object.defineProperty(e,t,s),s}/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Ce=globalThis,ct=Ce.ShadowRoot&&(Ce.ShadyCSS===void 0||Ce.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,ht=Symbol(),Dt=new WeakMap;class pi{constructor(e,t,i){if(this._$cssResult$=!0,i!==ht)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o;const t=this.t;if(ct&&e===void 0){const i=t!==void 0&&t.length===1;i&&(e=Dt.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),i&&Dt.set(t,e))}return e}toString(){return this.cssText}}const ar=o=>new pi(typeof o=="string"?o:o+"",void 0,ht),T=(o,...e)=>{const t=o.length===1?o[0]:e.reduce((i,r,s)=>i+(a=>{if(a._$cssResult$===!0)return a.cssText;if(typeof a=="number")return a;throw Error("Value passed to 'css' function must be a 'css' function result: "+a+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(r)+o[s+1],o[0]);return new pi(t,o,ht)},nr=(o,e)=>{if(ct)o.adoptedStyleSheets=e.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(const t of e){const i=document.createElement("style"),r=Ce.litNonce;r!==void 0&&i.setAttribute("nonce",r),i.textContent=t.cssText,o.appendChild(i)}},Lt=ct?o=>o:o=>o instanceof CSSStyleSheet?(e=>{let t="";for(const i of e.cssRules)t+=i.cssText;return ar(t)})(o):o;/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const{is:lr,defineProperty:dr,getOwnPropertyDescriptor:cr,getOwnPropertyNames:hr,getOwnPropertySymbols:ur,getPrototypeOf:pr}=Object,Ue=globalThis,Ht=Ue.trustedTypes,fr=Ht?Ht.emptyScript:"",vr=Ue.reactiveElementPolyfillSupport,fe=(o,e)=>o,Re={toAttribute(o,e){switch(e){case Boolean:o=o?fr:null;break;case Object:case Array:o=o==null?o:JSON.stringify(o)}return o},fromAttribute(o,e){let t=o;switch(e){case Boolean:t=o!==null;break;case Number:t=o===null?null:Number(o);break;case Object:case Array:try{t=JSON.parse(o)}catch{t=null}}return t}},ut=(o,e)=>!lr(o,e),Ut={attribute:!0,type:String,converter:Re,reflect:!1,useDefault:!1,hasChanged:ut};Symbol.metadata??=Symbol("metadata"),Ue.litPropertyMetadata??=new WeakMap;class ie extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=Ut){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){const i=Symbol(),r=this.getPropertyDescriptor(e,i,t);r!==void 0&&dr(this.prototype,e,r)}}static getPropertyDescriptor(e,t,i){const{get:r,set:s}=cr(this.prototype,e)??{get(){return this[t]},set(a){this[t]=a}};return{get:r,set(a){const l=r?.call(this);s?.call(this,a),this.requestUpdate(e,l,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??Ut}static _$Ei(){if(this.hasOwnProperty(fe("elementProperties")))return;const e=pr(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(fe("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(fe("properties"))){const t=this.properties,i=[...hr(t),...ur(t)];for(const r of i)this.createProperty(r,t[r])}const e=this[Symbol.metadata];if(e!==null){const t=litPropertyMetadata.get(e);if(t!==void 0)for(const[i,r]of t)this.elementProperties.set(i,r)}this._$Eh=new Map;for(const[t,i]of this.elementProperties){const r=this._$Eu(t,i);r!==void 0&&this._$Eh.set(r,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){const t=[];if(Array.isArray(e)){const i=new Set(e.flat(1/0).reverse());for(const r of i)t.unshift(Lt(r))}else e!==void 0&&t.push(Lt(e));return t}static _$Eu(e,t){const i=t.attribute;return i===!1?void 0:typeof i=="string"?i:typeof e=="string"?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){const e=new Map,t=this.constructor.elementProperties;for(const i of t.keys())this.hasOwnProperty(i)&&(e.set(i,this[i]),delete this[i]);e.size>0&&(this._$Ep=e)}createRenderRoot(){const e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return nr(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,i){this._$AK(e,i)}_$ET(e,t){const i=this.constructor.elementProperties.get(e),r=this.constructor._$Eu(e,i);if(r!==void 0&&i.reflect===!0){const s=(i.converter?.toAttribute!==void 0?i.converter:Re).toAttribute(t,i.type);this._$Em=e,s==null?this.removeAttribute(r):this.setAttribute(r,s),this._$Em=null}}_$AK(e,t){const i=this.constructor,r=i._$Eh.get(e);if(r!==void 0&&this._$Em!==r){const s=i.getPropertyOptions(r),a=typeof s.converter=="function"?{fromAttribute:s.converter}:s.converter?.fromAttribute!==void 0?s.converter:Re;this._$Em=r;const l=a.fromAttribute(t,s.type);this[r]=l??this._$Ej?.get(r)??l,this._$Em=null}}requestUpdate(e,t,i,r=!1,s){if(e!==void 0){const a=this.constructor;if(r===!1&&(s=this[e]),i??=a.getPropertyOptions(e),!((i.hasChanged??ut)(s,t)||i.useDefault&&i.reflect&&s===this._$Ej?.get(e)&&!this.hasAttribute(a._$Eu(e,i))))return;this.C(e,t,i)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,t,{useDefault:i,reflect:r,wrapped:s},a){i&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,a??t??this[e]),s!==!0||a!==void 0)||(this._$AL.has(e)||(this.hasUpdated||i||(t=void 0),this._$AL.set(e,t)),r===!0&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}const e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[r,s]of this._$Ep)this[r]=s;this._$Ep=void 0}const i=this.constructor.elementProperties;if(i.size>0)for(const[r,s]of i){const{wrapped:a}=s,l=this[r];a!==!0||this._$AL.has(r)||l===void 0||this.C(r,void 0,s,l)}}let e=!1;const t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(i=>i.hostUpdate?.()),this.update(t)):this._$EM()}catch(i){throw e=!1,this._$EM(),i}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(e){}firstUpdated(e){}}ie.elementStyles=[],ie.shadowRootOptions={mode:"open"},ie[fe("elementProperties")]=new Map,ie[fe("finalized")]=new Map,vr?.({ReactiveElement:ie}),(Ue.reactiveElementVersions??=[]).push("2.1.2");/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const pt=globalThis,Vt=o=>o,Ne=pt.trustedTypes,zt=Ne?Ne.createPolicy("lit-html",{createHTML:o=>o}):void 0,fi="$lit$",V=`lit$${Math.random().toFixed(9).slice(2)}$`,vi="?"+V,mr=`<${vi}>`,G=document,we=()=>G.createComment(""),$e=o=>o===null||typeof o!="object"&&typeof o!="function",ft=Array.isArray,gr=o=>ft(o)||typeof o?.[Symbol.iterator]=="function",Qe=`[ 	
\f\r]`,pe=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Ft=/-->/g,jt=/>/g,K=RegExp(`>|${Qe}(?:([^\\s"'>=/]+)(${Qe}*=${Qe}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Wt=/'/g,qt=/"/g,mi=/^(?:script|style|textarea|title)$/i,gi=o=>(e,...t)=>({_$litType$:o,strings:e,values:t}),C=gi(1),yi=gi(2),ne=Symbol.for("lit-noChange"),S=Symbol.for("lit-nothing"),Kt=new WeakMap,Y=G.createTreeWalker(G,129);function bi(o,e){if(!ft(o)||!o.hasOwnProperty("raw"))throw Error("invalid template strings array");return zt!==void 0?zt.createHTML(e):e}const yr=(o,e)=>{const t=o.length-1,i=[];let r,s=e===2?"<svg>":e===3?"<math>":"",a=pe;for(let l=0;l<t;l++){const n=o[l];let c,g,h=-1,y=0;for(;y<n.length&&(a.lastIndex=y,g=a.exec(n),g!==null);)y=a.lastIndex,a===pe?g[1]==="!--"?a=Ft:g[1]!==void 0?a=jt:g[2]!==void 0?(mi.test(g[2])&&(r=RegExp("</"+g[2],"g")),a=K):g[3]!==void 0&&(a=K):a===K?g[0]===">"?(a=r??pe,h=-1):g[1]===void 0?h=-2:(h=a.lastIndex-g[2].length,c=g[1],a=g[3]===void 0?K:g[3]==='"'?qt:Wt):a===qt||a===Wt?a=K:a===Ft||a===jt?a=pe:(a=K,r=void 0);const w=a===K&&o[l+1].startsWith("/>")?" ":"";s+=a===pe?n+mr:h>=0?(i.push(c),n.slice(0,h)+fi+n.slice(h)+V+w):n+V+(h===-2?l:w)}return[bi(o,s+(o[t]||"<?>")+(e===2?"</svg>":e===3?"</math>":"")),i]};class _e{constructor({strings:e,_$litType$:t},i){let r;this.parts=[];let s=0,a=0;const l=e.length-1,n=this.parts,[c,g]=yr(e,t);if(this.el=_e.createElement(c,i),Y.currentNode=this.el.content,t===2||t===3){const h=this.el.content.firstChild;h.replaceWith(...h.childNodes)}for(;(r=Y.nextNode())!==null&&n.length<l;){if(r.nodeType===1){if(r.hasAttributes())for(const h of r.getAttributeNames())if(h.endsWith(fi)){const y=g[a++],w=r.getAttribute(h).split(V),O=/([.?@])?(.*)/.exec(y);n.push({type:1,index:s,name:O[2],strings:w,ctor:O[1]==="."?wr:O[1]==="?"?$r:O[1]==="@"?_r:Ve}),r.removeAttribute(h)}else h.startsWith(V)&&(n.push({type:6,index:s}),r.removeAttribute(h));if(mi.test(r.tagName)){const h=r.textContent.split(V),y=h.length-1;if(y>0){r.textContent=Ne?Ne.emptyScript:"";for(let w=0;w<y;w++)r.append(h[w],we()),Y.nextNode(),n.push({type:2,index:++s});r.append(h[y],we())}}}else if(r.nodeType===8)if(r.data===vi)n.push({type:2,index:s});else{let h=-1;for(;(h=r.data.indexOf(V,h+1))!==-1;)n.push({type:7,index:s}),h+=V.length-1}s++}}static createElement(e,t){const i=G.createElement("template");return i.innerHTML=e,i}}function le(o,e,t=o,i){if(e===ne)return e;let r=i!==void 0?t._$Co?.[i]:t._$Cl;const s=$e(e)?void 0:e._$litDirective$;return r?.constructor!==s&&(r?._$AO?.(!1),s===void 0?r=void 0:(r=new s(o),r._$AT(o,t,i)),i!==void 0?(t._$Co??=[])[i]=r:t._$Cl=r),r!==void 0&&(e=le(o,r._$AS(o,e.values),r,i)),e}class br{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){const{el:{content:t},parts:i}=this._$AD,r=(e?.creationScope??G).importNode(t,!0);Y.currentNode=r;let s=Y.nextNode(),a=0,l=0,n=i[0];for(;n!==void 0;){if(a===n.index){let c;n.type===2?c=new xe(s,s.nextSibling,this,e):n.type===1?c=new n.ctor(s,n.name,n.strings,this,e):n.type===6&&(c=new kr(s,this,e)),this._$AV.push(c),n=i[++l]}a!==n?.index&&(s=Y.nextNode(),a++)}return Y.currentNode=G,r}p(e){let t=0;for(const i of this._$AV)i!==void 0&&(i.strings!==void 0?(i._$AI(e,i,t),t+=i.strings.length-2):i._$AI(e[t])),t++}}class xe{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,i,r){this.type=2,this._$AH=S,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=i,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode;const t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=le(this,e,t),$e(e)?e===S||e==null||e===""?(this._$AH!==S&&this._$AR(),this._$AH=S):e!==this._$AH&&e!==ne&&this._(e):e._$litType$!==void 0?this.$(e):e.nodeType!==void 0?this.T(e):gr(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==S&&$e(this._$AH)?this._$AA.nextSibling.data=e:this.T(G.createTextNode(e)),this._$AH=e}$(e){const{values:t,_$litType$:i}=e,r=typeof i=="number"?this._$AC(e):(i.el===void 0&&(i.el=_e.createElement(bi(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===r)this._$AH.p(t);else{const s=new br(r,this),a=s.u(this.options);s.p(t),this.T(a),this._$AH=s}}_$AC(e){let t=Kt.get(e.strings);return t===void 0&&Kt.set(e.strings,t=new _e(e)),t}k(e){ft(this._$AH)||(this._$AH=[],this._$AR());const t=this._$AH;let i,r=0;for(const s of e)r===t.length?t.push(i=new xe(this.O(we()),this.O(we()),this,this.options)):i=t[r],i._$AI(s),r++;r<t.length&&(this._$AR(i&&i._$AB.nextSibling,r),t.length=r)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){const i=Vt(e).nextSibling;Vt(e).remove(),e=i}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}}class Ve{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,i,r,s){this.type=1,this._$AH=S,this._$AN=void 0,this.element=e,this.name=t,this._$AM=r,this.options=s,i.length>2||i[0]!==""||i[1]!==""?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=S}_$AI(e,t=this,i,r){const s=this.strings;let a=!1;if(s===void 0)e=le(this,e,t,0),a=!$e(e)||e!==this._$AH&&e!==ne,a&&(this._$AH=e);else{const l=e;let n,c;for(e=s[0],n=0;n<s.length-1;n++)c=le(this,l[i+n],t,n),c===ne&&(c=this._$AH[n]),a||=!$e(c)||c!==this._$AH[n],c===S?e=S:e!==S&&(e+=(c??"")+s[n+1]),this._$AH[n]=c}a&&!r&&this.j(e)}j(e){e===S?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}}class wr extends Ve{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===S?void 0:e}}class $r extends Ve{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==S)}}class _r extends Ve{constructor(e,t,i,r,s){super(e,t,i,r,s),this.type=5}_$AI(e,t=this){if((e=le(this,e,t,0)??S)===ne)return;const i=this._$AH,r=e===S&&i!==S||e.capture!==i.capture||e.once!==i.once||e.passive!==i.passive,s=e!==S&&(i===S||r);r&&this.element.removeEventListener(this.name,this,i),s&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}}class kr{constructor(e,t,i){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(e){le(this,e)}}const xr=pt.litHtmlPolyfillSupport;xr?.(_e,xe),(pt.litHtmlVersions??=[]).push("3.3.3");const Sr=(o,e,t)=>{const i=t?.renderBefore??e;let r=i._$litPart$;if(r===void 0){const s=t?.renderBefore??null;i._$litPart$=r=new xe(e.insertBefore(we(),s),s,void 0,t??{})}return r._$AI(o),r};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const vt=globalThis;class oe extends ie{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){const t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=Sr(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return ne}}oe._$litElement$=!0,oe.finalized=!0,vt.litElementHydrateSupport?.({LitElement:oe});const Ar=vt.litElementPolyfillSupport;Ar?.({LitElement:oe});(vt.litElementVersions??=[]).push("4.2.2");function wi(o){return(e,t)=>{const i=()=>{if(customElements.get(o)){console.warn(`[elements] <${o}> is already registered, so this definition was skipped and whatever registered first stays in use. Harmless when a page loads two element subpaths that share a component. Otherwise look for a second copy of the package, or an unrelated element using the same name.`);return}customElements.define(o,e)};t?t.addInitializer(i):i()}}const Cr=T`
  :host {
    /*
    BASE STYLES
    Default fallback values for theme styles. Assumes 16px root font size.
    To adjust values, use theme styles below.
    */

    /* Typography */
    --default-font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;

    /* Sizing */
    --default-icon-width: 1.25rem;
    --default-padding-sm: 5px;
    --default-combo-box-width: auto;
    --default-search-bar-width: auto;
    --default-search-bar-height: 30px;
    --default-button-padding: 0 1.875rem; /* 0 30px with 16px root font size */
    --default-button-height: 2.25rem; /* 36px with 16px root font size */
    --default-button-width: fit-content;
    --default-button-border-width: 1px;
    --default-button-border-radius: 0.25rem; /* 4px with 16px root font size */
    --default-font-size-standard: 0.875rem; /* 14px with 16px root font size */
    --default-font-size-lg: 2.25rem; /* 36px with 16px root font size */

    /* Colors */
    --true-white: #fff;
    --off-white: #fbfbfd;
    --dark-gray: #2c2c2c;
    --mid-gray: #333;
    --light-gray: #666;
    --lighter-gray: #999;
    --lightest-gray: #c5d1df;
    --classic-red: #e51c23;
    --brick: #d43f3a;
    --coral: #d9534f;
    --dark-cantaloupe: #ec7939;
    --cantaloupe: #ee8950;
    --mint-green: #31a481;
    --navy-blue: #194880;
    --bright-blue: #4b64ff;
    --default-icon-color: currentColor;
    --default-icon-filter: none;
    --default-icon-transition: none;

    /*
    ADJUSTABLE STYLES
    To be adjusted by setting i.e. --ia-theme-link-color at the :root or component level.
    */

    /* Text */
    --base-font-family: var(
      --ia-theme-base-font-family,
      var(--default-font-family)
    );
    --primary-text-color: var(--ia-theme-primary-text-color, var(--dark-gray));
    --secondary-text-color: var(
      --ia-theme-secondary-text-color,
      var(--light-gray)
    );
    --link-color: var(--ia-theme-link-color, var(--bright-blue));

    /* Sizing */
    --icon-width: var(--ia-theme-icon-width, var(--default-icon-width));
    /* Icons are square unless a height is set on its own */
    --icon-height: var(--ia-theme-icon-height, var(--icon-width));
    --padding-sm: var(--ia-theme-padding-sm, var(--default-padding-sm));
    --search-bar-height: var(
      --ia-theme-search-bar-height,
      var(--default-search-bar-height)
    );
    --search-bar-width: var(
      --ia-theme-search-bar-width,
      var(--default-search-bar-width)
    );
    --combo-box-width: var(
      --ia-theme-combo-box-width,
      var(--default-combo-box-width)
    );
    --button-padding: var(
      --ia-theme-button-padding,
      var(--default-button-padding)
    );
    --button-height: var(
      --ia-theme-button-height,
      var(--default-button-height)
    );
    --button-width: var(--ia-theme-button-width, var(--default-button-width));
    --button-border-width: var(
      --ia-theme-button-border-width,
      var(--default-button-border-width)
    );
    --button-border-radius: var(
      --ia-theme-button-border-radius,
      var(--default-button-border-radius)
    );
    --font-size-standard: var(
      --ia-theme-font-size-standard,
      var(--default-font-size-standard)
    );
    --font-size-lg: var(--ia-theme-font-size-lg, var(--default-font-size-lg));

    /* Backgrounds and fills */
    --icon-color: var(--ia-theme-icon-color, var(--default-icon-color));
    --icon-filter: var(--ia-theme-icon-filter, var(--default-icon-filter));
    --icon-transition: var(
      --ia-theme-icon-transition,
      var(--default-icon-transition)
    );
    --primary-background-color: var(
      --ia-theme-primary-background-color,
      var(--off-white)
    );
    --secondary-background-color: var(
      --ia-theme-secondary-background-color,
      var(--true-white)
    );

    /* State colors */
    /* Primary */
    --primary-cta-fill: var(--ia-theme-primary-cta-fill, var(--navy-blue));
    --primary-cta-text-color: var(
      --ia-theme-primary-cta-text-color,
      var(--true-white)
    );
    --primary-cta-border: var(
      --ia-theme-primary-cta-border,
      var(--lightest-gray)
    );

    /* Secondary */
    --secondary-cta-text-color: var(
      --ia-theme-secondary-cta-text-color,
      var(--true-white)
    );
    --secondary-cta-fill: var(--ia-theme-secondary-cta-fill, var(--mid-gray));
    --secondary-cta-border: var(
      --ia-theme-secondary-cta-border,
      var(--lighter-gray)
    );

    /* Danger */
    --danger-cta-text-color: var(
      --ia-theme-danger-cta-text-color,
      var(--true-white)
    );
    --danger-cta-fill: var(--ia-theme-danger-cta-fill, var(--coral));
    --danger-cta-border: var(--ia-theme-danger-cta-border, var(--brick));

    /* Warning */
    --warning-cta-text-color: var(
      --ia-theme-warning-cta-text-color,
      var(--true-white)
    );
    --warning-cta-fill: var(--ia-theme-warning-cta-fill, var(--cantaloupe));
    --warning-cta-border: var(
      --ia-theme-warning-cta-border,
      var(--dark-cantaloupe)
    );

    /* Disabled */
    --disabled-cta-text-color: var(
      --ia-theme-disabled-cta-text-color,
      var(--true-white)
    );
    --disabled-cta-fill: var(--ia-theme-disabled-cta-fill, var(--light-gray));
    --disabled-cta-border: var(
      --ia-theme-disabled-cta-border,
      var(--lighter-gray)
    );

    /* Standalone colors */
    --color-success: var(--ia-theme-color-success, var(--mint-green));
    --color-danger: var(--ia-theme-color-danger, var(--classic-red));
  }
`;var $i=Cr;let ot=class extends oe{render(){return C`
      <div class="icon-label-container">
        <slot name="icon"></slot>
        <slot></slot>
      </div>
    `}};ot.styles=[$i,T`
      :host {
        display: block;
        width: 100%;
        height: 100%;
        position: relative;
      }

      :host(.invert-icon-at-hover:hover) slot[name='icon'] {
        filter: invert(1);
      }

      :host(.selected) {
        background-color: var(--selectedBgColor, #fff);
        color: var(--selectedTextColor, #2c2c2c);
      }

      :host(.invert-icon-at-selected.selected) slot[name='icon'] {
        filter: invert(1);
      }

      div.icon-label-container {
        display: flex;
        width: 100%;
        align-items: center;
        justify-content: flex-start;
        align-content: center;
        flex-wrap: nowrap;
        flex-direction: var(--iconLabelFlexDirection, row);
        height: 100%;
      }

      slot[name='icon'] {
        width: var(--iconWidth, 20px);
        margin-right: var(--iconLabelGutterWidth, 10px);
        display: flex;
        align-items: center;
        justify-content: flex-start;
        align-content: center;
        flex-wrap: nowrap;
        white-space: nowrap;
        height: 100%;
      }

      /* https://css-tricks.com/flexbox-truncated-text/ */
      ::slotted(div.truncate) {
        display: flex;
        width: var(--labelWidth, 100%);
        text-align: left;
        word-wrap: break-word; /* Important for long words! */
        overflow: hidden;
        text-overflow: ellipsis;
        min-width: 0;
      }

      @supports not (-webkit-line-clamp: 2) {
        ::slotted(div.truncate) {
          min-width: 0;
        }
      }
      @supports (-webkit-line-clamp: 2) {
        ::slotted(div.truncate) {
          min-width: 0;
          display: -webkit-box;
          overflow-wrap: break-word;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          /* Fixed line-height needed to fit unicode and emojis
          https://stackoverflow.com/a/67807146
        */
          line-height: 1.2em;
          /* max-height needed for Safari browser */
          max-height: var(--labelTruncateHeight, 30px);
          max-width: var(--labelWidth, 100%);
        }
      }
    `];ot=k([wi("ia-icon-label")],ot);/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const _i={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},mt=o=>(...e)=>({_$litDirective$:o,values:e});class gt{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,t,i){this._$Ct=e,this._$AM=t,this._$Ci=i}_$AS(e,t){return this.update(e,t)}update(e,t){return this.render(...t)}}/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const yt=mt(class extends gt{constructor(o){var e;if(super(o),o.type!==_i.ATTRIBUTE||o.name!=="style"||((e=o.strings)===null||e===void 0?void 0:e.length)>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(o){return Object.keys(o).reduce((e,t)=>{const i=o[t];return i==null?e:e+`${t=t.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${i};`},"")}update(o,[e]){const{style:t}=o.element;if(this.vt===void 0){this.vt=new Set;for(const i in e)this.vt.add(i);return this.render(e)}this.vt.forEach(i=>{e[i]==null&&(this.vt.delete(i),i.includes("-")?t.removeProperty(i):t[i]="")});for(const i in e){const r=e[i];r!=null&&(this.vt.add(i),i.includes("-")?t.setProperty(i,r):t[i]=r)}return F}});/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const bt=mt(class extends gt{constructor(o){var e;if(super(o),o.type!==_i.ATTRIBUTE||o.name!=="class"||((e=o.strings)===null||e===void 0?void 0:e.length)>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(o){return" "+Object.keys(o).filter(e=>o[e]).join(" ")+" "}update(o,[e]){var t,i;if(this.nt===void 0){this.nt=new Set,o.strings!==void 0&&(this.st=new Set(o.strings.join(" ").split(/\s/).filter(s=>s!=="")));for(const s in e)e[s]&&!(!((t=this.st)===null||t===void 0)&&t.has(s))&&this.nt.add(s);return this.render(e)}const r=o.element.classList;this.nt.forEach(s=>{s in e||(r.remove(s),this.nt.delete(s))});for(const s in e){const a=!!e[s];a===this.nt.has(s)||((i=this.st)===null||i===void 0?void 0:i.has(s))||(a?(r.add(s),this.nt.add(s)):(r.remove(s),this.nt.delete(s)))}return F}});var p;(function(o){o.ia="ia",o.beta="beta",o.youtube="youtube",o.spotify="spotify",o.webamp="webamp"})(p||(p={}));var M;(function(o){o.iaSamples="Samples",o.iaPlayer="Player",o.beta="Beta",o.spotify="Spotify",o.webamp="Webamp",o.youtube="YouTube"})(M||(M={}));const N={ia:f`<img
    class="ia"
    src="https://archive.org/images/music-theater/internet-archive.svg"
    alt="Internet Archive logo"
    style="height: 20px; width: 20px;"
  />`,beta:f`<img
    class="ia-beta"
    src="https://archive.org/images/music-theater/streaming.svg"
    alt="Internet Archive beta player logo"
    style="height: 20px; width: 20px;"
  />`,spotify:f`<img
    class="spotify"
    src="https://archive.org/images/music-theater/spotify.svg"
    alt="Spotify logo"
    style="display: block;"
  />`,webamp:f`<img
    class="webamp"
    src="https://archive.org/images/music-theater/webamp.svg"
    alt="webamp logo"
    style="height: 20px;"
  />`,youtube:f`<img
    class="youtube"
    src="https://archive.org/images/music-theater/youtube.svg"
    alt="youtube logo"
    style="height: 20px; width: 20px; display: block;"
  />`},ze=({label:o=M.iaPlayer,selected:e})=>{const i=yt({filter:e?"invert(1)":"invert(0)",height:"20px",width:"20px"}),r=bt({selected:e,"invert-icon-at-hover-selected":e});return f`
    <ia-icon-label class=${r}>
      <span slot="icon" style=${i}>${N.ia}</span>
      <span>${o}</span>
    </ia-icon-label>
  `},ki=o=>{const t=yt({filter:o?"invert(1)":"invert(0)",height:"20px",width:"20px"}),i=bt({selected:o,"invert-icon-at-hover-selected":o});return f`
    <ia-icon-label class=${i}>
      <span slot="icon" style=${t}>${N.beta}</span>
      <span>${M.beta}</span>
    </ia-icon-label>
  `},xi=o=>f`
  <ia-icon-label class="${o?"selected":""}">
    <span slot="icon">${N.spotify}</span>
    <span>${M.spotify}</span>
  </ia-icon-label>
`,Si=o=>{const t=yt({filter:o?"invert(1)":"invert(0)",height:"20px",width:"20px"}),i=bt({selected:o,"invert-icon-at-hover-selected":o});return f`
    <ia-icon-label class=${i}>
      <span slot="icon" style=${t}>${N.webamp}</span>
      <span>Webamp</span>
    </ia-icon-label>
  `},Ai=o=>f`
  <ia-icon-label class="${o?"selected":""}">
    <span slot="icon">${N.youtube}</span>
    <span>${M.youtube}</span>
  </ia-icon-label>
`,Er=({samples:o,onClick:e,href:t,selected:i})=>{const r=o?M.iaSamples:M.iaPlayer;return f`
    <a href=${t} @click=${()=>e()}>${ze({label:r,selected:i})}</button>
  `},Tr=({samples:o,onClick:e,selected:t})=>{const i=o?M.iaSamples:M.iaPlayer;return f`
    <button @click=${r=>e(r)} class="ia">
      ${ze({label:i,selected:t})}
    </button>
  `},Mr=({onClick:o,selected:e})=>f`<button
  @click=${t=>o(t)}
  class="ia-beta"
>
  ${ki(e)}
</button>`,Pr=({onClick:o,selected:e})=>f`<button
  @click=${t=>o(t)}
  class="sp"
>
  ${xi(e)}
</button>`,Ir=({onClick:o,href:e,selected:t})=>{const i=`${e}?webamp=default`;return f`
    <a href=${i} @click=${r=>o(r)} class="wa">${Si(t)}</button>
  `},Br=({onClick:o,selected:e})=>f`<button
  @click=${t=>o(t)}
  class="yt"
>
  ${Ai(e)}
</button>`,Or=({samples:o,onClick:e,href:t,selectedOption:i})=>({url:t,selectedHandler:s=>{e(s)},label:ze({label:o?M.iaSamples:M.iaPlayer,selected:i===p.ia}),id:p.ia}),Rr=({samples:o,onClick:e,selectedOption:t})=>({selectedHandler:r=>{e(r)},label:ze({label:o?M.iaSamples:M.iaPlayer,selected:t===p.ia}),id:p.ia}),Nr=({onClick:o,selectedOption:e})=>({selectedHandler:i=>{o(i)},label:ki(e===p.beta),id:p.beta}),Dr=({onClick:o,selectedOption:e})=>({selectedHandler:i=>{o(i)},label:xi(e===p.spotify),id:p.spotify}),Lr=({href:o,onClick:e,selectedOption:t})=>{const i=r=>{e(r)};return{url:`${o}?webamp=default`,selectedHandler:i,label:Si(t===p.webamp),id:p.webamp}},Hr=({onClick:o,selectedOption:e})=>({selectedHandler:i=>{o(i)},label:Ai(e===p.youtube),id:p.youtube}),Ur=o=>{const{spotify:e,beta:t,youtube:i,selectedOption:r}=o;return[r===p.webamp?Or(o):Rr(o),t?Nr(o):null,e?Dr(o):null,i?Hr(o):null,Lr(o)].filter(Boolean)};/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const{I:Vr}=Di,Se=(o,e)=>e===void 0?o?._$litType$!==void 0:o?._$litType$===e,Yt=()=>document.createComment(""),Zt=(o,e,t)=>{var i;const r=o._$AA.parentNode,s=e===void 0?o._$AB:e._$AA;if(t===void 0){const a=r.insertBefore(Yt(),s),l=r.insertBefore(Yt(),s);t=new Vr(a,l,o,o.options)}else{const a=t._$AB.nextSibling,l=t._$AM,n=l!==o;if(n){let c;(i=t._$AQ)===null||i===void 0||i.call(t,o),t._$AM=o,t._$AP!==void 0&&(c=o._$AU)!==l._$AU&&t._$AP(c)}if(a!==s||n){let c=t._$AA;for(;c!==a;){const g=c.nextSibling;r.insertBefore(c,s),c=g}}}return t},zr={},Jt=(o,e=zr)=>o._$AH=e,Gt=o=>o._$AH,Fr=o=>{o._$AR()};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const jr=mt(class extends gt{constructor(o){super(o),this.et=new WeakMap}render(o){return[o]}update(o,[e]){if(Se(this.it)&&(!Se(e)||this.it.strings!==e.strings)){const t=Gt(o).pop();let i=this.et.get(this.it.strings);if(i===void 0){const r=document.createDocumentFragment();i=hi(b,r),i.setConnected(!1),this.et.set(this.it.strings,i)}Jt(i,[t]),Zt(i,void 0,t)}if(Se(e)){if(!Se(this.it)||this.it.strings!==e.strings){const t=this.et.get(e.strings);if(t!==void 0){const i=Gt(t).pop();Fr(o),Zt(o,void 0,i),Jt(o,[i])}}this.it=e}else this.it=void 0;return this.render(e)}});/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Wr={attribute:!0,type:String,converter:Re,reflect:!1,hasChanged:ut},qr=(o=Wr,e,t)=>{const{kind:i,metadata:r}=t;let s=globalThis.litPropertyMetadata.get(r);if(s===void 0&&globalThis.litPropertyMetadata.set(r,s=new Map),i==="setter"&&((o=Object.create(o)).wrapped=!0),s.set(t.name,o),i==="accessor"){const{name:a}=t;return{set(l){const n=e.get.call(this);e.set.call(this,l),this.requestUpdate(a,n,o,!0,l)},init(l){return l!==void 0&&this.C(a,void 0,o,l),l}}}if(i==="setter"){const{name:a}=t;return function(l){const n=this[a];e.call(this,l),this.requestUpdate(a,n,o,!0,l)}}throw Error("Unsupported decorator location: "+i)};function E(o){return(e,t)=>typeof t=="object"?qr(o,e,t):((i,r,s)=>{const a=r.hasOwnProperty(s);return r.constructor.createProperty(s,i),a?Object.getOwnPropertyDescriptor(r,s):void 0})(o,e,t)}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const st=(o,e,t)=>(t.configurable=!0,t.enumerable=!0,Reflect.decorate&&typeof e!="object"&&Object.defineProperty(o,e,t),t);/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function wt(o,e){return(t,i,r)=>{const s=a=>a.renderRoot?.querySelector(o)??null;if(e){const{get:a,set:l}=typeof i=="object"?t:r??(()=>{const n=Symbol();return{get(){return this[n]},set(c){this[n]=c}}})();return st(t,i,{get(){let n=a.call(this);return n===void 0&&(n=s(this),(n!==null||this.hasUpdated)&&l.call(this,n)),n}})}return st(t,i,{get(){return s(this)}})}}/**
 * @license
 * Copyright 2021 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function Kr(o){return(e,t)=>{const{slot:i,selector:r}=o??{},s="slot"+(i?`[name=${i}]`:":not([name])");return st(e,t,{get(){const a=this.renderRoot?.querySelector(s),l=a?.assignedElements(o)??[];return r===void 0?l:l.filter(n=>n.matches(r))}})}}/**
 * @license
 * Copyright 2021 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function ee(o,e,t){return o?e(o):t?.(o)}/**
 * @license
 * Copyright 2021 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Qt="lit-localize-status";/**
 * @license
 * Copyright 2021 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Yr=(o,...e)=>({strTag:!0,strings:o,values:e}),Zr=Yr,Jr=o=>typeof o!="string"&&"strTag"in o,Gr=(o,e,t)=>{let i=o[0];for(let r=1;r<o.length;r++)i+=e[t?t[r-1]:r-1],i+=o[r];return i};/**
 * @license
 * Copyright 2021 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Qr=o=>Jr(o)?Gr(o.strings,o.values):o;let Xt=Qr;/**
 * @license
 * Copyright 2021 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */class Xr{constructor(e){this.__litLocalizeEventHandler=t=>{t.detail.status==="ready"&&this.host.requestUpdate()},this.host=e}hostConnected(){window.addEventListener(Qt,this.__litLocalizeEventHandler)}hostDisconnected(){window.removeEventListener(Qt,this.__litLocalizeEventHandler)}}const eo=o=>o.addController(new Xr(o)),to=eo;/**
 * @license
 * Copyright 2021 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const io=()=>(o,e)=>(o.addInitializer(to),o);/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */class ro{constructor(){this.settled=!1,this.promise=new Promise((e,t)=>{this._resolve=e,this._reject=t})}resolve(e){this.settled=!0,this._resolve(e)}reject(e){this.settled=!0,this._reject(e)}}/**
 * @license
 * Copyright 2014 Travis Webb
 * SPDX-License-Identifier: MIT
 */for(let o=0;o<256;o++)(o>>4&15).toString(16)+(o&15).toString(16);/**
 * @license
 * Copyright 2021 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */let oo=new ro;oo.resolve();var so=yi`
<svg class="caret-up-svg" viewBox="0 0 8 4" xmlns="http://www.w3.org/2000/svg">
<path d="m6.7226499 3.51689722c.22976435.15317623.54019902.0910893.69337525-.13867505.13615665-.20423497.10222882-.47220946-.06836249-.63681849l-.07031256-.05655675-3.2773501-2.18490007-3.2773501 2.18490007c-.22976434.15317623-.29185128.4636109-.13867505.69337524.13615665.20423498.39656688.27598409.61412572.18182636l.07924953-.04315131 2.7226499-1.81402514z"
  fill=""></path>
</svg>
`,ao=yi`
<svg class="caret-down-svg" viewBox="0 0 8 4" xmlns="http://www.w3.org/2000/svg">
<path d="m6.7226499.58397485c.22976435-.15317623.54019902-.09108929.69337525.13867505.13615665.20423498.10222882.47220947-.06836249.63681849l-.07031256.05655676-3.2773501 2.18490006-3.2773501-2.18490006c-.22976434-.15317623-.29185128-.4636109-.13867505-.69337525.13615665-.20423497.39656688-.27598409.61412572-.18182636l.07924953.04315131 2.7226499 1.81402515z"
fill=""></path>
</svg>
`;let _=class extends oe{constructor(){super(...arguments),this.open=!1,this.isDisabled=!1,this.displayCaret=!1,this.closeOnSelect=!1,this.openViaButton=!0,this.usePopover=!1,this.includeSelectedOption=!1,this.selectedOption="",this.options=[],this.optionSelected=()=>{},this.isCustomList=!1,this.hasCustomClickHandler=!1,this.closeOnEscape=!1,this.closeOnBackdropClick=!1,this.boundKeyboardListener=e=>{switch(e.key){case"Escape":case"Esc":this.closeOptions();break}},this.closeOptions=e=>{e&&e.type==="click"&&e.stopPropagation(),this.open=!1,this.updatePopoverState()}}async firstUpdated(){await new Promise(e=>{setTimeout(e,0)}),this.addEventListener("closeDropdown",this.closeOptions)}willUpdate(e){e.has("open")&&this.updatePopoverState()}disconnectedCallback(){super.disconnectedCallback?.(),this.removeKeyboardListener()}setupKeyboardListener(){this.closeOnEscape&&document.addEventListener("keydown",this.boundKeyboardListener)}removeKeyboardListener(){this.closeOnEscape&&document.removeEventListener("keydown",this.boundKeyboardListener)}get dropdownState(){return this.open?(this.setupKeyboardListener(),"open"):(this.removeKeyboardListener(),"closed")}toggleOptions(){this.open=!this.open,this.updatePopoverState()}updatePopoverState(){!this.usePopover||(this.dropdownMenu?.togglePopover?.(this.open),this.open&&this.positionDropdownMenu())}positionDropdownMenu(){if(!this.dropdownMenu)return;const e=this.container.getBoundingClientRect();this.dropdownMenu.style.left=`${e.left}px`,this.dropdownMenu.style.top=`${e.bottom}px`,this.dropdownMenu.style.minWidth=`${e.width}px`}mainButtonClicked(){this.openViaButton?this.toggleOptions():this.mainButtonLabelSlotted[0]?.click()}mainButtonKeyDown(e){(e.key==="Enter"||e.key===" ")&&(this.mainButtonClicked(),e.preventDefault())}caretKeyDown(e){(e.key==="Enter"||e.key===" ")&&(this.toggleOptions(),e.preventDefault())}renderOption(e){const{label:t,url:i=void 0,id:r}=e;let s;const a=this.selectedOption===r?"selected":"";return i?s=C`<a
        href=${i}
        @click=${l=>this.optionClicked(l,e)}
        >${t}</a
      >`:s=C`<button
        @click=${l=>this.optionClicked(l,e)}
      >
        ${t}
      </button>`,C`<li role="menuitem" class=${a}>${s}</li>`}optionClicked(e,t){e.stopPropagation(),this.selectedOption!==t.id&&(this.selectedOption=t.id,this.dispatchEvent(new CustomEvent("optionSelected",{detail:{option:t}})),t.selectedHandler?.(t)),this.closeOnSelect&&(this.closeOptions(),this.mainButton.focus())}get availableOptions(){return this.includeSelectedOption?this.options:this.options.filter(e=>this.selectedOption!==e.id)}get caretUpTemplate(){return C`
      <span ?hidden=${!this.open} class="caret-up">
        <slot name="caret-up">${so}</slot>
      </span>
    `}get caretDownTemplate(){return C`
      <span ?hidden=${this.open} class="caret-down">
        <slot name="caret-down">${ao}</slot>
      </span>
    `}get caretTemplate(){return this.displayCaret?this.openViaButton?C`
        <span class="caret" aria-hidden="true">
          ${this.caretUpTemplate} ${this.caretDownTemplate}
        </span>
      `:C`
      <button
        class="caret"
        aria-labelledby="caret-label"
        aria-haspopup="true"
        aria-expanded=${this.open}
        @click=${ee(this.shouldAttachEventHandlers,()=>this.toggleOptions)}
        @keydown=${ee(this.shouldAttachEventHandlers,()=>this.caretKeyDown)}
        ?disabled=${this.isDisabled}
      >
        ${this.caretUpTemplate} ${this.caretDownTemplate}
      </button>
    `:C``}get dropdownTemplate(){return this.isCustomList?C`<slot name="list"></slot>`:C`${this.availableOptions.map(e=>this.renderOption(e))}`}get backdropTemplate(){return this.closeOnBackdropClick?this.open?C`
      <div
        id="dropdown-backdrop"
        @keyup=${this.closeOptions}
        @click=${this.closeOptions}
      ></div>
    `:C``:C``}get shouldNestCaretInButton(){return this.openViaButton}get shouldAttachEventHandlers(){return!this.isDisabled&&!this.hasCustomClickHandler}get toggleLabel(){return this.optionGroup?Xt(Zr`Toggle ${this.optionGroup}`):Xt("Toggle options")}render(){return C`
      <div class="ia-dropdown-group ${this.open?"open":""}">
        <div class="button-row">
          <button
            class="click-main"
            aria-haspopup=${this.openViaButton}
            aria-expanded=${this.open}
            @click=${ee(this.shouldAttachEventHandlers,()=>this.mainButtonClicked)}
            @keydown=${ee(this.shouldAttachEventHandlers,()=>this.mainButtonKeyDown)}
            ?disabled=${this.isDisabled}
          >
            <span class="sr-only" id="caret-label">${this.toggleLabel}</span>
            <slot name="dropdown-label"></slot>
            ${ee(this.shouldNestCaretInButton,()=>this.caretTemplate)}
          </button>
          ${ee(!this.shouldNestCaretInButton,()=>this.caretTemplate)}
        </div>

        <ul
          id="dropdown-main"
          class=${this.dropdownState}
          role="menu"
          ?popover=${this.usePopover}
        >
          ${this.dropdownTemplate}
        </ul>

        ${this.backdropTemplate}
      </div>
    `}static get styles(){const e=T`var(--dropdownBorderWidth, 1px)`,t=T`var(--dropdownBorderRadius, 4px)`,i=T`var(--dropdownBorderColor, #fff)`,r=T`var(--dropdownBgColor, #333)`,s=T`var(--dropdownTextColor, #fff)`,a=T`var(--dropdownHoverBgColor, rgba(255, 255, 255, 0.3))`,l=T`var(--dropdownSelectedBgColor, #fff)`,n=T`var(--dropdownMainButtonBgColor, transparent)`,c=T`var(--dropdownTextAlign, inherit)`,g=T`var(--dropdownBackdropZIndex, 1)`,h=T`var(--dropdownListZIndex, 2)`;return[$i,T`
        :host {
          display: inline;
          color: ${s};
        }

        svg.caret-up-svg,
        svg.caret-down-svg,
        ::slotted(svg.caret-up-svg),
        ::slotted(svg.caret-down-svg) {
          fill: var(--dropdownCaretColor, #fff);
          vertical-align: middle;
        }

        .button-row {
          display: flex;
          height: 100%;
        }

        button.click-main {
          background: ${n};
          color: inherit;
          padding: var(--dropdownMainButtonPadding, 0px);
          border: var(--dropdownMainButtonBorder, none);
          border-radius: var(--dropdownMainButtonBorderRadius, none);
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          align-content: center;
          flex-wrap: nowrap;
          flex-direction: var(--dropdownMainButtonFlexDirection, row);
        }

        .open button.click-main {
          /* When the dropdown is open, give the buttom the same z-index
           as the dropdown menu, so that it remains clickable despite
           the backdrop. */
          z-index: ${h};
        }

        button.click-main:disabled {
          pointer-events: none;
          cursor: not-allowed;
          opacity: 0.5;
          /* Disable text selection on disabled button */
          -webkit-user-select: none; /* Safari */
          -ms-user-select: none; /* IE 10 and IE 11 */
          user-select: none; /* Standard syntax */
        }

        button.click-main:hover {
          background-color: var(
            --dropdownMainButtonHoverBgColor,
            ${n}
          );
        }

        button.click-main:focus,
        button.click-main:focus-visible {
          background-color: var(
            --dropdownMainButtonFocusBgColor,
            ${n}
          );
        }

        button.click-main:active {
          background-color: var(
            --dropdownMainButtonActiveBgColor,
            ${n}
          );
        }

        button slot[name='dropdown-label'] {
          /* Set var to 0px for column layout */
          padding-right: var(--buttonSlotPaddingRight, 5px);
          display: inline-block;
        }

        .ia-dropdown-group {
          width: inherit;
          height: inherit;
          position: relative;
        }

        .sr-only {
          border: 0 !important;
          clip: rect(1px, 1px, 1px, 1px) !important;
          -webkit-clip-path: inset(50%) !important;
          clip-path: inset(50%) !important;
          height: 1px !important;
          margin: -1px !important;
          overflow: hidden !important;
          padding: 0 !important;
          position: absolute !important;
          width: 1px !important;
          white-space: nowrap !important;
          -webkit-user-select: none !important;
          user-select: none !important;
        }

        .caret {
          /* Maintain centered caret position but with a full-height clickable region */
          display: flex;
          align-self: stretch;
          align-items: center;
          padding: var(--caretPadding, 0px);
        }

        button.caret {
          appearance: none;
          background: none;
          border: none;
          cursor: pointer;
        }

        .caret svg {
          height: var(--caretHeight, 10px);
          width: var(--caretWidth, 20px);
        }

        #dropdown-backdrop {
          position: fixed;
          top: 0;
          left: 0;
          width: 100vw;
          height: 100vh;
          background-color: transparent;
          z-index: ${g};
        }

        ul {
          z-index: ${h};
        }

        #dropdown-main.closed {
          visibility: hidden;
          height: 1px;
          width: 1px;
        }

        #dropdown-main {
          position: var(--dropdownListPosition, absolute);
          list-style: none;
          margin: var(--dropdownOffsetTop, 5px) 0 0 0;
          padding: var(--dropdownPadding, 0);
          color: ${s};
          background: ${r};

          font-size: var(--dropdownFontSize, inherit);

          border-top: var(--dropdownBorderTopWidth, ${e});
          border-right: var(--dropdownBorderRightWidth, ${e});
          border-bottom: var(
            --dropdownBorderBottomWidth,
            ${e}
          );
          border-left: var(--dropdownBorderLeftWidth, ${e});
          /* Must be after border-width settings for specificity */
          border-style: solid;
          border-color: ${i};

          border-radius: var(
              --dropdownBorderTopLeftRadius,
              ${t}
            )
            var(--dropdownBorderTopRightRadius, ${t})
            var(--dropdownBorderBottomRightRadius, ${t})
            var(--dropdownBorderBottomLeftRadius, ${t});

          white-space: var(--dropdownWhiteSpace, normal);

          /* Prevent top/bottom inner li from overlapping inner border */
          overflow: hidden;
        }

        #dropdown-main li:hover {
          background-color: ${a};
          color: var(--dropdownHoverTextColor, #fff);
          list-style: none;
          cursor: pointer;
        }

        #dropdown-main li:hover:first-child {
          border-top-color: ${a};
        }

        ul#dropdown-main li:hover:last-child {
          border-bottom-color: ${a};
        }

        #dropdown-main li:hover:not(:first-child) {
          border-top: 0.5px solid var(--dropdownHoverTopBottomBorderColor, #333);
        }
        #dropdown-main li:hover:not(:last-child) {
          border-bottom: 0.5px solid
            var(--dropdownHoverTopBottomBorderColor, #333);
        }

        #dropdown-main li.selected:last-child {
          border-bottom-color: ${l};
        }

        #dropdown-main li.selected:first-child {
          border-top-color: ${l};
        }

        #dropdown-main li:hover > *,
        #dropdown-main li:focus-within > * {
          background-color: ${a};
          color: var(--dropdownHoverTextColor, #fff);
        }

        #dropdown-main li.selected > * {
          background-color: ${l};
          color: var(--dropdownSelectedTextColor, #2c2c2c);
        }

        #dropdown-main li {
          background: ${r};
          list-style: none;
          height: 30px;
          cursor: pointer;
          border-bottom: 0.5px solid ${r};
          border-top: 0.5px solid ${r};
        }

        #dropdown-main li button {
          background: none;
          color: inherit;
          border: none;
          font: inherit;
          cursor: pointer;
          outline: inherit;
        }

        #dropdown-main li a {
          text-decoration: none;
          display: block;
          box-sizing: border-box;
        }

        #dropdown-main li:first-child {
          border-top-left-radius: var(--dropdownBorderTopLeftRadius, 4px);
          border-top-right-radius: var(--dropdownBorderTopRightRadius, 4px);
        }

        #dropdown-main li:last-child {
          border-bottom-right-radius: var(
            --dropdownBorderBottomRightRadius,
            4px
          );
          border-bottom-left-radius: var(--dropdownBorderBottomLeftRadius, 4px);
        }

        /* cover the list with the label */
        #dropdown-main li > * > :first-child {
          margin: 0;
          display: flex;
          align-items: center;
          justify-content: flex-start;
          align-content: center;
          flex-wrap: nowrap;
          height: 100%;
          padding: var(--dropdownItemPaddingTop, 5px)
            var(--dropdownItemPaddingRight, 10px)
            var(--dropdownItemPaddingBottom, 5px)
            var(--dropdownItemPaddingLeft, 10px);
          box-sizing: border-box;
        }

        #dropdown-main li > * {
          width: 100%;
          height: inherit;
          color: ${s};
          background: var(--dropdownItemButtonBgColor, transparent);
          padding: var(--dropdownItemButtonPadding, 0);
          text-align: ${c};
        }
      `]}};k([E({type:Boolean,reflect:!0})],_.prototype,"open",void 0);k([E({type:Boolean,reflect:!0})],_.prototype,"isDisabled",void 0);k([E({type:Boolean})],_.prototype,"displayCaret",void 0);k([E({type:Boolean})],_.prototype,"closeOnSelect",void 0);k([E({type:Boolean})],_.prototype,"openViaButton",void 0);k([E({type:Boolean})],_.prototype,"usePopover",void 0);k([E({type:Boolean})],_.prototype,"includeSelectedOption",void 0);k([E({type:String})],_.prototype,"selectedOption",void 0);k([E({attribute:!1})],_.prototype,"options",void 0);k([E({type:String})],_.prototype,"optionGroup",void 0);k([E({attribute:!1})],_.prototype,"optionSelected",void 0);k([E({type:Boolean,reflect:!0})],_.prototype,"isCustomList",void 0);k([E({type:Boolean,reflect:!0})],_.prototype,"hasCustomClickHandler",void 0);k([E({type:Boolean,reflect:!0})],_.prototype,"closeOnEscape",void 0);k([E({type:Boolean,reflect:!0})],_.prototype,"closeOnBackdropClick",void 0);k([wt(".ia-dropdown-group")],_.prototype,"container",void 0);k([wt("#dropdown-main")],_.prototype,"dropdownMenu",void 0);k([wt(".click-main")],_.prototype,"mainButton",void 0);k([Kr({slot:"dropdown-label"})],_.prototype,"mainButtonLabelSlotted",void 0);_=k([wi("ia-dropdown"),io()],_);const no=U`
  section#radio {
    display: flex;
    flex-direction: row;
    align-items: center;
  }

  #radio #selector-title {
    margin-right: 5px;
  }

  #radio ul {
    display: inline-block;
  }

  #radio ul {
    border-radius: 50px;
    display: inline-flex;
    align-content: flex-start;
    flex-wrap: nowrap;
    justify-content: center;
    align-items: center;
  }

  #radio li {
    border: 1px solid #fff;
  }

  #radio li:first-child {
    border-top-left-radius: 50px;
    border-bottom-left-radius: 50px;
    padding-left: 5px;
  }
  #radio li:first-child ia-icon-label {
    margin-left: 5px;
  }

  #radio li:last-child {
    border-top-right-radius: 50px;
    border-bottom-right-radius: 50px;
    padding-right: 10px;
    padding-left: 5px;
  }

  #radio li:last-child ia-icon-label {
    margin-right: 5px;
  }

  #radio li:not(:last-child) {
    border-right: none;
    padding-right: 5px;
    padding-left: 5px;
  }

  /* Demarcate when hovering next to selected channel */
  #radio li > ia-icon-label {
    height: 30px;
    padding: 5px;
    box-sizing: border-box;
  }
  /* End demarcation */
`;var De;(function(o){o.postInit="postInit",o.channelChange="channelChange"})(De||(De={}));let I=class extends P{constructor(){super(...arguments),this.youtube=!1,this.spotify=!1,this.beta=!1,this.webamp=!0,this.samples=!1,this.backgroundTheme="dark",this.selected=p.ia,this.displayStyle="radio",this.url=""}firstUpdated(){this.dispatchEvent(new CustomEvent(De.postInit,{detail:{channel:this.selected},composed:!0,bubbles:!0}))}emitChannelChanged(){this.dispatchEvent(new CustomEvent(De.channelChange,{detail:{channel:this.selected},composed:!0,bubbles:!0}))}iaClicked(){this.selected!==p.ia&&(this.selected=p.ia,this.emitChannelChanged())}betaClicked(){this.selected!==p.beta&&(this.selected=p.beta,this.emitChannelChanged())}spotifyClicked(){this.selected!==p.spotify&&(this.selected=p.spotify,this.emitChannelChanged())}webampClicked(){this.selected!==p.webamp&&(this.selected=p.webamp,this.emitChannelChanged())}youtubeClicked(){this.selected!==p.youtube&&(this.selected=p.youtube,this.emitChannelChanged())}dropdownOptionSelected(e){this.selected=e.id,this.emitChannelChanged(),this.iaDropdown.open=!1}get iaLinkSelector(){const e=this.selected===p.ia?"selected":"";return f`
      <li class=${e}>
        ${Er({samples:this.samples,selected:this.selected===p.ia,onClick:()=>this.iaClicked(),href:this.url})}
      </li>
    `}get iaButtonSelector(){const e=this.selected===p.ia?"selected":"";return f`
      <li class=${e}>
        ${Tr({samples:this.samples,selected:this.selected===p.ia,onClick:()=>this.iaClicked()})}
      </li>
    `}get iaBetaSelector(){const e=this.selected===p.beta?"selected":"";return f`
      <li class=${e}>
        ${Mr({selected:this.selected===p.beta,onClick:()=>this.betaClicked()})}
      </li>
    `}get spotifySelector(){const e=this.selected===p.spotify?"selected":"";return f`
      <li class=${e}>
        ${Pr({selected:this.selected===p.spotify,onClick:()=>this.spotifyClicked()})}
      </li>
    `}get webampSelector(){const e=this.selected===p.webamp?"selected":"";return f`
      <li class=${e}>
        ${Ir({href:this.url||window.location.href,selected:this.selected===p.webamp,onClick:()=>this.webampClicked()})}
      </li>
    `}get youtubeSelector(){const e=this.selected===p.youtube?"selected":"";return f`
      <li class=${e}>
        ${Br({selected:this.selected===p.youtube,onClick:()=>this.youtubeClicked()})}
      </li>
    `}get properIaSelector(){return this.selected===p.webamp?this.iaLinkSelector:this.iaButtonSelector}toggleDisplayStyle(){const e=this.displayStyle==="dropdown"?"radio":"dropdown";this.displayStyle=e}shouldShowChannelType(e){const t=this.selected===e;return this.displayStyle==="radio"?!0:!(this.displayStyle==="dropdown"&&t)}get dropdownOptions(){const{samples:e,beta:t,spotify:i,webamp:r,youtube:s,url:a,selected:l}=this;return Ur({selectedOption:l,samples:!!e,beta:t,spotify:i,webamp:r,youtube:s,href:a,onClick:this.dropdownOptionSelected.bind(this)})}get currentlySelectedIcon(){switch(this.selected){case p.beta:return N.beta;case p.spotify:return N.spotify;case p.youtube:return N.youtube;case p.webamp:return N.webamp;default:return N.ia}}get dropdown(){return f`
      <ia-dropdown
        displayCaret
        .options=${this.dropdownOptions}
        .selectedOption=${this.selected}
        class=${this.backgroundTheme}
      >
        <span slot="dropdown-label">${this.currentlySelectedIcon}</span>
      </ia-dropdown>
    `}get radioView(){return f`
      <div id="selector-title"><h4>Play from:</h4></div>
      <div>
        <ul>
          ${this.properIaSelector} ${this.beta?this.iaBetaSelector:b}
          ${this.youtube?this.youtubeSelector:b}
          ${this.spotify?this.spotifySelector:b}
          ${this.webamp?this.webampSelector:b}
        </ul>
      </div>
    `}render(){return f`
      <section
        id=${this.displayStyle}
        class="${this.displayStyle} ${this.backgroundTheme}"
      >
        ${jr(this.displayStyle==="radio"?this.radioView:this.dropdown)}
      </section>
    `}};I.styles=[U`
      :host {
        display: block;
      }

      :host(:focus) {
        outline: none;
      }

      section.radio ul,
      section.radio h4 {
        color: #fff;
      }

      section.radio.light h4 {
        color: #222;
      }

      ia-dropdown.light {
        --channel-selector-dropdown-text-color: #222;
        color: var(--channel-selector-dropdown-text-color, #222);
        --dropdownCaretColor: var(--channel-selector-dropdown-text-color, #222);
      }

      ia-dropdown {
        --dropdownBgColor: #333;
        --dropdownHoverBgColor: #474747;
        color: var(--channel-selector-dropdown-text-color, #fff);
        --dropdownCaretColor: var(--channel-selector-dropdown-text-color, #fff);
      }

      ia-dropdown.light img.ia,
      ia-dropdown.light img.ia-beta,
      ia-dropdown.light img.webamp {
        filter: invert(1);
      }

      h4 {
        margin: 0;
      }

      a:link,
      a:visited,
      a:active,
      a {
        color: inherit;
        text-decoration: none;
      }

      button {
        color: inherit;
        background: none;
        border: none;
        padding: 0;
        font: inherit;
        cursor: pointer;
        outline: inherit;
        margin: 0;
      }

      li > *,
      #dropdown .selected-option {
        display: flex;
        flex-direction: row;
        flex-wrap: nowrap;
        align-content: center;
        justify-content: center;
        align-items: center;
        width: 100%;
      }

      li:hover {
        background-color: var(--channel-selector-hover-bg-color, #474747);
      }

      li.selected {
        background-color: #fff;
        color: #2c2c2c;
      }

      ul,
      li {
        list-style-type: none;
        padding: 0;
        margin: 0;
      }

      li {
        display: flex;
        height: 30px;
        background-color: #333;
      }

      #dropdown .close,
      .sr-only {
        width: 1px;
        height: 1px;
        padding: 0px;
        margin: -1px;
        overflow: hidden;
        clip: rect(0px, 0px, 0px, 0px);
        border: 0px;
        display: block;
      }

      #radio .selected-option {
        display: none;
      }

      li a.ia {
        display: flex;
      }

      *[slot='dropdown-label'] img {
        height: 30px !important;
        width: 30px !important;
        display: block;
      }
    `,no];d([m({attribute:!0,type:Boolean,reflect:!0})],I.prototype,"youtube",void 0);d([m({attribute:!0,type:Boolean,reflect:!0})],I.prototype,"spotify",void 0);d([m({attribute:!0,type:Boolean,reflect:!0})],I.prototype,"beta",void 0);d([m({attribute:!0,type:Boolean,reflect:!0})],I.prototype,"webamp",void 0);d([m({attribute:!0,type:Boolean,reflect:!0})],I.prototype,"samples",void 0);d([m({attribute:!0,type:String,reflect:!0})],I.prototype,"backgroundTheme",void 0);d([m({type:String,reflect:!0})],I.prototype,"selected",void 0);d([m({type:String,reflect:!0})],I.prototype,"displayStyle",void 0);d([m({type:String})],I.prototype,"url",void 0);d([j("ia-dropdown")],I.prototype,"iaDropdown",void 0);I=d([X("channel-selector")],I);let Le=class extends P{constructor(){super(...arguments),this.iaUrn=""}get spotifyUrl(){return!this.iaUrn||!this.iaUrn.match(/urn:spotify:/g)?"":`https://open.spotify.com/embed/${this.iaUrn.replace(/urn:spotify:/g,"").replace(/:/g,"/")}`}render(){const e=this.spotifyUrl;return e?f`
      <iframe
        id="embed-iframe"
        src="${e}"
        width="100%"
        height="80"
        frameborder="0"
        allowtransparency="true"
        allow="encrypted-media"
        title="Spotify Player"
      ></iframe>
    `:f`<h3>Invalid Spotify URI: ${this.iaUrn}</h3>`}static get styles(){return[U`
        :host {
          display: block;
          width: 100%;
          height: 100%;
        }
      `]}};d([m({type:String,attribute:!0,reflect:!0})],Le.prototype,"iaUrn",void 0);d([j("iframe")],Le.prototype,"iframe",void 0);Le=d([X("spotify-player")],Le);let de=class extends P{constructor(){super(...arguments),this.iaUrn="",this.display=!1,this.baseHost="https://archive.org"}get youTubeUrl(){if(!this.iaUrn||!this.iaUrn.match(/urn:youtube:/g))return"";const t=this.iaUrn.replace(/urn:youtube:/g,"").replace(/:/g,"/"),i=`origin=${this.baseHost}&widgetid=1&autoplay=1&rel=0`;return`https://www.youtube.com/embed/${t}?${i}`}render(){const e=this.youTubeUrl;return e?f`
      <iframe
        id="embed-iframe"
        src="${e}"
        width="100%"
        height="200"
        frameborder="0"
        allowtransparency="true"
        allow="encrypted-media"
        title="YouTube Player"
      ></iframe>
    `:b}static get styles(){return[U`
        :host {
          display: block;
          width: 100%;
          height: 100%;
        }
      `]}};d([m({type:String,reflect:!0})],de.prototype,"iaUrn",void 0);d([m({type:Boolean,reflect:!0})],de.prototype,"display",void 0);d([m({type:String})],de.prototype,"baseHost",void 0);d([j("iframe")],de.prototype,"iframe",void 0);de=d([X("youtube-player")],de);let H=class extends P{constructor(){super(...arguments),this.selectedChannel="",this.playerApi=void 0}updated(e){e.has("album")&&this.album&&this.dispatchAlbumInfo(),e.has("selectedChannel")&&this.selectedChannel&&this.album&&this.updateToSelectedChannel(),e.has("selectedTrack")&&this.selectedTrack&&this.dispatchSelectedTrack()}dispatchSelectedTrack(){console.log("externalchannels-player: SELECTED TRACK",this.selectedTrack),this.dispatchEvent(new CustomEvent("externalChannelsSelectedTrack",{detail:{track:this.selectedTrack}}))}dispatchAlbumInfo(){var e,t;console.log("externalchannels-player: ALBUM INFO",this.album),this.dispatchEvent(new CustomEvent("externalChannelsPlayerLoaded",{detail:{album:this.album,spotifyTracks:((e=this.album)===null||e===void 0?void 0:e.spotifyTracks)||[],youtubeTracks:((t=this.album)===null||t===void 0?void 0:t.youtubeTracks)||[]}}))}onTracklistClickCallback(e){var t,i,r,s,a;this.currentTrackNum=e+1;let l=(t=this.album)===null||t===void 0?void 0:t.tracks.find(n=>n.track===this.currentTrackNum);if(this.selectedChannel===p.spotify){const n=(i=this.album)===null||i===void 0?void 0:i.spotifyTracks.find(c=>c.track===this.currentTrackNum);l=n??((r=this.album)===null||r===void 0?void 0:r.spotifyTracks[0])}else if(this.selectedChannel===p.youtube){const n=(s=this.album)===null||s===void 0?void 0:s.youtubeTracks.find(c=>c.track===this.currentTrackNum);l=n??((a=this.album)===null||a===void 0?void 0:a.youtubeTracks[0])}this.selectedTrack=l,console.log("*** onTracklistClickCallback ** ",{selectedTrack:l,iaTrackNum:e,currentTrackNum:this.currentTrackNum})}updateToSelectedChannel(){var e,t,i,r,s;if(this.selectedChannel==="youtube"){const a=this.album.youtubeTracks||[],l=[];if(console.log("youtubeTracks",a),a.length){const n=a.reduce((c,g)=>{const h=Number.isInteger(g.track)?`${g.track}`:"n/a";if(c.push(h),h!=="n/a"){const y=Number(h)-1;l.push(y)}return c},[]).join(", ");console.log("ytTrackNums",{ytTrackNums:n,iaYtTracklist:l}),(e=this.playerApi)===null||e===void 0||e.headless(l,c=>this.onTracklistClickCallback(c))}}else if(this.selectedChannel==="spotify"){const a=((t=this.album)===null||t===void 0?void 0:t.spotifyTracks)||[],l=[];if(console.log("spotifyTracks",a),a.length){const n=((i=this.album)===null||i===void 0?void 0:i.spotifyTracks.reduce((c,g)=>{const h=Number.isInteger(g.track)?`${g.track}`:"n/a";if(c.push(h),h!=="n/a"){const y=Number(h)-1;l.push(y)}return c},[])).join(", ");console.log("spTrackNums ------",{spTrackNums:n,iaSpTracklist:l}),(r=this.playerApi)===null||r===void 0||r.headless(l,c=>this.onTracklistClickCallback(c))}}else(s=this.playerApi)===null||s===void 0||s.headless()}render(){var e,t;if(!(this.selectedChannel==="youtube"||this.selectedChannel==="spotify"))return b;if(this.selectedChannel==="spotify"){const r=(e=this.album)===null||e===void 0?void 0:e.spotifyTracks.find(s=>{var a;return s?.track===((a=this.selectedTrack)===null||a===void 0?void 0:a.track)});if(r)return f`
          <spotify-player .iaUrn=${r?.spotifyId}></spotify-player>
        `}else if(this.selectedChannel==="youtube"){const r=(t=this.album)===null||t===void 0?void 0:t.youtubeTracks.find(s=>{var a;return s.track===((a=this.selectedTrack)===null||a===void 0?void 0:a.track)});if(console.log("~~~~ trackFound YT ID",r?.youtubeId,r),r)return f`
          <youtube-player .iaUrn=${r.youtubeId}></youtube-player>
        `}return b}};d([m({type:String,attribute:!0,reflect:!0})],H.prototype,"selectedChannel",void 0);d([m({type:Object})],H.prototype,"playerApi",void 0);d([m({type:Object})],H.prototype,"album",void 0);d([m({type:Object})],H.prototype,"selectedTrack",void 0);d([Hi()],H.prototype,"currentTrackNum",void 0);d([j("spotify-player")],H.prototype,"spotifyPlayer",void 0);d([j("youtube-player")],H.prototype,"youtubePlayer",void 0);H=d([X("externalchannels-player")],H);class lo extends W{constructor(e,t="archive.org"){super(e),this.isSegmented=!1,this.private=!1,this.details=null,this.orig="",this.image="",this.duration=0,this.sources=[],this._playlistTrack=null,this.details=e.details,this.baseHost=t}setPlaylistInfo(e){this._playlistTrack=e,this.orig=e.orig,this.image=e.image,this.duration=e.duration,this.sources=e.sources}get url(){return`https://${this.baseHost}/${this.name}`}get title(){var e;return((e=this._playlistTrack)===null||e===void 0?void 0:e.title)||(this===null||this===void 0?void 0:this.title)||this.name}get youtubeId(){return this.externalIds.find(e=>e.match(/youtube/gi))||""}get spotifyId(){return this.externalIds.find(e=>e.match(/spotify/gi))||""}get externalIds(){return Array.isArray(this.rawValue["external-identifier"])?this.rawValue["external-identifier"]:[this.rawValue["external-identifier"]||""]}}class co{constructor(e,t){this.tracks=[],this.images=[],this.linerNotes=[],this.tracksAreSegmented=!1,this.baseHost="archive.org",this.relatedFiles=[],this.rawPlaylistTracks=[],this.item=new dt(e),this.rawPlaylistTracks=t,this.tracks=t,this.filterFiles(this.item.files)}get title(){var e,t;return((t=(e=this.item.metadata)===null||e===void 0?void 0:e.title)===null||t===void 0?void 0:t.values.join("; "))||""}get creator(){var e,t,i,r,s,a;return!((t=(e=this.item.metadata)===null||e===void 0?void 0:e.creator)===null||t===void 0)&&t.values?(r=(i=this.item.metadata)===null||i===void 0?void 0:i.creator)===null||r===void 0?void 0:r.values.join("; "):!((s=this.item.metadata.rawMetadata)===null||s===void 0)&&s.artist?(a=this.item.metadata.rawMetadata)===null||a===void 0?void 0:a.artist:""}get youtubeId(){return this.externalIds.find(e=>e.match(/youtube/gi))||""}get spotifyId(){return this.externalIds.find(e=>e.match(/spotify/gi))||""}get externalIds(){var e;if(!this.item.metadata.rawMetadata)return[""];const t=this.item.metadata["external-identifier"];return!((e=t?.values)===null||e===void 0)&&e.length?t.values:[t?.value||""]}get youtubeTracks(){const e=this.tracks.filter(t=>t.youtubeId);return this.albumTrackOption("yt")!==void 0&&e.unshift(this.albumTrackOption("yt")),e}get spotifyTracks(){const e=this.tracks.filter(t=>t.spotifyId);return this.albumTrackOption("sp")!==void 0&&e.unshift(this.albumTrackOption("sp")),e}get albumImage(){const e=this.images.find(r=>r.format==="Item Image"),t=`https://${this.baseHost}/download/${this.item.metadata.identifier}/`;if(e)return`${t}${e.name}`;const i=this.images.find(r=>{const s=["Item Image","JPEG Thumb"];return r.source==="original"&&!s.includes(r.format)});return i?`${t}${i.name}`:`${t}__ia_thumb.jpg`}albumTrackOption(e){const t={title:"Full Album",orig:"",image:"",duration:"-- : --",track:0,iaTrackNum:-1,sources:[]};if(e==="yt"&&this.youtubeId)return{...t,youtubeId:this.youtubeId};if(e==="sp"&&this.spotifyId)return{...t,spotifyId:this.spotifyId}}isAlbumRelatedFile(e){var t,i;return!!(!((t=e.name.match(/.(ffp|md5)$/g))===null||t===void 0)&&t.length)&&!!(!((i=e.original)===null||i===void 0)&&i.length)&&e.source==="derivative"}isValidAudioFile(e=""){var t;return!!(!((t=e.match(/(mp3|ogg|flac|m4a|wma|aiff|aac|aa|ra|ram|shn|wav|wave|opus)$/gi))===null||t===void 0)&&t.length)}isValidImageFile(e=""){var t;return!!(!((t=e.match(/.(png|jpg|jpeg)$/gi))===null||t===void 0)&&t.length)}isValidImageFileFormat(e=""){var t;return!!(!((t=e.match(/(png|jpg|jpeg)/gi))===null||t===void 0)&&t.length)}isValidSegmentFile(e=""){var t;return!!(!((t=e.match(/_segments.(json|xml)$/gi))===null||t===void 0)&&t.length)}isSpectrogram(e=""){var t;return!!(!((t=e.match(/spectrogram/gi))===null||t===void 0)&&t.length)}isSampleMP3(e=""){var t;return!!(!((t=e.match(/_sample\.mp3$/gi))===null||t===void 0)&&t.length)}hasScannedLinerNotes(e=""){var t;return!!(!((t=e.match(/_jp2.(zip|tar)/gi))===null||t===void 0)&&t.length)}filterFiles(e){const t=[],i={};e.forEach(s=>{var a,l;const n=s.rawValue,c=this.isValidAudioFile(n.name);if(this.isAlbumRelatedFile(n)){this.relatedFiles.push(n);return}if(this.isValidSegmentFile(n.name)&&(this.tracksAreSegmented=!0,this.relatedFiles.push(n),n.original&&this.isValidAudioFile(n.name)&&!i[n.original]&&(i[n.original]={primary:void 0,spectrogram:void 0,related:[],sampleMp3:void 0,fullMp3:void 0})),n.source==="original"&&!i[n.name]&&c&&(i[n.name]={primary:void 0,spectrogram:void 0,related:[],sampleMp3:void 0,fullMp3:void 0}),n.original&&this.isValidAudioFile(n.original)&&!i[n.original]&&(i[n.original]={primary:void 0,spectrogram:void 0,related:[],sampleMp3:void 0,fullMp3:void 0}),this.hasScannedLinerNotes(n.name)&&this.linerNotes.push(n),this.isValidImageFile(n.name)){n.original&&this.isValidAudioFile(n.original)?i[n.original].spectrogram=n:t.push(n);return}if(n.original&&this.isValidAudioFile(n.original)&&!this.isValidAudioFile(n.name)){i[n.original].related.push(n);return}if(!this.isValidAudioFile(n.name)||!this.isValidImageFile(n.name)&&!this.isValidAudioFile(n.name))return;const g=this.isValidSegmentFile(n.original)&&this.isValidAudioFile(n.name);if(n.source==="original"&&this.isValidAudioFile(n.name)||g){i[n.name]||(i[n.name]={primary:void 0,spectrogram:void 0,related:[],sampleMp3:void 0,fullMp3:void 0}),i[n.name].primary=n;return}if(((a=n.name.match(/_sample\.mp3$/))===null||a===void 0?void 0:a.length)&&n.original){i[n.original].sampleMp3=new W(n);return}this.isValidAudioFile(n.name)&&!this.isSampleMP3(n.name)&&this.isValidAudioFile(n.original)&&n.original&&(!((l=n.name.match(/.mp3$/))===null||l===void 0)&&l.length?i[n.original].fullMp3=n:i[n.original].related.push(n))}),this.images=t;const r=[];this.tracks.forEach((s,a)=>{const l=i[s.orig].primary,n=new lo({...s,...l,details:i[s.orig]},"archive.org");n.setPlaylistInfo(s),r[a]=n}),this.tracks=r}}await Q(()=>import("https://esm.archive.org/@internetarchive/bookreader@5.0.0-110/BookReader/jquery-3.js"),[]);await Q(()=>import("https://esm.archive.org/@internetarchive/bookreader@5.0.0-110/BookReader/BookReader.js"),[]);await Q(()=>import("https://esm.archive.org/@internetarchive/bookreader@5.0.0-110/BookReader/plugins/plugin.search.js"),[]);await Q(()=>import("https://esm.archive.org/@internetarchive/bookreader@5.0.0-110/BookReader/plugins/plugin.tts.js"),[]);await Q(()=>import("https://esm.archive.org/@internetarchive/bookreader@5.0.0-110/BookReader/plugins/plugin.archive_analytics.js"),[]);await Q(()=>import("https://esm.archive.org/@internetarchive/bookreader@5.0.0-110/BookReader/plugins/plugin.text_selection.js"),[]);try{await Q(()=>import("https://esm.archive.org/@internetarchive/bookreader@5.0.0-110/src/ia-bookreader/ia-bookreader.js"),[])}catch{}const Ci=await fetch("./liner-notes-manifest-demo.json").then(o=>o.json());console.log("*** defaultLinerNotesManifest",Ci);const Ee=await fetch("./loose-images-demo.json").then(o=>o.json());console.log("*** defaultLooseImagesData",Ee);const ho=[{id:"cd_first-life_various-artists",desc:"CD - with no Liner notes, yes YT, yes SP, no Webamp"},{id:"lp_the-dark-side-of-the-moon_pink-floyd",desc:"LP - Pink Floyd Dark Side of the Moon"},{id:"cd_the-dark-side-of-the-moon_pink-floyd",desc:"CD - Pink Floyd Dark Side of the Moon"},{id:"capitol-15045-b-cigarettes-whiskey-and-wild-wild-women",desc:"78 - w/o jp2 (only 1 item image)"},{id:"bestofdollyparto00part",desc:"LP - older"},{id:"lp_dancing-tonight_freddy-martin-and-his-orchestra",desc:"LP - current, ~ 2020"},{id:"cd_beethoven-complete-works-for-string-trio_the-adaskin-string-trio",desc:"what_cd"},{id:"wcd_message-in-a-box-th_the-police_flac_lossless_807968",desc:"Irregular Photo - (portrait)"},{id:"lak-JC_Burris-James_Booker",desc:"No photo + long track list"},{id:"wcd_various-artiststhe-best-of-country-music_flac_lossless_29887623",desc:"Complilation, various artists"},{id:"lp_emperor-concerto_ludwig-van-beethoven-arthur-rubinstein-bos",desc:"Track names, multiple but same as album artist (should be omitted)"},{id:"illegal-art",desc:"3 column track list wide view pagination check"},{id:"wcd_borghild_die-warzau_mp3_320_1648819",desc:"Track time display, 60 seconds adds another minute. should display as 10:00"},{id:"cd_aaliyah_aaliyah-static-from-playa-timbaland",desc:'Has 3rd party "Full Album". Clicking on Full Album should highlight full album'}];let x=class extends P{constructor(){super(...arguments),this.viewToShow="components",this.selectedByDropdown=p.beta,this.errorMsg="",this.selectedByDropdownOnload="",this.selectedByRadio=p.beta,this.selectedByRadioOnload="",this.albumId="",this.bgColor="dark",this.albumMd=null,this.albumPlaylist=null,this.album=null,this.componentToShow="photos",this.signedIn=!1,this.photoDisplay="looseImages"}firstUpdated(){this.startAtWebamp&&(this.selectedByRadio=p.webamp,this.selectedByDropdown=p.webamp)}updated(e){var t,i,r,s;e.has("viewToShow")&&((t=document.querySelector("body"))===null||t===void 0||t.removeAttribute(e.get("viewToShow")),(i=document.querySelector("body"))===null||i===void 0||i.setAttribute(this.viewToShow,"")),e.has("albumId")&&this.albumId&&this.albumInfo(),e.has("bgColor")&&(this.bgColor==="dark"?(r=document.querySelector("body"))===null||r===void 0||r.classList.remove("light"):(s=document.querySelector("body"))===null||s===void 0||s.classList.add("light")),e.has("photoDisplay")&&this.photoDisplay==="looseImages"&&this.viewToShow==="components"&&this.displayLooseImages()}get startAtWebamp(){return new URLSearchParams(location.search.slice(1)).has("webamp")}get playerByRadio(){return this.selectedByRadio===p.spotify?f`<spotify-player
        iaUrn="urn:spotify:track:6smNPW8bUwL8VbSzgz0CLf"
      ></spotify-player>`:this.selectedByRadio===p.youtube?f`<youtube-player
        iaUrn="urn:youtube:p3o5PzqmYik"
      ></youtube-player>`:f`<h2>Player type: ${this.selectedByRadio}</h2>`}get playerByDropdown(){return this.selectedByDropdown===p.spotify?f`<spotify-player
        iaUrn="urn:spotify:track:6smNPW8bUwL8VbSzgz0CLf"
      ></spotify-player>`:this.selectedByDropdown===p.youtube?f`<youtube-player
        iaUrn="urn:youtube:p3o5PzqmYik"
      ></youtube-player>`:f`<h2>Player type: ${this.selectedByDropdown}</h2>`}render(){return f`
      <section id="app-root">
        <h1>
          Music Player Things:
          <button @click=${()=>this.viewToShow="components"}>
            Components
          </button>
          <button @click=${()=>this.viewToShow="data"}>Data</button>

          ${this.viewToShow==="data"?f`<div>
                <form @submit=${e=>this.formInputSubmit(e)}>
                  <label
                    ><span>Item ID:</span
                    ><input
                      id="md-search"
                      placeholder=""
                      .value=${this.albumId}
                  /></label>
                </form>
                <button
                  @click=${()=>{this.albumId="",this.album=null,this.albumMd=null,this.albumPlaylist=null,this.errorMsg=""}}
                >
                  CLEAR
                </button>
              </div>`:b}
        </h1>
        <hr />
        <hr />
        ${this.viewToShow==="components"?this.componentsView:this.dataView}
      </section>
    `}async albumInfo(){this.errorMsg="";try{const e=await fetch(`https://archive.org/metadata/${this.albumId}`).then(i=>i.json()),t=await fetch(`https://archive.org/services/playlist/${this.albumId}`).then(i=>i.json());this.albumPlaylist=t,this.albumMd=new dt(e),this.album=new co(e,this.albumPlaylist),window.Album=this.album}catch(e){this.errorMsg=e.message}}formInputSubmit(e){e.preventDefault(),this.albumId=this.input.value}get albumStats(){if(!this.album)return b;const e=this.album.spotifyTracks.reduce((i,r)=>(i.push(Number.isInteger(r?.track)?`${r?.track}`:"n/a"),i),[]).join(", "),t=this.album.youtubeTracks.reduce((i,r)=>(i.push(Number.isInteger(r?.track)?`${r?.track}`:"n/a"),i),[]).join(", ");return f`
      <section id="album-stats">
        <h2>Stats</h2>
        <dl>
          <dr
            ><dt>
              <img
                class="album-image"
                src=${this.album.albumImage}
                alt="item img"
              />
            </dt>
            <dd>Image: ${this.album.albumImage}</dd></dr
          >
          <dr
            ><dt>Title</dt>
            <dd>${this.album.title}</dd></dr
          >
          <dr
            ><dt>Creator</dt>
            <dd>${this.album.creator}</dd></dr
          >
          <dr
            ><dt>Liner Notes?</dt>
            <dd>${this.album.linerNotes.length}</dd></dr
          >
          <dr
            ><dt>Images?</dt>
            <dd>${this.album.images.length}</dd></dr
          >
          <dr
            ><dt>/services/playlist Count</dt>
            <dd>${this.album.rawPlaylistTracks.length}</dd></dr
          >
          <dr
            ><dt>Tracks Count Found</dt>
            <dd>${this.album.tracks.length}</dd></dr
          >
          <dr
            ><dt>YT Track #</dt>
            <dd>${this.album.youtubeTracks.length} => ${t}</dd></dr
          >
          <dr
            ><dt>Has YT Album?</dt>
            <dd>${this.album.youtubeId?this.album.youtubeId:"NO"}</dd></dr
          >
          <dr
            ><dt>Spotify Track</dt>
            <dd>${this.album.spotifyTracks.length} => ${e}</dd></dr
          >
          <dr
            ><dt>Has Spotify Album?</dt>
            <dd>${this.album.spotifyId?this.album.spotifyId:"NO"}</dd></dr
          >
          <dr
            ><dt>External channels player component</dt>
            <dd>
              <externalchannels-player
                .selectedChannel=${p.spotify}
                .album=${this.album}
                .selectedTrack=${this.selectedTrack}
                id="dedicated-spotify-player"
              ></externalchannels-player>
              <div>
                <p>Available Spotify Tracks</p>
                ${this.album.spotifyTracks.map(i=>f`
                      <button
                        @click=${()=>this.displayTrack(i,p.spotify)}
                      >
                        ${i.track} - ${i.title}
                      </button>
                    `)}
              </div>
              <externalchannels-player
                .selectedChannel=${p.youtube}
                .album=${this.album}
                id="dedicated-youtube-player"
                .selectedTrack=${this.selectedTrack}
              ></externalchannels-player>
              <div>
                <p>Available YouTube Tracks</p>
                ${this.album.youtubeTracks.map(i=>f`
                      <button
                        @click=${()=>this.displayTrack(i,p.youtube)}
                      >
                        ${i.track} - ${i.title}
                      </button>
                    `)}
              </div>
            </dd></dr
          >
        </dl>
      </section>
    `}displayTrack(e,t){console.log("Displaying track: ",{track:e,channelType:t}),this.selectedTrack=e}get demoClicks(){return f`
      <section id="demo-clicks">
        ${ho.map(e=>{const t=this.albumId===e.id;return f`
            <div class=${`demo ${t?"selected":""}`}>
              <button class="demo-go" @click=${()=>this.albumId=e.id}>
                GO
              </button>
              <p><b>ID: ${e.id}</b></p>
              <p>${e.desc}</p>
            </div>
          `})}
      </section>
    `}get dataView(){return f`
      <section id="data">
        <div></div>
        ${this.demoClicks}
        ${this.errorMsg?f`<h2 id="error">ERROR: ${this.errorMsg}</h2>`:b}

        <h2>
          Info for:
          <a
            _target="blank"
            href=${`https:/archive.org/details/${this.albumId}`}
            >${this.albumId}</a
          >
        </h2>

        ${this.albumStats}
        <div>
          <iframe
            src=${`https://archive.org/details/${this.albumId}`}
            title="ia details page"
          ></iframe>
        </div>
        <div>
          <h3>Metadata</h3>
          <pre>${JSON.stringify(this.albumPlaylist)}</pre>
        </div>
      </section>
    `}get channelSelectors(){const e=`${location.origin}/demo`;return f`
      <section id="components">
        <channel-selector
          .backgroundTheme=${this.bgColor}
          spotify
          youtube
          beta
          samples
          .selected=${this.startAtWebamp?p.webamp:this.selectedByRadio}
          @postInit=${t=>{this.selectedByRadioOnload=t.detail.channel}}
          @channelChange=${t=>{this.selectedByRadio=t.detail.channel}}
          .url=${e}
        >
        </channel-selector>

        <section class="player">${this.playerByRadio}</section>
        <section class="details">
          <h2>Selected by radio</h2>
          <h2>on first load: ${this.selectedByRadioOnload}</h2>
          <h2>on change: ${this.selectedByRadio}</h2>
        </section>
        <hr />
        <channel-selector
          .backgroundTheme=${this.bgColor}
          spotify
          youtube
          beta
          .displayStyle=${"dropdown"}
          .url=${e}
          @postInit=${t=>{this.selectedByDropdownOnload=t.detail.channel}}
          @channelChange=${t=>{this.selectedByDropdown=t.detail.channel}}
          .selected=${this.startAtWebamp?p.webamp:this.selectedByDropdown?this.selectedByDropdown:p.beta}
        >
        </channel-selector>
        <section class="player">${this.playerByDropdown}</section>
        <section class="details">
          <h2>Selected by dropdown</h2>
          <h2>on first load: ${this.selectedByDropdownOnload}</h2>
          <h2>on change: ${this.selectedByDropdown}</h2>
        </section>
      </section>
    `}async displayLooseImages(){var e;(e=this.photoViewerEl)===null||e===void 0||e.prepareLightDomHook();const t=await ir({images:Ee.image_filenames,itemIdentifier:Ee.item.identifier,itemTitle:Ee.item.title,baseHost:"archive.org"});console.log("####### generateBookReaderManifest",t),this.photoViewerEl.linerNotesManifest=t,this.photoViewerEl.itemMD=t.metadata,this.photoViewerEl.itemIdentifier=t.metadata.identifier}get photoViewer(){var e;let t,i,r;switch(this.photoDisplay){case"noData":i="foo-data-12345-ddd";break;case"linerNotes":this.photoDisplay==="linerNotes"&&(t=Ci,i=(e=t?.metadata)===null||e===void 0?void 0:e.identifier,r=t?.metadata);break}return f`
      <section id="components">
        <div>
          <h3>Various Views</h3>
          <button @click=${()=>this.photoDisplay="noData"}>
            No data
          </button>
          <button @click=${()=>this.photoDisplay="linerNotes"}>
            with liner notes
          </button>
          <button
            @click=${()=>{this.photoDisplay="looseImages",this.displayLooseImages()}}
          >
            loose images viewer
          </button>
        </div>
        <br />
        ${this.photoDisplay==="noData"?f`<iaux-photo-viewer
              noimageavailable
              .itemIdentifier=${Math.random().toString(36).slice(2)}
            ></iaux-photo-viewer>`:b}
        ${this.photoDisplay==="looseImages"?f`<iaux-photo-viewer
              .backgroundTheme=${this.bgColor}
              .lightDomHook=${this}
              ?signedIn=${this.signedIn}
              baseHost="archive.org"
              ?showLinerNotes=${!0}
              @fullscreenOpened=${()=>{console.log("THIS FS OPENED ",this.scrollHeight),this.style.setProperty("--linerNotesFullscreenHeight",`${Math.round(window.innerHeight)}px`),setTimeout(()=>{this.scrollIntoView()},0)}}
              @coverImageLoaded=${s=>{const{height:a}=s.detail;document.body.removeAttribute("--brInTheaterHeight"),document.body.style.setProperty("--brInTheaterHeight",`${a}px`)}}
              ><div slot="main">
                <slot name="main"><p>Placeholder text</p></slot>
              </div></iaux-photo-viewer
            >`:f`<iaux-photo-viewer
              .backgroundTheme=${this.bgColor}
              .linerNotesManifest=${t}
              .lightDomHook=${this}
              baseHost="archive.org"
              .itemIdentifier=${i}
              .itemMD=${r}
              ?signedIn=${this.signedIn}
              ?showLinerNotes=${this.photoDisplay==="linerNotes"}
              @fullscreenOpened=${()=>{console.log("THIS FS OPENED ",this.scrollHeight),this.style.setProperty("--linerNotesFullscreenHeight",`${Math.round(window.innerHeight)}px`),setTimeout(()=>{this.scrollIntoView()},0)}}
              @coverImageLoaded=${s=>{const{height:a}=s.detail;document.body.removeAttribute("--brInTheaterHeight"),document.body.style.setProperty("--brInTheaterHeight",`${a}px`)}}
              ><div slot="main">
                <slot name="main"><p>Placeholder text</p></slot>
              </div></iaux-photo-viewer
            > `}
      </section>
    `}get componentsView(){return f`
      <div id="menu">
        <button
          @click=${()=>{if(this.bgColor==="light"){this.bgColor="dark";return}this.bgColor==="dark"&&(this.bgColor="light")}}
        >
          Change background theme - currently: ${this.bgColor}
        </button>
        <div id="components-menu">
          <p>Show:</p>
          <button
            @click=${()=>{this.componentToShow="channels"}}
          >
            Channel Selectors
          </button>
          <button
            @click=${()=>{this.componentToShow="photos"}}
          >
            Photos
          </button>
        </div>
      </div>
      <hr />
      ${this.componentToShow==="channels"?this.channelSelectors:b}
      ${this.componentToShow==="photos"?this.photoViewer:b}
      <slot name="foo"></slot>
    `}};x.styles=U`
    :host {
      display: block;
      position: relative;
      font-size: 16px;
    }

    h1 {
      margin-top: 0;
    }

    button,
    input {
      height: 40px;
      font-size: 20px;
    }

    form {
      display: inline-block;
      margin: 10px auto;
    }

    input {
      min-width: 250px;
      margin-left: 10px;
    }

    .details {
      margin: 30px auto;
      padding: 10px;
    }

    .player {
      display: block;
      margin: 10px auto;
      border: 1px solid green;
      text-align: center;
    }

    iframe {
      display: block;
      border: 1px solid pink;
      min-height: 500px;
      width: 100%;
    }

    dl dr {
      display: flex;
      font-size: 20px;
      border-bottom: 1px solid;
      padding: 5px;
      align-items: center;
    }

    dl dr dt {
      width: 200px;
    }

    #error {
      background-color: red;
      color: white;
    }

    #demo-clicks {
      border: 3px solid green;
      padding: 5px;
      max-height: 300px;
      overflow-y: scroll;
    }

    .demo {
      border: 1px solid rebeccapurple;
      display: inline-block;
      height: 200px;
      width: 200px;
      padding: 5px;
      overflow: auto;
      margin: 5px;
    }

    .demo.selected {
      background-color: lavender;
    }

    .demo-go {
      display: block;
      width: 100%;
    }

    .album-image {
      height: 200px;
      border: 1px solid;
    }

    iaux-photo-viewer {
      display: block;
      border: 1px solid red;
      width: 450px;
      height: 450px;
    }
  `;d([m({type:String,reflect:!0})],x.prototype,"viewToShow",void 0);d([m({type:String})],x.prototype,"selectedByDropdown",void 0);d([m({type:String})],x.prototype,"errorMsg",void 0);d([m({type:String})],x.prototype,"selectedByDropdownOnload",void 0);d([m({type:String})],x.prototype,"selectedByRadio",void 0);d([m({type:String})],x.prototype,"selectedByRadioOnload",void 0);d([m({type:String})],x.prototype,"albumId",void 0);d([m({type:String})],x.prototype,"bgColor",void 0);d([m({type:Object,attribute:!1})],x.prototype,"albumMd",void 0);d([m({type:Object,attribute:!1})],x.prototype,"albumPlaylist",void 0);d([m({type:Object,attribute:!1})],x.prototype,"album",void 0);d([m({type:String})],x.prototype,"componentToShow",void 0);d([j("input#md-search")],x.prototype,"input",void 0);d([j("iaux-photo-viewer")],x.prototype,"photoViewerEl",void 0);d([m({type:Object})],x.prototype,"selectedTrack",void 0);d([m({type:Boolean})],x.prototype,"signedIn",void 0);d([m({type:String})],x.prototype,"photoDisplay",void 0);x=d([X("app-root")],x);
