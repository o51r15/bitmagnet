import{E as Im,a as fl,b as Sm,c as Ca,g as Em,h as Mm,q as Tm,v as ka}from"./chunk-WWZSYGCD.js";import{$ as ar,$b as ve,$c as en,A as Gn,Ab as j,Ac as ze,B as Jr,Ba as q,Bb as L,Bc as Lt,Ca as Y,Cb as x,Cc as Sn,D as or,Da as ga,Dc as ya,E as Qn,Eb as bm,F as Di,Fa as Se,Fb as $,G as ha,Gb as lt,H as Ue,Hb as sr,I as Ce,Ia as Zn,J as eo,Ja as ke,Jb as Jn,K as $n,Ka as pe,Kb as vm,Ma as F,N as Kn,Na as Dn,O as at,Ob as ei,P as dm,Pa as _a,Pb as ym,Pc as Z,Q as to,Qb as G,Ra as pm,Rb as ae,S as pa,Sa as ba,Ta as fm,Tb as se,V as mm,Vb as ml,W as cl,Wb as ul,X as um,Xb as hl,Yb as ge,Yc as xa,Z as kn,Zb as V,_ as Zt,_b as H,a as f,aa as Me,ac as Ne,ad as vt,b as S,ba as nt,bc as We,c as ma,ca as te,cc as ct,cd as gn,d as Be,da as hm,dd as Cm,e as Zr,ea as st,f as Te,fa as Si,fc as dt,gb as gm,gd as no,h as Ee,ha as rt,hc as ti,hd as km,i as am,ia as Q,ic as $e,j as P,ja as N,jd as _e,k as pn,kd as Mi,l as rr,la as k,lb as z,lc as X,m as ol,ma as qe,mc as va,md as M,n as sm,na as d,nc as ce,nd as Ke,o as al,oa as Ei,oc as re,od as Dm,p as Ft,pc as U,pd as wa,q as sl,qa as Yn,qb as Ie,qc as je,r as lm,rb as Fe,rc as De,s as Pt,sa as Xn,sb as Nt,sc as T,t as we,ta as Et,tb as be,tc as I,u as ua,ua as Mt,ub as fe,uc as xm,v as ll,va as Jt,vb as _m,vc as wm,wa as fa,wb as Qe,wc as pl,x as cm,xa as ie,xb as dl,xc as qt,ya as de,yc as bt,z as ne,za as fn,zc as B}from"./chunk-Z6PCVPSW.js";function gl(n){n||(n=d(fn));let i=new Ee(e=>{if(n.destroyed){e.next();return}return n.onDestroy(e.next.bind(e))});return e=>e.pipe(te(i))}function l_(n,i){let t=!i?.manualCleanup?i?.injector?.get(fn)??d(fn):null,r=c_(i?.equal),o;i?.requireSync?o=Se({kind:0},{equal:r}):o=Se({kind:1,value:i?.initialValue},{equal:r});let a,s=n.subscribe({next:l=>o.set({kind:1,value:l}),error:l=>{o.set({kind:2,error:l}),a?.()},complete:()=>{a?.()}});if(i?.requireSync&&o().kind===0)throw new Si(601,!1);return a=t?.onDestroy(s.unsubscribe.bind(s)),vt(()=>{let l=o();switch(l.kind){case 1:return l.value;case 2:throw l.error;case 0:throw new Si(601,!1)}},{equal:i?.equal})}function c_(n=Object.is){return(i,e)=>i.kind===1&&e.kind===1&&n(i.value,e.value)}var vl=class{translations;constructor(i){this.translations=i}getTranslation(i){return we(this.translations.get(i)||{})}},Om=new k("");function _l(n,i){return n&&(Object.prototype.hasOwnProperty.call(n,i)?n[i]:i.split(".").reduce((e,t)=>e?.[t],n))}function d_(n,i,e){n=f({},n);let t=i.split("."),r=t.length-1;return t.reduce((o,a,s)=>(s===r?o[a]=e:o[a]=Array.isArray(o[a])?o[a].slice():f({},o[a]),o&&o[a]),n),n}function Fm(n){return n?Array.isArray(n)?n.length:Da(n)?Object.keys(n).length:n?n.length:0:0}function m_(n){return Fm(n)===0}function u_(n){return typeof n=="function"}function cr(n){return typeof n=="string"}function Da(n){return!!n&&typeof n=="object"&&!Array.isArray(n)}function Pm(n){return n.replace(/(?:^\w|[A-Z]|\b\w)/g,(i,e)=>e==0?i.toLowerCase():i.toUpperCase()).replace(/\s+|_|-|\//g,"")}function yl(n){return n==null}function Am(n){return yl(n)===!1}function Nm(n){return n&&typeof n.scope=="string"}function h_(n){return n&&Da(n.loader)}function Rm(n){let i={};function e(t,r){if(t===null)i[r]=null;else if(Da(t))for(let[o,a]of Object.entries(t))e(a,r?`${r}.${o}`:o);else i[r]=t}return e(n,""),i}function p_(n){let i={};for(let[e,t]of Object.entries(n)){let r=e.split("."),o=i;r.forEach((a,s)=>{s===r.length-1?o[a]=t:(o[a]??={},o=o[a])})}return i}var dr=new k("",{providedIn:"root",factory:()=>lr}),lr={defaultLang:"en",reRenderOnLangChange:!1,prodMode:!1,failedRetries:2,fallbackLang:[],availableLangs:[],missingHandler:{logMissingKey:!0,useFallbackTranslation:!1,allowEmpty:!1},flatten:{aot:!1},interpolation:["{{","}}"],scopes:{keepCasing:!1}};function f_(n={}){return S(f(f({},lr),n),{missingHandler:f(f({},lr.missingHandler),n.missingHandler),flatten:f(f({},lr.flatten),n.flatten),scopes:f(f({},lr.scopes),n.scopes)})}var Lm=new k(""),g_=(()=>{class n{config=d(dr,{optional:!0})??lr;get interpolationMatcher(){return __(this.config)}transpile({value:e,params:t={},translation:r,key:o}){if(cr(e)){let a,s=e;for(;(a=this.interpolationMatcher.exec(s))!==null;){let[l,c]=a;s=s.replace(l,()=>{let m=c.trim(),u=_l(t,m);return Am(u)?u:Am(r[m])?this.transpile({params:t,translation:r,key:o,value:r[m]}):""})}return s}else t&&(Da(e)?e=this.handleObject({value:e,params:t,translation:r,key:o}):Array.isArray(e)&&(e=this.handleArray({value:e,params:t,translation:r,key:o})));return e}handleObject({value:e,params:t={},translation:r,key:o}){let a=e;return Object.keys(t).forEach(s=>{let l=this.transpile({value:_l(a,s),params:_l(t,s),translation:r,key:o});a=d_(a,s,l)}),a}handleArray(r){var o=r,{value:e}=o,t=Be(o,["value"]);return e.map(a=>this.transpile(f({value:a},t)))}static \u0275fac=function(t){return new(t||n)};static \u0275prov=Q({token:n,factory:n.\u0275fac})}return n})();function __(n){let[i,e]=n.interpolation;return new RegExp(`${i}([^${i}${e}]*?)${e}`,"g")}var Vm=new k(""),b_=(()=>{class n{handle(e,t){if(t.missingHandler.logMissingKey&&!t.prodMode){let r=`Missing translation for '${e}'`;console.warn(`%c ${r}`,"font-size: 12px; color: red")}return e}static \u0275fac=function(t){return new(t||n)};static \u0275prov=Q({token:n,factory:n.\u0275fac})}return n})(),Bm=new k(""),v_=(()=>{class n{preSaveTranslation(e){return e}preSaveTranslationKey(e,t){return t}static \u0275fac=function(t){return new(t||n)};static \u0275prov=Q({token:n,factory:n.\u0275fac})}return n})(),jm=new k(""),y_=(()=>{class n{userConfig;constructor(e){this.userConfig=e}getNextLangs(){let e=this.userConfig.fallbackLang;if(!e)throw new Error("When using the default fallback, a fallback language must be provided in the config!");return Array.isArray(e)?e:[e]}static \u0275fac=function(t){return new(t||n)(qe(dr))};static \u0275prov=Q({token:n,factory:n.\u0275fac})}return n})();function io(n){if(!n)return"";let i=n.split("/");return i.pop(),i.join("/")}function ni(n){return n?n.split("/").pop():""}function xl(n,i,e="|"){if(cr(n)){let t=n.split(e),r=t.pop();return r===i?[!0,t.toString()]:[!1,r]}return[!1,""]}function x_(n,i){let[e]=xl(i,"static");return e?!1:!!n.config.reRenderOnLangChange}function w_(n){return n?i=>i:at(1)}function C_(n,i){return Object.keys(n).reduce((e,t)=>(e[`${i}/${t}`]=n[t],e),{})}function zm(n,i){return h_(n)?C_(n.loader,i):void 0}function bl(n){return{scope:io(n)||null,langName:ni(n)}}function Hm(n){let{path:i,inlineLoader:e,mainLoader:t,data:r}=n;if(e){let o=e[i];if(u_(o)===!1)throw`You're using an inline loader but didn't provide a loader for ${i}`;return e[i]().then(a=>a.default?a.default:a)}return t.getTranslation(i,r)}function k_({mainLoader:n,path:i,data:e,fallbackPath:t,inlineLoader:r}){return(t?[i,t]:[i]).map(a=>{let s=Hm({path:a,mainLoader:n,inlineLoader:r,data:e});return Pt(s).pipe(ne(l=>({translation:l,lang:a})))})}var D_;var S_=(()=>{class n{loader;parser;missingHandler;interceptor;fallbackStrategy;langChanges$;translations=new Map;cache=new Map;firstFallbackLang;defaultLang="";availableLangs=[];isResolvedMissingOnce=!1;lang;failedLangs=new Set;events=new P;events$=this.events.asObservable();config;destroyRef=d(fn);constructor(e,t,r,o,a,s){this.loader=e,this.parser=t,this.missingHandler=r,this.interceptor=o,this.fallbackStrategy=s,this.loader||(this.loader=new vl(this.translations)),D_=this,this.config=JSON.parse(JSON.stringify(a)),this.setAvailableLangs(this.config.availableLangs||[]),this.setFallbackLangForMissingTranslation(this.config),this.setDefaultLang(this.config.defaultLang),this.lang=new pn(this.getDefaultLang()),this.langChanges$=this.lang.asObservable(),this.events$.subscribe(l=>{l.type==="translationLoadSuccess"&&l.wasFailure&&this.setActiveLang(l.payload.langName)}),this.destroyRef.onDestroy(()=>{this.lang.complete(),this.events.complete(),this.cache.clear()})}getDefaultLang(){return this.defaultLang}setDefaultLang(e){this.defaultLang=e}getActiveLang(){return this.lang.getValue()}setActiveLang(e){return this.parser.onLangChanged?.(e),this.lang.next(e),this.events.next({type:"langChanged",payload:bl(e)}),this}setAvailableLangs(e){this.availableLangs=e}getAvailableLangs(){return this.availableLangs}load(e,t={}){let r=this.cache.get(e);if(r)return r;let o,a=this._isLangScoped(e),s;a&&(s=io(e));let l={path:e,mainLoader:this.loader,inlineLoader:t.inlineLoader,data:a?{scope:s}:void 0};if(this.useFallbackTranslation(e)){let m=a?`${s}/${this.firstFallbackLang}`:this.firstFallbackLang,u=k_(S(f({},l),{fallbackPath:m}));o=Di(u)}else{let m=Hm(l);o=Pt(m)}let c=o.pipe(um(this.config.failedRetries),st(m=>{if(Array.isArray(m)){m.forEach(u=>{this.handleSuccess(u.lang,u.translation),u.lang!==e&&this.cache.set(u.lang,we({}))});return}this.handleSuccess(e,m)}),$n(m=>(this.config.prodMode||console.error(`Error while trying to load "${e}"`,m),this.handleFailure(e,t))),Zt(1),gl(this.destroyRef));return this.cache.set(e,c),c}translate(e,t={},r=this.getActiveLang()){if(!e)return e;let{scope:o,resolveLang:a}=this.resolveLangAndScope(r);if(Array.isArray(e))return e.map(c=>this.translate(o?`${o}.${c}`:c,t,a));e=o?`${o}.${e}`:e;let s=this.getTranslation(a),l=s[e];return l?this.parser.transpile({value:l,params:t,translation:s,key:e}):this._handleMissingKey(e,l,t)}selectTranslate(e,t,r,o=!1){let a,s=(c,m)=>this.load(c,m).pipe(ne(()=>o?this.translateObject(e,t,c):this.translate(e,t,c)));if(yl(r))return this.langChanges$.pipe(nt(c=>s(c)));if(r=Array.isArray(r)?r[0]:r,Nm(r)){let c=r;r=c.scope,a=zm(c,c.scope)}if(r=r,this.isLang(r)||this.isScopeWithLang(r))return s(r);let l=r;return this.langChanges$.pipe(nt(c=>s(`${l}/${c}`,{inlineLoader:a})))}isScopeWithLang(e){return this.isLang(ni(e))}translateObject(e,t={},r=this.getActiveLang()){if(cr(e)||Array.isArray(e)){let{resolveLang:a,scope:s}=this.resolveLangAndScope(r);if(Array.isArray(e))return e.map(m=>this.translateObject(s?`${s}.${m}`:m,t,a));let l=this.getTranslation(a);e=s?`${s}.${e}`:e;let c=p_(this.getObjectByKey(l,e));return m_(c)?this.translate(e,t,r):this.parser.transpile({value:c,params:t,translation:l,key:e})}let o=[];for(let[a,s]of this.getEntries(e))o.push(this.translateObject(a,s,r));return o}selectTranslateObject(e,t,r){if(cr(e)||Array.isArray(e))return this.selectTranslate(e,t,r,!0);let[[o,a],...s]=this.getEntries(e);return this.selectTranslateObject(o,a,r).pipe(ne(l=>{let c=[l];for(let[m,u]of s)c.push(this.translateObject(m,u,r));return c}))}getTranslation(e){if(e){if(this.isLang(e))return this.translations.get(e)||{};{let{scope:t,resolveLang:r}=this.resolveLangAndScope(e),o=this.translations.get(r)||{};return this.getObjectByKey(o,t)}}return this.translations}selectTranslation(e){let t=this.langChanges$;if(e){let r=ni(e)!==e;this.isLang(e)||r?t=we(e):t=this.langChanges$.pipe(ne(o=>`${e}/${o}`))}return t.pipe(nt(r=>this.load(r).pipe(ne(()=>this.getTranslation(r)))))}setTranslation(e,t=this.getActiveLang(),r={}){let a=f(f({},{merge:!0,emitChange:!0}),r),s=io(t),l=e;if(s){let p=this.getMappedScope(s);l=Rm({[p]:e})}let c=s?ni(t):t,m=f(f({},a.merge&&this.getTranslation(c)),l),u=this.config.flatten.aot?m:Rm(m),h=this.interceptor.preSaveTranslation(u,c);this.translations.set(c,h),a.emitChange&&this.setActiveLang(this.getActiveLang())}setTranslationKey(e,t,r={}){let o=r.lang||this.getActiveLang(),a=this.interceptor.preSaveTranslationKey(e,t,o),s={[e]:a};this.setTranslation(s,o,S(f({},r),{merge:!0}))}setFallbackLangForMissingTranslation({fallbackLang:e}){let t=Array.isArray(e)?e[0]:e;e&&this.useFallbackTranslation(t)&&(this.firstFallbackLang=t)}_handleMissingKey(e,t,r){if(this.config.missingHandler.allowEmpty&&t==="")return"";if(!this.isResolvedMissingOnce&&this.useFallbackTranslation()){this.isResolvedMissingOnce=!0;let o=this.translate(e,r,this.firstFallbackLang);return this.isResolvedMissingOnce=!1,o}return this.missingHandler.handle(e,this.getMissingHandlerData(),r)}_isLangScoped(e){return this.getAvailableLangsIds().indexOf(e)===-1}isLang(e){return this.getAvailableLangsIds().indexOf(e)!==-1}_loadDependencies(e,t){let r=ni(e);return this._isLangScoped(e)&&!this.isLoadedTranslation(r)?Gn([this.load(r),this.load(e,{inlineLoader:t})]):this.load(e,{inlineLoader:t})}_completeScopeWithLang(e){return this._isLangScoped(e)&&!this.isLang(ni(e))?`${e}/${this.getActiveLang()}`:e}_setScopeAlias(e,t){this.config.scopeMapping||(this.config.scopeMapping={}),this.config.scopeMapping[e]=t}isLoadedTranslation(e){return Fm(this.getTranslation(e))}getAvailableLangsIds(){let e=this.getAvailableLangs()[0];return cr(e)?this.getAvailableLangs():this.getAvailableLangs().map(t=>t.id)}getMissingHandlerData(){return S(f({},this.config),{activeLang:this.getActiveLang(),availableLangs:this.availableLangs,defaultLang:this.defaultLang})}useFallbackTranslation(e){return this.config.missingHandler.useFallbackTranslation&&e!==this.firstFallbackLang}handleSuccess(e,t){this.setTranslation(t,e,{emitChange:!1}),this.events.next({wasFailure:!!this.failedLangs.size,type:"translationLoadSuccess",payload:bl(e)}),this.failedLangs.forEach(r=>this.cache.delete(r)),this.failedLangs.clear()}handleFailure(e,t){yl(t.failedCounter)&&(t.failedCounter=0,t.fallbackLangs||(t.fallbackLangs=this.fallbackStrategy.getNextLangs(e)));let r=e.split("/"),a=t.fallbackLangs[t.failedCounter];if(this.failedLangs.add(e),this.cache.has(a))return this.handleSuccess(a,this.getTranslation(a)),Ft;let s=a===r[r.length-1];if(!a||s){let c="Unable to load translation and all the fallback languages";throw r.length>1&&(c+=", did you misspelled the scope name?"),new Error(c)}let l=a;return r.length>1&&(r[r.length-1]=a,l=r.join("/")),t.failedCounter++,this.events.next({type:"translationLoadFailure",payload:bl(e)}),this.load(l,t)}getMappedScope(e){let{scopeMapping:t={},scopes:r={keepCasing:!1}}=this.config;return t[e]||(r.keepCasing?e:Pm(e))}resolveLangAndScope(e){let t=e,r;if(this._isLangScoped(e)){let o=ni(e),a=this.isLang(o);t=a?o:this.getActiveLang(),r=this.getMappedScope(a?io(e):e)}return{scope:r,resolveLang:t}}getObjectByKey(e,t){let r={},o=`${t}.`;for(let a in e)a.startsWith(o)&&(r[a.replace(o,"")]=e[a]);return r}getEntries(e){return e instanceof Map?e.entries():Object.entries(e)}static \u0275fac=function(t){return new(t||n)(qe(Om,8),qe(Lm),qe(Vm),qe(Bm),qe(dr),qe(jm))};static \u0275prov=Q({token:n,factory:n.\u0275fac,providedIn:"root"})}return n})(),E_=(()=>{class n{html;static \u0275fac=function(t){return new(t||n)};static \u0275cmp=j({type:n,selectors:[["ng-component"]],inputs:{html:"html"},decls:1,vars:1,consts:[[1,"transloco-loader-template",3,"innerHTML"]],template:function(t,r){t&1&&ct(0,"div",0),t&2&&$e("innerHTML",r.html,gm)},encapsulation:2})}return n})(),wl=class{view;vcr;constructor(i,e){this.view=i,this.vcr=e}attachView(){if(this.view instanceof Fe)this.vcr.createEmbeddedView(this.view);else if(cr(this.view)){let i=this.vcr.createComponent(E_);i.instance.html=this.view,i.hostView.detectChanges()}else this.vcr.createComponent(this.view)}detachView(){this.vcr.clear()}},M_=new k(""),T_=new k(""),I_=new k(""),Cl=class{initialized=!1;resolve({inline:i,provider:e,active:t}){let r=t;if(this.initialized)return r=t,r;if(e){let[,o]=xl(e,"static");r=o}if(i){let[,o]=xl(i,"static");r=o}return this.initialized=!0,r}resolveLangBasedOnScope(i){return io(i)?ni(i):i}resolveLangPath(i,e){return e?`${e}/${i}`:i}},kl=class{service;constructor(i){this.service=i}resolve(i){let{inline:e,provider:t}=i;if(e)return e;if(t){if(Nm(t)){let{scope:r,alias:o=this.service.config.scopes.keepCasing?r:Pm(r)}=t;return this.service._setScopeAlias(r,o),r}return t}}},ak=(()=>{class n{destroyRef=d(fn);service=d(S_);tpl=d(Fe,{optional:!0});providerLang=d(M_,{optional:!0});providerScope=d(I_,{optional:!0});providedLoadingTpl=d(T_,{optional:!0});cdr=d(_e);host=d(F);vcr=d(Qe);renderer=d(be);view;memo=new Map;key;params={};inlineScope;inlineRead;prefix;inlineLang;inlineTpl;currentLang;loaderTplHandler;initialized=!1;path;langResolver=new Cl;scopeResolver=new kl(this.service);strategy=this.tpl===null?"attribute":"structural";static ngTemplateContextGuard(e,t){return!0}ngOnInit(){let e=x_(this.service,this.providerLang||this.inlineLang);if(this.service.langChanges$.pipe(nt(t=>{let r=this.langResolver.resolve({inline:this.inlineLang,provider:this.providerLang,active:t});return Array.isArray(this.providerScope)?Di(this.providerScope.map(o=>this.resolveScope(r,o))):this.resolveScope(r,this.providerScope)}),w_(e),gl(this.destroyRef)).subscribe(()=>{this.currentLang=this.langResolver.resolveLangBasedOnScope(this.path),this.strategy==="attribute"?this.attributeStrategy():this.structuralStrategy(this.currentLang,this.prefix||this.inlineRead),this.cdr.markForCheck(),this.initialized=!0}),!this.initialized){let t=this.resolveLoadingContent();t&&(this.loaderTplHandler=new wl(t,this.vcr),this.loaderTplHandler.attachView())}}ngOnChanges(e){this.strategy==="attribute"&&Object.keys(e).some(r=>!e[r].firstChange)&&this.attributeStrategy()}attributeStrategy(){this.detachLoader(),this.renderer.setProperty(this.host.nativeElement,"innerText",this.service.translate(this.key,this.params,this.currentLang))}structuralStrategy(e,t){this.memo.clear();let r=this.getTranslateFn(e,t);this.view?(this.view.context.$implicit=r,this.view.context.currentLang=this.currentLang):(this.detachLoader(),this.view=this.vcr.createEmbeddedView(this.tpl,{$implicit:r,currentLang:this.currentLang}))}getTranslateFn(e,t){return(r,o)=>{let a=t?`${t}.${r}`:r,s=o?`${a}${JSON.stringify(o)}`:a;return this.memo.has(s)||this.memo.set(s,this.service.translate(a,o,e)),this.memo.get(s)}}resolveLoadingContent(){return this.inlineTpl||this.providedLoadingTpl}ngOnDestroy(){this.memo.clear()}detachLoader(){this.loaderTplHandler?.detachView()}resolveScope(e,t){let r=this.scopeResolver.resolve({inline:this.inlineScope,provider:t});this.path=this.langResolver.resolveLangPath(e,r);let o=zm(t,r);return this.service._loadDependencies(this.path,o)}static \u0275fac=function(t){return new(t||n)};static \u0275dir=x({type:n,selectors:[["","transloco",""]],inputs:{key:[0,"transloco","key"],params:[0,"translocoParams","params"],inlineScope:[0,"translocoScope","inlineScope"],inlineRead:[0,"translocoRead","inlineRead"],prefix:[0,"translocoPrefix","prefix"],inlineLang:[0,"translocoLang","inlineLang"],inlineTpl:[0,"translocoLoadingTpl","inlineTpl"]},features:[ke]})}return n})();var Um=(()=>{class n{static \u0275fac=function(t){return new(t||n)};static \u0275mod=L({type:n});static \u0275inj=N({})}return n})();function sk(n){let i=[O_(g_),P_(b_),N_(v_),F_(y_)];return n.config&&i.push(A_(n.config)),n.loader&&i.push(R_(n.loader)),i}function A_(n){return Ei([{provide:dr,useValue:f_(n)}])}function R_(n){return Ei([{provide:Om,useClass:n}])}function O_(n){return Ei([{provide:Lm,useClass:n,deps:[dr]}])}function F_(n){return Ei([{provide:jm,useClass:n,deps:[dr]}])}function P_(n){return Ei([{provide:Vm,useClass:n}])}function N_(n){return Ei([{provide:Bm,useClass:n}])}function mr(n,i){if(!!!n)throw new Error(i)}function Wm(n){return typeof n=="object"&&n!==null}function Sa(n,i){let e=/\r\n|[\n\r]/g,t=1,r=i+1,o;for(;(o=e.exec(n.body))&&o.index<i;)t++,r=i+1-(o.index+o[0].length);return{line:t,column:r}}function Dl(n){if(n.length<2)return n.map(({source:t,start:r})=>Sa(t,r));let i=new Map;n.forEach(({source:t,start:r},o)=>{let a=i.get(t);a===void 0&&(a=[],i.set(t,a)),a.push({position:r,index:o})});let e=new Array(n.length);for(let[t,r]of i){let o=/\r\n|[\n\r]/g,a=o.exec(t.body),s=1,l=0;r.sort((c,m)=>c.position-m.position);for(let{position:c,index:m}of r){for(;a!==null&&a.index<c;)l=a.index+a[0].length,s++,a=o.exec(t.body);e[m]={line:s,column:c+1-l}}}return e}function Sl(n){return Ea(n.source,Sa(n.source,n.start))}function Ea(n,i){let e=n.locationOffset.column-1,t="".padStart(e)+n.body,r=i.line-1,o=n.locationOffset.line-1,a=i.line+o,s=i.line===1?e:0,l=i.column+s,c=`${n.name}:${a}:${l}
`,m=t.split(/\r\n|[\n\r]/g),u=m[r];if(u.length>120){let h=Math.floor(l/80),p=l%80,g=[];for(let b=0;b<u.length;b+=80)g.push(u.slice(b,b+80));return c+qm([[`${a} |`,g[0]],...g.slice(1,h+1).map(b=>["|",b]),["|","^".padStart(p)],["|",g[h+1]]])}return c+qm([[`${a-1} |`,m[r-1]],[`${a} |`,u],["|","^".padStart(l)],[`${a+1} |`,m[r+1]]])}function qm(n){let i=n.filter(([t,r])=>r!==void 0),e=Math.max(...i.map(([t])=>t.length));return i.map(([t,r])=>t.padStart(e)+(r?" "+r:"")).join(`
`)}function L_(n){let i=n[0];return i==null||"kind"in i||"length"in i?{nodes:i,source:n[1],positions:n[2],path:n[3],originalError:n[4],extensions:n[5]}:i}var Ma=class n extends Error{constructor(i,...e){var t,r,o;let{nodes:a,source:s,positions:l,path:c,originalError:m,extensions:u}=L_(e);super(i),this.name="GraphQLError",this.path=c??void 0,this.originalError=m??void 0,this.nodes=Gm(Array.isArray(a)?a:a?[a]:void 0);let h=Gm((t=this.nodes)===null||t===void 0?void 0:t.map(g=>g.loc).filter(g=>g!=null));this.source=s??(h==null||(r=h[0])===null||r===void 0?void 0:r.source),this.positions=l??h?.map(g=>g.start),this.locations=l&&s?Dl(l.map(g=>({source:s,start:g}))):h&&Dl(h);let p=Wm(m?.extensions)?m?.extensions:void 0;this.extensions=(o=u??p)!==null&&o!==void 0?o:Object.create(null),Object.defineProperties(this,{message:{writable:!0,enumerable:!0},name:{enumerable:!1},nodes:{enumerable:!1},source:{enumerable:!1},positions:{enumerable:!1},originalError:{enumerable:!1}}),m!=null&&m.stack?Object.defineProperty(this,"stack",{value:m.stack,writable:!0,configurable:!0}):Error.captureStackTrace?Error.captureStackTrace(this,n):Object.defineProperty(this,"stack",{value:Error().stack,writable:!0,configurable:!0})}get[Symbol.toStringTag](){return"GraphQLError"}toString(){let i=this.message;if(this.nodes)for(let e of this.nodes)e.loc&&(i+=`

`+Sl(e.loc));else if(this.source&&this.locations)for(let e of this.locations)i+=`

`+Ea(this.source,e);return i}toJSON(){let i={message:this.message};return this.locations!=null&&(i.locations=this.locations),this.path!=null&&(i.path=this.path),this.extensions!=null&&Object.keys(this.extensions).length>0&&(i.extensions=this.extensions),i}};function Gm(n){return n===void 0||n.length===0?void 0:n}function Ge(n,i,e){return new Ma(`Syntax Error: ${e}`,{source:n,positions:[i]})}var ur=class{constructor(i,e,t){this.start=i.start,this.end=e.end,this.startToken=i,this.endToken=e,this.source=t}get[Symbol.toStringTag](){return"Location"}toJSON(){return{start:this.start,end:this.end}}},Ti=class{constructor(i,e,t,r,o,a){this.kind=i,this.start=e,this.end=t,this.line=r,this.column=o,this.value=a,this.prev=null,this.next=null}get[Symbol.toStringTag](){return"Token"}toJSON(){return{kind:this.kind,value:this.value,line:this.line,column:this.column}}},ro={Name:[],Document:["definitions"],OperationDefinition:["description","name","variableDefinitions","directives","selectionSet"],VariableDefinition:["description","variable","type","defaultValue","directives"],Variable:["name"],SelectionSet:["selections"],Field:["alias","name","arguments","directives","selectionSet"],Argument:["name","value"],FragmentSpread:["name","directives"],InlineFragment:["typeCondition","directives","selectionSet"],FragmentDefinition:["description","name","variableDefinitions","typeCondition","directives","selectionSet"],IntValue:[],FloatValue:[],StringValue:[],BooleanValue:[],NullValue:[],EnumValue:[],ListValue:["values"],ObjectValue:["fields"],ObjectField:["name","value"],Directive:["name","arguments"],NamedType:["name"],ListType:["type"],NonNullType:["type"],SchemaDefinition:["description","directives","operationTypes"],OperationTypeDefinition:["type"],ScalarTypeDefinition:["description","name","directives"],ObjectTypeDefinition:["description","name","interfaces","directives","fields"],FieldDefinition:["description","name","arguments","type","directives"],InputValueDefinition:["description","name","type","defaultValue","directives"],InterfaceTypeDefinition:["description","name","interfaces","directives","fields"],UnionTypeDefinition:["description","name","directives","types"],EnumTypeDefinition:["description","name","directives","values"],EnumValueDefinition:["description","name","directives"],InputObjectTypeDefinition:["description","name","directives","fields"],DirectiveDefinition:["description","name","arguments","directives","locations"],SchemaExtension:["directives","operationTypes"],DirectiveExtension:["name","directives"],ScalarTypeExtension:["name","directives"],ObjectTypeExtension:["name","interfaces","directives","fields"],InterfaceTypeExtension:["name","interfaces","directives","fields"],UnionTypeExtension:["name","directives","types"],EnumTypeExtension:["name","directives","values"],InputObjectTypeExtension:["name","directives","fields"],TypeCoordinate:["name"],MemberCoordinate:["name","memberName"],ArgumentCoordinate:["name","fieldName","argumentName"],DirectiveCoordinate:["name"],DirectiveArgumentCoordinate:["name","argumentName"]},V_=new Set(Object.keys(ro));function El(n){let i=n?.kind;return typeof i=="string"&&V_.has(i)}var yt=(function(n){return n.QUERY="query",n.MUTATION="mutation",n.SUBSCRIPTION="subscription",n})(yt||{});var Ta=(function(n){return n.QUERY="QUERY",n.MUTATION="MUTATION",n.SUBSCRIPTION="SUBSCRIPTION",n.FIELD="FIELD",n.FRAGMENT_DEFINITION="FRAGMENT_DEFINITION",n.FRAGMENT_SPREAD="FRAGMENT_SPREAD",n.INLINE_FRAGMENT="INLINE_FRAGMENT",n.VARIABLE_DEFINITION="VARIABLE_DEFINITION",n.SCHEMA="SCHEMA",n.SCALAR="SCALAR",n.OBJECT="OBJECT",n.FIELD_DEFINITION="FIELD_DEFINITION",n.ARGUMENT_DEFINITION="ARGUMENT_DEFINITION",n.INTERFACE="INTERFACE",n.UNION="UNION",n.ENUM="ENUM",n.ENUM_VALUE="ENUM_VALUE",n.INPUT_OBJECT="INPUT_OBJECT",n.INPUT_FIELD_DEFINITION="INPUT_FIELD_DEFINITION",n.DIRECTIVE_DEFINITION="DIRECTIVE_DEFINITION",n})(Ta||{});var w=(function(n){return n.NAME="Name",n.DOCUMENT="Document",n.OPERATION_DEFINITION="OperationDefinition",n.VARIABLE_DEFINITION="VariableDefinition",n.SELECTION_SET="SelectionSet",n.FIELD="Field",n.ARGUMENT="Argument",n.FRAGMENT_SPREAD="FragmentSpread",n.INLINE_FRAGMENT="InlineFragment",n.FRAGMENT_DEFINITION="FragmentDefinition",n.VARIABLE="Variable",n.INT="IntValue",n.FLOAT="FloatValue",n.STRING="StringValue",n.BOOLEAN="BooleanValue",n.NULL="NullValue",n.ENUM="EnumValue",n.LIST="ListValue",n.OBJECT="ObjectValue",n.OBJECT_FIELD="ObjectField",n.DIRECTIVE="Directive",n.NAMED_TYPE="NamedType",n.LIST_TYPE="ListType",n.NON_NULL_TYPE="NonNullType",n.SCHEMA_DEFINITION="SchemaDefinition",n.OPERATION_TYPE_DEFINITION="OperationTypeDefinition",n.SCALAR_TYPE_DEFINITION="ScalarTypeDefinition",n.OBJECT_TYPE_DEFINITION="ObjectTypeDefinition",n.FIELD_DEFINITION="FieldDefinition",n.INPUT_VALUE_DEFINITION="InputValueDefinition",n.INTERFACE_TYPE_DEFINITION="InterfaceTypeDefinition",n.UNION_TYPE_DEFINITION="UnionTypeDefinition",n.ENUM_TYPE_DEFINITION="EnumTypeDefinition",n.ENUM_VALUE_DEFINITION="EnumValueDefinition",n.INPUT_OBJECT_TYPE_DEFINITION="InputObjectTypeDefinition",n.DIRECTIVE_DEFINITION="DirectiveDefinition",n.SCHEMA_EXTENSION="SchemaExtension",n.DIRECTIVE_EXTENSION="DirectiveExtension",n.SCALAR_TYPE_EXTENSION="ScalarTypeExtension",n.OBJECT_TYPE_EXTENSION="ObjectTypeExtension",n.INTERFACE_TYPE_EXTENSION="InterfaceTypeExtension",n.UNION_TYPE_EXTENSION="UnionTypeExtension",n.ENUM_TYPE_EXTENSION="EnumTypeExtension",n.INPUT_OBJECT_TYPE_EXTENSION="InputObjectTypeExtension",n.TYPE_COORDINATE="TypeCoordinate",n.MEMBER_COORDINATE="MemberCoordinate",n.ARGUMENT_COORDINATE="ArgumentCoordinate",n.DIRECTIVE_COORDINATE="DirectiveCoordinate",n.DIRECTIVE_ARGUMENT_COORDINATE="DirectiveArgumentCoordinate",n})(w||{});function Ia(n){return n===9||n===32}function hr(n){return n>=48&&n<=57}function Qm(n){return n>=97&&n<=122||n>=65&&n<=90}function Ml(n){return Qm(n)||n===95}function $m(n){return Qm(n)||hr(n)||n===95}function Km(n){var i;let e=Number.MAX_SAFE_INTEGER,t=null,r=-1;for(let a=0;a<n.length;++a){var o;let s=n[a],l=B_(s);l!==s.length&&(t=(o=t)!==null&&o!==void 0?o:a,r=a,a!==0&&l<e&&(e=l))}return n.map((a,s)=>s===0?a:a.slice(e)).slice((i=t)!==null&&i!==void 0?i:0,r+1)}function B_(n){let i=0;for(;i<n.length&&Ia(n.charCodeAt(i));)++i;return i}function Ym(n,i){let e=n.replace(/"""/g,'\\"""'),t=e.split(/\r\n|[\n\r]/g),r=t.length===1,o=t.length>1&&t.slice(1).every(p=>p.length===0||Ia(p.charCodeAt(0))),a=e.endsWith('\\"""'),s=n.endsWith('"')&&!a,l=n.endsWith("\\"),c=s||l,m=!(i!=null&&i.minimize)&&(!r||n.length>70||c||o||a),u="",h=r&&Ia(n.charCodeAt(0));return(m&&!h||o)&&(u+=`
`),u+=e,(m||c)&&(u+=`
`),'"""'+u+'"""'}var y=(function(n){return n.SOF="<SOF>",n.EOF="<EOF>",n.BANG="!",n.DOLLAR="$",n.AMP="&",n.PAREN_L="(",n.PAREN_R=")",n.DOT=".",n.SPREAD="...",n.COLON=":",n.EQUALS="=",n.AT="@",n.BRACKET_L="[",n.BRACKET_R="]",n.BRACE_L="{",n.PIPE="|",n.BRACE_R="}",n.NAME="Name",n.INT="Int",n.FLOAT="Float",n.STRING="String",n.BLOCK_STRING="BlockString",n.COMMENT="Comment",n})(y||{});var ao=class{constructor(i){let e=new Ti(y.SOF,0,0,0,0);this.source=i,this.lastToken=e,this.token=e,this.line=1,this.lineStart=0,this._maxComments=void 0,this._commentCount=0}get[Symbol.toStringTag](){return"Lexer"}advance(){return this.lastToken=this.token,this.token=this.lookahead()}lookahead(){let i=this.token;if(i.kind!==y.EOF)do if(i.next)i=i.next;else{let e=j_(this,i.end);i.next=e,e.prev=i,i=e}while(i.kind===y.COMMENT);return i}};function Zm(n){return n===y.BANG||n===y.DOLLAR||n===y.AMP||n===y.PAREN_L||n===y.PAREN_R||n===y.DOT||n===y.SPREAD||n===y.COLON||n===y.EQUALS||n===y.AT||n===y.BRACKET_L||n===y.BRACKET_R||n===y.BRACE_L||n===y.PIPE||n===y.BRACE_R}function pr(n){return n>=0&&n<=55295||n>=57344&&n<=1114111}function Aa(n,i){return Jm(n.charCodeAt(i))&&eu(n.charCodeAt(i+1))}function Jm(n){return n>=55296&&n<=56319}function eu(n){return n>=56320&&n<=57343}function Ii(n,i){let e=n.source.body.codePointAt(i);if(e===void 0)return y.EOF;if(e>=32&&e<=126){let t=String.fromCodePoint(e);return t==='"'?`'"'`:`"${t}"`}return"U+"+e.toString(16).toUpperCase().padStart(4,"0")}function it(n,i,e,t,r){let o=n.line,a=1+e-n.lineStart;return new Ti(i,e,t,o,a,r)}function j_(n,i){let e=n.source.body,t=e.length,r=i;for(;r<t;){let o=e.charCodeAt(r);switch(o){case 65279:case 9:case 32:case 44:++r;continue;case 10:++r,++n.line,n.lineStart=r;continue;case 13:e.charCodeAt(r+1)===10?r+=2:++r,++n.line,n.lineStart=r;continue;case 35:return z_(n,r);case 33:return it(n,y.BANG,r,r+1);case 36:return it(n,y.DOLLAR,r,r+1);case 38:return it(n,y.AMP,r,r+1);case 40:return it(n,y.PAREN_L,r,r+1);case 41:return it(n,y.PAREN_R,r,r+1);case 46:if(e.charCodeAt(r+1)===46&&e.charCodeAt(r+2)===46)return it(n,y.SPREAD,r,r+3);break;case 58:return it(n,y.COLON,r,r+1);case 61:return it(n,y.EQUALS,r,r+1);case 64:return it(n,y.AT,r,r+1);case 91:return it(n,y.BRACKET_L,r,r+1);case 93:return it(n,y.BRACKET_R,r,r+1);case 123:return it(n,y.BRACE_L,r,r+1);case 124:return it(n,y.PIPE,r,r+1);case 125:return it(n,y.BRACE_R,r,r+1);case 34:return e.charCodeAt(r+1)===34&&e.charCodeAt(r+2)===34?Q_(n,r):U_(n,r)}if(hr(o)||o===45)return H_(n,r,o);if(Ml(o))return $_(n,r);throw Ge(n.source,r,o===39?`Unexpected single quote character ('), did you mean to use a double quote (")?`:pr(o)||Aa(e,r)?`Unexpected character: ${Ii(n,r)}.`:`Invalid character: ${Ii(n,r)}.`)}return it(n,y.EOF,t,t)}function z_(n,i){let e=n._maxComments;if(e!==void 0){let a=n._commentCount+1;if(a>e)throw Ge(n.source,i,`Document contains more than ${e} comments. Parsing aborted.`);n._commentCount=a}let t=n.source.body,r=t.length,o=i+1;for(;o<r;){let a=t.charCodeAt(o);if(a===10||a===13)break;if(pr(a))++o;else if(Aa(t,o))o+=2;else break}return it(n,y.COMMENT,i,o,t.slice(i+1,o))}function H_(n,i,e){let t=n.source.body,r=i,o=e,a=!1;if(o===45&&(o=t.charCodeAt(++r)),o===48){if(o=t.charCodeAt(++r),hr(o))throw Ge(n.source,r,`Invalid number, unexpected digit after 0: ${Ii(n,r)}.`)}else r=Tl(n,r,o),o=t.charCodeAt(r);if(o===46&&(a=!0,o=t.charCodeAt(++r),r=Tl(n,r,o),o=t.charCodeAt(r)),(o===69||o===101)&&(a=!0,o=t.charCodeAt(++r),(o===43||o===45)&&(o=t.charCodeAt(++r)),r=Tl(n,r,o),o=t.charCodeAt(r)),o===46||Ml(o))throw Ge(n.source,r,`Invalid number, expected digit but got: ${Ii(n,r)}.`);return it(n,a?y.FLOAT:y.INT,i,r,t.slice(i,r))}function Tl(n,i,e){if(!hr(e))throw Ge(n.source,i,`Invalid number, expected digit but got: ${Ii(n,i)}.`);let t=n.source.body,r=i+1;for(;hr(t.charCodeAt(r));)++r;return r}function U_(n,i){let e=n.source.body,t=e.length,r=i+1,o=r,a="";for(;r<t;){let s=e.charCodeAt(r);if(s===34)return a+=e.slice(o,r),it(n,y.STRING,i,r+1,a);if(s===92){a+=e.slice(o,r);let l=e.charCodeAt(r+1)===117?e.charCodeAt(r+2)===123?W_(n,r):q_(n,r):G_(n,r);a+=l.value,r+=l.size,o=r;continue}if(s===10||s===13)break;if(pr(s))++r;else if(Aa(e,r))r+=2;else throw Ge(n.source,r,`Invalid character within String: ${Ii(n,r)}.`)}throw Ge(n.source,r,"Unterminated string.")}function W_(n,i){let e=n.source.body,t=0,r=3;for(;r<12;){let o=e.charCodeAt(i+r++);if(o===125){if(r<5||!pr(t))break;return{value:String.fromCodePoint(t),size:r}}if(t=t<<4|oo(o),t<0)break}throw Ge(n.source,i,`Invalid Unicode escape sequence: "${e.slice(i,i+r)}".`)}function q_(n,i){let e=n.source.body,t=Xm(e,i+2);if(pr(t))return{value:String.fromCodePoint(t),size:6};if(Jm(t)&&e.charCodeAt(i+6)===92&&e.charCodeAt(i+7)===117){let r=Xm(e,i+8);if(eu(r))return{value:String.fromCodePoint(t,r),size:12}}throw Ge(n.source,i,`Invalid Unicode escape sequence: "${e.slice(i,i+6)}".`)}function Xm(n,i){return oo(n.charCodeAt(i))<<12|oo(n.charCodeAt(i+1))<<8|oo(n.charCodeAt(i+2))<<4|oo(n.charCodeAt(i+3))}function oo(n){return n>=48&&n<=57?n-48:n>=65&&n<=70?n-55:n>=97&&n<=102?n-87:-1}function G_(n,i){let e=n.source.body;switch(e.charCodeAt(i+1)){case 34:return{value:'"',size:2};case 92:return{value:"\\",size:2};case 47:return{value:"/",size:2};case 98:return{value:"\b",size:2};case 102:return{value:"\f",size:2};case 110:return{value:`
`,size:2};case 114:return{value:"\r",size:2};case 116:return{value:"	",size:2}}throw Ge(n.source,i,`Invalid character escape sequence: "${e.slice(i,i+2)}".`)}function Q_(n,i){let e=n.source.body,t=e.length,r=n.lineStart,o=i+3,a=o,s="",l=[];for(;o<t;){let c=e.charCodeAt(o);if(c===34&&e.charCodeAt(o+1)===34&&e.charCodeAt(o+2)===34){s+=e.slice(a,o),l.push(s);let m=it(n,y.BLOCK_STRING,i,o+3,Km(l).join(`
`));return n.line+=l.length-1,n.lineStart=r,m}if(c===92&&e.charCodeAt(o+1)===34&&e.charCodeAt(o+2)===34&&e.charCodeAt(o+3)===34){s+=e.slice(a,o),a=o+1,o+=4;continue}if(c===10||c===13){s+=e.slice(a,o),l.push(s),c===13&&e.charCodeAt(o+1)===10?o+=2:++o,s="",a=o,r=o;continue}if(pr(c))++o;else if(Aa(e,o))o+=2;else throw Ge(n.source,o,`Invalid character within String: ${Ii(n,o)}.`)}throw Ge(n.source,o,"Unterminated string.")}function $_(n,i){let e=n.source.body,t=e.length,r=i+1;for(;r<t;){let o=e.charCodeAt(r);if($m(o))++r;else break}return it(n,y.NAME,i,r,e.slice(i,r))}function ii(n){return Ra(n,[])}function Ra(n,i){switch(typeof n){case"string":return JSON.stringify(n);case"function":return n.name?`[function ${n.name}]`:"[function]";case"object":return K_(n,i);default:return String(n)}}function K_(n,i){if(n===null)return"null";if(i.includes(n))return"[Circular]";let e=[...i,n];if(Y_(n)){let t=n.toJSON();if(t!==n)return typeof t=="string"?t:Ra(t,e)}else if(Array.isArray(n))return Z_(n,e);return X_(n,e)}function Y_(n){return typeof n.toJSON=="function"}function X_(n,i){let e=Object.entries(n);return e.length===0?"{}":i.length>2?"["+J_(n)+"]":"{ "+e.map(([r,o])=>r+": "+Ra(o,i)).join(", ")+" }"}function Z_(n,i){if(n.length===0)return"[]";if(i.length>2)return"[Array]";let e=Math.min(10,n.length),t=n.length-e,r=[];for(let o=0;o<e;++o)r.push(Ra(n[o],i));return t===1?r.push("... 1 more item"):t>1&&r.push(`... ${t} more items`),"["+r.join(", ")+"]"}function J_(n){let i=Object.prototype.toString.call(n).replace(/^\[object /,"").replace(/]$/,"");if(i==="Object"&&typeof n.constructor=="function"){let e=n.constructor.name;if(typeof e=="string"&&e!=="")return e}return i}var eb=globalThis.process&&!0,tu=eb?function(i,e){return i instanceof e}:function(i,e){if(i instanceof e)return!0;if(typeof i=="object"&&i!==null){var t;let r=e.prototype[Symbol.toStringTag],o=Symbol.toStringTag in i?i[Symbol.toStringTag]:(t=i.constructor)===null||t===void 0?void 0:t.name;if(r===o){let a=ii(i);throw new Error(`Cannot use ${r} "${a}" from another module or realm.

Ensure that there is only one instance of "graphql" in the node_modules
directory. If different versions of "graphql" are the dependencies of other
relied on modules, use "resolutions" to ensure only one version is installed.

https://yarnpkg.com/en/docs/selective-version-resolutions

Duplicate "graphql" modules cannot be used at the same time since different
versions may have different capabilities and behavior. The data from one
version used in the function from another could produce confusing and
spurious results.`)}}return!1};var fr=class{constructor(i,e="GraphQL request",t={line:1,column:1}){typeof i=="string"||mr(!1,`Body must be a string. Received: ${ii(i)}.`),this.body=i,this.name=e,this.locationOffset=t,this.locationOffset.line>0||mr(!1,"line in locationOffset is 1-indexed and must be positive."),this.locationOffset.column>0||mr(!1,"column in locationOffset is 1-indexed and must be positive.")}get[Symbol.toStringTag](){return"Source"}};function nu(n){return tu(n,fr)}function Fa(n,i){let e=new Il(n,i),t=e.parseDocument();return Object.defineProperty(t,"tokenCount",{enumerable:!1,value:e.tokenCount}),t}var Il=class{constructor(i,e={}){let a=e,{lexer:t}=a,r=Be(a,["lexer"]);if(t)this._lexer=t;else{let s=nu(i)?i:new fr(i);this._lexer=new ao(s)}this._options=r,this._tokenCounter=0,this._lexer._maxComments=e?.maxComments,this._lexer._commentCount=0;let o=e?.maxSourceLength;if(o!==void 0&&this._lexer.source.body.length>o)throw Ge(this._lexer.source,o,`Source contains more than ${o} UTF-16 code units. Parsing aborted.`)}get tokenCount(){return this._tokenCounter}parseName(){let i=this.expectToken(y.NAME);return this.node(i,{kind:w.NAME,value:i.value})}parseDocument(){return this.node(this._lexer.token,{kind:w.DOCUMENT,definitions:this.many(y.SOF,this.parseDefinition,y.EOF)})}parseDefinition(){if(this.peek(y.BRACE_L))return this.parseOperationDefinition();let i=this.peekDescription(),e=i?this._lexer.lookahead():this._lexer.token;if(i&&e.kind===y.BRACE_L)throw Ge(this._lexer.source,this._lexer.token.start,"Unexpected description, descriptions are not supported on shorthand queries.");if(e.kind===y.NAME){switch(e.value){case"schema":return this.parseSchemaDefinition();case"scalar":return this.parseScalarTypeDefinition();case"type":return this.parseObjectTypeDefinition();case"interface":return this.parseInterfaceTypeDefinition();case"union":return this.parseUnionTypeDefinition();case"enum":return this.parseEnumTypeDefinition();case"input":return this.parseInputObjectTypeDefinition();case"directive":return this.parseDirectiveDefinition()}switch(e.value){case"query":case"mutation":case"subscription":return this.parseOperationDefinition();case"fragment":return this.parseFragmentDefinition()}if(i)throw Ge(this._lexer.source,this._lexer.token.start,"Unexpected description, only GraphQL definitions support descriptions.");if(e.value==="extend")return this.parseTypeSystemExtension()}throw this.unexpected(e)}parseOperationDefinition(){let i=this._lexer.token;if(this.peek(y.BRACE_L))return this.node(i,{kind:w.OPERATION_DEFINITION,operation:yt.QUERY,description:void 0,name:void 0,variableDefinitions:[],directives:[],selectionSet:this.parseSelectionSet()});let e=this.parseDescription(),t=this.parseOperationType(),r;return this.peek(y.NAME)&&(r=this.parseName()),this.node(i,{kind:w.OPERATION_DEFINITION,operation:t,description:e,name:r,variableDefinitions:this.parseVariableDefinitions(),directives:this.parseDirectives(!1),selectionSet:this.parseSelectionSet()})}parseOperationType(){let i=this.expectToken(y.NAME);switch(i.value){case"query":return yt.QUERY;case"mutation":return yt.MUTATION;case"subscription":return yt.SUBSCRIPTION}throw this.unexpected(i)}parseVariableDefinitions(){return this.optionalMany(y.PAREN_L,this.parseVariableDefinition,y.PAREN_R)}parseVariableDefinition(){return this.node(this._lexer.token,{kind:w.VARIABLE_DEFINITION,description:this.parseDescription(),variable:this.parseVariable(),type:(this.expectToken(y.COLON),this.parseTypeReference()),defaultValue:this.expectOptionalToken(y.EQUALS)?this.parseConstValueLiteral():void 0,directives:this.parseConstDirectives()})}parseVariable(){let i=this._lexer.token;return this.expectToken(y.DOLLAR),this.node(i,{kind:w.VARIABLE,name:this.parseName()})}parseSelectionSet(){return this.node(this._lexer.token,{kind:w.SELECTION_SET,selections:this.many(y.BRACE_L,this.parseSelection,y.BRACE_R)})}parseSelection(){return this.peek(y.SPREAD)?this.parseFragment():this.parseField()}parseField(){let i=this._lexer.token,e=this.parseName(),t,r;return this.expectOptionalToken(y.COLON)?(t=e,r=this.parseName()):r=e,this.node(i,{kind:w.FIELD,alias:t,name:r,arguments:this.parseArguments(!1),directives:this.parseDirectives(!1),selectionSet:this.peek(y.BRACE_L)?this.parseSelectionSet():void 0})}parseArguments(i){let e=i?this.parseConstArgument:this.parseArgument;return this.optionalMany(y.PAREN_L,e,y.PAREN_R)}parseArgument(i=!1){let e=this._lexer.token,t=this.parseName();return this.expectToken(y.COLON),this.node(e,{kind:w.ARGUMENT,name:t,value:this.parseValueLiteral(i)})}parseConstArgument(){return this.parseArgument(!0)}parseFragment(){let i=this._lexer.token;this.expectToken(y.SPREAD);let e=this.expectOptionalKeyword("on");return!e&&this.peek(y.NAME)?this.node(i,{kind:w.FRAGMENT_SPREAD,name:this.parseFragmentName(),directives:this.parseDirectives(!1)}):this.node(i,{kind:w.INLINE_FRAGMENT,typeCondition:e?this.parseNamedType():void 0,directives:this.parseDirectives(!1),selectionSet:this.parseSelectionSet()})}parseFragmentDefinition(){let i=this._lexer.token,e=this.parseDescription();return this.expectKeyword("fragment"),this._options.allowLegacyFragmentVariables===!0?this.node(i,{kind:w.FRAGMENT_DEFINITION,description:e,name:this.parseFragmentName(),variableDefinitions:this.parseVariableDefinitions(),typeCondition:(this.expectKeyword("on"),this.parseNamedType()),directives:this.parseDirectives(!1),selectionSet:this.parseSelectionSet()}):this.node(i,{kind:w.FRAGMENT_DEFINITION,description:e,name:this.parseFragmentName(),typeCondition:(this.expectKeyword("on"),this.parseNamedType()),directives:this.parseDirectives(!1),selectionSet:this.parseSelectionSet()})}parseFragmentName(){if(this._lexer.token.value==="on")throw this.unexpected();return this.parseName()}parseValueLiteral(i){let e=this._lexer.token;switch(e.kind){case y.BRACKET_L:return this.parseList(i);case y.BRACE_L:return this.parseObject(i);case y.INT:return this.advanceLexer(),this.node(e,{kind:w.INT,value:e.value});case y.FLOAT:return this.advanceLexer(),this.node(e,{kind:w.FLOAT,value:e.value});case y.STRING:case y.BLOCK_STRING:return this.parseStringLiteral();case y.NAME:switch(this.advanceLexer(),e.value){case"true":return this.node(e,{kind:w.BOOLEAN,value:!0});case"false":return this.node(e,{kind:w.BOOLEAN,value:!1});case"null":return this.node(e,{kind:w.NULL});default:return this.node(e,{kind:w.ENUM,value:e.value})}case y.DOLLAR:if(i)if(this.expectToken(y.DOLLAR),this._lexer.token.kind===y.NAME){let t=this._lexer.token.value;throw Ge(this._lexer.source,e.start,`Unexpected variable "$${t}" in constant value.`)}else throw this.unexpected(e);return this.parseVariable();default:throw this.unexpected()}}parseConstValueLiteral(){return this.parseValueLiteral(!0)}parseStringLiteral(){let i=this._lexer.token;return this.advanceLexer(),this.node(i,{kind:w.STRING,value:i.value,block:i.kind===y.BLOCK_STRING})}parseList(i){let e=()=>this.parseValueLiteral(i);return this.node(this._lexer.token,{kind:w.LIST,values:this.any(y.BRACKET_L,e,y.BRACKET_R)})}parseObject(i){let e=()=>this.parseObjectField(i);return this.node(this._lexer.token,{kind:w.OBJECT,fields:this.any(y.BRACE_L,e,y.BRACE_R)})}parseObjectField(i){let e=this._lexer.token,t=this.parseName();return this.expectToken(y.COLON),this.node(e,{kind:w.OBJECT_FIELD,name:t,value:this.parseValueLiteral(i)})}parseDirectives(i){let e=[];for(;this.peek(y.AT);)e.push(this.parseDirective(i));return e}parseConstDirectives(){return this.parseDirectives(!0)}parseDirective(i){let e=this._lexer.token;return this.expectToken(y.AT),this.node(e,{kind:w.DIRECTIVE,name:this.parseName(),arguments:this.parseArguments(i)})}parseTypeReference(){let i=this._lexer.token,e;if(this.expectOptionalToken(y.BRACKET_L)){let t=this.parseTypeReference();this.expectToken(y.BRACKET_R),e=this.node(i,{kind:w.LIST_TYPE,type:t})}else e=this.parseNamedType();return this.expectOptionalToken(y.BANG)?this.node(i,{kind:w.NON_NULL_TYPE,type:e}):e}parseNamedType(){return this.node(this._lexer.token,{kind:w.NAMED_TYPE,name:this.parseName()})}peekDescription(){return this.peek(y.STRING)||this.peek(y.BLOCK_STRING)}parseDescription(){if(this.peekDescription())return this.parseStringLiteral()}parseSchemaDefinition(){let i=this._lexer.token,e=this.parseDescription();this.expectKeyword("schema");let t=this.parseConstDirectives(),r=this.many(y.BRACE_L,this.parseOperationTypeDefinition,y.BRACE_R);return this.node(i,{kind:w.SCHEMA_DEFINITION,description:e,directives:t,operationTypes:r})}parseOperationTypeDefinition(){let i=this._lexer.token,e=this.parseOperationType();this.expectToken(y.COLON);let t=this.parseNamedType();return this.node(i,{kind:w.OPERATION_TYPE_DEFINITION,operation:e,type:t})}parseScalarTypeDefinition(){let i=this._lexer.token,e=this.parseDescription();this.expectKeyword("scalar");let t=this.parseName(),r=this.parseConstDirectives();return this.node(i,{kind:w.SCALAR_TYPE_DEFINITION,description:e,name:t,directives:r})}parseObjectTypeDefinition(){let i=this._lexer.token,e=this.parseDescription();this.expectKeyword("type");let t=this.parseName(),r=this.parseImplementsInterfaces(),o=this.parseConstDirectives(),a=this.parseFieldsDefinition();return this.node(i,{kind:w.OBJECT_TYPE_DEFINITION,description:e,name:t,interfaces:r,directives:o,fields:a})}parseImplementsInterfaces(){return this.expectOptionalKeyword("implements")?this.delimitedMany(y.AMP,this.parseNamedType):[]}parseFieldsDefinition(){return this.optionalMany(y.BRACE_L,this.parseFieldDefinition,y.BRACE_R)}parseFieldDefinition(){let i=this._lexer.token,e=this.parseDescription(),t=this.parseName(),r=this.parseArgumentDefs();this.expectToken(y.COLON);let o=this.parseTypeReference(),a=this.parseConstDirectives();return this.node(i,{kind:w.FIELD_DEFINITION,description:e,name:t,arguments:r,type:o,directives:a})}parseArgumentDefs(){return this.optionalMany(y.PAREN_L,this.parseInputValueDef,y.PAREN_R)}parseInputValueDef(){let i=this._lexer.token,e=this.parseDescription(),t=this.parseName();this.expectToken(y.COLON);let r=this.parseTypeReference(),o;this.expectOptionalToken(y.EQUALS)&&(o=this.parseConstValueLiteral());let a=this.parseConstDirectives();return this.node(i,{kind:w.INPUT_VALUE_DEFINITION,description:e,name:t,type:r,defaultValue:o,directives:a})}parseInterfaceTypeDefinition(){let i=this._lexer.token,e=this.parseDescription();this.expectKeyword("interface");let t=this.parseName(),r=this.parseImplementsInterfaces(),o=this.parseConstDirectives(),a=this.parseFieldsDefinition();return this.node(i,{kind:w.INTERFACE_TYPE_DEFINITION,description:e,name:t,interfaces:r,directives:o,fields:a})}parseUnionTypeDefinition(){let i=this._lexer.token,e=this.parseDescription();this.expectKeyword("union");let t=this.parseName(),r=this.parseConstDirectives(),o=this.parseUnionMemberTypes();return this.node(i,{kind:w.UNION_TYPE_DEFINITION,description:e,name:t,directives:r,types:o})}parseUnionMemberTypes(){return this.expectOptionalToken(y.EQUALS)?this.delimitedMany(y.PIPE,this.parseNamedType):[]}parseEnumTypeDefinition(){let i=this._lexer.token,e=this.parseDescription();this.expectKeyword("enum");let t=this.parseName(),r=this.parseConstDirectives(),o=this.parseEnumValuesDefinition();return this.node(i,{kind:w.ENUM_TYPE_DEFINITION,description:e,name:t,directives:r,values:o})}parseEnumValuesDefinition(){return this.optionalMany(y.BRACE_L,this.parseEnumValueDefinition,y.BRACE_R)}parseEnumValueDefinition(){let i=this._lexer.token,e=this.parseDescription(),t=this.parseEnumValueName(),r=this.parseConstDirectives();return this.node(i,{kind:w.ENUM_VALUE_DEFINITION,description:e,name:t,directives:r})}parseEnumValueName(){if(this._lexer.token.value==="true"||this._lexer.token.value==="false"||this._lexer.token.value==="null")throw Ge(this._lexer.source,this._lexer.token.start,`${Oa(this._lexer.token)} is reserved and cannot be used for an enum value.`);return this.parseName()}parseInputObjectTypeDefinition(){let i=this._lexer.token,e=this.parseDescription();this.expectKeyword("input");let t=this.parseName(),r=this.parseConstDirectives(),o=this.parseInputFieldsDefinition();return this.node(i,{kind:w.INPUT_OBJECT_TYPE_DEFINITION,description:e,name:t,directives:r,fields:o})}parseInputFieldsDefinition(){return this.optionalMany(y.BRACE_L,this.parseInputValueDef,y.BRACE_R)}parseTypeSystemExtension(){let i=this._lexer.lookahead();if(i.kind===y.NAME)switch(i.value){case"schema":return this.parseSchemaExtension();case"scalar":return this.parseScalarTypeExtension();case"type":return this.parseObjectTypeExtension();case"interface":return this.parseInterfaceTypeExtension();case"union":return this.parseUnionTypeExtension();case"enum":return this.parseEnumTypeExtension();case"input":return this.parseInputObjectTypeExtension();case"directive":if(this._options.experimentalDirectivesOnDirectiveDefinitions)return this.parseDirectiveDefinitionExtension();break}throw this.unexpected(i)}parseSchemaExtension(){let i=this._lexer.token;this.expectKeyword("extend"),this.expectKeyword("schema");let e=this.parseConstDirectives(),t=this.optionalMany(y.BRACE_L,this.parseOperationTypeDefinition,y.BRACE_R);if(e.length===0&&t.length===0)throw this.unexpected();return this.node(i,{kind:w.SCHEMA_EXTENSION,directives:e,operationTypes:t})}parseScalarTypeExtension(){let i=this._lexer.token;this.expectKeyword("extend"),this.expectKeyword("scalar");let e=this.parseName(),t=this.parseConstDirectives();if(t.length===0)throw this.unexpected();return this.node(i,{kind:w.SCALAR_TYPE_EXTENSION,name:e,directives:t})}parseObjectTypeExtension(){let i=this._lexer.token;this.expectKeyword("extend"),this.expectKeyword("type");let e=this.parseName(),t=this.parseImplementsInterfaces(),r=this.parseConstDirectives(),o=this.parseFieldsDefinition();if(t.length===0&&r.length===0&&o.length===0)throw this.unexpected();return this.node(i,{kind:w.OBJECT_TYPE_EXTENSION,name:e,interfaces:t,directives:r,fields:o})}parseInterfaceTypeExtension(){let i=this._lexer.token;this.expectKeyword("extend"),this.expectKeyword("interface");let e=this.parseName(),t=this.parseImplementsInterfaces(),r=this.parseConstDirectives(),o=this.parseFieldsDefinition();if(t.length===0&&r.length===0&&o.length===0)throw this.unexpected();return this.node(i,{kind:w.INTERFACE_TYPE_EXTENSION,name:e,interfaces:t,directives:r,fields:o})}parseUnionTypeExtension(){let i=this._lexer.token;this.expectKeyword("extend"),this.expectKeyword("union");let e=this.parseName(),t=this.parseConstDirectives(),r=this.parseUnionMemberTypes();if(t.length===0&&r.length===0)throw this.unexpected();return this.node(i,{kind:w.UNION_TYPE_EXTENSION,name:e,directives:t,types:r})}parseEnumTypeExtension(){let i=this._lexer.token;this.expectKeyword("extend"),this.expectKeyword("enum");let e=this.parseName(),t=this.parseConstDirectives(),r=this.parseEnumValuesDefinition();if(t.length===0&&r.length===0)throw this.unexpected();return this.node(i,{kind:w.ENUM_TYPE_EXTENSION,name:e,directives:t,values:r})}parseInputObjectTypeExtension(){let i=this._lexer.token;this.expectKeyword("extend"),this.expectKeyword("input");let e=this.parseName(),t=this.parseConstDirectives(),r=this.parseInputFieldsDefinition();if(t.length===0&&r.length===0)throw this.unexpected();return this.node(i,{kind:w.INPUT_OBJECT_TYPE_EXTENSION,name:e,directives:t,fields:r})}parseDirectiveDefinitionExtension(){let i=this._lexer.token;this.expectKeyword("extend"),this.expectKeyword("directive"),this.expectToken(y.AT);let e=this.parseName(),t=this.parseConstDirectives();if(t.length===0)throw this.unexpected();return this.node(i,{kind:w.DIRECTIVE_EXTENSION,name:e,directives:t})}parseDirectiveDefinition(){let i=this._lexer.token,e=this.parseDescription();this.expectKeyword("directive"),this.expectToken(y.AT);let t=this.parseName(),r=this.parseArgumentDefs(),o=this._options.experimentalDirectivesOnDirectiveDefinitions?this.parseConstDirectives():[],a=this.expectOptionalKeyword("repeatable");this.expectKeyword("on");let s=this.parseDirectiveLocations();return this.node(i,{kind:w.DIRECTIVE_DEFINITION,description:e,name:t,arguments:r,directives:o,repeatable:a,locations:s})}parseDirectiveLocations(){return this.delimitedMany(y.PIPE,this.parseDirectiveLocation)}parseDirectiveLocation(){let i=this._lexer.token,e=this.parseName();if(Object.prototype.hasOwnProperty.call(Ta,e.value))return e;throw this.unexpected(i)}parseSchemaCoordinate(){let i=this._lexer.token,e=this.expectOptionalToken(y.AT),t=this.parseName(),r;!e&&this.expectOptionalToken(y.DOT)&&(r=this.parseName());let o;return(e||r)&&this.expectOptionalToken(y.PAREN_L)&&(o=this.parseName(),this.expectToken(y.COLON),this.expectToken(y.PAREN_R)),e?o?this.node(i,{kind:w.DIRECTIVE_ARGUMENT_COORDINATE,name:t,argumentName:o}):this.node(i,{kind:w.DIRECTIVE_COORDINATE,name:t}):r?o?this.node(i,{kind:w.ARGUMENT_COORDINATE,name:t,fieldName:r,argumentName:o}):this.node(i,{kind:w.MEMBER_COORDINATE,name:t,memberName:r}):this.node(i,{kind:w.TYPE_COORDINATE,name:t})}node(i,e){return this._options.noLocation!==!0&&(e.loc=new ur(i,this._lexer.lastToken,this._lexer.source)),e}peek(i){return this._lexer.token.kind===i}expectToken(i){let e=this._lexer.token;if(e.kind===i)return this.advanceLexer(),e;throw Ge(this._lexer.source,e.start,`Expected ${iu(i)}, found ${Oa(e)}.`)}expectOptionalToken(i){return this._lexer.token.kind===i?(this.advanceLexer(),!0):!1}expectKeyword(i){let e=this._lexer.token;if(e.kind===y.NAME&&e.value===i)this.advanceLexer();else throw Ge(this._lexer.source,e.start,`Expected "${i}", found ${Oa(e)}.`)}expectOptionalKeyword(i){let e=this._lexer.token;return e.kind===y.NAME&&e.value===i?(this.advanceLexer(),!0):!1}unexpected(i){let e=i??this._lexer.token;return Ge(this._lexer.source,e.start,`Unexpected ${Oa(e)}.`)}any(i,e,t){this.expectToken(i);let r=[];for(;!this.expectOptionalToken(t);)r.push(e.call(this));return r}optionalMany(i,e,t){if(this.expectOptionalToken(i)){let r=[];do r.push(e.call(this));while(!this.expectOptionalToken(t));return r}return[]}many(i,e,t){this.expectToken(i);let r=[];do r.push(e.call(this));while(!this.expectOptionalToken(t));return r}delimitedMany(i,e){this.expectOptionalToken(i);let t=[];do t.push(e.call(this));while(this.expectOptionalToken(i));return t}advanceLexer(){let{maxLexicalTokens:i=this._options.maxTokens}=this._options,e=this._lexer.advance();if(e.kind!==y.EOF&&(++this._tokenCounter,i!==void 0&&this._tokenCounter>i))throw Ge(this._lexer.source,e.start,`Document contains more that ${i} tokens. Parsing aborted.`)}};function Oa(n){let i=n.value;return iu(n.kind)+(i!=null?` "${i}"`:"")}function iu(n){return Zm(n)?`"${n}"`:n}function ru(n){return`"${n.replace(tb,nb)}"`}var tb=/[\x00-\x1f\x22\x5c\x7f-\x9f]/g;function nb(n){return ib[n.charCodeAt(0)]}var ib=["\\u0000","\\u0001","\\u0002","\\u0003","\\u0004","\\u0005","\\u0006","\\u0007","\\b","\\t","\\n","\\u000B","\\f","\\r","\\u000E","\\u000F","\\u0010","\\u0011","\\u0012","\\u0013","\\u0014","\\u0015","\\u0016","\\u0017","\\u0018","\\u0019","\\u001A","\\u001B","\\u001C","\\u001D","\\u001E","\\u001F","","",'\\"',"","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","\\\\","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","","\\u007F","\\u0080","\\u0081","\\u0082","\\u0083","\\u0084","\\u0085","\\u0086","\\u0087","\\u0088","\\u0089","\\u008A","\\u008B","\\u008C","\\u008D","\\u008E","\\u008F","\\u0090","\\u0091","\\u0092","\\u0093","\\u0094","\\u0095","\\u0096","\\u0097","\\u0098","\\u0099","\\u009A","\\u009B","\\u009C","\\u009D","\\u009E","\\u009F"];function ou(n,i){let e=[],t={parent:[n],keys:void 0,results:[],index:-1},r;do{let o;t.index++;let a=t.keys===void 0?t.parent.length:t.keys.length;if(t.index===a)r=t.results,o=t.keys===void 0?void 0:t.results.kind,t=e.pop();else{if(r=t.keys===void 0?t.parent[t.index]:t.parent[t.keys[t.index]],r==null&&e.length!==0)continue;if(Array.isArray(r)){if(r.length!==0){e.push(t),t={parent:r,keys:void 0,results:[],index:-1};continue}}else{let s=r;o=s?.kind;let l=typeof o=="string"?ro[o]:void 0;if(!Array.isArray(l))throw new Error(`Invalid AST Node: ${ii(r)}.`);if(l.length!==0){e.push(t),t={parent:s,keys:l,results:f({},s),index:-1};continue}}}if(o!==void 0){let s=i[o];r=s?.(r)}t.keys===void 0?t.results.push(r):t.results[t.keys[t.index]]=r}while(e.length!==0);return r}function Pa(n,i){var e;return ob(ou(n,ab),(e=i?.maxIndentDepth)!==null&&e!==void 0?e:1/0)}var rb=80,Gt=class n{next=void 0;tail=this;indentBefore=!1;dedentAfter=!1;constructor(i="",e=!1){this.length=i.length,this.lines=i.includes(`
`)?i.split(`
`):i,this.newlines=typeof this.lines=="string"?0:this.lines.length-1,this.isBlockString=e}append(i){if(i.length===0)return this;let e=typeof i=="string"?new n(i):i;return this.tail.next=e,this.tail=e.tail,this.length+=e.length,this.newlines+=e.newlines,this}indent(){return this.length===0?this:(this.indentBefore=!0,this.tail.dedentAfter=!0,this.length+=2*(this.newlines+1),this)}},Rl=new Gt;function ob(n,i){let e="",t="",r=0,o="",a=n;for(;a!==void 0;){let s=a.lines;if(a.indentBefore&&(r<i&&(o+="  ",t+="  "),r++),typeof s=="string")t+=s;else{t+=s[0];let l=!a.isBlockString&&r>=i?" ":`
`+o;for(let c=1;c<s.length;c++)e+=t,t=l+s[c]}a.dedentAfter&&(r--,o=o.slice(0,r*2)),a=a.next}return e+t}var ab={Name:n=>new Gt(n.value),Variable:n=>E(["$",n.name]),Document:n=>E(n.definitions,`

`),OperationDefinition(n){let i=Al(n.variableDefinitions)?oe(`(
`,E(n.variableDefinitions,`
`),`
)`):oe("(",E(n.variableDefinitions,", "),")"),e=E([oe("",n.description,`
`),E([n.operation,E([n.name,i]),E(n.directives," ")]," ")]);return E([n.operation==="query"&&e.length===n.operation.length?"":E([e," "]),n.selectionSet])},VariableDefinition:({variable:n,type:i,defaultValue:e,directives:t,description:r})=>E([oe("",r,`
`),n,": ",i,oe(" = ",e),oe(" ",E(t," "))]),SelectionSet:({selections:n})=>tn(n),Field({alias:n,name:i,arguments:e,directives:t,selectionSet:r}){let o=E([oe("",n,": "),i],"");return E([lb(o,e),oe(" ",E(t," ")),oe(" ",r)])},Argument:({name:n,value:i})=>E([n,": ",i]),FragmentSpread:({name:n,directives:i})=>E(["...",n,oe(" ",E(i," "))]),InlineFragment:({typeCondition:n,directives:i,selectionSet:e})=>E(["...",oe("on ",n),E(i," "),e]," "),FragmentDefinition:({name:n,typeCondition:i,variableDefinitions:e,directives:t,selectionSet:r,description:o})=>E([oe("",o,`
`),"fragment ",n,oe("(",E(e,", "),")")," on ",i," ",oe("",E(t," ")," "),r]),IntValue:({value:n})=>new Gt(n),FloatValue:({value:n})=>new Gt(n),StringValue:({value:n,block:i})=>new Gt(i===!0?Ym(n):ru(n),i===!0),BooleanValue:({value:n})=>new Gt(n?"true":"false"),NullValue:()=>new Gt("null"),EnumValue:({value:n})=>new Gt(n),ListValue:({values:n})=>E(["[",E(n,", "),"]"]),ObjectValue:({fields:n})=>E(["{",E(n,", "),"}"]),ObjectField:({name:n,value:i})=>E([n,": ",i]),Directive:({name:n,arguments:i})=>E(["@",n,oe("(",E(i,", "),")")]),NamedType:({name:n})=>n,ListType:({type:n})=>E(["[",n,"]"]),NonNullType:({type:n})=>E([n,"!"]),SchemaDefinition:({description:n,directives:i,operationTypes:e})=>E([oe("",n,`
`),E(["schema",E(i," "),tn(e)]," ")]),OperationTypeDefinition:({operation:n,type:i})=>E([n,": ",i]),ScalarTypeDefinition:({description:n,name:i,directives:e})=>E([oe("",n,`
`),E(["scalar",i,E(e," ")]," ")]),ObjectTypeDefinition:({description:n,name:i,interfaces:e,directives:t,fields:r})=>E([oe("",n,`
`),E(["type",i,oe("implements ",E(e," & ")),E(t," "),tn(r)]," ")]),FieldDefinition:({description:n,name:i,arguments:e,type:t,directives:r})=>E([oe("",n,`
`),i,Al(e)?oe(`(
`,E(e,`
`).indent(),`
)`):oe("(",E(e,", "),")"),": ",t,oe(" ",E(r," "))]),InputValueDefinition:({description:n,name:i,type:e,defaultValue:t,directives:r})=>E([oe("",n,`
`),i,": ",e,oe(" = ",t),oe(" ",E(r," "))]),InterfaceTypeDefinition:({description:n,name:i,interfaces:e,directives:t,fields:r})=>E([oe("",n,`
`),E(["interface",i,oe("implements ",E(e," & ")),E(t," "),tn(r)]," ")]),UnionTypeDefinition:({description:n,name:i,directives:e,types:t})=>E([oe("",n,`
`),E(["union",i,E(e," "),oe("= ",E(t," | "))]," ")]),EnumTypeDefinition:({description:n,name:i,directives:e,values:t})=>E([oe("",n,`
`),E(["enum",i,E(e," "),tn(t)]," ")]),EnumValueDefinition:({description:n,name:i,directives:e})=>E([oe("",n,`
`),E([i,E(e," ")]," ")]),InputObjectTypeDefinition:({description:n,name:i,directives:e,fields:t})=>E([oe("",n,`
`),E(["input",i,E(e," "),tn(t)]," ")]),DirectiveDefinition:({description:n,name:i,arguments:e,directives:t,repeatable:r,locations:o})=>E([oe("",n,`
`),"directive @",i,Al(e)?oe(`(
`,E(e,`
`).indent(),`
)`):oe("(",E(e,", "),")"),oe(" ",E(t," ")),r?" repeatable":""," on ",E(o," | ")]),SchemaExtension:({directives:n,operationTypes:i})=>E(["extend schema",E(n," "),tn(i)]," "),ScalarTypeExtension:({name:n,directives:i})=>E(["extend scalar",n,E(i," ")]," "),ObjectTypeExtension:({name:n,interfaces:i,directives:e,fields:t})=>E(["extend type",n,oe("implements ",E(i," & ")),E(e," "),tn(t)]," "),InterfaceTypeExtension:({name:n,interfaces:i,directives:e,fields:t})=>E(["extend interface",n,oe("implements ",E(i," & ")),E(e," "),tn(t)]," "),UnionTypeExtension:({name:n,directives:i,types:e})=>E(["extend union",n,E(i," "),oe("= ",E(e," | "))]," "),EnumTypeExtension:({name:n,directives:i,values:e})=>E(["extend enum",n,E(i," "),tn(e)]," "),InputObjectTypeExtension:({name:n,directives:i,fields:e})=>E(["extend input",n,E(i," "),tn(e)]," "),DirectiveExtension:({name:n,directives:i})=>E([E(["extend directive @",n]),E(i," ")]," "),TypeCoordinate:({name:n})=>n,MemberCoordinate:({name:n,memberName:i})=>E([n,oe(".",i)]),ArgumentCoordinate:({name:n,fieldName:i,argumentName:e})=>E([n,oe(".",i),oe("(",e,":)")]),DirectiveCoordinate:({name:n})=>E(["@",n]),DirectiveArgumentCoordinate:({name:n,argumentName:i})=>E(["@",n,oe("(",i,":)")])};function E(n,i=""){if(n==null||n.length===0)return Rl;let e=Rl;for(let t of n)t===void 0||t.length===0||(e.length===0?e=typeof t=="string"?new Gt(t):t:(i!==""&&e.append(i),e.append(t)));return e}function sb(n,i){let e=0;for(let t of n)t.length!==0&&(e+=(e===0?0:i.length)+t.length);return e}function tn(n){return oe(`{
`,E(n,`
`).indent(),`
}`)}function oe(n,i,e=""){return i!=null&&i.length!==0?n===""?i.append(e):new Gt(n).append(i).append(e):Rl}function Al(n){var i;return(i=n?.some(e=>e.newlines!==0))!==null&&i!==void 0?i:!1}function lb(n,i){return i==null||i.length===0?n:E([n,n.length+sb(i,", ")+2>rb?oe(`(
`,E(i,`
`).indent(),`
)`):oe("(",E(i,", "),")")])}var En=Object.freeze({});function mt(n,i,e=ro){let t=new Map;for(let v of Object.values(w))t.set(v,Ol(i,v));let r,o=Array.isArray(n),a=[n],s=-1,l=[],c=n,m,u,h=[],p=[];do{s++;let v=s===a.length,A=v&&l.length!==0;if(v){if(m=p.length===0?void 0:h[h.length-1],c=u,u=p.pop(),A)if(o){c=c.slice();let W=0;for(let[O,le]of l){let Ot=O-W;le===null?(c.splice(Ot,1),W++):c[Ot]=le}}else{c=f({},c);for(let[W,O]of l)c[W]=O}s=r.index,a=r.keys,l=r.edits,o=r.inArray,r=r.prev}else if(u){if(m=o?s:a[s],c=u[m],c==null)continue;h.push(m)}let R;if(!Array.isArray(c)){var g,b;El(c)||mr(!1,`Invalid AST Node: ${ii(c)}.`);let W=v?(g=t.get(c.kind))===null||g===void 0?void 0:g.leave:(b=t.get(c.kind))===null||b===void 0?void 0:b.enter;if(R=W?.call(i,c,m,u,h,p),R===En)break;if(R===!1){if(!v){h.pop();continue}}else if(R!==void 0&&(l.push([m,R]),!v))if(El(R))c=R;else{h.pop();continue}}if(R===void 0&&A&&l.push([m,c]),v)h.pop();else{var _;r={inArray:o,index:s,keys:a,edits:l,prev:r},o=Array.isArray(c),a=o?c:(_=e[c.kind])!==null&&_!==void 0?_:[],s=-1,l=[],u&&p.push(u),u=c}}while(r!==void 0);return l.length!==0?l[l.length-1][1]:n}function Ol(n,i){let e=n[i];return typeof e=="object"?e:typeof e=="function"?{enter:e,leave:void 0}:{enter:n.enter,leave:n.leave}}function Fl(n,i,e){let t=n.arguments?.find(r=>r.name.value===i);if(!(!t||t.value.kind!==e)&&t.value.kind===w.STRING)return t.value.value}var D=globalThis.__DEV__===!0;function Ai(n){try{return n()}catch(i){}}var gr=Ai(()=>globalThis)||Ai(()=>window)||Ai(()=>self)||Ai(()=>global)||Ai(function(){return Ai.constructor("return this")()});var so="4.3.8";var au=new Map;function lo(n){let i=au.get(n)||1;return au.set(n,i+1),`${n}:${i}:${Math.random().toString(36).slice(2)}`}function co(n,i=0){let e=lo("stringifyForDisplay");return JSON.stringify(n,(t,r)=>r===void 0?e:r,i).split(JSON.stringify(e)).join("<undefined>")}var su="Invariant Violation",Pl=class n extends Error{constructor(i=su){super(i),this.name=su,Object.setPrototypeOf(this,n.prototype)}},cu=["debug","log","warn","error","silent"],fb=cu.indexOf(D?"log":"silent");function C(n,...i){if(!n)throw Ye(...i)}function Na(n){return function(i,...e){if(cu.indexOf(n)>=fb){let t=console[n]||console.log;if(typeof i=="number"){let r=i;i=du(r),i||(i=mu(r,e),e=[])}t(i,...e)}}}C.debug=Na("debug");C.log=Na("log");C.warn=Na("warn");C.error=Na("error");function Ye(n,...i){return new Pl(du(n,i)||mu(n,i))}var lu=Symbol.for("ApolloErrorMessageHandler_"+so);function Nl(n){if(typeof n=="string")return n;try{return co(n,2).slice(0,1e3)}catch(i){return"<non-serializable>"}}function du(n,i=[]){if(n)return gr[lu]&&gr[lu](n,i.map(Nl))}function mu(n,i=[]){if(n)return typeof n=="string"?i.reduce((e,t)=>e.replace(/%[sdfo]/,Nl(t)),n):`An error occurred! For more details, see the full error text at https://go.apollo.dev/c/err#${encodeURIComponent(JSON.stringify({version:so,message:n,args:i.map(Nl)}))}`}function Mn(n,i,e,t){if(e.kind===w.INT||e.kind===w.FLOAT)n[i.value]=Number(e.value);else if(e.kind===w.BOOLEAN||e.kind===w.STRING)n[i.value]=e.value;else if(e.kind===w.OBJECT){let r={};e.fields.map(o=>Mn(r,o.name,o.value,t)),n[i.value]=r}else if(e.kind===w.VARIABLE){let r=(t||{})[e.name.value];n[i.value]=r}else if(e.kind===w.LIST)n[i.value]=e.values.map(r=>{let o={};return Mn(o,i,r,t),o[i.value]});else if(e.kind===w.ENUM)n[i.value]=e.value;else if(e.kind===w.NULL)n[i.value]=null;else throw Ye(21,i.value,e.kind)}function Ri(n,i){if(n.arguments&&n.arguments.length){let e={};return n.arguments.forEach(({name:t,value:r})=>Mn(e,t,r,i)),e}return null}function Ll(n){return n[0].toUpperCase()+n.slice(1)}var gb=Symbol.for("apollo.cacheSize"),Pe=f({},gr[gb]);function Xe(n,i){return n.definitions.find(e=>e.kind==="OperationDefinition"&&!!e.name)?.name.value??i}var _b=()=>Object.create(null),{forEach:bb,slice:uu}=Array.prototype,{hasOwnProperty:vb}=Object.prototype,Je=class n{constructor(i=!0,e=_b){this.weakness=i,this.makeData=e}lookup(){return this.lookupArray(arguments)}lookupArray(i){let e=this;return bb.call(i,t=>e=e.getChildTrie(t)),vb.call(e,"data")?e.data:e.data=this.makeData(uu.call(i))}peek(){return this.peekArray(arguments)}peekArray(i){let e=this;for(let t=0,r=i.length;e&&t<r;++t){let o=e.mapFor(i[t],!1);e=o&&o.get(i[t])}return e&&e.data}remove(){return this.removeArray(arguments)}removeArray(i){let e;if(i.length){let t=i[0],r=this.mapFor(t,!1),o=r&&r.get(t);o&&(e=o.removeArray(uu.call(i,1)),!o.data&&!o.weak&&!(o.strong&&o.strong.size)&&r.delete(t))}else e=this.data,delete this.data;return e}getChildTrie(i){let e=this.mapFor(i,!0),t=e.get(i);return t||e.set(i,t=new n(this.weakness,this.makeData)),t}mapFor(i,e){return this.weakness&&yb(i)?this.weak||(e?this.weak=new WeakMap:void 0):this.strong||(e?this.strong=new Map:void 0)}};function yb(n){switch(typeof n){case"object":if(n===null)break;case"function":return!0}return!1}function xb(){}var ri=class{constructor(i=1/0,e=xb){this.max=i,this.dispose=e,this.map=new Map,this.newest=null,this.oldest=null}has(i){return this.map.has(i)}get(i){let e=this.getNode(i);return e&&e.value}get size(){return this.map.size}getNode(i){let e=this.map.get(i);if(e&&e!==this.newest){let{older:t,newer:r}=e;r&&(r.older=t),t&&(t.newer=r),e.older=this.newest,e.older.newer=e,e.newer=null,this.newest=e,e===this.oldest&&(this.oldest=r)}return e}set(i,e){let t=this.getNode(i);return t?t.value=e:(t={key:i,value:e,newer:null,older:this.newest},this.newest&&(this.newest.newer=t),this.newest=t,this.oldest=this.oldest||t,this.map.set(i,t),t.value)}clean(){for(;this.oldest&&this.map.size>this.max;)this.delete(this.oldest.key)}delete(i){let e=this.map.get(i);return e?(e===this.newest&&(this.newest=e.older),e===this.oldest&&(this.oldest=e.newer),e.newer&&(e.newer.older=e.older),e.older&&(e.older.newer=e.newer),this.map.delete(i),this.dispose(e.value,i),!0):!1}};function Vl(){}var wb=Vl,Cb=typeof WeakRef<"u"?WeakRef:function(n){return{deref:()=>n}},kb=typeof WeakMap<"u"?WeakMap:Map,Db=typeof FinalizationRegistry<"u"?FinalizationRegistry:function(){return{register:Vl,unregister:Vl}},Sb=10024,_n=class{constructor(i=1/0,e=wb){this.max=i,this.dispose=e,this.map=new kb,this.newest=null,this.oldest=null,this.unfinalizedNodes=new Set,this.finalizationScheduled=!1,this.size=0,this.finalize=()=>{let t=this.unfinalizedNodes.values();for(let r=0;r<Sb;r++){let o=t.next().value;if(!o)break;this.unfinalizedNodes.delete(o);let a=o.key;delete o.key,o.keyRef=new Cb(a),this.registry.register(a,o,o)}this.unfinalizedNodes.size>0?queueMicrotask(this.finalize):this.finalizationScheduled=!1},this.registry=new Db(this.deleteNode.bind(this))}has(i){return this.map.has(i)}get(i){let e=this.getNode(i);return e&&e.value}getNode(i){let e=this.map.get(i);if(e&&e!==this.newest){let{older:t,newer:r}=e;r&&(r.older=t),t&&(t.newer=r),e.older=this.newest,e.older.newer=e,e.newer=null,this.newest=e,e===this.oldest&&(this.oldest=r)}return e}set(i,e){let t=this.getNode(i);return t?t.value=e:(t={key:i,value:e,newer:null,older:this.newest},this.newest&&(this.newest.newer=t),this.newest=t,this.oldest=this.oldest||t,this.scheduleFinalization(t),this.map.set(i,t),this.size++,t.value)}clean(){for(;this.oldest&&this.size>this.max;)this.deleteNode(this.oldest)}deleteNode(i){i===this.newest&&(this.newest=i.older),i===this.oldest&&(this.oldest=i.newer),i.newer&&(i.newer.older=i.older),i.older&&(i.older.newer=i.newer),this.size--;let e=i.key||i.keyRef&&i.keyRef.deref();this.dispose(i.value,e),i.keyRef?this.registry.unregister(i):this.unfinalizedNodes.delete(i),e&&this.map.delete(e)}delete(i){let e=this.map.get(i);return e?(this.deleteNode(e),!0):!1}scheduleFinalization(i){this.unfinalizedNodes.add(i),this.finalizationScheduled||(this.finalizationScheduled=!0,queueMicrotask(this.finalize))}};var Bl=new WeakSet;function hu(n){n.size<=(n.max||-1)||Bl.has(n)||(Bl.add(n),setTimeout(()=>{n.clean(),Bl.delete(n)},100))}var Oi=function(n,i){let e=new _n(n,i);return e.set=function(t,r){let o=_n.prototype.set.call(this,t,r);return hu(this),o},e},jl=function(n,i){let e=new ri(n,i);return e.set=function(t,r){let o=ri.prototype.set.call(this,t,r);return hu(this),o},e};function oi(n,{max:i,makeCacheKey:e=t=>t}){let t=new Je(!0),r=new Oi(i);return(...o)=>{let a=t.lookupArray(e(o)),s=r.get(a);if(s){if(s.error)throw s.error;return s.result}let l=r.set(a,{});try{return l.result=n(...o)}catch(c){throw l.error=c,c}}}var xt=oi((n,i)=>{C(n&&n.kind==="Document",1);let e=n.definitions.filter(t=>t.kind==="OperationDefinition");D&&(n.definitions.forEach(t=>{if(t.kind!=="OperationDefinition"&&t.kind!=="FragmentDefinition")throw Ye(2,t.kind)}),C(e.length<=1,3,e.length)),i&&C(e.length==1&&e[0].operation===i,4,i,i,e[0].operation),mt(n,{Field(t,r,o,a){if(t.alias&&(t.alias.value==="__typename"||t.alias.value.startsWith("__ac_"))&&t.alias.value!==t.name.value){let s=n,l=[];for(let c of a)s=s[c],s.kind===w.FIELD&&l.push(s.alias?.value||s.name.value);throw l.splice(-1,1,t.name.value),Ye(5,t.alias.value,l.join("."),e[0].operation,Xe(n,"(anonymous)"))}}})},{max:Pe.checkDocument||2e3});var{toString:Eb}=Object.prototype;function Hl(n){return zl(n)}function zl(n,i){switch(Eb.call(n)){case"[object Array]":{if(i=i||new Map,i.has(n))return i.get(n);let e=n.slice(0);return i.set(n,e),e.forEach(function(t,r){e[r]=zl(t,i)}),e}case"[object Object]":{if(i=i||new Map,i.has(n))return i.get(n);let e=Object.create(Object.getPrototypeOf(n));return i.set(n,e),Object.keys(n).forEach(t=>{e[t]=zl(n[t],i)}),e}default:return n}}function Vt(n=[]){let i={};return n.forEach(e=>{i[e.name.value]=e}),i}function Bt(n){return n.definitions.filter(i=>i.kind==="FragmentDefinition")}function nn(n,i){switch(n.kind){case"InlineFragment":return n;case"FragmentSpread":{let e=n.name.value;if(typeof i=="function")return i(e);let t=i&&i[e];return C(t,11,e),t}default:return null}}function Tn(n){xt(n);let i;for(let e of n.definitions){if(e.kind==="OperationDefinition")return e;e.kind==="FragmentDefinition"&&!i&&(i=e)}if(i)return i;throw Ye(14)}function et(n){return xt(n),n.definitions.filter(i=>i.kind==="OperationDefinition")[0]}function jt(n){return n.kind==="Field"}function In(n){return n.match(/^\[(.*)\]$/)}function ft(n){return n.alias?n.alias.value:n.name.value}function zt(n){return n.replace(/[[\]]/g,"")}function _r(n,i,e){let t=et(i)?.operation,r=Vt(Bt(i));C(t,6);function o(l,c,m,u){let h=!1,p=c.map(g=>{let b=a(l,g,m,u);return h||=b!==g,b});return h?p:c}function a(l,c,m,u){if(Array.isArray(c)&&!u)return o(l,c,m,u);if(l.selectionSet)return s(l.selectionSet,c);if(c===null||!m)return c;if(u){let h=In(u);if(h){if(Array.isArray(c))return o(l,c,m,h[1]);D&&D&&C.warn(7,`${m}.${l.name.value}`,u,zt(u))}let p=e.getScalar(zt(u));if(p)return p.coerceToParsed(c)}return c}function s(l,c,m){if(c===null||typeof c!="object")return c;let u=f({},c),h=!1;Object.hasOwn(c,"__typename")&&(m=c.__typename);let p=new Set(l.selections);return p.forEach(g=>{if(jt(g)){let b=ft(g);if(!Object.hasOwn(c,b))return;let _=c[b],v=a(g,_,m,m?e.getScalarTypeForField(m,g.name.value):void 0);h||=v!==_,u[b]=v}else{let b=nn(g,r);b&&m&&e.fragmentMatches(b,m)&&b.selectionSet.selections.forEach(_=>p.add(_))}}),h?u:c}return s(Tn(i).selectionSet,n,e.getRootTypename(t))}function Ul(n){return n.length===0?Ft:new Ee(i=>{let{length:e}=n,t=new Array(e),r=new Map;n.forEach((l,c)=>{r.has(l)||r.set(l,new Set),r.get(l).add(c)});let o=r.size,a=r.size,s;r.forEach((l,c)=>{let m=!1,u=c.subscribe({next:h=>{l.forEach(p=>t[p]=h),m||(m=!0,a--),a||(s||=new Set(n.filter(p=>p.dirty)),s.delete(c),s.size||(i.next(t.slice()),s=void 0))},complete:()=>{o--,o||i.complete()},error:i.error.bind(i)});i.add(u)})})}function Tt(...n){let i={};return n.forEach(e=>{e&&Reflect.ownKeys(e).forEach(t=>{let r=e[t];r!==void 0&&(i[t]=r)})}),i}function Le(n){return n!==null&&typeof n=="object"}var{hasOwnProperty:Mb}=Object.prototype,Tb=function(n,i,e){return this.merge(n[e],i[e])},pu=n=>isNaN(+n)?{}:[],wt=class{options;reconciler;constructor(i={}){this.options=i,this.reconciler=i.reconciler||Tb}merge(i,e,t={}){let r=t.atPath;if(r?.length){let[o,...a]=r;i===void 0&&(i=pu(o));let s=i[o];s===void 0&&a.length&&(s=pu(a[0]));let l=this.merge(s,e,S(f({},t),{atPath:a}));return s!==l&&(i=this.shallowCopyForMerge(i),i[o]=l),i}return Array.isArray(i)&&Array.isArray(e)&&this.options.arrayMerge==="truncate"&&i.length>e.length&&(i=i.slice(0,e.length),this.pastCopies.add(i)),Le(e)&&Le(i)?(Object.keys(e).forEach(o=>{if(Mb.call(i,o)){let a=i[o];if(e[o]!==a){let s=this.reconciler(i,e,o);s!==a&&(i=this.shallowCopyForMerge(i),i[o]=s)}}else i=this.shallowCopyForMerge(i),i[o]=e[o]}),i):e}isObject=Le;pastCopies=new Set;shallowCopyForMerge(i){return Le(i)&&(this.pastCopies.has(i)||(Array.isArray(i)?i=i.slice(0):i=f({__proto__:Object.getPrototypeOf(i)},i),this.pastCopies.add(i))),i}};function Fi(n){let i={},e=n&&n.variableDefinitions;return e&&e.length&&e.forEach(t=>{t.defaultValue&&Mn(i,t.variable.name,t.defaultValue)}),i}function Wl(n,i){let e=i,t=[];return n.definitions.forEach(o=>{if(o.kind==="OperationDefinition")throw Ye(12,o.operation,o.name?` named '${o.name.value}'`:"");o.kind==="FragmentDefinition"&&t.push(o)}),typeof e>"u"&&(C(t.length===1,13,t.length),e=t[0].name.value),S(f({},n),{definitions:[{kind:"OperationDefinition",operation:"query",selectionSet:{kind:"SelectionSet",selections:[{kind:"FragmentSpread",name:{kind:"Name",value:e}}]}},...n.definitions]})}function mo(n){C(n.kind==="Document",8),C(n.definitions.length<=1,9);let i=n.definitions[0];return C(i.kind==="FragmentDefinition",10),i}function uo(n){let i=et(n);return C(i&&i.operation==="query",15),i}var ql={};function ho(n,i){ql[n]=i}var $l=D?Ab:void 0,Kl=D?Rb:void 0,Yl=D?fu:void 0;function Ib(){return Object.fromEntries(Object.entries({canonicalStringify:1e3,checkDocument:2e3,isDeferredFragment:2e3,isStreamField:2e3,print:2e3,"documentTransform.cache":2e3,"queryManager.getDocumentInfo":2e3,"PersistedQueryLink.persistedQueryHashes":2e3,"fragmentRegistry.transform":2e3,"fragmentRegistry.lookup":1e3,"fragmentRegistry.findFragmentSpreads":4e3,"cache.fragmentQueryDocuments":1e3,"removeTypenameFromVariables.getVariableDefinitions":2e3,"inMemoryCache.maybeBroadcastWatch":5e3,"inMemoryCache.executeSelectionSet":5e4,"inMemoryCache.executeSubSelectedArray":1e4,"inMemoryCache.prunePartialBoundaries":2e4,"inMemoryCache.prunePartialStreamArray":2e4}).map(([i,e])=>[i,Pe[i]||e]))}function Ab(){if(!D)throw new Error("only supported in development mode");return{limits:Ib(),sizes:f({print:ql.print?.(),canonicalStringify:ql.canonicalStringify?.(),links:Ql(this.link),queryManager:{getDocumentInfo:this.queryManager.transformCache.size,documentTransforms:_u(this.queryManager.documentTransform)}},this.cache.getMemoryInternals?.())}}function fu(){return{cache:{fragmentQueryDocuments:bn(this.getFragmentDoc)}}}function Rb(){let n=this.config.fragments;return S(f({},fu.apply(this)),{addTypenameDocumentTransform:_u(this.addTypenameTransform),inMemoryCache:{executeSelectionSet:bn(this.storeReader.executeSelectionSet),executeSubSelectedArray:bn(this.storeReader.executeSubSelectedArray),maybeBroadcastWatch:bn(this.maybeBroadcastWatch),prunePartialBoundaries:bn(this.storeReader.prunePartialBoundaries),prunePartialStreamArray:bn(this.storeReader.prunePartialStreamArray)},fragmentRegistry:{findFragmentSpreads:bn(n?.findFragmentSpreads),lookup:bn(n?.lookup),transform:bn(n?.transform)}})}function Ob(n){return!!n&&"dirtyKey"in n}function bn(n){return Ob(n)?n.size:void 0}function gu(n){return n!=null}function _u(n){return Gl(n).map(i=>({cache:i}))}function Gl(n){return n?[bn(n?.performWork),...Gl(n?.left),...Gl(n?.right)].filter(gu):[]}function Ql(n){return n?[n?.getMemoryInternals?.(),...Ql(n?.left),...Ql(n?.right)].filter(gu):[]}var ut=Object.assign(function(i){return JSON.stringify(i,Fb)},{reset(){br=new jl(Pe.canonicalStringify||1e3)}});D&&ho("canonicalStringify",()=>br.size);var br;ut.reset();function Fb(n,i){if(i&&typeof i=="object"){let e=Object.getPrototypeOf(i);if(e===Object.prototype||e===null){let t=Object.keys(i);if(t.every(Pb))return i;let r=JSON.stringify(t),o=br.get(r);if(!o){t.sort();let s=JSON.stringify(t);o=br.get(s)||t,br.set(r,o),br.set(s,o)}let a=Object.create(e);return o.forEach(s=>{a[s]=i[s]}),a}}return i}function Pb(n,i,e){return i===0||e[i-1]<=n}var Nb=["connection","include","skip","client","rest","export","nonreactive","stream"],po=ut,fo=Object.assign(function(n,i,e){if(i&&e&&e.connection&&e.connection.key){if(e.connection.filter&&e.connection.filter.length>0){let r=e.connection.filter?e.connection.filter:[];r.sort();let o={};r.forEach(s=>{o[s]=i[s]});let a=po(o);if(a!=="{}")return`${e.connection.key}(${a})`}return e.connection.key}let t=n;if(i){let r=po(i);r!=="{}"&&(t+=`(${r})`)}return e&&Object.keys(e).forEach(r=>{Nb.indexOf(r)===-1&&(e[r]&&Object.keys(e[r]).length?t+=`@${r}(${po(e[r])})`:t+=`@${r}`)}),t},{setStringify(n){let i=po;return po=n,i}});function An(n){return!!n.errors?.length}function ai(n,i,e){let t=new Set(n),r=t.size;return mt(i,{Directive(o){if(t.delete(o.name.value)&&(!e||!t.size))return En}}),e?!t.size:t.size<r}function Xl(n){let i=!1;return mt(n,{Directive:{enter(e){if(e.name.value==="client"&&e.arguments&&(i=e.arguments.some(t=>t.name.value==="always"&&t.value.kind==="BooleanValue"&&t.value.value===!0),i))return En}}}),i}var Ae=Array.isArray;var Lb=oi(function(n){let i=n.directives?.find(e=>e.name.value==="defer");if(!i)return!1;for(let e of i.arguments??[])if(e.name.value==="if")switch(e.value.kind){case w.BOOLEAN:return e.value.value;case w.VARIABLE:let t=e.value.name.value;return r=>!!r?.[t]}return!0},{max:Pe.isDeferredFragment||2e3});function La(n,i){let e=Lb(n);return typeof e=="function"?e(i):e}function Zl(n){return Le(n)&&n.kind==="Document"&&Array.isArray(n.definitions)}function Pi(n){return Array.isArray(n)&&n.length>0}function go(n){return n!==null&&typeof n=="object"&&(Object.getPrototypeOf(n)===Object.prototype||Object.getPrototypeOf(n)===null)}var Vb=oi(function(n){let i=n.directives?.find(e=>e.name.value==="stream");if(!i)return!1;for(let e of i.arguments??[])if(e.name.value==="if")switch(e.value.kind){case w.BOOLEAN:return e.value.value;case w.VARIABLE:{let t=e.value.name.value;return r=>!!r?.[t]}}return!0},{max:Pe.isStreamField||2e3});function vr(n,i){let e=Vb(n);return typeof e=="function"?e(i):e}var ht=null,bu={},Bb=1,jb=()=>class{constructor(){this.id=["slot",Bb++,Date.now(),Math.random().toString(36).slice(2)].join(":")}hasValue(){for(let i=ht;i;i=i.parent)if(this.id in i.slots){let e=i.slots[this.id];if(e===bu)break;return i!==ht&&(ht.slots[this.id]=e),!0}return ht&&(ht.slots[this.id]=bu),!1}getValue(){if(this.hasValue())return ht.slots[this.id]}withValue(i,e,t,r){let o={__proto__:null,[this.id]:i},a=ht;ht={parent:a,slots:o};try{return e.apply(r,t)}finally{ht=a}}static bind(i){let e=ht;return function(){let t=ht;try{return ht=e,i.apply(this,arguments)}finally{ht=t}}}static noContext(i,e,t){if(ht){let r=ht;try{return ht=null,i.apply(t,e)}finally{ht=r}}else return i.apply(t,e)}};function vu(n){try{return n()}catch(i){}}var Jl="@wry/context:Slot",zb=vu(()=>globalThis)||vu(()=>global)||Object.create(null),yu=zb,Rn=yu[Jl]||Array[Jl]||(function(n){try{Object.defineProperty(yu,Jl,{value:n,enumerable:!1,writable:!1,configurable:!0})}finally{return n}})(jb());var{bind:xu,noContext:wu}=Rn;var Ni=new Rn;var{hasOwnProperty:Cu}=Object.prototype,_o=Array.from||function(n){let i=[];return n.forEach(e=>i.push(e)),i};function yr(n){let{unsubscribe:i}=n;typeof i=="function"&&(n.unsubscribe=void 0,i())}var bo=[],Wb=100;function xr(n,i){if(!n)throw new Error(i||"assertion failure")}function Du(n,i){let e=n.length;return e>0&&e===i.length&&n[e-1]===i[e-1]}function Su(n){switch(n.length){case 0:throw new Error("unknown value");case 1:return n[0];case 2:throw n[1]}}function Eu(n){return n.slice(0)}var Mu=(()=>{class n{constructor(e){this.fn=e,this.parents=new Set,this.childValues=new Map,this.dirtyChildren=null,this.dirty=!0,this.recomputing=!1,this.value=[],this.deps=null,++n.count}peek(){if(this.value.length===1&&!si(this))return ku(this),this.value[0]}recompute(e){return xr(!this.recomputing,"already recomputing"),ku(this),si(this)?qb(this,e):Su(this.value)}setDirty(){this.dirty||(this.dirty=!0,Tu(this),yr(this))}dispose(){this.setDirty(),Fu(this),ec(this,(e,t)=>{e.setDirty(),Pu(e,this)})}forget(){this.dispose()}dependOn(e){e.add(this),this.deps||(this.deps=bo.pop()||new Set),this.deps.add(e)}forgetDeps(){this.deps&&(_o(this.deps).forEach(e=>e.delete(this)),this.deps.clear(),bo.push(this.deps),this.deps=null)}}return n.count=0,n})();function ku(n){let i=Ni.getValue();if(i)return n.parents.add(i),i.childValues.has(n)||i.childValues.set(n,[]),si(n)?Au(i,n):Ru(i,n),i}function qb(n,i){return Fu(n),Ni.withValue(n,Gb,[n,i]),$b(n,i)&&Qb(n),Su(n.value)}function Gb(n,i){n.recomputing=!0;let{normalizeResult:e}=n,t;e&&n.value.length===1&&(t=Eu(n.value)),n.value.length=0;try{if(n.value[0]=n.fn.apply(null,i),e&&t&&!Du(t,n.value))try{n.value[0]=e(n.value[0],t[0])}catch(r){}}catch(r){n.value[1]=r}n.recomputing=!1}function si(n){return n.dirty||!!(n.dirtyChildren&&n.dirtyChildren.size)}function Qb(n){n.dirty=!1,!si(n)&&Iu(n)}function Tu(n){ec(n,Au)}function Iu(n){ec(n,Ru)}function ec(n,i){let e=n.parents.size;if(e){let t=_o(n.parents);for(let r=0;r<e;++r)i(t[r],n)}}function Au(n,i){xr(n.childValues.has(i)),xr(si(i));let e=!si(n);if(!n.dirtyChildren)n.dirtyChildren=bo.pop()||new Set;else if(n.dirtyChildren.has(i))return;n.dirtyChildren.add(i),e&&Tu(n)}function Ru(n,i){xr(n.childValues.has(i)),xr(!si(i));let e=n.childValues.get(i);e.length===0?n.childValues.set(i,Eu(i.value)):Du(e,i.value)||n.setDirty(),Ou(n,i),!si(n)&&Iu(n)}function Ou(n,i){let e=n.dirtyChildren;e&&(e.delete(i),e.size===0&&(bo.length<Wb&&bo.push(e),n.dirtyChildren=null))}function Fu(n){n.childValues.size>0&&n.childValues.forEach((i,e)=>{Pu(n,e)}),n.forgetDeps(),xr(n.dirtyChildren===null)}function Pu(n,i){i.parents.delete(n),n.childValues.delete(i),Ou(n,i)}function $b(n,i){if(typeof n.subscribe=="function")try{yr(n),n.unsubscribe=n.subscribe.apply(null,i)}catch(e){return n.setDirty(),!1}return!0}var Kb={setDirty:!0,dispose:!0,forget:!0};function vo(n){let i=new Map,e=n&&n.subscribe;function t(r){let o=Ni.getValue();if(o){let a=i.get(r);a||i.set(r,a=new Set),o.dependOn(a),typeof e=="function"&&(yr(a),a.unsubscribe=e(r))}}return t.dirty=function(o,a){let s=i.get(o);if(s){let l=a&&Cu.call(Kb,a)?a:"setDirty";_o(s).forEach(c=>c[l]()),i.delete(o),yr(s)}},t}var Nu;function nc(...n){return(Nu||(Nu=new Je(typeof WeakMap=="function"))).lookupArray(n)}var tc=new Set;function rn(n,{max:i=Math.pow(2,16),keyArgs:e,makeCacheKey:t=nc,normalizeResult:r,subscribe:o,cache:a=ri}=Object.create(null)){let s=typeof a=="function"?new a(i,h=>h.dispose()):a,l=function(){let h=t.apply(null,e?e.apply(null,arguments):arguments);if(h===void 0)return n.apply(null,arguments);let p=s.get(h);p||(s.set(h,p=new Mu(n)),p.normalizeResult=r,p.subscribe=o,p.forget=()=>s.delete(h));let g=p.recompute(Array.prototype.slice.call(arguments));return s.set(h,p),tc.add(s),Ni.hasValue()||(tc.forEach(b=>b.clean()),tc.clear()),g};Object.defineProperty(l,"size",{get:()=>s.size,configurable:!1,enumerable:!1}),Object.freeze(l.options={max:i,keyArgs:e,makeCacheKey:t,normalizeResult:r,subscribe:o,cache:s});function c(h){let p=h&&s.get(h);p&&p.setDirty()}l.dirtyKey=c,l.dirty=function(){c(t.apply(null,arguments))};function m(h){let p=h&&s.get(h);if(p)return p.peek()}l.peekKey=m,l.peek=function(){return m(t.apply(null,arguments))};function u(h){return h?s.delete(h):!1}return l.forgetKey=u,l.forget=function(){return u(t.apply(null,arguments))},l.makeCacheKey=t,l.getKey=e?function(){return t.apply(null,e.apply(null,arguments))}:t,Object.freeze(l)}function vn(n){return{__ref:String(n)}}function Lu(n){let i=new Set([n]);return i.forEach(e=>{Le(e)&&Yb(e)===e&&Object.getOwnPropertyNames(e).forEach(t=>{Le(e[t])&&i.add(e[t])})}),n}function Yb(n){if(D&&!Object.isFrozen(n))try{Object.freeze(n)}catch(i){if(i instanceof TypeError)return null;throw i}return n}function li(n){return D&&Lu(n),n}function ic(n){let i=n[0]||{},e=n.length;if(e>1){let t=new wt;for(let r=1;r<e;++r)i=t.merge(i,n[r])}return i}function Li(n,i){return Tt(n,i,i.variables&&{variables:Tt(f(f({},n&&n.variables),i.variables))})}function Va(n){return n.catch(()=>{}),n}function rc(n,i){xt(i);let e=Vu(""),t=Vu(""),r=_=>{for(let v=0,A;v<_.length&&(A=_[v]);++v)if(!Ae(A)){if(A.kind===w.OPERATION_DEFINITION)return e(A.name&&A.name.value);if(A.kind===w.FRAGMENT_DEFINITION)return t(A.name.value)}return C.error(16),null},o=0;for(let _=i.definitions.length-1;_>=0;--_)i.definitions[_].kind===w.OPERATION_DEFINITION&&++o;let a=Xb(n),s=_=>Pi(_)&&_.map(a).some(v=>v&&v.remove),l=new Map,c=!1,m={enter(_){if(s(_.directives))return c=!0,null}},u=mt(i,{Field:m,InlineFragment:m,VariableDefinition:{enter(){return!1}},Variable:{enter(_,v,A,R,W){let O=r(W);O&&O.variables.add(_.name.value)}},FragmentSpread:{enter(_,v,A,R,W){if(s(_.directives))return c=!0,null;let O=r(W);O&&O.fragmentSpreads.add(_.name.value)}},FragmentDefinition:{enter(_,v,A,R){l.set(JSON.stringify(R),_)},leave(_,v,A,R){let W=l.get(JSON.stringify(R));if(_===W)return _;if(o>0&&_.selectionSet.selections.every(O=>O.kind===w.FIELD&&O.name.value==="__typename"))return t(_.name.value).removed=!0,c=!0,null}},Directive:{leave(_){if(a(_))return c=!0,null}}});if(!c)return i;let h=_=>(_.transitiveVars||(_.transitiveVars=new Set(_.variables),_.removed||_.fragmentSpreads.forEach(v=>{h(t(v)).transitiveVars.forEach(A=>{_.transitiveVars.add(A)})})),_),p=new Set;u.definitions.forEach(_=>{_.kind===w.OPERATION_DEFINITION?h(e(_.name&&_.name.value)).fragmentSpreads.forEach(v=>{p.add(v)}):_.kind===w.FRAGMENT_DEFINITION&&o===0&&!t(_.name.value).removed&&p.add(_.name.value)}),p.forEach(_=>{h(t(_)).fragmentSpreads.forEach(v=>{p.add(v)})});let g=_=>!!(!p.has(_)||t(_).removed),b={enter(_){if(g(_.name.value))return null}};return Zb(mt(u,{FragmentSpread:b,FragmentDefinition:b,OperationDefinition:{leave(_){if(_.variableDefinitions){let v=h(e(_.name&&_.name.value)).transitiveVars;if(v.size<_.variableDefinitions.length)return S(f({},_),{variableDefinitions:_.variableDefinitions.filter(A=>v.has(A.variable.name.value))})}}}}))}function Vu(n){let i=new Map;return function(t=n){let r=i.get(t);return r||i.set(t,r={variables:new Set,fragmentSpreads:new Set}),r}}function Xb(n){let i=new Map,e=new Map;return n.forEach(t=>{t&&(t.name?i.set(t.name,t):t.test&&e.set(t.test,t))}),t=>{let r=i.get(t.name.value);return!r&&e.size&&e.forEach((o,a)=>{a(t)&&(r=o)}),r}}function Bu(n,i){return!n||n.selectionSet.selections.every(e=>e.kind===w.FRAGMENT_SPREAD&&Bu(i[e.name.value],i))}function Zb(n){return Bu(et(n)||mo(n),Vt(Bt(n)))?null:n}function oc(n){return mt(n,{FragmentSpread(i){if(!i.directives?.some(({name:e})=>e.value==="unmask"))return null}})}function yn({directives:n},i){return!n||!n.length?!0:ev(n).every(({directive:e,ifArgument:t})=>{let r=!1;return t.value.kind==="Variable"?(r=i&&i[t.value.name.value],C(r!==void 0,17,e.name.value)):r=t.value.value,e.name.value==="skip"?!r:r})}function Jb({name:{value:n}}){return n==="skip"||n==="include"}function ev(n){let i=[];return n&&n.length&&n.forEach(e=>{if(!Jb(e))return;let t=e.arguments,r=e.name.value;C(t&&t.length===1,18,r);let o=t[0];C(o.name&&o.name.value==="if",19,r);let a=o.value;C(a&&(a.kind==="Variable"||a.kind==="BooleanValue"),20,r),i.push({directive:e,ifArgument:o})}),i}function ac(n,i){let e=null;n.directives&&(e={},n.directives.forEach(r=>{e[r.name.value]={},r.arguments&&r.arguments.forEach(({name:o,value:a})=>Mn(e[r.name.value],o,a,i))}));let t=null;return n.arguments&&n.arguments.length&&(t={},n.arguments.forEach(({name:r,value:o})=>Mn(t,r,o,i))),fo(n.name.value,t,e)}function yo(n){return"dataState"in n?n:S(f({},n),{dataState:n.complete?"complete":n.result===null?"empty":"partial"})}function ci(n){let i={data:n.data};return n.error&&(i.error=n.error),i}function wr(n,i=()=>{}){return e=>new Ee(t=>{let r=i();return e.subscribe({next(o){let a;try{a=n(o,r)}catch(s){t.error(s)}a!==void 0&&t.next(a)},error(o){t.error(o)},complete(){t.complete()}})})}var{toString:ju,hasOwnProperty:tv}=Object.prototype,zu=Function.prototype.toString,sc=new Map;function ue(n,i){try{return lc(n,i)}finally{sc.clear()}}function lc(n,i){if(n===i)return!0;let e=ju.call(n),t=ju.call(i);if(e!==t)return!1;switch(e){case"[object Array]":if(n.length!==i.length)return!1;case"[object Object]":{if(Uu(n,i))return!0;let r=Hu(n),o=Hu(i),a=r.length;if(a!==o.length)return!1;for(let s=0;s<a;++s)if(!tv.call(i,r[s]))return!1;for(let s=0;s<a;++s){let l=r[s];if(!lc(n[l],i[l]))return!1}return!0}case"[object Error]":return n.name===i.name&&n.message===i.message;case"[object Number]":if(n!==n)return i!==i;case"[object Boolean]":case"[object Date]":return+n==+i;case"[object RegExp]":case"[object String]":return n==`${i}`;case"[object Map]":case"[object Set]":{if(n.size!==i.size)return!1;if(Uu(n,i))return!0;let r=n.entries(),o=e==="[object Map]";for(;;){let a=r.next();if(a.done)break;let[s,l]=a.value;if(!i.has(s)||o&&!lc(l,i.get(s)))return!1}return!0}case"[object Uint16Array]":case"[object Uint8Array]":case"[object Uint32Array]":case"[object Int32Array]":case"[object Int8Array]":case"[object Int16Array]":case"[object ArrayBuffer]":n=new Uint8Array(n),i=new Uint8Array(i);case"[object DataView]":{let r=n.byteLength;if(r===i.byteLength)for(;r--&&n[r]===i[r];);return r===-1}case"[object AsyncFunction]":case"[object GeneratorFunction]":case"[object AsyncGeneratorFunction]":case"[object Function]":{let r=zu.call(n);return r!==zu.call(i)?!1:!rv(r,iv)}}return!1}function Hu(n){return Object.keys(n).filter(nv,n)}function nv(n){return this[n]!==void 0}var iv="{ [native code] }";function rv(n,i){let e=n.length-i.length;return e>=0&&n.indexOf(i,e)===e}function Uu(n,i){let e=sc.get(n);if(e){if(e.has(i))return!0}else sc.set(n,e=new Set);return e.add(i),!1}function xo(n,a,l,o){var s=a,{data:i}=s,e=Be(s,["data"]);var c=l,{data:t}=c,r=Be(c,["data"]);return ue(e,r)&&Ba(Tn(n).selectionSet,i,t,{fragmentMap:Vt(Bt(n)),variables:o})}function Ba(n,i,e,t){if(i===e)return!0;let r=new Set;return n.selections.every(o=>{if(r.has(o)||(r.add(o),!yn(o,t.variables))||Wu(o))return!0;if(jt(o)){let a=ft(o),s=i&&i[a],l=e&&e[a],c=o.selectionSet;if(!c)return ue(s,l);let m=Array.isArray(s),u=Array.isArray(l);if(m!==u)return!1;if(m&&u){let h=s.length;if(l.length!==h)return!1;for(let p=0;p<h;++p)if(!Ba(c,s[p],l[p],t))return!1;return!0}return Ba(c,s,l,t)}else{let a=nn(o,t.fragmentMap);if(a)return Wu(a)?!0:Ba(a.selectionSet,i,e,t)}})}function Wu(n){return!!n.directives&&n.directives.some(ov)}function ov(n){return n.name.value==="nonreactive"}function av(n,i){let e,t;function r(o){return o!==e&&(e=o,t=i(e)),t}return Object.assign(n.pipe(ne(r),Zt({bufferSize:1,refCount:!0})),{getCurrentResult:()=>r(n.getCurrentResult())})}var wo=oi(function(i,e,t){return av(i,t)},{max:1,makeCacheKey:n=>n.slice(0,2)});var Co=Symbol.for("apollo.result.extensions"),xn=Symbol.for("apollo.result.streamInfo"),cc=Symbol.for("apollo.observableQuery.variablesUnknown"),Qt=Symbol.for("apollo.cache.handleIncremental");function dc(...n){return nc.bind(null,...n)}var ko=class{isIncrementalResult(i){return!1}prepareRequest(i){return C(!ai(["defer","stream"],i.query),70),i}extractErrors(){}startRequest=void 0};function sv(n){return n}var On=class n{transform;cached;resultCache=new WeakSet;getCacheKey(i){return[i]}static identity(){return new n(sv,{cache:!1})}static split(i,e,t=n.identity()){return Object.assign(new n(r=>(i(r)?e:t).transformDocument(r),{cache:!1}),{left:e,right:t})}constructor(i,e={}){this.transform=i,e.getCacheKey&&(this.getCacheKey=e.getCacheKey),this.cached=e.cache!==!1,this.resetCache()}resetCache(){if(this.cached){let i=new Je;this.performWork=rn(n.prototype.performWork.bind(this),{makeCacheKey:e=>{let t=this.getCacheKey(e);if(t)return C(Array.isArray(t),22),i.lookupArray(t)},max:Pe["documentTransform.cache"],cache:_n})}}performWork(i){return xt(i),this.transform(i)}transformDocument(i){if(this.resultCache.has(i))return i;let e=this.performWork(i);return this.resultCache.add(e),e}concat(i){return Object.assign(new n(e=>i.transformDocument(this.transformDocument(e)),{cache:!1}),{left:this,right:i})}left;right};var Do,di=Object.assign(n=>{let i=Do.get(n);return i||(i=Pa(n),Do.set(n,i)),i},{reset(){Do=new Oi(Pe.print||2e3)}});di.reset();D&&ho("print",()=>Do?Do.size:0);function he(n){return!!(n&&typeof n=="object"&&typeof n.__ref=="string")}var qu={kind:w.FIELD,name:{kind:w.NAME,value:"__typename"}},mi=Object.assign(function(n){return mt(n,{SelectionSet:{enter(i,e,t){if(t&&t.kind===w.OPERATION_DEFINITION)return;let{selections:r}=i;if(!r||r.some(s=>s.kind===w.FIELD&&(s.name.value==="__typename"||s.name.value.lastIndexOf("__",0)===0)))return;let a=t;if(!(a.kind===w.FIELD&&a.directives&&a.directives.some(s=>s.name.value==="export")))return S(f({},i),{selections:[...r,qu]})}}})},{added(n){return n===qu}});function So(n){return n===7||n===8}function Vi(n){return!So(n)}function mc(n,{client:i}){let e={query:n.query,variables:n.variables||{},extensions:n.extensions||{},operationName:Xe(n.query),operationType:et(n.query).operation},t=f({},n.context),r=a=>{typeof a=="function"?t=f(f({},t),a(o())):t=f(f({},t),a)},o=()=>Object.freeze(f({},t));return Object.defineProperty(e,"setContext",{enumerable:!1,value:r}),Object.defineProperty(e,"getContext",{enumerable:!1,value:o}),Object.defineProperty(e,"client",{enumerable:!1,value:i}),e}var Cr=class n{static empty(){return new n(()=>Ft)}static from(i){if(i.length===0)return n.empty();let[e,...t]=i;return e.concat(...t)}static split(i,e,t=new n((r,o)=>o(r))){let r=new n((o,a)=>{let s=i(o);return D&&typeof s!="boolean"&&D&&C.warn(65,s),s?e.request(o,a):t.request(o,a)});return Object.assign(r,{left:e,right:t})}static execute(i,e,t){return i.request(mc(e,t),()=>(D&&D&&C.warn(66),Ft))}static concat(...i){return n.from(i)}constructor(i){i&&(this.request=i)}split(i,e,t){return this.concat(n.split(i,e,t))}concat(...i){return i.length===0?this:i.reduce(this.combine.bind(this),this)}combine(i,e){let t=new n((r,o)=>i.request(r,a=>e.request(a,o)));return Object.assign(t,{left:i,right:e})}request(i,e){throw Ye(67)}left;right};var Bi=Cr.execute;var kr=class{assumeImmutableResults=!1;lookupFragment(i){return null}getRootTypename(i){return Ll(i)}getScalar(i){}getScalarTypeForField(i,e){}configuresScalars(){return!1}serializeVariables(i,e){return e}batch(i){let e=typeof i.optimistic=="string"?i.optimistic:i.optimistic===!1?null:void 0,t;return this.performTransaction(()=>t=i.update(this),e),t}recordOptimisticTransaction(i,e){this.performTransaction(i,e)}transformDocument(i){return i}transformForLink(i){return i}identify(i){}gc(){return[]}modify(i){return!1}readQuery(i,e=!!i.optimistic){return this.read(S(f({},i),{rootId:i.id||"ROOT_QUERY",optimistic:e}))}fragmentWatches=new Je(!0);watchFragment(i){let{fragment:e,fragmentName:t,from:r}=i,o=this.getFragmentDoc(e,t),s=(Array.isArray(r)?r:[r]).map(p=>{let g=p==null?p:this.toCacheId(p);if(D){let b=t||mo(e).name.value;g===void 0&&D&&C.warn(128,b)}return g===void 0?null:g});if(!Array.isArray(r)){let p=this.watchSingleFragment(s[0],o,i);return r===null?p:wo(p,Symbol.for("apollo.transform.individualResult"),g=>S(f({},g),{data:g.data??{}}))}let l;function c(p){let g=p.reduce((b,_,v)=>(b.data.push(_.data),b.complete&&=_.complete,b.dataState=b.complete?"complete":"partial",_.missing&&(b.missing||={},b.missing[v]=_.missing),b),{data:[],dataState:"complete",complete:!0});return ue(l,g)||(l=g),l}if(s.length===0)return cv;let m=!1,u=s.map(p=>this.watchSingleFragment(p,o,i)),h=Ul(u).pipe(ne(c),st({subscribe:()=>m=!0,unsubscribe:()=>m=!1}),Zt({bufferSize:1,refCount:!0}));return Object.assign(h,{getCurrentResult:()=>{if(m&&l)return l;let p=u.map(g=>g.getCurrentResult());return c(p)}})}onAfterBroadcast=i=>i();watchSingleFragment(i,e,t){if(i===null)return lv;let{optimistic:r=!0,variables:o}=t,a=[e,ut({id:i,optimistic:r,variables:o})],s=this.fragmentWatches.lookupArray(a);if(!s.observable){let u=function(p){let g=p.result;return(!m||!xo(e,{data:m.data},{data:g},t.variables))&&(m={data:g,dataState:p.complete?"complete":"partial",complete:p.complete},p.missing&&(m.missing=p.missing.missing)),m};var l=u;let c=!1,m,h=new Ee(p=>{c=!0;let g=this.watch({variables:o,returnPartialData:!0,id:i,query:e,optimistic:r,immediate:!0,callback:b=>{h.dirty=!0,this.onAfterBroadcast(()=>{p.next(u(b)),h.dirty=!1})}});return()=>{c=!1,g(),this.fragmentWatches.removeArray(a)}}).pipe(to(),kn({connector:()=>new rr(1),resetOnRefCountZero:()=>ha(0)}));s.observable=Object.assign(h,{dirty:!1,getCurrentResult:()=>c&&m?m:u(this.diff({id:i,query:e,returnPartialData:!0,optimistic:r,variables:o}))})}return s.observable}getFragmentDoc=rn(Wl,{max:Pe["cache.fragmentQueryDocuments"]||1e3,cache:_n,makeCacheKey:dc(this)});readFragment(i,e=!!i.optimistic){let t=i.from!==void 0?this.toCacheId(i.from):i.id;return this.read(S(f({},i),{query:this.getFragmentDoc(i.fragment,i.fragmentName),rootId:t,optimistic:e}))}writeQuery(r){var o=r,{id:i,data:e}=o,t=Be(o,["id","data"]);return this.write(Object.assign(t,{dataId:i||"ROOT_QUERY",result:e}))}writeFragment(o){var a=o,{data:i,fragment:e,fragmentName:t}=a,r=Be(a,["data","fragment","fragmentName"]);let s=r.from!==void 0?this.toCacheId(r.from):r.id;return this.write(Object.assign(r,{query:this.getFragmentDoc(e,t),dataId:s,result:i}))}updateQuery(i,e){return this.batch({update(t){let r=t.readQuery(i),o=e(r);return o==null?r:(t.writeQuery(S(f({},i),{data:o})),o)}})}updateFragment(i,e){return this.batch({update(t){let r=t.readFragment(i),o=e(r);return o==null?r:(t.writeFragment(S(f({},i),{data:o})),o)}})}toCacheId(i){return typeof i=="string"?i:this.identify(i)}};D&&(kr.prototype.getMemoryInternals=Yl);var Gu=Object.freeze({data:null,dataState:"complete",complete:!0}),lv=Object.assign(new Ee(n=>{n.next(Gu)}),{dirty:!1,getCurrentResult:()=>Gu}),Qu=Object.freeze({data:[],dataState:"complete",complete:!0}),cv=Object.assign(new Ee(n=>{n.next(Qu)}),{getCurrentResult:()=>Qu});var Eo=class n extends Error{message;path;query;variables;constructor(i,e,t,r){if(super(i),this.message=i,this.path=e,this.query=t,this.variables=r,this.name="MissingFieldError",Array.isArray(this.path)){this.missing=this.message;for(let o=this.path.length-1;o>=0;--o)this.missing={[this.path[o]]:this.missing}}else this.missing=this.path;this.__proto__=n.prototype}missing};var{hasOwnProperty:Ze}=Object.prototype;function Ha({__typename:n,id:i,_id:e},t){if(typeof n=="string"){t&&(t.keyObject=i!=null?{id:i}:e!=null?{_id:e}:void 0);let r="id";if(i==null&&e!=null&&(i=e,r="_id"),i!=null)return t?.serializeKeyField&&(i=t.serializeKeyField(n,r,i)),`${n}:${typeof i=="number"||typeof i=="string"?i:JSON.stringify(i)}`}}var dv={dataIdFromObject:Ha,resultCaching:!0};function $u(n){return Tt(dv,n)}function Ku(n,i){return he(i)?n.get(i.__ref,"__typename"):i&&i.__typename}var uc=/^[_a-z][_0-9a-z]*/i;function $t(n){let i=n.match(uc);return i?i[0]:n}function ja(n,i,e){return Le(i)?Ae(i)?i.every(t=>ja(n,t,e)):n.selections.every(t=>{if(jt(t)&&yn(t,e)){let r=ft(t);return Ze.call(i,r)&&(!t.selectionSet||ja(t.selectionSet,i[r],e))}return!0}):!1}function ui(n){return Le(n)&&!he(n)&&!Ae(n)}function Yu(){return new wt}function Ua(n,i){let e=Vt(Bt(n));return{fragmentMap:e,lookupFragment(t){let r=e[t];return!r&&i&&(r=i.lookup(t)),r||null}}}function za(n){switch(n.kind){case w.NAMED_TYPE:return n.name.value;case w.LIST_TYPE:return`[${za(n.type)}]`;case w.NON_NULL_TYPE:return za(n.type)}}var Wa={},hc=()=>Wa,Xu={},ji=class{policies;group;data={};constructor(i,e){this.policies=i,this.group=e}toObject(){return f({},this.data)}has(i){return this.lookup(i,!0)!==void 0}get(i,e){if(this.group.depend(i,e),Ze.call(this.data,i)){let t=this.data[i];if(t&&Ze.call(t,e))return t[e]}if(e==="__typename"&&Ze.call(this.policies.rootTypenamesById,i))return this.policies.rootTypenamesById[i];if(this instanceof wn)return this.parent.get(i,e)}lookup(i,e){if(e&&this.group.depend(i,"__exists"),Ze.call(this.data,i))return this.data[i];if(this instanceof wn)return this.parent.lookup(i,e);if(this.policies.rootTypenamesById[i])return{}}merge(i,e){let t;he(i)&&(i=i.__ref),he(e)&&(e=e.__ref);let r=typeof i=="string"?this.lookup(t=i):i,o=typeof e=="string"?this.lookup(t=e):e;if(!o)return;C(typeof t=="string",109),o=this.coerceStoreObject(o,(s,l)=>s.coerceToParsed(l),o.__typename||r?.__typename||this.policies.rootTypenamesById[t]);let a=new wt({reconciler:mv}).merge(r,o);if(this.data[t]=a,a!==r&&(delete this.refs[t],this.group.caching)){let s={};r||(s.__exists=1),Object.keys(o).forEach(l=>{if(!r||r[l]!==a[l]){s[l]=1;let c=$t(l);c!==l&&!this.policies.hasKeyArgs(a.__typename,c)&&(s[c]=1),a[l]===void 0&&!(this instanceof wn)&&delete a[l]}}),s.__typename&&!(r&&r.__typename)&&this.policies.rootTypenamesById[t]===a.__typename&&delete s.__typename,Object.keys(s).forEach(l=>this.group.dirty(t,l))}}modify(i,e,t){let r=this.lookup(i);if(r){let o={},a=!1,s=!0,l={DELETE:Wa,INVALIDATE:Xu,isReference:he,toReference:this.toReference,canRead:this.canRead,readField:(c,m)=>this.policies.readField(typeof c=="string"?{fieldName:c,from:m||vn(i)}:c,{store:this})};if(Object.keys(r).forEach(c=>{let m=$t(c),u=r[c];if(u===void 0)return;let h=typeof e=="function"?e:e[c]||(t?void 0:e[m]);if(h){let p=h===hc?Wa:h(li(u),S(f({},l),{fieldName:m,storeFieldName:c,storage:this.getStorage(i,c)}));if(p===Xu)this.group.dirty(i,c);else if(p===Wa&&(p=void 0),p!==u&&(o[c]=p,a=!0,u=p,D)){let g=b=>{if(this.lookup(b.__ref)===void 0)return D&&C.warn(110,b),!0};if(he(p))g(p);else if(Array.isArray(p)){let b=!1,_;for(let v of p){if(he(v)){if(b=!0,g(v))break}else if(typeof v=="object"&&v){let[A]=this.policies.identify(v);A&&(_=v)}if(b&&_!==void 0){D&&C.warn(111,_);break}}}}}u!==void 0&&(s=!1)}),a)return this.merge(i,o),s&&(this instanceof wn?this.data[i]=void 0:delete this.data[i],this.group.dirty(i,"__exists")),!0}return!1}delete(i,e,t){let r=this.lookup(i);if(r){let o=this.getFieldValue(r,"__typename"),a=e&&t?this.policies.getStoreFieldName({typename:o,fieldName:e,args:t}):e;return this.modify(i,a?{[a]:hc}:hc,!!t)}return!1}evict(i,e){let t=!1;return i.id&&(Ze.call(this.data,i.id)&&(t=this.delete(i.id,i.fieldName,i.args)),this instanceof wn&&this!==e&&(t=this.parent.evict(i,e)||t),(i.fieldName||t)&&this.group.dirty(i.id,i.fieldName||"__exists")),t}clear(){this.replace(null)}extract(){let i=this.toObject();this.hasScalarConfig()&&(i=Object.fromEntries(Object.entries(i).map(([t,r])=>[t,r&&this.coerceStoreObject(r,(o,a)=>o.coerceToSerialized(a),r?.__typename||this.policies.rootTypenamesById[t])])));let e=[];return this.getRootIdSet().forEach(t=>{Ze.call(this.policies.rootTypenamesById,t)||e.push(t)}),e.length&&(i.__META={extraRootIds:e.sort()}),i}hasScalarConfig(){return!!this.policies.cache.config.scalars}coerceStoreObject(i,e,t=i.__typename){if(!t||!this.hasScalarConfig())return i;let r=!1,o=Object.entries(i).map(([a,s])=>{let l=$t(a),c=this.policies.getScalarTypeForField(t,l),m=this.coerceValue(s,e,c,`${t}.${l}`);return r||=m!==s,[a,m]});return r?Object.fromEntries(o):i}coerceValue(i,e,t,r){if(i==null)return i;if(t){let o=In(t);if(o){if(Array.isArray(i))return i.map(s=>this.coerceValue(s,e,o[1],r));D&&D&&C.warn(112,r,t,zt(t))}let a=this.policies.cache.getScalar(zt(t));if(a)return e(a,i)}return Array.isArray(i)?i.map(o=>this.coerceValue(o,e,t,r)):go(i)&&"__typename"in i?this.coerceStoreObject(i,e):i}replace(i){if(Object.keys(this.data).forEach(t=>{i&&Ze.call(i,t)||this.delete(t)}),i){let e=i,{__META:t}=e,r=Be(e,["__META"]);Object.keys(r).forEach(o=>{this.merge(o,r[o])}),t&&t.extraRootIds.forEach(this.retain,this)}}rootIds={};retain(i){return this.rootIds[i]=(this.rootIds[i]||0)+1}release(i){if(this.rootIds[i]>0){let e=--this.rootIds[i];return e||delete this.rootIds[i],e}return 0}getRootIdSet(i=new Set){return Object.keys(this.rootIds).forEach(i.add,i),this instanceof wn?this.parent.getRootIdSet(i):Object.keys(this.policies.rootTypenamesById).forEach(i.add,i),i}gc(){let i=this.getRootIdSet(),e=this.toObject();i.forEach(r=>{Ze.call(e,r)&&(Object.keys(this.findChildRefIds(r)).forEach(i.add,i),delete e[r])});let t=Object.keys(e);if(t.length){let r=this;for(;r instanceof wn;)r=r.parent;t.forEach(o=>r.delete(o))}return t}refs={};findChildRefIds(i){if(!Ze.call(this.refs,i)){let e=this.refs[i]={},t=this.data[i];if(!t)return e;let r=new Set([t]);r.forEach(o=>{he(o)&&(e[o.__ref]=!0),Le(o)&&Object.keys(o).forEach(a=>{let s=o[a];Le(s)&&r.add(s)})})}return this.refs[i]}makeCacheKey(){return this.group.keyMaker.lookupArray(arguments)}getFieldValue=(i,e)=>li(he(i)?this.get(i.__ref,e):i&&i[e]);canRead=i=>he(i)?this.has(i.__ref):typeof i=="object";toReference=(i,e)=>{if(typeof i=="string")return vn(i);if(he(i))return i;let[t]=this.policies.identify(i);if(t){let r=vn(t);return e&&this.merge(t,i),r}};get supportsResultCaching(){return this.group.caching}},qa=class{caching;parent;d=null;keyMaker;constructor(i,e=null){this.caching=i,this.parent=e,this.resetCaching()}resetCaching(){this.d=this.caching?vo():null,this.keyMaker=new Je}depend(i,e){if(this.d){this.d(pc(i,e));let t=$t(e);t!==e&&this.d(pc(i,t)),this.parent&&this.parent.depend(i,e)}}dirty(i,e){this.d&&this.d.dirty(pc(i,e),e==="__exists"?"forget":"setDirty")}};function pc(n,i){return i+"#"+n}function _c(n,i){Fn(n)&&n.group.depend(i,"__exists")}var fc=class extends ji{constructor({policies:i,resultCaching:e=!0,seed:t}){super(i,new qa(e)),t&&this.replace(t)}stump=new gc(this);addLayer(i,e){return this.stump.addLayer(i,e)}removeLayer(){return this}storageTrie=new Je;getStorage(){return this.storageTrie.lookupArray(arguments)}};ji.Root=fc;var wn=class n extends ji{id;parent;replay;group;constructor(i,e,t,r){super(e.policies,r),this.id=i,this.parent=e,this.replay=t,this.group=r,t(this)}addLayer(i,e){return new n(i,this,e,this.group)}removeLayer(i){let e=this.parent.removeLayer(i);return i===this.id?(this.group.caching&&Object.keys(this.data).forEach(t=>{let r=this.data[t],o=e.lookup(t);o?r?r!==o&&Object.keys(r).forEach(a=>{ue(r[a],o[a])||this.group.dirty(t,a)}):(this.group.dirty(t,"__exists"),Object.keys(o).forEach(a=>{this.group.dirty(t,a)})):this.delete(t)}),e):e===this.parent?this:e.addLayer(this.id,this.replay)}toObject(){return f(f({},this.parent.toObject()),this.data)}findChildRefIds(i){let e=this.parent.findChildRefIds(i);return Ze.call(this.data,i)?f(f({},e),super.findChildRefIds(i)):e}getStorage(...i){let e=this.parent;for(;e.parent;)e=e.parent;return e.getStorage(...i)}},gc=class extends wn{constructor(i){super("EntityStore.Stump",i,()=>{},new qa(i.group.caching,i.group))}removeLayer(){return this}merge(i,e){return this.parent.merge(i,e)}};function mv(n,i,e){let t=n[e],r=i[e];return ue(t,r)?t:r}function Fn(n){return!!(n&&n.supportsResultCaching)}var Dr=new Rn;function Zu(n){let i=n.directives?.find(({name:t})=>t.value==="unmask");if(!i)return"mask";let e=i.arguments?.find(({name:t})=>t.value==="mode");return D&&e&&(e.value.kind===w.VARIABLE?D&&C.warn(46):e.value.kind!==w.STRING?D&&C.warn(47):e.value.value!=="migrate"&&D&&C.warn(48,e.value.value)),e&&"value"in e.value&&e.value.value==="migrate"?"migrate":"unmask"}function Ga(n,i,e){return Dr.withValue(!0,()=>{let t=Mo(n,i,e,!1);return Object.isFrozen(n)&&li(t),t})}function uv(n,i){if(i.has(n))return i.get(n);let e=Array.isArray(n)?[]:{};return i.set(n,e),e}function Mo(n,i,e,t,r){let{knownChanged:o}=e,a=uv(n,e.mutableTargets);if(Array.isArray(n)){for(let[s,l]of Array.from(n.entries())){if(l===null){a[s]=null;continue}let c=Mo(l,i,e,t,D?`${r||""}[${s}]`:void 0);o.has(c)&&o.add(a),a[s]=c}return o.has(a)?a:n}for(let s of i.selections){let l;if(t&&o.add(a),s.kind===w.FIELD){let c=ft(s),m=s.selectionSet;if(l=a[c]||n[c],l===void 0)continue;if(m&&l!==null){let u=Mo(n[c],m,e,t,D?`${r||""}.${c}`:void 0);o.has(u)&&(l=u)}D||(a[c]=l),D&&(t&&c!=="__typename"&&!Object.getOwnPropertyDescriptor(a,c)?.value?Object.defineProperty(a,c,hv(c,l,r||"",e.operationName,e.operationType)):(delete a[c],a[c]=l))}if(s.kind===w.INLINE_FRAGMENT&&(!s.typeCondition||e.cache.fragmentMatches(s,n.__typename))&&(l=Mo(n,s.selectionSet,e,t,r)),s.kind===w.FRAGMENT_SPREAD){let c=s.name.value,m=e.fragmentMap[c]||(e.fragmentMap[c]=e.cache.lookupFragment(c));C(m,41,c);let u=Zu(s);u!=="mask"&&(l=Mo(n,m.selectionSet,e,u==="migrate",r))}o.has(l)&&o.add(a)}return"__typename"in n&&!("__typename"in a)&&(a.__typename=n.__typename),Object.keys(a).length!==Object.keys(n).length&&o.add(a),o.has(a)?a:n}function hv(n,i,e,t,r){let o=()=>(Dr.getValue()||(D&&C.warn(42,t?`${r} '${t}'`:`anonymous ${r}`,`${e}.${n}`.replace(/^\./,"")),o=()=>i),i);return{get(){return o()},set(a){o=()=>a},enumerable:!0,configurable:!0}}function bc(n,i,e,t){let r=i.definitions.filter(a=>a.kind===w.FRAGMENT_DEFINITION);typeof t>"u"&&(C(r.length===1,43,r.length),t=r[0].name.value);let o=r.find(a=>a.name.value===t);return C(!!o,44,t),n==null||ue(n,{})?n:Ga(n,o.selectionSet,{operationType:"fragment",operationName:o.name.value,fragmentMap:Vt(Bt(i)),cache:e,mutableTargets:new WeakMap,knownChanged:new WeakSet})}function vc(n,i,e){let t=et(i);return C(t,45),n==null?n:Ga(n,t.selectionSet,{operationType:t.operation,operationName:t.name?.value,fragmentMap:Vt(Bt(i)),cache:e,mutableTargets:new WeakMap,knownChanged:new WeakSet})}var Ju={};function yc(n){let i=JSON.stringify(n);return Ju[i]||(Ju[i]={})}function xc(n){let i=yc(n);return i.keyFieldsFn||(i.keyFieldsFn=(e,t)=>{let{serializeKeyField:r}=t,o=l=>r?(c,m)=>{let u=l(c,m),h=c===t.storeObject||c===e?t.typename:l(c,"__typename");return typeof h=="string"?r(h,m,u):u}:l,a=o((l,c)=>t.readField(c,l)),s=t.keyObject=Cc(n,l=>{let c=Sr(t.storeObject,l,a);return c===void 0&&e!==t.storeObject&&Ze.call(e,l[0])&&(c=Sr(e,l,o(th))),C(c!==void 0,114,l.join("."),e),c});return`${t.typename}:${JSON.stringify(s)}`})}function wc(n){let i=yc(n);return i.keyArgsFn||(i.keyArgsFn=(e,{field:t,variables:r,fieldName:o})=>{let a=Cc(n,l=>{let c=l[0],m=c.charAt(0);if(m==="@"){if(t&&Pi(t.directives)){let u=c.slice(1),h=t.directives.find(g=>g.name.value===u),p=h&&Ri(h,r);return p&&Sr(p,l.slice(1))}return}if(m==="$"){let u=c.slice(1);if(r&&Ze.call(r,u)){let h=l.slice(0);return h[0]=u,Sr(r,h)}return}if(e)return Sr(e,l)}),s=JSON.stringify(a);return(e||s!=="{}")&&(o+=":"+s),o})}function Cc(n,i){let e=new wt;return eh(n).reduce((t,r)=>{let o=i(r);if(o!==void 0){for(let a=r.length-1;a>=0;--a)o={[r[a]]:o};t=e.merge(t,o)}return t},{})}function eh(n){let i=yc(n);if(!i.paths){let e=i.paths=[],t=[];n.forEach((r,o)=>{Ae(r)?(eh(r).forEach(a=>e.push(t.concat(a))),t.length=0):(t.push(r),Ae(n[o+1])||(e.push(t.slice(0)),t.length=0))})}return i.paths}function th(n,i){return n[i]}function Sr(n,i,e){return e=e||th,nh(i.reduce(function t(r,o){return Ae(r)?r.map(a=>t(a,o)):r&&e(r,o)},n))}function nh(n){return Le(n)?Ae(n)?n.map(nh):Cc(Object.keys(n).sort(),i=>Sr(n,i)):n}var kc=new Rn,ih=new WeakMap;function To(n){let i=ih.get(n);return i||ih.set(n,i={vars:new Set,dep:vo()}),i}function Dc(n){To(n).vars.forEach(i=>i.forgetCache(n))}function rh(n){To(n).vars.forEach(i=>i.attachCache(n))}function Sc(n){let i=new Set,e=new Set,t=function(o){if(arguments.length>0){if(n!==o){n=o,i.forEach(s=>{To(s).dep.dirty(t),pv(s)});let a=Array.from(e);e.clear(),a.forEach(s=>s(n))}}else{let a=kc.getValue();a&&(r(a),To(a).dep(t))}return n};t.onNextChange=o=>(e.add(o),()=>{e.delete(o)});let r=t.attachCache=o=>(i.add(o),To(o).vars.add(t),t);return t.forgetCache=o=>i.delete(o),t}function pv(n){n.broadcastWatches&&n.broadcastWatches()}function Mc(n){return n.args!==void 0?n.args:n.field?Ri(n.field,n.variables):null}var fv=()=>{},oh=(n,i)=>i.fieldName,ah=(n,i,{mergeObjects:e})=>e(n,i),sh=(n,i)=>i,lh=(n,i,{streamFieldInfo:e,existingData:t})=>{if(!n&&!t)return i;let r=[],o=n??t,a=e?.isLastChunk?i.length:Math.max(o.length,i.length);for(let s=0;s<a;s++)r[s]=i[s]===void 0?o[s]:i[s];return r},Qa=class{config;warnedForMissingPossibleTypes=new Je(!0);typePolicies={};toBeAdded={};supertypeMap=new Map;fuzzySubtypes=new Map;cache;rootIdsByTypename={};rootTypenamesById={};usingPossibleTypes=!1;constructor(i){this.config=i,this.config=f({dataIdFromObject:Ha},i),this.cache=this.config.cache,this.setRootTypename("Query"),this.setRootTypename("Mutation"),this.setRootTypename("Subscription"),i.possibleTypes&&this.addPossibleTypes(i.possibleTypes),i.typePolicies&&this.addTypePolicies(i.typePolicies)}identify(i,e){let t=this,r=e&&(e.typename||e.storeObject?.__typename)||i.__typename;if(r===this.rootTypenamesById.ROOT_QUERY)return["ROOT_QUERY"];let o=e&&e.storeObject||i,a=S(f({},e),{typename:r,storeObject:o,readField:e&&e.readField||((...m)=>{let u=$a(m,o);return t.readField(u,{store:t.cache.data,variables:u.variables})})});this.cache.configuresScalars()&&(a.serializeKeyField=(m,u,h)=>this.serializeScalarValue(h,this.getScalarTypeForField(m,u)));let s,l=r&&this.getTypePolicy(r),c=l&&l.keyFn||this.config.dataIdFromObject;return Dr.withValue(!0,()=>{for(;c;){let m=c(f(f({},i),o),a);if(Ae(m))c=xc(m);else{s=m;break}}}),s=s?String(s):void 0,a.keyObject?[s,a.keyObject]:[s]}addTypePolicies(i){Object.keys(i).forEach(e=>{let s=i[e],{queryType:t,mutationType:r,subscriptionType:o}=s,a=Be(s,["queryType","mutationType","subscriptionType"]);t&&this.setRootTypename("Query",e),r&&this.setRootTypename("Mutation",e),o&&this.setRootTypename("Subscription",e),Ze.call(this.toBeAdded,e)?this.toBeAdded[e].push(a):this.toBeAdded[e]=[a]})}updateTypePolicy(i,e,t){let r=this.getTypePolicy(i),{keyFields:o,fields:a}=e;function s(l,c){l.merge=typeof c=="function"?c:c===!0?ah:c===!1?sh:l.merge}s(r,e.merge),r.keyFn=o===!1?fv:Ae(o)?xc(o):typeof o=="function"?o:r.keyFn,a&&Object.keys(a).forEach(l=>{let c=t[l];(!c||c?.typename!==i)&&(c=t[l]={typename:i});let m=a[l];if(typeof m=="function")c.scalar?D&&Ec(i,l,c.scalar,"read"):c.read=m;else{let{keyArgs:u,read:h,merge:p,scalar:g}=m;g&&(c.scalar=g),c.scalar&&(D&&((h!==void 0||c.read!==void 0)&&Ec(i,l,c.scalar,"read"),(p!==void 0||c.merge!==void 0)&&Ec(i,l,c.scalar,"merge")),c.read=h=void 0,c.merge=p=void 0),c.keyFn=u===!1?oh:Ae(u)?wc(u):typeof u=="function"?u:c.keyFn,typeof h=="function"&&(c.read=h),s(c,p)}c.read&&c.merge&&(c.keyFn=c.keyFn||oh)})}setRootTypename(i,e=i){let t="ROOT_"+i.toUpperCase(),r=this.rootTypenamesById[t];e!==r&&(C(!r||r===i,115,i),r&&delete this.rootIdsByTypename[r],this.rootIdsByTypename[e]=t,this.rootTypenamesById[t]=e)}addPossibleTypes(i){this.usingPossibleTypes=!0,Object.keys(i).forEach(e=>{this.getSupertypeSet(e,!0),i[e].forEach(t=>{this.getSupertypeSet(t,!0).add(e);let r=t.match(uc);(!r||r[0]!==t)&&this.fuzzySubtypes.set(t,new RegExp(t))})})}getTypePolicy(i){if(!Ze.call(this.typePolicies,i)){let t=this.typePolicies[i]={};t.fields={};let r=this.supertypeMap.get(i);!r&&this.fuzzySubtypes.size&&(r=this.getSupertypeSet(i,!0),this.fuzzySubtypes.forEach((o,a)=>{if(o.test(i)){let s=this.supertypeMap.get(a);s&&s.forEach(l=>r.add(l))}})),r&&r.size&&r.forEach(o=>{let l=this.getTypePolicy(o),{fields:a}=l,s=Be(l,["fields"]);Object.assign(t,s),Object.assign(t.fields,a)})}let e=this.toBeAdded[i];return e&&e.length&&e.splice(0).forEach(t=>{this.updateTypePolicy(i,t,this.typePolicies[i].fields)}),this.typePolicies[i]}getFieldPolicy(i,e){if(i)return this.getTypePolicy(i).fields[e]}getSupertypeSet(i,e){let t=this.supertypeMap.get(i);return!t&&e&&this.supertypeMap.set(i,t=new Set),t}fragmentMatches(i,e,t,r){if(!i.typeCondition)return!0;if(!e)return!1;let o=i.typeCondition.name.value;if(e===o)return!0;if(this.usingPossibleTypes&&this.supertypeMap.has(o)){let a=this.getSupertypeSet(e,!0),s=[a],l=u=>{let h=this.getSupertypeSet(u,!1);h&&h.size&&s.indexOf(h)<0&&s.push(h)},c=!!(t&&this.fuzzySubtypes.size),m=!1;for(let u=0;u<s.length;++u){let h=s[u];if(h.has(o))return a.has(o)||(m&&D&&C.warn(116,e,o),a.add(o)),!0;h.forEach(l),c&&u===s.length-1&&ja(i.selectionSet,t,r)&&(c=!1,m=!0,this.fuzzySubtypes.forEach((p,g)=>{let b=e.match(p);b&&b[0]===e&&l(g)}))}}else{let a=this.warnedForMissingPossibleTypes,s=[i,e];a.peekArray(s)||(a.lookupArray(s),D&&C.warn(117,i.kind===w.FRAGMENT_DEFINITION?"fragment `"+i.name.value+"`":"inline fragment",o,e,e))}return!1}hasKeyArgs(i,e){let t=this.getFieldPolicy(i,e);return!!(t&&t.keyFn)}getStoreFieldName(i){let{typename:e,fieldName:t}=i,r=this.getFieldPolicy(e,t),o,a=r&&r.keyFn;if(a&&e){let s={typename:e,fieldName:t,field:i.field||null,variables:i.variables},l=Mc(i);for(;a;){let c=a(l,s);if(Ae(c))a=wc(c);else{o=c||t;break}}}return o===void 0&&(o=i.field?ac(i.field,i.variables):fo(t,Mc(i))),o===!1?t:t===$t(o)?o:t+":"+o}getScalarTypeForField(i,e){return this.getFieldPolicy(i,e)?.scalar}serializeScalarValue(i,e){if(i==null||!e)return i;let t=In(e);if(t&&Array.isArray(i))return i.map(o=>this.serializeScalarValue(o,t[1]));let r=this.cache.getScalar(zt(e));return r?r.coerceToSerialized(i):i}readField(i,e){let t=i.from;if(!t||!(i.field||i.fieldName))return;if(i.typename===void 0){let m=e.store.getFieldValue(t,"__typename");m&&(i.typename=m)}let o=this.getStoreFieldName(i),a=$t(o),s=e.store.getFieldValue(t,o),l=this.getFieldPolicy(i.typename,a),c=l&&l.read;if(c){let m=ch(this,t,i,e,e.store.getStorage(he(t)?t.__ref:t,o));return kc.withValue(this.cache,c,[s,m])}return s}getReadFunction(i,e){let t=this.getFieldPolicy(i,e);return t&&t.read}getMergeFunction(i,e,t){let r=this.getFieldPolicy(i,e),o=r&&r.merge;return!o&&t&&(r=this.getTypePolicy(t),o=r&&r.merge),o}runMergeFunction(i,e,{field:t,typename:r,merge:o,path:a},s,l){let c=i;if(o===ah)return dh(s.store)(i,e);if(o===sh)return e;s.overwrite&&(i=void 0);let m=s.extensions?.[xn]?.deref()?.peekArray(a);if(m){let{current:h,previous:p}=m;if(p&&ue(p.incoming,e)&&ue(p.streamFieldInfo,h))return p.result}let u=o(i,e,gv(this,void 0,{typename:r,fieldName:t.name.value,field:t,variables:s.variables,path:a},s,l||{},c));return m&&(m.previous={incoming:e,streamFieldInfo:m.current,result:u}),u}};function ch(n,i,e,t,r){let o=n.getStoreFieldName(e),a=$t(o),s=e.variables||t.variables,{toReference:l,canRead:c}=t.store;return{args:Mc(e),field:e.field||null,fieldName:a,storeFieldName:o,variables:s,isReference:he,toReference:l,storage:r,cache:n.cache,canRead:c,readField(...m){return n.readField($a(m,i,s),t)},mergeObjects:dh(t.store)}}function gv(n,i,e,t,r,o){var l;let a=S(f({},ch(n,i,e,t,r)),{extensions:t.extensions,existingData:o}),s=t.extensions;if(s&&xn in s){let c=s,{[l=xn]:m}=c,u=Be(c,[ma(l)]),h=m?.deref()?.peekArray(e.path);h&&(a.streamFieldInfo=h.current),a.extensions=Object.keys(u).length===0?void 0:u}return a}function $a(n,i,e){let{0:t,1:r,length:o}=n,a;return typeof t=="string"?a={fieldName:t,from:o>1?r:i}:(a=f({},t),Ze.call(a,"from")||(a.from=i)),D&&a.from===void 0&&D&&C.warn(118,co(Array.from(n))),a.variables===void 0&&(a.variables=e),a}function dh(n){return function(e,t){if(Ae(e)||Ae(t))throw Ye(119);if(Le(e)&&Le(t)){let r=n.getFieldValue(e,"__typename"),o=n.getFieldValue(t,"__typename");if(r&&o&&r!==o)return t;if(he(e)&&ui(t))return n.merge(e.__ref,t),e;if(ui(e)&&he(t))return n.merge(e,t.__ref),t;if(ui(e)&&ui(t))return f(f({},e),t)}return t}}function Ec(n,i,e,t){D&&C.warn(120,`${n}.${i}`,e,t)}function mh(n){return[n.selectionSet,n.objectOrReference,n.context]}var Ka=class{executeSelectionSet;executeSubSelectedArray;prunePartialStreamArray;prunePartialBoundaries;config;knownResults=new WeakMap;keyMaker=new Je;constructor(i){this.config=i,this.executeSelectionSet=rn(e=>{let t=mh(e),r=this.executeSelectionSet.peek(...t);return r||(_c(e.context.store,e.enclosingRef.__ref),this.execSelectionSetImpl(e))},{max:Pe["inMemoryCache.executeSelectionSet"]||5e4,keyArgs:mh,makeCacheKey(e,t,r){if(Fn(r.store))return r.store.makeCacheKey(e,he(t)?t.__ref:t,r.varString)}}),this.executeSubSelectedArray=rn(e=>(_c(e.context.store,e.enclosingRef.__ref),this.execSubSelectedArrayImpl(e)),{max:Pe["inMemoryCache.executeSubSelectedArray"]||1e4,makeCacheKey({field:e,array:t,context:r}){if(Fn(r.store))return r.store.makeCacheKey(e,t,r.varString)}}),this.prunePartialBoundaries=rn(e=>this.prunePartialBoundariesImpl(e),{max:Pe["inMemoryCache.prunePartialBoundaries"]||2e4,makeCacheKey:({boundaries:e,context:t,selectionSet:r})=>{if(Fn(t.store))return this.keyMaker.lookup(r,e,t.streamInfo,t.isDeferPending)}}),this.prunePartialStreamArray=rn(e=>{let{field:t,context:r,path:o}=e;return vr(t,r.variables)&&r.streamInfo?.lookupArray(o).state.depend(),this.prunePartialStreamArrayImpl(e)},{max:Pe["inMemoryCache.prunePartialStreamArray"]||2e4,makeCacheKey:({field:e,context:t,boundaries:r})=>{if(Fn(t.store))return this.keyMaker.lookup(e,r,t.streamInfo,t.isDeferPending)}})}diffQueryAgainstStore(s){var l=s,{store:i,query:e,rootId:t="ROOT_QUERY",variables:r,returnPartialData:o=!0}=l,a=Be(l,["store","query","rootId","variables","returnPartialData"]);let c=Object.hasOwn(a,Qt),m=this.config.cache.policies;r=Tt(Fi(uo(e)),r);let u=vn(t),h=f(f({store:i,query:e,policies:m,variables:r,varString:ut(r)},Ua(e,this.config.fragments)),a[Qt]),p=this.executeSelectionSet({selectionSet:Tn(e).selectionSet,objectOrReference:u,enclosingRef:u,context:h});if(c&&vv(p,h)){let le=this.prunePartialBoundaries({selectionSet:Tn(e).selectionSet,data:p.result,boundaries:p.partialBoundaries,context:h,path:[]});(!(p.result!==le.result)||!o)&&(p={result:le.result,partialBoundaries:p.partialBoundaries,dataState:le.dataState})}let{result:g,dataState:b,missing:_}=p,v=!!_&&(b!=="streaming"||!c);b==="streaming"&&Object.keys(g).length===0&&(b="empty");let A;(b==="deferPartial"||b==="streamPartial"||b==="streaming"&&!c)&&(b="partial"),b==="partial"&&!o&&(b="empty");let R=b==="complete",O={result:R||b==="streaming"||o&&Object.keys(g).length?g:null,complete:R,get missing(){return v&&(A||=new Eo(_v(_),_,e,r)),A}};return c&&(O.dataState=b),O}isFresh(i,e,t,r){if(Fn(r.store)&&this.knownResults.get(i)===t){let o=this.executeSelectionSet.peek(t,e,r);if(o&&i===o.result)return!0}return!1}execSelectionSetImpl({selectionSet:i,objectOrReference:e,enclosingRef:t,context:r}){if(he(e)&&!r.policies.rootTypenamesById[e.__ref]&&!r.store.has(e.__ref))return{result:{},dataState:"empty",missing:`Dangling reference to missing ${e.__ref} object`,partialBoundaries:new Io};let{variables:o,policies:a,store:s}=r,l=s.getFieldValue(e,"__typename"),c=[],m,u,h=new wt,p=new Io;typeof l=="string"&&!a.rootIdsByTypename[l]&&c.push({__typename:l});function g(R,W){return R.missing&&(u=h.merge(u,{[W]:R.missing})),R}new Set(i.selections).forEach(R=>{if(yn(R,o))if(jt(R)){let W=a.readField({fieldName:R.name.value,field:R,variables:r.variables,from:e},r),O=ft(R);if(W===void 0){if(!mi.added(R)){let le=he(e)?e.__ref:e?a.identify(e)[0]:void 0;u=h.merge(u,{[O]:`Can't find field '${R.name.value}' on ${le?`${le} object`:`object ${JSON.stringify(e||{},null,2)}`}`}),m=on(m,"empty")}}else if(Ae(W))if(W.length>0){let le=g(this.executeSubSelectedArray({field:R,array:W,enclosingRef:t,context:r}),O);W=le.result,m=on(m,le.dataState),p.set(O,le.partialBoundaries)}else m=on(m,"complete");else if(!R.selectionSet)mi.added(R)||(m=on(m,"complete"));else if(W!=null){if(D){let Ot=R.name.value;if(l){let Cn=a.getFieldPolicy(l,Ot);Cn?.scalar&&D&&C.warn(121,`${l}.${Ot}`,Cn.scalar)}}let le=g(this.executeSelectionSet({selectionSet:R.selectionSet,objectOrReference:W,enclosingRef:he(W)?W:t,context:r}),O);W=le.result,p.set(O,le.partialBoundaries),m=on(m,le.dataState==="empty"?"partial":le.dataState)}W!==void 0&&c.push({[O]:W})}else{let W=nn(R,r.lookupFragment);if(!W&&R.kind===w.FRAGMENT_SPREAD)throw Ye(122,R.name.value);if(W&&a.fragmentMatches(W,l)){let O=La(R,r.variables),le=this.execSelectionSetImpl({selectionSet:W.selectionSet,objectOrReference:e,enclosingRef:t,context:r}),{result:Ot,dataState:Cn}=le;p.merge(le.partialBoundaries),Ot!==void 0&&c.push(Ot),le.missing&&(u=h.merge(u,le.missing)),O&&(Cn==="partial"||Cn==="empty")&&p.add(R),m=on(m,O?Cn==="empty"?"streaming":Cn==="partial"?"deferPartial":Cn:Cn)}}}),m||="complete";let v={result:ic(c),missing:u,dataState:m,partialBoundaries:p},A=li(v);return A.result&&this.knownResults.set(A.result,i),A}execSubSelectedArrayImpl({field:i,array:e,enclosingRef:t,context:r}){let o="complete",a,s=new wt,l=new Io,c=vr(i,r.variables);function m(u,h){return u.missing&&(a=s.merge(a,{[h]:u.missing})),u.result}return i.selectionSet&&(e=e.filter(u=>u===void 0||r.store.canRead(u))),e=e.map((u,h)=>{if(u===null)return null;let p;if(Ae(u)?p=this.executeSubSelectedArray({field:i,array:u,enclosingRef:t,context:r}):i.selectionSet&&(p=this.executeSelectionSet({selectionSet:i.selectionSet,objectOrReference:u,enclosingRef:he(u)?u:t,context:r})),p){let{dataState:g}=p;return l.set(h,g==="partial"?p.partialBoundaries.clone().add(i):p.partialBoundaries),o=on(o,c&&g==="partial"?"streamPartial":g),m(p,h)}return D&&bv(r.store,i,u),u}),{result:e,dataState:o,missing:a,partialBoundaries:l}}prunePartialBoundariesImpl({boundaries:i,context:e,data:t,path:r,selectionSet:o}){let{variables:a,lookupFragment:s,policies:l}=e;if(t==null||!i)return{result:t,dataState:"complete"};let c=new wt({arrayMerge:"truncate"}),m=!1,u="complete",h={};Object.hasOwn(t,"__typename")&&(h.__typename=t.__typename);let p=new Set(o.selections);return p.forEach(g=>{if(!yn(g,a))return;if(jt(g)){let v=ft(g);if(!Object.hasOwn(t,v))return;let A=t[v];if(Array.isArray(A)){let R=this.prunePartialStreamArray({field:g,array:A,boundaries:i.getChild(v),context:e,path:r.concat(v)});m||=R.result!==A;let W=h[v],O=c.merge(W,R.result);W&&W.length<O.length&&(O=O.slice(0,W.length)),h[v]=O,u=on(u,R.dataState)}else if(!g.selectionSet)h[v]=A;else{let R=this.prunePartialBoundaries({data:A,selectionSet:g.selectionSet,boundaries:i.getChild(v),context:e,path:r.concat(v)});m||=R.result!==A,u=on(u,R.dataState),h[v]=Object.hasOwn(h,v)?c.merge(h[v],R.result):R.result}return}let b=nn(g,s),_=!1;if(e.isDeferPending&&La(g,a)){let v=g.directives?.find(R=>R.name.value==="defer"),A=v&&Fl(v,"label",w.STRING);_=e.isDeferPending(r,A)}b&&l.fragmentMatches(b,t.__typename)&&(i.has(g)||_?u=on(u,"streaming"):b.selectionSet.selections.forEach(p.add,p))}),Object.keys(h).length!==Object.keys(t).length?m=!0:m&&i.hasSelections()&&(m=!ue(h,t)),{result:m?h:t,dataState:u}}prunePartialStreamArrayImpl({field:i,array:e,boundaries:t,context:r,path:o}){if(!t)return{result:e,dataState:"complete"};let a=!1,s="complete",l=[],c=r.streamInfo?.peekArray(o)?.state,m=Math.min(e.length,c?.truncate?c.streamPosition:Number.MAX_SAFE_INTEGER);for(let u=0;u<m;u++){let h=e[u],p={result:h,dataState:"complete"};if(t.getChild(u)?.has(i)){c?(c.truncate=!0,l=l.slice(0,c.streamPosition)):(l=[],s="complete");break}Array.isArray(h)?p=this.prunePartialStreamArray({field:i,array:h,boundaries:t.getChild(u),context:r,path:o.concat(u)}):i.selectionSet&&(p=this.prunePartialBoundaries({data:h,selectionSet:i.selectionSet,boundaries:t.getChild(u),context:r,path:o.concat(u)})),l.push(p.result),a||=p.result!==h,s=on(s,p.dataState)}return a||=l.length!==e.length,{result:a?l:e,dataState:s}}};function _v(n){try{JSON.stringify(n,(i,e)=>{if(typeof e=="string")throw e;return e})}catch(i){return i}}function bv(n,i,e){if(!i.selectionSet){let t=new Set([e]);t.forEach(r=>{Le(r)&&(C(!he(r),123,Ku(n,r),i.name.value),Object.values(r).forEach(t.add,t))})}}var Io=class n{selections=new Set;children=new Map;add(i){return this.selections.add(i),this}has(i){return this.selections.has(i)}hasSelections(){return this.selections.size>0}getChild(i){return this.children.get(i)}clone(){return new n().merge(this)}set(i,e){let t=this.getChild(i);this.children.set(i,t?t.clone().merge(e):e)}merge(i){return i.selections.forEach(e=>this.add(e)),i.children.forEach((e,t)=>this.set(t,e)),this}};function vv({dataState:n},i){return n==="deferPartial"||n==="streamPartial"?!0:n==="complete"||n==="streaming"?!!(i.streamInfo||i.isDeferPending):!1}var yv={empty:{complete:"partial",deferPartial:"partial",streaming:"partial",streamPartial:"partial"},deferPartial:{empty:"partial"},streamPartial:{deferPartial:"deferPartial",empty:"partial"},streaming:{deferPartial:"deferPartial",empty:"partial",streamPartial:"streamPartial"},complete:{deferPartial:"deferPartial",streaming:"streaming",streamPartial:"streamPartial",empty:"partial"},partial:{}};function on(n,i){return i==="partial"?"partial":!n||n===i?i:yv[n][i]||n}function Tc(n,i,e){let t=`${i}${e}`,r=n.flavors.get(t);return r||n.flavors.set(t,r=n.clientOnly===i&&n.deferred===e?n:S(f({},n),{clientOnly:i,deferred:e})),r}var Ya=class{cache;reader;fragments;constructor(i,e,t){this.cache=i,this.reader=e,this.fragments=t}writeToStore(i,{query:e,result:t,dataId:r,variables:o,overwrite:a,extensions:s,[Qt]:l}){let c=et(e),m=Yu();o=f(f({},Fi(c)),o);let u=S(f({store:i,written:{},merge(p,g){return m.merge(p,g)},variables:o,varString:ut(o)},Ua(e,this.fragments)),{overwrite:!!a,incomingById:new Map,clientOnly:!1,deferred:!1,flavors:new Map,extensions:s,isDeferPending:l?.isDeferPending}),h=this.processSelectionSet({result:t||{},dataId:r,selectionSet:c.selectionSet,mergeTree:{map:new Map},context:u,path:[]});if(!he(h))throw Ye(124,t);return u.incomingById.forEach(({storeObject:p,mergeTree:g,fieldNodeSet:b},_)=>{let v=vn(_);if(g&&g.map.size){let A=this.applyMerges(g,v,p,u);if(he(A))return;p=A}if(D&&!u.overwrite){let A={};b.forEach(O=>{O.selectionSet&&(A[O.name.value]=!0)});let R=O=>A[$t(O)]===!0,W=O=>{let le=g&&g.map.get(O);return!!(le&&le.info&&le.info.merge)};Object.keys(p).forEach(O=>{R(O)&&!W(O)&&xv(v,p,O,u.store)})}i.merge(_,p)}),i.retain(h.__ref),h}processSelectionSet({dataId:i,result:e,selectionSet:t,context:r,mergeTree:o,path:a}){let{policies:s}=this.cache,l={},c=i&&s.rootTypenamesById[i]||Ac(e,t,r.fragmentMap)||i&&r.store.get(i,"__typename");typeof c=="string"&&(l.__typename=c);let m=(...h)=>{let p=$a(h,l,r.variables);if(he(p.from)){let g=r.incomingById.get(p.from.__ref);if(g){let b=s.readField(S(f({},p),{from:g.storeObject}),r);if(b!==void 0)return b}}return s.readField(p,r)},u=new Set;this.flattenFields(t,e,r,a,c).forEach((h,p)=>{let g=ft(p),b=e[g],_=[...a,g];if(u.add(p),b!==void 0){let v=s.getStoreFieldName({typename:c,fieldName:p.name.value,field:p,variables:h.variables}),A=uh(o,v),R=this.processFieldValue(b,p,p.selectionSet?Tc(h,!1,h.deferred):h,A,_),W;p.selectionSet&&(he(R)||ui(R))&&(W=m("__typename",R));let O=s.getMergeFunction(c,p.name.value,W);O?A.info={field:p,typename:c,merge:O,path:_}:h.extensions?.[xn]&&Array.isArray(R)&&vr(p,h.variables)?A.info={field:p,typename:c,merge:lh,path:_}:hh(o,v),l=h.merge(l,{[v]:R})}else D&&!h.clientOnly&&!h.deferred&&!mi.added(p)&&!s.getReadFunction(c,p.name.value)&&C.error(125,ft(p),e)});try{let[h,p]=s.identify(e,{typename:c,selectionSet:t,fragmentMap:r.fragmentMap,storeObject:l,readField:m});i=i||h,p&&(l=r.merge(p,l))}catch(h){if(!i)throw h}if(typeof i=="string"){let h=vn(i),p=r.written[i]||(r.written[i]=[]);if(p.indexOf(t)>=0||(p.push(t),this.reader&&this.reader.isFresh(e,h,t,r)))return h;let g=r.incomingById.get(i);return g?(g.storeObject=r.merge(g.storeObject,l),g.mergeTree=Ic(g.mergeTree,o),u.forEach(b=>g.fieldNodeSet.add(b))):r.incomingById.set(i,{storeObject:l,mergeTree:Xa(o)?void 0:o,fieldNodeSet:u}),h}return l}processFieldValue(i,e,t,r,o){return!e.selectionSet||i===null?D?Hl(i):i:Ae(i)?i.map((a,s)=>{let l=this.processFieldValue(a,e,t,uh(r,s),[...o,s]);return hh(r,s),l}):this.processSelectionSet({result:i,selectionSet:e.selectionSet,context:t,mergeTree:r,path:o})}flattenFields(i,e,t,r,o=Ac(e,i,t.fragmentMap)){let a=new Map,{policies:s}=this.cache,l=new Je(!1);return(function c(m,u){let h=l.lookup(m,u.clientOnly,u.deferred);h.visited||(h.visited=!0,m.selections.forEach(p=>{if(!yn(p,t.variables))return;let{clientOnly:g,deferred:b}=u;if(!(g&&b)&&Pi(p.directives)&&p.directives.forEach(_=>{let v=_.name.value;if(v==="client"&&(g=!0),v==="defer"){let A=Ri(_,t.variables);(!A||A.if!==!1)&&(b||=t.isDeferPending?.(r,A?.label)??!0)}}),jt(p)){let _=a.get(p);_&&(g=g&&_.clientOnly,b=b&&_.deferred),a.set(p,Tc(t,g,b))}else{let _=nn(p,t.lookupFragment);if(!_&&p.kind===w.FRAGMENT_SPREAD)throw Ye(126,p.name.value);_&&s.fragmentMatches(_,o,e,t.variables)&&c(_.selectionSet,Tc(t,g,b))}}))})(i,t),a}applyMerges(i,e,t,r,o){if(i.map.size&&!he(t)){let a=!Ae(t)&&(he(e)||ui(e))?e:void 0,s=t;a&&!o&&(o=[he(a)?a.__ref:a]);let l,c=(m,u)=>Ae(m)?typeof u=="number"?m[u]:void 0:r.store.getFieldValue(m,String(u));i.map.forEach((m,u)=>{let h=c(a,u),p=c(s,u);if(p===void 0)return;o&&o.push(u);let g=this.applyMerges(m,h,p,r,o);g!==p&&(l=l||new Map,l.set(u,g)),o&&C(o.pop()===u)}),l&&(t=Ae(s)?s.slice(0):f({},s),l.forEach((m,u)=>{t[u]=m}))}return i.info?this.cache.policies.runMergeFunction(e,t,i.info,r,o&&r.store.getStorage(...o)):t}},fh=[];function uh({map:n},i){return n.has(i)||n.set(i,fh.pop()||{map:new Map}),n.get(i)}function Ic(n,i){if(n===i||!i||Xa(i))return n;if(!n||Xa(n))return i;let e=n.info&&i.info?f(f({},n.info),i.info):n.info||i.info,t=n.map.size&&i.map.size,r=t?new Map:n.map.size?n.map:i.map,o={info:e,map:r};if(t){let a=new Set(i.map.keys());n.map.forEach((s,l)=>{o.map.set(l,Ic(s,i.map.get(l))),a.delete(l)}),a.forEach(s=>{o.map.set(s,Ic(i.map.get(s),n.map.get(s)))})}return o}function Xa(n){return!n||!(n.info||n.map.size)}function hh({map:n},i){let e=n.get(i);e&&Xa(e)&&(fh.push(e),n.delete(i))}var ph=new Set;function xv(n,i,e,t){let r=u=>{let h=t.getFieldValue(u,e);return typeof h=="object"&&h},o=r(n);if(!o)return;let a=r(i);if(!a||he(o)||ue(o,a)||Object.keys(o).every(u=>t.getFieldValue(a,u)!==void 0))return;let s=t.getFieldValue(n,"__typename")||t.getFieldValue(i,"__typename"),l=$t(e),c=`${s}.${l}`;if(ph.has(c))return;ph.add(c);let m=[];!Ae(o)&&!Ae(a)&&[o,a].forEach(u=>{let h=t.getFieldValue(u,"__typename");typeof h=="string"&&!m.includes(h)&&m.push(h)}),D&&C.warn(127,l,s,m.length?"either ensure all objects of type "+m.join(" and ")+" have an ID or a custom merge function, or ":"",c,Array.isArray(o)?[...o]:f({},o),Array.isArray(a)?[...a]:f({},a))}function Ac(n,i,e){let t;for(let r of i.selections)if(jt(r)){if(r.name.value==="__typename")return n[ft(r)]}else t?t.push(r):t=[r];if(typeof n.__typename=="string")return n.__typename;if(t)for(let r of t){let o=Ac(n,nn(r,e).selectionSet,e);if(typeof o=="string")return o}}var Ao=class extends kr{data;optimisticData;config;watches=new Set;storeReader;storeWriter;addTypenameTransform=new On(mi);maybeBroadcastWatch;assumeImmutableResults=!0;policies;makeVar=Sc;constructor(...i){super(),this.config=$u(i[0]??{}),this.policies=new Qa({cache:this,dataIdFromObject:this.config.dataIdFromObject,possibleTypes:this.config.possibleTypes,typePolicies:this.config.typePolicies}),this.init()}init(){let i=this.data=new ji.Root({policies:this.policies,resultCaching:this.config.resultCaching});this.optimisticData=i.stump,this.resetResultCache()}resetResultCache(){let{fragments:i}=this.config;this.addTypenameTransform.resetCache(),i?.resetCaches(),this.storeWriter=new Ya(this,this.storeReader=new Ka({cache:this,fragments:i}),i),this.maybeBroadcastWatch=rn((e,t)=>this.broadcastWatch(e,t),{max:Pe["inMemoryCache.maybeBroadcastWatch"]||5e3,makeCacheKey:e=>{let t=e.optimistic?this.optimisticData:this.data;if(Fn(t)){let{optimistic:r,id:o}=e,a=this.serializeVariables(e.query,e.variables);return t.makeCacheKey(e.query,e.callback,ut({optimistic:r,id:o,variables:a}))}}}),new Set([this.data.group,this.optimisticData.group]).forEach(e=>e.resetCaching())}getRootTypename(i){return this.policies.rootTypenamesById[`ROOT_${i.toUpperCase()}`]}getScalar(i){return this.config.scalars?.[i]}getScalarTypeForField(i,e){return this.policies.getScalarTypeForField(i,e)}configuresScalars(){return!!this.config.scalars}serializeVariables(i,e){if(!e||Object.keys(e).length===0||!this.config.scalars&&!this.config.inputObjects)return e;let t=et(i)?.variableDefinitions?.reduce((r,o)=>(r[o.variable.name.value]=za(o.type),r),{});return!t||Object.keys(t).length===0?e:this.serializeVariablesValue(e,t)}serializeVariablesValue(i,e,t,r){if(i==null)return i;if(t){let o=In(t);if(o){if(Array.isArray(i))return this.serializeInputArray(i,e,o[1],r);D&&D&&C.warn(113,r,t,zt(t))}let a=this.getScalar(zt(t));if(a)return a.coerceToSerialized(i)}return Array.isArray(i)?this.serializeInputArray(i,e,void 0,r):go(i)?this.serializeInputObject(i,e,r):i}serializeInputArray(i,e,t,r){let o=!1,a=i.map(s=>{let l=this.serializeVariablesValue(s,e,t,r);return o||=l!==s,l});return o?a:i}serializeInputObject(i,e,t){let r=!1,o=Object.entries(i).map(([a,s])=>{let l=e[a],c=t?`${t}.${a}`:a;if(!l)return[a,s];let m=this.config.inputObjects?.[zt(l)];if(m){let h=this.serializeVariablesValue(s,m.fields,void 0,c);return r||=h!==s,[a,h]}let u=this.serializeVariablesValue(s,e,l,c);return r||=u!==s,[a,u]});return r?Object.fromEntries(o):i}restore(i){return this.init(),i&&this.data.replace(i),this}extract(i=!1){return(i?this.optimisticData:this.data).extract()}read(i){let{query:e,variables:t,returnPartialData:r=!1}=i;return this.storeReader.diffQueryAgainstStore(S(f({},i),{variables:this.serializeVariables(e,t),store:i.optimistic?this.optimisticData:this.data,config:this.config,returnPartialData:r})).result}write(i){let{query:e,variables:t}=i;try{return++this.txCount,this.storeWriter.writeToStore(this.data,S(f({},i),{variables:this.serializeVariables(e,t)}))}finally{!--this.txCount&&i.broadcast!==!1&&this.broadcastWatches()}}modify(i){if(Ze.call(i,"id")&&!i.id)return!1;let e=i.optimistic?this.optimisticData:this.data;try{return++this.txCount,e.modify(i.id||"ROOT_QUERY",i.fields,!1)}finally{!--this.txCount&&i.broadcast!==!1&&this.broadcastWatches()}}diff(i){let{variables:e}=i;return this.storeReader.diffQueryAgainstStore(S(f({},i),{variables:this.serializeVariables(i.query,e),store:i.optimistic?this.optimisticData:this.data,rootId:i.id||"ROOT_QUERY",config:this.config}))}watch(i){this.watches.size||rh(this),this.watches.add(i);let e=()=>{this.watches.delete(i)&&!this.watches.size&&Dc(this),this.maybeBroadcastWatch.forget(i)};if(i.immediate)try{this.maybeBroadcastWatch(i)}catch(t){throw e(),t}return e}gc(i){ut.reset(),di.reset();let e=this.optimisticData.gc();return i&&!this.txCount&&i.resetResultCache&&this.resetResultCache(),e}retain(i,e){return(e?this.optimisticData:this.data).retain(i)}release(i,e){return(e?this.optimisticData:this.data).release(i)}identify(i){if(he(i))return i.__ref;try{return this.policies.identify(i)[0]}catch(e){D&&C.warn(e)}}evict(i){if(!i.id){if(Ze.call(i,"id"))return!1;i=S(f({},i),{id:"ROOT_QUERY"})}try{return++this.txCount,this.optimisticData.evict(i,this.data)}finally{!--this.txCount&&i.broadcast!==!1&&this.broadcastWatches()}}reset(i){return this.init(),ut.reset(),i&&i.discardWatches?(this.watches.forEach(e=>this.maybeBroadcastWatch.forget(e)),this.watches.clear(),Dc(this)):this.broadcastWatches(),Promise.resolve()}removeOptimistic(i){let e=this.optimisticData.removeLayer(i);e!==this.optimisticData&&(this.optimisticData=e,this.broadcastWatches())}txCount=0;batch(i){let{update:e,optimistic:t=!0,removeOptimistic:r,onWatchUpdated:o}=i,a,s=c=>{let{data:m,optimisticData:u}=this;++this.txCount,c&&(this.data=this.optimisticData=c);try{return a=e(this)}finally{--this.txCount,this.data=m,this.optimisticData=u}},l=new Set;return o&&!this.txCount&&this.broadcastWatches(S(f({},i),{onWatchUpdated(c){return l.add(c),!1}})),typeof t=="string"?this.optimisticData=this.optimisticData.addLayer(t,s):t===!1?s(this.data):s(),typeof r=="string"&&(this.optimisticData=this.optimisticData.removeLayer(r)),o&&l.size?(this.broadcastWatches(S(f({},i),{onWatchUpdated(c,m){let u=o.call(this,c,m);return u!==!1&&l.delete(c),u}})),l.size&&l.forEach(c=>this.maybeBroadcastWatch.dirty(c))):this.broadcastWatches(i),a}performTransaction(i,e){return this.batch({update:i,optimistic:e||e!==null})}transformDocument(i){return this.addTypenameTransform.transformDocument(this.addFragmentsToDocument(i))}fragmentMatches(i,e){return this.policies.fragmentMatches(i,e)}lookupFragment(i){return this.config.fragments?.lookup(i)||null}resolvesClientField(i,e){return!!this.policies.getReadFunction(i,e)}broadcastWatches(i){if(!this.txCount){let e=this.onAfterBroadcast,t=new Set;this.onAfterBroadcast=r=>{t.add(r)};try{this.watches.forEach(r=>this.maybeBroadcastWatch(r,i)),t.forEach(r=>r())}finally{this.onAfterBroadcast=e}}}addFragmentsToDocument(i){let{fragments:e}=this.config;return e?e.transform(i):i}broadcastWatch(i,e){let{lastDiff:t}=i,r=this.diff(i);e&&(i.optimistic&&typeof e.optimistic=="string"&&(r.fromOptimisticTransaction=!0),e.onWatchUpdated&&e.onWatchUpdated.call(this,i,r,t)===!1)||(!t||!ue(t.result,r.result))&&i.callback(i.lastDiff=r,t)}};D&&(Ao.prototype.getMemoryInternals=Kl);function hi(n,i){return typeof n=="object"&&n!==null&&n[Symbol.for("apollo.error")]===i}function pi(n){Object.defineProperty(n,Symbol.for("apollo.error"),{value:n.name,enumerable:!1,writable:!1,configurable:!1})}function gh(n){return n.map(i=>i.message||"Error message not found.").join(`
`)}var _h=(()=>{class n extends Error{static is(e){return hi(e,"CombinedProtocolErrors")}static formatMessage=gh;errors;constructor(e){super(n.formatMessage(e,{defaultFormatMessage:gh})),this.name="CombinedProtocolErrors",this.errors=e,pi(this),Object.setPrototypeOf(this,n.prototype)}}return n})();function bh(n){return n!==null&&typeof n=="object"&&typeof n.message=="string"&&typeof n.name=="string"&&(typeof n.stack=="string"||typeof n.stack>"u")}var Za=class n extends Error{static is(i){return hi(i,"UnconventionalError")}constructor(i){super("An error of unexpected shape occurred.",{cause:i}),this.name="UnconventionalError",pi(this),Object.setPrototypeOf(this,n.prototype)}};function vh(n){return n.filter(i=>i).map(i=>i.message||"Error message not found.").join(`
`)}var zi=(()=>{class n extends Error{static is(e){return hi(e,"CombinedGraphQLErrors")}static formatMessage=vh;errors;data;extensions;constructor(e,t=e.errors||[]){super(n.formatMessage(t,{result:e,defaultFormatMessage:vh})),this.errors=t,this.data=e.data,this.extensions=e.extensions,this.name="CombinedGraphQLErrors",pi(this),Object.setPrototypeOf(this,n.prototype)}}return n})();var wv=new WeakSet;function Rc(n){wv.add(n)}var Oc=class n extends Error{static is(i){return hi(i,"ServerError")}response;statusCode;bodyText;constructor(i,e){super(i),this.name="ServerError",this.response=e.response,this.statusCode=e.response.status,this.bodyText=e.bodyText,pi(this),Object.setPrototypeOf(this,n.prototype)}};var Ja=Symbol();function yh(n){return"extensions"in n?_h.is(n.extensions[Ja]):!1}function xh(n){return bh(n)?n:typeof n=="string"?new Error(n,{cause:n}):new Za(n)}var es=new WeakMap;var ee=(function(n){return n[n.loading=1]="loading",n[n.setVariables=2]="setVariables",n[n.fetchMore=3]="fetchMore",n[n.refetch=4]="refetch",n[n.poll=6]="poll",n[n.ready=7]="ready",n[n.error=8]="error",n[n.streaming=9]="streaming",n})(ee||{});var{assign:wh,hasOwnProperty:Cv}=Object,Er={loading:!0,networkStatus:ee.loading,data:void 0,dataState:"empty",partial:!0},Fc={loading:!1,networkStatus:ee.ready,data:void 0,dataState:"empty",partial:!0},Mr=new WeakMap;function Pc(n,i){let e=n[i];typeof e=="function"&&(n[i]=function(){return Mr.set(n,(Mr.get(n)+1)%1e15),e.apply(this,arguments)})}var Tr=class{options;queryName;variablesUnknown=!1;didWarnOnFeud=!1;lastMissing;get query(){return this.lastQuery}get variables(){return this.options.variables}unsubscribeFromCache;input;subject;isTornDown;queryManager;subscriptions=new Set;waitForNetworkResult;lastQuery;linkSubscription;pollingInfo;get networkStatus(){return this.subject.getValue().result.networkStatus}get cache(){return this.queryManager.cache}constructor({queryManager:i,options:e,transformedQuery:t=i.transform(e.query)}){this.queryManager=i;let{cache:r}=i;Mr.has(r)||(Mr.set(r,0),Pc(r,"evict"),Pc(r,"modify"),Pc(r,"reset")),this.waitForNetworkResult=e.fetchPolicy==="network-only",this.isTornDown=!1,this.subscribeToMore=this.subscribeToMore.bind(this),this.maskResult=this.maskResult.bind(this);let{watchQuery:{fetchPolicy:o="cache-first"}={}}=i.defaultOptions,{fetchPolicy:a=o,initialFetchPolicy:s=a==="standby"?o:a}=e;e[cc]&&(C(a==="standby",85),this.variablesUnknown=!0),this.lastQuery=t,this.options=S(f({},e),{initialFetchPolicy:s,fetchPolicy:a,variables:this.getVariablesWithDefaults(e.variables)}),this.initializeObservablesQueue(),this["@@observable"]=()=>this,Symbol.observable&&(this[Symbol.observable]=()=>this);let l=et(this.query);this.queryName=l&&l.name&&l.name.value}initializeObservablesQueue(){this.subject=new pn({query:this.query,variables:this.variables,result:Er,meta:{}});let i=this.subject.pipe(st({subscribe:()=>{this.subject.observed||(this.reobserve(),setTimeout(()=>this.updatePolling()))},unsubscribe:()=>{this.subject.observed||this.tearDownQuery()}}),wr(({query:e,variables:t,result:r,meta:o},a)=>{let{shouldEmit:s}=o;if(r===Er&&(a.previous=void 0,a.previousVariables=void 0),this.options.fetchPolicy==="standby"||s===2)return;if(s===1)return m();let{previous:l,previousVariables:c}=a;if(l){let u=this.queryManager.getDocumentInfo(e),h=this.queryManager.dataMasking,p=h?u.nonReactiveQuery:e;if((h||u.hasNonreactiveDirective?xo(p,l,r,t):ue(l,r))&&ue(c,t))return}if(s===3&&(!this.options.notifyOnNetworkStatusChange||ue(l,r)))return;return m();function m(){return a.previous=r,a.previousVariables=t,r}},()=>({})));this.pipe=i.pipe.bind(i),this.subscribe=i.subscribe.bind(i),this.input=new P,this.input.complete=()=>{},this.input.pipe(this.operator).subscribe(this.subject)}subscribe;pipe;[Symbol.observable];"@@observable";getCacheDiff({optimistic:i=!0}={}){return yo(this.cache.diff({query:this.query,variables:this.variables,returnPartialData:!0,optimistic:i,[Qt]:void 0}))}getInitialResult(i){let e=i||this.options.fetchPolicy;this.queryManager.prioritizeCacheValues&&(e==="network-only"||e==="cache-and-network")&&(e="cache-first");let t=()=>{let r=this.getCacheDiff(),{dataState:o}=r,a=this.options.returnPartialData||r.complete?r.result??void 0:void 0;return a===void 0&&(o="empty"),this.maskResult({data:a,dataState:o,loading:!r.complete,networkStatus:r.complete?ee.ready:ee.loading,partial:!r.complete})};switch(e){case"cache-only":return S(f({},t()),{loading:!1,networkStatus:ee.ready});case"cache-first":return t();case"cache-and-network":return S(f({},t()),{loading:!0,networkStatus:ee.loading});case"standby":return Fc;default:return Er}}resubscribeCache(){let{variables:i,fetchPolicy:e}=this.options,t=this.query,r=e==="standby"||e==="no-cache"||this.waitForNetworkResult,o=!ts({query:t,variables:i},this.unsubscribeFromCache)&&!this.waitForNetworkResult;if((r||o)&&this.unsubscribeFromCache?.(),r||!o)return;let a={query:t,variables:i,optimistic:!0,watcher:this,callback:l=>{let c=this.queryManager.getDocumentInfo(t);if((c.hasClientExports||c.hasForcedResolvers)&&(a.lastDiff=void 0),a.lastOwnDiff===l)return;let{result:m}=this.subject.getValue();!l.complete&&(m.error||m===Er||m===Fc)||ue(m.data,l.result)||this.scheduleNotify()}},s=this.cache.watch(a);this.unsubscribeFromCache=Object.assign(()=>{this.unsubscribeFromCache=void 0,s()},{query:t,variables:i})}stableLastResult;getCurrentResult(){let{result:i}=this.subject.getValue(),e=i.networkStatus===ee.error||this.hasObservers()||this.options.fetchPolicy==="no-cache"?i:this.getInitialResult();return e===Er&&(e=this.getInitialResult()),ue(this.stableLastResult,e)||(this.stableLastResult=e),this.stableLastResult}refetch(i){let{fetchPolicy:e}=this.options,t={pollInterval:0};if(e==="no-cache"?t.fetchPolicy="no-cache":t.fetchPolicy="network-only",D&&i&&Cv.call(i,"variables")){let r=uo(this.query),o=r.variableDefinitions;(!o||!o.some(a=>a.variable.name.value==="variables"))&&D&&C.warn(86,i,r.name?.value||r)}return i&&!ue(this.variables,i)&&(t.variables=this.options.variables=this.getVariablesWithDefaults(f(f({},this.variables),i))),this._reobserve(t,{newNetworkStatus:ee.refetch})}fetchMore({query:i,variables:e,context:t,errorPolicy:r,updateQuery:o}){C(this.options.fetchPolicy!=="cache-only",87,Xe(this.query,"(anonymous)"));let a=S(f({},Tt(this.options,{errorPolicy:"none"},{query:i,context:t,errorPolicy:r})),{variables:i?e:f(f({},this.variables),e),fetchPolicy:"no-cache",notifyOnNetworkStatusChange:this.options.notifyOnNetworkStatusChange});a.query=this.transformDocument(a.query),this.lastQuery=i?this.transformDocument(this.options.query):a.query;let s=!1,l=this.options.fetchPolicy!=="no-cache";l||C(o,88);let{finalize:c,pushNotification:m}=this.pushOperation(ee.fetchMore);m({source:"newNetworkStatus",kind:"N",value:{}},{shouldEmit:3});let{promise:u,operator:h}=Ch(),{observable:p}=this.queryManager.fetchObservableWithInfo(a,{networkStatus:ee.fetchMore,exposeExtensions:!0}),g=p.pipe(h,Ce(b=>b.kind==="N"&&b.source==="network")).subscribe({next:b=>{s=!1;let _=b.value,v=_[Co];if(So(b.value.networkStatus)&&c(),l){let A=this.getCacheDiff();this.cache.batch({update:R=>{o?R.updateQuery({query:this.query,variables:this.variables,returnPartialData:!0,optimistic:!1,extensions:v},W=>o(W,{fetchMoreResult:_.data,variables:a.variables})):R.writeQuery({query:a.query,variables:a.variables,data:_.data,extensions:v})},onWatchUpdated:(R,W)=>{if(R.watcher===this&&!ue(W.result,A.result)){s=!0;let O=this.getCurrentResult();Vi(_.networkStatus)&&m({kind:"N",source:"network",value:S(f({},O),{networkStatus:_.networkStatus===ee.error?ee.ready:_.networkStatus,loading:!1,data:W.result,dataState:W.complete?"complete":"streaming"})})}}})}else{let A=this.getCurrentResult(),R=o(A.data,{fetchMoreResult:_.data,variables:a.variables});m({kind:"N",value:S(f({},A),{networkStatus:ee.ready,loading:!1,data:R,dataState:A.dataState==="streaming"?"streaming":"complete"}),source:"network"})}}});return Va(u.then(b=>ci(this.maskResult(b))).finally(()=>{if(g.unsubscribe(),c(),l&&!s){let b=this.getCurrentResult();b.dataState==="streaming"?m({kind:"N",source:"network",value:S(f({},b),{dataState:"complete",networkStatus:ee.ready})}):m({kind:"N",source:"newNetworkStatus",value:{}},{shouldEmit:1})}}))}subscribeToMore(i){let e=this.queryManager.startGraphQLSubscription({query:i.document,variables:i.variables,context:i.context}).subscribe({next:t=>{let{updateQuery:r,onError:o}=i,{error:a}=t;if(a){o?o(a):C.error(89,a);return}r&&this.updateQuery((s,l)=>r(s,f({subscriptionData:t},l)))}});return this.subscriptions.add(e),()=>{this.subscriptions.delete(e)&&e.unsubscribe()}}applyOptions(i){let e=Tt(this.options,i||{});wh(this.options,e),this.updatePolling()}setVariables(i){return Zr(this,null,function*(){return i=this.getVariablesWithDefaults(i),ue(this.variables,i)?ci(this.getCurrentResult()):(this.options.variables=i,this.hasObservers()?this._reobserve({fetchPolicy:this.options.initialFetchPolicy,variables:i},{newNetworkStatus:ee.setVariables}):ci(this.getCurrentResult()))})}updateQuery(i){let{queryManager:e}=this,{result:t,complete:r}=this.getCacheDiff({optimistic:!1}),o=i(t,{variables:this.variables,complete:!!r,previousData:t});o&&(this.cache.writeQuery({query:this.options.query,data:o,variables:this.variables}),e.broadcastQueries())}startPolling(i){this.options.pollInterval=i,this.updatePolling()}stopPolling(){this.options.pollInterval=0,this.updatePolling()}applyNextFetchPolicy(i,e){if(e.nextFetchPolicy){let{fetchPolicy:t="cache-first",initialFetchPolicy:r=t}=e;t==="standby"||(typeof e.nextFetchPolicy=="function"?e.fetchPolicy=e.nextFetchPolicy.call(e,t,{reason:i,options:e,observable:this,initialFetchPolicy:r}):i==="variables-changed"?e.fetchPolicy=r:e.fetchPolicy=e.nextFetchPolicy)}return e.fetchPolicy}fetch(i,e,t,r){let o=this.options.fetchPolicy;i.context??={};let a=!1,s=()=>{a=!0},l=_=>new Ee(v=>{try{return _.subscribe({next(A){a=!0,v.next(A)},error:A=>v.error(A),complete:()=>v.complete()})}finally{a||(p.override=e,this.input.next({kind:"N",source:"newNetworkStatus",value:{resetError:!0},query:u,variables:h,meta:{shouldEmit:3,fetchPolicy:o}}))}}),{observable:c,fromLink:m}=this.queryManager.fetchObservableWithInfo(i,{networkStatus:e,query:t,onCacheHit:s,fetchQueryOperator:l,observableQuery:this}),{query:u,variables:h}=this,p={abort:()=>{b.unsubscribe()},query:u,variables:h};this.activeOperations.add(p);let g=e==ee.refetch||e==ee.setVariables;c=c.pipe(r,kn());let b=c.pipe(st({next:_=>{_.source==="newNetworkStatus"||_.kind==="N"&&_.value.loading?p.override=e:delete p.override},finalize:()=>this.activeOperations.delete(p)})).subscribe({next:_=>{let v={};g&&_.kind==="N"&&"loading"in _.value&&!_.value.loading&&(g=!1,v.shouldEmit=1),this.input.next(S(f({},_),{query:u,variables:h,meta:v}))}});return{fromLink:m,subscription:b,observable:c}}didWarnCacheOnlyPolling=!1;updatePolling(){if(this.queryManager.ssrMode)return;let{pollingInfo:i,options:{fetchPolicy:e,pollInterval:t}}=this,r=()=>{let{options:l}=this;return!l.pollInterval||!this.hasObservers()||l.fetchPolicy==="cache-only"||l.fetchPolicy==="standby"};if(r()){D&&!this.didWarnCacheOnlyPolling&&t&&e==="cache-only"&&(D&&C.warn(90,Xe(this.query,"(anonymous)")),this.didWarnCacheOnlyPolling=!0),this.cancelPolling();return}if(i?.interval===t)return;let o=i||(this.pollingInfo={});o.interval=t;let a=()=>{if(r())return this.cancelPolling();this.pollingInfo&&(!Vi(this.networkStatus)&&!this.options.skipPollAttempt?.()?this._reobserve({fetchPolicy:this.options.initialFetchPolicy==="no-cache"?"no-cache":"network-only"},{newNetworkStatus:ee.poll}).then(s,s):s())},s=()=>{let l=this.pollingInfo;l&&(clearTimeout(l.timeout),l.timeout=setTimeout(a,l.interval))};s()}cancelPolling(){this.pollingInfo&&(clearTimeout(this.pollingInfo.timeout),delete this.pollingInfo)}reobserve(i){return this._reobserve(i)}_reobserve(i,e){this.isTornDown=!1;let{newNetworkStatus:t,keepLastMissing:r}=e||{};r||(this.lastMissing=void 0),this.queryManager.obsQueries.add(this);let o=t===ee.refetch||t===ee.poll,a=this.variables,s=this.options.fetchPolicy,l=Tt(this.options,i||{});this.variablesUnknown&&=l.fetchPolicy==="standby";let c=o?l:wh(this.options,l),m=this.transformDocument(c.query);this.lastQuery=m,i&&"variables"in i&&(c.variables=this.getVariablesWithDefaults(i.variables)),o||(this.updatePolling(),i&&i.variables&&!ue(i.variables,a)&&c.fetchPolicy!=="standby"&&(c.fetchPolicy===s||typeof c.nextFetchPolicy=="function")&&(this.applyNextFetchPolicy("variables-changed",c),t===void 0&&(t=ee.setVariables)));let u=this.networkStatus;t||(t=ee.loading,u!==ee.loading&&i?.variables&&!ue(i.variables,a)&&(t=ee.setVariables),c.fetchPolicy==="standby"&&(t=ee.ready)),c.fetchPolicy==="standby"&&this.cancelPolling(),this.resubscribeCache();let{promise:h,operator:p}=Ch(c.fetchPolicy==="standby"?{data:void 0}:void 0),{subscription:g,observable:b,fromLink:_}=this.fetch(c,t,m,p);!o&&(_||!this.linkSubscription)&&(this.linkSubscription&&this.linkSubscription.unsubscribe(),this.linkSubscription=g);let v=Object.assign(Va(h.then(A=>ci(this.maskResult(A))).finally(()=>{!this.hasObservers()&&this.activeOperations.size===0&&this.tearDownQuery()})),{retain:()=>{let A=b.subscribe({}),R=()=>A.unsubscribe();return h.then(R,R),v}});return v}hasObservers(){return this.subject.observed}stop(){this.subject.complete(),this.initializeObservablesQueue(),this.tearDownQuery()}tearDownQuery(){this.isTornDown||(this.resetNotifications(),this.unsubscribeFromCache?.(),this.linkSubscription&&(this.linkSubscription.unsubscribe(),delete this.linkSubscription),this.stopPolling(),this.subscriptions.forEach(i=>i.unsubscribe()),this.subscriptions.clear(),this.queryManager.obsQueries.delete(this),this.isTornDown=!0,this.abortActiveOperations(),this.lastMissing=void 0)}transformDocument(i){return this.queryManager.transform(i)}maskResult(i){let e=this.queryManager.maskOperation({document:this.query,data:i.data,fetchPolicy:this.options.fetchPolicy,cause:this});return e===i.data?i:S(f({},i),{data:e})}dirty=!1;notifyTimeout;resetNotifications(){this.notifyTimeout&&(clearTimeout(this.notifyTimeout),this.notifyTimeout=void 0),this.dirty=!1}scheduleNotify(){this.dirty||(this.dirty=!0,this.notifyTimeout||(this.notifyTimeout=setTimeout(()=>this.notify(!0),0)))}notify(i=!1){if(!i){let l=this.queryManager.getDocumentInfo(this.query);if(l.hasClientExports||l.hasForcedResolvers)return}let{dirty:e,lastMissing:t}=this,{fetchPolicy:r}=this.options;if(this.resetNotifications(),!e||r!=="cache-only"&&r!=="cache-and-network"&&this.activeOperations.size)return;let o=this.getCacheDiff(),a=this.getCurrentResult();if(!ue(o.result,this.getCacheDiff({optimistic:!1}).result)||!o.complete&&a.networkStatus===ee.streaming){this.deliverCacheDiff(o);return}if(o.complete)this.lastMissing=void 0;else if(!t||t.dmCount!==Mr.get(this.cache)||!ue(t.variables,this.variables)||!ue(t.missing,o.missing?.missing))this.didWarnOnFeud=!1,this.lastMissing={variables:this.variables,missing:o.missing?.missing,dmCount:Mr.get(this.cache)};else if(r!=="cache-only"){a.dataState==="partial"&&this.deliverCacheDiff(o),D&&!this.didWarnOnFeud&&(this.didWarnOnFeud=!0,kv(this.query,o));return}this.reobserveCacheFirst()}deliverCacheDiff(i){let e=this.getCurrentResult();this.input.next({kind:"N",value:{data:i.result,dataState:i.dataState,networkStatus:e.networkStatus,loading:e.loading,error:void 0,partial:!i.complete},source:"cache",query:this.query,variables:this.variables,meta:{}})}activeOperations=new Set;pushOperation(i){let e=!1,{query:t,variables:r}=this,o=()=>{this.activeOperations.delete(a)},a={override:i,abort:()=>{e=!0,o()},query:t,variables:r};return this.activeOperations.add(a),{finalize:o,pushNotification:(s,l)=>{e||this.input.next(S(f({},s),{query:t,variables:r,meta:f({},l)}))}}}calculateNetworkStatus(i){return i===ee.streaming?i:Array.from(this.activeOperations.values()).reverse().find(t=>ts(t,this)&&t.override!==void 0)?.override??i}abortActiveOperations(){this.activeOperations.forEach(i=>i.abort())}reset(){let i=this.options.fetchPolicy==="cache-only";this.lastMissing=void 0,this.setResult(i?Fc:Er,{shouldEmit:i?1:2}),this.abortActiveOperations()}setResult(i,e){this.input.next({source:"setResult",kind:"N",value:i,query:this.query,variables:this.variables,meta:f({},e)})}operator=wr(i=>{let{query:e,meta:t}=i;if(i.source==="setResult")return{query:e,variables:this.variables,result:i.value,meta:t};if(i.kind==="C")return;let r="resolvedVariables"in i?i.resolvedVariables:void 0;if(i.query!==this.query)return;if(!ue(r,this.variables)){if(!ue(i.variables,this.variables))return;r&&(this.options.variables=r,this.resubscribeCache())}let o=this.variables,a,s=this.subject.getValue();if(i.source==="cache"){if(a=i.value,a.networkStatus===ee.ready&&a.dataState==="partial"&&(!this.options.returnPartialData||s.result.networkStatus===ee.error)&&this.options.fetchPolicy!=="cache-only")return}else if(i.source==="network")this.waitForNetworkResult&&(this.waitForNetworkResult=!1,this.resubscribeCache()),a=i.kind==="E"?S(f({},ts(s,i)||r&&ue(r,s.variables)?s.result:{data:void 0,dataState:"empty",partial:!0}),{error:i.error,networkStatus:ee.error,loading:!1}):i.value,i.kind==="E"&&a.dataState==="streaming"&&(a.dataState=es.get(i.error)??"complete"),a.error&&(t.shouldEmit=1);else if(i.source==="newNetworkStatus"){let l=ts(s,i)?s.result:this.getInitialResult(t.fetchPolicy),{resetError:c}=i.value,m=c?void 0:l.error,u=m?ee.error:ee.ready;a=S(f({},l),{error:m,networkStatus:u})}return C(a),a.error||delete a.error,a.networkStatus=this.calculateNetworkStatus(a.networkStatus),a.loading=Vi(a.networkStatus),a=this.maskResult(a),s.result.data!==void 0&&a.data!==s.result.data&&ue(a.data,s.result.data)&&(a.data=s.result.data),{query:e,variables:o,result:a,meta:t}});reobserveCacheFirst(){let{fetchPolicy:i,nextFetchPolicy:e}=this.options;i==="cache-and-network"||i==="network-only"?this._reobserve({fetchPolicy:"cache-first",nextFetchPolicy(t,r){return this.nextFetchPolicy=e,typeof this.nextFetchPolicy=="function"?this.nextFetchPolicy(t,r):i}},{keepLastMissing:!0}):this._reobserve(void 0,{keepLastMissing:!0})}getVariablesWithDefaults(i){return this.queryManager.getVariables(this.query,i)}};function kh(n){D&&n&&D&&C.debug(91,n)}function ts(n,i){return!!(n&&i&&n.query===i.query&&ue(n.variables,i.variables))}function Ch(n){let i=n,e,t,r=new Promise((a,s)=>{e=a,t=s}),o=st({next(a){if(a.kind==="E")return t(a.error);a.kind==="N"&&a.source!=="newNetworkStatus"&&!a.value.loading&&(i=a.value)},finalize:()=>{if(i)e(i);else{let a="The operation was aborted.",s="AbortError";t(typeof DOMException<"u"?new DOMException(a,s):Object.assign(new Error(a),{name:s}))}}});return{promise:r,operator:o}}function kv(n,i){D&&C.warn(92,Xe(n,"(anonymous)"),i.missing?.missing)}var Dh={},Sh=new WeakMap,Ir=class{cache;queryManager;id;observableQuery;incremental;constructor(i,e){this.cache=i.cache;let t=(Sh.get(i)||0)+1;Sh.set(i,t),this.id=t+"",this.observableQuery=e,this.queryManager=i}get hasNext(){return this.incremental?this.incremental.hasNext:!1}get incrementalHandler(){return this.queryManager.incrementalHandler}maybeHandleIncrementalResult(i,e,t){return this.incrementalHandler.isIncrementalResult(e)?(this.incremental||=this.incrementalHandler.startRequest({query:t}),this.incremental.handle(i,e)):e}markQueryResult(i,{document:e,variables:t,errorPolicy:r,cacheWriteBehavior:o,returnPartialData:a,fetchPolicy:s,networkStatus:l,prunePendingDeferFragments:c}){let m={query:e,variables:t,optimistic:!0};this.observableQuery?.resetNotifications();let u=o===0,h=u?void 0:this.getDiff(S(f({},m),{returnPartialData:r!=="none"||!this.incrementalHandler.extractErrors(i)?.length}),this.getIncrementalInfo({prune:c})),p=this.maybeHandleIncrementalResult(h?.result,i,e),g=S(f({},p),{dataState:p.data==null?"empty":"complete"});return this.incremental?.isDeferPending()&&(g.dataState="streaming"),u||!ns(g,r)||this.cache.batch({onWatchUpdated:(b,_)=>{b.watcher===this.observableQuery&&(b.lastOwnDiff=_)},update:b=>{b.writeQuery({query:e,data:g.data,variables:t,overwrite:o===1,extensions:g.extensions,[Qt]:{isDeferPending:this.incremental?.isDeferPending}});let{dataState:_,result:v}=this.getDiff(S(f({},m),{returnPartialData:a&&(s!=="network-only"||l===ee.refetch)}),this.getIncrementalInfo({prune:c}));_==="complete"||_==="streaming"||a&&_==="partial"?g=S(f({},g),{data:v,dataState:_}):D&&!this.hasNext&&Dv(e,g.data,b.diff(S(f({},m),{returnPartialData:!0})))}}),g}getIncrementalInfo({prune:i}){let t={streamInfo:this.incremental?.streamInfo};if(i&&this.incremental?.tracksPending){let r=this.incremental.isDeferPending;r()&&(t.isDeferPending||=(o,a)=>r(o,a)),this.incremental.markStreamedPendingForTruncation?.()}return t}getDiff(i,e){return yo(this.cache.diff(S(f({},i),{[Qt]:e})))}markMutationResult(i,e,t=this.cache){let r=[],o=e.cacheWriteBehavior===0,a=this.maybeHandleIncrementalResult(o?void 0:t.diff({id:"ROOT_MUTATION",query:this.queryManager.getDocumentInfo(e.document).asQuery,variables:e.variables,optimistic:!1,returnPartialData:!0}).result,i,e.document);if(a=S(f({},a),{data:a.data?_r(a.data,e.document,t):a.data}),e.errorPolicy==="ignore"&&(a.errors=[]),An(a)&&e.errorPolicy==="none")return Promise.resolve(a);let s=()=>S(f({},a),{dataState:this.hasNext?"streaming":"complete"});if(!o&&ns(a,e.errorPolicy)){r.push({result:a.data,dataId:"ROOT_MUTATION",query:e.document,variables:e.variables,extensions:a.extensions,[Qt]:{isDeferPending:this.incremental?.isDeferPending}});let{updateQueries:c}=e;c&&this.queryManager.getObservableQueries("all").forEach(m=>{let u=m&&m.queryName;if(!u||!Object.hasOwnProperty.call(c,u))return;let h=c[u],{query:p,variables:g}=m,{result:b,complete:_}=m.getCacheDiff({optimistic:!1});if(_&&b){let v=h(b,{mutationResult:s(),queryName:p&&Xe(p)||void 0,queryVariables:g});v&&r.push({result:v,dataId:"ROOT_QUERY",query:p,variables:g})}})}let l=e.refetchQueries;if(typeof l=="function"&&(l=l(s())),r.length>0||(l||"").length>0||e.update||e.onQueryUpdated||e.removeOptimistic){let c=[];if(this.queryManager.refetchQueries({updateCache:m=>{o||r.forEach(h=>m.write(h));let{update:u}=e;if(!o){let h=m.diff({id:"ROOT_MUTATION",query:this.queryManager.getDocumentInfo(e.document).asQuery,variables:e.variables,optimistic:!1,returnPartialData:!0});h.complete&&h.result&&(a.data=h.result)}u&&!this.hasNext&&u(m,a,{context:e.context,variables:e.variables}),!o&&!e.keepRootFields&&!this.hasNext&&m.modify({id:"ROOT_MUTATION",fields(h,{fieldName:p,DELETE:g}){return p==="__typename"?h:g}})},include:l,optimistic:!1,removeOptimistic:e.removeOptimistic,onQueryUpdated:e.onQueryUpdated||null}).forEach(m=>c.push(m)),e.awaitRefetchQueries||e.onQueryUpdated)return Promise.all(c).then(()=>a)}return Promise.resolve(a)}markMutationOptimistic(i,e){let t=typeof i=="function"?i(e.variables,{IGNORE:Dh}):i;return t===Dh?!1:(this.cache.recordOptimisticTransaction(r=>{try{this.markMutationResult({data:t},e,r)}catch(o){C.error(o)}},this.id),!0)}markSubscriptionResult(i,{document:e,variables:t,errorPolicy:r,cacheWriteBehavior:o}){if(o!==0){if(ns(i,r)){this.cache.write({query:e,result:i.data,dataId:"ROOT_SUBSCRIPTION",variables:t,extensions:i.extensions});let a=this.cache.diff({query:this.queryManager.getDocumentInfo(e).asQuery,id:"ROOT_SUBSCRIPTION",variables:t,optimistic:!1,returnPartialData:!0});if(a.complete)return a.result}this.queryManager.broadcastQueries()}else if(i.data!=null&&this.cache.configuresScalars()&&ns(i,r))return _r(i.data,e,this.cache);return i.data}};function Dv(n,i,e){D&&C.warn(93,Xe(n,"(anonymous)"),e.missing?.missing,i,e.result)}function ns(n,i="none"){let e=i==="ignore"||i==="all",t=!An(n);return!t&&e&&n.data&&(t=!0),t}var is=class{defaultOptions;client;clientOptions;assumeImmutableResults;documentTransform;ssrMode;defaultContext;dataMasking;incrementalHandler;localState;queryDeduplication;prioritizeCacheValues=!1;onBroadcast;mutationStore;obsQueries=new Set;fetchCancelFns=new Map;constructor(i){let e=new On(r=>this.cache.transformDocument(r),{cache:!1});this.client=i.client,this.defaultOptions=i.defaultOptions,this.queryDeduplication=i.queryDeduplication,this.clientOptions=i.clientOptions,this.ssrMode=i.ssrMode,this.assumeImmutableResults=i.assumeImmutableResults,this.dataMasking=i.dataMasking,this.localState=i.localState,this.incrementalHandler=i.incrementalHandler;let t=i.documentTransform;this.documentTransform=t?e.concat(t).concat(e):e,this.incrementalHandler.documentTransform&&(this.documentTransform=this.documentTransform.concat(this.incrementalHandler.documentTransform)),this.defaultContext=i.defaultContext||{},(this.onBroadcast=i.onBroadcast)&&(this.mutationStore={})}get link(){return this.client.link}get cache(){return this.client.cache}stop(){this.obsQueries.forEach(i=>i.stop()),this.cancelPendingFetches(Ye(94))}cancelPendingFetches(i){this.fetchCancelFns.forEach(e=>e(i)),this.fetchCancelFns.clear()}mutate(p){return Zr(this,arguments,function*({mutation:i,variables:e,optimisticResponse:t,updateQueries:r,refetchQueries:o=[],awaitRefetchQueries:a=!1,update:s,onQueryUpdated:l,fetchPolicy:c,errorPolicy:m,keepRootFields:u,context:h}){let g=new Ir(this);i=this.cache.transformForLink(this.transform(i));let{hasClientExports:b}=this.getDocumentInfo(i);e=this.getVariables(i,e),b&&(D&&C(this.localState,95,Xe(i,"(anonymous)")),e=yield this.localState.getExportedVariables({client:this.client,document:i,variables:e,context:h}));let _=this.mutationStore&&(this.mutationStore[g.id]={mutation:i,variables:this.cache.serializeVariables(i,e),loading:!0,error:null}),v=t&&g.markMutationOptimistic(t,{document:i,variables:e,cacheWriteBehavior:c==="no-cache"?0:2,errorPolicy:m,context:h,updateQueries:r,update:s,keepRootFields:u});return this.broadcastQueries(),new Promise((A,R)=>{let W={};return this.getObservableFromLink(i,S(f({},h),{optimisticResponse:v?t:void 0}),e,c,{},!1).observable.pipe(Eh(),Jr(O=>{let le=f({},O);return Pt(g.markMutationResult(le,{document:i,variables:e,cacheWriteBehavior:c==="no-cache"?0:2,errorPolicy:m,context:h,update:s,updateQueries:r,awaitRefetchQueries:a,refetchQueries:o,removeOptimistic:v?g.id:void 0,onQueryUpdated:l,keepRootFields:u}))})).pipe(ne(O=>{if(An(O)&&m==="none")throw new zi(Nc(O));return _&&(_.loading=!1,_.error=null),O})).subscribe({next:O=>{if(this.broadcastQueries(),!g.hasNext){let le={data:this.maskOperation({document:i,data:O.data,fetchPolicy:c,cause:W})};An(O)&&(le.error=new zi(O)),Object.keys(O.extensions||{}).length&&(le.extensions=O.extensions),A(le)}},error:O=>{if(_&&(_.loading=!1,_.error=O),v&&this.cache.removeOptimistic(g.id),this.broadcastQueries(),m==="ignore")return A({data:void 0});if(m==="all")return A({data:void 0,error:O});R(O)}})})})}fetchQuery(i,e){return xt(i.query,yt.QUERY),Zr(this,null,function*(){return cm(this.fetchObservableWithInfo(i,{networkStatus:e}).observable.pipe(wr(t=>{switch(t.kind){case"E":throw t.error;case"N":if(t.source!=="newNetworkStatus")return ci(t.value)}})),{defaultValue:{data:void 0}})})}transform(i){return this.documentTransform.transformDocument(i)}transformCache=new Oi(Pe["queryManager.getDocumentInfo"]||2e3);getDocumentInfo(i){let{transformCache:e}=this;if(!e.has(i)){let r=et(i),o={hasClientExports:ai(["client","export"],i,!0),hasForcedResolvers:Xl(i),hasNonreactiveDirective:ai(["nonreactive"],i),hasIncrementalDirective:ai(["defer"],i),nonReactiveQuery:Ev(i),clientQuery:ai(["client"],i)?i:null,serverQuery:rc([{name:"client",remove:!0},{name:"connection"},{name:"nonreactive"},{name:"unmask"}],i),operationType:r?.operation,defaultVars:Fi(r),asQuery:S(f({},i),{definitions:i.definitions.map(a=>a.kind==="OperationDefinition"&&a.operation!=="query"?S(f({},a),{operation:"query"}):a)})};e.set(i,o)}let t=e.get(i);if(t.violation)throw t.violation;return t}getVariables(i,e){let t=this.getDocumentInfo(i).defaultVars,r=Object.entries(e??{}).map(([o,a])=>[o,a===void 0?t[o]:a]);return f(f({},t),Object.fromEntries(r))}watchQuery(i){xt(i.query,yt.QUERY);let e=this.transform(i.query);return i=S(f({},i),{variables:this.getVariables(e,i.variables)}),typeof i.notifyOnNetworkStatusChange>"u"&&(i.notifyOnNetworkStatusChange=!0),new Tr({queryManager:this,options:i,transformedQuery:e})}query(i){let e=this.transform(i.query);return this.fetchQuery(S(f({},i),{query:e})).then(t=>S(f({},t),{data:this.maskOperation({document:e,data:t?.data,fetchPolicy:i.fetchPolicy})}))}clearStore(i={discardWatches:!0}){return this.cancelPendingFetches(Ye(96)),this.obsQueries.forEach(e=>{e.reset()}),this.mutationStore&&(this.mutationStore={}),this.cache.reset(i)}getObservableQueries(i="active"){let e=new Set,t=new Map,r=new Map,o=new Set;return Array.isArray(i)&&i.forEach(a=>{if(typeof a=="string")t.set(a,a),r.set(a,!1);else if(Zl(a)){let s=di(this.transform(a));t.set(s,Xe(a)),r.set(s,!1)}else Le(a)&&a.query&&o.add(a)}),this.obsQueries.forEach(a=>{let s=di(this.transform(a.options.query));if(i==="all"){e.add(a);return}let{queryName:l,options:{fetchPolicy:c}}=a;i==="active"&&c==="standby"||(i==="active"||l&&r.has(l)||s&&r.has(s))&&(e.add(a),l&&r.set(l,!0),s&&r.set(s,!0))}),o.size&&o.forEach(a=>{let s=new Tr({queryManager:this,options:S(f({},Li(this.defaultOptions.watchQuery,a)),{fetchPolicy:"network-only"})});e.add(s)}),D&&r.size&&r.forEach((a,s)=>{if(!a){let l=t.get(s);l?D&&C.warn(97,l):D&&C.warn(98)}}),e}refetchObservableQueries(i=!1){let e=[];return this.getObservableQueries(i?"all":"active").forEach(t=>{let{fetchPolicy:r}=t.options;(i||r!=="standby")&&r!=="cache-only"&&e.push(t.refetch())}),this.broadcastQueries(),Promise.all(e)}startGraphQLSubscription(i){let{query:e,variables:t}=i,{fetchPolicy:r="cache-first",errorPolicy:o="none",context:a={},extensions:s={}}=i;xt(e,yt.SUBSCRIPTION),e=this.transform(e),t=this.getVariables(e,t);let l;D&&C(!this.getDocumentInfo(e).hasClientExports||this.localState,99,Xe(e,"(anonymous)"));let c=(this.getDocumentInfo(e).hasClientExports?Pt(this.localState.getExportedVariables({client:this.client,document:e,variables:t,context:a})):we(t)).pipe(Jr(m=>{let{observable:u,restart:h}=this.getObservableFromLink(e,a,m,r,s),p=new Ir(this);return l=h,u.pipe(ne(g=>{let b=p.markSubscriptionResult(g,{document:e,variables:m,errorPolicy:o,cacheWriteBehavior:r==="no-cache"?0:2}),_={data:b??void 0};return An(g)?_.error=new zi(S(f({},g),{data:b})):yh(g)&&(_.error=g.extensions[Ja],delete g.extensions[Ja]),g.extensions&&Object.keys(g.extensions).length&&(_.extensions=g.extensions),_.error&&o==="none"&&(_.data=void 0),o==="ignore"&&delete _.error,_}),$n(g=>o==="ignore"?we({data:void 0}):we({data:void 0,error:g})),Ce(g=>!!(g.data||g.error)))}));return Object.assign(c,{restart:()=>l?.()})}broadcastQueries(){this.onBroadcast&&this.onBroadcast(),this.obsQueries.forEach(i=>i.notify())}inFlightLinkObservables=new Je(!1);getObservableFromLink(i,e,t,r,o,a=e?.queryDeduplication??this.queryDeduplication){let s={},{serverQuery:l,clientQuery:c,operationType:m,hasIncrementalDirective:u}=this.getDocumentInfo(i),h=Xe(i),p={client:this.client};if(t=this.cache.serializeVariables(i,t),l){let{inFlightLinkObservables:b,link:_}=this;try{let A=function(R){return new Ee(W=>{function O(){return R.subscribe({next:W.next.bind(W),complete:W.complete.bind(W),error:W.error.bind(W)})}let le=O();return s.restart||=()=>{le.unsubscribe(),le=O()},()=>{le.unsubscribe(),s.restart=void 0}})};var g=A;let v=this.incrementalHandler.prepareRequest({query:l,variables:t,context:S(f(f({},this.defaultContext),e),{queryDeduplication:a}),extensions:o});if(e=v.context,a){let R=di(l),W=ut(t);s=b.lookup(R,W),s.observable||(s.observable=Bi(_,v,p).pipe(A,pa(()=>{b.peek(R,W)===s&&b.remove(R,W)}),m===yt.SUBSCRIPTION?kn():Zt({refCount:!0})))}else s.observable=Bi(_,v,p).pipe(A)}catch(v){s.observable=ua(()=>v)}}else s.observable=we({data:{}});if(c){let{operation:b}=et(i);D&&C(this.localState,100,b[0].toUpperCase()+b.slice(1),h??"(anonymous)"),C(!u,101,b[0].toUpperCase()+b.slice(1),h??"(anonymous)"),s.observable=s.observable.pipe(Jr(_=>Pt(this.localState.execute({client:this.client,document:c,remoteResult:_,context:e,variables:t,fetchPolicy:r}))))}return{restart:()=>s.restart?.(),observable:s.observable.pipe($n(b=>{throw b=xh(b),Rc(b),b}))}}getResultsFromLink(i,{queryInfo:e,cacheWriteBehavior:t,observableQuery:r,exposeExtensions:o,prunePendingDeferFragments:a}){let{errorPolicy:s}=i,l=this.cache.transformForLink(i.query);return this.getObservableFromLink(l,i.context,i.variables,i.fetchPolicy).observable.pipe(ne(c=>{let b=e.markQueryResult(c,S(f({},i),{document:l,cacheWriteBehavior:t,returnPartialData:i.returnPartialData,prunePendingDeferFragments:a})),{dataState:m}=b,u=Be(b,["dataState"]),h=An(u);if(h&&s==="none"){r?.resetNotifications();let _=new zi(Nc(u));throw es.set(_,m),_}let p=m!=="complete",g=f({data:u.data},e.hasNext?{loading:!0,networkStatus:ee.streaming,dataState:m,partial:p}:{dataState:m,loading:!1,networkStatus:ee.ready,partial:p});return o&&"extensions"in u&&(g[Co]=u.extensions),h&&s!=="ignore"&&(g.error=new zi(Nc(u)),g.networkStatus!==ee.streaming&&(g.networkStatus=ee.error)),g}),$n(c=>{if(s==="none")throw r?.resetNotifications(),c;let m={data:void 0,dataState:"empty",loading:!1,networkStatus:ee.ready,partial:!0};return s!=="ignore"&&(m.error=c,m.networkStatus=ee.error),we(m)}))}fetchObservableWithInfo(i,{networkStatus:e=ee.loading,query:t=i.query,fetchQueryOperator:r=l=>l,onCacheHit:o=()=>{},observableQuery:a,exposeExtensions:s}){let l=this.getVariables(t,i.variables),{fetchPolicy:c="cache-first",errorPolicy:m="none",returnPartialData:u=!1,notifyOnNetworkStatusChange:h=!0,context:p={}}=i;this.prioritizeCacheValues&&(c==="network-only"||c==="cache-and-network")&&(c="cache-first");let g=Object.assign({},i,{query:t,variables:l,fetchPolicy:c,errorPolicy:m,returnPartialData:u,networkStatus:e,notifyOnNetworkStatusChange:h,context:p}),b=new Ir(this,a),_=O=>{g.variables=O;let le=c==="no-cache"?0:e===ee.refetch&&g.refetchWritePolicy!=="merge"?1:2,Ot=this.fetchQueryByPolicy(g,{queryInfo:b,cacheWriteBehavior:le,onCacheHit:o,observableQuery:a,exposeExtensions:s});return Ot.observable=Ot.observable.pipe(r),g.fetchPolicy!=="standby"&&a?.applyNextFetchPolicy("after-fetch",i),Ot},v=()=>{this.fetchCancelFns.delete(b.id)};this.fetchCancelFns.set(b.id,O=>{A.next({kind:"E",error:O,source:"network"})});let A=new P,R,W;if(this.getDocumentInfo(g.query).hasClientExports)D&&C(this.localState,102,Xe(g.query,"(anonymous)")),R=Pt(this.localState.getExportedVariables({client:this.client,document:g.query,variables:g.variables,context:g.context})).pipe(Jr(O=>_(O).observable)),W=!0;else{let O=_(g.variables);W=O.fromLink,R=O.observable}return{observable:new Ee(O=>{O.add(v),R.subscribe(O),A.subscribe(O)}).pipe(kn()),fromLink:W}}refetchQueries({updateCache:i,include:e,optimistic:t=!1,removeOptimistic:r=t?lo("refetchQueries"):void 0,onQueryUpdated:o}){let a=new Map;e&&this.getObservableQueries(e).forEach(l=>{if(l.options.fetchPolicy==="cache-only"||l.variablesUnknown)return;let c=l.getCurrentResult();a.set(l,{oq:l,lastDiff:{result:c?.data,complete:!c?.partial}})});let s=new Map;if(i){let l=new Set;this.cache.batch({update:i,optimistic:t&&r||!1,removeOptimistic:r,onWatchUpdated(c,m,u){let h=c.watcher;if(h instanceof Tr&&!l.has(h)){if(l.add(h),o){a.delete(h);let p=o(h,m,u);return p===!0&&(p=h.refetch().retain()),p!==!1&&s.set(h,p),p}o!==null&&h.options.fetchPolicy!=="cache-only"&&a.set(h,{oq:h,lastDiff:u,diff:m})}}})}return a.size&&a.forEach(({oq:l,lastDiff:c,diff:m})=>{let u;o&&(m||(m=l.getCacheDiff()),u=o(l,m,c)),(!o||u===!0)&&(u=l.refetch().retain()),u!==!1&&s.set(l,u)}),r&&this.cache.removeOptimistic(r),s}noCacheWarningsByCause=new WeakSet;maskOperation(i){let{document:e,data:t}=i;if(D){let{fetchPolicy:r,cause:o={}}=i,a=et(e)?.operation;this.dataMasking&&r==="no-cache"&&!Sv(e)&&!this.noCacheWarningsByCause.has(o)&&(this.noCacheWarningsByCause.add(o),D&&C.warn(103,Xe(e,`Unnamed ${a??"operation"}`)))}return this.dataMasking?vc(t,e,this.cache):t}maskFragment(i){let{data:e,fragment:t,fragmentName:r}=i;return this.dataMasking?bc(e,t,this.cache,r):e}fetchQueryByPolicy({query:i,variables:e,fetchPolicy:t,errorPolicy:r,returnPartialData:o,context:a,networkStatus:s},{cacheWriteBehavior:l,onCacheHit:c,queryInfo:m,observableQuery:u,exposeExtensions:h}){let p=()=>m.getDiff({query:i,variables:e,returnPartialData:!0,optimistic:!0}),g=(_,v)=>{let A=_.result;D&&!o&&A!==null&&kh(_.missing);let R=(O,le=_.dataState)=>(!_.complete&&!o&&(O=void 0,le="empty"),{data:O,dataState:le,loading:Vi(v),networkStatus:v,partial:!_.complete}),W=O=>we({kind:"N",value:R(O),resolvedVariables:e,source:"cache"});return(_.complete||o)&&this.getDocumentInfo(i).hasForcedResolvers?(D&&C(this.localState,104,Xe(i,"(anonymous)")),c(),Pt(this.localState.execute({client:this.client,document:i,remoteResult:A?{data:A}:void 0,context:a,variables:e,onlyRunForcedResolvers:!0,returnPartialData:!0,fetchPolicy:t}).then(O=>({kind:"N",value:R(O.data||void 0,_.complete?"complete":O.data?"partial":"empty"),resolvedVariables:e,source:"cache"})))):r==="none"&&v===ee.refetch&&_.missing?W(void 0):W(A||void 0)},b=({prunePendingDeferFragments:_=!0}={})=>this.getResultsFromLink({query:i,variables:e,context:a,fetchPolicy:t,errorPolicy:r,returnPartialData:o,networkStatus:s},{cacheWriteBehavior:l,queryInfo:m,observableQuery:u,exposeExtensions:h,prunePendingDeferFragments:_}).pipe(Eh(),mm(),ne(v=>S(f({},v),{resolvedVariables:e,source:"network"})));switch(t){default:case"cache-first":{let _=p();return _.complete?{fromLink:!1,observable:g(_,ee.ready)}:o?{fromLink:!0,observable:or(g(_,ee.loading),b())}:{fromLink:!0,observable:b()}}case"cache-and-network":{let _=p();return _.complete||o?{fromLink:!0,observable:or(g(_,ee.loading),b({prunePendingDeferFragments:!1}))}:{fromLink:!0,observable:b()}}case"cache-only":return{fromLink:!1,observable:or(g(p(),ee.ready))};case"network-only":return{fromLink:!0,observable:b({prunePendingDeferFragments:s!==ee.refetch})};case"no-cache":return{fromLink:!0,observable:b().pipe(ne(_=>(_.kind==="N"&&_.value.data!=null&&this.cache.configuresScalars()&&(_.value.data=_r(_.value.data,i,this.cache)),_)))};case"standby":return{fromLink:!1,observable:Ft}}}};function Eh(){let n=!1;return st({next(){n=!0},complete(){C(n,105)}})}function Sv(n){let i=!0;return mt(n,{FragmentSpread:e=>{if(i=!!e.directives&&e.directives.some(t=>t.name.value==="unmask"),!i)return En}}),i}function Ev(n){return mt(n,{FragmentSpread:i=>{if(!i.directives?.some(e=>e.name.value==="unmask"))return S(f({},i),{directives:[...i.directives||[],{kind:w.DIRECTIVE,name:{kind:w.NAME,value:"nonreactive"}}]})}})}function Nc(n){var a;if(n.extensions?.[xn]==null)return n;let r=n,{extensions:o}=r,s=o,{[a=xn]:i}=s,e=Be(s,[ma(a)]),t=Be(r,["extensions"]);return Object.keys(e).length>0&&(t.extensions=e),t}var Mh=!1,Hi=class{link;cache;disableNetworkFetches;set prioritizeCacheValues(i){this.queryManager.prioritizeCacheValues=i}get prioritizeCacheValues(){return this.queryManager.prioritizeCacheValues}version;queryDeduplication;defaultOptions;devtoolsConfig;refetchEventManager;queryManager;devToolsHookCb;resetStoreCallbacks=[];clearStoreCallbacks=[];constructor(i){D&&(C(i.cache,71),C(i.link,72));let{cache:e,documentTransform:t,ssrMode:r=!1,ssrForceFetchDelay:o=0,queryDeduplication:a=!0,defaultOptions:s,defaultContext:l,assumeImmutableResults:c=e.assumeImmutableResults,localState:m,devtools:u,dataMasking:h,link:p,incrementalHandler:g=new ko,experiments:b=[],refetchEventManager:_}=i;this.link=p,this.cache=e,this.queryDeduplication=a,this.defaultOptions=s||{},this.devtoolsConfig=S(f({},u),{enabled:u?.enabled??D}),this.watchQuery=this.watchQuery.bind(this),this.query=this.query.bind(this),this.mutate=this.mutate.bind(this),this.watchFragment=this.watchFragment.bind(this),this.resetStore=this.resetStore.bind(this),this.reFetchObservableQueries=this.refetchObservableQueries=this.refetchObservableQueries.bind(this),this.version=so,this.queryManager=new is({client:this,defaultOptions:this.defaultOptions,defaultContext:l,documentTransform:t,queryDeduplication:a,ssrMode:r,dataMasking:!!h,clientOptions:i,incrementalHandler:g,assumeImmutableResults:c,onBroadcast:this.devtoolsConfig.enabled?()=>{this.devToolsHookCb&&this.devToolsHookCb()}:void 0,localState:m}),this.prioritizeCacheValues=r||o>0,o&&setTimeout(()=>{this.prioritizeCacheValues=!1},o),this.devtoolsConfig.enabled&&this.connectToDevTools(),b.forEach(v=>v.call(this,i)),this.refetchEventManager=_,this.refetchEventManager?.connect(this)}connectToDevTools(){if(typeof window>"u")return;let i=window,e=Symbol.for("apollo.devtools");if((i[e]=i[e]||[]).push(this),i.__APOLLO_CLIENT__=this,!Mh&&D){Mh=!0;let t=window,r=t.navigator.userAgent,o;typeof r=="string"&&(r.indexOf("Chrome/")>-1?o="https://chrome.google.com/webstore/detail/apollo-client-developer-t/jdkknkkbebbapilgoeccciglkfbmbnfm":r.indexOf("Firefox/")>-1&&(o="https://addons.mozilla.org/en-US/firefox/addon/apollo-developer-tools/")),t.document&&t.top===t.self&&/^(https?|file):$/.test(t.location.protocol)&&o&&setTimeout(()=>{t.__APOLLO_DEVTOOLS_GLOBAL_HOOK__||D&&C.log("Download the Apollo DevTools for a better development experience: %s",o)},1e4)}}get documentTransform(){return this.queryManager.documentTransform}get localState(){return this.queryManager.localState}set localState(i){this.queryManager.localState=i}stop(){this.queryManager.stop(),this.refetchEventManager?.disconnect(this)}watchQuery(i){let{refetchOn:e}=i;if(this.defaultOptions.watchQuery){let t=this.defaultOptions.watchQuery.refetchOn,r;e&&typeof e=="object"&&(typeof t=="object"?r=f(f({},t),e):t!=null&&(r=o=>{let a=e[o.source]??t;return typeof a=="function"?a(o):a})),i=Li(this.defaultOptions.watchQuery,i),r&&(i.refetchOn=r)}if(D){let{query:t}=i,{refetchEventManager:r}=this;if(e){let o=Xe(t,"(anonymous)");r?typeof e=="object"&&Object.keys(e).forEach(a=>{r.hasSource(a)||D&&C.warn(74,a,o)}):D&&C.warn(73,o)}}return this.queryManager.watchQuery(i)}query=i=>(this.defaultOptions.query&&(i=Li(this.defaultOptions.query,i)),D&&(C(i.fetchPolicy!=="cache-and-network",75),C(i.fetchPolicy!=="standby",76),C(i.query,77),C(i.query.kind==="Document",78),C(!i.returnPartialData,79),C(!i.pollInterval,80),C(!i.notifyOnNetworkStatusChange,81)),this.queryManager.query(i));mutate=i=>{let e=Li(Tt({fetchPolicy:"network-only",errorPolicy:"none"},this.defaultOptions.mutate),i);return D&&(C(e.mutation,82),C(e.fetchPolicy==="network-only"||e.fetchPolicy==="no-cache",83)),xt(e.mutation,yt.MUTATION),this.queryManager.mutate(e)};subscribe(i){let e={},t=this.queryManager.startGraphQLSubscription(i),r=t.pipe(ne(o=>S(f({},o),{data:this.queryManager.maskOperation({document:i.query,data:o.data,fetchPolicy:i.fetchPolicy,cause:e})})));return Object.assign(r,{restart:t.restart})}readQuery(i,e=!!i.optimistic){return this.cache.readQuery(S(f({},i),{query:this.transform(i.query)}),e)}watchFragment(i){let e=this.queryManager.dataMasking,t=this.cache.watchFragment(S(f({},i),{fragment:this.transform(i.fragment,e)}));return D?wo(t,Symbol.for("apollo.transform.dev.mask"),r=>S(f({},r),{data:this.queryManager.maskFragment(S(f({},i),{data:r.data}))})):t}readFragment(i,e=!!i.optimistic){return this.cache.readFragment(S(f({},i),{fragment:this.transform(i.fragment)}),e)}writeQuery(i){let e=this.cache.writeQuery(i);return i.broadcast!==!1&&this.queryManager.broadcastQueries(),e}writeFragment(i){let e=this.cache.writeFragment(i);return i.broadcast!==!1&&this.queryManager.broadcastQueries(),e}__actionHookForDevTools(i){this.devToolsHookCb=i}__requestRaw(i){return Bi(this.link,i,{client:this})}resetStore(){return Promise.resolve().then(()=>this.queryManager.clearStore({discardWatches:!1})).then(()=>Promise.all(this.resetStoreCallbacks.map(i=>i()))).then(()=>this.refetchObservableQueries())}clearStore(){return Promise.resolve().then(()=>this.queryManager.clearStore({discardWatches:!0})).then(()=>Promise.all(this.clearStoreCallbacks.map(i=>i())))}onResetStore(i){return this.resetStoreCallbacks.push(i),()=>{this.resetStoreCallbacks=this.resetStoreCallbacks.filter(e=>e!==i)}}onClearStore(i){return this.clearStoreCallbacks.push(i),()=>{this.clearStoreCallbacks=this.clearStoreCallbacks.filter(e=>e!==i)}}reFetchObservableQueries;refetchObservableQueries(i){return this.queryManager.refetchObservableQueries(i)}refetchQueries(i){let e=this.queryManager.refetchQueries(i),t=[],r=[];e.forEach((a,s)=>{t.push(s),r.push(a)});let o=Promise.all(r);return o.queries=t,o.results=r,o.catch(a=>{D&&C.debug(84,a)}),o}getObservableQueries(i="active"){return this.queryManager.getObservableQueries(i)}extract(i){return this.cache.extract(i)}restore(i){return this.cache.restore(i)}setLink(i){this.link=i}get defaultContext(){return this.queryManager.defaultContext}maskedFragmentTransform=new On(oc);transform(i,e=!1){let t=this.queryManager.transform(i);return e?this.maskedFragmentTransform.transformDocument(t):t}};D&&(Hi.prototype.getMemoryInternals=$l);var rs=new Map,Lc=new Map,Th=!0,Oo=!1;function Ih(n){return n.replace(/[\s,]+/g," ").trim()}function Mv(n){return Ih(n.source.body.substring(n.start,n.end))}function Tv(n){var i=new Set,e=[];return n.definitions.forEach(function(t){if(t.kind==="FragmentDefinition"){var r=t.name.value,o=Mv(t.loc),a=Lc.get(r);a&&!a.has(o)?Th&&console.warn("Warning: fragment with name "+r+` already exists.
graphql-tag enforces all fragment names across your application to be unique; read more about
this in the docs: http://dev.apollodata.com/core/fragments.html#unique-names`):a||Lc.set(r,a=new Set),a.add(o),i.has(o)||(i.add(o),e.push(t))}else e.push(t)}),sl(sl({},n),{definitions:e})}function Iv(n){var i=new Set(n.definitions);i.forEach(function(t){t.loc&&delete t.loc,Object.keys(t).forEach(function(r){var o=t[r];o&&typeof o=="object"&&i.add(o)})});var e=n.loc;return e&&(delete e.startToken,delete e.endToken),n}function Av(n){var i=Ih(n);if(!rs.has(i)){var e=Fa(n,{experimentalFragmentVariables:Oo,allowLegacyFragmentVariables:Oo,experimentalFragmentArguments:Oo});if(!e||e.kind!=="Document")throw new Error("Not a valid GraphQL document.");rs.set(i,Iv(Tv(e)))}return rs.get(i)}function fi(n){for(var i=[],e=1;e<arguments.length;e++)i[e-1]=arguments[e];typeof n=="string"&&(n=[n]);var t=n[0];return i.forEach(function(r,o){r&&r.kind==="Document"?t+=r.loc.source.body:t+=r,t+=n[o+1]}),Av(t)}function Ah(){rs.clear(),Lc.clear()}function Rh(){Th=!1}function Oh(){Oo=!0}function Fh(){Oo=!1}var Ro={gql:fi,resetCaches:Ah,disableFragmentWarnings:Rh,enableExperimentalFragmentVariables:Oh,disableExperimentalFragmentVariables:Fh};(function(n){n.gql=Ro.gql,n.resetCaches=Ro.resetCaches,n.disableFragmentWarnings=Ro.disableFragmentWarnings,n.enableExperimentalFragmentVariables=Ro.enableExperimentalFragmentVariables,n.disableExperimentalFragmentVariables=Ro.disableExperimentalFragmentVariables})(fi||(fi={}));fi.default=fi;function Ph(n){return new Ee(i=>(n().then(e=>{i.closed||(i.next(e),i.complete())},e=>{i.closed||i.error(e)}),()=>i.unsubscribe()))}function Rv(n,i){return i?n.pipe(ne(e=>S(f({},e),{loading:!1})),Me({data:void 0,loading:!0})):n.pipe(ne(e=>S(f({},e),{loading:!1})))}var Bc=class{zone;constructor(i){this.zone=i}now=Date.now;schedule(i,e=0,t){return this.zone.run(()=>sm.schedule(i,e,t))}};function jc(n,i){return n.pipe(lm(new Bc(i)))}var zc=class{obsQuery;valueChanges;constructor(i,e){this.obsQuery=i,this.valueChanges=jc(Pt(this.obsQuery),e)}get options(){return this.obsQuery.options}get variables(){return this.obsQuery.variables}getCurrentResult(){return this.obsQuery.getCurrentResult()}refetch(i){return this.obsQuery.refetch(i)}fetchMore(i){return this.obsQuery.fetchMore(i)}subscribeToMore(i){return this.obsQuery.subscribeToMore(i)}updateQuery(i){return this.obsQuery.updateQuery(i)}stopPolling(){return this.obsQuery.stopPolling()}startPolling(i){return this.obsQuery.startPolling(i)}setVariables(i){return this.obsQuery.setVariables(i)}reobserve(i){return this.obsQuery.reobserve(i)}},Nh=new k("APOLLO_FLAGS"),Lh=new k("APOLLO_OPTIONS"),Ov=new k("APOLLO_NAMED_OPTIONS"),os=class{ngZone;flags;_client;useMutationLoading;constructor(i,e,t){this.ngZone=i,this.flags=e,this._client=t,this.useMutationLoading=e?.useMutationLoading??!1}watchQuery(i){return new zc(this.ensureClient().watchQuery(f({},i)),this.ngZone)}query(i){return Ph(()=>this.ensureClient().query(f({},i)))}mutate(i){return Rv(Ph(()=>this.ensureClient().mutate(f({},i))),i.useMutationLoading??this.useMutationLoading)}watchFragment(i){let o=i,{useZone:e}=o,t=Be(o,["useZone"]),r=this.ensureClient().watchFragment(f({},t));return e!==!0?r:jc(r,this.ngZone)}subscribe(i){let o=i,{useZone:e}=o,t=Be(o,["useZone"]),r=this.ensureClient().subscribe(f({},t));return e!==!0?r:jc(r,this.ngZone)}get client(){return this.ensureClient()}set client(i){if(this._client)throw new Error("Client has been already defined");this._client=i}ensureClient(){return this.checkInstance(),this._client}checkInstance(){if(this._client)return!0;throw new Error("Client has not been defined yet")}},Ar=(()=>{class n extends os{map=new Map;constructor(e,t,r,o){if(super(e,o),t&&this.createDefault(t),r&&typeof r=="object"){for(let a in r)if(r.hasOwnProperty(a)){let s=r[a];this.create(s,a)}}}create(e,t){Vc(t)?this.createNamed(t,e):this.createDefault(e)}default(){return this}use(e){return Vc(e)?this.map.get(e):this.default()}createDefault(e){if(this._client)throw new Error("Apollo has been already created.");this.client=this.ngZone.runOutsideAngular(()=>new Hi(e))}createNamed(e,t){if(this.map.has(e))throw new Error(`Client ${e} has been already created`);this.map.set(e,new os(this.ngZone,this.flags,this.ngZone.runOutsideAngular(()=>new Hi(t))))}removeClient(e){Vc(e)?this.map.delete(e):this._client=void 0}static \u0275fac=function(t){return new(t||n)(qe(Y),qe(Lh,8),qe(Ov,8),qe(Nh,8))};static \u0275prov=Q({token:n,factory:n.\u0275fac})}return n})();function Vc(n){return!!n&&n!=="default"}function WF(n,i={}){return[Ar,{provide:Lh,useFactory:n},{provide:Nh,useValue:i}]}var Vh=(()=>{class n{apollo;client="default";constructor(e){this.apollo=e}watch(...[e]){return this.apollo.use(this.client).watchQuery(S(f({},e),{query:this.document}))}fetch(...[e]){return this.apollo.use(this.client).query(S(f({},e),{query:this.document}))}static \u0275fac=function(t){return new(t||n)(qe(Ar))};static \u0275prov=Q({token:n,factory:n.\u0275fac})}return n})();var Fv=fi,He=Fv;var Gh=(()=>{class n{_renderer;_elementRef;onChange=e=>{};onTouched=()=>{};constructor(e,t){this._renderer=e,this._elementRef=t}setProperty(e,t){this._renderer.setProperty(this._elementRef.nativeElement,e,t)}registerOnTouched(e){this.onTouched=e}registerOnChange(e){this.onChange=e}setDisabledState(e){this.setProperty("disabled",e)}static \u0275fac=function(t){return new(t||n)(fe(be),fe(F))};static \u0275dir=x({type:n})}return n})(),jo=(()=>{class n extends Gh{static \u0275fac=(()=>{let e;return function(r){return(e||(e=pe(n)))(r||n)}})();static \u0275dir=x({type:n,features:[$]})}return n})(),Ht=new k(""),Pv={provide:Ht,useExisting:rt(()=>Nv),multi:!0},Nv=(()=>{class n extends jo{writeValue(e){this.setProperty("checked",e)}static \u0275fac=(()=>{let e;return function(r){return(e||(e=pe(n)))(r||n)}})();static \u0275dir=x({type:n,selectors:[["input","type","checkbox","formControlName",""],["input","type","checkbox","formControl",""],["input","type","checkbox","ngModel",""]],hostBindings:function(t,r){t&1&&X("change",function(a){return r.onChange(a.target.checked)})("blur",function(){return r.onTouched()})},standalone:!1,features:[Z([Pv]),$]})}return n})(),Lv={provide:Ht,useExisting:rt(()=>Qh),multi:!0};function Vv(){let n=fl()?fl().getUserAgent():"";return/android (\d+)/.test(n.toLowerCase())}var Bv=new k(""),Qh=(()=>{class n extends Gh{_compositionMode;_composing=!1;constructor(e,t,r){super(e,t),this._compositionMode=r,this._compositionMode==null&&(this._compositionMode=!Vv())}writeValue(e){let t=e??"";this.setProperty("value",t)}_handleInput(e){(!this._compositionMode||this._compositionMode&&!this._composing)&&this.onChange(e)}_compositionStart(){this._composing=!0}_compositionEnd(e){this._composing=!1,this._compositionMode&&this.onChange(e)}static \u0275fac=function(t){return new(t||n)(fe(be),fe(F),fe(Bv,8))};static \u0275dir=x({type:n,selectors:[["input","formControlName","",3,"type","checkbox"],["textarea","formControlName",""],["input","formControl","",3,"type","checkbox"],["textarea","formControl",""],["input","ngModel","",3,"type","checkbox"],["textarea","ngModel",""],["","ngDefaultControl",""]],hostBindings:function(t,r){t&1&&X("input",function(a){return r._handleInput(a.target.value)})("blur",function(){return r.onTouched()})("compositionstart",function(){return r._compositionStart()})("compositionend",function(a){return r._compositionEnd(a.target.value)})},standalone:!1,features:[Z([Lv]),$]})}return n})();function Wc(n){return n==null||qc(n)===0}function qc(n){return n==null?null:Array.isArray(n)||typeof n=="string"?n.length:n instanceof Set?n.size:null}var Nn=new k(""),zo=new k(""),jv=/^(?=.{1,254}$)(?=.{1,64}@)[a-zA-Z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-zA-Z0-9!#$%&'*+/=?^_`{|}~-]+)*@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/,gi=class{static min(i){return $h(i)}static max(i){return Kh(i)}static required(i){return zv(i)}static requiredTrue(i){return Hv(i)}static email(i){return Uv(i)}static minLength(i){return Wv(i)}static maxLength(i){return qv(i)}static pattern(i){return Gv(i)}static nullValidator(i){return ss()}static compose(i){return tp(i)}static composeAsync(i){return np(i)}};function $h(n){return i=>{if(i.value==null||n==null)return null;let e=parseFloat(i.value);return!isNaN(e)&&e<n?{min:{min:n,actual:i.value}}:null}}function Kh(n){return i=>{if(i.value==null||n==null)return null;let e=parseFloat(i.value);return!isNaN(e)&&e>n?{max:{max:n,actual:i.value}}:null}}function zv(n){return Wc(n.value)?{required:!0}:null}function Hv(n){return n.value===!0?null:{required:!0}}function Uv(n){return Wc(n.value)||jv.test(n.value)?null:{email:!0}}function Wv(n){return i=>{let e=i.value?.length??qc(i.value);return e===null||e===0?null:e<n?{minlength:{requiredLength:n,actualLength:e}}:null}}function qv(n){return i=>{let e=i.value?.length??qc(i.value);return e!==null&&e>n?{maxlength:{requiredLength:n,actualLength:e}}:null}}function Gv(n){if(!n)return ss;let i,e;return typeof n=="string"?(e="",n.charAt(0)!=="^"&&(e+="^"),e+=n,n.charAt(n.length-1)!=="$"&&(e+="$"),i=new RegExp(e)):(e=n.toString(),i=n),t=>{if(Wc(t.value))return null;let r=t.value;return i.test(r)?null:{pattern:{requiredPattern:e,actualValue:r}}}}function ss(n){return null}function Yh(n){return n!=null}function Xh(n){return vm(n)?Pt(n):n}function Zh(n){let i={};return n.forEach(e=>{i=e!=null?f(f({},i),e):i}),Object.keys(i).length===0?null:i}function Jh(n,i){return i.map(e=>e(n))}function Qv(n){return!n.validate}function ep(n){return n.map(i=>Qv(i)?i:e=>i.validate(e))}function tp(n){if(!n)return null;let i=n.filter(Yh);return i.length==0?null:function(e){return Zh(Jh(e,i))}}function Gc(n){return n!=null?tp(ep(n)):null}function np(n){if(!n)return null;let i=n.filter(Yh);return i.length==0?null:function(e){let t=Jh(e,i).map(Xh);return Di(t).pipe(ne(Zh))}}function Qc(n){return n!=null?np(ep(n)):null}function Bh(n,i){return n===null?[i]:Array.isArray(n)?[...n,i]:[n,i]}function ip(n){return n._rawValidators}function rp(n){return n._rawAsyncValidators}function Uc(n){return n?Array.isArray(n)?n:[n]:[]}function ls(n,i){return Array.isArray(n)?n.includes(i):n===i}function jh(n,i){let e=Uc(i);return Uc(n).forEach(r=>{ls(e,r)||e.push(r)}),e}function zh(n,i){return Uc(i).filter(e=>!ls(n,e))}var cs=class{get value(){return this.control?this.control.value:null}get valid(){return this.control?this.control.valid:null}get invalid(){return this.control?this.control.invalid:null}get pending(){return this.control?this.control.pending:null}get disabled(){return this.control?this.control.disabled:null}get enabled(){return this.control?this.control.enabled:null}get errors(){return this.control?this.control.errors:null}get pristine(){return this.control?this.control.pristine:null}get dirty(){return this.control?this.control.dirty:null}get touched(){return this.control?this.control.touched:null}get status(){return this.control?this.control.status:null}get untouched(){return this.control?this.control.untouched:null}get statusChanges(){return this.control?this.control.statusChanges:null}get valueChanges(){return this.control?this.control.valueChanges:null}get path(){return null}_composedValidatorFn;_composedAsyncValidatorFn;_rawValidators=[];_rawAsyncValidators=[];_setValidators(i){this._rawValidators=i||[],this._composedValidatorFn=Gc(this._rawValidators)}_setAsyncValidators(i){this._rawAsyncValidators=i||[],this._composedAsyncValidatorFn=Qc(this._rawAsyncValidators)}get validator(){return this._composedValidatorFn||null}get asyncValidator(){return this._composedAsyncValidatorFn||null}_onDestroyCallbacks=[];_registerOnDestroy(i){this._onDestroyCallbacks.push(i)}_invokeOnDestroyCallbacks(){this._onDestroyCallbacks.forEach(i=>i()),this._onDestroyCallbacks=[]}reset(i=void 0){this.control?.reset(i)}hasError(i,e){return this.control?this.control.hasError(i,e):!1}getError(i,e){return this.control?this.control.getError(i,e):null}},Pn=class extends cs{name;get formDirective(){return null}get path(){return null}},Ct=class extends cs{_parent=null;name=null;valueAccessor=null},ds=class{_cd;constructor(i){this._cd=i}get isTouched(){return this._cd?.control?._touched?.(),!!this._cd?.control?.touched}get isUntouched(){return!!this._cd?.control?.untouched}get isPristine(){return this._cd?.control?._pristine?.(),!!this._cd?.control?.pristine}get isDirty(){return!!this._cd?.control?.dirty}get isValid(){return this._cd?.control?._status?.(),!!this._cd?.control?.valid}get isInvalid(){return!!this._cd?.control?.invalid}get isPending(){return!!this._cd?.control?.pending}get isSubmitted(){return this._cd?._submitted?.(),!!this._cd?.submitted}};var l1=(()=>{class n extends ds{constructor(e){super(e)}static \u0275fac=function(t){return new(t||n)(fe(Ct,2))};static \u0275dir=x({type:n,selectors:[["","formControlName",""],["","ngModel",""],["","formControl",""]],hostVars:14,hostBindings:function(t,r){t&2&&B("ng-untouched",r.isUntouched)("ng-touched",r.isTouched)("ng-pristine",r.isPristine)("ng-dirty",r.isDirty)("ng-valid",r.isValid)("ng-invalid",r.isInvalid)("ng-pending",r.isPending)},standalone:!1,features:[$]})}return n})(),c1=(()=>{class n extends ds{constructor(e){super(e)}static \u0275fac=function(t){return new(t||n)(fe(Pn,10))};static \u0275dir=x({type:n,selectors:[["","formGroupName",""],["","formArrayName",""],["","ngModelGroup",""],["","formGroup",""],["","formArray",""],["form",3,"ngNoForm",""],["","ngForm",""]],hostVars:16,hostBindings:function(t,r){t&2&&B("ng-untouched",r.isUntouched)("ng-touched",r.isTouched)("ng-pristine",r.isPristine)("ng-dirty",r.isDirty)("ng-valid",r.isValid)("ng-invalid",r.isInvalid)("ng-pending",r.isPending)("ng-submitted",r.isSubmitted)},standalone:!1,features:[$]})}return n})();var Fo="VALID",as="INVALID",Rr="PENDING",Po="DISABLED",_i=class{},ms=class extends _i{value;source;constructor(i,e){super(),this.value=i,this.source=e}},Lo=class extends _i{pristine;source;constructor(i,e){super(),this.pristine=i,this.source=e}},Vo=class extends _i{touched;source;constructor(i,e){super(),this.touched=i,this.source=e}},Or=class extends _i{status;source;constructor(i,e){super(),this.status=i,this.source=e}},us=class extends _i{source;constructor(i){super(),this.source=i}},hs=class extends _i{source;constructor(i){super(),this.source=i}};function op(n){return(vs(n)?n.validators:n)||null}function $v(n){return Array.isArray(n)?Gc(n):n||null}function ap(n,i){return(vs(i)?i.asyncValidators:n)||null}function Kv(n){return Array.isArray(n)?Qc(n):n||null}function vs(n){return n!=null&&!Array.isArray(n)&&typeof n=="object"}function Yv(n,i,e){let t=n.controls;if(!(i?Object.keys(t):t).length)throw new Si(1e3,"");if(!t[e])throw new Si(1001,"")}function Xv(n,i,e){n._forEachChild((t,r)=>{if(e[r]===void 0)throw new Si(-1002,"")})}var ps=class{_pendingDirty=!1;_hasOwnPendingAsyncValidator=null;_pendingTouched=!1;_onCollectionChange=()=>{};_updateOn;_parent=null;_asyncValidationSubscription;_composedValidatorFn;_composedAsyncValidatorFn;_rawValidators;_rawAsyncValidators;value;constructor(i,e){this._assignValidators(i),this._assignAsyncValidators(e)}get validator(){return this._composedValidatorFn}set validator(i){this._rawValidators=this._composedValidatorFn=i}get asyncValidator(){return this._composedAsyncValidatorFn}set asyncValidator(i){this._rawAsyncValidators=this._composedAsyncValidatorFn=i}get parent(){return this._parent}get status(){return en(this.statusReactive)}set status(i){en(()=>this.statusReactive.set(i))}_status=vt(()=>this.statusReactive());statusReactive=Se(void 0);get valid(){return this.status===Fo}get invalid(){return this.status===as}get pending(){return this.status===Rr}get disabled(){return this.status===Po}get enabled(){return this.status!==Po}errors;get pristine(){return en(this.pristineReactive)}set pristine(i){en(()=>this.pristineReactive.set(i))}_pristine=vt(()=>this.pristineReactive());pristineReactive=Se(!0);get dirty(){return!this.pristine}get touched(){return en(this.touchedReactive)}set touched(i){en(()=>this.touchedReactive.set(i))}_touched=vt(()=>this.touchedReactive());touchedReactive=Se(!1);get untouched(){return!this.touched}_events=new P;events=this._events.asObservable();valueChanges;statusChanges;get updateOn(){return this._updateOn?this._updateOn:this.parent?this.parent.updateOn:"change"}setValidators(i){this._assignValidators(i)}setAsyncValidators(i){this._assignAsyncValidators(i)}addValidators(i){this.setValidators(jh(i,this._rawValidators))}addAsyncValidators(i){this.setAsyncValidators(jh(i,this._rawAsyncValidators))}removeValidators(i){this.setValidators(zh(i,this._rawValidators))}removeAsyncValidators(i){this.setAsyncValidators(zh(i,this._rawAsyncValidators))}hasValidator(i){return ls(this._rawValidators,i)}hasAsyncValidator(i){return ls(this._rawAsyncValidators,i)}clearValidators(){this.validator=null}clearAsyncValidators(){this.asyncValidator=null}markAsTouched(i={}){let e=this.touched===!1;this.touched=!0;let t=i.sourceControl??this;i.onlySelf||this._parent?.markAsTouched(S(f({},i),{sourceControl:t})),e&&i.emitEvent!==!1&&this._events.next(new Vo(!0,t))}markAllAsDirty(i={}){this.markAsDirty({onlySelf:!0,emitEvent:i.emitEvent,sourceControl:this}),this._forEachChild(e=>e.markAllAsDirty(i))}markAllAsTouched(i={}){this.markAsTouched({onlySelf:!0,emitEvent:i.emitEvent,sourceControl:this}),this._forEachChild(e=>e.markAllAsTouched(i))}markAsUntouched(i={}){let e=this.touched===!0;this.touched=!1,this._pendingTouched=!1;let t=i.sourceControl??this;this._forEachChild(r=>{r.markAsUntouched({onlySelf:!0,emitEvent:i.emitEvent,sourceControl:t})}),i.onlySelf||this._parent?._updateTouched(i,t),e&&i.emitEvent!==!1&&this._events.next(new Vo(!1,t))}markAsDirty(i={}){let e=this.pristine===!0;this.pristine=!1;let t=i.sourceControl??this;i.onlySelf||this._parent?.markAsDirty(S(f({},i),{sourceControl:t})),e&&i.emitEvent!==!1&&this._events.next(new Lo(!1,t))}markAsPristine(i={}){let e=this.pristine===!1;this.pristine=!0,this._pendingDirty=!1;let t=i.sourceControl??this;this._forEachChild(r=>{r.markAsPristine({onlySelf:!0,emitEvent:i.emitEvent})}),i.onlySelf||this._parent?._updatePristine(i,t),e&&i.emitEvent!==!1&&this._events.next(new Lo(!0,t))}markAsPending(i={}){this.status=Rr;let e=i.sourceControl??this;i.emitEvent!==!1&&(this._events.next(new Or(this.status,e)),this.statusChanges.emit(this.status)),i.onlySelf||this._parent?.markAsPending(S(f({},i),{sourceControl:e}))}disable(i={}){let e=this._parentMarkedDirty(i.onlySelf);this.status=Po,this.errors=null,this._forEachChild(r=>{r.disable(S(f({},i),{onlySelf:!0}))}),this._updateValue();let t=i.sourceControl??this;i.emitEvent!==!1&&(this._events.next(new ms(this.value,t)),this._events.next(new Or(this.status,t)),this.valueChanges.emit(this.value),this.statusChanges.emit(this.status)),this._updateAncestors(S(f({},i),{skipPristineCheck:e}),this),this._onDisabledChange.forEach(r=>r(!0))}enable(i={}){let e=this._parentMarkedDirty(i.onlySelf);this.status=Fo,this._forEachChild(t=>{t.enable(S(f({},i),{onlySelf:!0}))}),this.updateValueAndValidity({onlySelf:!0,emitEvent:i.emitEvent}),this._updateAncestors(S(f({},i),{skipPristineCheck:e}),this),this._onDisabledChange.forEach(t=>t(!1))}_updateAncestors(i,e){i.onlySelf||(this._parent?.updateValueAndValidity(i),i.skipPristineCheck||this._parent?._updatePristine({},e),this._parent?._updateTouched({},e))}setParent(i){this._parent=i}getRawValue(){return this.value}updateValueAndValidity(i={}){if(this._setInitialStatus(),this._updateValue(),this.enabled){let t=this._cancelExistingSubscription();this.errors=this._runValidator(),this.status=this._calculateStatus(),(this.status===Fo||this.status===Rr)&&this._runAsyncValidator(t,i.emitEvent)}let e=i.sourceControl??this;i.emitEvent!==!1&&(this._events.next(new ms(this.value,e)),this._events.next(new Or(this.status,e)),this.valueChanges.emit(this.value),this.statusChanges.emit(this.status)),i.onlySelf||this._parent?.updateValueAndValidity(S(f({},i),{sourceControl:e}))}_updateTreeValidity(i={emitEvent:!0}){this._forEachChild(e=>e._updateTreeValidity(i)),this.updateValueAndValidity({onlySelf:!0,emitEvent:i.emitEvent})}_setInitialStatus(){this.status=this._allControlsDisabled()?Po:Fo}_runValidator(){return this.validator?this.validator(this):null}_runAsyncValidator(i,e){if(this.asyncValidator){this.status=Rr,this._hasOwnPendingAsyncValidator={emitEvent:e!==!1,shouldHaveEmitted:i!==!1};let t=Xh(this.asyncValidator(this));this._asyncValidationSubscription=t.subscribe(r=>{this._hasOwnPendingAsyncValidator=null,this.setErrors(r,{emitEvent:e,shouldHaveEmitted:i})})}}_cancelExistingSubscription(){if(this._asyncValidationSubscription){this._asyncValidationSubscription.unsubscribe();let i=(this._hasOwnPendingAsyncValidator?.emitEvent||this._hasOwnPendingAsyncValidator?.shouldHaveEmitted)??!1;return this._hasOwnPendingAsyncValidator=null,i}return!1}setErrors(i,e={}){this.errors=i,this._updateControlsErrors(e.emitEvent!==!1,this,e.shouldHaveEmitted)}get(i){let e=i;return e==null||(Array.isArray(e)||(e=e.split(".")),e.length===0)?null:e.reduce((t,r)=>t&&t._find(r),this)}getError(i,e){let t=e?this.get(e):this;return t?.errors?t.errors[i]:null}hasError(i,e){return!!this.getError(i,e)}get root(){let i=this;for(;i._parent;)i=i._parent;return i}_updateControlsErrors(i,e,t){this.status=this._calculateStatus(),i&&this.statusChanges.emit(this.status),(i||t)&&this._events.next(new Or(this.status,e)),this._parent&&this._parent._updateControlsErrors(i,e,t)}_initObservables(){this.valueChanges=new q,this.statusChanges=new q}_calculateStatus(){return this._allControlsDisabled()?Po:this.errors?as:this._hasOwnPendingAsyncValidator||this._anyControlsHaveStatus(Rr)?Rr:this._anyControlsHaveStatus(as)?as:Fo}_anyControlsHaveStatus(i){return this._anyControls(e=>e.status===i)}_anyControlsDirty(){return this._anyControls(i=>i.dirty)}_anyControlsTouched(){return this._anyControls(i=>i.touched)}_updatePristine(i,e){let t=!this._anyControlsDirty(),r=this.pristine!==t;this.pristine=t,i.onlySelf||this._parent?._updatePristine(i,e),r&&this._events.next(new Lo(this.pristine,e))}_updateTouched(i={},e){this.touched=this._anyControlsTouched(),this._events.next(new Vo(this.touched,e)),i.onlySelf||this._parent?._updateTouched(i,e)}_onDisabledChange=[];_registerOnCollectionChange(i){this._onCollectionChange=i}_setUpdateStrategy(i){vs(i)&&i.updateOn!=null&&(this._updateOn=i.updateOn)}_parentMarkedDirty(i){return!i&&!!this._parent?.dirty&&!this._parent._anyControlsDirty()}_find(i){return null}_assignValidators(i){this._rawValidators=Array.isArray(i)?i.slice():i,this._composedValidatorFn=$v(this._rawValidators)}_assignAsyncValidators(i){this._rawAsyncValidators=Array.isArray(i)?i.slice():i,this._composedAsyncValidatorFn=Kv(this._rawAsyncValidators)}},fs=class extends ps{constructor(i,e,t){super(op(e),ap(t,e)),this.controls=i,this._initObservables(),this._setUpdateStrategy(e),this._setUpControls(),this.updateValueAndValidity({onlySelf:!0,emitEvent:!!this.asyncValidator})}controls;registerControl(i,e){return this.controls[i]?this.controls[i]:(this.controls[i]=e,e.setParent(this),e._registerOnCollectionChange(this._onCollectionChange),e)}addControl(i,e,t={}){this.registerControl(i,e),this.updateValueAndValidity({emitEvent:t.emitEvent}),this._onCollectionChange()}removeControl(i,e={}){this.controls[i]&&this.controls[i]._registerOnCollectionChange(()=>{}),delete this.controls[i],this.updateValueAndValidity({emitEvent:e.emitEvent}),this._onCollectionChange()}setControl(i,e,t={}){this.controls[i]&&this.controls[i]._registerOnCollectionChange(()=>{}),delete this.controls[i],e&&this.registerControl(i,e),this.updateValueAndValidity({emitEvent:t.emitEvent}),this._onCollectionChange()}contains(i){return this.controls.hasOwnProperty(i)&&this.controls[i].enabled}setValue(i,e={}){Xv(this,!0,i),Object.keys(i).forEach(t=>{Yv(this,!0,t),this.controls[t].setValue(i[t],{onlySelf:!0,emitEvent:e.emitEvent})}),this.updateValueAndValidity(e)}patchValue(i,e={}){i!=null&&(Object.keys(i).forEach(t=>{let r=this.controls[t];r&&r.patchValue(i[t],{onlySelf:!0,emitEvent:e.emitEvent})}),this.updateValueAndValidity(e))}reset(i={},e={}){this._forEachChild((t,r)=>{t.reset(i?i[r]:null,S(f({},e),{onlySelf:!0}))}),this._updatePristine(e,this),this._updateTouched(e,this),this.updateValueAndValidity(e),e?.emitEvent!==!1&&this._events.next(new hs(this))}getRawValue(){return this._reduceChildren({},(i,e,t)=>(i[t]=e.getRawValue(),i))}_syncPendingControls(){let i=this._reduceChildren(!1,(e,t)=>t._syncPendingControls()?!0:e);return i&&this.updateValueAndValidity({onlySelf:!0}),i}_forEachChild(i){Object.keys(this.controls).forEach(e=>{let t=this.controls[e];t&&i(t,e)})}_setUpControls(){this._forEachChild(i=>{i.setParent(this),i._registerOnCollectionChange(this._onCollectionChange)})}_updateValue(){this.value=this._reduceValue()}_anyControls(i){for(let[e,t]of Object.entries(this.controls))if(this.contains(e)&&i(t))return!0;return!1}_reduceValue(){let i={};return this._reduceChildren(i,(e,t,r)=>((t.enabled||this.disabled)&&(e[r]=t.value),e))}_reduceChildren(i,e){let t=i;return this._forEachChild((r,o)=>{t=e(t,r,o)}),t}_allControlsDisabled(){for(let i of Object.keys(this.controls))if(this.controls[i].enabled)return!1;return Object.keys(this.controls).length>0||this.disabled}_find(i){return this.controls.hasOwnProperty(i)?this.controls[i]:null}};var Fr=new k("",{factory:()=>ys}),ys="always";function sp(n,i){return[...i.path,n]}function Bo(n,i,e=ys){$c(n,i),i.valueAccessor.writeValue(n.value),(n.disabled||e==="always")&&i.valueAccessor.setDisabledState?.(n.disabled),Jv(n,i),ty(n,i),ey(n,i),Zv(n,i)}function gs(n,i,e=!0){let t=()=>{};i?.valueAccessor?.registerOnChange(t),i?.valueAccessor?.registerOnTouched(t),bs(n,i),n&&(i._invokeOnDestroyCallbacks(),n._registerOnCollectionChange(()=>{}))}function _s(n,i){n.forEach(e=>{e.registerOnValidatorChange&&e.registerOnValidatorChange(i)})}function Zv(n,i){if(i.valueAccessor.setDisabledState){let e=t=>{i.valueAccessor.setDisabledState(t)};n.registerOnDisabledChange(e),i._registerOnDestroy(()=>{n._unregisterOnDisabledChange(e)})}}function $c(n,i){let e=ip(n);i.validator!==null?n.setValidators(Bh(e,i.validator)):typeof e=="function"&&n.setValidators([e]);let t=rp(n);i.asyncValidator!==null?n.setAsyncValidators(Bh(t,i.asyncValidator)):typeof t=="function"&&n.setAsyncValidators([t]);let r=()=>n.updateValueAndValidity();_s(i._rawValidators,r),_s(i._rawAsyncValidators,r)}function bs(n,i){let e=!1;if(n!==null){if(i.validator!==null){let r=ip(n);if(Array.isArray(r)&&r.length>0){let o=r.filter(a=>a!==i.validator);o.length!==r.length&&(e=!0,n.setValidators(o))}}if(i.asyncValidator!==null){let r=rp(n);if(Array.isArray(r)&&r.length>0){let o=r.filter(a=>a!==i.asyncValidator);o.length!==r.length&&(e=!0,n.setAsyncValidators(o))}}}let t=()=>{};return _s(i._rawValidators,t),_s(i._rawAsyncValidators,t),e}function Jv(n,i){i.valueAccessor.registerOnChange(e=>{n._pendingValue=e,n._pendingChange=!0,n._pendingDirty=!0,n.updateOn==="change"&&lp(n,i)})}function ey(n,i){i.valueAccessor.registerOnTouched(()=>{n._pendingTouched=!0,n.updateOn==="blur"&&n._pendingChange&&lp(n,i),n.updateOn!=="submit"&&n.markAsTouched()})}function lp(n,i){n._pendingDirty&&n.markAsDirty(),n.setValue(n._pendingValue,{emitModelToViewChange:!1}),i.viewToModelUpdate(n._pendingValue),n._pendingChange=!1}function ty(n,i){let e=(t,r)=>{i.valueAccessor.writeValue(t),r&&i.viewToModelUpdate(t)};n.registerOnChange(e),i._registerOnDestroy(()=>{n._unregisterOnChange(e)})}function cp(n,i){n==null,$c(n,i)}function ny(n,i){return bs(n,i)}function Kc(n,i){if(!n.hasOwnProperty("model"))return!1;let e=n.model;return e.isFirstChange()?!0:!Object.is(i,e.currentValue)}function iy(n){return Object.getPrototypeOf(n.constructor)===jo}function dp(n,i){n._syncPendingControls(),i.forEach(e=>{let t=e.control;t.updateOn==="submit"&&t._pendingChange&&(e.viewToModelUpdate(t._pendingValue),t._pendingChange=!1)})}function Yc(n,i){if(!i)return null;Array.isArray(i);let e,t,r;return i.forEach(o=>{o.constructor===Qh?e=o:iy(o)?t=o:r=o}),r||t||e||null}function ry(n,i){let e=n.indexOf(i);e>-1&&n.splice(e,1)}var oy={provide:Pn,useExisting:rt(()=>Ui)},No=Promise.resolve(),Ui=(()=>{class n extends Pn{callSetDisabledState;get submitted(){return en(this.submittedReactive)}_submitted=vt(()=>this.submittedReactive());submittedReactive=Se(!1);_directives=new Set;form;ngSubmit=new q;options;constructor(e,t,r){super(),this.callSetDisabledState=r,this.form=new fs({},Gc(e),Qc(t))}ngAfterViewInit(){this._setUpdateStrategy()}get formDirective(){return this}get control(){return this.form}get path(){return[]}get controls(){return this.form.controls}addControl(e){No.then(()=>{let t=this._findContainer(e.path);e.control=t.registerControl(e.name,e.control),Bo(e.control,e,this.callSetDisabledState),e.control.updateValueAndValidity({emitEvent:!1}),this._directives.add(e)})}getControl(e){return this.form.get(e.path)}removeControl(e){No.then(()=>{this._findContainer(e.path)?.removeControl(e.name),this._directives.delete(e)})}addFormGroup(e){No.then(()=>{let t=this._findContainer(e.path),r=new fs({});cp(r,e),t.registerControl(e.name,r),r.updateValueAndValidity({emitEvent:!1})})}removeFormGroup(e){No.then(()=>{this._findContainer(e.path)?.removeControl?.(e.name)})}getFormGroup(e){return this.form.get(e.path)}updateModel(e,t){No.then(()=>{this.form.get(e.path).setValue(t)})}setValue(e){this.control.setValue(e)}onSubmit(e){return this.submittedReactive.set(!0),dp(this.form,this._directives),this.ngSubmit.emit(e),this.form._events.next(new us(this.control)),e?.target?.method==="dialog"}onReset(){this.resetForm()}resetForm(e=void 0){this.form.reset(e),this.submittedReactive.set(!1)}_setUpdateStrategy(){this.options&&this.options.updateOn!=null&&(this.form._updateOn=this.options.updateOn)}_findContainer(e){return e.pop(),e.length?this.form.get(e):this.form}static \u0275fac=function(t){return new(t||n)(fe(Nn,10),fe(zo,10),fe(Fr,8))};static \u0275dir=x({type:n,selectors:[["form",3,"ngNoForm","",3,"formGroup","",3,"formArray",""],["ng-form"],["","ngForm",""]],hostBindings:function(t,r){t&1&&X("submit",function(a){return r.onSubmit(a)})("reset",function(){return r.onReset()})},inputs:{options:[0,"ngFormOptions","options"]},outputs:{ngSubmit:"ngSubmit"},exportAs:["ngForm"],standalone:!1,features:[Z([oy]),$]})}return n})();function Hh(n,i){let e=n.indexOf(i);e>-1&&n.splice(e,1)}function Uh(n){return typeof n=="object"&&n!==null&&Object.keys(n).length===2&&"value"in n&&"disabled"in n}var mp=class extends ps{defaultValue=null;_onChange=[];_pendingValue;_pendingChange=!1;constructor(i=null,e,t){super(op(e),ap(t,e)),this._applyFormState(i),this._setUpdateStrategy(e),this._initObservables(),this.updateValueAndValidity({onlySelf:!0,emitEvent:!!this.asyncValidator}),vs(e)&&(e.nonNullable||e.initialValueIsDefault)&&(Uh(i)?this.defaultValue=i.value:this.defaultValue=i)}setValue(i,e={}){this.value=this._pendingValue=i,this._onChange.length&&e.emitModelToViewChange!==!1&&this._onChange.forEach(t=>t(this.value,e.emitViewToModelChange!==!1)),this.updateValueAndValidity(e)}patchValue(i,e={}){this.setValue(i,e)}reset(i=this.defaultValue,e={}){this._applyFormState(i),this.markAsPristine(e),this.markAsUntouched(e),this.setValue(this.value,e),e.overwriteDefaultValue&&(this.defaultValue=this.value),this._pendingChange=!1,e?.emitEvent!==!1&&this._events.next(new hs(this))}_updateValue(){}_anyControls(i){return!1}_allControlsDisabled(){return this.disabled}registerOnChange(i){this._onChange.push(i)}_unregisterOnChange(i){Hh(this._onChange,i)}registerOnDisabledChange(i){this._onDisabledChange.push(i)}_unregisterOnDisabledChange(i){Hh(this._onDisabledChange,i)}_forEachChild(i){}_syncPendingControls(){return this.updateOn==="submit"&&(this._pendingDirty&&this.markAsDirty(),this._pendingTouched&&this.markAsTouched(),this._pendingChange)?(this.setValue(this._pendingValue,{onlySelf:!0,emitModelToViewChange:!1}),!0):!1}_applyFormState(i){Uh(i)?(this.value=this._pendingValue=i.value,i.disabled?this.disable({onlySelf:!0,emitEvent:!1}):this.enable({onlySelf:!0,emitEvent:!1})):this.value=this._pendingValue=i}};var ay=n=>n instanceof mp;var sy={provide:Ct,useExisting:rt(()=>ly)},Wh=Promise.resolve(),ly=(()=>{class n extends Ct{_changeDetectorRef;callSetDisabledState;control=new mp;static ngAcceptInputType_isDisabled;_registered=!1;viewModel;name="";isDisabled;model;options;update=new q;constructor(e,t,r,o,a,s){super(),this._changeDetectorRef=a,this.callSetDisabledState=s,this._parent=e,this._setValidators(t),this._setAsyncValidators(r),this.valueAccessor=Yc(this,o)}ngOnChanges(e){if(this._checkForErrors(),!this._registered||"name"in e){if(this._registered&&(this._checkName(),this.formDirective)){let t=e.name.previousValue;this.formDirective.removeControl({name:t,path:this._getPath(t)})}this._setUpControl()}"isDisabled"in e&&this._updateDisabled(e),Kc(e,this.viewModel)&&(this._updateValue(this.model),this.viewModel=this.model)}ngOnDestroy(){this.formDirective?.removeControl(this)}get path(){return this._getPath(this.name)}get formDirective(){return this._parent?this._parent.formDirective:null}viewToModelUpdate(e){this.viewModel=e,this.update.emit(e)}_setUpControl(){this._setUpdateStrategy(),this._isStandalone()?this._setUpStandalone():this.formDirective.addControl(this),this._registered=!0}_setUpdateStrategy(){this.options&&this.options.updateOn!=null&&(this.control._updateOn=this.options.updateOn)}_isStandalone(){return!this._parent||!!(this.options&&this.options.standalone)}_setUpStandalone(){Bo(this.control,this,this.callSetDisabledState),this.control.updateValueAndValidity({emitEvent:!1})}_checkForErrors(){this._checkName()}_checkName(){this.options&&this.options.name&&(this.name=this.options.name),!this._isStandalone()&&this.name}_updateValue(e){Wh.then(()=>{this.control.setValue(e,{emitViewToModelChange:!1}),this._changeDetectorRef?.markForCheck()})}_updateDisabled(e){let t=e.isDisabled.currentValue,r=t!==0&&M(t);Wh.then(()=>{r&&!this.control.disabled?this.control.disable():!r&&this.control.disabled&&this.control.enable(),this._changeDetectorRef?.markForCheck()})}_getPath(e){return this._parent?sp(e,this._parent):[e]}static \u0275fac=function(t){return new(t||n)(fe(Pn,9),fe(Nn,10),fe(zo,10),fe(Ht,10),fe(_e,8),fe(Fr,8))};static \u0275dir=x({type:n,selectors:[["","ngModel","",3,"formControlName","",3,"formControl",""]],inputs:{name:"name",isDisabled:[0,"disabled","isDisabled"],model:[0,"ngModel","model"],options:[0,"ngModelOptions","options"]},outputs:{update:"ngModelChange"},exportAs:["ngModel"],standalone:!1,features:[Z([sy]),$,ke]})}return n})();var m1=(()=>{class n{static \u0275fac=function(t){return new(t||n)};static \u0275dir=x({type:n,selectors:[["form",3,"ngNoForm","",3,"ngNativeValidate",""]],hostAttrs:["novalidate",""],standalone:!1})}return n})(),cy={provide:Ht,useExisting:rt(()=>dy),multi:!0},dy=(()=>{class n extends jo{writeValue(e){let t=e??"";this.setProperty("value",t)}registerOnChange(e){this.onChange=t=>{e(t==""?null:parseFloat(t))}}static \u0275fac=(()=>{let e;return function(r){return(e||(e=pe(n)))(r||n)}})();static \u0275dir=x({type:n,selectors:[["input","type","number","formControlName",""],["input","type","number","formControl",""],["input","type","number","ngModel",""]],hostBindings:function(t,r){t&1&&X("input",function(a){return r.onChange(a.target.value)})("blur",function(){return r.onTouched()})},standalone:!1,features:[Z([cy]),$]})}return n})();var my=(()=>{class n extends Pn{callSetDisabledState;get submitted(){return en(this._submittedReactive)}set submitted(e){this._submittedReactive.set(e)}_submitted=vt(()=>this._submittedReactive());_submittedReactive=Se(!1);_oldForm;_onCollectionChange=()=>this._updateDomValue();directives=[];constructor(e,t,r){super(),this.callSetDisabledState=r,this._setValidators(e),this._setAsyncValidators(t)}ngOnChanges(e){this.onChanges(e)}ngOnDestroy(){this.onDestroy()}onChanges(e){this._checkFormPresent(),e.hasOwnProperty("form")&&(this._updateValidators(),this._updateDomValue(),this._updateRegistrations(),this._oldForm=this.form)}onDestroy(){this.form&&(bs(this.form,this),this.form._onCollectionChange===this._onCollectionChange&&this.form._registerOnCollectionChange(()=>{}))}get formDirective(){return this}get path(){return[]}addControl(e){let t=this.form.get(e.path);return Bo(t,e,this.callSetDisabledState),t.updateValueAndValidity({emitEvent:!1}),this.directives.push(e),t}getControl(e){return this.form.get(e.path)}removeControl(e){gs(e.control||null,e,!1),ry(this.directives,e)}addFormGroup(e){this._setUpFormContainer(e)}removeFormGroup(e){this._cleanUpFormContainer(e)}getFormGroup(e){return this.form.get(e.path)}getFormArray(e){return this.form.get(e.path)}addFormArray(e){this._setUpFormContainer(e)}removeFormArray(e){this._cleanUpFormContainer(e)}updateModel(e,t){this.form.get(e.path).setValue(t)}onReset(){this.resetForm()}resetForm(e=void 0,t={}){this.form.reset(e,t),this._submittedReactive.set(!1)}onSubmit(e){return this.submitted=!0,dp(this.form,this.directives),this.ngSubmit.emit(e),this.form._events.next(new us(this.control)),e?.target?.method==="dialog"}_updateDomValue(){this.directives.forEach(e=>{let t=e.control,r=this.form.get(e.path);t!==r&&(gs(t||null,e),ay(r)&&(Bo(r,e,this.callSetDisabledState),e.control=r))}),this.form._updateTreeValidity({emitEvent:!1})}_setUpFormContainer(e){let t=this.form.get(e.path);cp(t,e),t.updateValueAndValidity({emitEvent:!1})}_cleanUpFormContainer(e){let t=this.form?.get(e.path);t&&ny(t,e)&&t.updateValueAndValidity({emitEvent:!1})}_updateRegistrations(){this.form._registerOnCollectionChange(this._onCollectionChange),this._oldForm?._registerOnCollectionChange(()=>{})}_updateValidators(){$c(this.form,this),this._oldForm&&bs(this._oldForm,this)}_checkFormPresent(){this.form}static \u0275fac=function(t){return new(t||n)(fe(Nn,10),fe(zo,10),fe(Fr,8))};static \u0275dir=x({type:n,features:[$,ke]})}return n})();var Xc=new k(""),uy={provide:Ct,useExisting:rt(()=>hy)},hy=(()=>{class n extends Ct{_ngModelWarningConfig;callSetDisabledState;viewModel;form;set isDisabled(e){}model;update=new q;static _ngModelWarningSentOnce=!1;_ngModelWarningSent=!1;constructor(e,t,r,o,a){super(),this._ngModelWarningConfig=o,this.callSetDisabledState=a,this._setValidators(e),this._setAsyncValidators(t),this.valueAccessor=Yc(this,r)}ngOnChanges(e){if(this._isControlChanged(e)){let t=e.form.previousValue;t&&gs(t,this,!1),Bo(this.form,this,this.callSetDisabledState),this.form.updateValueAndValidity({emitEvent:!1})}Kc(e,this.viewModel)&&(this.form.setValue(this.model),this.viewModel=this.model)}ngOnDestroy(){this.form&&gs(this.form,this,!1)}get path(){return[]}get control(){return this.form}viewToModelUpdate(e){this.viewModel=e,this.update.emit(e)}_isControlChanged(e){return e.hasOwnProperty("form")}static \u0275fac=function(t){return new(t||n)(fe(Nn,10),fe(zo,10),fe(Ht,10),fe(Xc,8),fe(Fr,8))};static \u0275dir=x({type:n,selectors:[["","formControl",""]],inputs:{form:[0,"formControl","form"],isDisabled:[0,"disabled","isDisabled"],model:[0,"ngModel","model"]},outputs:{update:"ngModelChange"},exportAs:["ngForm"],standalone:!1,features:[Z([uy]),$,ke]})}return n})();var py={provide:Ct,useExisting:rt(()=>fy)},fy=(()=>{class n extends Ct{_ngModelWarningConfig;_added=!1;viewModel;control;name=null;set isDisabled(e){}model;update=new q;static _ngModelWarningSentOnce=!1;_ngModelWarningSent=!1;constructor(e,t,r,o,a){super(),this._ngModelWarningConfig=a,this._parent=e,this._setValidators(t),this._setAsyncValidators(r),this.valueAccessor=Yc(this,o)}ngOnChanges(e){this._added||this._setUpControl(),Kc(e,this.viewModel)&&(this.viewModel=this.model,this.formDirective.updateModel(this,this.model))}ngOnDestroy(){this.formDirective?.removeControl(this)}viewToModelUpdate(e){this.viewModel=e,this.update.emit(e)}get path(){return sp(this.name==null?this.name:this.name.toString(),this._parent)}get formDirective(){return this._parent?this._parent.formDirective:null}_setUpControl(){this.control=this.formDirective.addControl(this),this._added=!0}static \u0275fac=function(t){return new(t||n)(fe(Pn,13),fe(Nn,10),fe(zo,10),fe(Ht,10),fe(Xc,8))};static \u0275dir=x({type:n,selectors:[["","formControlName",""]],inputs:{name:[0,"formControlName","name"],isDisabled:[0,"disabled","isDisabled"],model:[0,"ngModel","model"]},outputs:{update:"ngModelChange"},standalone:!1,features:[Z([py]),$,ke]})}return n})();var gy={provide:Pn,useExisting:rt(()=>Wi)},Wi=(()=>{class n extends my{form=null;ngSubmit=new q;get control(){return this.form}static \u0275fac=(()=>{let e;return function(r){return(e||(e=pe(n)))(r||n)}})();static \u0275dir=x({type:n,selectors:[["","formGroup",""]],hostBindings:function(t,r){t&1&&X("submit",function(a){return r.onSubmit(a)})("reset",function(){return r.onReset()})},inputs:{form:[0,"formGroup","form"]},outputs:{ngSubmit:"ngSubmit"},exportAs:["ngForm"],standalone:!1,features:[Z([gy]),$]})}return n})(),_y={provide:Ht,useExisting:rt(()=>hp),multi:!0};function up(n,i){return n==null?`${i}`:(i&&typeof i=="object"&&(i="Object"),`${n}: ${i}`.slice(0,50))}function by(n){return n.split(":")[0]}var hp=(()=>{class n extends jo{value;_optionMap=new Map;_idCounter=0;set compareWith(e){this._compareWith=e}_compareWith=Object.is;appRefInjector=d(ei).injector;destroyRef=d(fn);cdr=d(_e);_queuedWrite=!1;_writeValueAfterRender(){this._queuedWrite||this.appRefInjector.destroyed||(this._queuedWrite=!0,Ie({write:()=>{this.destroyRef.destroyed||(this._queuedWrite=!1,this.writeValue(this.value))}},{injector:this.appRefInjector}))}writeValue(e){this.cdr.markForCheck(),this.value=e;let t=this._getOptionId(e),r=up(t,e);this.setProperty("value",r)}registerOnChange(e){this.onChange=t=>{this.value=this._getOptionValue(t),e(this.value)}}_registerOption(){return(this._idCounter++).toString()}_getOptionId(e){for(let t of this._optionMap.keys())if(this._compareWith(this._optionMap.get(t),e))return t;return null}_getOptionValue(e){let t=by(e);return this._optionMap.has(t)?this._optionMap.get(t):e}static \u0275fac=(()=>{let e;return function(r){return(e||(e=pe(n)))(r||n)}})();static \u0275dir=x({type:n,selectors:[["select","formControlName","",3,"multiple",""],["select","formControl","",3,"multiple",""],["select","ngModel","",3,"multiple",""]],hostBindings:function(t,r){t&1&&X("change",function(a){return r.onChange(a.target.value)})("blur",function(){return r.onTouched()})},inputs:{compareWith:"compareWith"},standalone:!1,features:[Z([_y]),$]})}return n})(),u1=(()=>{class n{_element;_renderer;_select;id;constructor(e,t,r){this._element=e,this._renderer=t,this._select=r,this._select&&(this.id=this._select._registerOption())}set ngValue(e){this._select!=null&&(this._select._optionMap.set(this.id,e),this._setElementValue(up(this.id,e)),this._select._writeValueAfterRender())}set value(e){this._setElementValue(e),this._select?._writeValueAfterRender()}_setElementValue(e){this._renderer.setProperty(this._element.nativeElement,"value",e)}ngOnDestroy(){this._select?._optionMap.delete(this.id),this._select?._writeValueAfterRender()}static \u0275fac=function(t){return new(t||n)(fe(F),fe(be),fe(hp,9))};static \u0275dir=x({type:n,selectors:[["option"]],inputs:{ngValue:"ngValue",value:"value"},standalone:!1})}return n})(),vy={provide:Ht,useExisting:rt(()=>pp),multi:!0};function qh(n,i){return n==null?`${i}`:(typeof i=="string"&&(i=`'${i}'`),i&&typeof i=="object"&&(i="Object"),`${n}: ${i}`.slice(0,50))}function yy(n){return n.split(":")[0]}var pp=(()=>{class n extends jo{value;_optionMap=new Map;_idCounter=0;set compareWith(e){this._compareWith=e}_compareWith=Object.is;writeValue(e){this.value=e;let t;if(Array.isArray(e)){let r=e.map(o=>this._getOptionId(o));t=(o,a)=>{o._setSelected(r.indexOf(a)>-1)}}else t=r=>{r._setSelected(!1)};this._optionMap.forEach(t)}registerOnChange(e){this.onChange=t=>{let r=[],o=t.selectedOptions;if(o!==void 0){let a=o;for(let s=0;s<a.length;s++){let l=a[s],c=this._getOptionValue(l.value);r.push(c)}}else{let a=t.options;for(let s=0;s<a.length;s++){let l=a[s];if(l.selected){let c=this._getOptionValue(l.value);r.push(c)}}}this.value=r,e(r)}}_registerOption(e){let t=(this._idCounter++).toString();return this._optionMap.set(t,e),t}_getOptionId(e){for(let t of this._optionMap.keys())if(this._compareWith(this._optionMap.get(t)._value,e))return t;return null}_getOptionValue(e){let t=yy(e);return this._optionMap.has(t)?this._optionMap.get(t)._value:e}static \u0275fac=(()=>{let e;return function(r){return(e||(e=pe(n)))(r||n)}})();static \u0275dir=x({type:n,selectors:[["select","multiple","","formControlName",""],["select","multiple","","formControl",""],["select","multiple","","ngModel",""]],hostBindings:function(t,r){t&1&&X("change",function(a){return r.onChange(a.target)})("blur",function(){return r.onTouched()})},inputs:{compareWith:"compareWith"},standalone:!1,features:[Z([vy]),$]})}return n})(),h1=(()=>{class n{_element;_renderer;_select;id;_value;constructor(e,t,r){this._element=e,this._renderer=t,this._select=r,this._select&&(this.id=this._select._registerOption(this))}set ngValue(e){this._select!=null&&(this._value=e,this._setElementValue(qh(this.id,e)),this._select.writeValue(this._select.value))}set value(e){this._select?(this._value=e,this._setElementValue(qh(this.id,e)),this._select.writeValue(this._select.value)):this._setElementValue(e)}_setElementValue(e){this._renderer.setProperty(this._element.nativeElement,"value",e)}_setSelected(e){this._renderer.setProperty(this._element.nativeElement,"selected",e)}ngOnDestroy(){this._select&&(this._select._optionMap.delete(this.id),this._select.writeValue(this._select.value))}static \u0275fac=function(t){return new(t||n)(fe(F),fe(be),fe(pp,9))};static \u0275dir=x({type:n,selectors:[["option"]],inputs:{ngValue:"ngValue",value:"value"},standalone:!1})}return n})();function fp(n){return typeof n=="number"?n:parseFloat(n)}var gp=(()=>{class n{_validator=ss;_onChange;_enabled;ngOnChanges(e){if(this.inputName in e){let t=this.normalizeInput(e[this.inputName].currentValue);this._enabled=this.enabled(t),this._validator=this._enabled?this.createValidator(t):ss,this._onChange?.()}}validate(e){return this._validator(e)}registerOnValidatorChange(e){this._onChange=e}enabled(e){return e!=null}static \u0275fac=function(t){return new(t||n)};static \u0275dir=x({type:n,features:[ke]})}return n})(),xy={provide:Nn,useExisting:rt(()=>wy),multi:!0},wy=(()=>{class n extends gp{max;inputName="max";normalizeInput=e=>fp(e);createValidator=e=>Kh(e);static \u0275fac=(()=>{let e;return function(r){return(e||(e=pe(n)))(r||n)}})();static \u0275dir=x({type:n,selectors:[["input","type","number","max","","formControlName",""],["input","type","number","max","","formControl",""],["input","type","number","max","","ngModel",""]],hostVars:1,hostBindings:function(t,r){t&2&&G("max",r._enabled?r.max:null)},inputs:{max:"max"},standalone:!1,features:[Z([xy]),$]})}return n})(),Cy={provide:Nn,useExisting:rt(()=>ky),multi:!0},ky=(()=>{class n extends gp{min;inputName="min";normalizeInput=e=>fp(e);createValidator=e=>$h(e);static \u0275fac=(()=>{let e;return function(r){return(e||(e=pe(n)))(r||n)}})();static \u0275dir=x({type:n,selectors:[["input","type","number","min","","formControlName",""],["input","type","number","min","","formControl",""],["input","type","number","min","","ngModel",""]],hostVars:1,hostBindings:function(t,r){t&2&&G("min",r._enabled?r.min:null)},inputs:{min:"min"},standalone:!1,features:[Z([Cy]),$]})}return n})();var _p=(()=>{class n{static \u0275fac=function(t){return new(t||n)};static \u0275mod=L({type:n});static \u0275inj=N({})}return n})();var p1=(()=>{class n{static withConfig(e){return{ngModule:n,providers:[{provide:Fr,useValue:e.callSetDisabledState??ys}]}}static \u0275fac=function(t){return new(t||n)};static \u0275mod=L({type:n});static \u0275inj=N({imports:[_p]})}return n})(),bp=(()=>{class n{static withConfig(e){return{ngModule:n,providers:[{provide:Xc,useValue:e.warnOnNgModelWithFormControl??"always"},{provide:Fr,useValue:e.callSetDisabledState??ys}]}}static \u0275fac=function(t){return new(t||n)};static \u0275mod=L({type:n});static \u0275inj=N({imports:[_p]})}return n})();var Ho=class{_multiple;_emitChanges;compareWith;_selection=new Set;_deselectedToEmit=[];_selectedToEmit=[];_selected=null;get selected(){return this._selected||(this._selected=Array.from(this._selection.values())),this._selected}changed=new P;constructor(i=!1,e,t=!0,r){this._multiple=i,this._emitChanges=t,this.compareWith=r,e&&e.length&&(i?e.forEach(o=>this._markSelected(o)):this._markSelected(e[0]),this._selectedToEmit.length=0)}select(...i){this._verifyValueAssignment(i),i.forEach(t=>this._markSelected(t));let e=this._hasQueuedChanges();return this._emitChangeEvent(),e}deselect(...i){this._verifyValueAssignment(i),i.forEach(t=>this._unmarkSelected(t));let e=this._hasQueuedChanges();return this._emitChangeEvent(),e}setSelection(...i){this._verifyValueAssignment(i);let e=this.selected,t=new Set(i.map(o=>this._getConcreteValue(o)));i.forEach(o=>this._markSelected(o)),e.filter(o=>!t.has(this._getConcreteValue(o,t))).forEach(o=>this._unmarkSelected(o));let r=this._hasQueuedChanges();return this._emitChangeEvent(),r}toggle(i){return this.isSelected(i)?this.deselect(i):this.select(i)}clear(i=!0){this._unmarkAll();let e=this._hasQueuedChanges();return i&&this._emitChangeEvent(),e}isSelected(i){return this._selection.has(this._getConcreteValue(i))}isEmpty(){return this._selection.size===0}hasValue(){return!this.isEmpty()}sort(i){this._multiple&&this.selected&&this._selected.sort(i)}isMultipleSelection(){return this._multiple}_emitChangeEvent(){this._selected=null,(this._selectedToEmit.length||this._deselectedToEmit.length)&&(this.changed.next({source:this,added:this._selectedToEmit,removed:this._deselectedToEmit}),this._deselectedToEmit=[],this._selectedToEmit=[])}_markSelected(i){i=this._getConcreteValue(i),this.isSelected(i)||(this._multiple||this._unmarkAll(),this.isSelected(i)||this._selection.add(i),this._emitChanges&&this._selectedToEmit.push(i))}_unmarkSelected(i){i=this._getConcreteValue(i),this.isSelected(i)&&(this._selection.delete(i),this._emitChanges&&this._deselectedToEmit.push(i))}_unmarkAll(){this.isEmpty()||this._selection.forEach(i=>this._unmarkSelected(i))}_verifyValueAssignment(i){i.length>1&&this._multiple}_hasQueuedChanges(){return!!(this._deselectedToEmit.length||this._selectedToEmit.length)}_getConcreteValue(i,e){if(this.compareWith){e=e??this._selection;for(let t of e)if(this.compareWith(i,t))return t;return i}else return i}};function xs(n){return n&&typeof n.connect=="function"&&!(n instanceof am)}var an=(function(n){return n[n.REPLACED=0]="REPLACED",n[n.INSERTED=1]="INSERTED",n[n.MOVED=2]="MOVED",n[n.REMOVED=3]="REMOVED",n})(an||{}),ws=class{viewCacheSize=20;_viewCache=[];applyChanges(i,e,t,r,o){i.forEachOperation((a,s,l)=>{let c,m;if(a.previousIndex==null){let u=()=>t(a,s,l);c=this._insertView(u,l,e,r(a)),m=c?an.INSERTED:an.REPLACED}else l==null?(this._detachAndCacheView(s,e),m=an.REMOVED):(c=this._moveView(s,l,e,r(a)),m=an.MOVED);o&&o({context:c?.context,operation:m,record:a})})}detach(){for(let i of this._viewCache)i.destroy();this._viewCache=[]}_insertView(i,e,t,r){let o=this._insertViewFromCache(e,t);if(o){o.context.$implicit=r;return}let a=i();return t.createEmbeddedView(a.templateRef,a.context,a.index)}_detachAndCacheView(i,e){let t=e.detach(i);this._maybeCacheView(t,e)}_moveView(i,e,t,r){let o=t.get(i);return t.move(o,e),o.context.$implicit=r,o}_maybeCacheView(i,e){if(this._viewCache.length<this.viewCacheSize)this._viewCache.push(i);else{let t=e.indexOf(i);t===-1?i.destroy():e.remove(t)}}_insertViewFromCache(i,e){let t=this._viewCache.pop();return t&&e.insert(t,i),t||null}};var Dy=(()=>{class n{_listeners=[];notify(e,t){for(let r of this._listeners)r(e,t)}listen(e){return this._listeners.push(e),()=>{this._listeners=this._listeners.filter(t=>e!==t)}}ngOnDestroy(){this._listeners=[]}static \u0275fac=function(t){return new(t||n)};static \u0275prov=Q({token:n,factory:n.\u0275fac,providedIn:"root"})}return n})();var Cs=class{applyChanges(i,e,t,r,o){i.forEachOperation((a,s,l)=>{let c,m;if(a.previousIndex==null){let u=t(a,s,l);c=e.createEmbeddedView(u.templateRef,u.context,u.index),m=an.INSERTED}else l==null?(e.remove(s),m=an.REMOVED):(c=e.get(s),e.move(c,l),m=an.MOVED);o&&o({context:c?.context,operation:m,record:a})})}detach(){}};function qi(n){return n.buttons===0||n.detail===0}function Gi(n){let i=n.touches&&n.touches[0]||n.changedTouches&&n.changedTouches[0];return!!i&&i.identifier===-1&&(i.radiusX==null||i.radiusX===1)&&(i.radiusY==null||i.radiusY===1)}var Zc;function vp(){if(Zc==null){let n=typeof document<"u"?document.head:null;Zc=!!(n&&(n.createShadowRoot||n.attachShadow))}return Zc}function Jc(n){if(vp()){let i=n.getRootNode?n.getRootNode():null;if(typeof ShadowRoot<"u"&&ShadowRoot&&i instanceof ShadowRoot)return i}return null}function Qi(){let n=typeof document<"u"&&document?document.activeElement:null;for(;n&&n.shadowRoot;){let i=n.shadowRoot.activeElement;if(i===n)break;n=i}return n}function ot(n){return n.composedPath?n.composedPath()[0]:n.target}var ed;try{ed=typeof Intl<"u"&&Intl.v8BreakIterator}catch(n){ed=!1}var me=(()=>{class n{_platformId=d(pm);isBrowser=this._platformId?Mm(this._platformId):typeof document=="object"&&!!document;EDGE=this.isBrowser&&/(edge)/i.test(navigator.userAgent);TRIDENT=this.isBrowser&&/(msie|trident)/i.test(navigator.userAgent);BLINK=this.isBrowser&&!!(window.chrome||ed)&&typeof CSS<"u"&&!this.EDGE&&!this.TRIDENT;WEBKIT=this.isBrowser&&/AppleWebKit/i.test(navigator.userAgent)&&!this.BLINK&&!this.EDGE&&!this.TRIDENT;IOS=this.isBrowser&&/iPad|iPhone|iPod/.test(navigator.userAgent)&&!("MSStream"in window);FIREFOX=this.isBrowser&&/(firefox|minefield)/i.test(navigator.userAgent);ANDROID=this.isBrowser&&/android/i.test(navigator.userAgent)&&!this.TRIDENT;SAFARI=this.isBrowser&&/safari/i.test(navigator.userAgent)&&this.WEBKIT;constructor(){}static \u0275fac=function(t){return new(t||n)};static \u0275prov=Q({token:n,factory:n.\u0275fac,providedIn:"root"})}return n})();var Uo;function yp(){if(Uo==null&&typeof window<"u")try{window.addEventListener("test",null,Object.defineProperty({},"passive",{get:()=>Uo=!0}))}finally{Uo=Uo||!1}return Uo}function Pr(n){return yp()?n:!!n.capture}function It(n,i=0){return xp(n)?Number(n):arguments.length===2?i:0}function xp(n){return!isNaN(parseFloat(n))&&!isNaN(Number(n))}function kt(n){return n instanceof F?n.nativeElement:n}var wp=new k("cdk-input-modality-detector-options"),Cp={ignoreKeys:[18,17,224,91,16]},kp=650,td={passive:!0,capture:!0},Dp=(()=>{class n{_platform=d(me);_listenerCleanups;modalityDetected;modalityChanged;get mostRecentModality(){return this._modality.value}_mostRecentTarget=null;_modality=new pn(null);_options;_lastTouchMs=0;_onKeydown=e=>{this._options?.ignoreKeys?.some(t=>t===e.keyCode)||(this._modality.next("keyboard"),this._mostRecentTarget=ot(e))};_onMousedown=e=>{Date.now()-this._lastTouchMs<kp||(this._modality.next(qi(e)?"keyboard":"mouse"),this._mostRecentTarget=ot(e))};_onTouchstart=e=>{if(Gi(e)){this._modality.next("keyboard");return}this._lastTouchMs=Date.now(),this._modality.next("touch"),this._mostRecentTarget=ot(e)};constructor(){let e=d(Y),t=d(de),r=d(wp,{optional:!0});if(this._options=f(f({},Cp),r),this.modalityDetected=this._modality.pipe(ar(1)),this.modalityChanged=this.modalityDetected.pipe(to()),this._platform.isBrowser){let o=d(Nt).createRenderer(null,null);this._listenerCleanups=e.runOutsideAngular(()=>[o.listen(t,"keydown",this._onKeydown,td),o.listen(t,"mousedown",this._onMousedown,td),o.listen(t,"touchstart",this._onTouchstart,td)])}}ngOnDestroy(){this._modality.complete(),this._listenerCleanups?.forEach(e=>e())}static \u0275fac=function(t){return new(t||n)};static \u0275prov=Q({token:n,factory:n.\u0275fac,providedIn:"root"})}return n})(),Wo=(function(n){return n[n.IMMEDIATE=0]="IMMEDIATE",n[n.EVENTUAL=1]="EVENTUAL",n})(Wo||{}),Sp=new k("cdk-focus-monitor-default-options"),ks=Pr({passive:!0,capture:!0}),Dt=(()=>{class n{_ngZone=d(Y);_platform=d(me);_inputModalityDetector=d(Dp);_origin=null;_lastFocusOrigin=null;_windowFocused=!1;_windowFocusTimeoutId;_originTimeoutId;_originFromTouchInteraction=!1;_elementInfo=new Map;_monitoredElementCount=0;_rootNodeFocusListenerCount=new Map;_detectionMode;_windowFocusListener=()=>{this._windowFocused=!0,this._windowFocusTimeoutId=setTimeout(()=>this._windowFocused=!1)};_document=d(de);_stopInputModalityDetector=new P;constructor(){let e=d(Sp,{optional:!0});this._detectionMode=e?.detectionMode||Wo.IMMEDIATE}_rootNodeFocusAndBlurListener=e=>{let t=ot(e);for(let r=t;r;r=r.parentElement)e.type==="focus"?this._onFocus(e,r):this._onBlur(e,r)};monitor(e,t=!1){let r=kt(e);if(!this._platform.isBrowser||r.nodeType!==1)return we();let o=Jc(r)||this._document,a=this._elementInfo.get(r);if(a)return t&&(a.checkChildren=!0),a.subject;let s={checkChildren:t,subject:new P,rootNode:o};return this._elementInfo.set(r,s),this._registerGlobalListeners(s),s.subject}stopMonitoring(e){let t=kt(e),r=this._elementInfo.get(t);r&&(r.subject.complete(),this._setClasses(t),this._elementInfo.delete(t),this._removeGlobalListeners(r))}focusVia(e,t,r){let o=kt(e),a=this._document.activeElement;o===a?this._getClosestElementsInfo(o).forEach(([s,l])=>this._originChanged(s,t,l)):(this._setOrigin(t),typeof o.focus=="function"&&o.focus(r))}ngOnDestroy(){this._elementInfo.forEach((e,t)=>this.stopMonitoring(t))}_getWindow(){return this._document.defaultView||window}_getFocusOrigin(e){return this._origin?this._originFromTouchInteraction?this._shouldBeAttributedToTouch(e)?"touch":"program":this._origin:this._windowFocused&&this._lastFocusOrigin?this._lastFocusOrigin:e&&this._isLastInteractionFromInputLabel(e)?"mouse":"program"}_shouldBeAttributedToTouch(e){return this._detectionMode===Wo.EVENTUAL||!!e?.contains(this._inputModalityDetector._mostRecentTarget)}_setClasses(e,t){e.classList.toggle("cdk-focused",!!t),e.classList.toggle("cdk-touch-focused",t==="touch"),e.classList.toggle("cdk-keyboard-focused",t==="keyboard"),e.classList.toggle("cdk-mouse-focused",t==="mouse"),e.classList.toggle("cdk-program-focused",t==="program")}_setOrigin(e,t=!1){this._ngZone.runOutsideAngular(()=>{if(this._origin=e,this._originFromTouchInteraction=e==="touch"&&t,this._detectionMode===Wo.IMMEDIATE){clearTimeout(this._originTimeoutId);let r=this._originFromTouchInteraction?kp:1;this._originTimeoutId=setTimeout(()=>this._origin=null,r)}})}_onFocus(e,t){let r=this._elementInfo.get(t),o=ot(e);!r||!r.checkChildren&&t!==o||this._originChanged(t,this._getFocusOrigin(o),r)}_onBlur(e,t){let r=this._elementInfo.get(t);!r||r.checkChildren&&e.relatedTarget instanceof Node&&t.contains(e.relatedTarget)||(this._setClasses(t),this._emitOrigin(r,null))}_emitOrigin(e,t){e.subject.observers.length&&this._ngZone.run(()=>e.subject.next(t))}_registerGlobalListeners(e){if(!this._platform.isBrowser)return;let t=e.rootNode,r=this._rootNodeFocusListenerCount.get(t)||0;r||this._ngZone.runOutsideAngular(()=>{t.addEventListener("focus",this._rootNodeFocusAndBlurListener,ks),t.addEventListener("blur",this._rootNodeFocusAndBlurListener,ks)}),this._rootNodeFocusListenerCount.set(t,r+1),++this._monitoredElementCount===1&&(this._ngZone.runOutsideAngular(()=>{this._getWindow().addEventListener("focus",this._windowFocusListener)}),this._inputModalityDetector.modalityDetected.pipe(te(this._stopInputModalityDetector)).subscribe(o=>{this._setOrigin(o,!0)}))}_removeGlobalListeners(e){let t=e.rootNode;if(this._rootNodeFocusListenerCount.has(t)){let r=this._rootNodeFocusListenerCount.get(t);r>1?this._rootNodeFocusListenerCount.set(t,r-1):(t.removeEventListener("focus",this._rootNodeFocusAndBlurListener,ks),t.removeEventListener("blur",this._rootNodeFocusAndBlurListener,ks),this._rootNodeFocusListenerCount.delete(t))}--this._monitoredElementCount||(this._getWindow().removeEventListener("focus",this._windowFocusListener),this._stopInputModalityDetector.next(),clearTimeout(this._windowFocusTimeoutId),clearTimeout(this._originTimeoutId))}_originChanged(e,t,r){this._setClasses(e,t),this._emitOrigin(r,t),this._lastFocusOrigin=t}_getClosestElementsInfo(e){let t=[];return this._elementInfo.forEach((r,o)=>{(o===e||r.checkChildren&&o.contains(e))&&t.push([o,r])}),t}_isLastInteractionFromInputLabel(e){let{_mostRecentTarget:t,mostRecentModality:r}=this._inputModalityDetector;if(r!=="mouse"||!t||t===e||e.nodeName!=="INPUT"&&e.nodeName!=="TEXTAREA"||e.disabled)return!1;let o=e.labels;if(o){for(let a=0;a<o.length;a++)if(o[a].contains(t))return!0}return!1}static \u0275fac=function(t){return new(t||n)};static \u0275prov=Q({token:n,factory:n.\u0275fac,providedIn:"root"})}return n})(),nd=(()=>{class n{_elementRef=d(F);_focusMonitor=d(Dt);_monitorSubscription;_focusOrigin=null;cdkFocusChange=new q;constructor(){}get focusOrigin(){return this._focusOrigin}ngAfterViewInit(){let e=this._elementRef.nativeElement;this._monitorSubscription=this._focusMonitor.monitor(e,e.nodeType===1&&e.hasAttribute("cdkMonitorSubtreeFocus")).subscribe(t=>{this._focusOrigin=t,this.cdkFocusChange.emit(t)})}ngOnDestroy(){this._focusMonitor.stopMonitoring(this._elementRef),this._monitorSubscription?.unsubscribe()}static \u0275fac=function(t){return new(t||n)};static \u0275dir=x({type:n,selectors:[["","cdkMonitorElementFocus",""],["","cdkMonitorSubtreeFocus",""]],outputs:{cdkFocusChange:"cdkFocusChange"},exportAs:["cdkMonitorFocus"]})}return n})();var Ds=new WeakMap,Ve=(()=>{class n{_appRef;_injector=d(ie);_environmentInjector=d(Yn);load(e){let t=this._appRef=this._appRef||this._injector.get(ei),r=Ds.get(t);r||(r={loaders:new Set,refs:[]},Ds.set(t,r),t.onDestroy(()=>{Ds.get(t)?.refs.forEach(o=>o.destroy()),Ds.delete(t)})),r.loaders.has(e)||(r.loaders.add(e),r.refs.push(wa(e,{environmentInjector:this._environmentInjector})))}static \u0275fac=function(t){return new(t||n)};static \u0275prov=Q({token:n,factory:n.\u0275fac,providedIn:"root"})}return n})();var bi=(()=>{class n{static \u0275fac=function(t){return new(t||n)};static \u0275cmp=j({type:n,selectors:[["ng-component"]],exportAs:["cdkVisuallyHidden"],decls:0,vars:0,template:function(t,r){},styles:[`.cdk-visually-hidden {
  border: 0;
  clip: rect(0 0 0 0);
  height: 1px;
  margin: -1px;
  overflow: hidden;
  padding: 0;
  position: absolute;
  width: 1px;
  white-space: nowrap;
  outline: 0;
  -webkit-appearance: none;
  -moz-appearance: none;
  left: 0;
}
[dir=rtl] .cdk-visually-hidden {
  left: auto;
  right: 0;
}
`],encapsulation:2,changeDetection:0})}return n})(),Ss;function Sy(){if(Ss===void 0&&(Ss=null,typeof window<"u")){let n=window;n.trustedTypes!==void 0&&(Ss=n.trustedTypes.createPolicy("angular#components",{createHTML:i=>i}))}return Ss}function $i(n){return Sy()?.createHTML(n)||n}function Ep(n,i,e){let t=e.sanitize(Xn.HTML,i);n.innerHTML=$i(t||"")}function Ln(n){return Array.isArray(n)?n:[n]}var Mp=new Set,Ki,Nr=(()=>{class n{_platform=d(me);_nonce=d(fm,{optional:!0});_matchMedia;constructor(){this._matchMedia=this._platform.isBrowser&&window.matchMedia?window.matchMedia.bind(window):My}matchMedia(e){return(this._platform.WEBKIT||this._platform.BLINK)&&Ey(e,this._nonce),this._matchMedia(e)}static \u0275fac=function(t){return new(t||n)};static \u0275prov=Q({token:n,factory:n.\u0275fac,providedIn:"root"})}return n})();function Ey(n,i){if(!Mp.has(n))try{Ki||(Ki=document.createElement("style"),i&&Ki.setAttribute("nonce",i),Ki.setAttribute("type","text/css"),document.head.appendChild(Ki)),Ki.sheet&&(Ki.sheet.insertRule(`@media ${n} {body{ }}`,0),Mp.add(n))}catch(e){console.error(e)}}function My(n){return{matches:n==="all"||n==="",media:n,addListener:()=>{},removeListener:()=>{}}}var qo=(()=>{class n{_mediaMatcher=d(Nr);_zone=d(Y);_queries=new Map;_destroySubject=new P;constructor(){}ngOnDestroy(){this._destroySubject.next(),this._destroySubject.complete()}isMatched(e){return Tp(Ln(e)).some(r=>this._registerQuery(r).mql.matches)}observe(e){let r=Tp(Ln(e)).map(a=>this._registerQuery(a).observable),o=Gn(r);return o=or(o.pipe(at(1)),o.pipe(ar(1),Kn(0))),o.pipe(ne(a=>{let s={matches:!1,breakpoints:{}};return a.forEach(({matches:l,query:c})=>{s.matches=s.matches||l,s.breakpoints[c]=l}),s}))}_registerQuery(e){if(this._queries.has(e))return this._queries.get(e);let t=this._mediaMatcher.matchMedia(e),o={observable:new Ee(a=>{let s=l=>this._zone.run(()=>a.next(l));return t.addListener(s),()=>{t.removeListener(s)}}).pipe(Me(t),ne(({matches:a})=>({query:e,matches:a})),te(this._destroySubject)),mql:t};return this._queries.set(e,o),o}static \u0275fac=function(t){return new(t||n)};static \u0275prov=Q({token:n,factory:n.\u0275fac,providedIn:"root"})}return n})();function Tp(n){return n.map(i=>i.split(",")).reduce((i,e)=>i.concat(e)).map(i=>i.trim())}function Ty(n){if(n.type==="characterData"&&n.target instanceof Comment)return!0;if(n.type==="childList"){for(let i=0;i<n.addedNodes.length;i++)if(!(n.addedNodes[i]instanceof Comment))return!1;for(let i=0;i<n.removedNodes.length;i++)if(!(n.removedNodes[i]instanceof Comment))return!1;return!0}return!1}var Ip=(()=>{class n{create(e){return typeof MutationObserver>"u"?null:new MutationObserver(e)}static \u0275fac=function(t){return new(t||n)};static \u0275prov=Q({token:n,factory:n.\u0275fac,providedIn:"root"})}return n})(),Ap=(()=>{class n{_mutationObserverFactory=d(Ip);_observedElements=new Map;_ngZone=d(Y);constructor(){}ngOnDestroy(){this._observedElements.forEach((e,t)=>this._cleanupObserver(t))}observe(e){let t=kt(e);return new Ee(r=>{let a=this._observeElement(t).pipe(ne(s=>s.filter(l=>!Ty(l))),Ce(s=>!!s.length)).subscribe(s=>{this._ngZone.run(()=>{r.next(s)})});return()=>{a.unsubscribe(),this._unobserveElement(t)}})}_observeElement(e){return this._ngZone.runOutsideAngular(()=>{if(this._observedElements.has(e))this._observedElements.get(e).count++;else{let t=new P,r=this._mutationObserverFactory.create(o=>t.next(o));r&&r.observe(e,{characterData:!0,childList:!0,subtree:!0}),this._observedElements.set(e,{observer:r,stream:t,count:1})}return this._observedElements.get(e).stream})}_unobserveElement(e){this._observedElements.has(e)&&(this._observedElements.get(e).count--,this._observedElements.get(e).count||this._cleanupObserver(e))}_cleanupObserver(e){if(this._observedElements.has(e)){let{observer:t,stream:r}=this._observedElements.get(e);t&&t.disconnect(),r.complete(),this._observedElements.delete(e)}}static \u0275fac=function(t){return new(t||n)};static \u0275prov=Q({token:n,factory:n.\u0275fac,providedIn:"root"})}return n})(),id=(()=>{class n{_contentObserver=d(Ap);_elementRef=d(F);event=new q;get disabled(){return this._disabled}set disabled(e){this._disabled=e,this._disabled?this._unsubscribe():this._subscribe()}_disabled=!1;get debounce(){return this._debounce}set debounce(e){this._debounce=It(e),this._subscribe()}_debounce;_currentSubscription=null;constructor(){}ngAfterContentInit(){!this._currentSubscription&&!this.disabled&&this._subscribe()}ngOnDestroy(){this._unsubscribe()}_subscribe(){this._unsubscribe();let e=this._contentObserver.observe(this._elementRef);this._currentSubscription=(this.debounce?e.pipe(Kn(this.debounce)):e).subscribe(this.event)}_unsubscribe(){this._currentSubscription?.unsubscribe()}static \u0275fac=function(t){return new(t||n)};static \u0275dir=x({type:n,selectors:[["","cdkObserveContent",""]],inputs:{disabled:[2,"cdkObserveContentDisabled","disabled",M],debounce:"debounce"},outputs:{event:"cdkObserveContent"},exportAs:["cdkObserveContent"]})}return n})(),Es=(()=>{class n{static \u0275fac=function(t){return new(t||n)};static \u0275mod=L({type:n});static \u0275inj=N({providers:[Ip]})}return n})();var ad=(()=>{class n{_platform=d(me);constructor(){}isDisabled(e){return e.hasAttribute("disabled")}isVisible(e){return Ay(e)&&getComputedStyle(e).visibility==="visible"}isTabbable(e){if(!this._platform.isBrowser)return!1;let t=Iy(By(e));if(t&&(Rp(t)===-1||!this.isVisible(t)))return!1;let r=e.nodeName.toLowerCase(),o=Rp(e);return e.hasAttribute("contenteditable")?o!==-1:r==="iframe"||r==="object"||this._platform.WEBKIT&&this._platform.IOS&&!Ly(e)?!1:r==="audio"?e.hasAttribute("controls")?o!==-1:!1:r==="video"?o===-1?!1:o!==null?!0:this._platform.FIREFOX||e.hasAttribute("controls"):e.tabIndex>=0}isFocusable(e,t){return Vy(e)&&!this.isDisabled(e)&&(t?.ignoreVisibility||this.isVisible(e))}static \u0275fac=function(t){return new(t||n)};static \u0275prov=Q({token:n,factory:n.\u0275fac,providedIn:"root"})}return n})();function Iy(n){try{return n.frameElement}catch(i){return null}}function Ay(n){return!!(n.offsetWidth||n.offsetHeight||typeof n.getClientRects=="function"&&n.getClientRects().length)}function Ry(n){let i=n.nodeName.toLowerCase();return i==="input"||i==="select"||i==="button"||i==="textarea"}function Oy(n){return Py(n)&&n.type=="hidden"}function Fy(n){return Ny(n)&&n.hasAttribute("href")}function Py(n){return n.nodeName.toLowerCase()=="input"}function Ny(n){return n.nodeName.toLowerCase()=="a"}function Pp(n){if(!n.hasAttribute("tabindex")||n.tabIndex===void 0)return!1;let i=n.getAttribute("tabindex");return!!(i&&!isNaN(parseInt(i,10)))}function Rp(n){if(!Pp(n))return null;let i=parseInt(n.getAttribute("tabindex")||"",10);return isNaN(i)?-1:i}function Ly(n){let i=n.nodeName.toLowerCase(),e=i==="input"&&n.type;return e==="text"||e==="password"||i==="select"||i==="textarea"}function Vy(n){return Oy(n)?!1:Ry(n)||Fy(n)||n.hasAttribute("contenteditable")||Pp(n)}function By(n){return n.ownerDocument&&n.ownerDocument.defaultView||window}var od=class{_element;_checker;_ngZone;_document;_injector;_startAnchor=null;_endAnchor=null;_hasAttached=!1;startAnchorListener=()=>this.focusLastTabbableElement();endAnchorListener=()=>this.focusFirstTabbableElement();get enabled(){return this._enabled}set enabled(i){this._enabled=i,this._startAnchor&&this._endAnchor&&(this._toggleAnchorTabIndex(i,this._startAnchor),this._toggleAnchorTabIndex(i,this._endAnchor))}_enabled=!0;constructor(i,e,t,r,o=!1,a){this._element=i,this._checker=e,this._ngZone=t,this._document=r,this._injector=a,o||this.attachAnchors()}destroy(){let i=this._startAnchor,e=this._endAnchor;i&&(i.removeEventListener("focus",this.startAnchorListener),i.remove()),e&&(e.removeEventListener("focus",this.endAnchorListener),e.remove()),this._startAnchor=this._endAnchor=null,this._hasAttached=!1}attachAnchors(){return this._hasAttached?!0:(this._ngZone.runOutsideAngular(()=>{this._startAnchor||(this._startAnchor=this._createAnchor(),this._startAnchor.addEventListener("focus",this.startAnchorListener)),this._endAnchor||(this._endAnchor=this._createAnchor(),this._endAnchor.addEventListener("focus",this.endAnchorListener))}),this._element.parentNode&&(this._element.parentNode.insertBefore(this._startAnchor,this._element),this._element.parentNode.insertBefore(this._endAnchor,this._element.nextSibling),this._hasAttached=!0),this._hasAttached)}focusInitialElementWhenReady(i){return new Promise(e=>{this._executeOnStable(()=>e(this.focusInitialElement(i)))})}focusFirstTabbableElementWhenReady(i){return new Promise(e=>{this._executeOnStable(()=>e(this.focusFirstTabbableElement(i)))})}focusLastTabbableElementWhenReady(i){return new Promise(e=>{this._executeOnStable(()=>e(this.focusLastTabbableElement(i)))})}_getRegionBoundary(i){let e=this._element.querySelectorAll(`[cdk-focus-region-${i}], [cdkFocusRegion${i}], [cdk-focus-${i}]`);return i=="start"?e.length?e[0]:this._getFirstTabbableElement(this._element):e.length?e[e.length-1]:this._getLastTabbableElement(this._element)}focusInitialElement(i){let e=this._element.querySelector("[cdk-focus-initial], [cdkFocusInitial]");if(e){if(!this._checker.isFocusable(e)){let t=this._getFirstTabbableElement(e);return t?.focus(i),!!t}return e.focus(i),!0}return this.focusFirstTabbableElement(i)}focusFirstTabbableElement(i){let e=this._getRegionBoundary("start");return e&&e.focus(i),!!e}focusLastTabbableElement(i){let e=this._getRegionBoundary("end");return e&&e.focus(i),!!e}hasAttached(){return this._hasAttached}_getFirstTabbableElement(i){if(this._checker.isFocusable(i)&&this._checker.isTabbable(i))return i;let e=i.children;for(let t=0;t<e.length;t++){let r=e[t].nodeType===this._document.ELEMENT_NODE?this._getFirstTabbableElement(e[t]):null;if(r)return r}return null}_getLastTabbableElement(i){if(this._checker.isFocusable(i)&&this._checker.isTabbable(i))return i;let e=i.children;for(let t=e.length-1;t>=0;t--){let r=e[t].nodeType===this._document.ELEMENT_NODE?this._getLastTabbableElement(e[t]):null;if(r)return r}return null}_createAnchor(){let i=this._document.createElement("div");return this._toggleAnchorTabIndex(this._enabled,i),i.classList.add("cdk-visually-hidden"),i.classList.add("cdk-focus-trap-anchor"),i.setAttribute("aria-hidden","true"),i}_toggleAnchorTabIndex(i,e){i?e.setAttribute("tabindex","0"):e.removeAttribute("tabindex")}toggleAnchors(i){this._startAnchor&&this._endAnchor&&(this._toggleAnchorTabIndex(i,this._startAnchor),this._toggleAnchorTabIndex(i,this._endAnchor))}_executeOnStable(i){this._injector?Ie(i,{injector:this._injector}):setTimeout(i)}},sd=(()=>{class n{_checker=d(ad);_ngZone=d(Y);_document=d(de);_injector=d(ie);constructor(){d(Ve).load(bi)}create(e,t=!1){return new od(e,this._checker,this._ngZone,this._document,t,this._injector)}static \u0275fac=function(t){return new(t||n)};static \u0275prov=Q({token:n,factory:n.\u0275fac,providedIn:"root"})}return n})();var Np=new k("liveAnnouncerElement",{providedIn:"root",factory:()=>null}),Lp=new k("LIVE_ANNOUNCER_DEFAULT_OPTIONS"),jy=0,ld=(()=>{class n{_ngZone=d(Y);_defaultOptions=d(Lp,{optional:!0});_liveElement;_document=d(de);_sanitizer=d(ka);_previousTimeout;_currentPromise;_currentResolve;constructor(){let e=d(Np,{optional:!0});this._liveElement=e||this._createLiveElement()}announce(e,...t){let r=this._defaultOptions,o,a;return t.length===1&&typeof t[0]=="number"?a=t[0]:[o,a]=t,this.clear(),clearTimeout(this._previousTimeout),o||(o=r&&r.politeness?r.politeness:"polite"),a==null&&r&&(a=r.duration),this._liveElement.setAttribute("aria-live",o),this._liveElement.id&&this._exposeAnnouncerToModals(this._liveElement.id),this._ngZone.runOutsideAngular(()=>(this._currentPromise||(this._currentPromise=new Promise(s=>this._currentResolve=s)),clearTimeout(this._previousTimeout),this._previousTimeout=setTimeout(()=>{!e||typeof e=="string"?this._liveElement.textContent=e:Ep(this._liveElement,e,this._sanitizer),typeof a=="number"&&(this._previousTimeout=setTimeout(()=>this.clear(),a)),this._currentResolve?.(),this._currentPromise=this._currentResolve=void 0},100),this._currentPromise))}clear(){this._liveElement&&(this._liveElement.textContent="")}ngOnDestroy(){clearTimeout(this._previousTimeout),this._liveElement?.remove(),this._liveElement=null,this._currentResolve?.(),this._currentPromise=this._currentResolve=void 0}_createLiveElement(){let e="cdk-live-announcer-element",t=this._document.getElementsByClassName(e),r=this._document.createElement("div");for(let o=0;o<t.length;o++)t[o].remove();return r.classList.add(e),r.classList.add("cdk-visually-hidden"),r.setAttribute("aria-atomic","true"),r.setAttribute("aria-live","polite"),r.id=`cdk-live-announcer-${jy++}`,this._document.body.appendChild(r),r}_exposeAnnouncerToModals(e){let t=this._document.querySelectorAll('body > .cdk-overlay-container [aria-modal="true"]');for(let r=0;r<t.length;r++){let o=t[r],a=o.getAttribute("aria-owns");a?a.indexOf(e)===-1&&o.setAttribute("aria-owns",a+" "+e):o.setAttribute("aria-owns",e)}}static \u0275fac=function(t){return new(t||n)};static \u0275prov=Q({token:n,factory:n.\u0275fac,providedIn:"root"})}return n})();var vi=(function(n){return n[n.NONE=0]="NONE",n[n.BLACK_ON_WHITE=1]="BLACK_ON_WHITE",n[n.WHITE_ON_BLACK=2]="WHITE_ON_BLACK",n})(vi||{}),Op="cdk-high-contrast-black-on-white",Fp="cdk-high-contrast-white-on-black",rd="cdk-high-contrast-active",Vp=(()=>{class n{_platform=d(me);_hasCheckedHighContrastMode=!1;_document=d(de);_breakpointSubscription;constructor(){this._breakpointSubscription=d(qo).observe("(forced-colors: active)").subscribe(()=>{this._hasCheckedHighContrastMode&&(this._hasCheckedHighContrastMode=!1,this._applyBodyHighContrastModeCssClasses())})}getHighContrastMode(){if(!this._platform.isBrowser)return vi.NONE;let e=this._document.createElement("div");e.style.backgroundColor="rgb(1,2,3)",e.style.position="absolute",this._document.body.appendChild(e);let t=this._document.defaultView||window,r=t&&t.getComputedStyle?t.getComputedStyle(e):null,o=(r&&r.backgroundColor||"").replace(/ /g,"");switch(e.remove(),o){case"rgb(0,0,0)":case"rgb(45,50,54)":case"rgb(32,32,32)":return vi.WHITE_ON_BLACK;case"rgb(255,255,255)":case"rgb(255,250,239)":return vi.BLACK_ON_WHITE}return vi.NONE}ngOnDestroy(){this._breakpointSubscription.unsubscribe()}_applyBodyHighContrastModeCssClasses(){if(!this._hasCheckedHighContrastMode&&this._platform.isBrowser&&this._document.body){let e=this._document.body.classList;e.remove(rd,Op,Fp),this._hasCheckedHighContrastMode=!0;let t=this.getHighContrastMode();t===vi.BLACK_ON_WHITE?e.add(rd,Op):t===vi.WHITE_ON_BLACK&&e.add(rd,Fp)}}static \u0275fac=function(t){return new(t||n)};static \u0275prov=Q({token:n,factory:n.\u0275fac,providedIn:"root"})}return n})(),Go=(()=>{class n{constructor(){d(Vp)._applyBodyHighContrastModeCssClasses()}static \u0275fac=function(t){return new(t||n)};static \u0275mod=L({type:n});static \u0275inj=N({imports:[Es]})}return n})();var zy=200,Ms=class{_letterKeyStream=new P;_items=[];_selectedItemIndex=-1;_pressedLetters=[];_skipPredicateFn;_selectedItem=new P;selectedItem=this._selectedItem;constructor(i,e){let t=typeof e?.debounceInterval=="number"?e.debounceInterval:zy;e?.skipPredicate&&(this._skipPredicateFn=e.skipPredicate),this.setItems(i),this._setupKeyHandler(t)}destroy(){this._pressedLetters=[],this._letterKeyStream.complete(),this._selectedItem.complete()}setCurrentSelectedItemIndex(i){this._selectedItemIndex=i}setItems(i){this._items=i}handleKey(i){let e=i.keyCode;i.key&&i.key.length===1?this._letterKeyStream.next(i.key.toLocaleUpperCase()):(e>=65&&e<=90||e>=48&&e<=57)&&this._letterKeyStream.next(String.fromCharCode(e))}isTyping(){return this._pressedLetters.length>0}reset(){this._pressedLetters=[]}_setupKeyHandler(i){this._letterKeyStream.pipe(st(e=>this._pressedLetters.push(e)),Kn(i),Ce(()=>this._pressedLetters.length>0),ne(()=>this._pressedLetters.join("").toLocaleUpperCase())).subscribe(e=>{for(let t=1;t<this._items.length+1;t++){let r=(this._selectedItemIndex+t)%this._items.length,o=this._items[r];if(!this._skipPredicateFn?.(o)&&o.getLabel?.().toLocaleUpperCase().trim().indexOf(e)===0){this._selectedItem.next(o);break}}this._pressedLetters=[]})}};function Re(n,...i){return i.length?i.some(e=>n[e]):n.altKey||n.shiftKey||n.ctrlKey||n.metaKey}var Lr=class{_items;_activeItemIndex=Se(-1);_activeItem=Se(null);_wrap=!1;_typeaheadSubscription=Te.EMPTY;_itemChangesSubscription;_vertical=!0;_horizontal=null;_allowedModifierKeys=[];_homeAndEnd=!1;_pageUpAndDown={enabled:!1,delta:10};_effectRef;_typeahead;_skipPredicateFn=i=>i.disabled;constructor(i,e){this._items=i,i instanceof Dn?this._itemChangesSubscription=i.changes.subscribe(t=>this._itemsChanged(t.toArray())):Jn(i)&&(this._effectRef=Zn(()=>this._itemsChanged(i()),{injector:e}))}tabOut=new P;change=new P;skipPredicate(i){return this._skipPredicateFn=i,this}withWrap(i=!0){return this._wrap=i,this}withVerticalOrientation(i=!0){return this._vertical=i,this}withHorizontalOrientation(i){return this._horizontal=i,this}withAllowedModifierKeys(i){return this._allowedModifierKeys=i,this}withTypeAhead(i=200){this._typeaheadSubscription.unsubscribe();let e=this._getItemsArray();return this._typeahead=new Ms(e,{debounceInterval:typeof i=="number"?i:void 0,skipPredicate:t=>this._skipPredicateFn(t)}),this._typeaheadSubscription=this._typeahead.selectedItem.subscribe(t=>{this.setActiveItem(t)}),this}cancelTypeahead(){return this._typeahead?.reset(),this}withHomeAndEnd(i=!0){return this._homeAndEnd=i,this}withPageUpDown(i=!0,e=10){return this._pageUpAndDown={enabled:i,delta:e},this}setActiveItem(i){let e=this._activeItem();this.updateActiveItem(i),this._activeItem()!==e&&this.change.next(this._activeItemIndex())}onKeydown(i){let e=i.keyCode,r=["altKey","ctrlKey","metaKey","shiftKey"].every(o=>!i[o]||this._allowedModifierKeys.indexOf(o)>-1);switch(e){case 9:this.tabOut.next();return;case 40:if(this._vertical&&r){this.setNextItemActive();break}else return;case 38:if(this._vertical&&r){this.setPreviousItemActive();break}else return;case 39:if(this._horizontal&&r){this._horizontal==="rtl"?this.setPreviousItemActive():this.setNextItemActive();break}else return;case 37:if(this._horizontal&&r){this._horizontal==="rtl"?this.setNextItemActive():this.setPreviousItemActive();break}else return;case 36:if(this._homeAndEnd&&r){this.setFirstItemActive();break}else return;case 35:if(this._homeAndEnd&&r){this.setLastItemActive();break}else return;case 33:if(this._pageUpAndDown.enabled&&r){let o=this._activeItemIndex()-this._pageUpAndDown.delta;this._setActiveItemByIndex(o>0?o:0,1);break}else return;case 34:if(this._pageUpAndDown.enabled&&r){let o=this._activeItemIndex()+this._pageUpAndDown.delta,a=this._getItemsArray().length;this._setActiveItemByIndex(o<a?o:a-1,-1);break}else return;default:(r||Re(i,"shiftKey"))&&this._typeahead?.handleKey(i);return}this._typeahead?.reset(),i.preventDefault()}get activeItemIndex(){return this._activeItemIndex()}get activeItem(){return this._activeItem()}isTyping(){return!!this._typeahead&&this._typeahead.isTyping()}setFirstItemActive(){this._setActiveItemByIndex(0,1)}setLastItemActive(){this._setActiveItemByIndex(this._getItemsArray().length-1,-1)}setNextItemActive(){this._activeItemIndex()<0?this.setFirstItemActive():this._setActiveItemByDelta(1)}setPreviousItemActive(){this._activeItemIndex()<0&&this._wrap?this.setLastItemActive():this._setActiveItemByDelta(-1)}updateActiveItem(i){let e=this._getItemsArray(),t=typeof i=="number"?i:e.indexOf(i),r=e[t];this._activeItem.set(r??null),this._activeItemIndex.set(t),this._typeahead?.setCurrentSelectedItemIndex(t)}destroy(){this._typeaheadSubscription.unsubscribe(),this._itemChangesSubscription?.unsubscribe(),this._effectRef?.destroy(),this._typeahead?.destroy(),this.tabOut.complete(),this.change.complete()}_setActiveItemByDelta(i){this._wrap?this._setActiveInWrapMode(i):this._setActiveInDefaultMode(i)}_setActiveInWrapMode(i){let e=this._getItemsArray();for(let t=1;t<=e.length;t++){let r=(this._activeItemIndex()+i*t+e.length)%e.length,o=e[r];if(!this._skipPredicateFn(o)){this.setActiveItem(r);return}}}_setActiveInDefaultMode(i){this._setActiveItemByIndex(this._activeItemIndex()+i,i)}_setActiveItemByIndex(i,e){let t=this._getItemsArray();if(t[i]){for(;this._skipPredicateFn(t[i]);)if(i+=e,!t[i])return;this.setActiveItem(i)}}_getItemsArray(){return Jn(this._items)?this._items():this._items instanceof Dn?this._items.toArray():this._items}_itemsChanged(i){this._typeahead?.setItems(i);let e=this._activeItem();if(e){let t=i.indexOf(e);t>-1&&t!==this._activeItemIndex()&&(this._activeItemIndex.set(t),this._typeahead?.setCurrentSelectedItemIndex(t))}}};var Yi=class extends Lr{setActiveItem(i){this.activeItem&&this.activeItem.setInactiveStyles(),super.setActiveItem(i),this.activeItem&&this.activeItem.setActiveStyles()}};var Bn=class extends Lr{_origin="program";setFocusOrigin(i){return this._origin=i,this}setActiveItem(i){super.setActiveItem(i),this.activeItem&&this.activeItem.focus(this._origin)}};var cd={},ye=class n{_appId=d(_a);static _infix=`a${Math.floor(Math.random()*1e5).toString()}`;getId(i,e=!1){return this._appId!=="ng"&&(i+=this._appId),cd.hasOwnProperty(i)||(cd[i]=0),`${i}${e?n._infix+"-":""}${cd[i]++}`}static \u0275fac=function(e){return new(e||n)};static \u0275prov=Q({token:n,factory:n.\u0275fac,providedIn:"root"})};var zp=" ";function Vr(n,i,e){let t=As(n,i);e=e.trim(),!t.some(r=>r.trim()===e)&&(t.push(e),n.setAttribute(i,t.join(zp)))}function yi(n,i,e){let t=As(n,i);e=e.trim();let r=t.filter(o=>o!==e);r.length?n.setAttribute(i,r.join(zp)):n.removeAttribute(i)}function As(n,i){return n.getAttribute(i)?.match(/\S+/g)??[]}var Hp="cdk-describedby-message",Is="cdk-describedby-host",md=0,Up=(()=>{class n{_platform=d(me);_document=d(de);_messageRegistry=new Map;_messagesContainer=null;_id=`${md++}`;constructor(){d(Ve).load(bi),this._id=d(_a)+"-"+md++}describe(e,t,r){if(!this._canBeDescribed(e,t))return;let o=dd(t,r);typeof t!="string"?(jp(t,this._id),this._messageRegistry.set(o,{messageElement:t,referenceCount:0})):this._messageRegistry.has(o)||this._createMessageElement(t,r),this._isElementDescribedByMessage(e,o)||this._addMessageReference(e,o)}removeDescription(e,t,r){if(!t||!this._isElementNode(e))return;let o=dd(t,r);if(this._isElementDescribedByMessage(e,o)&&this._removeMessageReference(e,o),typeof t=="string"){let a=this._messageRegistry.get(o);a&&a.referenceCount===0&&this._deleteMessageElement(o)}this._messagesContainer?.childNodes.length===0&&(this._messagesContainer.remove(),this._messagesContainer=null)}ngOnDestroy(){let e=this._document.querySelectorAll(`[${Is}="${this._id}"]`);for(let t=0;t<e.length;t++)this._removeCdkDescribedByReferenceIds(e[t]),e[t].removeAttribute(Is);this._messagesContainer?.remove(),this._messagesContainer=null,this._messageRegistry.clear()}_createMessageElement(e,t){let r=this._document.createElement("div");jp(r,this._id),r.textContent=e,t&&r.setAttribute("role",t),this._createMessagesContainer(),this._messagesContainer.appendChild(r),this._messageRegistry.set(dd(e,t),{messageElement:r,referenceCount:0})}_deleteMessageElement(e){this._messageRegistry.get(e)?.messageElement?.remove(),this._messageRegistry.delete(e)}_createMessagesContainer(){if(this._messagesContainer)return;let e="cdk-describedby-message-container",t=this._document.querySelectorAll(`.${e}[platform="server"]`);for(let o=0;o<t.length;o++)t[o].remove();let r=this._document.createElement("div");r.style.visibility="hidden",r.classList.add(e),r.classList.add("cdk-visually-hidden"),this._platform.isBrowser||r.setAttribute("platform","server"),this._document.body.appendChild(r),this._messagesContainer=r}_removeCdkDescribedByReferenceIds(e){let t=As(e,"aria-describedby").filter(r=>r.indexOf(Hp)!=0);e.setAttribute("aria-describedby",t.join(" "))}_addMessageReference(e,t){let r=this._messageRegistry.get(t);Vr(e,"aria-describedby",r.messageElement.id),e.setAttribute(Is,this._id),r.referenceCount++}_removeMessageReference(e,t){let r=this._messageRegistry.get(t);r.referenceCount--,yi(e,"aria-describedby",r.messageElement.id),e.removeAttribute(Is)}_isElementDescribedByMessage(e,t){let r=As(e,"aria-describedby"),o=this._messageRegistry.get(t),a=o&&o.messageElement.id;return!!a&&r.indexOf(a)!=-1}_canBeDescribed(e,t){if(!this._isElementNode(e))return!1;if(t&&typeof t=="object")return!0;let r=t==null?"":`${t}`.trim(),o=e.getAttribute("aria-label");return r?!o||o.trim()!==r:!1}_isElementNode(e){return e.nodeType===this._document.ELEMENT_NODE}static \u0275fac=function(t){return new(t||n)};static \u0275prov=Q({token:n,factory:n.\u0275fac,providedIn:"root"})}return n})();function dd(n,i){return typeof n=="string"?`${i||""}/${n}`:n}function jp(n,i){n.id||(n.id=`${Hp}-${i}-${md++}`)}var ln=(function(n){return n[n.NORMAL=0]="NORMAL",n[n.NEGATED=1]="NEGATED",n[n.INVERTED=2]="INVERTED",n})(ln||{}),Rs,Xi;function Os(){if(Xi==null){if(typeof document!="object"||!document||typeof Element!="function"||!Element)return Xi=!1,Xi;if(document.documentElement?.style&&"scrollBehavior"in document.documentElement.style)Xi=!0;else{let n=Element.prototype.scrollTo;n?Xi=!/\{\s*\[native code\]\s*\}/.test(n.toString()):Xi=!1}}return Xi}function Br(){if(typeof document!="object"||!document)return ln.NORMAL;if(Rs==null){let n=document.createElement("div"),i=n.style;n.dir="rtl",i.width="1px",i.overflow="auto",i.visibility="hidden",i.pointerEvents="none",i.position="absolute";let e=document.createElement("div"),t=e.style;t.width="2px",t.height="1px",n.appendChild(e),document.body.appendChild(n),Rs=ln.NORMAL,n.scrollLeft===0&&(n.scrollLeft=1,Rs=n.scrollLeft===0?ln.NEGATED:ln.INVERTED),n.remove()}return Rs}function ud(){return typeof __karma__<"u"&&!!__karma__||typeof jasmine<"u"&&!!jasmine||typeof jest<"u"&&!!jest||typeof Mocha<"u"&&!!Mocha}var jr,Wp=["color","button","checkbox","date","datetime-local","email","file","hidden","image","month","number","password","radio","range","reset","search","submit","tel","text","time","url","week"];function hd(){if(jr)return jr;if(typeof document!="object"||!document)return jr=new Set(Wp),jr;let n=document.createElement("input");return jr=new Set(Wp.filter(i=>(n.setAttribute("type",i),n.type===i))),jr}var qp={XSmall:"(max-width: 599.98px)",Small:"(min-width: 600px) and (max-width: 959.98px)",Medium:"(min-width: 960px) and (max-width: 1279.98px)",Large:"(min-width: 1280px) and (max-width: 1919.98px)",XLarge:"(min-width: 1920px)",Handset:"(max-width: 599.98px) and (orientation: portrait), (max-width: 959.98px) and (orientation: landscape)",Tablet:"(min-width: 600px) and (max-width: 839.98px) and (orientation: portrait), (min-width: 960px) and (max-width: 1279.98px) and (orientation: landscape)",Web:"(min-width: 840px) and (orientation: portrait), (min-width: 1280px) and (orientation: landscape)",HandsetPortrait:"(max-width: 599.98px) and (orientation: portrait)",TabletPortrait:"(min-width: 600px) and (max-width: 839.98px) and (orientation: portrait)",WebPortrait:"(min-width: 840px) and (orientation: portrait)",HandsetLandscape:"(max-width: 959.98px) and (orientation: landscape)",TabletLandscape:"(min-width: 960px) and (max-width: 1279.98px) and (orientation: landscape)",WebLandscape:"(min-width: 1280px) and (orientation: landscape)"};var Hy=new k("MATERIAL_ANIMATIONS"),Gp=null;function Ko(){return d(Hy,{optional:!0})?.animationsDisabled||d(ba,{optional:!0})==="NoopAnimations"?"di-disabled":(Gp??=d(Nr).matchMedia("(prefers-reduced-motion)").matches,Gp?"reduced-motion":"enabled")}function xe(){return Ko()!=="enabled"}function tt(n){return n==null?"":typeof n=="string"?n:`${n}px`}function Kt(n){return n!=null&&`${n}`!="false"}var Yt=(function(n){return n[n.FADING_IN=0]="FADING_IN",n[n.VISIBLE=1]="VISIBLE",n[n.FADING_OUT=2]="FADING_OUT",n[n.HIDDEN=3]="HIDDEN",n})(Yt||{}),pd=class{_renderer;element;config;_animationForciblyDisabledThroughCss;state=Yt.HIDDEN;constructor(i,e,t,r=!1){this._renderer=i,this.element=e,this.config=t,this._animationForciblyDisabledThroughCss=r}fadeOut(){this._renderer.fadeOutRipple(this)}},Qp=Pr({passive:!0,capture:!0}),fd=class{_events=new Map;addHandler(i,e,t,r){let o=this._events.get(e);if(o){let a=o.get(t);a?a.add(r):o.set(t,new Set([r]))}else this._events.set(e,new Map([[t,new Set([r])]])),i.runOutsideAngular(()=>{document.addEventListener(e,this._delegateEventHandler,Qp)})}removeHandler(i,e,t){let r=this._events.get(i);if(!r)return;let o=r.get(e);o&&(o.delete(t),o.size===0&&r.delete(e),r.size===0&&(this._events.delete(i),document.removeEventListener(i,this._delegateEventHandler,Qp)))}_delegateEventHandler=i=>{let e=ot(i);e&&this._events.get(i.type)?.forEach((t,r)=>{(r===e||r.contains(e))&&t.forEach(o=>o.handleEvent(i))})}},Yo={enterDuration:225,exitDuration:150},Uy=800,$p=Pr({passive:!0,capture:!0}),Kp=["mousedown","touchstart"],Yp=["mouseup","mouseleave","touchend","touchcancel"],Wy=(()=>{class n{static \u0275fac=function(t){return new(t||n)};static \u0275cmp=j({type:n,selectors:[["ng-component"]],hostAttrs:["mat-ripple-style-loader",""],decls:0,vars:0,template:function(t,r){},styles:[`.mat-ripple {
  overflow: hidden;
  position: relative;
}
.mat-ripple:not(:empty) {
  transform: translateZ(0);
}

.mat-ripple.mat-ripple-unbounded {
  overflow: visible;
}

.mat-ripple-element {
  position: absolute;
  border-radius: 50%;
  pointer-events: none;
  transition: opacity, transform 0ms cubic-bezier(0, 0, 0.2, 1);
  transform: scale3d(0, 0, 0);
  background-color: var(--mat-ripple-color, color-mix(in srgb, var(--mat-sys-on-surface) 10%, transparent));
}
@media (forced-colors: active) {
  .mat-ripple-element {
    display: none;
  }
}
.cdk-drag-preview .mat-ripple-element, .cdk-drag-placeholder .mat-ripple-element {
  display: none;
}
`],encapsulation:2,changeDetection:0})}return n})(),Xo=class n{_target;_ngZone;_platform;_containerElement;_triggerElement=null;_isPointerDown=!1;_activeRipples=new Map;_mostRecentTransientRipple=null;_lastTouchStartEvent;_pointerUpEventsRegistered=!1;_containerRect=null;static _eventManager=new fd;constructor(i,e,t,r,o){this._target=i,this._ngZone=e,this._platform=r,r.isBrowser&&(this._containerElement=kt(t)),o&&o.get(Ve).load(Wy)}fadeInRipple(i,e,t={}){let r=this._containerRect=this._containerRect||this._containerElement.getBoundingClientRect(),o=f(f({},Yo),t.animation);t.centered&&(i=r.left+r.width/2,e=r.top+r.height/2);let a=t.radius||qy(i,e,r),s=i-r.left,l=e-r.top,c=o.enterDuration,m=document.createElement("div");m.classList.add("mat-ripple-element"),m.style.left=`${s-a}px`,m.style.top=`${l-a}px`,m.style.height=`${a*2}px`,m.style.width=`${a*2}px`,t.color!=null&&(m.style.backgroundColor=t.color),m.style.transitionDuration=`${c}ms`,this._containerElement.appendChild(m);let u=window.getComputedStyle(m),h=u.transitionProperty,p=u.transitionDuration,g=h==="none"||p==="0s"||p==="0s, 0s"||r.width===0&&r.height===0,b=new pd(this,m,t,g);m.style.transform="scale3d(1, 1, 1)",b.state=Yt.FADING_IN,t.persistent||(this._mostRecentTransientRipple=b);let _=null;return!g&&(c||o.exitDuration)&&this._ngZone.runOutsideAngular(()=>{let v=()=>{_&&(_.fallbackTimer=null),clearTimeout(R),this._finishRippleTransition(b)},A=()=>this._destroyRipple(b),R=setTimeout(A,c+100);m.addEventListener("transitionend",v),m.addEventListener("transitioncancel",A),_={onTransitionEnd:v,onTransitionCancel:A,fallbackTimer:R}}),this._activeRipples.set(b,_),(g||!c)&&this._finishRippleTransition(b),b}fadeOutRipple(i){if(i.state===Yt.FADING_OUT||i.state===Yt.HIDDEN)return;let e=i.element,t=f(f({},Yo),i.config.animation);e.style.transitionDuration=`${t.exitDuration}ms`,e.style.opacity="0",i.state=Yt.FADING_OUT,(i._animationForciblyDisabledThroughCss||!t.exitDuration)&&this._finishRippleTransition(i)}fadeOutAll(){this._getActiveRipples().forEach(i=>i.fadeOut())}fadeOutAllNonPersistent(){this._getActiveRipples().forEach(i=>{i.config.persistent||i.fadeOut()})}setupTriggerEvents(i){let e=kt(i);!this._platform.isBrowser||!e||e===this._triggerElement||(this._removeTriggerEvents(),this._triggerElement=e,Kp.forEach(t=>{n._eventManager.addHandler(this._ngZone,t,e,this)}))}handleEvent(i){i.type==="mousedown"?this._onMousedown(i):i.type==="touchstart"?this._onTouchStart(i):this._onPointerUp(),this._pointerUpEventsRegistered||(this._ngZone.runOutsideAngular(()=>{Yp.forEach(e=>{this._triggerElement.addEventListener(e,this,$p)})}),this._pointerUpEventsRegistered=!0)}_finishRippleTransition(i){i.state===Yt.FADING_IN?this._startFadeOutTransition(i):i.state===Yt.FADING_OUT&&this._destroyRipple(i)}_startFadeOutTransition(i){let e=i===this._mostRecentTransientRipple,{persistent:t}=i.config;i.state=Yt.VISIBLE,!t&&(!e||!this._isPointerDown)&&i.fadeOut()}_destroyRipple(i){let e=this._activeRipples.get(i)??null;this._activeRipples.delete(i),this._activeRipples.size||(this._containerRect=null),i===this._mostRecentTransientRipple&&(this._mostRecentTransientRipple=null),i.state=Yt.HIDDEN,e!==null&&(i.element.removeEventListener("transitionend",e.onTransitionEnd),i.element.removeEventListener("transitioncancel",e.onTransitionCancel),e.fallbackTimer!==null&&clearTimeout(e.fallbackTimer)),i.element.remove()}_onMousedown(i){let e=qi(i),t=this._lastTouchStartEvent&&Date.now()<this._lastTouchStartEvent+Uy;!this._target.rippleDisabled&&!e&&!t&&(this._isPointerDown=!0,this.fadeInRipple(i.clientX,i.clientY,this._target.rippleConfig))}_onTouchStart(i){if(!this._target.rippleDisabled&&!Gi(i)){this._lastTouchStartEvent=Date.now(),this._isPointerDown=!0;let e=i.changedTouches;if(e)for(let t=0;t<e.length;t++)this.fadeInRipple(e[t].clientX,e[t].clientY,this._target.rippleConfig)}}_onPointerUp(){this._isPointerDown&&(this._isPointerDown=!1,this._getActiveRipples().forEach(i=>{let e=i.state===Yt.VISIBLE||i.config.terminateOnPointerUp&&i.state===Yt.FADING_IN;!i.config.persistent&&e&&i.fadeOut()}))}_getActiveRipples(){return Array.from(this._activeRipples.keys())}_removeTriggerEvents(){let i=this._triggerElement;i&&(Kp.forEach(e=>n._eventManager.removeHandler(e,i,this)),this._pointerUpEventsRegistered&&(Yp.forEach(e=>i.removeEventListener(e,this,$p)),this._pointerUpEventsRegistered=!1))}};function qy(n,i,e){let t=Math.max(Math.abs(n-e.left),Math.abs(n-e.right)),r=Math.max(Math.abs(i-e.top),Math.abs(i-e.bottom));return Math.sqrt(t*t+r*r)}var Zi=new k("mat-ripple-global-options"),cn=(()=>{class n{_elementRef=d(F);_animationsDisabled=xe();color;unbounded=!1;centered=!1;radius=0;animation;get disabled(){return this._disabled}set disabled(e){e&&this.fadeOutAllNonPersistent(),this._disabled=e,this._setupTriggerEventsIfEnabled()}_disabled=!1;get trigger(){return this._trigger||this._elementRef.nativeElement}set trigger(e){this._trigger=e,this._setupTriggerEventsIfEnabled()}_trigger;_rippleRenderer;_globalOptions;_isInitialized=!1;constructor(){let e=d(Y),t=d(me),r=d(Zi,{optional:!0}),o=d(ie);this._globalOptions=r||{},this._rippleRenderer=new Xo(this,e,this._elementRef,t,o)}ngOnInit(){this._isInitialized=!0,this._setupTriggerEventsIfEnabled()}ngOnDestroy(){this._rippleRenderer._removeTriggerEvents()}fadeOutAll(){this._rippleRenderer.fadeOutAll()}fadeOutAllNonPersistent(){this._rippleRenderer.fadeOutAllNonPersistent()}get rippleConfig(){return{centered:this.centered,radius:this.radius,color:this.color,animation:f(f(f({},this._globalOptions.animation),this._animationsDisabled?{enterDuration:0,exitDuration:0}:{}),this.animation),terminateOnPointerUp:this._globalOptions.terminateOnPointerUp}}get rippleDisabled(){return this.disabled||!!this._globalOptions.disabled}_setupTriggerEventsIfEnabled(){!this.disabled&&this._isInitialized&&this._rippleRenderer.setupTriggerEvents(this.trigger)}launch(e,t=0,r){return typeof e=="number"?this._rippleRenderer.fadeInRipple(e,t,f(f({},this.rippleConfig),r)):this._rippleRenderer.fadeInRipple(0,0,f(f({},this.rippleConfig),e))}static \u0275fac=function(t){return new(t||n)};static \u0275dir=x({type:n,selectors:[["","mat-ripple",""],["","matRipple",""]],hostAttrs:[1,"mat-ripple"],hostVars:2,hostBindings:function(t,r){t&2&&B("mat-ripple-unbounded",r.unbounded)},inputs:{color:[0,"matRippleColor","color"],unbounded:[0,"matRippleUnbounded","unbounded"],centered:[0,"matRippleCentered","centered"],radius:[0,"matRippleRadius","radius"],animation:[0,"matRippleAnimation","animation"],disabled:[0,"matRippleDisabled","disabled"],trigger:[0,"matRippleTrigger","trigger"]},exportAs:["matRipple"]})}return n})();var Gy={capture:!0},Qy=["focus","mousedown","mouseenter","touchstart"],gd="mat-ripple-loader-uninitialized",_d="mat-ripple-loader-class-name",Xp="mat-ripple-loader-centered",Fs="mat-ripple-loader-disabled",Ps=(()=>{class n{_document=d(de);_animationsDisabled=xe();_globalRippleOptions=d(Zi,{optional:!0});_platform=d(me);_ngZone=d(Y);_injector=d(ie);_eventCleanups;_hosts=new Map;constructor(){let e=d(Nt).createRenderer(null,null);this._eventCleanups=this._ngZone.runOutsideAngular(()=>Qy.map(t=>e.listen(this._document,t,this._onInteraction,Gy)))}ngOnDestroy(){let e=this._hosts.keys();for(let t of e)this.destroyRipple(t);this._eventCleanups.forEach(t=>t())}configureRipple(e,t){e.setAttribute(gd,this._globalRippleOptions?.namespace??""),(t.className||!e.hasAttribute(_d))&&e.setAttribute(_d,t.className||""),t.centered&&e.setAttribute(Xp,""),t.disabled&&e.setAttribute(Fs,"")}setDisabled(e,t){let r=this._hosts.get(e);r?(r.target.rippleDisabled=t,!t&&!r.hasSetUpEvents&&(r.hasSetUpEvents=!0,r.renderer.setupTriggerEvents(e))):t?e.setAttribute(Fs,""):e.removeAttribute(Fs)}_onInteraction=e=>{let t=ot(e);if(t instanceof HTMLElement){let r=t.closest(`[${gd}="${this._globalRippleOptions?.namespace??""}"]`);r&&this._createRipple(r)}};_createRipple(e){if(!this._document||this._hosts.has(e))return;e.querySelector(".mat-ripple")?.remove();let t=this._document.createElement("span");t.classList.add("mat-ripple",e.getAttribute(_d)),e.append(t);let r=this._globalRippleOptions,o=this._animationsDisabled?0:r?.animation?.enterDuration??Yo.enterDuration,a=this._animationsDisabled?0:r?.animation?.exitDuration??Yo.exitDuration,s={rippleDisabled:this._animationsDisabled||r?.disabled||e.hasAttribute(Fs),rippleConfig:{centered:e.hasAttribute(Xp),terminateOnPointerUp:r?.terminateOnPointerUp,animation:{enterDuration:o,exitDuration:a}}},l=new Xo(s,this._ngZone,t,this._platform,this._injector),c=!s.rippleDisabled;c&&l.setupTriggerEvents(e),this._hosts.set(e,{target:s,renderer:l,hasSetUpEvents:c}),e.removeAttribute(gd)}destroyRipple(e){let t=this._hosts.get(e);t&&(t.renderer._removeTriggerEvents(),this._hosts.delete(e))}static \u0275fac=function(t){return new(t||n)};static \u0275prov=Q({token:n,factory:n.\u0275fac,providedIn:"root"})}return n})();var At=(()=>{class n{static \u0275fac=function(t){return new(t||n)};static \u0275cmp=j({type:n,selectors:[["structural-styles"]],decls:0,vars:0,template:function(t,r){},styles:[`.mat-focus-indicator {
  position: relative;
}
.mat-focus-indicator::before {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  box-sizing: border-box;
  pointer-events: none;
  display: var(--mat-focus-indicator-display, none);
  border-width: var(--mat-focus-indicator-border-width, 3px);
  border-style: var(--mat-focus-indicator-border-style, solid);
  border-color: var(--mat-focus-indicator-border-color, transparent);
  border-radius: var(--mat-focus-indicator-border-radius, 4px);
}
.mat-focus-indicator:focus-visible::before {
  content: "";
}

@media (forced-colors: active) {
  html {
    --mat-focus-indicator-display: block;
  }
}
`],encapsulation:2,changeDetection:0})}return n})();var $y=["mat-icon-button",""],Ky=["*"],Yy=new k("MAT_BUTTON_CONFIG");function Zp(n){return n==null?void 0:Ke(n)}var bd=(()=>{class n{_elementRef=d(F);_ngZone=d(Y);_animationsDisabled=xe();_config=d(Yy,{optional:!0});_focusMonitor=d(Dt);_cleanupClick;_renderer=d(be);_rippleLoader=d(Ps);_isAnchor;_isFab=!1;color;get disableRipple(){return this._disableRipple}set disableRipple(e){this._disableRipple=e,this._updateRippleDisabled()}_disableRipple=!1;get disabled(){return this._disabled}set disabled(e){this._disabled=e,this._updateRippleDisabled()}_disabled=!1;ariaDisabled;disabledInteractive;tabIndex;set _tabindex(e){this.tabIndex=e}constructor(){d(Ve).load(At);let e=this._elementRef.nativeElement;this._isAnchor=e.tagName==="A",this.disabledInteractive=this._config?.disabledInteractive??!1,this.color=this._config?.color??null,this._rippleLoader?.configureRipple(e,{className:"mat-mdc-button-ripple"})}ngAfterViewInit(){this._focusMonitor.monitor(this._elementRef,!0),this._isAnchor&&this._setupAsAnchor()}ngOnDestroy(){this._cleanupClick?.(),this._focusMonitor.stopMonitoring(this._elementRef),this._rippleLoader?.destroyRipple(this._elementRef.nativeElement)}focus(e="program",t){e?this._focusMonitor.focusVia(this._elementRef.nativeElement,e,t):this._elementRef.nativeElement.focus(t)}_getAriaDisabled(){return this.ariaDisabled!=null?this.ariaDisabled:this._isAnchor?this.disabled||null:this.disabled&&this.disabledInteractive?!0:null}_getDisabledAttribute(){return this.disabledInteractive||!this.disabled?null:!0}_updateRippleDisabled(){this._rippleLoader?.setDisabled(this._elementRef.nativeElement,this.disableRipple||this.disabled)}_getTabIndex(){return this._isAnchor?this.disabled&&!this.disabledInteractive?-1:this.tabIndex:this.tabIndex}_setupAsAnchor(){this._cleanupClick=this._ngZone.runOutsideAngular(()=>this._renderer.listen(this._elementRef.nativeElement,"click",e=>{this.disabled&&(e.preventDefault(),e.stopImmediatePropagation())}))}static \u0275fac=function(t){return new(t||n)};static \u0275dir=x({type:n,hostAttrs:[1,"mat-mdc-button-base"],hostVars:13,hostBindings:function(t,r){t&2&&(G("disabled",r._getDisabledAttribute())("aria-disabled",r._getAriaDisabled())("tabindex",r._getTabIndex()),ze(r.color?"mat-"+r.color:""),B("mat-mdc-button-disabled",r.disabled)("mat-mdc-button-disabled-interactive",r.disabledInteractive)("mat-unthemed",!r.color)("_mat-animation-noopable",r._animationsDisabled))},inputs:{color:"color",disableRipple:[2,"disableRipple","disableRipple",M],disabled:[2,"disabled","disabled",M],ariaDisabled:[2,"aria-disabled","ariaDisabled",M],disabledInteractive:[2,"disabledInteractive","disabledInteractive",M],tabIndex:[2,"tabIndex","tabIndex",Zp],_tabindex:[2,"tabindex","_tabindex",Zp]}})}return n})(),Xy=(()=>{class n extends bd{constructor(){super(),this._rippleLoader.configureRipple(this._elementRef.nativeElement,{centered:!0})}static \u0275fac=function(t){return new(t||n)};static \u0275cmp=j({type:n,selectors:[["button","mat-icon-button",""],["a","mat-icon-button",""],["button","matIconButton",""],["a","matIconButton",""]],hostAttrs:[1,"mdc-icon-button","mat-mdc-icon-button"],exportAs:["matButton","matAnchor"],features:[$],attrs:$y,ngContentSelectors:Ky,decls:4,vars:0,consts:[[1,"mat-mdc-button-persistent-ripple","mdc-icon-button__ripple"],[1,"mat-focus-indicator"],[1,"mat-mdc-button-touch-target"]],template:function(t,r){t&1&&(re(),ct(0,"span",0),U(1),ct(2,"span",1)(3,"span",2))},styles:[`.mat-mdc-icon-button {
  -webkit-user-select: none;
  user-select: none;
  display: inline-block;
  position: relative;
  box-sizing: border-box;
  border: none;
  outline: none;
  background-color: transparent;
  fill: currentColor;
  text-decoration: none;
  cursor: pointer;
  z-index: 0;
  overflow: visible;
  border-radius: var(--mat-icon-button-container-shape, var(--mat-sys-corner-full, 50%));
  flex-shrink: 0;
  text-align: center;
  width: var(--mat-icon-button-state-layer-size, 40px);
  height: var(--mat-icon-button-state-layer-size, 40px);
  padding: calc(calc(var(--mat-icon-button-state-layer-size, 40px) - var(--mat-icon-button-icon-size, 24px)) / 2);
  font-size: var(--mat-icon-button-icon-size, 24px);
  color: var(--mat-icon-button-icon-color, var(--mat-sys-on-surface-variant));
  -webkit-tap-highlight-color: transparent;
}
.mat-mdc-icon-button .mat-mdc-button-ripple,
.mat-mdc-icon-button .mat-mdc-button-persistent-ripple,
.mat-mdc-icon-button .mat-mdc-button-persistent-ripple::before {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
  border-radius: inherit;
}
.mat-mdc-icon-button .mat-mdc-button-ripple {
  overflow: hidden;
}
.mat-mdc-icon-button .mat-mdc-button-persistent-ripple::before {
  content: "";
  opacity: 0;
}
.mat-mdc-icon-button .mdc-button__label,
.mat-mdc-icon-button .mat-icon {
  z-index: 1;
  position: relative;
}
.mat-mdc-icon-button .mat-focus-indicator {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  border-radius: inherit;
}
.mat-mdc-icon-button:focus-visible > .mat-focus-indicator::before {
  content: "";
  border-radius: inherit;
}
.mat-mdc-icon-button .mat-ripple-element {
  background-color: var(--mat-icon-button-ripple-color, color-mix(in srgb, var(--mat-sys-on-surface-variant) calc(var(--mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-icon-button .mat-mdc-button-persistent-ripple::before {
  background-color: var(--mat-icon-button-state-layer-color, var(--mat-sys-on-surface-variant));
}
.mat-mdc-icon-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--mat-icon-button-disabled-state-layer-color, var(--mat-sys-on-surface-variant));
}
.mat-mdc-icon-button:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-icon-button-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity));
}
.mat-mdc-icon-button.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-icon-button.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-icon-button.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-icon-button-focus-state-layer-opacity, var(--mat-sys-focus-state-layer-opacity));
}
.mat-mdc-icon-button:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-icon-button-pressed-state-layer-opacity, var(--mat-sys-pressed-state-layer-opacity));
}
.mat-mdc-icon-button .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--mat-icon-button-touch-target-size, 48px);
  display: var(--mat-icon-button-touch-target-display, block);
  left: 50%;
  width: var(--mat-icon-button-touch-target-size, 48px);
  transform: translate(-50%, -50%);
}
.mat-mdc-icon-button._mat-animation-noopable {
  transition: none !important;
  animation: none !important;
}
.mat-mdc-icon-button[disabled], .mat-mdc-icon-button.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--mat-icon-button-disabled-icon-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}
.mat-mdc-icon-button.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}
.mat-mdc-icon-button img,
.mat-mdc-icon-button svg {
  width: var(--mat-icon-button-icon-size, 24px);
  height: var(--mat-icon-button-icon-size, 24px);
  vertical-align: baseline;
}
.mat-mdc-icon-button .mat-mdc-button-persistent-ripple {
  border-radius: var(--mat-icon-button-container-shape, var(--mat-sys-corner-full, 50%));
}
.mat-mdc-icon-button[hidden] {
  display: none;
}
.mat-mdc-icon-button.mat-unthemed:not(.mdc-ripple-upgraded):focus::before, .mat-mdc-icon-button.mat-primary:not(.mdc-ripple-upgraded):focus::before, .mat-mdc-icon-button.mat-accent:not(.mdc-ripple-upgraded):focus::before, .mat-mdc-icon-button.mat-warn:not(.mdc-ripple-upgraded):focus::before {
  background: transparent;
  opacity: 1;
}
`,`@media (forced-colors: active) {
  .mat-mdc-button:not(.mdc-button--outlined),
  .mat-mdc-unelevated-button:not(.mdc-button--outlined),
  .mat-mdc-raised-button:not(.mdc-button--outlined),
  .mat-mdc-outlined-button:not(.mdc-button--outlined),
  .mat-mdc-button-base.mat-tonal-button,
  .mat-mdc-icon-button.mat-mdc-icon-button,
  .mat-mdc-outlined-button .mdc-button__ripple {
    outline: solid 1px;
  }
}
`],encapsulation:2,changeDetection:0})}return n})();var Zy=new k("cdk-dir-doc",{providedIn:"root",factory:()=>d(de)}),Jy=/^(ar|ckb|dv|he|iw|fa|nqo|ps|sd|ug|ur|yi|.*[-_](Adlm|Arab|Hebr|Nkoo|Rohg|Thaa))(?!.*[-_](Latn|Cyrl)($|-|_))($|-|_)/i;function Jp(n){let i=n?.toLowerCase()||"";return i==="auto"&&typeof navigator<"u"&&navigator?.language?Jy.test(navigator.language)?"rtl":"ltr":i==="rtl"?"rtl":"ltr"}var Oe=(()=>{class n{get value(){return this.valueSignal()}valueSignal=Se("ltr");change=new q;constructor(){let e=d(Zy,{optional:!0});if(e){let t=e.body?e.body.dir:null,r=e.documentElement?e.documentElement.dir:null;this.valueSignal.set(Jp(t||r||"ltr"))}}ngOnDestroy(){this.change.complete()}static \u0275fac=function(t){return new(t||n)};static \u0275prov=Q({token:n,factory:n.\u0275fac,providedIn:"root"})}return n})();var J=(()=>{class n{static \u0275fac=function(t){return new(t||n)};static \u0275mod=L({type:n});static \u0275inj=N({})}return n})();var xi=(()=>{class n{static \u0275fac=function(t){return new(t||n)};static \u0275mod=L({type:n});static \u0275inj=N({imports:[J]})}return n})();var e0=["matButton",""],t0=[[["",8,"material-icons",3,"iconPositionEnd",""],["mat-icon",3,"iconPositionEnd",""],["","matButtonIcon","",3,"iconPositionEnd",""]],"*",[["","iconPositionEnd","",8,"material-icons"],["mat-icon","iconPositionEnd",""],["","matButtonIcon","","iconPositionEnd",""]]],n0=[".material-icons:not([iconPositionEnd]), mat-icon:not([iconPositionEnd]), [matButtonIcon]:not([iconPositionEnd])","*",".material-icons[iconPositionEnd], mat-icon[iconPositionEnd], [matButtonIcon][iconPositionEnd]"];var ef=new Map([["text",["mat-mdc-button"]],["filled",["mdc-button--unelevated","mat-mdc-unelevated-button"]],["elevated",["mdc-button--raised","mat-mdc-raised-button"]],["outlined",["mdc-button--outlined","mat-mdc-outlined-button"]],["tonal",["mat-tonal-button"]]]),ML=(()=>{class n extends bd{get appearance(){return this._appearance}set appearance(e){this.setAppearance(e||this._config?.defaultAppearance||"text")}_appearance=null;constructor(){super();let e=i0(this._elementRef.nativeElement);e&&this.setAppearance(e)}setAppearance(e){if(e===this._appearance)return;let t=this._elementRef.nativeElement.classList,r=this._appearance?ef.get(this._appearance):null,o=ef.get(e);r&&t.remove(...r),t.add(...o),this._appearance=e}static \u0275fac=function(t){return new(t||n)};static \u0275cmp=j({type:n,selectors:[["button","matButton",""],["a","matButton",""],["button","mat-button",""],["button","mat-raised-button",""],["button","mat-flat-button",""],["button","mat-stroked-button",""],["a","mat-button",""],["a","mat-raised-button",""],["a","mat-flat-button",""],["a","mat-stroked-button",""]],hostAttrs:[1,"mdc-button"],inputs:{appearance:[0,"matButton","appearance"]},exportAs:["matButton","matAnchor"],features:[$],attrs:e0,ngContentSelectors:n0,decls:7,vars:4,consts:[[1,"mat-mdc-button-persistent-ripple"],[1,"mdc-button__label"],[1,"mat-focus-indicator"],[1,"mat-mdc-button-touch-target"]],template:function(t,r){t&1&&(re(t0),ct(0,"span",0),U(1),Ne(2,"span",1),U(3,1),We(),U(4,2),ct(5,"span",2)(6,"span",3)),t&2&&B("mdc-button__ripple",!r._isFab)("mdc-fab__ripple",r._isFab)},styles:[`.mat-mdc-button-base {
  text-decoration: none;
}
.mat-mdc-button-base .mat-icon {
  min-height: fit-content;
  flex-shrink: 0;
}
@media (hover: none) {
  .mat-mdc-button-base:hover > span.mat-mdc-button-persistent-ripple::before {
    opacity: 0;
  }
}

.mdc-button {
  -webkit-user-select: none;
  user-select: none;
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  min-width: 64px;
  border: none;
  outline: none;
  line-height: inherit;
  -webkit-appearance: none;
  overflow: visible;
  vertical-align: middle;
  background: transparent;
  padding: 0 8px;
}
.mdc-button::-moz-focus-inner {
  padding: 0;
  border: 0;
}
.mdc-button:active {
  outline: none;
}
.mdc-button:hover {
  cursor: pointer;
}
.mdc-button:disabled {
  cursor: default;
  pointer-events: none;
}
.mdc-button[hidden] {
  display: none;
}
.mdc-button .mdc-button__label {
  position: relative;
}

.mat-mdc-button {
  padding: 0 var(--mat-button-text-horizontal-padding, 12px);
  height: var(--mat-button-text-container-height, 40px);
  font-family: var(--mat-button-text-label-text-font, var(--mat-sys-label-large-font));
  font-size: var(--mat-button-text-label-text-size, var(--mat-sys-label-large-size));
  letter-spacing: var(--mat-button-text-label-text-tracking, var(--mat-sys-label-large-tracking));
  text-transform: var(--mat-button-text-label-text-transform);
  font-weight: var(--mat-button-text-label-text-weight, var(--mat-sys-label-large-weight));
}
.mat-mdc-button, .mat-mdc-button .mdc-button__ripple {
  border-radius: var(--mat-button-text-container-shape, var(--mat-sys-corner-full));
}
.mat-mdc-button:not(:disabled) {
  color: var(--mat-button-text-label-text-color, var(--mat-sys-primary));
}
.mat-mdc-button[disabled], .mat-mdc-button.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--mat-button-text-disabled-label-text-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}
.mat-mdc-button.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}
.mat-mdc-button:has(.material-icons, mat-icon, [matButtonIcon]) {
  padding: 0 var(--mat-button-text-with-icon-horizontal-padding, 16px);
}
.mat-mdc-button > .mat-icon {
  margin-right: var(--mat-button-text-icon-spacing, 8px);
  margin-left: var(--mat-button-text-icon-offset, -4px);
}
[dir=rtl] .mat-mdc-button > .mat-icon {
  margin-right: var(--mat-button-text-icon-offset, -4px);
  margin-left: var(--mat-button-text-icon-spacing, 8px);
}
.mat-mdc-button .mdc-button__label + .mat-icon {
  margin-right: var(--mat-button-text-icon-offset, -4px);
  margin-left: var(--mat-button-text-icon-spacing, 8px);
}
[dir=rtl] .mat-mdc-button .mdc-button__label + .mat-icon {
  margin-right: var(--mat-button-text-icon-spacing, 8px);
  margin-left: var(--mat-button-text-icon-offset, -4px);
}
.mat-mdc-button .mat-ripple-element {
  background-color: var(--mat-button-text-ripple-color, color-mix(in srgb, var(--mat-sys-primary) calc(var(--mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-button .mat-mdc-button-persistent-ripple::before {
  background-color: var(--mat-button-text-state-layer-color, var(--mat-sys-primary));
}
.mat-mdc-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--mat-button-text-disabled-state-layer-color, var(--mat-sys-on-surface-variant));
}
.mat-mdc-button:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-button-text-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity));
}
.mat-mdc-button.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-button.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-button.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-button-text-focus-state-layer-opacity, var(--mat-sys-focus-state-layer-opacity));
}
.mat-mdc-button:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-button-text-pressed-state-layer-opacity, var(--mat-sys-pressed-state-layer-opacity));
}
.mat-mdc-button .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--mat-button-text-touch-target-size, 48px);
  display: var(--mat-button-text-touch-target-display, block);
  left: 0;
  right: 0;
  transform: translateY(-50%);
}

.mat-mdc-unelevated-button {
  transition: box-shadow 280ms cubic-bezier(0.4, 0, 0.2, 1);
  height: var(--mat-button-filled-container-height, 40px);
  font-family: var(--mat-button-filled-label-text-font, var(--mat-sys-label-large-font));
  font-size: var(--mat-button-filled-label-text-size, var(--mat-sys-label-large-size));
  letter-spacing: var(--mat-button-filled-label-text-tracking, var(--mat-sys-label-large-tracking));
  text-transform: var(--mat-button-filled-label-text-transform);
  font-weight: var(--mat-button-filled-label-text-weight, var(--mat-sys-label-large-weight));
  padding: 0 var(--mat-button-filled-horizontal-padding, 24px);
}
.mat-mdc-unelevated-button > .mat-icon {
  margin-right: var(--mat-button-filled-icon-spacing, 8px);
  margin-left: var(--mat-button-filled-icon-offset, -8px);
}
[dir=rtl] .mat-mdc-unelevated-button > .mat-icon {
  margin-right: var(--mat-button-filled-icon-offset, -8px);
  margin-left: var(--mat-button-filled-icon-spacing, 8px);
}
.mat-mdc-unelevated-button .mdc-button__label + .mat-icon {
  margin-right: var(--mat-button-filled-icon-offset, -8px);
  margin-left: var(--mat-button-filled-icon-spacing, 8px);
}
[dir=rtl] .mat-mdc-unelevated-button .mdc-button__label + .mat-icon {
  margin-right: var(--mat-button-filled-icon-spacing, 8px);
  margin-left: var(--mat-button-filled-icon-offset, -8px);
}
.mat-mdc-unelevated-button .mat-ripple-element {
  background-color: var(--mat-button-filled-ripple-color, color-mix(in srgb, var(--mat-sys-on-primary) calc(var(--mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-unelevated-button .mat-mdc-button-persistent-ripple::before {
  background-color: var(--mat-button-filled-state-layer-color, var(--mat-sys-on-primary));
}
.mat-mdc-unelevated-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--mat-button-filled-disabled-state-layer-color, var(--mat-sys-on-surface-variant));
}
.mat-mdc-unelevated-button:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-button-filled-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity));
}
.mat-mdc-unelevated-button.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-unelevated-button.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-unelevated-button.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-button-filled-focus-state-layer-opacity, var(--mat-sys-focus-state-layer-opacity));
}
.mat-mdc-unelevated-button:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-button-filled-pressed-state-layer-opacity, var(--mat-sys-pressed-state-layer-opacity));
}
.mat-mdc-unelevated-button .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--mat-button-filled-touch-target-size, 48px);
  display: var(--mat-button-filled-touch-target-display, block);
  left: 0;
  right: 0;
  transform: translateY(-50%);
}
.mat-mdc-unelevated-button:not(:disabled) {
  color: var(--mat-button-filled-label-text-color, var(--mat-sys-on-primary));
  background-color: var(--mat-button-filled-container-color, var(--mat-sys-primary));
}
.mat-mdc-unelevated-button, .mat-mdc-unelevated-button .mdc-button__ripple {
  border-radius: var(--mat-button-filled-container-shape, var(--mat-sys-corner-full));
}
.mat-mdc-unelevated-button[disabled], .mat-mdc-unelevated-button.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--mat-button-filled-disabled-label-text-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
  background-color: var(--mat-button-filled-disabled-container-color, color-mix(in srgb, var(--mat-sys-on-surface) 12%, transparent));
}
.mat-mdc-unelevated-button.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}

.mat-mdc-raised-button {
  transition: box-shadow 280ms cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: var(--mat-button-protected-container-elevation-shadow, var(--mat-sys-level1));
  height: var(--mat-button-protected-container-height, 40px);
  font-family: var(--mat-button-protected-label-text-font, var(--mat-sys-label-large-font));
  font-size: var(--mat-button-protected-label-text-size, var(--mat-sys-label-large-size));
  letter-spacing: var(--mat-button-protected-label-text-tracking, var(--mat-sys-label-large-tracking));
  text-transform: var(--mat-button-protected-label-text-transform);
  font-weight: var(--mat-button-protected-label-text-weight, var(--mat-sys-label-large-weight));
  padding: 0 var(--mat-button-protected-horizontal-padding, 24px);
}
.mat-mdc-raised-button > .mat-icon {
  margin-right: var(--mat-button-protected-icon-spacing, 8px);
  margin-left: var(--mat-button-protected-icon-offset, -8px);
}
[dir=rtl] .mat-mdc-raised-button > .mat-icon {
  margin-right: var(--mat-button-protected-icon-offset, -8px);
  margin-left: var(--mat-button-protected-icon-spacing, 8px);
}
.mat-mdc-raised-button .mdc-button__label + .mat-icon {
  margin-right: var(--mat-button-protected-icon-offset, -8px);
  margin-left: var(--mat-button-protected-icon-spacing, 8px);
}
[dir=rtl] .mat-mdc-raised-button .mdc-button__label + .mat-icon {
  margin-right: var(--mat-button-protected-icon-spacing, 8px);
  margin-left: var(--mat-button-protected-icon-offset, -8px);
}
.mat-mdc-raised-button .mat-ripple-element {
  background-color: var(--mat-button-protected-ripple-color, color-mix(in srgb, var(--mat-sys-primary) calc(var(--mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-raised-button .mat-mdc-button-persistent-ripple::before {
  background-color: var(--mat-button-protected-state-layer-color, var(--mat-sys-primary));
}
.mat-mdc-raised-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--mat-button-protected-disabled-state-layer-color, var(--mat-sys-on-surface-variant));
}
.mat-mdc-raised-button:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-button-protected-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity));
}
.mat-mdc-raised-button.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-raised-button.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-raised-button.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-button-protected-focus-state-layer-opacity, var(--mat-sys-focus-state-layer-opacity));
}
.mat-mdc-raised-button:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-button-protected-pressed-state-layer-opacity, var(--mat-sys-pressed-state-layer-opacity));
}
.mat-mdc-raised-button .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--mat-button-protected-touch-target-size, 48px);
  display: var(--mat-button-protected-touch-target-display, block);
  left: 0;
  right: 0;
  transform: translateY(-50%);
}
.mat-mdc-raised-button:not(:disabled) {
  color: var(--mat-button-protected-label-text-color, var(--mat-sys-primary));
  background-color: var(--mat-button-protected-container-color, var(--mat-sys-surface));
}
.mat-mdc-raised-button, .mat-mdc-raised-button .mdc-button__ripple {
  border-radius: var(--mat-button-protected-container-shape, var(--mat-sys-corner-full));
}
@media (hover: hover) {
  .mat-mdc-raised-button:hover {
    box-shadow: var(--mat-button-protected-hover-container-elevation-shadow, var(--mat-sys-level2));
  }
}
.mat-mdc-raised-button:focus {
  box-shadow: var(--mat-button-protected-focus-container-elevation-shadow, var(--mat-sys-level1));
}
.mat-mdc-raised-button:active, .mat-mdc-raised-button:focus:active {
  box-shadow: var(--mat-button-protected-pressed-container-elevation-shadow, var(--mat-sys-level1));
}
.mat-mdc-raised-button[disabled], .mat-mdc-raised-button.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--mat-button-protected-disabled-label-text-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
  background-color: var(--mat-button-protected-disabled-container-color, color-mix(in srgb, var(--mat-sys-on-surface) 12%, transparent));
}
.mat-mdc-raised-button[disabled].mat-mdc-button-disabled, .mat-mdc-raised-button.mat-mdc-button-disabled.mat-mdc-button-disabled {
  box-shadow: var(--mat-button-protected-disabled-container-elevation-shadow, var(--mat-sys-level0));
}
.mat-mdc-raised-button.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}

.mat-mdc-outlined-button {
  border-style: solid;
  transition: border 280ms cubic-bezier(0.4, 0, 0.2, 1);
  height: var(--mat-button-outlined-container-height, 40px);
  font-family: var(--mat-button-outlined-label-text-font, var(--mat-sys-label-large-font));
  font-size: var(--mat-button-outlined-label-text-size, var(--mat-sys-label-large-size));
  letter-spacing: var(--mat-button-outlined-label-text-tracking, var(--mat-sys-label-large-tracking));
  text-transform: var(--mat-button-outlined-label-text-transform);
  font-weight: var(--mat-button-outlined-label-text-weight, var(--mat-sys-label-large-weight));
  border-radius: var(--mat-button-outlined-container-shape, var(--mat-sys-corner-full));
  border-width: var(--mat-button-outlined-outline-width, 1px);
  padding: 0 var(--mat-button-outlined-horizontal-padding, 24px);
}
.mat-mdc-outlined-button > .mat-icon {
  margin-right: var(--mat-button-outlined-icon-spacing, 8px);
  margin-left: var(--mat-button-outlined-icon-offset, -8px);
}
[dir=rtl] .mat-mdc-outlined-button > .mat-icon {
  margin-right: var(--mat-button-outlined-icon-offset, -8px);
  margin-left: var(--mat-button-outlined-icon-spacing, 8px);
}
.mat-mdc-outlined-button .mdc-button__label + .mat-icon {
  margin-right: var(--mat-button-outlined-icon-offset, -8px);
  margin-left: var(--mat-button-outlined-icon-spacing, 8px);
}
[dir=rtl] .mat-mdc-outlined-button .mdc-button__label + .mat-icon {
  margin-right: var(--mat-button-outlined-icon-spacing, 8px);
  margin-left: var(--mat-button-outlined-icon-offset, -8px);
}
.mat-mdc-outlined-button .mat-ripple-element {
  background-color: var(--mat-button-outlined-ripple-color, color-mix(in srgb, var(--mat-sys-primary) calc(var(--mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-outlined-button .mat-mdc-button-persistent-ripple::before {
  background-color: var(--mat-button-outlined-state-layer-color, var(--mat-sys-primary));
}
.mat-mdc-outlined-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--mat-button-outlined-disabled-state-layer-color, var(--mat-sys-on-surface-variant));
}
.mat-mdc-outlined-button:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-button-outlined-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity));
}
.mat-mdc-outlined-button.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-outlined-button.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-outlined-button.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-button-outlined-focus-state-layer-opacity, var(--mat-sys-focus-state-layer-opacity));
}
.mat-mdc-outlined-button:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-button-outlined-pressed-state-layer-opacity, var(--mat-sys-pressed-state-layer-opacity));
}
.mat-mdc-outlined-button .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--mat-button-outlined-touch-target-size, 48px);
  display: var(--mat-button-outlined-touch-target-display, block);
  left: 0;
  right: 0;
  transform: translateY(-50%);
}
.mat-mdc-outlined-button:not(:disabled) {
  color: var(--mat-button-outlined-label-text-color, var(--mat-sys-primary));
  border-color: var(--mat-button-outlined-outline-color, var(--mat-sys-outline));
}
.mat-mdc-outlined-button[disabled], .mat-mdc-outlined-button.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--mat-button-outlined-disabled-label-text-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
  border-color: var(--mat-button-outlined-disabled-outline-color, color-mix(in srgb, var(--mat-sys-on-surface) 12%, transparent));
}
.mat-mdc-outlined-button.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}

.mat-tonal-button {
  transition: box-shadow 280ms cubic-bezier(0.4, 0, 0.2, 1);
  height: var(--mat-button-tonal-container-height, 40px);
  font-family: var(--mat-button-tonal-label-text-font, var(--mat-sys-label-large-font));
  font-size: var(--mat-button-tonal-label-text-size, var(--mat-sys-label-large-size));
  letter-spacing: var(--mat-button-tonal-label-text-tracking, var(--mat-sys-label-large-tracking));
  text-transform: var(--mat-button-tonal-label-text-transform);
  font-weight: var(--mat-button-tonal-label-text-weight, var(--mat-sys-label-large-weight));
  padding: 0 var(--mat-button-tonal-horizontal-padding, 24px);
}
.mat-tonal-button:not(:disabled) {
  color: var(--mat-button-tonal-label-text-color, var(--mat-sys-on-secondary-container));
  background-color: var(--mat-button-tonal-container-color, var(--mat-sys-secondary-container));
}
.mat-tonal-button, .mat-tonal-button .mdc-button__ripple {
  border-radius: var(--mat-button-tonal-container-shape, var(--mat-sys-corner-full));
}
.mat-tonal-button[disabled], .mat-tonal-button.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--mat-button-tonal-disabled-label-text-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
  background-color: var(--mat-button-tonal-disabled-container-color, color-mix(in srgb, var(--mat-sys-on-surface) 12%, transparent));
}
.mat-tonal-button.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}
.mat-tonal-button > .mat-icon {
  margin-right: var(--mat-button-tonal-icon-spacing, 8px);
  margin-left: var(--mat-button-tonal-icon-offset, -8px);
}
[dir=rtl] .mat-tonal-button > .mat-icon {
  margin-right: var(--mat-button-tonal-icon-offset, -8px);
  margin-left: var(--mat-button-tonal-icon-spacing, 8px);
}
.mat-tonal-button .mdc-button__label + .mat-icon {
  margin-right: var(--mat-button-tonal-icon-offset, -8px);
  margin-left: var(--mat-button-tonal-icon-spacing, 8px);
}
[dir=rtl] .mat-tonal-button .mdc-button__label + .mat-icon {
  margin-right: var(--mat-button-tonal-icon-spacing, 8px);
  margin-left: var(--mat-button-tonal-icon-offset, -8px);
}
.mat-tonal-button .mat-ripple-element {
  background-color: var(--mat-button-tonal-ripple-color, color-mix(in srgb, var(--mat-sys-on-secondary-container) calc(var(--mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-tonal-button .mat-mdc-button-persistent-ripple::before {
  background-color: var(--mat-button-tonal-state-layer-color, var(--mat-sys-on-secondary-container));
}
.mat-tonal-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--mat-button-tonal-disabled-state-layer-color, var(--mat-sys-on-surface-variant));
}
.mat-tonal-button:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-button-tonal-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity));
}
.mat-tonal-button.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-tonal-button.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-tonal-button.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-button-tonal-focus-state-layer-opacity, var(--mat-sys-focus-state-layer-opacity));
}
.mat-tonal-button:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-button-tonal-pressed-state-layer-opacity, var(--mat-sys-pressed-state-layer-opacity));
}
.mat-tonal-button .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--mat-button-tonal-touch-target-size, 48px);
  display: var(--mat-button-tonal-touch-target-display, block);
  left: 0;
  right: 0;
  transform: translateY(-50%);
}

.mat-mdc-button,
.mat-mdc-unelevated-button,
.mat-mdc-raised-button,
.mat-mdc-outlined-button,
.mat-tonal-button {
  -webkit-tap-highlight-color: transparent;
}
.mat-mdc-button .mat-mdc-button-ripple,
.mat-mdc-button .mat-mdc-button-persistent-ripple,
.mat-mdc-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-unelevated-button .mat-mdc-button-ripple,
.mat-mdc-unelevated-button .mat-mdc-button-persistent-ripple,
.mat-mdc-unelevated-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-raised-button .mat-mdc-button-ripple,
.mat-mdc-raised-button .mat-mdc-button-persistent-ripple,
.mat-mdc-raised-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-outlined-button .mat-mdc-button-ripple,
.mat-mdc-outlined-button .mat-mdc-button-persistent-ripple,
.mat-mdc-outlined-button .mat-mdc-button-persistent-ripple::before,
.mat-tonal-button .mat-mdc-button-ripple,
.mat-tonal-button .mat-mdc-button-persistent-ripple,
.mat-tonal-button .mat-mdc-button-persistent-ripple::before {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
  border-radius: inherit;
}
.mat-mdc-button .mat-mdc-button-ripple,
.mat-mdc-unelevated-button .mat-mdc-button-ripple,
.mat-mdc-raised-button .mat-mdc-button-ripple,
.mat-mdc-outlined-button .mat-mdc-button-ripple,
.mat-tonal-button .mat-mdc-button-ripple {
  overflow: hidden;
}
.mat-mdc-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-unelevated-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-raised-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-outlined-button .mat-mdc-button-persistent-ripple::before,
.mat-tonal-button .mat-mdc-button-persistent-ripple::before {
  content: "";
  opacity: 0;
}
.mat-mdc-button .mdc-button__label,
.mat-mdc-button .mat-icon,
.mat-mdc-unelevated-button .mdc-button__label,
.mat-mdc-unelevated-button .mat-icon,
.mat-mdc-raised-button .mdc-button__label,
.mat-mdc-raised-button .mat-icon,
.mat-mdc-outlined-button .mdc-button__label,
.mat-mdc-outlined-button .mat-icon,
.mat-tonal-button .mdc-button__label,
.mat-tonal-button .mat-icon {
  z-index: 1;
  position: relative;
}
.mat-mdc-button .mat-focus-indicator,
.mat-mdc-unelevated-button .mat-focus-indicator,
.mat-mdc-raised-button .mat-focus-indicator,
.mat-mdc-outlined-button .mat-focus-indicator,
.mat-tonal-button .mat-focus-indicator {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  border-radius: inherit;
}
.mat-mdc-button:focus-visible > .mat-focus-indicator::before,
.mat-mdc-unelevated-button:focus-visible > .mat-focus-indicator::before,
.mat-mdc-raised-button:focus-visible > .mat-focus-indicator::before,
.mat-mdc-outlined-button:focus-visible > .mat-focus-indicator::before,
.mat-tonal-button:focus-visible > .mat-focus-indicator::before {
  content: "";
  border-radius: inherit;
}
.mat-mdc-button._mat-animation-noopable,
.mat-mdc-unelevated-button._mat-animation-noopable,
.mat-mdc-raised-button._mat-animation-noopable,
.mat-mdc-outlined-button._mat-animation-noopable,
.mat-tonal-button._mat-animation-noopable {
  transition: none !important;
  animation: none !important;
}
.mat-mdc-button > .mat-icon,
.mat-mdc-unelevated-button > .mat-icon,
.mat-mdc-raised-button > .mat-icon,
.mat-mdc-outlined-button > .mat-icon,
.mat-tonal-button > .mat-icon {
  display: inline-block;
  position: relative;
  vertical-align: top;
  font-size: 1.125rem;
  height: 1.125rem;
  width: 1.125rem;
}

.mat-mdc-outlined-button .mat-mdc-button-ripple,
.mat-mdc-outlined-button .mdc-button__ripple {
  top: -1px;
  left: -1px;
  bottom: -1px;
  right: -1px;
}

.mat-mdc-unelevated-button .mat-focus-indicator::before,
.mat-tonal-button .mat-focus-indicator::before,
.mat-mdc-raised-button .mat-focus-indicator::before {
  margin: calc(calc(var(--mat-focus-indicator-border-width, 3px) + 2px) * -1);
}

.mat-mdc-outlined-button .mat-focus-indicator::before {
  margin: calc(calc(var(--mat-focus-indicator-border-width, 3px) + 3px) * -1);
}
`,`@media (forced-colors: active) {
  .mat-mdc-button:not(.mdc-button--outlined),
  .mat-mdc-unelevated-button:not(.mdc-button--outlined),
  .mat-mdc-raised-button:not(.mdc-button--outlined),
  .mat-mdc-outlined-button:not(.mdc-button--outlined),
  .mat-mdc-button-base.mat-tonal-button,
  .mat-mdc-icon-button.mat-mdc-icon-button,
  .mat-mdc-outlined-button .mdc-button__ripple {
    outline: solid 1px;
  }
}
`],encapsulation:2,changeDetection:0})}return n})();function i0(n){return n.hasAttribute("mat-raised-button")?"elevated":n.hasAttribute("mat-stroked-button")?"outlined":n.hasAttribute("mat-flat-button")?"filled":n.hasAttribute("mat-button")?"text":null}var tf=(()=>{class n{static \u0275fac=function(t){return new(t||n)};static \u0275mod=L({type:n});static \u0275inj=N({imports:[xi,J]})}return n})();function nf(n){if(n.data===void 0)throw new Error("GraphQL response contained no data");return n.data}var r0=He`
  fragment QueueJob on QueueJob {
    id
    queue
    status
    payload
    priority
    retries
    maxRetries
    runAfter
    ranAt
    error
    createdAt
  }
`,o0=He`
  fragment QueueJobsQueryResult on QueueJobsQueryResult {
    items {
      ...QueueJob
    }
    totalCount
    hasNextPage
    aggregations {
      queue {
        value
        label
        count
      }
      status {
        value
        label
        count
      }
    }
  }
  ${r0}
`,a0=He`
  fragment Torrent on Torrent {
    infoHash
    name
    size
    filesStatus
    filesCount
    hasFilesInfo
    singleFile
    fileType
    sources {
      key
      name
    }
    seeders
    leechers
    tagNames
    magnetUri
    createdAt
    updatedAt
  }
`,s0=He`
  fragment Content on Content {
    type
    source
    id
    metadataSource {
      key
      name
    }
    title
    releaseDate
    releaseYear
    overview
    runtime
    voteAverage
    voteCount
    originalLanguage {
      id
      name
    }
    attributes {
      metadataSource {
        key
        name
      }
      source
      key
      value
      createdAt
      updatedAt
    }
    collections {
      metadataSource {
        key
        name
      }
      type
      source
      id
      name
      createdAt
      updatedAt
    }
    externalLinks {
      metadataSource {
        key
        name
      }
      url
    }
    createdAt
    updatedAt
  }
`,l0=He`
  fragment TorrentContent on TorrentContent {
    id
    infoHash
    contentType
    title
    torrent {
      ...Torrent
    }
    content {
      ...Content
    }
    languages {
      id
      name
    }
    episodes {
      label
      seasons {
        season
        episodes
      }
    }
    video3d
    videoCodec
    videoModifier
    videoResolution
    videoSource
    seeders
    leechers
    publishedAt
    createdAt
    updatedAt
  }
  ${a0}
  ${s0}
`,c0=He`
  fragment TorrentContentSearchResult on TorrentContentSearchResult {
    items {
      ...TorrentContent
    }
    totalCount
    totalCountIsEstimate
    hasNextPage
    aggregations {
      contentType {
        value
        label
        count
        isEstimate
      }
      torrentSource {
        value
        label
        count
        isEstimate
      }
      torrentTag {
        value
        label
        count
        isEstimate
      }
      torrentFileType {
        value
        label
        count
        isEstimate
      }
      language {
        value
        label
        count
        isEstimate
      }
      genre {
        value
        label
        count
        isEstimate
      }
      releaseYear {
        value
        label
        count
        isEstimate
      }
      videoResolution {
        value
        label
        count
        isEstimate
      }
      videoSource {
        value
        label
        count
        isEstimate
      }
    }
  }
  ${l0}
`,d0=He`
  fragment TorrentFile on TorrentFile {
    infoHash
    index
    path
    size
    fileType
    createdAt
    updatedAt
  }
`,m0=He`
  fragment TorrentFilesQueryResult on TorrentFilesQueryResult {
    items {
      ...TorrentFile
    }
    totalCount
    hasNextPage
  }
  ${d0}
`,OL=He`
  mutation QueueEnqueueReprocessTorrentsBatch(
    $input: QueueEnqueueReprocessTorrentsBatchInput!
  ) {
    queue {
      enqueueReprocessTorrentsBatch(input: $input)
    }
  }
`;var FL=He`
  mutation QueuePurgeJobs($input: QueuePurgeJobsInput!) {
    queue {
      purgeJobs(input: $input)
    }
  }
`;var rf=He`
  mutation TorrentDelete($infoHashes: [Hash20!]!) {
    torrent {
      delete(infoHashes: $infoHashes)
    }
  }
`;var of=He`
  mutation TorrentDeleteTags($infoHashes: [Hash20!], $tagNames: [String!]) {
    torrent {
      deleteTags(infoHashes: $infoHashes, tagNames: $tagNames)
    }
  }
`;var af=He`
  mutation TorrentPutTags($infoHashes: [Hash20!]!, $tagNames: [String!]!) {
    torrent {
      putTags(infoHashes: $infoHashes, tagNames: $tagNames)
    }
  }
`;var PL=He`
  mutation TorrentReprocess($input: TorrentReprocessInput!) {
    torrent {
      reprocess(input: $input)
    }
  }
`;var sf=He`
  mutation TorrentSetTags($infoHashes: [Hash20!]!, $tagNames: [String!]!) {
    torrent {
      setTags(infoHashes: $infoHashes, tagNames: $tagNames)
    }
  }
`;var NL=He`
  query HealthCheck {
    health {
      status
      checks {
        key
        status
        timestamp
        error
      }
    }
    workers {
      listAll {
        workers {
          key
          started
        }
      }
    }
  }
`;var LL=He`
  query QueueJobs($input: QueueJobsQueryInput!) {
    queue {
      jobs(input: $input) {
        ...QueueJobsQueryResult
      }
    }
  }
  ${o0}
`;var VL=He`
  query QueueMetrics($input: QueueMetricsQueryInput!) {
    queue {
      metrics(input: $input) {
        buckets {
          queue
          status
          createdAtBucket
          ranAtBucket
          count
          latency
        }
      }
    }
  }
`;var BL=He`
  query TorrentContentSearch($input: TorrentContentSearchQueryInput!) {
    torrentContent {
      search(input: $input) {
        ...TorrentContentSearchResult
      }
    }
  }
  ${c0}
`;var jL=He`
  query TorrentFiles($input: TorrentFilesQueryInput!) {
    torrent {
      files(input: $input) {
        ...TorrentFilesQueryResult
      }
    }
  }
  ${m0}
`;var zL=He`
  query TorrentMetrics($input: TorrentMetricsQueryInput!) {
    torrent {
      metrics(input: $input) {
        buckets {
          source
          updated
          bucket
          count
        }
      }
      listSources {
        sources {
          key
          name
        }
      }
    }
  }
`;var u0=He`
  query TorrentSources {
    torrent {
      listSources {
        sources {
          key
          name
        }
      }
    }
  }
`,HL=(()=>{class n extends Vh{constructor(e){super(e),this.document=u0}static{this.\u0275fac=function(t){return new(t||n)(qe(Ar))}}static{this.\u0275prov=Q({token:n,factory:n.\u0275fac,providedIn:"root"})}}return n})(),lf=He`
  query TorrentSuggestTags($input: SuggestTagsQueryInput!) {
    torrent {
      suggestTags(input: $input) {
        suggestions {
          name
          count
        }
      }
    }
  }
`;var UL=He`
  query Version {
    version
  }
`;var cf=(()=>{class n{constructor(e){this.apollo=e}torrentDelete(e){return this.apollo.mutate({mutation:rf,variables:e,fetchPolicy:Zo}).pipe(ne(()=>{}))}torrentPutTags(e){return this.apollo.mutate({mutation:af,variables:e,fetchPolicy:Zo}).pipe(ne(()=>{}))}torrentSetTags(e){return this.apollo.mutate({mutation:sf,variables:e,fetchPolicy:Zo}).pipe(ne(()=>{}))}torrentDeleteTags(e){return this.apollo.mutate({mutation:of,variables:e,fetchPolicy:Zo}).pipe(ne(()=>{}))}torrentSuggestTags(e){return this.apollo.query({query:lf,variables:e,fetchPolicy:Zo}).pipe(ne(t=>nf(t).torrent.suggestTags))}static{this.\u0275fac=function(t){return new(t||n)(qe(Ar))}}static{this.\u0275prov=Q({token:n,factory:n.\u0275fac})}}return n})(),Zo="no-cache";var df=(()=>{class n{static{this.\u0275fac=function(t){return new(t||n)}}static{this.\u0275mod=L({type:n})}static{this.\u0275inj=N({providers:[cf]})}}return n})();var vd=class{_document;_textarea;constructor(i,e){this._document=e;let t=this._textarea=this._document.createElement("textarea"),r=t.style;r.position="fixed",r.top=r.opacity="0",r.left="-999em",t.setAttribute("aria-hidden","true"),t.value=i,t.readOnly=!0,(this._document.fullscreenElement||this._document.body).appendChild(t)}copy(){let i=this._textarea,e=!1;try{if(i){let t=this._document.activeElement;i.select(),i.setSelectionRange(0,i.value.length),e=this._document.execCommand("copy"),t&&t.focus()}}catch(t){}return e}destroy(){let i=this._textarea;i&&(i.remove(),this._textarea=void 0)}},p0=(()=>{class n{_document=d(de);constructor(){}copy(e){let t=this.beginCopy(e),r=t.copy();return t.destroy(),r}beginCopy(e){return new vd(e,this._document)}static \u0275fac=function(t){return new(t||n)};static \u0275prov=Q({token:n,factory:n.\u0275fac,providedIn:"root"})}return n})(),f0=new k("CDK_COPY_TO_CLIPBOARD_CONFIG"),tV=(()=>{class n{_clipboard=d(p0);_ngZone=d(Y);text="";attempts=1;copied=new q;_pending=new Set;_destroyed=!1;_currentTimeout;constructor(){let e=d(f0,{optional:!0});e&&e.attempts!=null&&(this.attempts=e.attempts)}copy(e=this.attempts){if(e>1){let t=e,r=this._clipboard.beginCopy(this.text);this._pending.add(r);let o=()=>{let a=r.copy();!a&&--t&&!this._destroyed?this._currentTimeout=this._ngZone.runOutsideAngular(()=>setTimeout(o,1)):(this._currentTimeout=null,this._pending.delete(r),r.destroy(),this.copied.emit(a))};o()}else this.copied.emit(this._clipboard.copy(this.text))}ngOnDestroy(){this._currentTimeout&&clearTimeout(this._currentTimeout),this._pending.forEach(e=>e.destroy()),this._pending.clear(),this._destroyed=!0}static \u0275fac=function(t){return new(t||n)};static \u0275dir=x({type:n,selectors:[["","cdkCopyToClipboard",""]],hostBindings:function(t,r){t&1&&X("click",function(){return r.copy()})},inputs:{text:[0,"cdkCopyToClipboard","text"],attempts:[0,"cdkCopyToClipboardAttempts","attempts"]},outputs:{copied:"cdkCopyToClipboardCopied"}})}return n})(),mf=(()=>{class n{static \u0275fac=function(t){return new(t||n)};static \u0275mod=L({type:n});static \u0275inj=N({})}return n})();var yd=class{_box;_destroyed=new P;_resizeSubject=new P;_resizeObserver;_elementObservables=new Map;constructor(i){this._box=i,typeof ResizeObserver<"u"&&(this._resizeObserver=new ResizeObserver(e=>this._resizeSubject.next(e)))}observe(i){return this._elementObservables.has(i)||this._elementObservables.set(i,new Ee(e=>{let t=this._resizeSubject.subscribe(e);return this._resizeObserver?.observe(i,{box:this._box}),()=>{this._resizeObserver?.unobserve(i),t.unsubscribe(),this._elementObservables.delete(i)}}).pipe(Ce(e=>e.some(t=>t.target===i)),Zt({bufferSize:1,refCount:!0}),te(this._destroyed))),this._elementObservables.get(i)}destroy(){this._destroyed.next(),this._destroyed.complete(),this._resizeSubject.complete(),this._elementObservables.clear()}},Ns=(()=>{class n{_cleanupErrorListener;_observers=new Map;_ngZone=d(Y);constructor(){typeof ResizeObserver<"u"}ngOnDestroy(){for(let[,e]of this._observers)e.destroy();this._observers.clear(),this._cleanupErrorListener?.()}observe(e,t){let r=t?.box||"content-box";return this._observers.has(r)||this._observers.set(r,new yd(r)),this._observers.get(r).observe(e)}static \u0275fac=function(t){return new(t||n)};static \u0275prov=Q({token:n,factory:n.\u0275fac,providedIn:"root"})}return n})();var g0=["notch"],_0=["matFormFieldNotchedOutline",""],b0=["*"],uf=["iconPrefixContainer"],hf=["textPrefixContainer"],pf=["iconSuffixContainer"],ff=["textSuffixContainer"],v0=["textField"],y0=["*",[["mat-label"]],[["","matPrefix",""],["","matIconPrefix",""]],[["","matTextPrefix",""]],[["","matTextSuffix",""]],[["","matSuffix",""],["","matIconSuffix",""]],[["mat-error"],["","matError",""]],[["mat-hint",3,"align","end"]],[["mat-hint","align","end"]]],x0=["*","mat-label","[matPrefix], [matIconPrefix]","[matTextPrefix]","[matTextSuffix]","[matSuffix], [matIconSuffix]","mat-error, [matError]","mat-hint:not([align='end'])","mat-hint[align='end']"];function w0(n,i){n&1&&ve(0,"span",21)}function C0(n,i){if(n&1&&(V(0,"label",20),U(1,1),ae(2,w0,1,0,"span",21),H()),n&2){let e=ce(2);ge("floating",e._shouldLabelFloat())("monitorResize",e._hasOutline())("id",e._labelId),G("for",e._control.disableAutomaticLabeling?null:e._control.id),z(2),se(!e.hideRequiredMarker&&e._control.required?2:-1)}}function k0(n,i){if(n&1&&ae(0,C0,3,5,"label",20),n&2){let e=ce();se(e._hasFloatingLabel()?0:-1)}}function D0(n,i){n&1&&ve(0,"div",7)}function S0(n,i){}function E0(n,i){if(n&1&&lt(0,S0,0,0,"ng-template",13),n&2){ce(2);let e=qt(1);ge("ngTemplateOutlet",e)}}function M0(n,i){if(n&1&&(V(0,"div",9),ae(1,E0,1,1,null,13),H()),n&2){let e=ce();ge("matFormFieldNotchedOutlineOpen",e._shouldLabelFloat()),z(),se(e._forceDisplayInfixLabel()?-1:1)}}function T0(n,i){n&1&&(V(0,"div",10,2),U(2,2),H())}function I0(n,i){n&1&&(V(0,"div",11,3),U(2,3),H())}function A0(n,i){}function R0(n,i){if(n&1&&lt(0,A0,0,0,"ng-template",13),n&2){ce();let e=qt(1);ge("ngTemplateOutlet",e)}}function O0(n,i){n&1&&(V(0,"div",14,4),U(2,4),H())}function F0(n,i){n&1&&(V(0,"div",15,5),U(2,5),H())}function P0(n,i){n&1&&ve(0,"div",16)}function N0(n,i){n&1&&(V(0,"div",18),U(1,6),H())}function L0(n,i){if(n&1&&(V(0,"mat-hint",22),Lt(1),H()),n&2){let e=ce(2);ge("id",e._hintLabelId),z(),Sn(e.hintLabel)}}function V0(n,i){if(n&1&&(V(0,"div",19),ae(1,L0,2,2,"mat-hint",22),U(2,7),ve(3,"div",23),U(4,8),H()),n&2){let e=ce();z(),se(e.hintLabel?1:-1)}}var xd=(()=>{class n{static \u0275fac=function(t){return new(t||n)};static \u0275dir=x({type:n,selectors:[["mat-label"]]})}return n})(),wf=new k("MatError"),B0=(()=>{class n{id=d(ye).getId("mat-mdc-error-");constructor(){}static \u0275fac=function(t){return new(t||n)};static \u0275dir=x({type:n,selectors:[["mat-error"],["","matError",""]],hostAttrs:[1,"mat-mdc-form-field-error","mat-mdc-form-field-bottom-align"],hostVars:1,hostBindings:function(t,r){t&2&&$e("id",r.id)},inputs:{id:"id"},features:[Z([{provide:wf,useExisting:n}])]})}return n})(),wd=(()=>{class n{align="start";id=d(ye).getId("mat-mdc-hint-");static \u0275fac=function(t){return new(t||n)};static \u0275dir=x({type:n,selectors:[["mat-hint"]],hostAttrs:[1,"mat-mdc-form-field-hint","mat-mdc-form-field-bottom-align"],hostVars:4,hostBindings:function(t,r){t&2&&($e("id",r.id),G("align",null),B("mat-mdc-form-field-hint-end",r.align==="end"))},inputs:{align:"align",id:"id"}})}return n})(),j0=new k("MatPrefix");var Cf=new k("MatSuffix"),z0=(()=>{class n{set _isTextSelector(e){this._isText=!0}_isText=!1;static \u0275fac=function(t){return new(t||n)};static \u0275dir=x({type:n,selectors:[["","matSuffix",""],["","matIconSuffix",""],["","matTextSuffix",""]],inputs:{_isTextSelector:[0,"matTextSuffix","_isTextSelector"]},features:[Z([{provide:Cf,useExisting:n}])]})}return n})(),kf=new k("FloatingLabelParent"),gf=(()=>{class n{_elementRef=d(F);get floating(){return this._floating}set floating(e){this._floating=e,this.monitorResize&&this._handleResize()}_floating=!1;get monitorResize(){return this._monitorResize}set monitorResize(e){this._monitorResize=e,this._monitorResize?this._subscribeToResize():this._resizeSubscription.unsubscribe()}_monitorResize=!1;_resizeObserver=d(Ns);_ngZone=d(Y);_parent=d(kf);_resizeSubscription=new Te;constructor(){}ngOnDestroy(){this._resizeSubscription.unsubscribe()}getWidth(){return H0(this._elementRef.nativeElement)}get element(){return this._elementRef.nativeElement}_handleResize(){setTimeout(()=>this._parent._handleLabelResized())}_subscribeToResize(){this._resizeSubscription.unsubscribe(),this._ngZone.runOutsideAngular(()=>{this._resizeSubscription=this._resizeObserver.observe(this._elementRef.nativeElement,{box:"border-box"}).subscribe(()=>this._handleResize())})}static \u0275fac=function(t){return new(t||n)};static \u0275dir=x({type:n,selectors:[["label","matFormFieldFloatingLabel",""]],hostAttrs:[1,"mdc-floating-label","mat-mdc-floating-label"],hostVars:2,hostBindings:function(t,r){t&2&&B("mdc-floating-label--float-above",r.floating)},inputs:{floating:"floating",monitorResize:"monitorResize"}})}return n})();function H0(n){let i=n;if(i.offsetParent!==null)return i.scrollWidth;let e=i.cloneNode(!0);e.style.setProperty("position","absolute"),e.style.setProperty("transform","translate(-9999px, -9999px)"),document.documentElement.appendChild(e);let t=e.scrollWidth;return e.remove(),t}var _f="mdc-line-ripple--active",Ls="mdc-line-ripple--deactivating",bf=(()=>{class n{_elementRef=d(F);_cleanupTransitionEnd;constructor(){let e=d(Y),t=d(be);e.runOutsideAngular(()=>{this._cleanupTransitionEnd=t.listen(this._elementRef.nativeElement,"transitionend",this._handleTransitionEnd)})}activate(){let e=this._elementRef.nativeElement.classList;e.remove(Ls),e.add(_f)}deactivate(){this._elementRef.nativeElement.classList.add(Ls)}_handleTransitionEnd=e=>{let t=this._elementRef.nativeElement.classList,r=t.contains(Ls);e.propertyName==="opacity"&&r&&t.remove(_f,Ls)};ngOnDestroy(){this._cleanupTransitionEnd()}static \u0275fac=function(t){return new(t||n)};static \u0275dir=x({type:n,selectors:[["div","matFormFieldLineRipple",""]],hostAttrs:[1,"mdc-line-ripple"]})}return n})(),vf=(()=>{class n{_elementRef=d(F);_ngZone=d(Y);open=!1;_notch;ngAfterViewInit(){let e=this._elementRef.nativeElement,t=e.querySelector(".mdc-floating-label");t?(e.classList.add("mdc-notched-outline--upgraded"),typeof requestAnimationFrame=="function"&&(t.style.transitionDuration="0s",this._ngZone.runOutsideAngular(()=>{requestAnimationFrame(()=>t.style.transitionDuration="")}))):e.classList.add("mdc-notched-outline--no-label")}_setNotchWidth(e){let t=this._notch.nativeElement;!this.open||!e?t.style.width="":t.style.width=`calc(${e}px * var(--mat-mdc-form-field-floating-label-scale, 0.75) + 9px)`}_setMaxWidth(e){this._notch.nativeElement.style.setProperty("--mat-form-field-notch-max-width",`calc(100% - ${e}px)`)}static \u0275fac=function(t){return new(t||n)};static \u0275cmp=j({type:n,selectors:[["div","matFormFieldNotchedOutline",""]],viewQuery:function(t,r){if(t&1&&De(g0,5),t&2){let o;T(o=I())&&(r._notch=o.first)}},hostAttrs:[1,"mdc-notched-outline"],hostVars:2,hostBindings:function(t,r){t&2&&B("mdc-notched-outline--notched",r.open)},inputs:{open:[0,"matFormFieldNotchedOutlineOpen","open"]},attrs:_0,ngContentSelectors:b0,decls:5,vars:0,consts:[["notch",""],[1,"mat-mdc-notch-piece","mdc-notched-outline__leading"],[1,"mat-mdc-notch-piece","mdc-notched-outline__notch"],[1,"mat-mdc-notch-piece","mdc-notched-outline__trailing"]],template:function(t,r){t&1&&(re(),ct(0,"div",1),Ne(1,"div",2,0),U(3),We(),ct(4,"div",3))},encapsulation:2,changeDetection:0})}return n})(),Ji=(()=>{class n{value=null;stateChanges;id;placeholder;ngControl=null;focused=!1;empty=!1;shouldLabelFloat=!1;required=!1;disabled=!1;errorState=!1;controlType;autofilled;userAriaDescribedBy;disableAutomaticLabeling;describedByIds;static \u0275fac=function(t){return new(t||n)};static \u0275dir=x({type:n})}return n})();var jn=new k("MatFormField"),U0=new k("MAT_FORM_FIELD_DEFAULT_OPTIONS"),yf="fill",W0="auto",xf="fixed",q0="translateY(-50%)",Df=(()=>{class n{_elementRef=d(F);_changeDetectorRef=d(_e);_platform=d(me);_idGenerator=d(ye);_ngZone=d(Y);_defaults=d(U0,{optional:!0});_currentDirection;_textField;_iconPrefixContainer;_textPrefixContainer;_iconSuffixContainer;_textSuffixContainer;_floatingLabel;_notchedOutline;_lineRipple;_iconPrefixContainerSignal=no("iconPrefixContainer");_textPrefixContainerSignal=no("textPrefixContainer");_iconSuffixContainerSignal=no("iconSuffixContainer");_textSuffixContainerSignal=no("textSuffixContainer");_prefixSuffixContainers=vt(()=>[this._iconPrefixContainerSignal(),this._textPrefixContainerSignal(),this._iconSuffixContainerSignal(),this._textSuffixContainerSignal()].map(e=>e?.nativeElement).filter(e=>e!==void 0));_formFieldControl;_prefixChildren;_suffixChildren;_errorChildren;_hintChildren;_labelChild=km(xd);get hideRequiredMarker(){return this._hideRequiredMarker}set hideRequiredMarker(e){this._hideRequiredMarker=Kt(e)}_hideRequiredMarker=!1;color="primary";get floatLabel(){return this._floatLabel||this._defaults?.floatLabel||W0}set floatLabel(e){e!==this._floatLabel&&(this._floatLabel=e,this._changeDetectorRef.markForCheck())}_floatLabel;get appearance(){return this._appearanceSignal()}set appearance(e){let t=e||this._defaults?.appearance||yf;this._appearanceSignal.set(t)}_appearanceSignal=Se(yf);get subscriptSizing(){return this._subscriptSizing||this._defaults?.subscriptSizing||xf}set subscriptSizing(e){this._subscriptSizing=e||this._defaults?.subscriptSizing||xf}_subscriptSizing=null;get hintLabel(){return this._hintLabel}set hintLabel(e){this._hintLabel=e,this._processHints()}_hintLabel="";_hasIconPrefix=!1;_hasTextPrefix=!1;_hasIconSuffix=!1;_hasTextSuffix=!1;_labelId=this._idGenerator.getId("mat-mdc-form-field-label-");_hintLabelId=this._idGenerator.getId("mat-mdc-hint-");_describedByIds;get _control(){return this._explicitFormFieldControl||this._formFieldControl}set _control(e){this._explicitFormFieldControl=e}_destroyed=new P;_isFocused=null;_explicitFormFieldControl;_previousControl=null;_previousControlValidatorFn=null;_stateChanges;_valueChanges;_describedByChanges;_outlineLabelOffsetResizeObserver=null;_animationsDisabled=xe();constructor(){let e=this._defaults,t=d(Oe);e&&(e.appearance&&(this.appearance=e.appearance),this._hideRequiredMarker=!!e?.hideRequiredMarker,e.color&&(this.color=e.color)),Zn(()=>this._currentDirection=t.valueSignal()),this._syncOutlineLabelOffset()}ngAfterViewInit(){this._updateFocusState(),this._animationsDisabled||this._ngZone.runOutsideAngular(()=>{setTimeout(()=>{this._elementRef.nativeElement.classList.add("mat-form-field-animations-enabled")},300)}),this._changeDetectorRef.detectChanges()}ngAfterContentInit(){this._assertFormFieldControl(),this._initializeSubscript(),this._initializePrefixAndSuffix()}ngAfterContentChecked(){this._assertFormFieldControl(),this._control!==this._previousControl&&(this._initializeControl(this._previousControl),this._control.ngControl&&this._control.ngControl.control&&(this._previousControlValidatorFn=this._control.ngControl.control.validator),this._previousControl=this._control),this._control.ngControl&&this._control.ngControl.control&&this._control.ngControl.control.validator!==this._previousControlValidatorFn&&this._changeDetectorRef.markForCheck()}ngOnDestroy(){this._outlineLabelOffsetResizeObserver?.disconnect(),this._stateChanges?.unsubscribe(),this._valueChanges?.unsubscribe(),this._describedByChanges?.unsubscribe(),this._destroyed.next(),this._destroyed.complete()}getLabelId=vt(()=>this._hasFloatingLabel()?this._labelId:null);getConnectedOverlayOrigin(){return this._textField||this._elementRef}_animateAndLockLabel(){this._hasFloatingLabel()&&(this.floatLabel="always")}_initializeControl(e){let t=this._control,r="mat-mdc-form-field-type-";e&&this._elementRef.nativeElement.classList.remove(r+e.controlType),t.controlType&&this._elementRef.nativeElement.classList.add(r+t.controlType),this._stateChanges?.unsubscribe(),this._stateChanges=t.stateChanges.subscribe(()=>{this._updateFocusState(),this._changeDetectorRef.markForCheck()}),this._describedByChanges?.unsubscribe(),this._describedByChanges=t.stateChanges.pipe(Me([void 0,void 0]),ne(()=>[t.errorState,t.userAriaDescribedBy]),cl(),Ce(([[o,a],[s,l]])=>o!==s||a!==l)).subscribe(()=>this._syncDescribedByIds()),this._valueChanges?.unsubscribe(),t.ngControl&&t.ngControl.valueChanges&&(this._valueChanges=t.ngControl.valueChanges.pipe(te(this._destroyed)).subscribe(()=>this._changeDetectorRef.markForCheck()))}_checkPrefixAndSuffixTypes(){this._hasIconPrefix=!!this._prefixChildren.find(e=>!e._isText),this._hasTextPrefix=!!this._prefixChildren.find(e=>e._isText),this._hasIconSuffix=!!this._suffixChildren.find(e=>!e._isText),this._hasTextSuffix=!!this._suffixChildren.find(e=>e._isText)}_initializePrefixAndSuffix(){this._checkPrefixAndSuffixTypes(),Ue(this._prefixChildren.changes,this._suffixChildren.changes).subscribe(()=>{this._checkPrefixAndSuffixTypes(),this._changeDetectorRef.markForCheck()})}_initializeSubscript(){this._hintChildren.changes.subscribe(()=>{this._processHints(),this._changeDetectorRef.markForCheck()}),this._errorChildren.changes.subscribe(()=>{this._syncDescribedByIds(),this._changeDetectorRef.markForCheck()}),this._validateHints(),this._syncDescribedByIds()}_assertFormFieldControl(){this._control}_updateFocusState(){let e=this._control.focused;e&&!this._isFocused?(this._isFocused=!0,this._lineRipple?.activate()):!e&&(this._isFocused||this._isFocused===null)&&(this._isFocused=!1,this._lineRipple?.deactivate()),this._elementRef.nativeElement.classList.toggle("mat-focused",e),this._textField?.nativeElement.classList.toggle("mdc-text-field--focused",e)}_syncOutlineLabelOffset(){Dm({earlyRead:()=>{if(this._appearanceSignal()!=="outline")return this._outlineLabelOffsetResizeObserver?.disconnect(),null;if(globalThis.ResizeObserver){this._outlineLabelOffsetResizeObserver||=new globalThis.ResizeObserver(()=>{this._writeOutlinedLabelStyles(this._getOutlinedLabelOffset())});for(let e of this._prefixSuffixContainers())this._outlineLabelOffsetResizeObserver.observe(e,{box:"border-box"})}return this._getOutlinedLabelOffset()},write:e=>this._writeOutlinedLabelStyles(e())})}_shouldAlwaysFloat(){return this.floatLabel==="always"}_hasOutline(){return this.appearance==="outline"}_forceDisplayInfixLabel(){return!this._platform.isBrowser&&this._prefixChildren.length&&!this._shouldLabelFloat()}_hasFloatingLabel=vt(()=>!!this._labelChild());_shouldLabelFloat(){return this._hasFloatingLabel()?this._control.shouldLabelFloat||this._shouldAlwaysFloat():!1}_shouldForward(e){let t=this._control?this._control.ngControl:null;return t&&t[e]}_getSubscriptMessageType(){return this._errorChildren&&this._errorChildren.length>0&&this._control.errorState?"error":"hint"}_handleLabelResized(){this._refreshOutlineNotchWidth()}_refreshOutlineNotchWidth(){!this._hasOutline()||!this._floatingLabel||!this._shouldLabelFloat()?this._notchedOutline?._setNotchWidth(0):this._notchedOutline?._setNotchWidth(this._floatingLabel.getWidth())}_processHints(){this._validateHints(),this._syncDescribedByIds()}_validateHints(){this._hintChildren}_syncDescribedByIds(){if(this._control){let e=[];if(this._control.userAriaDescribedBy&&typeof this._control.userAriaDescribedBy=="string"&&e.push(...this._control.userAriaDescribedBy.split(" ")),this._getSubscriptMessageType()==="hint"){let o=this._hintChildren?this._hintChildren.find(s=>s.align==="start"):null,a=this._hintChildren?this._hintChildren.find(s=>s.align==="end"):null;o?e.push(o.id):this._hintLabel&&e.push(this._hintLabelId),a&&e.push(a.id)}else this._errorChildren&&e.push(...this._errorChildren.map(o=>o.id));let t=this._control.describedByIds,r;if(t){let o=this._describedByIds||e;r=e.concat(t.filter(a=>a&&!o.includes(a)))}else r=e;this._control.setDescribedByIds(r),this._describedByIds=e}}_getOutlinedLabelOffset(){if(!this._hasOutline()||!this._floatingLabel)return null;if(!this._iconPrefixContainer&&!this._textPrefixContainer)return["",null];if(!this._isAttachedToDom())return null;let e=this._iconPrefixContainer?.nativeElement,t=this._textPrefixContainer?.nativeElement,r=this._iconSuffixContainer?.nativeElement,o=this._textSuffixContainer?.nativeElement,a=e?.getBoundingClientRect().width??0,s=t?.getBoundingClientRect().width??0,l=r?.getBoundingClientRect().width??0,c=o?.getBoundingClientRect().width??0,m=this._currentDirection==="rtl"?"-1":"1",u=`${a+s}px`,p=`calc(${m} * (${u} + var(--mat-mdc-form-field-label-offset-x, 0px)))`,g=`var(--mat-mdc-form-field-label-transform, ${q0} translateX(${p}))`,b=a+s+l+c;return[g,b]}_writeOutlinedLabelStyles(e){if(e!==null){let[t,r]=e;this._floatingLabel&&(this._floatingLabel.element.style.transform=t),r!==null&&this._notchedOutline?._setMaxWidth(r)}}_isAttachedToDom(){let e=this._elementRef.nativeElement;if(e.getRootNode){let t=e.getRootNode();return t&&t!==e}return document.documentElement.contains(e)}static \u0275fac=function(t){return new(t||n)};static \u0275cmp=j({type:n,selectors:[["mat-form-field"]],contentQueries:function(t,r,o){if(t&1&&(xm(o,r._labelChild,xd,5),je(o,Ji,5)(o,j0,5)(o,Cf,5)(o,wf,5)(o,wd,5)),t&2){pl();let a;T(a=I())&&(r._formFieldControl=a.first),T(a=I())&&(r._prefixChildren=a),T(a=I())&&(r._suffixChildren=a),T(a=I())&&(r._errorChildren=a),T(a=I())&&(r._hintChildren=a)}},viewQuery:function(t,r){if(t&1&&(wm(r._iconPrefixContainerSignal,uf,5)(r._textPrefixContainerSignal,hf,5)(r._iconSuffixContainerSignal,pf,5)(r._textSuffixContainerSignal,ff,5),De(v0,5)(uf,5)(hf,5)(pf,5)(ff,5)(gf,5)(vf,5)(bf,5)),t&2){pl(4);let o;T(o=I())&&(r._textField=o.first),T(o=I())&&(r._iconPrefixContainer=o.first),T(o=I())&&(r._textPrefixContainer=o.first),T(o=I())&&(r._iconSuffixContainer=o.first),T(o=I())&&(r._textSuffixContainer=o.first),T(o=I())&&(r._floatingLabel=o.first),T(o=I())&&(r._notchedOutline=o.first),T(o=I())&&(r._lineRipple=o.first)}},hostAttrs:[1,"mat-mdc-form-field"],hostVars:38,hostBindings:function(t,r){t&2&&B("mat-mdc-form-field-label-always-float",r._shouldAlwaysFloat())("mat-mdc-form-field-has-icon-prefix",r._hasIconPrefix)("mat-mdc-form-field-has-icon-suffix",r._hasIconSuffix)("mat-form-field-invalid",r._control.errorState)("mat-form-field-disabled",r._control.disabled)("mat-form-field-autofilled",r._control.autofilled)("mat-form-field-appearance-fill",r.appearance=="fill")("mat-form-field-appearance-outline",r.appearance=="outline")("mat-form-field-hide-placeholder",r._hasFloatingLabel()&&!r._shouldLabelFloat())("mat-primary",r.color!=="accent"&&r.color!=="warn")("mat-accent",r.color==="accent")("mat-warn",r.color==="warn")("ng-untouched",r._shouldForward("untouched"))("ng-touched",r._shouldForward("touched"))("ng-pristine",r._shouldForward("pristine"))("ng-dirty",r._shouldForward("dirty"))("ng-valid",r._shouldForward("valid"))("ng-invalid",r._shouldForward("invalid"))("ng-pending",r._shouldForward("pending"))},inputs:{hideRequiredMarker:"hideRequiredMarker",color:"color",floatLabel:"floatLabel",appearance:"appearance",subscriptSizing:"subscriptSizing",hintLabel:"hintLabel"},exportAs:["matFormField"],features:[Z([{provide:jn,useExisting:n},{provide:kf,useExisting:n}])],ngContentSelectors:x0,decls:18,vars:21,consts:[["labelTemplate",""],["textField",""],["iconPrefixContainer",""],["textPrefixContainer",""],["textSuffixContainer",""],["iconSuffixContainer",""],[1,"mat-mdc-text-field-wrapper","mdc-text-field",3,"click"],[1,"mat-mdc-form-field-focus-overlay"],[1,"mat-mdc-form-field-flex"],["matFormFieldNotchedOutline","",3,"matFormFieldNotchedOutlineOpen"],[1,"mat-mdc-form-field-icon-prefix"],[1,"mat-mdc-form-field-text-prefix"],[1,"mat-mdc-form-field-infix"],[3,"ngTemplateOutlet"],[1,"mat-mdc-form-field-text-suffix"],[1,"mat-mdc-form-field-icon-suffix"],["matFormFieldLineRipple",""],["aria-atomic","true","aria-live","polite",1,"mat-mdc-form-field-subscript-wrapper","mat-mdc-form-field-bottom-align"],[1,"mat-mdc-form-field-error-wrapper"],[1,"mat-mdc-form-field-hint-wrapper"],["matFormFieldFloatingLabel","",3,"floating","monitorResize","id"],["aria-hidden","true",1,"mat-mdc-form-field-required-marker","mdc-floating-label--required"],[3,"id"],[1,"mat-mdc-form-field-hint-spacer"]],template:function(t,r){if(t&1&&(re(y0),lt(0,k0,1,1,"ng-template",null,0,xa),V(2,"div",6,1),X("click",function(a){return r._control.onContainerClick(a)}),ae(4,D0,1,0,"div",7),V(5,"div",8),ae(6,M0,2,2,"div",9),ae(7,T0,3,0,"div",10),ae(8,I0,3,0,"div",11),V(9,"div",12),ae(10,R0,1,1,null,13),U(11),H(),ae(12,O0,3,0,"div",14),ae(13,F0,3,0,"div",15),H(),ae(14,P0,1,0,"div",16),H(),V(15,"div",17),ae(16,N0,2,0,"div",18)(17,V0,5,1,"div",19),H()),t&2){let o;z(2),B("mdc-text-field--filled",!r._hasOutline())("mdc-text-field--outlined",r._hasOutline())("mdc-text-field--no-label",!r._hasFloatingLabel())("mdc-text-field--disabled",r._control.disabled)("mdc-text-field--invalid",r._control.errorState),z(2),se(!r._hasOutline()&&!r._control.disabled?4:-1),z(2),se(r._hasOutline()?6:-1),z(),se(r._hasIconPrefix?7:-1),z(),se(r._hasTextPrefix?8:-1),z(2),se(!r._hasOutline()||r._forceDisplayInfixLabel()?10:-1),z(2),se(r._hasTextSuffix?12:-1),z(),se(r._hasIconSuffix?13:-1),z(),se(r._hasOutline()?-1:14),z(),B("mat-mdc-form-field-subscript-dynamic-size",r.subscriptSizing==="dynamic");let a=r._getSubscriptMessageType();z(),se((o=a)==="error"?16:o==="hint"?17:-1)}},dependencies:[gf,vf,Ca,bf,wd],styles:[`.mdc-text-field {
  display: inline-flex;
  align-items: baseline;
  padding: 0 16px;
  position: relative;
  box-sizing: border-box;
  overflow: hidden;
  will-change: opacity, transform, color;
  border-top-left-radius: 4px;
  border-top-right-radius: 4px;
  border-bottom-right-radius: 0;
  border-bottom-left-radius: 0;
}

.mdc-text-field__input {
  width: 100%;
  min-width: 0;
  border: none;
  border-radius: 0;
  background: none;
  padding: 0;
  -moz-appearance: none;
  -webkit-appearance: none;
  height: 28px;
}
.mdc-text-field__input::-webkit-calendar-picker-indicator, .mdc-text-field__input::-webkit-search-cancel-button {
  display: none;
}
.mdc-text-field__input::-ms-clear {
  display: none;
}
.mdc-text-field__input:focus {
  outline: none;
}
.mdc-text-field__input:invalid {
  box-shadow: none;
}
.mdc-text-field__input::placeholder {
  opacity: 0;
}
.mdc-text-field__input::-moz-placeholder {
  opacity: 0;
}
.mdc-text-field__input::-webkit-input-placeholder {
  opacity: 0;
}
.mdc-text-field__input:-ms-input-placeholder {
  opacity: 0;
}
.mdc-text-field--no-label .mdc-text-field__input::placeholder, .mdc-text-field--focused .mdc-text-field__input::placeholder {
  opacity: 1;
}
.mdc-text-field--no-label .mdc-text-field__input::-moz-placeholder, .mdc-text-field--focused .mdc-text-field__input::-moz-placeholder {
  opacity: 1;
}
.mdc-text-field--no-label .mdc-text-field__input::-webkit-input-placeholder, .mdc-text-field--focused .mdc-text-field__input::-webkit-input-placeholder {
  opacity: 1;
}
.mdc-text-field--no-label .mdc-text-field__input:-ms-input-placeholder, .mdc-text-field--focused .mdc-text-field__input:-ms-input-placeholder {
  opacity: 1;
}
.mdc-text-field--disabled:not(.mdc-text-field--no-label) .mdc-text-field__input.mat-mdc-input-disabled-interactive::placeholder {
  opacity: 0;
}
.mdc-text-field--disabled:not(.mdc-text-field--no-label) .mdc-text-field__input.mat-mdc-input-disabled-interactive::-moz-placeholder {
  opacity: 0;
}
.mdc-text-field--disabled:not(.mdc-text-field--no-label) .mdc-text-field__input.mat-mdc-input-disabled-interactive::-webkit-input-placeholder {
  opacity: 0;
}
.mdc-text-field--disabled:not(.mdc-text-field--no-label) .mdc-text-field__input.mat-mdc-input-disabled-interactive:-ms-input-placeholder {
  opacity: 0;
}
.mdc-text-field--outlined .mdc-text-field__input, .mdc-text-field--filled.mdc-text-field--no-label .mdc-text-field__input {
  height: 100%;
}
.mdc-text-field--outlined .mdc-text-field__input {
  display: flex;
  border: none !important;
  background-color: transparent;
}
.mdc-text-field--disabled .mdc-text-field__input {
  pointer-events: auto;
}
.mdc-text-field--filled:not(.mdc-text-field--disabled) .mdc-text-field__input {
  color: var(--mat-form-field-filled-input-text-color, var(--mat-sys-on-surface));
  caret-color: var(--mat-form-field-filled-caret-color, var(--mat-sys-primary));
}
.mdc-text-field--filled:not(.mdc-text-field--disabled) .mdc-text-field__input::placeholder {
  color: var(--mat-form-field-filled-input-text-placeholder-color, var(--mat-sys-on-surface-variant));
}
.mdc-text-field--filled:not(.mdc-text-field--disabled) .mdc-text-field__input::-moz-placeholder {
  color: var(--mat-form-field-filled-input-text-placeholder-color, var(--mat-sys-on-surface-variant));
}
.mdc-text-field--filled:not(.mdc-text-field--disabled) .mdc-text-field__input::-webkit-input-placeholder {
  color: var(--mat-form-field-filled-input-text-placeholder-color, var(--mat-sys-on-surface-variant));
}
.mdc-text-field--filled:not(.mdc-text-field--disabled) .mdc-text-field__input:-ms-input-placeholder {
  color: var(--mat-form-field-filled-input-text-placeholder-color, var(--mat-sys-on-surface-variant));
}
.mdc-text-field--outlined:not(.mdc-text-field--disabled) .mdc-text-field__input {
  color: var(--mat-form-field-outlined-input-text-color, var(--mat-sys-on-surface));
  caret-color: var(--mat-form-field-outlined-caret-color, var(--mat-sys-primary));
}
.mdc-text-field--outlined:not(.mdc-text-field--disabled) .mdc-text-field__input::placeholder {
  color: var(--mat-form-field-outlined-input-text-placeholder-color, var(--mat-sys-on-surface-variant));
}
.mdc-text-field--outlined:not(.mdc-text-field--disabled) .mdc-text-field__input::-moz-placeholder {
  color: var(--mat-form-field-outlined-input-text-placeholder-color, var(--mat-sys-on-surface-variant));
}
.mdc-text-field--outlined:not(.mdc-text-field--disabled) .mdc-text-field__input::-webkit-input-placeholder {
  color: var(--mat-form-field-outlined-input-text-placeholder-color, var(--mat-sys-on-surface-variant));
}
.mdc-text-field--outlined:not(.mdc-text-field--disabled) .mdc-text-field__input:-ms-input-placeholder {
  color: var(--mat-form-field-outlined-input-text-placeholder-color, var(--mat-sys-on-surface-variant));
}
.mdc-text-field--filled.mdc-text-field--invalid:not(.mdc-text-field--disabled) .mdc-text-field__input {
  caret-color: var(--mat-form-field-filled-error-caret-color, var(--mat-sys-error));
}
.mdc-text-field--outlined.mdc-text-field--invalid:not(.mdc-text-field--disabled) .mdc-text-field__input {
  caret-color: var(--mat-form-field-outlined-error-caret-color, var(--mat-sys-error));
}
.mdc-text-field--filled.mdc-text-field--disabled .mdc-text-field__input {
  color: var(--mat-form-field-filled-disabled-input-text-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}
.mdc-text-field--outlined.mdc-text-field--disabled .mdc-text-field__input {
  color: var(--mat-form-field-outlined-disabled-input-text-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}
@media (forced-colors: active) {
  .mdc-text-field--disabled .mdc-text-field__input {
    background-color: Window;
  }
}

.mdc-text-field--filled {
  height: 56px;
  border-bottom-right-radius: 0;
  border-bottom-left-radius: 0;
  border-top-left-radius: var(--mat-form-field-filled-container-shape, var(--mat-sys-corner-extra-small));
  border-top-right-radius: var(--mat-form-field-filled-container-shape, var(--mat-sys-corner-extra-small));
}
.mdc-text-field--filled:not(.mdc-text-field--disabled) {
  background-color: var(--mat-form-field-filled-container-color, var(--mat-sys-surface-variant));
}
.mdc-text-field--filled.mdc-text-field--disabled {
  background-color: var(--mat-form-field-filled-disabled-container-color, color-mix(in srgb, var(--mat-sys-on-surface) 4%, transparent));
}

.mdc-text-field--outlined {
  height: 56px;
  overflow: visible;
  padding-right: max(16px, var(--mat-form-field-outlined-container-shape, var(--mat-sys-corner-extra-small)));
  padding-left: max(16px, var(--mat-form-field-outlined-container-shape, var(--mat-sys-corner-extra-small)) + 4px);
}
[dir=rtl] .mdc-text-field--outlined {
  padding-right: max(16px, var(--mat-form-field-outlined-container-shape, var(--mat-sys-corner-extra-small)) + 4px);
  padding-left: max(16px, var(--mat-form-field-outlined-container-shape, var(--mat-sys-corner-extra-small)));
}

.mdc-floating-label {
  position: absolute;
  left: 0;
  transform-origin: left top;
  line-height: 1.15rem;
  text-align: left;
  text-overflow: ellipsis;
  white-space: nowrap;
  cursor: text;
  overflow: hidden;
  will-change: transform;
}
[dir=rtl] .mdc-floating-label {
  right: 0;
  left: auto;
  transform-origin: right top;
  text-align: right;
}
.mdc-text-field .mdc-floating-label {
  top: 50%;
  transform: translateY(-50%);
  pointer-events: none;
}
.mdc-notched-outline .mdc-floating-label {
  display: inline-block;
  position: relative;
  max-width: 100%;
}
.mdc-text-field--outlined .mdc-floating-label {
  left: 4px;
  right: auto;
}
[dir=rtl] .mdc-text-field--outlined .mdc-floating-label {
  left: auto;
  right: 4px;
}
.mdc-text-field--filled .mdc-floating-label {
  left: 16px;
  right: auto;
}
[dir=rtl] .mdc-text-field--filled .mdc-floating-label {
  left: auto;
  right: 16px;
}
.mdc-text-field--disabled .mdc-floating-label {
  cursor: default;
}
@media (forced-colors: active) {
  .mdc-text-field--disabled .mdc-floating-label {
    z-index: 1;
  }
}
.mdc-text-field--filled.mdc-text-field--no-label .mdc-floating-label {
  display: none;
}
.mdc-text-field--filled:not(.mdc-text-field--disabled) .mdc-floating-label {
  color: var(--mat-form-field-filled-label-text-color, var(--mat-sys-on-surface-variant));
}
.mdc-text-field--filled:not(.mdc-text-field--disabled).mdc-text-field--focused .mdc-floating-label {
  color: var(--mat-form-field-filled-focus-label-text-color, var(--mat-sys-primary));
}
.mdc-text-field--filled:not(.mdc-text-field--disabled):not(.mdc-text-field--focused):hover .mdc-floating-label {
  color: var(--mat-form-field-filled-hover-label-text-color, var(--mat-sys-on-surface-variant));
}
.mdc-text-field--filled.mdc-text-field--disabled .mdc-floating-label {
  color: var(--mat-form-field-filled-disabled-label-text-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}
.mdc-text-field--filled:not(.mdc-text-field--disabled).mdc-text-field--invalid .mdc-floating-label {
  color: var(--mat-form-field-filled-error-label-text-color, var(--mat-sys-error));
}
.mdc-text-field--filled:not(.mdc-text-field--disabled).mdc-text-field--invalid.mdc-text-field--focused .mdc-floating-label {
  color: var(--mat-form-field-filled-error-focus-label-text-color, var(--mat-sys-error));
}
.mdc-text-field--filled:not(.mdc-text-field--disabled).mdc-text-field--invalid:not(.mdc-text-field--disabled):hover .mdc-floating-label {
  color: var(--mat-form-field-filled-error-hover-label-text-color, var(--mat-sys-on-error-container));
}
.mdc-text-field--filled .mdc-floating-label {
  font-family: var(--mat-form-field-filled-label-text-font, var(--mat-sys-body-large-font));
  font-size: var(--mat-form-field-filled-label-text-size, var(--mat-sys-body-large-size));
  font-weight: var(--mat-form-field-filled-label-text-weight, var(--mat-sys-body-large-weight));
  letter-spacing: var(--mat-form-field-filled-label-text-tracking, var(--mat-sys-body-large-tracking));
}
.mdc-text-field--outlined:not(.mdc-text-field--disabled) .mdc-floating-label {
  color: var(--mat-form-field-outlined-label-text-color, var(--mat-sys-on-surface-variant));
}
.mdc-text-field--outlined:not(.mdc-text-field--disabled).mdc-text-field--focused .mdc-floating-label {
  color: var(--mat-form-field-outlined-focus-label-text-color, var(--mat-sys-primary));
}
.mdc-text-field--outlined:not(.mdc-text-field--disabled):not(.mdc-text-field--focused):hover .mdc-floating-label {
  color: var(--mat-form-field-outlined-hover-label-text-color, var(--mat-sys-on-surface));
}
.mdc-text-field--outlined.mdc-text-field--disabled .mdc-floating-label {
  color: var(--mat-form-field-outlined-disabled-label-text-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}
.mdc-text-field--outlined:not(.mdc-text-field--disabled).mdc-text-field--invalid .mdc-floating-label {
  color: var(--mat-form-field-outlined-error-label-text-color, var(--mat-sys-error));
}
.mdc-text-field--outlined:not(.mdc-text-field--disabled).mdc-text-field--invalid.mdc-text-field--focused .mdc-floating-label {
  color: var(--mat-form-field-outlined-error-focus-label-text-color, var(--mat-sys-error));
}
.mdc-text-field--outlined:not(.mdc-text-field--disabled).mdc-text-field--invalid:not(.mdc-text-field--disabled):hover .mdc-floating-label {
  color: var(--mat-form-field-outlined-error-hover-label-text-color, var(--mat-sys-on-error-container));
}
.mdc-text-field--outlined .mdc-floating-label {
  font-family: var(--mat-form-field-outlined-label-text-font, var(--mat-sys-body-large-font));
  font-size: var(--mat-form-field-outlined-label-text-size, var(--mat-sys-body-large-size));
  font-weight: var(--mat-form-field-outlined-label-text-weight, var(--mat-sys-body-large-weight));
  letter-spacing: var(--mat-form-field-outlined-label-text-tracking, var(--mat-sys-body-large-tracking));
}

.mdc-floating-label--float-above {
  cursor: auto;
  transform: translateY(-106%) scale(0.75);
}
.mdc-text-field--filled .mdc-floating-label--float-above {
  transform: translateY(-106%) scale(0.75);
}
.mdc-text-field--outlined .mdc-floating-label--float-above {
  transform: translateY(-37.25px) scale(1);
  font-size: 0.75rem;
}
.mdc-notched-outline .mdc-floating-label--float-above {
  text-overflow: clip;
}
.mdc-notched-outline--upgraded .mdc-floating-label--float-above {
  max-width: 133.3333333333%;
}
.mdc-text-field--outlined.mdc-notched-outline--upgraded .mdc-floating-label--float-above, .mdc-text-field--outlined .mdc-notched-outline--upgraded .mdc-floating-label--float-above {
  transform: translateY(-34.75px) scale(0.75);
}
.mdc-text-field--outlined.mdc-notched-outline--upgraded .mdc-floating-label--float-above, .mdc-text-field--outlined .mdc-notched-outline--upgraded .mdc-floating-label--float-above {
  font-size: 1rem;
}

.mdc-floating-label--required:not(.mdc-floating-label--hide-required-marker)::after {
  margin-left: 1px;
  margin-right: 0;
  content: "*";
}
[dir=rtl] .mdc-floating-label--required:not(.mdc-floating-label--hide-required-marker)::after {
  margin-left: 0;
  margin-right: 1px;
}

.mdc-notched-outline {
  display: flex;
  position: absolute;
  top: 0;
  right: 0;
  left: 0;
  box-sizing: border-box;
  width: 100%;
  max-width: 100%;
  height: 100%;
  text-align: left;
  pointer-events: none;
}
[dir=rtl] .mdc-notched-outline {
  text-align: right;
}
.mdc-text-field--outlined .mdc-notched-outline {
  z-index: 1;
}

.mat-mdc-notch-piece {
  box-sizing: border-box;
  height: 100%;
  pointer-events: none;
  border: none;
  border-top: 1px solid;
  border-bottom: 1px solid;
}
.mdc-text-field--focused .mat-mdc-notch-piece {
  border-width: 2px;
}
.mdc-text-field--outlined:not(.mdc-text-field--disabled) .mat-mdc-notch-piece {
  border-color: var(--mat-form-field-outlined-outline-color, var(--mat-sys-outline));
  border-width: var(--mat-form-field-outlined-outline-width, 1px);
}
.mdc-text-field--outlined:not(.mdc-text-field--disabled):not(.mdc-text-field--focused):hover .mat-mdc-notch-piece {
  border-color: var(--mat-form-field-outlined-hover-outline-color, var(--mat-sys-on-surface));
}
.mdc-text-field--outlined:not(.mdc-text-field--disabled).mdc-text-field--focused .mat-mdc-notch-piece {
  border-color: var(--mat-form-field-outlined-focus-outline-color, var(--mat-sys-primary));
}
.mdc-text-field--outlined.mdc-text-field--disabled .mat-mdc-notch-piece {
  border-color: var(--mat-form-field-outlined-disabled-outline-color, color-mix(in srgb, var(--mat-sys-on-surface) 12%, transparent));
}
.mdc-text-field--outlined:not(.mdc-text-field--disabled).mdc-text-field--invalid .mat-mdc-notch-piece {
  border-color: var(--mat-form-field-outlined-error-outline-color, var(--mat-sys-error));
}
.mdc-text-field--outlined:not(.mdc-text-field--disabled).mdc-text-field--invalid:not(.mdc-text-field--focused):hover .mdc-notched-outline .mat-mdc-notch-piece {
  border-color: var(--mat-form-field-outlined-error-hover-outline-color, var(--mat-sys-on-error-container));
}
.mdc-text-field--outlined:not(.mdc-text-field--disabled).mdc-text-field--invalid.mdc-text-field--focused .mat-mdc-notch-piece {
  border-color: var(--mat-form-field-outlined-error-focus-outline-color, var(--mat-sys-error));
}
.mdc-text-field--outlined:not(.mdc-text-field--disabled).mdc-text-field--focused .mdc-notched-outline .mat-mdc-notch-piece {
  border-width: var(--mat-form-field-outlined-focus-outline-width, 2px);
}

.mdc-notched-outline__leading {
  border-left: 1px solid;
  border-right: none;
  border-top-right-radius: 0;
  border-bottom-right-radius: 0;
  border-top-left-radius: var(--mat-form-field-outlined-container-shape, var(--mat-sys-corner-extra-small));
  border-bottom-left-radius: var(--mat-form-field-outlined-container-shape, var(--mat-sys-corner-extra-small));
}
.mdc-text-field--outlined .mdc-notched-outline .mdc-notched-outline__leading {
  width: max(12px, var(--mat-form-field-outlined-container-shape, var(--mat-sys-corner-extra-small)));
}
[dir=rtl] .mdc-notched-outline__leading {
  border-left: none;
  border-right: 1px solid;
  border-bottom-left-radius: 0;
  border-top-left-radius: 0;
  border-top-right-radius: var(--mat-form-field-outlined-container-shape, var(--mat-sys-corner-extra-small));
  border-bottom-right-radius: var(--mat-form-field-outlined-container-shape, var(--mat-sys-corner-extra-small));
}

.mdc-notched-outline__trailing {
  flex-grow: 1;
  border-left: none;
  border-right: 1px solid;
  border-top-left-radius: 0;
  border-bottom-left-radius: 0;
  border-top-right-radius: var(--mat-form-field-outlined-container-shape, var(--mat-sys-corner-extra-small));
  border-bottom-right-radius: var(--mat-form-field-outlined-container-shape, var(--mat-sys-corner-extra-small));
}
[dir=rtl] .mdc-notched-outline__trailing {
  border-left: 1px solid;
  border-right: none;
  border-top-right-radius: 0;
  border-bottom-right-radius: 0;
  border-top-left-radius: var(--mat-form-field-outlined-container-shape, var(--mat-sys-corner-extra-small));
  border-bottom-left-radius: var(--mat-form-field-outlined-container-shape, var(--mat-sys-corner-extra-small));
}

.mdc-notched-outline__notch {
  flex: 0 0 auto;
  width: auto;
}
.mdc-text-field--outlined .mdc-notched-outline .mdc-notched-outline__notch {
  max-width: min(var(--mat-form-field-notch-max-width, 100%), calc(100% - max(12px, var(--mat-form-field-outlined-container-shape, var(--mat-sys-corner-extra-small))) * 2));
}
.mdc-text-field--outlined .mdc-notched-outline--notched .mdc-notched-outline__notch {
  max-width: min(100%, calc(100% - max(12px, var(--mat-form-field-outlined-container-shape, var(--mat-sys-corner-extra-small))) * 2));
}
.mdc-text-field--outlined .mdc-notched-outline--notched .mdc-notched-outline__notch {
  padding-top: 1px;
}
.mdc-text-field--focused.mdc-text-field--outlined .mdc-notched-outline--notched .mdc-notched-outline__notch {
  padding-top: 2px;
}
.mdc-notched-outline--notched .mdc-notched-outline__notch {
  padding-left: 0;
  padding-right: 8px;
  border-top: none;
}
[dir=rtl] .mdc-notched-outline--notched .mdc-notched-outline__notch {
  padding-left: 8px;
  padding-right: 0;
}
.mdc-notched-outline--no-label .mdc-notched-outline__notch {
  display: none;
}

.mdc-line-ripple::before, .mdc-line-ripple::after {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  border-bottom-style: solid;
  content: "";
}
.mdc-line-ripple::before {
  z-index: 1;
  border-bottom-width: var(--mat-form-field-filled-active-indicator-height, 1px);
}
.mdc-text-field--filled:not(.mdc-text-field--disabled) .mdc-line-ripple::before {
  border-bottom-color: var(--mat-form-field-filled-active-indicator-color, var(--mat-sys-on-surface-variant));
}
.mdc-text-field--filled:not(.mdc-text-field--disabled):not(.mdc-text-field--focused):hover .mdc-line-ripple::before {
  border-bottom-color: var(--mat-form-field-filled-hover-active-indicator-color, var(--mat-sys-on-surface));
}
.mdc-text-field--filled.mdc-text-field--disabled .mdc-line-ripple::before {
  border-bottom-color: var(--mat-form-field-filled-disabled-active-indicator-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}
.mdc-text-field--filled:not(.mdc-text-field--disabled).mdc-text-field--invalid .mdc-line-ripple::before {
  border-bottom-color: var(--mat-form-field-filled-error-active-indicator-color, var(--mat-sys-error));
}
.mdc-text-field--filled:not(.mdc-text-field--disabled).mdc-text-field--invalid:not(.mdc-text-field--focused):hover .mdc-line-ripple::before {
  border-bottom-color: var(--mat-form-field-filled-error-hover-active-indicator-color, var(--mat-sys-on-error-container));
}
.mdc-line-ripple::after {
  transform: scaleX(0);
  opacity: 0;
  z-index: 2;
}
.mdc-text-field--filled .mdc-line-ripple::after {
  border-bottom-width: var(--mat-form-field-filled-focus-active-indicator-height, 2px);
}
.mdc-text-field--filled:not(.mdc-text-field--disabled) .mdc-line-ripple::after {
  border-bottom-color: var(--mat-form-field-filled-focus-active-indicator-color, var(--mat-sys-primary));
}
.mdc-text-field--filled.mdc-text-field--invalid:not(.mdc-text-field--disabled) .mdc-line-ripple::after {
  border-bottom-color: var(--mat-form-field-filled-error-focus-active-indicator-color, var(--mat-sys-error));
}

.mdc-line-ripple--active::after {
  transform: scaleX(1);
  opacity: 1;
}

.mdc-line-ripple--deactivating::after {
  opacity: 0;
}

.mdc-text-field--disabled {
  pointer-events: none;
}

.mat-mdc-form-field-textarea-control {
  vertical-align: middle;
  resize: vertical;
  box-sizing: border-box;
  height: auto;
  margin: 0;
  padding: 0;
  border: none;
  overflow: auto;
}

.mat-mdc-form-field-input-control.mat-mdc-form-field-input-control {
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  font: inherit;
  letter-spacing: inherit;
  text-decoration: inherit;
  text-transform: inherit;
  border: none;
}

.mat-mdc-form-field .mat-mdc-floating-label.mdc-floating-label {
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  line-height: normal;
  pointer-events: all;
  will-change: auto;
}

.mat-mdc-form-field:not(.mat-form-field-disabled) .mat-mdc-floating-label.mdc-floating-label {
  cursor: inherit;
}

.mdc-text-field--no-label:not(.mdc-text-field--textarea) .mat-mdc-form-field-input-control.mdc-text-field__input,
.mat-mdc-text-field-wrapper .mat-mdc-form-field-input-control {
  height: auto;
}

.mat-mdc-text-field-wrapper .mat-mdc-form-field-input-control.mdc-text-field__input[type=color] {
  height: 23px;
}

.mat-mdc-text-field-wrapper {
  height: auto;
  flex: auto;
  will-change: auto;
}

.mat-mdc-form-field-has-icon-prefix .mat-mdc-text-field-wrapper {
  padding-left: 0;
  --mat-mdc-form-field-label-offset-x: -16px;
}

.mat-mdc-form-field-has-icon-suffix .mat-mdc-text-field-wrapper {
  padding-right: 0;
}

[dir=rtl] .mat-mdc-text-field-wrapper {
  padding-left: 16px;
  padding-right: 16px;
}
[dir=rtl] .mat-mdc-form-field-has-icon-suffix .mat-mdc-text-field-wrapper {
  padding-left: 0;
}
[dir=rtl] .mat-mdc-form-field-has-icon-prefix .mat-mdc-text-field-wrapper {
  padding-right: 0;
}

.mat-form-field-disabled .mdc-text-field__input::placeholder {
  color: var(--mat-form-field-disabled-input-text-placeholder-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}
.mat-form-field-disabled .mdc-text-field__input::-moz-placeholder {
  color: var(--mat-form-field-disabled-input-text-placeholder-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}
.mat-form-field-disabled .mdc-text-field__input::-webkit-input-placeholder {
  color: var(--mat-form-field-disabled-input-text-placeholder-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}
.mat-form-field-disabled .mdc-text-field__input:-ms-input-placeholder {
  color: var(--mat-form-field-disabled-input-text-placeholder-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}

.mat-mdc-form-field-label-always-float .mdc-text-field__input::placeholder {
  transition-delay: 40ms;
  transition-duration: 110ms;
  opacity: 1;
}

.mat-mdc-text-field-wrapper .mat-mdc-form-field-infix .mat-mdc-floating-label {
  left: auto;
  right: auto;
}

.mat-mdc-text-field-wrapper.mdc-text-field--outlined .mdc-text-field__input {
  display: inline-block;
}

.mat-mdc-form-field .mat-mdc-text-field-wrapper.mdc-text-field .mdc-notched-outline__notch {
  padding-top: 0;
}

.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field .mdc-notched-outline__notch {
  border-left: 1px solid transparent;
}

[dir=rtl] .mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field .mdc-notched-outline__notch {
  border-left: none;
  border-right: 1px solid transparent;
}

.mat-mdc-form-field-infix {
  min-height: var(--mat-form-field-container-height, 56px);
  padding-top: var(--mat-form-field-filled-with-label-container-padding-top, 24px);
  padding-bottom: var(--mat-form-field-filled-with-label-container-padding-bottom, 8px);
}
.mdc-text-field--outlined .mat-mdc-form-field-infix, .mdc-text-field--no-label .mat-mdc-form-field-infix {
  padding-top: var(--mat-form-field-container-vertical-padding, 16px);
  padding-bottom: var(--mat-form-field-container-vertical-padding, 16px);
}

.mat-mdc-text-field-wrapper .mat-mdc-form-field-flex .mat-mdc-floating-label {
  top: calc(var(--mat-form-field-container-height, 56px) / 2);
}

.mdc-text-field--filled .mat-mdc-floating-label {
  display: var(--mat-form-field-filled-label-display, block);
}

.mat-mdc-text-field-wrapper.mdc-text-field--outlined .mdc-notched-outline--upgraded .mdc-floating-label--float-above {
  --mat-mdc-form-field-label-transform: translateY(calc(calc(6.75px + var(--mat-form-field-container-height, 56px) / 2) * -1))
    scale(var(--mat-mdc-form-field-floating-label-scale, 0.75));
  transform: var(--mat-mdc-form-field-label-transform);
}

@keyframes _mat-form-field-subscript-animation {
  from {
    opacity: 0;
    transform: translateY(-5px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
.mat-mdc-form-field-subscript-wrapper {
  box-sizing: border-box;
  width: 100%;
  position: relative;
}

.mat-mdc-form-field-hint-wrapper,
.mat-mdc-form-field-error-wrapper {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  padding: 0 16px;
  opacity: 1;
  transform: translateY(0);
  animation: _mat-form-field-subscript-animation 0ms cubic-bezier(0.55, 0, 0.55, 0.2);
}

.mat-mdc-form-field-subscript-dynamic-size .mat-mdc-form-field-hint-wrapper,
.mat-mdc-form-field-subscript-dynamic-size .mat-mdc-form-field-error-wrapper {
  position: static;
}

.mat-mdc-form-field-bottom-align::before {
  content: "";
  display: inline-block;
  height: 16px;
}

.mat-mdc-form-field-bottom-align.mat-mdc-form-field-subscript-dynamic-size::before {
  content: unset;
}

.mat-mdc-form-field-hint-end {
  order: 1;
}

.mat-mdc-form-field-hint-wrapper {
  display: flex;
}

.mat-mdc-form-field-hint-spacer {
  flex: 1 0 1em;
}

.mat-mdc-form-field-error {
  display: block;
  color: var(--mat-form-field-error-text-color, var(--mat-sys-error));
}

.mat-mdc-form-field-subscript-wrapper,
.mat-mdc-form-field-bottom-align::before {
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  font-family: var(--mat-form-field-subscript-text-font, var(--mat-sys-body-small-font));
  line-height: var(--mat-form-field-subscript-text-line-height, var(--mat-sys-body-small-line-height));
  font-size: var(--mat-form-field-subscript-text-size, var(--mat-sys-body-small-size));
  letter-spacing: var(--mat-form-field-subscript-text-tracking, var(--mat-sys-body-small-tracking));
  font-weight: var(--mat-form-field-subscript-text-weight, var(--mat-sys-body-small-weight));
}

.mat-mdc-form-field-focus-overlay {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  opacity: 0;
  pointer-events: none;
  background-color: var(--mat-form-field-state-layer-color, var(--mat-sys-on-surface));
}
.mat-mdc-text-field-wrapper:hover .mat-mdc-form-field-focus-overlay {
  opacity: var(--mat-form-field-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity));
}
.mat-mdc-form-field.mat-focused .mat-mdc-form-field-focus-overlay {
  opacity: var(--mat-form-field-focus-state-layer-opacity, 0);
}

select.mat-mdc-form-field-input-control {
  -moz-appearance: none;
  -webkit-appearance: none;
  background-color: transparent;
  display: inline-flex;
  box-sizing: border-box;
}
select.mat-mdc-form-field-input-control:not(:disabled) {
  cursor: pointer;
}
select.mat-mdc-form-field-input-control:not(.mat-mdc-native-select-inline) option {
  color: var(--mat-form-field-select-option-text-color, var(--mat-sys-neutral10));
}
select.mat-mdc-form-field-input-control:not(.mat-mdc-native-select-inline) option:disabled {
  color: var(--mat-form-field-select-disabled-option-text-color, color-mix(in srgb, var(--mat-sys-neutral10) 38%, transparent));
}

.mat-mdc-form-field-type-mat-native-select .mat-mdc-form-field-infix::after {
  content: "";
  width: 0;
  height: 0;
  border-left: 5px solid transparent;
  border-right: 5px solid transparent;
  border-top: 5px solid;
  position: absolute;
  right: 0;
  top: 50%;
  margin-top: -2.5px;
  pointer-events: none;
  color: var(--mat-form-field-enabled-select-arrow-color, var(--mat-sys-on-surface-variant));
}
[dir=rtl] .mat-mdc-form-field-type-mat-native-select .mat-mdc-form-field-infix::after {
  right: auto;
  left: 0;
}
.mat-mdc-form-field-type-mat-native-select.mat-focused .mat-mdc-form-field-infix::after {
  color: var(--mat-form-field-focus-select-arrow-color, var(--mat-sys-primary));
}
.mat-mdc-form-field-type-mat-native-select.mat-form-field-disabled .mat-mdc-form-field-infix::after {
  color: var(--mat-form-field-disabled-select-arrow-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}
.mat-mdc-form-field-type-mat-native-select .mat-mdc-form-field-input-control {
  padding-right: 15px;
}
[dir=rtl] .mat-mdc-form-field-type-mat-native-select .mat-mdc-form-field-input-control {
  padding-right: 0;
  padding-left: 15px;
}

@media (forced-colors: active) {
  .mat-form-field-appearance-fill .mat-mdc-text-field-wrapper {
    outline: solid 1px;
  }
}
@media (forced-colors: active) {
  .mat-form-field-appearance-fill.mat-form-field-disabled .mat-mdc-text-field-wrapper {
    outline-color: GrayText;
  }
}

@media (forced-colors: active) {
  .mat-form-field-appearance-fill.mat-focused .mat-mdc-text-field-wrapper {
    outline: dashed 3px;
  }
}

@media (forced-colors: active) {
  .mat-mdc-form-field.mat-focused .mdc-notched-outline {
    border: dashed 3px;
  }
}

.mat-mdc-form-field-input-control[type=date], .mat-mdc-form-field-input-control[type=datetime], .mat-mdc-form-field-input-control[type=datetime-local], .mat-mdc-form-field-input-control[type=month], .mat-mdc-form-field-input-control[type=week], .mat-mdc-form-field-input-control[type=time] {
  line-height: 1;
}
.mat-mdc-form-field-input-control::-webkit-datetime-edit {
  line-height: 1;
  padding: 0;
  margin-bottom: -2px;
}

.mat-mdc-form-field {
  --mat-mdc-form-field-floating-label-scale: 0.75;
  display: inline-flex;
  flex-direction: column;
  min-width: 0;
  text-align: left;
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  font-family: var(--mat-form-field-container-text-font, var(--mat-sys-body-large-font));
  line-height: var(--mat-form-field-container-text-line-height, var(--mat-sys-body-large-line-height));
  font-size: var(--mat-form-field-container-text-size, var(--mat-sys-body-large-size));
  letter-spacing: var(--mat-form-field-container-text-tracking, var(--mat-sys-body-large-tracking));
  font-weight: var(--mat-form-field-container-text-weight, var(--mat-sys-body-large-weight));
}
.mat-mdc-form-field .mdc-text-field--outlined .mdc-floating-label--float-above {
  font-size: calc(var(--mat-form-field-outlined-label-text-populated-size) * var(--mat-mdc-form-field-floating-label-scale));
}
.mat-mdc-form-field .mdc-text-field--outlined .mdc-notched-outline--upgraded .mdc-floating-label--float-above {
  font-size: var(--mat-form-field-outlined-label-text-populated-size);
}
[dir=rtl] .mat-mdc-form-field {
  text-align: right;
}

.mat-mdc-form-field-flex {
  display: inline-flex;
  align-items: baseline;
  box-sizing: border-box;
  width: 100%;
}

.mat-mdc-text-field-wrapper {
  width: 100%;
  z-index: 0;
}

.mat-mdc-form-field-icon-prefix,
.mat-mdc-form-field-icon-suffix {
  align-self: center;
  line-height: 0;
  pointer-events: auto;
  position: relative;
  z-index: 1;
}
.mat-mdc-form-field-icon-prefix > .mat-icon,
.mat-mdc-form-field-icon-suffix > .mat-icon {
  padding: 0 12px;
  box-sizing: content-box;
}

.mat-mdc-form-field-icon-prefix {
  color: var(--mat-form-field-leading-icon-color, var(--mat-sys-on-surface-variant));
}
.mat-form-field-disabled .mat-mdc-form-field-icon-prefix {
  color: var(--mat-form-field-disabled-leading-icon-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}

.mat-mdc-form-field-icon-suffix {
  color: var(--mat-form-field-trailing-icon-color, var(--mat-sys-on-surface-variant));
}
.mat-form-field-disabled .mat-mdc-form-field-icon-suffix {
  color: var(--mat-form-field-disabled-trailing-icon-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}
.mat-form-field-invalid .mat-mdc-form-field-icon-suffix {
  color: var(--mat-form-field-error-trailing-icon-color, var(--mat-sys-error));
}
.mat-form-field-invalid:not(.mat-focused):not(.mat-form-field-disabled) .mat-mdc-text-field-wrapper:hover .mat-mdc-form-field-icon-suffix {
  color: var(--mat-form-field-error-hover-trailing-icon-color, var(--mat-sys-on-error-container));
}
.mat-form-field-invalid.mat-focused .mat-mdc-text-field-wrapper .mat-mdc-form-field-icon-suffix {
  color: var(--mat-form-field-error-focus-trailing-icon-color, var(--mat-sys-error));
}

.mat-mdc-form-field-icon-prefix,
[dir=rtl] .mat-mdc-form-field-icon-suffix {
  padding: 0 4px 0 0;
}

.mat-mdc-form-field-icon-suffix,
[dir=rtl] .mat-mdc-form-field-icon-prefix {
  padding: 0 0 0 4px;
}

.mat-mdc-form-field-subscript-wrapper .mat-icon,
.mat-mdc-form-field label .mat-icon {
  width: 1em;
  height: 1em;
  font-size: inherit;
}

.mat-mdc-form-field-infix {
  flex: auto;
  min-width: 0;
  width: 180px;
  position: relative;
  box-sizing: border-box;
}
.mat-mdc-form-field-infix:has(textarea[cols]) {
  width: auto;
}

.mat-mdc-form-field .mdc-notched-outline__notch {
  margin-left: -1px;
  -webkit-clip-path: inset(-9em -999em -9em 1px);
  clip-path: inset(-9em -999em -9em 1px);
}
[dir=rtl] .mat-mdc-form-field .mdc-notched-outline__notch {
  margin-left: 0;
  margin-right: -1px;
  -webkit-clip-path: inset(-9em 1px -9em -999em);
  clip-path: inset(-9em 1px -9em -999em);
}

.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-floating-label {
  transition: transform 150ms cubic-bezier(0.4, 0, 0.2, 1), color 150ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-text-field__input {
  transition: opacity 150ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-text-field__input::placeholder {
  transition: opacity 67ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-text-field__input::-moz-placeholder {
  transition: opacity 67ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-text-field__input::-webkit-input-placeholder {
  transition: opacity 67ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-text-field__input:-ms-input-placeholder {
  transition: opacity 67ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--no-label .mdc-text-field__input::placeholder, .mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--focused .mdc-text-field__input::placeholder {
  transition-delay: 40ms;
  transition-duration: 110ms;
}
.mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--no-label .mdc-text-field__input::-moz-placeholder, .mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--focused .mdc-text-field__input::-moz-placeholder {
  transition-delay: 40ms;
  transition-duration: 110ms;
}
.mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--no-label .mdc-text-field__input::-webkit-input-placeholder, .mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--focused .mdc-text-field__input::-webkit-input-placeholder {
  transition-delay: 40ms;
  transition-duration: 110ms;
}
.mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--no-label .mdc-text-field__input:-ms-input-placeholder, .mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--focused .mdc-text-field__input:-ms-input-placeholder {
  transition-delay: 40ms;
  transition-duration: 110ms;
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-text-field--filled:not(.mdc-ripple-upgraded):focus .mdc-text-field__ripple::before {
  transition-duration: 75ms;
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-line-ripple::after {
  transition: transform 180ms cubic-bezier(0.4, 0, 0.2, 1), opacity 180ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mat-mdc-form-field-hint-wrapper,
.mat-mdc-form-field.mat-form-field-animations-enabled .mat-mdc-form-field-error-wrapper {
  animation-duration: 300ms;
}

.mdc-notched-outline .mdc-floating-label {
  max-width: calc(100% + 1px);
}

.mdc-notched-outline--upgraded .mdc-floating-label--float-above {
  max-width: calc(133.3333333333% + 1px);
}
`],encapsulation:2,changeDetection:0})}return n})();var G0=["*"];var Q0=[[["","mat-card-avatar",""],["","matCardAvatar",""]],[["mat-card-title"],["mat-card-subtitle"],["","mat-card-title",""],["","mat-card-subtitle",""],["","matCardTitle",""],["","matCardSubtitle",""]],"*"],$0=["[mat-card-avatar], [matCardAvatar]",`mat-card-title, mat-card-subtitle,
      [mat-card-title], [mat-card-subtitle],
      [matCardTitle], [matCardSubtitle]`,"*"],K0=new k("MAT_CARD_CONFIG"),NV=(()=>{class n{appearance;constructor(){let e=d(K0,{optional:!0});this.appearance=e?.appearance||"raised"}static \u0275fac=function(t){return new(t||n)};static \u0275cmp=j({type:n,selectors:[["mat-card"]],hostAttrs:[1,"mat-mdc-card","mdc-card"],hostVars:8,hostBindings:function(t,r){t&2&&B("mat-mdc-card-outlined",r.appearance==="outlined")("mdc-card--outlined",r.appearance==="outlined")("mat-mdc-card-filled",r.appearance==="filled")("mdc-card--filled",r.appearance==="filled")},inputs:{appearance:"appearance"},exportAs:["matCard"],ngContentSelectors:G0,decls:1,vars:0,template:function(t,r){t&1&&(re(),U(0))},styles:[`.mat-mdc-card {
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
  position: relative;
  border-style: solid;
  border-width: 0;
  background-color: var(--mat-card-elevated-container-color, var(--mat-sys-surface-container-low));
  border-color: var(--mat-card-elevated-container-color, var(--mat-sys-surface-container-low));
  border-radius: var(--mat-card-elevated-container-shape, var(--mat-sys-corner-medium));
  box-shadow: var(--mat-card-elevated-container-elevation, var(--mat-sys-level1));
}
.mat-mdc-card::after {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  border: solid 1px transparent;
  content: "";
  display: block;
  pointer-events: none;
  box-sizing: border-box;
  border-radius: var(--mat-card-elevated-container-shape, var(--mat-sys-corner-medium));
}

.mat-mdc-card-outlined {
  background-color: var(--mat-card-outlined-container-color, var(--mat-sys-surface));
  border-radius: var(--mat-card-outlined-container-shape, var(--mat-sys-corner-medium));
  border-width: var(--mat-card-outlined-outline-width, 1px);
  border-color: var(--mat-card-outlined-outline-color, var(--mat-sys-outline-variant));
  box-shadow: var(--mat-card-outlined-container-elevation, var(--mat-sys-level0));
}
.mat-mdc-card-outlined::after {
  border: none;
}

.mat-mdc-card-filled {
  background-color: var(--mat-card-filled-container-color, var(--mat-sys-surface-container-highest));
  border-radius: var(--mat-card-filled-container-shape, var(--mat-sys-corner-medium));
  box-shadow: var(--mat-card-filled-container-elevation, var(--mat-sys-level0));
}

.mdc-card__media {
  position: relative;
  box-sizing: border-box;
  background-repeat: no-repeat;
  background-position: center;
  background-size: cover;
}
.mdc-card__media::before {
  display: block;
  content: "";
}
.mdc-card__media:first-child {
  border-top-left-radius: inherit;
  border-top-right-radius: inherit;
}
.mdc-card__media:last-child {
  border-bottom-left-radius: inherit;
  border-bottom-right-radius: inherit;
}

.mat-mdc-card-actions {
  display: flex;
  flex-direction: row;
  align-items: center;
  box-sizing: border-box;
  min-height: 52px;
  padding: 8px;
}

.mat-mdc-card-title {
  font-family: var(--mat-card-title-text-font, var(--mat-sys-title-large-font));
  line-height: var(--mat-card-title-text-line-height, var(--mat-sys-title-large-line-height));
  font-size: var(--mat-card-title-text-size, var(--mat-sys-title-large-size));
  letter-spacing: var(--mat-card-title-text-tracking, var(--mat-sys-title-large-tracking));
  font-weight: var(--mat-card-title-text-weight, var(--mat-sys-title-large-weight));
}

.mat-mdc-card-subtitle {
  color: var(--mat-card-subtitle-text-color, var(--mat-sys-on-surface));
  font-family: var(--mat-card-subtitle-text-font, var(--mat-sys-title-medium-font));
  line-height: var(--mat-card-subtitle-text-line-height, var(--mat-sys-title-medium-line-height));
  font-size: var(--mat-card-subtitle-text-size, var(--mat-sys-title-medium-size));
  letter-spacing: var(--mat-card-subtitle-text-tracking, var(--mat-sys-title-medium-tracking));
  font-weight: var(--mat-card-subtitle-text-weight, var(--mat-sys-title-medium-weight));
}

.mat-mdc-card-title,
.mat-mdc-card-subtitle {
  display: block;
  margin: 0;
}
.mat-mdc-card-avatar ~ .mat-mdc-card-header-text .mat-mdc-card-title,
.mat-mdc-card-avatar ~ .mat-mdc-card-header-text .mat-mdc-card-subtitle {
  padding: 16px 16px 0;
}

.mat-mdc-card-header {
  display: flex;
  padding: 16px 16px 0;
}

.mat-mdc-card-content {
  display: block;
  padding: 0 16px;
}
.mat-mdc-card-content:first-child {
  padding-top: 16px;
}
.mat-mdc-card-content:last-child {
  padding-bottom: 16px;
}

.mat-mdc-card-title-group {
  display: flex;
  justify-content: space-between;
  width: 100%;
}

.mat-mdc-card-avatar {
  height: 40px;
  width: 40px;
  border-radius: 50%;
  flex-shrink: 0;
  margin-bottom: 16px;
  object-fit: cover;
}
.mat-mdc-card-avatar ~ .mat-mdc-card-header-text .mat-mdc-card-subtitle,
.mat-mdc-card-avatar ~ .mat-mdc-card-header-text .mat-mdc-card-title {
  line-height: normal;
}

.mat-mdc-card-sm-image {
  width: 80px;
  height: 80px;
}

.mat-mdc-card-md-image {
  width: 112px;
  height: 112px;
}

.mat-mdc-card-lg-image {
  width: 152px;
  height: 152px;
}

.mat-mdc-card-xl-image {
  width: 240px;
  height: 240px;
}

.mat-mdc-card-subtitle ~ .mat-mdc-card-title,
.mat-mdc-card-title ~ .mat-mdc-card-subtitle,
.mat-mdc-card-header .mat-mdc-card-header-text .mat-mdc-card-title,
.mat-mdc-card-header .mat-mdc-card-header-text .mat-mdc-card-subtitle,
.mat-mdc-card-title-group .mat-mdc-card-title,
.mat-mdc-card-title-group .mat-mdc-card-subtitle {
  padding-top: 0;
}

.mat-mdc-card-content > :last-child:not(.mat-mdc-card-footer) {
  margin-bottom: 0;
}

.mat-mdc-card-actions-align-end {
  justify-content: flex-end;
}
`],encapsulation:2,changeDetection:0})}return n})(),LV=(()=>{class n{static \u0275fac=function(t){return new(t||n)};static \u0275dir=x({type:n,selectors:[["mat-card-title"],["","mat-card-title",""],["","matCardTitle",""]],hostAttrs:[1,"mat-mdc-card-title"]})}return n})();var VV=(()=>{class n{static \u0275fac=function(t){return new(t||n)};static \u0275dir=x({type:n,selectors:[["mat-card-content"]],hostAttrs:[1,"mat-mdc-card-content"]})}return n})(),BV=(()=>{class n{static \u0275fac=function(t){return new(t||n)};static \u0275dir=x({type:n,selectors:[["mat-card-subtitle"],["","mat-card-subtitle",""],["","matCardSubtitle",""]],hostAttrs:[1,"mat-mdc-card-subtitle"]})}return n})(),jV=(()=>{class n{align="start";static \u0275fac=function(t){return new(t||n)};static \u0275dir=x({type:n,selectors:[["mat-card-actions"]],hostAttrs:[1,"mat-mdc-card-actions","mdc-card__actions"],hostVars:2,hostBindings:function(t,r){t&2&&B("mat-mdc-card-actions-align-end",r.align==="end")},inputs:{align:"align"},exportAs:["matCardActions"]})}return n})(),zV=(()=>{class n{static \u0275fac=function(t){return new(t||n)};static \u0275cmp=j({type:n,selectors:[["mat-card-header"]],hostAttrs:[1,"mat-mdc-card-header"],ngContentSelectors:$0,decls:4,vars:0,consts:[[1,"mat-mdc-card-header-text"]],template:function(t,r){t&1&&(re(Q0),U(0),Ne(1,"div",0),U(2,1),We(),U(3,2))},encapsulation:2,changeDetection:0})}return n})();var HV=(()=>{class n{static \u0275fac=function(t){return new(t||n)};static \u0275dir=x({type:n,selectors:[["","mat-card-avatar",""],["","matCardAvatar",""]],hostAttrs:[1,"mat-mdc-card-avatar"]})}return n})();var Sf=(()=>{class n{static \u0275fac=function(t){return new(t||n)};static \u0275mod=L({type:n});static \u0275inj=N({imports:[J]})}return n})();var Y0=20,zn=(()=>{class n{_ngZone=d(Y);_platform=d(me);_renderer=d(Nt).createRenderer(null,null);_cleanupGlobalListener;constructor(){}_scrolled=new P;_scrolledCount=0;scrollContainers=new Map;register(e){this.scrollContainers.has(e)||this.scrollContainers.set(e,e.elementScrolled().subscribe(()=>this._scrolled.next(e)))}deregister(e){let t=this.scrollContainers.get(e);t&&(t.unsubscribe(),this.scrollContainers.delete(e))}scrolled(e=Y0){return this._platform.isBrowser?new Ee(t=>{this._cleanupGlobalListener||(this._cleanupGlobalListener=this._ngZone.runOutsideAngular(()=>this._renderer.listen("document","scroll",()=>this._scrolled.next())));let r=e>0?this._scrolled.pipe(eo(e)).subscribe(t):this._scrolled.subscribe(t);return this._scrolledCount++,()=>{r.unsubscribe(),this._scrolledCount--,this._scrolledCount||(this._cleanupGlobalListener?.(),this._cleanupGlobalListener=void 0)}}):we()}ngOnDestroy(){this._cleanupGlobalListener?.(),this._cleanupGlobalListener=void 0,this.scrollContainers.forEach((e,t)=>this.deregister(t)),this._scrolled.complete()}ancestorScrolled(e,t){let r=this.getAncestorScrollContainers(e);return this.scrolled(t).pipe(Ce(o=>!o||r.indexOf(o)>-1))}getAncestorScrollContainers(e){let t=[];return this.scrollContainers.forEach((r,o)=>{this._scrollableContainsElement(o,e)&&t.push(o)}),t}_scrollableContainsElement(e,t){let r=kt(t),o=e.getElementRef().nativeElement;do if(r==o)return!0;while(r=r.parentElement);return!1}static \u0275fac=function(t){return new(t||n)};static \u0275prov=Q({token:n,factory:n.\u0275fac,providedIn:"root"})}return n})(),zr=(()=>{class n{elementRef=d(F);scrollDispatcher=d(zn);ngZone=d(Y);dir=d(Oe,{optional:!0});_scrollElement=this.elementRef.nativeElement;_destroyed=new P;_renderer=d(be);_cleanupScroll;_elementScrolled=new P;constructor(){}ngOnInit(){this._cleanupScroll=this.ngZone.runOutsideAngular(()=>this._renderer.listen(this._scrollElement,"scroll",e=>this._elementScrolled.next(e))),this.scrollDispatcher.register(this)}ngOnDestroy(){this._cleanupScroll?.(),this._elementScrolled.complete(),this.scrollDispatcher.deregister(this),this._destroyed.next(),this._destroyed.complete()}elementScrolled(){return this._elementScrolled}getElementRef(){return this.elementRef}scrollTo(e){let t=this.elementRef.nativeElement,r=this.dir&&this.dir.value=="rtl";e.left==null&&(e.left=r?e.end:e.start),e.right==null&&(e.right=r?e.start:e.end),e.bottom!=null&&(e.top=t.scrollHeight-t.clientHeight-e.bottom),r&&Br()!=ln.NORMAL?(e.left!=null&&(e.right=t.scrollWidth-t.clientWidth-e.left),Br()==ln.INVERTED?e.left=e.right:Br()==ln.NEGATED&&(e.left=e.right?-e.right:e.right)):e.right!=null&&(e.left=t.scrollWidth-t.clientWidth-e.right),this._applyScrollToOptions(e)}_applyScrollToOptions(e){let t=this.elementRef.nativeElement;Os()?t.scrollTo(e):(e.top!=null&&(t.scrollTop=e.top),e.left!=null&&(t.scrollLeft=e.left))}measureScrollOffset(e){let t="left",r="right",o=this.elementRef.nativeElement;if(e=="top")return o.scrollTop;if(e=="bottom")return o.scrollHeight-o.clientHeight-o.scrollTop;let a=this.dir&&this.dir.value=="rtl";return e=="start"?e=a?r:t:e=="end"&&(e=a?t:r),a&&Br()==ln.INVERTED?e==t?o.scrollWidth-o.clientWidth-o.scrollLeft:o.scrollLeft:a&&Br()==ln.NEGATED?e==t?o.scrollLeft+o.scrollWidth-o.clientWidth:-o.scrollLeft:e==t?o.scrollLeft:o.scrollWidth-o.clientWidth-o.scrollLeft}static \u0275fac=function(t){return new(t||n)};static \u0275dir=x({type:n,selectors:[["","cdk-scrollable",""],["","cdkScrollable",""]]})}return n})(),X0=20,gt=(()=>{class n{_platform=d(me);_listeners;_viewportSize=null;_change=new P;_document=d(de);constructor(){let e=d(Y),t=d(Nt).createRenderer(null,null);e.runOutsideAngular(()=>{if(this._platform.isBrowser){let r=o=>this._change.next(o);this._listeners=[t.listen("window","resize",r),t.listen("window","orientationchange",r)]}this.change().subscribe(()=>this._viewportSize=null)})}ngOnDestroy(){this._listeners?.forEach(e=>e()),this._change.complete()}getViewportSize(){this._viewportSize||this._updateViewportSize();let e={width:this._viewportSize.width,height:this._viewportSize.height};return this._platform.isBrowser||(this._viewportSize=null),e}getViewportRect(){let e=this.getViewportScrollPosition(),{width:t,height:r}=this.getViewportSize();return{top:e.top,left:e.left,bottom:e.top+r,right:e.left+t,height:r,width:t}}getViewportScrollPosition(){if(!this._platform.isBrowser)return{top:0,left:0};let e=this._document,t=this._getWindow(),r=e.documentElement,o=r.getBoundingClientRect(),a=-o.top||e.body?.scrollTop||t.scrollY||r.scrollTop||0,s=-o.left||e.body?.scrollLeft||t.scrollX||r.scrollLeft||0;return{top:a,left:s}}change(e=X0){return e>0?this._change.pipe(eo(e)):this._change}_getWindow(){return this._document.defaultView||window}_updateViewportSize(){let e=this._getWindow();this._viewportSize=this._platform.isBrowser?{width:e.innerWidth,height:e.innerHeight}:{width:0,height:0}}static \u0275fac=function(t){return new(t||n)};static \u0275prov=Q({token:n,factory:n.\u0275fac,providedIn:"root"})}return n})();var Ef=new k("CDK_VIRTUAL_SCROLL_VIEWPORT");var Rt=(()=>{class n{static \u0275fac=function(t){return new(t||n)};static \u0275mod=L({type:n});static \u0275inj=N({})}return n})(),Jo=(()=>{class n{static \u0275fac=function(t){return new(t||n)};static \u0275mod=L({type:n});static \u0275inj=N({imports:[J,Rt,J,Rt]})}return n})();var ea=class{_attachedHost=null;attach(i){return this._attachedHost=i,i.attach(this)}detach(){let i=this._attachedHost;i!=null&&(this._attachedHost=null,i.detach())}get isAttached(){return this._attachedHost!=null}setAttachedHost(i){this._attachedHost=i}},wi=class extends ea{component;viewContainerRef;injector;projectableNodes;bindings;constructor(i,e,t,r,o){super(),this.component=i,this.viewContainerRef=e,this.injector=t,this.projectableNodes=r,this.bindings=o||null}},St=class extends ea{templateRef;viewContainerRef;context;injector;constructor(i,e,t,r){super(),this.templateRef=i,this.viewContainerRef=e,this.context=t,this.injector=r}get origin(){return this.templateRef.elementRef}attach(i,e=this.context){return this.context=e,super.attach(i)}detach(){return this.context=void 0,super.detach()}},Cd=class extends ea{element;constructor(i){super(),this.element=i instanceof F?i.nativeElement:i}},Hr=class{_attachedPortal=null;_disposeFn=null;_isDisposed=!1;hasAttached(){return!!this._attachedPortal}attach(i){if(i instanceof wi)return this._attachedPortal=i,this.attachComponentPortal(i);if(i instanceof St)return this._attachedPortal=i,this.attachTemplatePortal(i);if(this.attachDomPortal&&i instanceof Cd)return this._attachedPortal=i,this.attachDomPortal(i)}attachDomPortal=null;detach(){this._attachedPortal&&(this._attachedPortal.setAttachedHost(null),this._attachedPortal=null),this._invokeDisposeFn()}dispose(){this.hasAttached()&&this.detach(),this._invokeDisposeFn(),this._isDisposed=!0}setDisposeFn(i){this._disposeFn=i}_invokeDisposeFn(){this._disposeFn&&(this._disposeFn(),this._disposeFn=null)}},ta=class extends Hr{outletElement;_appRef;_defaultInjector;constructor(i,e,t){super(),this.outletElement=i,this._appRef=e,this._defaultInjector=t}attachComponentPortal(i){let e;if(i.viewContainerRef){let t=i.injector||i.viewContainerRef.injector,r=t.get(dl,null,{optional:!0})||void 0;e=i.viewContainerRef.createComponent(i.component,{index:i.viewContainerRef.length,injector:t,ngModuleRef:r,projectableNodes:i.projectableNodes||void 0,bindings:i.bindings||void 0}),this.setDisposeFn(()=>e.destroy())}else{let t=this._appRef,r=i.injector||this._defaultInjector||ie.NULL,o=r.get(Yn,t.injector);e=wa(i.component,{elementInjector:r,environmentInjector:o,projectableNodes:i.projectableNodes||void 0,bindings:i.bindings||void 0}),t.attachView(e.hostView),this.setDisposeFn(()=>{t.viewCount>0&&t.detachView(e.hostView),e.destroy()})}return this.outletElement.appendChild(this._getComponentRootNode(e)),this._attachedPortal=i,e}attachTemplatePortal(i){let e=i.viewContainerRef,t=e.createEmbeddedView(i.templateRef,i.context,{injector:i.injector});return t.rootNodes.forEach(r=>this.outletElement.appendChild(r)),t.detectChanges(),this.setDisposeFn(()=>{let r=e.indexOf(t);r!==-1&&e.remove(r)}),this._attachedPortal=i,t}attachDomPortal=i=>{let e=i.element;e.parentNode;let t=this.outletElement.ownerDocument.createComment("dom-portal");e.parentNode.insertBefore(t,e),this.outletElement.appendChild(e),this._attachedPortal=i,super.setDisposeFn(()=>{t.parentNode&&t.parentNode.replaceChild(e,t)})};dispose(){super.dispose(),this.outletElement.remove()}_getComponentRootNode(i){return i.hostView.rootNodes[0]}},Mf=(()=>{class n extends St{constructor(){let e=d(Fe),t=d(Qe);super(e,t)}static \u0275fac=function(t){return new(t||n)};static \u0275dir=x({type:n,selectors:[["","cdkPortal",""]],exportAs:["cdkPortal"],features:[$]})}return n})(),Hn=(()=>{class n extends Hr{_moduleRef=d(dl,{optional:!0});_document=d(de);_viewContainerRef=d(Qe);_isInitialized=!1;_attachedRef=null;constructor(){super()}get portal(){return this._attachedPortal}set portal(e){this.hasAttached()&&!e&&!this._isInitialized||(this.hasAttached()&&super.detach(),e&&super.attach(e),this._attachedPortal=e||null)}attached=new q;get attachedRef(){return this._attachedRef}ngOnInit(){this._isInitialized=!0}ngOnDestroy(){super.dispose(),this._attachedRef=this._attachedPortal=null}attachComponentPortal(e){e.setAttachedHost(this);let t=e.viewContainerRef!=null?e.viewContainerRef:this._viewContainerRef,r=t.createComponent(e.component,{index:t.length,injector:e.injector||t.injector,projectableNodes:e.projectableNodes||void 0,ngModuleRef:this._moduleRef||void 0,bindings:e.bindings||void 0});return t!==this._viewContainerRef&&this._getRootNode().appendChild(r.hostView.rootNodes[0]),super.setDisposeFn(()=>r.destroy()),this._attachedPortal=e,this._attachedRef=r,this.attached.emit(r),r}attachTemplatePortal(e){e.setAttachedHost(this);let t=this._viewContainerRef.createEmbeddedView(e.templateRef,e.context,{injector:e.injector});return super.setDisposeFn(()=>this._viewContainerRef.clear()),this._attachedPortal=e,this._attachedRef=t,this.attached.emit(t),t}attachDomPortal=e=>{let t=e.element;t.parentNode;let r=this._document.createComment("dom-portal");e.setAttachedHost(this),t.parentNode.insertBefore(r,t),this._getRootNode().appendChild(t),this._attachedPortal=e,super.setDisposeFn(()=>{r.parentNode&&r.parentNode.replaceChild(t,r)})};_getRootNode(){let e=this._viewContainerRef.element.nativeElement;return e.nodeType===e.ELEMENT_NODE?e:e.parentNode}static \u0275fac=function(t){return new(t||n)};static \u0275dir=x({type:n,selectors:[["","cdkPortalOutlet",""]],inputs:{portal:[0,"cdkPortalOutlet","portal"]},outputs:{attached:"attached"},exportAs:["cdkPortalOutlet"],features:[$]})}return n})(),Un=(()=>{class n{static \u0275fac=function(t){return new(t||n)};static \u0275mod=L({type:n});static \u0275inj=N({})}return n})();var Tf=Os();function qr(n){return new Vs(n.get(gt),n.get(de))}var Vs=class{_viewportRuler;_previousHTMLStyles={top:"",left:""};_previousScrollPosition;_isEnabled=!1;_document;constructor(i,e){this._viewportRuler=i,this._document=e}attach(){}enable(){if(this._canBeEnabled()){let i=this._document.documentElement;this._previousScrollPosition=this._viewportRuler.getViewportScrollPosition(),this._previousHTMLStyles.left=i.style.left||"",this._previousHTMLStyles.top=i.style.top||"",i.style.left=tt(-this._previousScrollPosition.left),i.style.top=tt(-this._previousScrollPosition.top),i.classList.add("cdk-global-scrollblock"),this._isEnabled=!0}}disable(){if(this._isEnabled){let i=this._document.documentElement,e=this._document.body,t=i.style,r=e.style,o=t.scrollBehavior||"",a=r.scrollBehavior||"";this._isEnabled=!1,t.left=this._previousHTMLStyles.left,t.top=this._previousHTMLStyles.top,i.classList.remove("cdk-global-scrollblock"),Tf&&(t.scrollBehavior=r.scrollBehavior="auto"),window.scroll(this._previousScrollPosition.left,this._previousScrollPosition.top),Tf&&(t.scrollBehavior=o,r.scrollBehavior=a)}}_canBeEnabled(){if(this._document.documentElement.classList.contains("cdk-global-scrollblock")||this._isEnabled)return!1;let e=this._document.documentElement,t=this._viewportRuler.getViewportSize();return e.scrollHeight>t.height||e.scrollWidth>t.width}};function Nf(n,i){return new Bs(n.get(zn),n.get(Y),n.get(gt),i)}var Bs=class{_scrollDispatcher;_ngZone;_viewportRuler;_config;_scrollSubscription=null;_overlayRef;_initialScrollPosition;constructor(i,e,t,r){this._scrollDispatcher=i,this._ngZone=e,this._viewportRuler=t,this._config=r}attach(i){this._overlayRef,this._overlayRef=i}enable(){if(this._scrollSubscription)return;let i=this._scrollDispatcher.scrolled(0).pipe(Ce(e=>!e||!this._overlayRef.overlayElement.contains(e.getElementRef().nativeElement)));this._config&&this._config.threshold&&this._config.threshold>1?(this._initialScrollPosition=this._viewportRuler.getViewportScrollPosition().top,this._scrollSubscription=i.subscribe(()=>{let e=this._viewportRuler.getViewportScrollPosition().top;Math.abs(e-this._initialScrollPosition)>this._config.threshold?this._detach():this._overlayRef.updatePosition()})):this._scrollSubscription=i.subscribe(this._detach)}disable(){this._scrollSubscription&&(this._scrollSubscription.unsubscribe(),this._scrollSubscription=null)}detach(){this.disable(),this._overlayRef=null}_detach=()=>{this.disable(),this._overlayRef.hasAttached()&&this._ngZone.run(()=>this._overlayRef.detach())}};var na=class{enable(){}disable(){}attach(){}};function kd(n,i){return i.some(e=>{let t=n.bottom<e.top,r=n.top>e.bottom,o=n.right<e.left,a=n.left>e.right;return t||r||o||a})}function If(n,i){return i.some(e=>{let t=n.top<e.top,r=n.bottom>e.bottom,o=n.left<e.left,a=n.right>e.right;return t||r||o||a})}function mn(n,i){return new js(n.get(zn),n.get(gt),n.get(Y),i)}var js=class{_scrollDispatcher;_viewportRuler;_ngZone;_config;_scrollSubscription=null;_overlayRef;constructor(i,e,t,r){this._scrollDispatcher=i,this._viewportRuler=e,this._ngZone=t,this._config=r}attach(i){this._overlayRef,this._overlayRef=i}enable(){if(!this._scrollSubscription){let i=this._config?this._config.scrollThrottle:0;this._scrollSubscription=this._scrollDispatcher.scrolled(i).subscribe(()=>{if(this._overlayRef.updatePosition(),this._config&&this._config.autoClose){let e=this._overlayRef.overlayElement.getBoundingClientRect(),{width:t,height:r}=this._viewportRuler.getViewportSize();kd(e,[{width:t,height:r,bottom:r,right:t,top:0,left:0}])&&(this.disable(),this._ngZone.run(()=>this._overlayRef.detach()))}})}}disable(){this._scrollSubscription&&(this._scrollSubscription.unsubscribe(),this._scrollSubscription=null)}detach(){this.disable(),this._overlayRef=null}},Lf=(()=>{class n{_injector=d(ie);constructor(){}noop=()=>new na;close=e=>Nf(this._injector,e);block=()=>qr(this._injector);reposition=e=>mn(this._injector,e);static \u0275fac=function(t){return new(t||n)};static \u0275prov=Q({token:n,factory:n.\u0275fac,providedIn:"root"})}return n})(),dn=class{positionStrategy;scrollStrategy=new na;panelClass="";hasBackdrop=!1;backdropClass="cdk-overlay-dark-backdrop";disableAnimations;width;height;minWidth;minHeight;maxWidth;maxHeight;direction;disposeOnNavigation=!1;usePopover;eventPredicate;constructor(i){if(i){let e=Object.keys(i);for(let t of e)i[t]!==void 0&&(this[t]=i[t])}}};var zs=class{connectionPair;scrollableViewProperties;constructor(i,e){this.connectionPair=i,this.scrollableViewProperties=e}};var Vf=(()=>{class n{_attachedOverlays=[];_document=d(de);_isAttached=!1;constructor(){}ngOnDestroy(){this.detach()}add(e){this.remove(e),this._attachedOverlays.push(e)}remove(e){let t=this._attachedOverlays.indexOf(e);t>-1&&this._attachedOverlays.splice(t,1),this._attachedOverlays.length===0&&this.detach()}canReceiveEvent(e,t,r){return r.observers.length<1?!1:e.eventPredicate?e.eventPredicate(t):!0}static \u0275fac=function(t){return new(t||n)};static \u0275prov=Q({token:n,factory:n.\u0275fac,providedIn:"root"})}return n})(),Bf=(()=>{class n extends Vf{_ngZone=d(Y);_renderer=d(Nt).createRenderer(null,null);_cleanupKeydown;add(e){super.add(e),this._isAttached||(this._ngZone.runOutsideAngular(()=>{this._cleanupKeydown=this._renderer.listen("body","keydown",this._keydownListener)}),this._isAttached=!0)}detach(){this._isAttached&&(this._cleanupKeydown?.(),this._isAttached=!1)}_keydownListener=e=>{let t=this._attachedOverlays;for(let r=t.length-1;r>-1;r--){let o=t[r];if(this.canReceiveEvent(o,e,o._keydownEvents)){this._ngZone.run(()=>o._keydownEvents.next(e));break}}};static \u0275fac=(()=>{let e;return function(r){return(e||(e=pe(n)))(r||n)}})();static \u0275prov=Q({token:n,factory:n.\u0275fac,providedIn:"root"})}return n})(),jf=(()=>{class n extends Vf{_platform=d(me);_ngZone=d(Y);_renderer=d(Nt).createRenderer(null,null);_cursorOriginalValue;_cursorStyleIsSet=!1;_pointerDownEventTarget=null;_cleanups;add(e){if(super.add(e),!this._isAttached){let t=this._document.body,r={capture:!0},o=this._renderer;this._cleanups=this._ngZone.runOutsideAngular(()=>[o.listen(t,"pointerdown",this._pointerDownListener,r),o.listen(t,"click",this._clickListener,r),o.listen(t,"auxclick",this._clickListener,r),o.listen(t,"contextmenu",this._clickListener,r)]),this._platform.IOS&&!this._cursorStyleIsSet&&(this._cursorOriginalValue=t.style.cursor,t.style.cursor="pointer",this._cursorStyleIsSet=!0),this._isAttached=!0}}detach(){this._isAttached&&(this._cleanups?.forEach(e=>e()),this._cleanups=void 0,this._platform.IOS&&this._cursorStyleIsSet&&(this._document.body.style.cursor=this._cursorOriginalValue,this._cursorStyleIsSet=!1),this._isAttached=!1)}_pointerDownListener=e=>{this._pointerDownEventTarget=ot(e)};_clickListener=e=>{let t=ot(e),r=e.type==="click"&&this._pointerDownEventTarget?this._pointerDownEventTarget:t;this._pointerDownEventTarget=null;let o=this._attachedOverlays.slice();for(let a=o.length-1;a>-1;a--){let s=o[a],l=s._outsidePointerEvents;if(!(!s.hasAttached()||!this.canReceiveEvent(s,e,l))){if(Af(s.overlayElement,t)||Af(s.overlayElement,r))break;this._ngZone?this._ngZone.run(()=>l.next(e)):l.next(e)}}};static \u0275fac=(()=>{let e;return function(r){return(e||(e=pe(n)))(r||n)}})();static \u0275prov=Q({token:n,factory:n.\u0275fac,providedIn:"root"})}return n})();function Af(n,i){let e=typeof ShadowRoot<"u"&&ShadowRoot,t=i;for(;t;){if(t===n)return!0;t=e&&t instanceof ShadowRoot?t.host:t.parentNode}return!1}var zf=(()=>{class n{static \u0275fac=function(t){return new(t||n)};static \u0275cmp=j({type:n,selectors:[["ng-component"]],hostAttrs:["cdk-overlay-style-loader",""],decls:0,vars:0,template:function(t,r){},styles:[`.cdk-overlay-container, .cdk-global-overlay-wrapper {
  pointer-events: none;
  top: 0;
  left: 0;
  height: 100%;
  width: 100%;
}

.cdk-overlay-container {
  position: fixed;
}
@layer cdk-overlay {
  .cdk-overlay-container {
    z-index: 1000;
  }
}
.cdk-overlay-container:empty {
  display: none;
}

.cdk-global-overlay-wrapper {
  display: flex;
  position: absolute;
}
@layer cdk-overlay {
  .cdk-global-overlay-wrapper {
    z-index: 1000;
  }
}

.cdk-overlay-pane {
  position: absolute;
  pointer-events: auto;
  box-sizing: border-box;
  display: flex;
  max-width: 100%;
  max-height: 100%;
}
@layer cdk-overlay {
  .cdk-overlay-pane {
    z-index: 1000;
  }
}

.cdk-overlay-backdrop {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  right: 0;
  pointer-events: auto;
  -webkit-tap-highlight-color: transparent;
  opacity: 0;
  touch-action: manipulation;
}
@layer cdk-overlay {
  .cdk-overlay-backdrop {
    z-index: 1000;
    transition: opacity 400ms cubic-bezier(0.25, 0.8, 0.25, 1);
  }
}
@media (prefers-reduced-motion) {
  .cdk-overlay-backdrop {
    transition-duration: 1ms;
  }
}

.cdk-overlay-backdrop-showing {
  opacity: 1;
}
@media (forced-colors: active) {
  .cdk-overlay-backdrop-showing {
    opacity: 0.6;
  }
}

@layer cdk-overlay {
  .cdk-overlay-dark-backdrop {
    background: rgba(0, 0, 0, 0.32);
  }
}

.cdk-overlay-transparent-backdrop {
  transition: visibility 1ms linear, opacity 1ms linear;
  visibility: hidden;
  opacity: 1;
}
.cdk-overlay-transparent-backdrop.cdk-overlay-backdrop-showing, .cdk-high-contrast-active .cdk-overlay-transparent-backdrop {
  opacity: 0;
  visibility: visible;
}

.cdk-overlay-backdrop-noop-animation {
  transition: none;
}

.cdk-overlay-connected-position-bounding-box {
  position: absolute;
  display: flex;
  flex-direction: column;
  min-width: 1px;
  min-height: 1px;
}
@layer cdk-overlay {
  .cdk-overlay-connected-position-bounding-box {
    z-index: 1000;
  }
}

.cdk-global-scrollblock {
  position: fixed;
  width: 100%;
  overflow-y: scroll;
}

.cdk-overlay-popover {
  background: none;
  border: none;
  padding: 0;
  outline: 0;
  overflow: visible;
  position: fixed;
  pointer-events: none;
  white-space: normal;
  color: inherit;
  text-decoration: none;
  width: 100%;
  height: 100%;
  inset: auto;
  top: 0;
  left: 0;
}
.cdk-overlay-popover::backdrop {
  display: none;
}
.cdk-overlay-popover .cdk-overlay-backdrop {
  position: fixed;
  z-index: auto;
}
`],encapsulation:2,changeDetection:0})}return n})(),Ws=(()=>{class n{_platform=d(me);_containerElement;_document=d(de);_styleLoader=d(Ve);constructor(){}ngOnDestroy(){this._containerElement?.remove()}getContainerElement(){return this._loadStyles(),this._containerElement||this._createContainer(),this._containerElement}_createContainer(){let e="cdk-overlay-container";if(this._platform.isBrowser||ud()){let r=this._document.querySelectorAll(`.${e}[platform="server"], .${e}[platform="test"]`);for(let o=0;o<r.length;o++)r[o].remove()}let t=this._document.createElement("div");t.classList.add(e),ud()?t.setAttribute("platform","test"):this._platform.isBrowser||t.setAttribute("platform","server"),this._document.body.appendChild(t),this._containerElement=t}_loadStyles(){this._styleLoader.load(zf)}static \u0275fac=function(t){return new(t||n)};static \u0275prov=Q({token:n,factory:n.\u0275fac,providedIn:"root"})}return n})(),Dd=class{_renderer;_ngZone;element;_cleanupClick;_cleanupTransitionEnd;_fallbackTimeout;constructor(i,e,t,r){this._renderer=e,this._ngZone=t,this.element=i.createElement("div"),this.element.classList.add("cdk-overlay-backdrop"),this._cleanupClick=e.listen(this.element,"click",r)}detach(){this._ngZone.runOutsideAngular(()=>{let i=this.element;clearTimeout(this._fallbackTimeout),this._cleanupTransitionEnd?.(),this._cleanupTransitionEnd=this._renderer.listen(i,"transitionend",this.dispose),this._fallbackTimeout=setTimeout(this.dispose,500),i.style.pointerEvents="none",i.classList.remove("cdk-overlay-backdrop-showing")})}dispose=()=>{clearTimeout(this._fallbackTimeout),this._cleanupClick?.(),this._cleanupTransitionEnd?.(),this._cleanupClick=this._cleanupTransitionEnd=this._fallbackTimeout=void 0,this.element.remove()}};function Sd(n){return n&&n.nodeType===1}var Ur=class{_portalOutlet;_host;_pane;_config;_ngZone;_keyboardDispatcher;_document;_location;_outsideClickDispatcher;_animationsDisabled;_injector;_renderer;_backdropClick=new P;_attachments=new P;_detachments=new P;_positionStrategy;_scrollStrategy;_locationChanges=Te.EMPTY;_backdropRef=null;_detachContentMutationObserver;_detachContentAfterRenderRef;_disposed=!1;_previousHostParent;_keydownEvents=new P;_outsidePointerEvents=new P;_afterNextRenderRef;constructor(i,e,t,r,o,a,s,l,c,m=!1,u,h){this._portalOutlet=i,this._host=e,this._pane=t,this._config=r,this._ngZone=o,this._keyboardDispatcher=a,this._document=s,this._location=l,this._outsideClickDispatcher=c,this._animationsDisabled=m,this._injector=u,this._renderer=h,r.scrollStrategy&&(this._scrollStrategy=r.scrollStrategy,this._scrollStrategy.attach(this)),this._positionStrategy=r.positionStrategy}get overlayElement(){return this._pane}get backdropElement(){return this._backdropRef?.element||null}get hostElement(){return this._host}get eventPredicate(){return this._config?.eventPredicate||null}attach(i){if(this._disposed)return null;this._attachHost();let e=this._portalOutlet.attach(i);return this._positionStrategy?.attach(this),this._updateStackingOrder(),this._updateElementSize(),this._updateElementDirection(),this._scrollStrategy&&this._scrollStrategy.enable(),this._afterNextRenderRef?.destroy(),this._afterNextRenderRef=Ie(()=>{this.hasAttached()&&this.updatePosition()},{injector:this._injector}),this._togglePointerEvents(!0),this._config.hasBackdrop&&this._attachBackdrop(),this._config.panelClass&&this._toggleClasses(this._pane,this._config.panelClass,!0),this._attachments.next(),this._completeDetachContent(),this._keyboardDispatcher.add(this),this._config.disposeOnNavigation&&(this._locationChanges=this._location.subscribe(()=>this.dispose())),this._outsideClickDispatcher.add(this),typeof e?.onDestroy=="function"&&e.onDestroy(()=>{this.hasAttached()&&this._ngZone.runOutsideAngular(()=>Promise.resolve().then(()=>this.detach()))}),e}detach(){if(!this.hasAttached())return;this.detachBackdrop(),this._togglePointerEvents(!1),this._positionStrategy&&this._positionStrategy.detach&&this._positionStrategy.detach(),this._scrollStrategy&&this._scrollStrategy.disable();let i=this._portalOutlet.detach();return this._detachments.next(),this._completeDetachContent(),this._keyboardDispatcher.remove(this),this._detachContentWhenEmpty(),this._locationChanges.unsubscribe(),this._outsideClickDispatcher.remove(this),i}dispose(){if(this._disposed)return;let i=this.hasAttached();this._positionStrategy&&this._positionStrategy.dispose(),this._disposeScrollStrategy(),this._backdropRef?.dispose(),this._locationChanges.unsubscribe(),this._keyboardDispatcher.remove(this),this._portalOutlet.dispose(),this._attachments.complete(),this._backdropClick.complete(),this._keydownEvents.complete(),this._outsidePointerEvents.complete(),this._outsideClickDispatcher.remove(this),this._host?.remove(),this._afterNextRenderRef?.destroy(),this._previousHostParent=this._pane=this._host=this._backdropRef=null,i&&this._detachments.next(),this._detachments.complete(),this._completeDetachContent(),this._disposed=!0}hasAttached(){return this._portalOutlet.hasAttached()}backdropClick(){return this._backdropClick}attachments(){return this._attachments}detachments(){return this._detachments}keydownEvents(){return this._keydownEvents}outsidePointerEvents(){return this._outsidePointerEvents}getConfig(){return this._config}updatePosition(){this._positionStrategy&&this._positionStrategy.apply()}updatePositionStrategy(i){i!==this._positionStrategy&&(this._positionStrategy&&this._positionStrategy.dispose(),this._positionStrategy=i,this.hasAttached()&&(i.attach(this),this.updatePosition()))}updateSize(i){this._config=f(f({},this._config),i),this._updateElementSize()}setDirection(i){this._config=S(f({},this._config),{direction:i}),this._updateElementDirection()}addPanelClass(i){this._pane&&this._toggleClasses(this._pane,i,!0)}removePanelClass(i){this._pane&&this._toggleClasses(this._pane,i,!1)}getDirection(){let i=this._config.direction;return i?typeof i=="string"?i:i.value:"ltr"}updateScrollStrategy(i){i!==this._scrollStrategy&&(this._disposeScrollStrategy(),this._scrollStrategy=i,this.hasAttached()&&(i.attach(this),i.enable()))}_updateElementDirection(){this._host.setAttribute("dir",this.getDirection())}_updateElementSize(){if(!this._pane)return;let i=this._pane.style;i.width=tt(this._config.width),i.height=tt(this._config.height),i.minWidth=tt(this._config.minWidth),i.minHeight=tt(this._config.minHeight),i.maxWidth=tt(this._config.maxWidth),i.maxHeight=tt(this._config.maxHeight)}_togglePointerEvents(i){this._pane.style.pointerEvents=i?"":"none"}_attachHost(){if(!this._host.parentElement){let i=this._config.usePopover?this._positionStrategy?.getPopoverInsertionPoint?.():null;Sd(i)?i.after(this._host):i?.type==="parent"?i.element.appendChild(this._host):this._previousHostParent?.appendChild(this._host)}if(this._config.usePopover)try{this._host.showPopover()}catch(i){}}_attachBackdrop(){let i="cdk-overlay-backdrop-showing";this._backdropRef?.dispose(),this._backdropRef=new Dd(this._document,this._renderer,this._ngZone,e=>{this._backdropClick.next(e)}),this._animationsDisabled&&this._backdropRef.element.classList.add("cdk-overlay-backdrop-noop-animation"),this._config.backdropClass&&this._toggleClasses(this._backdropRef.element,this._config.backdropClass,!0),this._config.usePopover?this._host.prepend(this._backdropRef.element):this._host.parentElement.insertBefore(this._backdropRef.element,this._host),!this._animationsDisabled&&typeof requestAnimationFrame<"u"?this._ngZone.runOutsideAngular(()=>{requestAnimationFrame(()=>this._backdropRef?.element.classList.add(i))}):this._backdropRef.element.classList.add(i)}_updateStackingOrder(){!this._config.usePopover&&this._host.nextSibling&&this._host.parentNode.appendChild(this._host)}detachBackdrop(){this._animationsDisabled?(this._backdropRef?.dispose(),this._backdropRef=null):this._backdropRef?.detach()}_toggleClasses(i,e,t){let r=Ln(e||[]).filter(o=>!!o);r.length&&(t?i.classList.add(...r):i.classList.remove(...r))}_detachContentWhenEmpty(){let i=!1;try{this._detachContentAfterRenderRef=Ie(()=>{i=!0,this._detachContent()},{injector:this._injector})}catch(e){if(i)throw e;this._detachContent()}globalThis.MutationObserver&&this._pane&&(this._detachContentMutationObserver||=new globalThis.MutationObserver(()=>{this._detachContent()}),this._detachContentMutationObserver.observe(this._pane,{childList:!0}))}_detachContent(){(!this._pane||!this._host||this._pane.children.length===0)&&(this._pane&&this._config.panelClass&&this._toggleClasses(this._pane,this._config.panelClass,!1),this._host&&this._host.parentElement&&(this._previousHostParent=this._host.parentElement,this._host.remove()),this._completeDetachContent())}_completeDetachContent(){this._detachContentAfterRenderRef?.destroy(),this._detachContentAfterRenderRef=void 0,this._detachContentMutationObserver?.disconnect()}_disposeScrollStrategy(){let i=this._scrollStrategy;i?.disable(),i?.detach?.()}},Rf="cdk-overlay-connected-position-bounding-box",J0=/([A-Za-z%]+)$/;function Wn(n,i){return new Hs(i,n.get(gt),n.get(de),n.get(me),n.get(Ws))}var Hs=class{_viewportRuler;_document;_platform;_overlayContainer;_overlayRef;_isInitialRender=!1;_lastBoundingBoxSize={width:0,height:0};_isPushed=!1;_canPush=!0;_growAfterOpen=!1;_hasFlexibleDimensions=!0;_positionLocked=!1;_originRect;_overlayRect;_viewportRect;_containerRect;_viewportMargin=0;_scrollables=[];_preferredPositions=[];_origin;_pane;_isDisposed=!1;_boundingBox=null;_lastPosition=null;_lastScrollVisibility=null;_positionChanges=new P;_resizeSubscription=Te.EMPTY;_offsetX=0;_offsetY=0;_transformOriginSelector;_appliedPanelClasses=[];_previousPushAmount=null;_popoverLocation="global";positionChanges=this._positionChanges;get positions(){return this._preferredPositions}constructor(i,e,t,r,o){this._viewportRuler=e,this._document=t,this._platform=r,this._overlayContainer=o,this.setOrigin(i)}attach(i){this._overlayRef&&this._overlayRef,this._validatePositions(),i.hostElement.classList.add(Rf),this._overlayRef=i,this._boundingBox=i.hostElement,this._pane=i.overlayElement,this._isDisposed=!1,this._isInitialRender=!0,this._lastPosition=null,this._resizeSubscription.unsubscribe(),this._resizeSubscription=this._viewportRuler.change().subscribe(()=>{this._isInitialRender=!0,this.apply()})}apply(){if(this._isDisposed||!this._platform.isBrowser)return;if(!this._isInitialRender&&this._positionLocked&&this._lastPosition){this.reapplyLastPosition();return}this._clearPanelClasses(),this._resetOverlayElementStyles(),this._resetBoundingBoxStyles(),this._viewportRect=this._getNarrowedViewportRect(),this._originRect=this._getOriginRect(),this._overlayRect=this._pane.getBoundingClientRect(),this._containerRect=this._getContainerRect();let i=this._originRect,e=this._overlayRect,t=this._viewportRect,r=this._containerRect,o=[],a;for(let s of this._preferredPositions){let l=this._getOriginPoint(i,r,s),c=this._getOverlayPoint(l,e,s),m=this._getOverlayFit(c,e,t,s);if(m.isCompletelyWithinViewport){this._isPushed=!1,this._applyPosition(s,l);return}if(this._canFitWithFlexibleDimensions(m,c,t)){o.push({position:s,origin:l,overlayRect:e,boundingBoxRect:this._calculateBoundingBoxRect(l,s)});continue}(!a||a.overlayFit.visibleArea<m.visibleArea)&&(a={overlayFit:m,overlayPoint:c,originPoint:l,position:s,overlayRect:e})}if(o.length){let s=null,l=-1;for(let c of o){let m=c.boundingBoxRect.width*c.boundingBoxRect.height*(c.position.weight||1);m>l&&(l=m,s=c)}this._isPushed=!1,this._applyPosition(s.position,s.origin);return}if(this._canPush){this._isPushed=!0,this._applyPosition(a.position,a.originPoint);return}this._applyPosition(a.position,a.originPoint)}detach(){this._clearPanelClasses(),this._lastPosition=null,this._previousPushAmount=null,this._resizeSubscription.unsubscribe()}dispose(){this._isDisposed||(this._boundingBox&&er(this._boundingBox.style,{top:"",left:"",right:"",bottom:"",height:"",width:"",alignItems:"",justifyContent:""}),this._pane&&this._resetOverlayElementStyles(),this._overlayRef&&this._overlayRef.hostElement.classList.remove(Rf),this.detach(),this._positionChanges.complete(),this._overlayRef=this._boundingBox=null,this._isDisposed=!0)}reapplyLastPosition(){if(this._isDisposed||!this._platform.isBrowser)return;let i=this._lastPosition;i?(this._originRect=this._getOriginRect(),this._overlayRect=this._pane.getBoundingClientRect(),this._viewportRect=this._getNarrowedViewportRect(),this._containerRect=this._getContainerRect(),this._applyPosition(i,this._getOriginPoint(this._originRect,this._containerRect,i))):this.apply()}withScrollableContainers(i){return this._scrollables=i,this}withPositions(i){return this._preferredPositions=i,i.indexOf(this._lastPosition)===-1&&(this._lastPosition=null),this._validatePositions(),this}withViewportMargin(i){return this._viewportMargin=i,this}withFlexibleDimensions(i=!0){return this._hasFlexibleDimensions=i,this}withGrowAfterOpen(i=!0){return this._growAfterOpen=i,this}withPush(i=!0){return this._canPush=i,this}withLockedPosition(i=!0){return this._positionLocked=i,this}setOrigin(i){return this._origin=i,this}withDefaultOffsetX(i){return this._offsetX=i,this}withDefaultOffsetY(i){return this._offsetY=i,this}withTransformOriginOn(i){return this._transformOriginSelector=i,this}withPopoverLocation(i){return this._popoverLocation=i,this}getPopoverInsertionPoint(){return this._popoverLocation==="global"?null:this._popoverLocation!=="inline"?this._popoverLocation:this._origin instanceof F?this._origin.nativeElement:Sd(this._origin)?this._origin:null}_getOriginPoint(i,e,t){let r;if(t.originX=="center")r=i.left+i.width/2;else{let a=this._isRtl()?i.right:i.left,s=this._isRtl()?i.left:i.right;r=t.originX=="start"?a:s}e.left<0&&(r-=e.left);let o;return t.originY=="center"?o=i.top+i.height/2:o=t.originY=="top"?i.top:i.bottom,e.top<0&&(o-=e.top),{x:r,y:o}}_getOverlayPoint(i,e,t){let r;t.overlayX=="center"?r=-e.width/2:t.overlayX==="start"?r=this._isRtl()?-e.width:0:r=this._isRtl()?0:-e.width;let o;return t.overlayY=="center"?o=-e.height/2:o=t.overlayY=="top"?0:-e.height,{x:i.x+r,y:i.y+o}}_getOverlayFit(i,e,t,r){let o=Ff(e),{x:a,y:s}=i,l=this._getOffset(r,"x"),c=this._getOffset(r,"y");l&&(a+=l),c&&(s+=c);let m=0-a,u=a+o.width-t.width,h=0-s,p=s+o.height-t.height,g=this._subtractOverflows(o.width,m,u),b=this._subtractOverflows(o.height,h,p),_=g*b;return{visibleArea:_,isCompletelyWithinViewport:o.width*o.height===_,fitsInViewportVertically:b===o.height,fitsInViewportHorizontally:g==o.width}}_canFitWithFlexibleDimensions(i,e,t){if(this._hasFlexibleDimensions){let r=t.bottom-e.y,o=t.right-e.x,a=Of(this._overlayRef.getConfig().minHeight),s=Of(this._overlayRef.getConfig().minWidth),l=i.fitsInViewportVertically||a!=null&&a<=r,c=i.fitsInViewportHorizontally||s!=null&&s<=o;return l&&c}return!1}_pushOverlayOnScreen(i,e,t){if(this._previousPushAmount&&this._positionLocked)return{x:i.x+this._previousPushAmount.x,y:i.y+this._previousPushAmount.y};let r=Ff(e),o=this._viewportRect,a=Math.max(i.x+r.width-o.width,0),s=Math.max(i.y+r.height-o.height,0),l=Math.max(o.top-t.top-i.y,0),c=Math.max(o.left-t.left-i.x,0),m=0,u=0;return r.width<=o.width?m=c||-a:m=i.x<this._getViewportMarginStart()?o.left-t.left-i.x:0,r.height<=o.height?u=l||-s:u=i.y<this._getViewportMarginTop()?o.top-t.top-i.y:0,this._previousPushAmount={x:m,y:u},{x:i.x+m,y:i.y+u}}_applyPosition(i,e){if(this._setTransformOrigin(i),this._setOverlayElementStyles(e,i),this._setBoundingBoxStyles(e,i),i.panelClass&&this._addPanelClasses(i.panelClass),this._positionChanges.observers.length){let t=this._getScrollVisibility();if(i!==this._lastPosition||!this._lastScrollVisibility||!ex(this._lastScrollVisibility,t)){let r=new zs(i,t);this._positionChanges.next(r)}this._lastScrollVisibility=t}this._lastPosition=i,this._isInitialRender=!1}_setTransformOrigin(i){if(!this._transformOriginSelector)return;let e=this._boundingBox.querySelectorAll(this._transformOriginSelector),t,r=i.overlayY;i.overlayX==="center"?t="center":this._isRtl()?t=i.overlayX==="start"?"right":"left":t=i.overlayX==="start"?"left":"right";for(let o=0;o<e.length;o++)e[o].style.transformOrigin=`${t} ${r}`}_calculateBoundingBoxRect(i,e){let t=this._viewportRect,r=this._isRtl(),o,a,s;if(e.overlayY==="top")a=i.y,o=t.height-a+this._getViewportMarginBottom();else if(e.overlayY==="bottom")s=t.height-i.y+this._getViewportMarginTop()+this._getViewportMarginBottom(),o=t.height-s+this._getViewportMarginTop();else{let p=Math.min(t.bottom-i.y+t.top,i.y),g=this._lastBoundingBoxSize.height;o=p*2,a=i.y-p,o>g&&!this._isInitialRender&&!this._growAfterOpen&&(a=i.y-g/2)}let l=e.overlayX==="start"&&!r||e.overlayX==="end"&&r,c=e.overlayX==="end"&&!r||e.overlayX==="start"&&r,m,u,h;if(c)h=t.width-i.x+this._getViewportMarginStart()+this._getViewportMarginEnd(),m=i.x-this._getViewportMarginStart();else if(l)u=i.x,m=t.right-i.x-this._getViewportMarginEnd();else{let p=Math.min(t.right-i.x+t.left,i.x),g=this._lastBoundingBoxSize.width;m=p*2,u=i.x-p,m>g&&!this._isInitialRender&&!this._growAfterOpen&&(u=i.x-g/2)}return{top:a,left:u,bottom:s,right:h,width:m,height:o}}_setBoundingBoxStyles(i,e){let t=this._calculateBoundingBoxRect(i,e);!this._isInitialRender&&!this._growAfterOpen&&(t.height=Math.min(t.height,this._lastBoundingBoxSize.height),t.width=Math.min(t.width,this._lastBoundingBoxSize.width));let r={};if(this._hasExactPosition())r.top=r.left="0",r.bottom=r.right="auto",r.maxHeight=r.maxWidth="",r.width=r.height="100%";else{let o=this._overlayRef.getConfig().maxHeight,a=this._overlayRef.getConfig().maxWidth;r.width=tt(t.width),r.height=tt(t.height),r.top=tt(t.top)||"auto",r.bottom=tt(t.bottom)||"auto",r.left=tt(t.left)||"auto",r.right=tt(t.right)||"auto",e.overlayX==="center"?r.alignItems="center":r.alignItems=e.overlayX==="end"?"flex-end":"flex-start",e.overlayY==="center"?r.justifyContent="center":r.justifyContent=e.overlayY==="bottom"?"flex-end":"flex-start",o&&(r.maxHeight=tt(o)),a&&(r.maxWidth=tt(a))}this._lastBoundingBoxSize=t,er(this._boundingBox.style,r)}_resetBoundingBoxStyles(){er(this._boundingBox.style,{top:"0",left:"0",right:"0",bottom:"0",height:"",width:"",alignItems:"",justifyContent:""})}_resetOverlayElementStyles(){er(this._pane.style,{top:"",left:"",bottom:"",right:"",position:"",transform:""})}_setOverlayElementStyles(i,e){let t={},r=this._hasExactPosition(),o=this._hasFlexibleDimensions,a=this._overlayRef.getConfig();if(r){let m=this._viewportRuler.getViewportScrollPosition();er(t,this._getExactOverlayY(e,i,m)),er(t,this._getExactOverlayX(e,i,m))}else t.position="static";let s="",l=this._getOffset(e,"x"),c=this._getOffset(e,"y");l&&(s+=`translateX(${l}px) `),c&&(s+=`translateY(${c}px)`),t.transform=s.trim(),a.maxHeight&&(r?t.maxHeight=tt(a.maxHeight):o&&(t.maxHeight="")),a.maxWidth&&(r?t.maxWidth=tt(a.maxWidth):o&&(t.maxWidth="")),er(this._pane.style,t)}_getExactOverlayY(i,e,t){let r={top:"",bottom:""},o=this._getOverlayPoint(e,this._overlayRect,i);if(this._isPushed&&(o=this._pushOverlayOnScreen(o,this._overlayRect,t)),i.overlayY==="bottom"){let a=this._document.documentElement.clientHeight;r.bottom=`${a-(o.y+this._overlayRect.height)}px`}else r.top=tt(o.y);return r}_getExactOverlayX(i,e,t){let r={left:"",right:""},o=this._getOverlayPoint(e,this._overlayRect,i);this._isPushed&&(o=this._pushOverlayOnScreen(o,this._overlayRect,t));let a;if(this._isRtl()?a=i.overlayX==="end"?"left":"right":a=i.overlayX==="end"?"right":"left",a==="right"){let s=this._document.documentElement.clientWidth;r.right=`${s-(o.x+this._overlayRect.width)}px`}else r.left=tt(o.x);return r}_getScrollVisibility(){let i=this._getOriginRect(),e=this._pane.getBoundingClientRect(),t=this._scrollables.map(r=>r.getElementRef().nativeElement.getBoundingClientRect());return{isOriginClipped:If(i,t),isOriginOutsideView:kd(i,t),isOverlayClipped:If(e,t),isOverlayOutsideView:kd(e,t)}}_subtractOverflows(i,...e){return e.reduce((t,r)=>t-Math.max(r,0),i)}_getNarrowedViewportRect(){let i=this._document.documentElement.clientWidth,e=this._document.documentElement.clientHeight,t=this._viewportRuler.getViewportScrollPosition();return{top:t.top+this._getViewportMarginTop(),left:t.left+this._getViewportMarginStart(),right:t.left+i-this._getViewportMarginEnd(),bottom:t.top+e-this._getViewportMarginBottom(),width:i-this._getViewportMarginStart()-this._getViewportMarginEnd(),height:e-this._getViewportMarginTop()-this._getViewportMarginBottom()}}_isRtl(){return this._overlayRef.getDirection()==="rtl"}_hasExactPosition(){return!this._hasFlexibleDimensions||this._isPushed}_getOffset(i,e){return e==="x"?i.offsetX==null?this._offsetX:i.offsetX:i.offsetY==null?this._offsetY:i.offsetY}_validatePositions(){}_addPanelClasses(i){this._pane&&Ln(i).forEach(e=>{e!==""&&this._appliedPanelClasses.indexOf(e)===-1&&(this._appliedPanelClasses.push(e),this._pane.classList.add(e))})}_clearPanelClasses(){this._pane&&(this._appliedPanelClasses.forEach(i=>{this._pane.classList.remove(i)}),this._appliedPanelClasses=[])}_getViewportMarginStart(){return typeof this._viewportMargin=="number"?this._viewportMargin:this._viewportMargin?.start??0}_getViewportMarginEnd(){return typeof this._viewportMargin=="number"?this._viewportMargin:this._viewportMargin?.end??0}_getViewportMarginTop(){return typeof this._viewportMargin=="number"?this._viewportMargin:this._viewportMargin?.top??0}_getViewportMarginBottom(){return typeof this._viewportMargin=="number"?this._viewportMargin:this._viewportMargin?.bottom??0}_getOriginRect(){let i=this._origin;if(i instanceof F)return i.nativeElement.getBoundingClientRect();if(i instanceof Element)return i.getBoundingClientRect();let e=i.width||0,t=i.height||0;return{top:i.y,bottom:i.y+t,left:i.x,right:i.x+e,height:t,width:e}}_getContainerRect(){let i=this._overlayRef.getConfig().usePopover&&this._popoverLocation!=="global",e=this._overlayContainer.getContainerElement();i&&(e.style.display="block");let t=e.getBoundingClientRect();return i&&(e.style.display=""),t}};function er(n,i){for(let e in i)i.hasOwnProperty(e)&&(n[e]=i[e]);return n}function Of(n){if(typeof n!="number"&&n!=null){let[i,e]=n.split(J0);return!e||e==="px"?parseFloat(i):null}return n||null}function Ff(n){return{top:Math.floor(n.top),right:Math.floor(n.right),bottom:Math.floor(n.bottom),left:Math.floor(n.left),width:Math.floor(n.width),height:Math.floor(n.height)}}function ex(n,i){return n===i?!0:n.isOriginClipped===i.isOriginClipped&&n.isOriginOutsideView===i.isOriginOutsideView&&n.isOverlayClipped===i.isOverlayClipped&&n.isOverlayOutsideView===i.isOverlayOutsideView}var Pf="cdk-global-overlay-wrapper";function Gr(n){return new Us}var Us=class{_overlayRef;_cssPosition="static";_topOffset="";_bottomOffset="";_alignItems="";_xPosition="";_xOffset="";_width="";_height="";_isDisposed=!1;attach(i){let e=i.getConfig();this._overlayRef=i,this._width&&!e.width&&i.updateSize({width:this._width}),this._height&&!e.height&&i.updateSize({height:this._height}),i.hostElement.classList.add(Pf),this._isDisposed=!1}top(i=""){return this._bottomOffset="",this._topOffset=i,this._alignItems="flex-start",this}left(i=""){return this._xOffset=i,this._xPosition="left",this}bottom(i=""){return this._topOffset="",this._bottomOffset=i,this._alignItems="flex-end",this}right(i=""){return this._xOffset=i,this._xPosition="right",this}start(i=""){return this._xOffset=i,this._xPosition="start",this}end(i=""){return this._xOffset=i,this._xPosition="end",this}width(i=""){return this._overlayRef?this._overlayRef.updateSize({width:i}):this._width=i,this}height(i=""){return this._overlayRef?this._overlayRef.updateSize({height:i}):this._height=i,this}centerHorizontally(i=""){return this.left(i),this._xPosition="center",this}centerVertically(i=""){return this.top(i),this._alignItems="center",this}apply(){if(!this._overlayRef||!this._overlayRef.hasAttached())return;let i=this._overlayRef.overlayElement.style,e=this._overlayRef.hostElement.style,t=this._overlayRef.getConfig(),{width:r,height:o,maxWidth:a,maxHeight:s}=t,l=(r==="100%"||r==="100vw")&&(!a||a==="100%"||a==="100vw"),c=(o==="100%"||o==="100vh")&&(!s||s==="100%"||s==="100vh"),m=this._xPosition,u=this._xOffset,h=this._overlayRef.getConfig().direction==="rtl",p="",g="",b="";l?b="flex-start":m==="center"?(b="center",h?g=u:p=u):h?m==="left"||m==="end"?(b="flex-end",p=u):(m==="right"||m==="start")&&(b="flex-start",g=u):m==="left"||m==="start"?(b="flex-start",p=u):(m==="right"||m==="end")&&(b="flex-end",g=u),i.position=this._cssPosition,i.marginLeft=l?"0":p,i.marginTop=c?"0":this._topOffset,i.marginBottom=this._bottomOffset,i.marginRight=l?"0":g,e.justifyContent=b,e.alignItems=c?"flex-start":this._alignItems}dispose(){if(this._isDisposed||!this._overlayRef)return;let i=this._overlayRef.overlayElement.style,e=this._overlayRef.hostElement,t=e.style;e.classList.remove(Pf),t.justifyContent=t.alignItems=i.marginTop=i.marginBottom=i.marginLeft=i.marginRight=i.position="",this._overlayRef=null,this._isDisposed=!0}},Hf=(()=>{class n{_injector=d(ie);constructor(){}global(){return Gr()}flexibleConnectedTo(e){return Wn(this._injector,e)}static \u0275fac=function(t){return new(t||n)};static \u0275prov=Q({token:n,factory:n.\u0275fac,providedIn:"root"})}return n})(),ia=new k("OVERLAY_DEFAULT_CONFIG");function un(n,i){n.get(Ve).load(zf);let e=n.get(Ws),t=n.get(de),r=n.get(ye),o=n.get(ei),a=n.get(Oe),s=n.get(be,null,{optional:!0})||n.get(Nt).createRenderer(null,null),l=new dn(i),c=n.get(ia,null,{optional:!0})?.usePopover??!0;l.direction=l.direction||a.value,"showPopover"in t.body?l.usePopover=i?.usePopover??c:l.usePopover=!1;let m=t.createElement("div"),u=t.createElement("div");m.id=r.getId("cdk-overlay-"),m.classList.add("cdk-overlay-pane"),u.appendChild(m),l.usePopover&&(u.setAttribute("popover","manual"),u.classList.add("cdk-overlay-popover"));let h=l.usePopover?l.positionStrategy?.getPopoverInsertionPoint?.():null;return Sd(h)?h.after(u):h?.type==="parent"?h.element.appendChild(u):e.getContainerElement().appendChild(u),new Ur(new ta(m,o,n),u,m,l,n.get(Y),n.get(Bf),t,n.get(Sm),n.get(jf),i?.disableAnimations??n.get(ba,null,{optional:!0})==="NoopAnimations",n.get(Yn),s)}var Uf=(()=>{class n{scrollStrategies=d(Lf);_positionBuilder=d(Hf);_injector=d(ie);constructor(){}create(e){return un(this._injector,e)}position(){return this._positionBuilder}static \u0275fac=function(t){return new(t||n)};static \u0275prov=Q({token:n,factory:n.\u0275fac,providedIn:"root"})}return n})(),tx=[{originX:"start",originY:"bottom",overlayX:"start",overlayY:"top"},{originX:"start",originY:"top",overlayX:"start",overlayY:"bottom"},{originX:"end",originY:"top",overlayX:"end",overlayY:"bottom"},{originX:"end",originY:"bottom",overlayX:"end",overlayY:"top"}],nx=new k("cdk-connected-overlay-scroll-strategy",{providedIn:"root",factory:()=>{let n=d(ie);return()=>mn(n)}}),Wr=(()=>{class n{elementRef=d(F);constructor(){}static \u0275fac=function(t){return new(t||n)};static \u0275dir=x({type:n,selectors:[["","cdk-overlay-origin",""],["","overlay-origin",""],["","cdkOverlayOrigin",""]],exportAs:["cdkOverlayOrigin"]})}return n})(),Wf=new k("cdk-connected-overlay-default-config"),qs=(()=>{class n{_dir=d(Oe,{optional:!0});_injector=d(ie);_overlayRef;_templatePortal;_backdropSubscription=Te.EMPTY;_attachSubscription=Te.EMPTY;_detachSubscription=Te.EMPTY;_positionSubscription=Te.EMPTY;_offsetX;_offsetY;_position;_scrollStrategyFactory=d(nx);_ngZone=d(Y);origin;positions;positionStrategy;get offsetX(){return this._offsetX}set offsetX(e){this._offsetX=e,this._position&&this._updatePositionStrategy(this._position)}get offsetY(){return this._offsetY}set offsetY(e){this._offsetY=e,this._position&&this._updatePositionStrategy(this._position)}width;height;minWidth;minHeight;backdropClass;panelClass;viewportMargin=0;scrollStrategy;open=!1;disableClose=!1;transformOriginSelector;hasBackdrop=!1;lockPosition=!1;flexibleDimensions=!1;growAfterOpen=!1;push=!1;disposeOnNavigation=!1;usePopover;matchWidth=!1;set _config(e){typeof e!="string"&&this._assignConfig(e)}backdropClick=new q;positionChange=new q;attach=new q;detach=new q;overlayKeydown=new q;overlayOutsideClick=new q;constructor(){let e=d(Fe),t=d(Qe),r=d(Wf,{optional:!0}),o=d(ia,{optional:!0});this.usePopover=o?.usePopover===!1?null:"global",this._templatePortal=new St(e,t),this.scrollStrategy=this._scrollStrategyFactory(),r&&this._assignConfig(r)}get overlayRef(){return this._overlayRef}get dir(){return this._dir?this._dir.value:"ltr"}ngOnDestroy(){this._attachSubscription.unsubscribe(),this._detachSubscription.unsubscribe(),this._backdropSubscription.unsubscribe(),this._positionSubscription.unsubscribe(),this._overlayRef?.dispose()}ngOnChanges(e){this._position&&(this._updatePositionStrategy(this._position),this._overlayRef?.updateSize({width:this._getWidth(),minWidth:this.minWidth,height:this.height,minHeight:this.minHeight}),e.origin&&this.open&&this._position.apply()),e.open&&(this.open?this.attachOverlay():this.detachOverlay())}_createOverlay(){(!this.positions||!this.positions.length)&&(this.positions=tx);let e=this._overlayRef=un(this._injector,this._buildConfig());this._attachSubscription=e.attachments().subscribe(()=>this.attach.emit()),this._detachSubscription=e.detachments().subscribe(()=>this.detach.emit()),e.keydownEvents().subscribe(t=>{this.overlayKeydown.next(t),t.keyCode===27&&!this.disableClose&&!Re(t)&&(t.preventDefault(),this.detachOverlay())}),this._overlayRef.outsidePointerEvents().subscribe(t=>{let r=this._getOriginElement(),o=ot(t);(!r||r!==o&&!r.contains(o))&&this.overlayOutsideClick.next(t)})}_buildConfig(){let e=this._position=this.positionStrategy||this._createPositionStrategy(),t=new dn({direction:this._dir||"ltr",positionStrategy:e,scrollStrategy:this.scrollStrategy,hasBackdrop:this.hasBackdrop,disposeOnNavigation:this.disposeOnNavigation,usePopover:!!this.usePopover});return(this.height||this.height===0)&&(t.height=this.height),(this.minWidth||this.minWidth===0)&&(t.minWidth=this.minWidth),(this.minHeight||this.minHeight===0)&&(t.minHeight=this.minHeight),this.backdropClass&&(t.backdropClass=this.backdropClass),this.panelClass&&(t.panelClass=this.panelClass),t}_updatePositionStrategy(e){let t=this.positions.map(r=>({originX:r.originX,originY:r.originY,overlayX:r.overlayX,overlayY:r.overlayY,offsetX:r.offsetX||this.offsetX,offsetY:r.offsetY||this.offsetY,panelClass:r.panelClass||void 0}));return e.setOrigin(this._getOrigin()).withPositions(t).withFlexibleDimensions(this.flexibleDimensions).withPush(this.push).withGrowAfterOpen(this.growAfterOpen).withViewportMargin(this.viewportMargin).withLockedPosition(this.lockPosition).withTransformOriginOn(this.transformOriginSelector).withPopoverLocation(this.usePopover===null?"global":this.usePopover)}_createPositionStrategy(){let e=Wn(this._injector,this._getOrigin());return this._updatePositionStrategy(e),e}_getOrigin(){return this.origin instanceof Wr?this.origin.elementRef:this.origin}_getOriginElement(){return this.origin instanceof Wr?this.origin.elementRef.nativeElement:this.origin instanceof F?this.origin.nativeElement:typeof Element<"u"&&this.origin instanceof Element?this.origin:null}_getWidth(){return this.width?this.width:this.matchWidth?this._getOriginElement()?.getBoundingClientRect?.().width:void 0}attachOverlay(){this._overlayRef||this._createOverlay();let e=this._overlayRef;e.getConfig().hasBackdrop=this.hasBackdrop,e.updateSize({width:this._getWidth()}),e.hasAttached()||e.attach(this._templatePortal),this.hasBackdrop?this._backdropSubscription=e.backdropClick().subscribe(t=>this.backdropClick.emit(t)):this._backdropSubscription.unsubscribe(),this._positionSubscription.unsubscribe(),this.positionChange.observers.length>0&&(this._positionSubscription=this._position.positionChanges.pipe(hm(()=>this.positionChange.observers.length>0)).subscribe(t=>{this._ngZone.run(()=>this.positionChange.emit(t)),this.positionChange.observers.length===0&&this._positionSubscription.unsubscribe()})),this.open=!0}detachOverlay(){this._overlayRef?.detach(),this._backdropSubscription.unsubscribe(),this._positionSubscription.unsubscribe(),this.open=!1}_assignConfig(e){this.origin=e.origin??this.origin,this.positions=e.positions??this.positions,this.positionStrategy=e.positionStrategy??this.positionStrategy,this.offsetX=e.offsetX??this.offsetX,this.offsetY=e.offsetY??this.offsetY,this.width=e.width??this.width,this.height=e.height??this.height,this.minWidth=e.minWidth??this.minWidth,this.minHeight=e.minHeight??this.minHeight,this.backdropClass=e.backdropClass??this.backdropClass,this.panelClass=e.panelClass??this.panelClass,this.viewportMargin=e.viewportMargin??this.viewportMargin,this.scrollStrategy=e.scrollStrategy??this.scrollStrategy,this.disableClose=e.disableClose??this.disableClose,this.transformOriginSelector=e.transformOriginSelector??this.transformOriginSelector,this.hasBackdrop=e.hasBackdrop??this.hasBackdrop,this.lockPosition=e.lockPosition??this.lockPosition,this.flexibleDimensions=e.flexibleDimensions??this.flexibleDimensions,this.growAfterOpen=e.growAfterOpen??this.growAfterOpen,this.push=e.push??this.push,this.disposeOnNavigation=e.disposeOnNavigation??this.disposeOnNavigation,this.usePopover=e.usePopover??this.usePopover,this.matchWidth=e.matchWidth??this.matchWidth}static \u0275fac=function(t){return new(t||n)};static \u0275dir=x({type:n,selectors:[["","cdk-connected-overlay",""],["","connected-overlay",""],["","cdkConnectedOverlay",""]],inputs:{origin:[0,"cdkConnectedOverlayOrigin","origin"],positions:[0,"cdkConnectedOverlayPositions","positions"],positionStrategy:[0,"cdkConnectedOverlayPositionStrategy","positionStrategy"],offsetX:[0,"cdkConnectedOverlayOffsetX","offsetX"],offsetY:[0,"cdkConnectedOverlayOffsetY","offsetY"],width:[0,"cdkConnectedOverlayWidth","width"],height:[0,"cdkConnectedOverlayHeight","height"],minWidth:[0,"cdkConnectedOverlayMinWidth","minWidth"],minHeight:[0,"cdkConnectedOverlayMinHeight","minHeight"],backdropClass:[0,"cdkConnectedOverlayBackdropClass","backdropClass"],panelClass:[0,"cdkConnectedOverlayPanelClass","panelClass"],viewportMargin:[0,"cdkConnectedOverlayViewportMargin","viewportMargin"],scrollStrategy:[0,"cdkConnectedOverlayScrollStrategy","scrollStrategy"],open:[0,"cdkConnectedOverlayOpen","open"],disableClose:[0,"cdkConnectedOverlayDisableClose","disableClose"],transformOriginSelector:[0,"cdkConnectedOverlayTransformOriginOn","transformOriginSelector"],hasBackdrop:[2,"cdkConnectedOverlayHasBackdrop","hasBackdrop",M],lockPosition:[2,"cdkConnectedOverlayLockPosition","lockPosition",M],flexibleDimensions:[2,"cdkConnectedOverlayFlexibleDimensions","flexibleDimensions",M],growAfterOpen:[2,"cdkConnectedOverlayGrowAfterOpen","growAfterOpen",M],push:[2,"cdkConnectedOverlayPush","push",M],disposeOnNavigation:[2,"cdkConnectedOverlayDisposeOnNavigation","disposeOnNavigation",M],usePopover:[0,"cdkConnectedOverlayUsePopover","usePopover"],matchWidth:[2,"cdkConnectedOverlayMatchWidth","matchWidth",M],_config:[0,"cdkConnectedOverlay","_config"]},outputs:{backdropClick:"backdropClick",positionChange:"positionChange",attach:"attach",detach:"detach",overlayKeydown:"overlayKeydown",overlayOutsideClick:"overlayOutsideClick"},exportAs:["cdkConnectedOverlay"],features:[ke]})}return n})(),Ut=(()=>{class n{static \u0275fac=function(t){return new(t||n)};static \u0275mod=L({type:n});static \u0275inj=N({providers:[Uf],imports:[J,Un,Jo,Jo]})}return n})();function ix(n,i){}var Ci=class{viewContainerRef;injector;id;role="dialog";panelClass="";hasBackdrop=!0;backdropClass="";disableClose=!1;closePredicate;width="";height="";minWidth;minHeight;maxWidth;maxHeight;positionStrategy;data=null;direction;ariaDescribedBy=null;ariaLabelledBy=null;ariaLabel=null;ariaModal=!1;autoFocus="first-tabbable";restoreFocus=!0;scrollStrategy;closeOnNavigation=!0;closeOnDestroy=!0;closeOnOverlayDetachments=!0;disableAnimations=!1;providers;container;templateContext};var Md=(()=>{class n extends Hr{_elementRef=d(F);_focusTrapFactory=d(sd);_config;_interactivityChecker=d(ad);_ngZone=d(Y);_focusMonitor=d(Dt);_renderer=d(be);_changeDetectorRef=d(_e);_injector=d(ie);_platform=d(me);_document=d(de);_portalOutlet;_focusTrapped=new P;_focusTrap=null;_elementFocusedBeforeDialogWasOpened=null;_closeInteractionType=null;_ariaLabelledByQueue=[];_isDestroyed=!1;constructor(){super(),this._config=d(Ci,{optional:!0})||new Ci,this._config.ariaLabelledBy&&this._ariaLabelledByQueue.push(this._config.ariaLabelledBy)}_addAriaLabelledBy(e){this._ariaLabelledByQueue.push(e),this._changeDetectorRef.markForCheck()}_removeAriaLabelledBy(e){let t=this._ariaLabelledByQueue.indexOf(e);t>-1&&(this._ariaLabelledByQueue.splice(t,1),this._changeDetectorRef.markForCheck())}_contentAttached(){this._initializeFocusTrap(),this._captureInitialFocus()}_captureInitialFocus(){this._trapFocus()}ngOnDestroy(){this._focusTrapped.complete(),this._isDestroyed=!0,this._restoreFocus()}attachComponentPortal(e){this._portalOutlet.hasAttached();let t=this._portalOutlet.attachComponentPortal(e);return this._contentAttached(),t}attachTemplatePortal(e){this._portalOutlet.hasAttached();let t=this._portalOutlet.attachTemplatePortal(e);return this._contentAttached(),t}attachDomPortal=e=>{this._portalOutlet.hasAttached();let t=this._portalOutlet.attachDomPortal(e);return this._contentAttached(),t};_recaptureFocus(){this._containsFocus()||this._trapFocus()}_forceFocus(e,t){this._interactivityChecker.isFocusable(e)||(e.tabIndex=-1,this._ngZone.runOutsideAngular(()=>{let r=()=>{o(),a(),e.removeAttribute("tabindex")},o=this._renderer.listen(e,"blur",r),a=this._renderer.listen(e,"mousedown",r)})),e.focus(t)}_focusByCssSelector(e,t){let r=this._elementRef.nativeElement.querySelector(e);r&&this._forceFocus(r,t)}_trapFocus(e){this._isDestroyed||Ie(()=>{let t=this._elementRef.nativeElement;switch(this._config.autoFocus){case!1:case"dialog":this._containsFocus()||t.focus(e);break;case!0:case"first-tabbable":this._focusTrap?.focusInitialElement(e)||this._focusDialogContainer(e);break;case"first-heading":this._focusByCssSelector('h1, h2, h3, h4, h5, h6, [role="heading"]',e);break;default:this._focusByCssSelector(this._config.autoFocus,e);break}this._focusTrapped.next()},{injector:this._injector})}_restoreFocus(){let e=this._config.restoreFocus,t=null;if(typeof e=="string"?t=this._document.querySelector(e):typeof e=="boolean"?t=e?this._elementFocusedBeforeDialogWasOpened:null:e&&(t=e),this._config.restoreFocus&&t&&typeof t.focus=="function"){let r=Qi(),o=this._elementRef.nativeElement;(!r||r===this._document.body||r===o||o.contains(r))&&(this._focusMonitor?(this._focusMonitor.focusVia(t,this._closeInteractionType),this._closeInteractionType=null):t.focus())}this._focusTrap&&this._focusTrap.destroy()}_focusDialogContainer(e){this._elementRef.nativeElement.focus?.(e)}_containsFocus(){let e=this._elementRef.nativeElement,t=Qi();return e===t||e.contains(t)}_initializeFocusTrap(){this._platform.isBrowser&&(this._focusTrap=this._focusTrapFactory.create(this._elementRef.nativeElement),this._document&&(this._elementFocusedBeforeDialogWasOpened=Qi()))}static \u0275fac=function(t){return new(t||n)};static \u0275cmp=j({type:n,selectors:[["cdk-dialog-container"]],viewQuery:function(t,r){if(t&1&&De(Hn,7),t&2){let o;T(o=I())&&(r._portalOutlet=o.first)}},hostAttrs:["tabindex","-1",1,"cdk-dialog-container"],hostVars:6,hostBindings:function(t,r){t&2&&G("id",r._config.id||null)("role",r._config.role)("aria-modal",r._config.ariaModal)("aria-labelledby",r._config.ariaLabel?null:r._ariaLabelledByQueue[0])("aria-label",r._config.ariaLabel)("aria-describedby",r._config.ariaDescribedBy||null)},features:[$],decls:1,vars:0,consts:[["cdkPortalOutlet",""]],template:function(t,r){t&1&&lt(0,ix,0,0,"ng-template",0)},dependencies:[Hn],styles:[`.cdk-dialog-container {
  display: block;
  width: 100%;
  height: 100%;
  min-height: inherit;
  max-height: inherit;
}
`],encapsulation:2})}return n})(),ra=class{overlayRef;config;componentInstance=null;componentRef=null;containerInstance;disableClose;closed=new P;backdropClick;keydownEvents;outsidePointerEvents;id;_detachSubscription;constructor(i,e){this.overlayRef=i,this.config=e,this.disableClose=e.disableClose,this.backdropClick=i.backdropClick(),this.keydownEvents=i.keydownEvents(),this.outsidePointerEvents=i.outsidePointerEvents(),this.id=e.id,this.keydownEvents.subscribe(t=>{t.keyCode===27&&!this.disableClose&&!Re(t)&&(t.preventDefault(),this.close(void 0,{focusOrigin:"keyboard"}))}),this.backdropClick.subscribe(()=>{!this.disableClose&&this._canClose()?this.close(void 0,{focusOrigin:"mouse"}):this.containerInstance._recaptureFocus?.()}),this._detachSubscription=i.detachments().subscribe(()=>{e.closeOnOverlayDetachments!==!1&&this.close()})}close(i,e){if(this._canClose(i)){let t=this.closed;this.containerInstance._closeInteractionType=e?.focusOrigin||"program",this._detachSubscription.unsubscribe(),this.overlayRef.dispose(),t.next(i),t.complete(),this.componentInstance=this.containerInstance=null}}updatePosition(){return this.overlayRef.updatePosition(),this}updateSize(i="",e=""){return this.overlayRef.updateSize({width:i,height:e}),this}addPanelClass(i){return this.overlayRef.addPanelClass(i),this}removePanelClass(i){return this.overlayRef.removePanelClass(i),this}_canClose(i){let e=this.config;return!!this.containerInstance&&(!e.closePredicate||e.closePredicate(i,e,this.componentInstance))}},rx=new k("DialogScrollStrategy",{providedIn:"root",factory:()=>{let n=d(ie);return()=>qr(n)}}),ox=new k("DialogData"),ax=new k("DefaultDialogConfig");function sx(n){let i=Se(n),e=new q;return{valueSignal:i,get value(){return i()},change:e,ngOnDestroy(){e.complete()}}}var Td=(()=>{class n{_injector=d(ie);_defaultOptions=d(ax,{optional:!0});_parentDialog=d(n,{optional:!0,skipSelf:!0});_overlayContainer=d(Ws);_idGenerator=d(ye);_openDialogsAtThisLevel=[];_afterAllClosedAtThisLevel=new P;_afterOpenedAtThisLevel=new P;_ariaHiddenElements=new Map;_scrollStrategy=d(rx);get openDialogs(){return this._parentDialog?this._parentDialog.openDialogs:this._openDialogsAtThisLevel}get afterOpened(){return this._parentDialog?this._parentDialog.afterOpened:this._afterOpenedAtThisLevel}afterAllClosed=Qn(()=>this.openDialogs.length?this._getAfterAllClosed():this._getAfterAllClosed().pipe(Me(void 0)));constructor(){}open(e,t){let r=this._defaultOptions||new Ci;t=f(f({},r),t),t.id=t.id||this._idGenerator.getId("cdk-dialog-"),t.id&&this.getDialogById(t.id);let o=this._getOverlayConfig(t),a=un(this._injector,o),s=new ra(a,t),l=this._attachContainer(a,s,t);if(s.containerInstance=l,!this.openDialogs.length){let c=this._overlayContainer.getContainerElement();l._focusTrapped?l._focusTrapped.pipe(at(1)).subscribe(()=>{this._hideNonDialogContentFromAssistiveTechnology(c)}):this._hideNonDialogContentFromAssistiveTechnology(c)}return this._attachDialogContent(e,s,l,t),this.openDialogs.push(s),s.closed.subscribe(()=>this._removeOpenDialog(s,!0)),this.afterOpened.next(s),s}closeAll(){Ed(this.openDialogs,e=>e.close())}getDialogById(e){return this.openDialogs.find(t=>t.id===e)}ngOnDestroy(){Ed(this._openDialogsAtThisLevel,e=>{e.config.closeOnDestroy===!1&&this._removeOpenDialog(e,!1)}),Ed(this._openDialogsAtThisLevel,e=>e.close()),this._afterAllClosedAtThisLevel.complete(),this._afterOpenedAtThisLevel.complete(),this._openDialogsAtThisLevel=[]}_getOverlayConfig(e){let t=new dn({positionStrategy:e.positionStrategy||Gr().centerHorizontally().centerVertically(),scrollStrategy:e.scrollStrategy||this._scrollStrategy(),panelClass:e.panelClass,hasBackdrop:e.hasBackdrop,direction:e.direction,minWidth:e.minWidth,minHeight:e.minHeight,maxWidth:e.maxWidth,maxHeight:e.maxHeight,width:e.width,height:e.height,disposeOnNavigation:e.closeOnNavigation,disableAnimations:e.disableAnimations});return e.backdropClass&&(t.backdropClass=e.backdropClass),t}_attachContainer(e,t,r){let o=r.injector||r.viewContainerRef?.injector,a=[{provide:Ci,useValue:r},{provide:ra,useValue:t},{provide:Ur,useValue:e}],s;r.container?typeof r.container=="function"?s=r.container:(s=r.container.type,a.push(...r.container.providers(r))):s=Md;let l=new wi(s,r.viewContainerRef,ie.create({parent:o||this._injector,providers:a}));return e.attach(l).instance}_attachDialogContent(e,t,r,o){if(e instanceof Fe){let a=this._createInjector(o,t,r,void 0),s={$implicit:o.data,dialogRef:t};o.templateContext&&(s=f(f({},s),typeof o.templateContext=="function"?o.templateContext():o.templateContext)),r.attachTemplatePortal(new St(e,null,s,a))}else{let a=this._createInjector(o,t,r,this._injector),s=r.attachComponentPortal(new wi(e,o.viewContainerRef,a));t.componentRef=s,t.componentInstance=s.instance}}_createInjector(e,t,r,o){let a=e.injector||e.viewContainerRef?.injector,s=[{provide:ox,useValue:e.data},{provide:ra,useValue:t}];return e.providers&&(typeof e.providers=="function"?s.push(...e.providers(t,e,r)):s.push(...e.providers)),e.direction&&(!a||!a.get(Oe,null,{optional:!0}))&&s.push({provide:Oe,useValue:sx(e.direction)}),ie.create({parent:a||o,providers:s})}_removeOpenDialog(e,t){let r=this.openDialogs.indexOf(e);r>-1&&(this.openDialogs.splice(r,1),this.openDialogs.length||(this._ariaHiddenElements.forEach((o,a)=>{o?a.setAttribute("aria-hidden",o):a.removeAttribute("aria-hidden")}),this._ariaHiddenElements.clear(),t&&this._getAfterAllClosed().next()))}_hideNonDialogContentFromAssistiveTechnology(e){if(e.parentElement){let t=e.parentElement.children;for(let r=t.length-1;r>-1;r--){let o=t[r];o!==e&&o.nodeName!=="SCRIPT"&&o.nodeName!=="STYLE"&&!o.hasAttribute("aria-live")&&!o.hasAttribute("popover")&&(this._ariaHiddenElements.set(o,o.getAttribute("aria-hidden")),o.setAttribute("aria-hidden","true"))}}}_getAfterAllClosed(){let e=this._parentDialog;return e?e._getAfterAllClosed():this._afterAllClosedAtThisLevel}static \u0275fac=function(t){return new(t||n)};static \u0275prov=Q({token:n,factory:n.\u0275fac,providedIn:"root"})}return n})();function Ed(n,i){let e=n.length;for(;e--;)i(n[e])}var qf=(()=>{class n{static \u0275fac=function(t){return new(t||n)};static \u0275mod=L({type:n});static \u0275inj=N({providers:[Td],imports:[Ut,Un,Go,Un]})}return n})();function lx(n,i){}var Qs=class{viewContainerRef;injector;id;role="dialog";panelClass="";hasBackdrop=!0;backdropClass="";disableClose=!1;closePredicate;width="";height="";minWidth;minHeight;maxWidth;maxHeight;position;data=null;direction;ariaDescribedBy=null;ariaLabelledBy=null;ariaLabel=null;ariaModal=!1;autoFocus="first-tabbable";restoreFocus=!0;delayFocusTrap=!0;scrollStrategy;closeOnNavigation=!0;enterAnimationDuration;exitAnimationDuration},Id="mdc-dialog--open",Gf="mdc-dialog--opening",Qf="mdc-dialog--closing",cx=150,dx=75,mx=(()=>{class n extends Md{_animationStateChanged=new q;_animationsEnabled=!xe();_actionSectionCount=0;_hostElement=this._elementRef.nativeElement;_enterAnimationDuration=this._animationsEnabled?Kf(this._config.enterAnimationDuration)??cx:0;_exitAnimationDuration=this._animationsEnabled?Kf(this._config.exitAnimationDuration)??dx:0;_animationTimer=null;_contentAttached(){super._contentAttached(),this._startOpenAnimation()}_startOpenAnimation(){this._animationStateChanged.emit({state:"opening",totalTime:this._enterAnimationDuration}),this._animationsEnabled?(this._hostElement.style.setProperty($f,`${this._enterAnimationDuration}ms`),this._requestAnimationFrame(()=>this._hostElement.classList.add(Gf,Id)),this._waitForAnimationToComplete(this._enterAnimationDuration,this._finishDialogOpen)):(this._hostElement.classList.add(Id),Promise.resolve().then(()=>this._finishDialogOpen()))}_startExitAnimation(){this._animationStateChanged.emit({state:"closing",totalTime:this._exitAnimationDuration}),this._hostElement.classList.remove(Id),this._animationsEnabled?(this._hostElement.style.setProperty($f,`${this._exitAnimationDuration}ms`),this._requestAnimationFrame(()=>this._hostElement.classList.add(Qf)),this._waitForAnimationToComplete(this._exitAnimationDuration,this._finishDialogClose)):Promise.resolve().then(()=>this._finishDialogClose())}_updateActionSectionCount(e){this._actionSectionCount+=e,this._changeDetectorRef.markForCheck()}_finishDialogOpen=()=>{this._clearAnimationClasses(),this._openAnimationDone(this._enterAnimationDuration)};_finishDialogClose=()=>{this._clearAnimationClasses(),this._animationStateChanged.emit({state:"closed",totalTime:this._exitAnimationDuration})};_clearAnimationClasses(){this._hostElement.classList.remove(Gf,Qf)}_waitForAnimationToComplete(e,t){this._animationTimer!==null&&clearTimeout(this._animationTimer),this._animationTimer=setTimeout(t,e)}_requestAnimationFrame(e){this._ngZone.runOutsideAngular(()=>{typeof requestAnimationFrame=="function"?requestAnimationFrame(e):e()})}_captureInitialFocus(){this._config.delayFocusTrap||this._trapFocus()}_openAnimationDone(e){this._config.delayFocusTrap&&this._trapFocus(),this._animationStateChanged.next({state:"opened",totalTime:e})}ngOnDestroy(){super.ngOnDestroy(),this._animationTimer!==null&&clearTimeout(this._animationTimer)}attachComponentPortal(e){let t=super.attachComponentPortal(e);return t.location.nativeElement.classList.add("mat-mdc-dialog-component-host"),t}static \u0275fac=(()=>{let e;return function(r){return(e||(e=pe(n)))(r||n)}})();static \u0275cmp=j({type:n,selectors:[["mat-dialog-container"]],hostAttrs:["tabindex","-1",1,"mat-mdc-dialog-container","mdc-dialog"],hostVars:10,hostBindings:function(t,r){t&2&&($e("id",r._config.id),G("aria-modal",r._config.ariaModal)("role",r._config.role)("aria-labelledby",r._config.ariaLabel?null:r._ariaLabelledByQueue[0])("aria-label",r._config.ariaLabel)("aria-describedby",r._config.ariaDescribedBy||null),B("_mat-animation-noopable",!r._animationsEnabled)("mat-mdc-dialog-container-with-actions",r._actionSectionCount>0))},features:[$],decls:3,vars:0,consts:[[1,"mat-mdc-dialog-inner-container","mdc-dialog__container"],[1,"mat-mdc-dialog-surface","mdc-dialog__surface"],["cdkPortalOutlet",""]],template:function(t,r){t&1&&(V(0,"div",0)(1,"div",1),lt(2,lx,0,0,"ng-template",2),H()())},dependencies:[Hn],styles:[`.mat-mdc-dialog-container {
  width: 100%;
  height: 100%;
  display: block;
  box-sizing: border-box;
  max-height: inherit;
  min-height: inherit;
  min-width: inherit;
  max-width: inherit;
  outline: 0;
}

.cdk-overlay-pane.mat-mdc-dialog-panel {
  max-width: var(--mat-dialog-container-max-width, 560px);
  min-width: var(--mat-dialog-container-min-width, 280px);
}
@media (max-width: 599px) {
  .cdk-overlay-pane.mat-mdc-dialog-panel {
    max-width: var(--mat-dialog-container-small-max-width, calc(100vw - 32px));
  }
}

.mat-mdc-dialog-inner-container {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-around;
  box-sizing: border-box;
  height: 100%;
  opacity: 0;
  transition: opacity linear var(--mat-dialog-transition-duration, 0ms);
  max-height: inherit;
  min-height: inherit;
  min-width: inherit;
  max-width: inherit;
}
.mdc-dialog--closing .mat-mdc-dialog-inner-container {
  transition: opacity 75ms linear;
  transform: none;
}
.mdc-dialog--open .mat-mdc-dialog-inner-container {
  opacity: 1;
}
._mat-animation-noopable .mat-mdc-dialog-inner-container {
  transition: none;
}

.mat-mdc-dialog-surface {
  display: flex;
  flex-direction: column;
  flex-grow: 0;
  flex-shrink: 0;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  position: relative;
  overflow-y: auto;
  outline: 0;
  transform: scale(0.8);
  transition: transform var(--mat-dialog-transition-duration, 0ms) cubic-bezier(0, 0, 0.2, 1);
  max-height: inherit;
  min-height: inherit;
  min-width: inherit;
  max-width: inherit;
  box-shadow: var(--mat-dialog-container-elevation-shadow, none);
  border-radius: var(--mat-dialog-container-shape, var(--mat-sys-corner-extra-large, 4px));
  background-color: var(--mat-dialog-container-color, var(--mat-sys-surface, white));
}
[dir=rtl] .mat-mdc-dialog-surface {
  text-align: right;
}
.mdc-dialog--open .mat-mdc-dialog-surface, .mdc-dialog--closing .mat-mdc-dialog-surface {
  transform: none;
}
._mat-animation-noopable .mat-mdc-dialog-surface {
  transition: none;
}
.mat-mdc-dialog-surface::before {
  position: absolute;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  top: 0;
  left: 0;
  border: 2px solid transparent;
  border-radius: inherit;
  content: "";
  pointer-events: none;
}

.mat-mdc-dialog-title {
  display: block;
  position: relative;
  flex-shrink: 0;
  box-sizing: border-box;
  margin: 0 0 1px;
  padding: var(--mat-dialog-headline-padding, 6px 24px 13px);
}
.mat-mdc-dialog-title::before {
  display: inline-block;
  width: 0;
  height: 40px;
  content: "";
  vertical-align: 0;
}
[dir=rtl] .mat-mdc-dialog-title {
  text-align: right;
}
.mat-mdc-dialog-container .mat-mdc-dialog-title {
  color: var(--mat-dialog-subhead-color, var(--mat-sys-on-surface, rgba(0, 0, 0, 0.87)));
  font-family: var(--mat-dialog-subhead-font, var(--mat-sys-headline-small-font, inherit));
  line-height: var(--mat-dialog-subhead-line-height, var(--mat-sys-headline-small-line-height, 1.5rem));
  font-size: var(--mat-dialog-subhead-size, var(--mat-sys-headline-small-size, 1rem));
  font-weight: var(--mat-dialog-subhead-weight, var(--mat-sys-headline-small-weight, 400));
  letter-spacing: var(--mat-dialog-subhead-tracking, var(--mat-sys-headline-small-tracking, 0.03125em));
}

.mat-mdc-dialog-content {
  display: block;
  flex-grow: 1;
  box-sizing: border-box;
  margin: 0;
  overflow: auto;
  max-height: 65vh;
}
.mat-mdc-dialog-content > :first-child {
  margin-top: 0;
}
.mat-mdc-dialog-content > :last-child {
  margin-bottom: 0;
}
.mat-mdc-dialog-container .mat-mdc-dialog-content {
  color: var(--mat-dialog-supporting-text-color, var(--mat-sys-on-surface-variant, rgba(0, 0, 0, 0.6)));
  font-family: var(--mat-dialog-supporting-text-font, var(--mat-sys-body-medium-font, inherit));
  line-height: var(--mat-dialog-supporting-text-line-height, var(--mat-sys-body-medium-line-height, 1.5rem));
  font-size: var(--mat-dialog-supporting-text-size, var(--mat-sys-body-medium-size, 1rem));
  font-weight: var(--mat-dialog-supporting-text-weight, var(--mat-sys-body-medium-weight, 400));
  letter-spacing: var(--mat-dialog-supporting-text-tracking, var(--mat-sys-body-medium-tracking, 0.03125em));
}
.mat-mdc-dialog-container .mat-mdc-dialog-content {
  padding: var(--mat-dialog-content-padding, 20px 24px);
}
.mat-mdc-dialog-container-with-actions .mat-mdc-dialog-content {
  padding: var(--mat-dialog-with-actions-content-padding, 20px 24px 0);
}
.mat-mdc-dialog-container .mat-mdc-dialog-title + .mat-mdc-dialog-content {
  padding-top: 0;
}

.mat-mdc-dialog-actions {
  display: flex;
  position: relative;
  flex-shrink: 0;
  flex-wrap: wrap;
  align-items: center;
  box-sizing: border-box;
  min-height: 52px;
  margin: 0;
  border-top: 1px solid transparent;
  padding: var(--mat-dialog-actions-padding, 16px 24px);
  justify-content: var(--mat-dialog-actions-alignment, flex-end);
}
@media (forced-colors: active) {
  .mat-mdc-dialog-actions {
    border-top-color: CanvasText;
  }
}
.mat-mdc-dialog-actions.mat-mdc-dialog-actions-align-start, .mat-mdc-dialog-actions[align=start] {
  justify-content: start;
}
.mat-mdc-dialog-actions.mat-mdc-dialog-actions-align-center, .mat-mdc-dialog-actions[align=center] {
  justify-content: center;
}
.mat-mdc-dialog-actions.mat-mdc-dialog-actions-align-end, .mat-mdc-dialog-actions[align=end] {
  justify-content: flex-end;
}
.mat-mdc-dialog-actions .mat-button-base + .mat-button-base,
.mat-mdc-dialog-actions .mat-mdc-button-base + .mat-mdc-button-base {
  margin-left: 8px;
}
[dir=rtl] .mat-mdc-dialog-actions .mat-button-base + .mat-button-base,
[dir=rtl] .mat-mdc-dialog-actions .mat-mdc-button-base + .mat-mdc-button-base {
  margin-left: 0;
  margin-right: 8px;
}

.mat-mdc-dialog-component-host {
  display: contents;
}
`],encapsulation:2})}return n})(),$f="--mat-dialog-transition-duration";function Kf(n){return n==null?null:typeof n=="number"?n:n.endsWith("ms")?It(n.substring(0,n.length-2)):n.endsWith("s")?It(n.substring(0,n.length-1))*1e3:n==="0"?0:null}var Gs=(function(n){return n[n.OPEN=0]="OPEN",n[n.CLOSING=1]="CLOSING",n[n.CLOSED=2]="CLOSED",n})(Gs||{}),oa=class{_ref;_config;_containerInstance;componentInstance;componentRef=null;disableClose;id;_afterOpened=new rr(1);_beforeClosed=new rr(1);_result;_closeFallbackTimeout;_state=Gs.OPEN;_closeInteractionType;constructor(i,e,t){this._ref=i,this._config=e,this._containerInstance=t,this.disableClose=e.disableClose,this.id=i.id,i.addPanelClass("mat-mdc-dialog-panel"),t._animationStateChanged.pipe(Ce(r=>r.state==="opened"),at(1)).subscribe(()=>{this._afterOpened.next(),this._afterOpened.complete()}),t._animationStateChanged.pipe(Ce(r=>r.state==="closed"),at(1)).subscribe(()=>{clearTimeout(this._closeFallbackTimeout),this._finishDialogClose()}),i.overlayRef.detachments().subscribe(()=>{this._beforeClosed.next(this._result),this._beforeClosed.complete(),this._finishDialogClose()}),Ue(this.backdropClick(),this.keydownEvents().pipe(Ce(r=>r.keyCode===27&&!this.disableClose&&!Re(r)))).subscribe(r=>{this.disableClose||(r.preventDefault(),Yf(this,r.type==="keydown"?"keyboard":"mouse"))})}close(i){let e=this._config.closePredicate;e&&!e(i,this._config,this.componentInstance)||(this._result=i,this._containerInstance._animationStateChanged.pipe(Ce(t=>t.state==="closing"),at(1)).subscribe(t=>{this._beforeClosed.next(i),this._beforeClosed.complete(),this._ref.overlayRef.detachBackdrop(),this._closeFallbackTimeout=setTimeout(()=>this._finishDialogClose(),t.totalTime+100)}),this._state=Gs.CLOSING,this._containerInstance._startExitAnimation())}afterOpened(){return this._afterOpened}afterClosed(){return this._ref.closed}beforeClosed(){return this._beforeClosed}backdropClick(){return this._ref.backdropClick}keydownEvents(){return this._ref.keydownEvents}updatePosition(i){let e=this._ref.config.positionStrategy;return i&&(i.left||i.right)?i.left?e.left(i.left):e.right(i.right):e.centerHorizontally(),i&&(i.top||i.bottom)?i.top?e.top(i.top):e.bottom(i.bottom):e.centerVertically(),this._ref.updatePosition(),this}updateSize(i="",e=""){return this._ref.updateSize(i,e),this}addPanelClass(i){return this._ref.addPanelClass(i),this}removePanelClass(i){return this._ref.removePanelClass(i),this}getState(){return this._state}_finishDialogClose(){this._state=Gs.CLOSED,this._ref.close(this._result,{focusOrigin:this._closeInteractionType}),this.componentInstance=null}};function Yf(n,i,e){return n._closeInteractionType=i,n.close(e)}var ux=new k("MatMdcDialogData"),hx=new k("mat-mdc-dialog-default-options"),px=new k("mat-mdc-dialog-scroll-strategy",{providedIn:"root",factory:()=>{let n=d(ie);return()=>qr(n)}}),Ad=(()=>{class n{_defaultOptions=d(hx,{optional:!0});_scrollStrategy=d(px);_parentDialog=d(n,{optional:!0,skipSelf:!0});_idGenerator=d(ye);_injector=d(ie);_dialog=d(Td);_animationsDisabled=xe();_openDialogsAtThisLevel=[];_afterAllClosedAtThisLevel=new P;_afterOpenedAtThisLevel=new P;dialogConfigClass=Qs;_dialogRefConstructor;_dialogContainerType;_dialogDataToken;get openDialogs(){return this._parentDialog?this._parentDialog.openDialogs:this._openDialogsAtThisLevel}get afterOpened(){return this._parentDialog?this._parentDialog.afterOpened:this._afterOpenedAtThisLevel}_getAfterAllClosed(){let e=this._parentDialog;return e?e._getAfterAllClosed():this._afterAllClosedAtThisLevel}afterAllClosed=Qn(()=>this.openDialogs.length?this._getAfterAllClosed():this._getAfterAllClosed().pipe(Me(void 0)));constructor(){this._dialogRefConstructor=oa,this._dialogContainerType=mx,this._dialogDataToken=ux}open(e,t){let r;t=f(f({},this._defaultOptions||new Qs),t),t.id=t.id||this._idGenerator.getId("mat-mdc-dialog-"),t.scrollStrategy=t.scrollStrategy||this._scrollStrategy();let o=this._dialog.open(e,S(f({},t),{positionStrategy:Gr(this._injector).centerHorizontally().centerVertically(),disableClose:!0,closePredicate:void 0,closeOnDestroy:!1,closeOnOverlayDetachments:!1,disableAnimations:this._animationsDisabled||t.enterAnimationDuration?.toLocaleString()==="0"||t.exitAnimationDuration?.toString()==="0",container:{type:this._dialogContainerType,providers:()=>[{provide:this.dialogConfigClass,useValue:t},{provide:Ci,useValue:t}]},templateContext:()=>({dialogRef:r}),providers:(a,s,l)=>(r=new this._dialogRefConstructor(a,t,l),r.updatePosition(t?.position),[{provide:this._dialogContainerType,useValue:l},{provide:this._dialogDataToken,useValue:s.data},{provide:this._dialogRefConstructor,useValue:r}])}));return r.componentRef=o.componentRef,r.componentInstance=o.componentInstance,this.openDialogs.push(r),this.afterOpened.next(r),r.afterClosed().subscribe(()=>{let a=this.openDialogs.indexOf(r);a>-1&&(this.openDialogs.splice(a,1),this.openDialogs.length||this._getAfterAllClosed().next())}),r}closeAll(){this._closeDialogs(this.openDialogs)}getDialogById(e){return this.openDialogs.find(t=>t.id===e)}ngOnDestroy(){this._closeDialogs(this._openDialogsAtThisLevel),this._afterAllClosedAtThisLevel.complete(),this._afterOpenedAtThisLevel.complete()}_closeDialogs(e){let t=e.length;for(;t--;)e[t].close()}static \u0275fac=function(t){return new(t||n)};static \u0275prov=Q({token:n,factory:n.\u0275fac,providedIn:"root"})}return n})(),B2=(()=>{class n{dialogRef=d(oa,{optional:!0});_elementRef=d(F);_dialog=d(Ad);ariaLabel;type="button";dialogResult;_matDialogClose;constructor(){}ngOnInit(){this.dialogRef||(this.dialogRef=Zf(this._elementRef,this._dialog.openDialogs))}ngOnChanges(e){let t=e._matDialogClose||e._matDialogCloseResult;t&&(this.dialogResult=t.currentValue)}_onButtonClick(e){Yf(this.dialogRef,e.screenX===0&&e.screenY===0?"keyboard":"mouse",this.dialogResult)}static \u0275fac=function(t){return new(t||n)};static \u0275dir=x({type:n,selectors:[["","mat-dialog-close",""],["","matDialogClose",""]],hostVars:2,hostBindings:function(t,r){t&1&&X("click",function(a){return r._onButtonClick(a)}),t&2&&G("aria-label",r.ariaLabel||null)("type",r.type)},inputs:{ariaLabel:[0,"aria-label","ariaLabel"],type:"type",dialogResult:[0,"mat-dialog-close","dialogResult"],_matDialogClose:[0,"matDialogClose","_matDialogClose"]},exportAs:["matDialogClose"],features:[ke]})}return n})(),Xf=(()=>{class n{_dialogRef=d(oa,{optional:!0});_elementRef=d(F);_dialog=d(Ad);constructor(){}ngOnInit(){this._dialogRef||(this._dialogRef=Zf(this._elementRef,this._dialog.openDialogs)),this._dialogRef&&Promise.resolve().then(()=>{this._onAdd()})}ngOnDestroy(){this._dialogRef?._containerInstance&&Promise.resolve().then(()=>{this._onRemove()})}static \u0275fac=function(t){return new(t||n)};static \u0275dir=x({type:n})}return n})(),j2=(()=>{class n extends Xf{id=d(ye).getId("mat-mdc-dialog-title-");_onAdd(){this._dialogRef._containerInstance?._addAriaLabelledBy?.(this.id)}_onRemove(){this._dialogRef?._containerInstance?._removeAriaLabelledBy?.(this.id)}static \u0275fac=(()=>{let e;return function(r){return(e||(e=pe(n)))(r||n)}})();static \u0275dir=x({type:n,selectors:[["","mat-dialog-title",""],["","matDialogTitle",""]],hostAttrs:[1,"mat-mdc-dialog-title","mdc-dialog__title"],hostVars:1,hostBindings:function(t,r){t&2&&$e("id",r.id)},inputs:{id:"id"},exportAs:["matDialogTitle"],features:[$]})}return n})(),z2=(()=>{class n{static \u0275fac=function(t){return new(t||n)};static \u0275dir=x({type:n,selectors:[["","mat-dialog-content",""],["mat-dialog-content"],["","matDialogContent",""]],hostAttrs:[1,"mat-mdc-dialog-content","mdc-dialog__content"],features:[bm([zr])]})}return n})(),H2=(()=>{class n extends Xf{align;_onAdd(){this._dialogRef._containerInstance?._updateActionSectionCount?.(1)}_onRemove(){this._dialogRef._containerInstance?._updateActionSectionCount?.(-1)}static \u0275fac=(()=>{let e;return function(r){return(e||(e=pe(n)))(r||n)}})();static \u0275dir=x({type:n,selectors:[["","mat-dialog-actions",""],["mat-dialog-actions"],["","matDialogActions",""]],hostAttrs:[1,"mat-mdc-dialog-actions","mdc-dialog__actions"],hostVars:6,hostBindings:function(t,r){t&2&&B("mat-mdc-dialog-actions-align-start",r.align==="start")("mat-mdc-dialog-actions-align-center",r.align==="center")("mat-mdc-dialog-actions-align-end",r.align==="end")},inputs:{align:"align"},features:[$]})}return n})();function Zf(n,i){let e=n.nativeElement.parentElement;for(;e&&!e.classList.contains("mat-mdc-dialog-container");)e=e.parentElement;return e?i.find(t=>t.id===e.id):null}var Jf=(()=>{class n{static \u0275fac=function(t){return new(t||n)};static \u0275mod=L({type:n});static \u0275inj=N({providers:[Ad],imports:[qf,Ut,Un,J]})}return n})();var tr=(()=>{class n{static \u0275fac=function(t){return new(t||n)};static \u0275mod=L({type:n});static \u0275inj=N({imports:[Es,Df,J]})}return n})();function eg(n){return Error(`Unable to find icon with the name "${n}"`)}function fx(){return Error("Could not find HttpClient for use with Angular Material icons. Please add provideHttpClient() to your providers.")}function tg(n){return Error(`The URL provided to MatIconRegistry was not trusted as a resource URL via Angular's DomSanitizer. Attempted URL was "${n}".`)}function ng(n){return Error(`The literal provided to MatIconRegistry was not trusted as safe HTML by Angular's DomSanitizer. Attempted literal was "${n}".`)}var qn=class{url;svgText;options;svgElement=null;constructor(i,e,t){this.url=i,this.svgText=e,this.options=t}},rg=(()=>{class n{_httpClient;_sanitizer;_errorHandler;_document;_svgIconConfigs=new Map;_iconSetConfigs=new Map;_cachedIconsByUrl=new Map;_inProgressUrlFetches=new Map;_fontCssClassesByAlias=new Map;_resolvers=[];_defaultFontSetClass=["material-icons","mat-ligature-font"];constructor(e,t,r,o){this._httpClient=e,this._sanitizer=t,this._errorHandler=o,this._document=r}addSvgIcon(e,t,r){return this.addSvgIconInNamespace("",e,t,r)}addSvgIconLiteral(e,t,r){return this.addSvgIconLiteralInNamespace("",e,t,r)}addSvgIconInNamespace(e,t,r,o){return this._addSvgIconConfig(e,t,new qn(r,null,o))}addSvgIconResolver(e){return this._resolvers.push(e),this}addSvgIconLiteralInNamespace(e,t,r,o){let a=this._sanitizer.sanitize(Xn.HTML,r);if(!a)throw ng(r);let s=$i(a);return this._addSvgIconConfig(e,t,new qn("",s,o))}addSvgIconSet(e,t){return this.addSvgIconSetInNamespace("",e,t)}addSvgIconSetLiteral(e,t){return this.addSvgIconSetLiteralInNamespace("",e,t)}addSvgIconSetInNamespace(e,t,r){return this._addSvgIconSetConfig(e,new qn(t,null,r))}addSvgIconSetLiteralInNamespace(e,t,r){let o=this._sanitizer.sanitize(Xn.HTML,t);if(!o)throw ng(t);let a=$i(o);return this._addSvgIconSetConfig(e,new qn("",a,r))}registerFontClassAlias(e,t=e){return this._fontCssClassesByAlias.set(e,t),this}classNameForFontAlias(e){return this._fontCssClassesByAlias.get(e)||e}setDefaultFontSetClass(...e){return this._defaultFontSetClass=e,this}getDefaultFontSetClass(){return this._defaultFontSetClass}getSvgIconFromUrl(e){let t=this._sanitizer.sanitize(Xn.RESOURCE_URL,e);if(!t)throw tg(e);let r=this._cachedIconsByUrl.get(t);return r?we($s(r)):this._loadSvgIconFromConfig(new qn(e,null)).pipe(st(o=>this._cachedIconsByUrl.set(t,o)),ne(o=>$s(o)))}getNamedSvgIcon(e,t=""){let r=ig(t,e),o=this._svgIconConfigs.get(r);if(o)return this._getSvgFromConfig(o);if(o=this._getIconConfigFromResolvers(t,e),o)return this._svgIconConfigs.set(r,o),this._getSvgFromConfig(o);let a=this._iconSetConfigs.get(t);return a?this._getSvgFromIconSetConfigs(e,a):ua(eg(r))}ngOnDestroy(){this._resolvers=[],this._svgIconConfigs.clear(),this._iconSetConfigs.clear(),this._cachedIconsByUrl.clear()}_getSvgFromConfig(e){return e.svgText?we($s(this._svgElementFromConfig(e))):this._loadSvgIconFromConfig(e).pipe(ne(t=>$s(t)))}_getSvgFromIconSetConfigs(e,t){let r=this._extractIconWithNameFromAnySet(e,t);if(r)return we(r);let o=t.filter(a=>!a.svgText).map(a=>this._loadSvgIconSetFromConfig(a).pipe($n(s=>{let c=`Loading icon set URL: ${this._sanitizer.sanitize(Xn.RESOURCE_URL,a.url)} failed: ${s.message}`;return this._errorHandler.handleError(new Error(c)),we(null)})));return Di(o).pipe(ne(()=>{let a=this._extractIconWithNameFromAnySet(e,t);if(!a)throw eg(e);return a}))}_extractIconWithNameFromAnySet(e,t){for(let r=t.length-1;r>=0;r--){let o=t[r];if(o.svgText&&o.svgText.toString().indexOf(e)>-1){let a=this._svgElementFromConfig(o),s=this._extractSvgIconFromSet(a,e,o.options);if(s)return s}}return null}_loadSvgIconFromConfig(e){return this._fetchIcon(e).pipe(st(t=>e.svgText=t),ne(()=>this._svgElementFromConfig(e)))}_loadSvgIconSetFromConfig(e){return e.svgText?we(null):this._fetchIcon(e).pipe(st(t=>e.svgText=t))}_extractSvgIconFromSet(e,t,r){let o=e.querySelector(`[id="${t}"]`);if(!o)return null;let a=o.cloneNode(!0);if(a.removeAttribute("id"),a.nodeName.toLowerCase()==="svg")return this._setSvgAttributes(a,r);if(a.nodeName.toLowerCase()==="symbol")return this._setSvgAttributes(this._toSvgElement(a),r);let s=this._svgElementFromString($i("<svg></svg>"));return s.appendChild(a),this._setSvgAttributes(s,r)}_svgElementFromString(e){let t=this._document.createElement("DIV");t.innerHTML=e;let r=t.querySelector("svg");if(!r)throw Error("<svg> tag not found");return r}_toSvgElement(e){let t=this._svgElementFromString($i("<svg></svg>")),r=e.attributes;for(let o=0;o<r.length;o++){let{name:a,value:s}=r[o];a!=="id"&&t.setAttribute(a,s)}for(let o=0;o<e.childNodes.length;o++)e.childNodes[o].nodeType===this._document.ELEMENT_NODE&&t.appendChild(e.childNodes[o].cloneNode(!0));return t}_setSvgAttributes(e,t){return e.setAttribute("fit",""),e.setAttribute("height","100%"),e.setAttribute("width","100%"),e.setAttribute("preserveAspectRatio","xMidYMid meet"),e.setAttribute("focusable","false"),t&&t.viewBox&&e.setAttribute("viewBox",t.viewBox),e}_fetchIcon(e){let{url:t,options:r}=e,o=r?.withCredentials??!1;if(!this._httpClient)throw fx();if(t==null)throw Error(`Cannot fetch icon from URL "${t}".`);let a=this._sanitizer.sanitize(Xn.RESOURCE_URL,t);if(!a)throw tg(t);let s=this._inProgressUrlFetches.get(a);if(s)return s;let l=this._httpClient.get(a,{responseType:"text",withCredentials:o}).pipe(ne(c=>$i(c)),pa(()=>this._inProgressUrlFetches.delete(a)),kn());return this._inProgressUrlFetches.set(a,l),l}_addSvgIconConfig(e,t,r){return this._svgIconConfigs.set(ig(e,t),r),this}_addSvgIconSetConfig(e,t){let r=this._iconSetConfigs.get(e);return r?r.push(t):this._iconSetConfigs.set(e,[t]),this}_svgElementFromConfig(e){if(!e.svgElement){let t=this._svgElementFromString(e.svgText);this._setSvgAttributes(t,e.options),e.svgElement=t}return e.svgElement}_getIconConfigFromResolvers(e,t){for(let r=0;r<this._resolvers.length;r++){let o=this._resolvers[r](t,e);if(o)return gx(o)?new qn(o.url,null,o.options):new qn(o,null)}}static \u0275fac=function(t){return new(t||n)(qe(Tm,8),qe(ka),qe(de,8),qe(ga))};static \u0275prov=Q({token:n,factory:n.\u0275fac,providedIn:"root"})}return n})();function $s(n){return n.cloneNode(!0)}function ig(n,i){return n+":"+i}function gx(n){return!!(n.url&&n.options)}var _x=["*"],bx=new k("MAT_ICON_DEFAULT_OPTIONS"),vx=new k("mat-icon-location",{providedIn:"root",factory:()=>{let n=d(de),i=n?n.location:null;return{getPathname:()=>i?i.pathname+i.search:""}}}),og=["clip-path","color-profile","src","cursor","fill","filter","marker","marker-start","marker-mid","marker-end","mask","stroke"],yx=og.map(n=>`[${n}]`).join(", "),xx=/^url\(['"]?#(.*?)['"]?\)$/,gj=(()=>{class n{_elementRef=d(F);_iconRegistry=d(rg);_location=d(vx);_errorHandler=d(ga);_defaultColor;get color(){return this._color||this._defaultColor}set color(e){this._color=e}_color;inline=!1;get svgIcon(){return this._svgIcon}set svgIcon(e){e!==this._svgIcon&&(e?this._updateSvgIcon(e):this._svgIcon&&this._clearSvgElement(),this._svgIcon=e)}_svgIcon;get fontSet(){return this._fontSet}set fontSet(e){let t=this._cleanupFontValue(e);t!==this._fontSet&&(this._fontSet=t,this._updateFontIconClasses())}_fontSet;get fontIcon(){return this._fontIcon}set fontIcon(e){let t=this._cleanupFontValue(e);t!==this._fontIcon&&(this._fontIcon=t,this._updateFontIconClasses())}_fontIcon;_previousFontSetClass=[];_previousFontIconClass;_svgName=null;_svgNamespace=null;_previousPath;_elementsWithExternalReferences;_currentIconFetch=Te.EMPTY;constructor(){let e=d(new gn("aria-hidden"),{optional:!0}),t=d(bx,{optional:!0});t&&(t.color&&(this.color=this._defaultColor=t.color),t.fontSet&&(this.fontSet=t.fontSet)),e||this._elementRef.nativeElement.setAttribute("aria-hidden","true")}_splitIconName(e){if(!e)return["",""];let t=e.split(":");switch(t.length){case 1:return["",t[0]];case 2:return t;default:throw Error(`Invalid icon name: "${e}"`)}}ngOnInit(){this._updateFontIconClasses()}ngAfterViewChecked(){let e=this._elementsWithExternalReferences;if(e&&e.size){let t=this._location.getPathname();t!==this._previousPath&&(this._previousPath=t,this._prependPathToReferences(t))}}ngOnDestroy(){this._currentIconFetch.unsubscribe(),this._elementsWithExternalReferences&&this._elementsWithExternalReferences.clear()}_usingFontIcon(){return!this.svgIcon}_setSvgElement(e){this._clearSvgElement();let t=this._location.getPathname();this._previousPath=t,this._cacheChildrenWithExternalReferences(e),this._prependPathToReferences(t),this._elementRef.nativeElement.appendChild(e)}_clearSvgElement(){let e=this._elementRef.nativeElement,t=e.childNodes.length;for(this._elementsWithExternalReferences&&this._elementsWithExternalReferences.clear();t--;){let r=e.childNodes[t];(r.nodeType!==1||r.nodeName.toLowerCase()==="svg")&&r.remove()}}_updateFontIconClasses(){if(!this._usingFontIcon())return;let e=this._elementRef.nativeElement,t=(this.fontSet?this._iconRegistry.classNameForFontAlias(this.fontSet).split(/ +/):this._iconRegistry.getDefaultFontSetClass()).filter(r=>r.length>0);this._previousFontSetClass.forEach(r=>e.classList.remove(r)),t.forEach(r=>e.classList.add(r)),this._previousFontSetClass=t,this.fontIcon!==this._previousFontIconClass&&!t.includes("mat-ligature-font")&&(this._previousFontIconClass&&e.classList.remove(this._previousFontIconClass),this.fontIcon&&e.classList.add(this.fontIcon),this._previousFontIconClass=this.fontIcon)}_cleanupFontValue(e){return typeof e=="string"?e.trim().split(" ")[0]:e}_prependPathToReferences(e){let t=this._elementsWithExternalReferences;t&&t.forEach((r,o)=>{r.forEach(a=>{o.setAttribute(a.name,`url('${e}#${a.value}')`)})})}_cacheChildrenWithExternalReferences(e){let t=e.querySelectorAll(yx),r=this._elementsWithExternalReferences=this._elementsWithExternalReferences||new Map;for(let o=0;o<t.length;o++)og.forEach(a=>{let s=t[o],l=s.getAttribute(a),c=l?l.match(xx):null;if(c){let m=r.get(s);m||(m=[],r.set(s,m)),m.push({name:a,value:c[1]})}})}_updateSvgIcon(e){if(this._svgNamespace=null,this._svgName=null,this._currentIconFetch.unsubscribe(),e){let[t,r]=this._splitIconName(e);t&&(this._svgNamespace=t),r&&(this._svgName=r),this._currentIconFetch=this._iconRegistry.getNamedSvgIcon(r,t).pipe(at(1)).subscribe(o=>this._setSvgElement(o),o=>{let a=`Error retrieving icon ${t}:${r}! ${o.message}`;this._errorHandler.handleError(new Error(a))})}}static \u0275fac=function(t){return new(t||n)};static \u0275cmp=j({type:n,selectors:[["mat-icon"]],hostAttrs:["role","img",1,"mat-icon","notranslate"],hostVars:10,hostBindings:function(t,r){t&2&&(G("data-mat-icon-type",r._usingFontIcon()?"font":"svg")("data-mat-icon-name",r._svgName||r.fontIcon)("data-mat-icon-namespace",r._svgNamespace||r.fontSet)("fontIcon",r._usingFontIcon()?r.fontIcon:null),ze(r.color?"mat-"+r.color:""),B("mat-icon-inline",r.inline)("mat-icon-no-color",r.color!=="primary"&&r.color!=="accent"&&r.color!=="warn"))},inputs:{color:"color",inline:[2,"inline","inline",M],svgIcon:"svgIcon",fontSet:"fontSet",fontIcon:"fontIcon"},exportAs:["matIcon"],ngContentSelectors:_x,decls:1,vars:0,template:function(t,r){t&1&&(re(),U(0))},styles:[`mat-icon, mat-icon.mat-primary, mat-icon.mat-accent, mat-icon.mat-warn {
  color: var(--mat-icon-color, inherit);
}

.mat-icon {
  -webkit-user-select: none;
  user-select: none;
  background-repeat: no-repeat;
  display: inline-block;
  fill: currentColor;
  height: 24px;
  width: 24px;
  overflow: hidden;
}
.mat-icon.mat-icon-inline {
  font-size: inherit;
  height: inherit;
  line-height: inherit;
  width: inherit;
}
.mat-icon.mat-ligature-font[fontIcon]::before {
  content: attr(fontIcon);
}

[dir=rtl] .mat-icon-rtl-mirror {
  transform: scale(-1, 1);
}

.mat-form-field:not(.mat-form-field-appearance-legacy) .mat-form-field-prefix .mat-icon,
.mat-form-field:not(.mat-form-field-appearance-legacy) .mat-form-field-suffix .mat-icon {
  display: block;
}
.mat-form-field:not(.mat-form-field-appearance-legacy) .mat-form-field-prefix .mat-icon-button .mat-icon,
.mat-form-field:not(.mat-form-field-appearance-legacy) .mat-form-field-suffix .mat-icon-button .mat-icon {
  margin: auto;
}
`],encapsulation:2,changeDetection:0})}return n})(),ag=(()=>{class n{static \u0275fac=function(t){return new(t||n)};static \u0275mod=L({type:n});static \u0275inj=N({imports:[J]})}return n})();var wx=(()=>{class n{static \u0275fac=function(t){return new(t||n)};static \u0275cmp=j({type:n,selectors:[["ng-component"]],hostAttrs:["cdk-text-field-style-loader",""],decls:0,vars:0,template:function(t,r){},styles:[`textarea.cdk-textarea-autosize {
  resize: none;
}

textarea.cdk-textarea-autosize-measuring {
  padding: 2px 0 !important;
  box-sizing: content-box !important;
  height: auto !important;
  overflow: hidden !important;
}

textarea.cdk-textarea-autosize-measuring-firefox {
  padding: 2px 0 !important;
  box-sizing: content-box !important;
  height: 0 !important;
}

@keyframes cdk-text-field-autofill-start { /*!*/ }
@keyframes cdk-text-field-autofill-end { /*!*/ }
.cdk-text-field-autofill-monitored:-webkit-autofill {
  animation: cdk-text-field-autofill-start 0s 1ms;
}

.cdk-text-field-autofill-monitored:not(:-webkit-autofill) {
  animation: cdk-text-field-autofill-end 0s 1ms;
}
`],encapsulation:2,changeDetection:0})}return n})(),Cx={passive:!0},sg=(()=>{class n{_platform=d(me);_ngZone=d(Y);_renderer=d(Nt).createRenderer(null,null);_styleLoader=d(Ve);_monitoredElements=new Map;constructor(){}monitor(e){if(!this._platform.isBrowser)return Ft;this._styleLoader.load(wx);let t=kt(e),r=this._monitoredElements.get(t);if(r)return r.subject;let o=new P,a="cdk-text-field-autofilled",s=c=>{c.animationName==="cdk-text-field-autofill-start"&&!t.classList.contains(a)?(t.classList.add(a),this._ngZone.run(()=>o.next({target:c.target,isAutofilled:!0}))):c.animationName==="cdk-text-field-autofill-end"&&t.classList.contains(a)&&(t.classList.remove(a),this._ngZone.run(()=>o.next({target:c.target,isAutofilled:!1})))},l=this._ngZone.runOutsideAngular(()=>(t.classList.add("cdk-text-field-autofill-monitored"),this._renderer.listen(t,"animationstart",s,Cx)));return this._monitoredElements.set(t,{subject:o,unlisten:l}),o}stopMonitoring(e){let t=kt(e),r=this._monitoredElements.get(t);r&&(r.unlisten(),r.subject.complete(),t.classList.remove("cdk-text-field-autofill-monitored"),t.classList.remove("cdk-text-field-autofilled"),this._monitoredElements.delete(t))}ngOnDestroy(){this._monitoredElements.forEach((e,t)=>this.stopMonitoring(t))}static \u0275fac=function(t){return new(t||n)};static \u0275prov=Q({token:n,factory:n.\u0275fac,providedIn:"root"})}return n})();var lg=(()=>{class n{static \u0275fac=function(t){return new(t||n)};static \u0275mod=L({type:n});static \u0275inj=N({})}return n})();var cg=new k("MAT_INPUT_VALUE_ACCESSOR");var nr=(()=>{class n{isErrorState(e,t){return!!(e&&e.invalid&&(e.touched||t&&t.submitted))}static \u0275fac=function(t){return new(t||n)};static \u0275prov=Q({token:n,factory:n.\u0275fac,providedIn:"root"})}return n})();var ki=class{_defaultMatcher;ngControl;_parentFormGroup;_parentForm;_stateChanges;errorState=!1;matcher;constructor(i,e,t,r,o){this._defaultMatcher=i,this.ngControl=e,this._parentFormGroup=t,this._parentForm=r,this._stateChanges=o}updateErrorState(){let i=this.errorState,e=this._parentFormGroup||this._parentForm,t=this.matcher||this._defaultMatcher,r=this.ngControl?this.ngControl.control:null,o=t?.isErrorState(r,e)??!1;o!==i&&(this.errorState=o,this._stateChanges.next())}};var kx=["button","checkbox","file","hidden","image","radio","range","reset","submit"],Dx=new k("MAT_INPUT_CONFIG"),Zj=(()=>{class n{_elementRef=d(F);_platform=d(me);ngControl=d(Ct,{optional:!0,self:!0});_autofillMonitor=d(sg);_ngZone=d(Y);_formField=d(jn,{optional:!0});_renderer=d(be);_uid=d(ye).getId("mat-input-");_previousNativeValue;_inputValueAccessor;_signalBasedValueAccessor;_previousPlaceholder=null;_errorStateTracker;_config=d(Dx,{optional:!0});_cleanupIosKeyup;_cleanupWebkitWheel;_isServer=!1;_isNativeSelect=!1;_isTextarea=!1;_isInFormField=!1;focused=!1;stateChanges=new P;controlType="mat-input";autofilled=!1;get disabled(){return this._disabled}set disabled(e){this._disabled=Kt(e),this.focused&&(this.focused=!1,this.stateChanges.next())}_disabled=!1;get id(){return this._id}set id(e){this._id=e||this._uid}_id;placeholder;name;get required(){return this._required??this.ngControl?.control?.hasValidator(gi.required)??!1}set required(e){this._required=Kt(e)}_required;get type(){return this._type}set type(e){this._type=e||"text",this._validateType(),!this._isTextarea&&hd().has(this._type)&&(this._elementRef.nativeElement.type=this._type)}_type="text";get errorStateMatcher(){return this._errorStateTracker.matcher}set errorStateMatcher(e){this._errorStateTracker.matcher=e}userAriaDescribedBy;get value(){return this._signalBasedValueAccessor?this._signalBasedValueAccessor.value():this._inputValueAccessor.value}set value(e){e!==this.value&&(this._signalBasedValueAccessor?this._signalBasedValueAccessor.value.set(e):this._inputValueAccessor.value=e,this.stateChanges.next())}get readonly(){return this._readonly}set readonly(e){this._readonly=Kt(e)}_readonly=!1;disabledInteractive;get errorState(){return this._errorStateTracker.errorState}set errorState(e){this._errorStateTracker.errorState=e}_neverEmptyInputTypes=["date","datetime","datetime-local","month","time","week"].filter(e=>hd().has(e));constructor(){let e=d(Ui,{optional:!0}),t=d(Wi,{optional:!0}),r=d(nr),o=d(cg,{optional:!0,self:!0}),a=this._elementRef.nativeElement,s=a.nodeName.toLowerCase();o?Jn(o.value)?this._signalBasedValueAccessor=o:this._inputValueAccessor=o:this._inputValueAccessor=a,this._previousNativeValue=this.value,this.id=this.id,this._platform.IOS&&this._ngZone.runOutsideAngular(()=>{this._cleanupIosKeyup=this._renderer.listen(a,"keyup",this._iOSKeyupListener)}),this._errorStateTracker=new ki(r,this.ngControl,t,e,this.stateChanges),this._isServer=!this._platform.isBrowser,this._isNativeSelect=s==="select",this._isTextarea=s==="textarea",this._isInFormField=!!this._formField,this.disabledInteractive=this._config?.disabledInteractive||!1,this._isNativeSelect&&(this.controlType=a.multiple?"mat-native-select-multiple":"mat-native-select"),this._signalBasedValueAccessor&&Zn(()=>{this._signalBasedValueAccessor.value(),this.stateChanges.next()})}ngAfterViewInit(){this._platform.isBrowser&&this._autofillMonitor.monitor(this._elementRef.nativeElement).subscribe(e=>{this.autofilled=e.isAutofilled,this.stateChanges.next()})}ngOnChanges(){this.stateChanges.next()}ngOnDestroy(){this.stateChanges.complete(),this._platform.isBrowser&&this._autofillMonitor.stopMonitoring(this._elementRef.nativeElement),this._cleanupIosKeyup?.(),this._cleanupWebkitWheel?.()}ngDoCheck(){this.ngControl&&(this.updateErrorState(),this.ngControl.disabled!==null&&this.ngControl.disabled!==this.disabled&&(this.disabled=this.ngControl.disabled,this.stateChanges.next())),this._dirtyCheckNativeValue(),this._dirtyCheckPlaceholder()}focus(e){this._elementRef.nativeElement.focus(e)}updateErrorState(){this._errorStateTracker.updateErrorState()}_focusChanged(e){if(e!==this.focused){if(!this._isNativeSelect&&e&&this.disabled&&this.disabledInteractive){let t=this._elementRef.nativeElement;t.type==="number"?(t.type="text",t.setSelectionRange(0,0),t.type="number"):t.setSelectionRange(0,0)}this.focused=e,this.stateChanges.next()}}_onInput(){}_dirtyCheckNativeValue(){let e=this._elementRef.nativeElement.value;this._previousNativeValue!==e&&(this._previousNativeValue=e,this.stateChanges.next())}_dirtyCheckPlaceholder(){let e=this._getPlaceholder();if(e!==this._previousPlaceholder){let t=this._elementRef.nativeElement;this._previousPlaceholder=e,e?t.setAttribute("placeholder",e):t.removeAttribute("placeholder")}}_getPlaceholder(){return this.placeholder||null}_validateType(){kx.indexOf(this._type)>-1}_isNeverEmpty(){return this._neverEmptyInputTypes.indexOf(this._type)>-1}_isBadInput(){let e=this._elementRef.nativeElement.validity;return e&&e.badInput}get empty(){return!this._isNeverEmpty()&&!this._elementRef.nativeElement.value&&!this._isBadInput()&&!this.autofilled}get shouldLabelFloat(){if(this._isNativeSelect){let e=this._elementRef.nativeElement,t=e.options[0];return this.focused||e.multiple||!this.empty||!!(e.selectedIndex>-1&&t&&t.label)}else return this.focused&&!this.disabled||!this.empty}get describedByIds(){return this._elementRef.nativeElement.getAttribute("aria-describedby")?.split(" ")||[]}setDescribedByIds(e){let t=this._elementRef.nativeElement;e.length?t.setAttribute("aria-describedby",e.join(" ")):t.removeAttribute("aria-describedby")}onContainerClick(){this.focused||this.focus()}_isInlineSelect(){let e=this._elementRef.nativeElement;return this._isNativeSelect&&(e.multiple||e.size>1)}_iOSKeyupListener=e=>{let t=e.target;!t.value&&t.selectionStart===0&&t.selectionEnd===0&&(t.setSelectionRange(1,1),t.setSelectionRange(0,0))};_getReadonlyAttribute(){return this._isNativeSelect?null:this.readonly||this.disabled&&this.disabledInteractive?"true":null}static \u0275fac=function(t){return new(t||n)};static \u0275dir=x({type:n,selectors:[["input","matInput",""],["textarea","matInput",""],["select","matNativeControl",""],["input","matNativeControl",""],["textarea","matNativeControl",""]],hostAttrs:[1,"mat-mdc-input-element"],hostVars:21,hostBindings:function(t,r){t&1&&X("focus",function(){return r._focusChanged(!0)})("blur",function(){return r._focusChanged(!1)})("input",function(){return r._onInput()}),t&2&&($e("id",r.id)("disabled",r.disabled&&!r.disabledInteractive)("required",r.required),G("name",r.name||null)("readonly",r._getReadonlyAttribute())("aria-disabled",r.disabled&&r.disabledInteractive?"true":null)("aria-invalid",r.empty&&r.required?null:r.errorState)("aria-required",r.required)("id",r.id),B("mat-input-server",r._isServer)("mat-mdc-form-field-textarea-control",r._isInFormField&&r._isTextarea)("mat-mdc-form-field-input-control",r._isInFormField)("mat-mdc-input-disabled-interactive",r.disabledInteractive)("mdc-text-field__input",r._isInFormField)("mat-mdc-native-select-inline",r._isInlineSelect()))},inputs:{disabled:"disabled",id:"id",placeholder:"placeholder",name:"name",required:"required",type:"type",errorStateMatcher:"errorStateMatcher",userAriaDescribedBy:[0,"aria-describedby","userAriaDescribedBy"],value:"value",readonly:"readonly",disabledInteractive:[2,"disabledInteractive","disabledInteractive",M]},exportAs:["matInput"],features:[Z([{provide:Ji,useExisting:n}]),ke]})}return n})(),dg=(()=>{class n{static \u0275fac=function(t){return new(t||n)};static \u0275mod=L({type:n});static \u0275inj=N({imports:[tr,tr,lg,J]})}return n})();function Sx(n,i){n&1&&ct(0,"div",2)}var Ex=new k("MAT_PROGRESS_BAR_DEFAULT_OPTIONS");var cz=(()=>{class n{_elementRef=d(F);_ngZone=d(Y);_changeDetectorRef=d(_e);_renderer=d(be);_cleanupTransitionEnd;constructor(){let e=Ko(),t=d(Ex,{optional:!0});this._isNoopAnimation=e==="di-disabled",e==="reduced-motion"&&this._elementRef.nativeElement.classList.add("mat-progress-bar-reduced-motion"),t&&(t.color&&(this.color=this._defaultColor=t.color),this.mode=t.mode||this.mode)}_isNoopAnimation;get color(){return this._color||this._defaultColor}set color(e){this._color=e}_color;_defaultColor="primary";get value(){return this._value}set value(e){this._value=mg(e||0),this._changeDetectorRef.markForCheck()}_value=0;get bufferValue(){return this._bufferValue||0}set bufferValue(e){this._bufferValue=mg(e||0),this._changeDetectorRef.markForCheck()}_bufferValue=0;animationEnd=new q;get mode(){return this._mode}set mode(e){this._mode=e,this._changeDetectorRef.markForCheck()}_mode="determinate";ngAfterViewInit(){this._ngZone.runOutsideAngular(()=>{this._cleanupTransitionEnd=this._renderer.listen(this._elementRef.nativeElement,"transitionend",this._transitionendHandler)})}ngOnDestroy(){this._cleanupTransitionEnd?.()}_getPrimaryBarTransform(){return`scaleX(${this._isIndeterminate()?1:this.value/100})`}_getBufferBarFlexBasis(){return`${this.mode==="buffer"?this.bufferValue:100}%`}_isIndeterminate(){return this.mode==="indeterminate"||this.mode==="query"}_transitionendHandler=e=>{this.animationEnd.observers.length===0||!e.target||!e.target.classList.contains("mdc-linear-progress__primary-bar")||(this.mode==="determinate"||this.mode==="buffer")&&this._ngZone.run(()=>this.animationEnd.next({value:this.value}))};static \u0275fac=function(t){return new(t||n)};static \u0275cmp=j({type:n,selectors:[["mat-progress-bar"]],hostAttrs:["role","progressbar","aria-valuemin","0","aria-valuemax","100","tabindex","-1",1,"mat-mdc-progress-bar","mdc-linear-progress"],hostVars:10,hostBindings:function(t,r){t&2&&(G("aria-valuenow",r._isIndeterminate()?null:r.value)("mode",r.mode),ze("mat-"+r.color),B("_mat-animation-noopable",r._isNoopAnimation)("mdc-linear-progress--animation-ready",!r._isNoopAnimation)("mdc-linear-progress--indeterminate",r._isIndeterminate()))},inputs:{color:"color",value:[2,"value","value",Ke],bufferValue:[2,"bufferValue","bufferValue",Ke],mode:"mode"},outputs:{animationEnd:"animationEnd"},exportAs:["matProgressBar"],decls:7,vars:5,consts:[["aria-hidden","true",1,"mdc-linear-progress__buffer"],[1,"mdc-linear-progress__buffer-bar"],[1,"mdc-linear-progress__buffer-dots"],["aria-hidden","true",1,"mdc-linear-progress__bar","mdc-linear-progress__primary-bar"],[1,"mdc-linear-progress__bar-inner"],["aria-hidden","true",1,"mdc-linear-progress__bar","mdc-linear-progress__secondary-bar"]],template:function(t,r){t&1&&(Ne(0,"div",0),ct(1,"div",1),ae(2,Sx,1,0,"div",2),We(),Ne(3,"div",3),ct(4,"span",4),We(),Ne(5,"div",5),ct(6,"span",4),We()),t&2&&(z(),bt("flex-basis",r._getBufferBarFlexBasis()),z(),se(r.mode==="buffer"?2:-1),z(),bt("transform",r._getPrimaryBarTransform()))},styles:[`.mat-mdc-progress-bar {
  --mat-progress-bar-animation-multiplier: 1;
  display: block;
  text-align: start;
}
.mat-mdc-progress-bar[mode=query] {
  transform: scaleX(-1);
}
.mat-mdc-progress-bar._mat-animation-noopable .mdc-linear-progress__buffer-dots,
.mat-mdc-progress-bar._mat-animation-noopable .mdc-linear-progress__primary-bar,
.mat-mdc-progress-bar._mat-animation-noopable .mdc-linear-progress__secondary-bar,
.mat-mdc-progress-bar._mat-animation-noopable .mdc-linear-progress__bar-inner.mdc-linear-progress__bar-inner {
  animation: none;
}
.mat-mdc-progress-bar._mat-animation-noopable .mdc-linear-progress__primary-bar,
.mat-mdc-progress-bar._mat-animation-noopable .mdc-linear-progress__buffer-bar {
  transition: transform 1ms;
}

.mat-progress-bar-reduced-motion {
  --mat-progress-bar-animation-multiplier: 2;
}

.mdc-linear-progress {
  position: relative;
  width: 100%;
  transform: translateZ(0);
  outline: 1px solid transparent;
  overflow-x: hidden;
  transition: opacity 250ms 0ms cubic-bezier(0.4, 0, 0.6, 1);
  height: max(var(--mat-progress-bar-track-height, 4px), var(--mat-progress-bar-active-indicator-height, 4px));
}
@media (forced-colors: active) {
  .mdc-linear-progress {
    outline-color: CanvasText;
  }
}

.mdc-linear-progress__bar {
  position: absolute;
  top: 0;
  bottom: 0;
  margin: auto 0;
  width: 100%;
  animation: none;
  transform-origin: top left;
  transition: transform 250ms 0ms cubic-bezier(0.4, 0, 0.6, 1);
  height: var(--mat-progress-bar-active-indicator-height, 4px);
}
.mdc-linear-progress--indeterminate .mdc-linear-progress__bar {
  transition: none;
}
[dir=rtl] .mdc-linear-progress__bar {
  right: 0;
  transform-origin: center right;
}

.mdc-linear-progress__bar-inner {
  display: inline-block;
  position: absolute;
  width: 100%;
  animation: none;
  border-top-style: solid;
  border-color: var(--mat-progress-bar-active-indicator-color, var(--mat-sys-primary));
  border-top-width: var(--mat-progress-bar-active-indicator-height, 4px);
}

.mdc-linear-progress__buffer {
  display: flex;
  position: absolute;
  top: 0;
  bottom: 0;
  margin: auto 0;
  width: 100%;
  overflow: hidden;
  height: var(--mat-progress-bar-track-height, 4px);
  border-radius: var(--mat-progress-bar-track-shape, var(--mat-sys-corner-none));
}

.mdc-linear-progress__buffer-dots {
  background-image: radial-gradient(circle, var(--mat-progress-bar-track-color, var(--mat-sys-surface-variant)) calc(var(--mat-progress-bar-track-height, 4px) / 2), transparent 0);
  background-repeat: repeat-x;
  background-size: calc(calc(var(--mat-progress-bar-track-height, 4px) / 2) * 5);
  background-position: left;
  flex: auto;
  transform: rotate(180deg);
  animation: mdc-linear-progress-buffering calc(250ms * var(--mat-progress-bar-animation-multiplier)) infinite linear;
}
@media (forced-colors: active) {
  .mdc-linear-progress__buffer-dots {
    background-color: ButtonBorder;
  }
}
[dir=rtl] .mdc-linear-progress__buffer-dots {
  animation: mdc-linear-progress-buffering-reverse calc(250ms * var(--mat-progress-bar-animation-multiplier)) infinite linear;
  transform: rotate(0);
}

.mdc-linear-progress__buffer-bar {
  flex: 0 1 100%;
  transition: flex-basis 250ms 0ms cubic-bezier(0.4, 0, 0.6, 1);
  background-color: var(--mat-progress-bar-track-color, var(--mat-sys-surface-variant));
}

.mdc-linear-progress__primary-bar {
  transform: scaleX(0);
}
.mdc-linear-progress--indeterminate .mdc-linear-progress__primary-bar {
  left: -145.166611%;
}
.mdc-linear-progress--indeterminate.mdc-linear-progress--animation-ready .mdc-linear-progress__primary-bar {
  animation: mdc-linear-progress-primary-indeterminate-translate calc(2s * var(--mat-progress-bar-animation-multiplier)) infinite linear;
}
.mdc-linear-progress--indeterminate.mdc-linear-progress--animation-ready .mdc-linear-progress__primary-bar > .mdc-linear-progress__bar-inner {
  animation: mdc-linear-progress-primary-indeterminate-scale calc(2s * var(--mat-progress-bar-animation-multiplier)) infinite linear;
}
[dir=rtl] .mdc-linear-progress.mdc-linear-progress--animation-ready .mdc-linear-progress__primary-bar {
  animation-name: mdc-linear-progress-primary-indeterminate-translate-reverse;
}
[dir=rtl] .mdc-linear-progress.mdc-linear-progress--indeterminate .mdc-linear-progress__primary-bar {
  right: -145.166611%;
  left: auto;
}

.mdc-linear-progress__secondary-bar {
  display: none;
}
.mdc-linear-progress--indeterminate .mdc-linear-progress__secondary-bar {
  left: -54.888891%;
  display: block;
}
.mdc-linear-progress--indeterminate.mdc-linear-progress--animation-ready .mdc-linear-progress__secondary-bar {
  animation: mdc-linear-progress-secondary-indeterminate-translate calc(2s * var(--mat-progress-bar-animation-multiplier)) infinite linear;
}
.mdc-linear-progress--indeterminate.mdc-linear-progress--animation-ready .mdc-linear-progress__secondary-bar > .mdc-linear-progress__bar-inner {
  animation: mdc-linear-progress-secondary-indeterminate-scale calc(2s * var(--mat-progress-bar-animation-multiplier)) infinite linear;
}
[dir=rtl] .mdc-linear-progress.mdc-linear-progress--animation-ready .mdc-linear-progress__secondary-bar {
  animation-name: mdc-linear-progress-secondary-indeterminate-translate-reverse;
}
[dir=rtl] .mdc-linear-progress.mdc-linear-progress--indeterminate .mdc-linear-progress__secondary-bar {
  right: -54.888891%;
  left: auto;
}

@keyframes mdc-linear-progress-buffering {
  from {
    transform: rotate(180deg) translateX(calc(var(--mat-progress-bar-track-height, 4px) * -2.5));
  }
}
@keyframes mdc-linear-progress-primary-indeterminate-translate {
  0% {
    transform: translateX(0);
  }
  20% {
    animation-timing-function: cubic-bezier(0.5, 0, 0.701732, 0.495819);
    transform: translateX(0);
  }
  59.15% {
    animation-timing-function: cubic-bezier(0.302435, 0.381352, 0.55, 0.956352);
    transform: translateX(83.67142%);
  }
  100% {
    transform: translateX(200.611057%);
  }
}
@keyframes mdc-linear-progress-primary-indeterminate-scale {
  0% {
    transform: scaleX(0.08);
  }
  36.65% {
    animation-timing-function: cubic-bezier(0.334731, 0.12482, 0.785844, 1);
    transform: scaleX(0.08);
  }
  69.15% {
    animation-timing-function: cubic-bezier(0.06, 0.11, 0.6, 1);
    transform: scaleX(0.661479);
  }
  100% {
    transform: scaleX(0.08);
  }
}
@keyframes mdc-linear-progress-secondary-indeterminate-translate {
  0% {
    animation-timing-function: cubic-bezier(0.15, 0, 0.515058, 0.409685);
    transform: translateX(0);
  }
  25% {
    animation-timing-function: cubic-bezier(0.31033, 0.284058, 0.8, 0.733712);
    transform: translateX(37.651913%);
  }
  48.35% {
    animation-timing-function: cubic-bezier(0.4, 0.627035, 0.6, 0.902026);
    transform: translateX(84.386165%);
  }
  100% {
    transform: translateX(160.277782%);
  }
}
@keyframes mdc-linear-progress-secondary-indeterminate-scale {
  0% {
    animation-timing-function: cubic-bezier(0.205028, 0.057051, 0.57661, 0.453971);
    transform: scaleX(0.08);
  }
  19.15% {
    animation-timing-function: cubic-bezier(0.152313, 0.196432, 0.648374, 1.004315);
    transform: scaleX(0.457104);
  }
  44.15% {
    animation-timing-function: cubic-bezier(0.257759, -0.003163, 0.211762, 1.38179);
    transform: scaleX(0.72796);
  }
  100% {
    transform: scaleX(0.08);
  }
}
@keyframes mdc-linear-progress-primary-indeterminate-translate-reverse {
  0% {
    transform: translateX(0);
  }
  20% {
    animation-timing-function: cubic-bezier(0.5, 0, 0.701732, 0.495819);
    transform: translateX(0);
  }
  59.15% {
    animation-timing-function: cubic-bezier(0.302435, 0.381352, 0.55, 0.956352);
    transform: translateX(-83.67142%);
  }
  100% {
    transform: translateX(-200.611057%);
  }
}
@keyframes mdc-linear-progress-secondary-indeterminate-translate-reverse {
  0% {
    animation-timing-function: cubic-bezier(0.15, 0, 0.515058, 0.409685);
    transform: translateX(0);
  }
  25% {
    animation-timing-function: cubic-bezier(0.31033, 0.284058, 0.8, 0.733712);
    transform: translateX(-37.651913%);
  }
  48.35% {
    animation-timing-function: cubic-bezier(0.4, 0.627035, 0.6, 0.902026);
    transform: translateX(-84.386165%);
  }
  100% {
    transform: translateX(-160.277782%);
  }
}
@keyframes mdc-linear-progress-buffering-reverse {
  from {
    transform: translateX(-10px);
  }
}
`],encapsulation:2,changeDetection:0})}return n})();function mg(n,i=0,e=100){return Math.max(i,Math.min(e,n))}var ug=(()=>{class n{static \u0275fac=function(t){return new(t||n)};static \u0275mod=L({type:n});static \u0275inj=N({imports:[J]})}return n})();var Mx=["determinateSpinner"];function Tx(n,i){if(n&1&&(Jt(),V(0,"svg",11),ve(1,"circle",12),H()),n&2){let e=ce();G("viewBox",e._viewBox()),z(),bt("stroke-dasharray",e._strokeCircumference(),"px")("stroke-dashoffset",e._strokeCircumference()/2,"px")("stroke-width",e._circleStrokeWidth(),"%"),G("r",e._circleRadius())}}var Ix=new k("mat-progress-spinner-default-options",{providedIn:"root",factory:()=>({diameter:hg})}),hg=100,Ax=10,xz=(()=>{class n{_elementRef=d(F);_noopAnimations;get color(){return this._color||this._defaultColor}set color(e){this._color=e}_color;_defaultColor="primary";_determinateCircle;constructor(){let e=d(Ix),t=Ko(),r=this._elementRef.nativeElement;this._noopAnimations=t==="di-disabled"&&!!e&&!e._forceAnimations,this.mode=r.nodeName.toLowerCase()==="mat-spinner"?"indeterminate":"determinate",!this._noopAnimations&&t==="reduced-motion"&&r.classList.add("mat-progress-spinner-reduced-motion"),e&&(e.color&&(this.color=this._defaultColor=e.color),e.diameter&&(this.diameter=e.diameter),e.strokeWidth&&(this.strokeWidth=e.strokeWidth))}mode;get value(){return this.mode==="determinate"?this._value:0}set value(e){this._value=Math.max(0,Math.min(100,e||0))}_value=0;get diameter(){return this._diameter}set diameter(e){this._diameter=e||0}_diameter=hg;get strokeWidth(){return this._strokeWidth??this.diameter/10}set strokeWidth(e){this._strokeWidth=e||0}_strokeWidth;_circleRadius(){return(this.diameter-Ax)/2}_viewBox(){let e=this._circleRadius()*2+this.strokeWidth;return`0 0 ${e} ${e}`}_strokeCircumference(){return 2*Math.PI*this._circleRadius()}_strokeDashOffset(){return this.mode==="determinate"?this._strokeCircumference()*(100-this._value)/100:null}_circleStrokeWidth(){return this.strokeWidth/this.diameter*100}static \u0275fac=function(t){return new(t||n)};static \u0275cmp=j({type:n,selectors:[["mat-progress-spinner"],["mat-spinner"]],viewQuery:function(t,r){if(t&1&&De(Mx,5),t&2){let o;T(o=I())&&(r._determinateCircle=o.first)}},hostAttrs:["role","progressbar","tabindex","-1",1,"mat-mdc-progress-spinner","mdc-circular-progress"],hostVars:18,hostBindings:function(t,r){t&2&&(G("aria-valuemin",0)("aria-valuemax",100)("aria-valuenow",r.mode==="determinate"?r.value:null)("mode",r.mode),ze("mat-"+r.color),bt("width",r.diameter,"px")("height",r.diameter,"px")("--mat-progress-spinner-size",r.diameter+"px")("--mat-progress-spinner-active-indicator-width",r.diameter+"px"),B("_mat-animation-noopable",r._noopAnimations)("mdc-circular-progress--indeterminate",r.mode==="indeterminate"))},inputs:{color:"color",mode:"mode",value:[2,"value","value",Ke],diameter:[2,"diameter","diameter",Ke],strokeWidth:[2,"strokeWidth","strokeWidth",Ke]},exportAs:["matProgressSpinner"],decls:14,vars:11,consts:[["circle",""],["determinateSpinner",""],["aria-hidden","true",1,"mdc-circular-progress__determinate-container"],["xmlns","http://www.w3.org/2000/svg","focusable","false",1,"mdc-circular-progress__determinate-circle-graphic"],["cx","50%","cy","50%",1,"mdc-circular-progress__determinate-circle"],["aria-hidden","true",1,"mdc-circular-progress__indeterminate-container"],[1,"mdc-circular-progress__spinner-layer"],[1,"mdc-circular-progress__circle-clipper","mdc-circular-progress__circle-left"],[3,"ngTemplateOutlet"],[1,"mdc-circular-progress__gap-patch"],[1,"mdc-circular-progress__circle-clipper","mdc-circular-progress__circle-right"],["xmlns","http://www.w3.org/2000/svg","focusable","false",1,"mdc-circular-progress__indeterminate-circle-graphic"],["cx","50%","cy","50%"]],template:function(t,r){if(t&1&&(lt(0,Tx,2,8,"ng-template",null,0,xa),V(2,"div",2,1),Jt(),V(4,"svg",3),ve(5,"circle",4),H()(),fa(),V(6,"div",5)(7,"div",6)(8,"div",7),dt(9,8),H(),V(10,"div",9),dt(11,8),H(),V(12,"div",10),dt(13,8),H()()()),t&2){let o=qt(1);z(4),G("viewBox",r._viewBox()),z(),bt("stroke-dasharray",r._strokeCircumference(),"px")("stroke-dashoffset",r._strokeDashOffset(),"px")("stroke-width",r._circleStrokeWidth(),"%"),G("r",r._circleRadius()),z(4),ge("ngTemplateOutlet",o),z(2),ge("ngTemplateOutlet",o),z(2),ge("ngTemplateOutlet",o)}},dependencies:[Ca],styles:[`.mat-mdc-progress-spinner {
  --mat-progress-spinner-animation-multiplier: 1;
  display: block;
  overflow: hidden;
  line-height: 0;
  position: relative;
  direction: ltr;
  transition: opacity 250ms cubic-bezier(0.4, 0, 0.6, 1);
}
.mat-mdc-progress-spinner circle {
  stroke-width: var(--mat-progress-spinner-active-indicator-width, 4px);
}
.mat-mdc-progress-spinner._mat-animation-noopable, .mat-mdc-progress-spinner._mat-animation-noopable .mdc-circular-progress__determinate-circle {
  transition: none !important;
}
.mat-mdc-progress-spinner._mat-animation-noopable .mdc-circular-progress__indeterminate-circle-graphic,
.mat-mdc-progress-spinner._mat-animation-noopable .mdc-circular-progress__spinner-layer,
.mat-mdc-progress-spinner._mat-animation-noopable .mdc-circular-progress__indeterminate-container {
  animation: none !important;
}
.mat-mdc-progress-spinner._mat-animation-noopable .mdc-circular-progress__indeterminate-container circle {
  stroke-dasharray: 0 !important;
}
@media (forced-colors: active) {
  .mat-mdc-progress-spinner .mdc-circular-progress__indeterminate-circle-graphic,
  .mat-mdc-progress-spinner .mdc-circular-progress__determinate-circle {
    stroke: currentColor;
    stroke: CanvasText;
  }
}

.mat-progress-spinner-reduced-motion {
  --mat-progress-spinner-animation-multiplier: 1.25;
}

.mdc-circular-progress__determinate-container,
.mdc-circular-progress__indeterminate-circle-graphic,
.mdc-circular-progress__indeterminate-container,
.mdc-circular-progress__spinner-layer {
  position: absolute;
  width: 100%;
  height: 100%;
}

.mdc-circular-progress__determinate-container {
  transform: rotate(-90deg);
}
.mdc-circular-progress--indeterminate .mdc-circular-progress__determinate-container {
  opacity: 0;
}

.mdc-circular-progress__indeterminate-container {
  font-size: 0;
  letter-spacing: 0;
  white-space: nowrap;
  opacity: 0;
}
.mdc-circular-progress--indeterminate .mdc-circular-progress__indeterminate-container {
  opacity: 1;
  animation: mdc-circular-progress-container-rotate calc(1568.2352941176ms * var(--mat-progress-spinner-animation-multiplier)) linear infinite;
}

.mdc-circular-progress__determinate-circle-graphic,
.mdc-circular-progress__indeterminate-circle-graphic {
  fill: transparent;
}

.mat-mdc-progress-spinner .mdc-circular-progress__determinate-circle,
.mat-mdc-progress-spinner .mdc-circular-progress__indeterminate-circle-graphic {
  stroke: var(--mat-progress-spinner-active-indicator-color, var(--mat-sys-primary));
}
@media (forced-colors: active) {
  .mat-mdc-progress-spinner .mdc-circular-progress__determinate-circle,
  .mat-mdc-progress-spinner .mdc-circular-progress__indeterminate-circle-graphic {
    stroke: CanvasText;
  }
}

.mdc-circular-progress__determinate-circle {
  transition: stroke-dashoffset 500ms cubic-bezier(0, 0, 0.2, 1);
}

.mdc-circular-progress__gap-patch {
  position: absolute;
  top: 0;
  left: 47.5%;
  box-sizing: border-box;
  width: 5%;
  height: 100%;
  overflow: hidden;
}

.mdc-circular-progress__gap-patch .mdc-circular-progress__indeterminate-circle-graphic {
  left: -900%;
  width: 2000%;
  transform: rotate(180deg);
}
.mdc-circular-progress__circle-clipper .mdc-circular-progress__indeterminate-circle-graphic {
  width: 200%;
}
.mdc-circular-progress__circle-right .mdc-circular-progress__indeterminate-circle-graphic {
  left: -100%;
}
.mdc-circular-progress--indeterminate .mdc-circular-progress__circle-left .mdc-circular-progress__indeterminate-circle-graphic {
  animation: mdc-circular-progress-left-spin calc(1333ms * var(--mat-progress-spinner-animation-multiplier)) cubic-bezier(0.4, 0, 0.2, 1) infinite both;
}
.mdc-circular-progress--indeterminate .mdc-circular-progress__circle-right .mdc-circular-progress__indeterminate-circle-graphic {
  animation: mdc-circular-progress-right-spin calc(1333ms * var(--mat-progress-spinner-animation-multiplier)) cubic-bezier(0.4, 0, 0.2, 1) infinite both;
}

.mdc-circular-progress__circle-clipper {
  display: inline-flex;
  position: relative;
  width: 50%;
  height: 100%;
  overflow: hidden;
}

.mdc-circular-progress--indeterminate .mdc-circular-progress__spinner-layer {
  animation: mdc-circular-progress-spinner-layer-rotate calc(5332ms * var(--mat-progress-spinner-animation-multiplier)) cubic-bezier(0.4, 0, 0.2, 1) infinite both;
}

@keyframes mdc-circular-progress-container-rotate {
  to {
    transform: rotate(360deg);
  }
}
@keyframes mdc-circular-progress-spinner-layer-rotate {
  12.5% {
    transform: rotate(135deg);
  }
  25% {
    transform: rotate(270deg);
  }
  37.5% {
    transform: rotate(405deg);
  }
  50% {
    transform: rotate(540deg);
  }
  62.5% {
    transform: rotate(675deg);
  }
  75% {
    transform: rotate(810deg);
  }
  87.5% {
    transform: rotate(945deg);
  }
  100% {
    transform: rotate(1080deg);
  }
}
@keyframes mdc-circular-progress-left-spin {
  from {
    transform: rotate(265deg);
  }
  50% {
    transform: rotate(130deg);
  }
  to {
    transform: rotate(265deg);
  }
}
@keyframes mdc-circular-progress-right-spin {
  from {
    transform: rotate(-265deg);
  }
  50% {
    transform: rotate(-130deg);
  }
  to {
    transform: rotate(-265deg);
  }
}
`],encapsulation:2,changeDetection:0})}return n})();var pg=(()=>{class n{static \u0275fac=function(t){return new(t||n)};static \u0275mod=L({type:n});static \u0275inj=N({imports:[J]})}return n})();var Rx=["tooltip"],Ox=20;var Fx=new k("mat-tooltip-scroll-strategy",{providedIn:"root",factory:()=>{let n=d(ie);return()=>mn(n,{scrollThrottle:Ox})}}),Px=new k("mat-tooltip-default-options",{providedIn:"root",factory:()=>({showDelay:0,hideDelay:0,touchendHideDelay:1500})});var fg="tooltip-panel",Nx={passive:!0},Lx=8,Vx=8,Bx=24,jx=200,zx=(()=>{class n{_elementRef=d(F);_ngZone=d(Y);_platform=d(me);_ariaDescriber=d(Up);_focusMonitor=d(Dt);_dir=d(Oe);_injector=d(ie);_viewContainerRef=d(Qe);_mediaMatcher=d(Nr);_document=d(de);_renderer=d(be);_animationsDisabled=xe();_defaultOptions=d(Px,{optional:!0});_overlayRef=null;_tooltipInstance=null;_overlayPanelClass;_portal;_position="below";_positionAtOrigin=!1;_disabled=!1;_tooltipClass;_viewInitialized=!1;_pointerExitEventsInitialized=!1;_tooltipComponent=gg;_viewportMargin=8;_currentPosition;_cssClassPrefix="mat-mdc";_ariaDescriptionPending=!1;_dirSubscribed=!1;get position(){return this._position}set position(e){e!==this._position&&(this._position=e,this._overlayRef&&(this._updatePosition(this._overlayRef),this._tooltipInstance?.show(0),this._overlayRef.updatePosition()))}get positionAtOrigin(){return this._positionAtOrigin}set positionAtOrigin(e){this._positionAtOrigin=Kt(e),this._detach(),this._overlayRef=null}get disabled(){return this._disabled}set disabled(e){let t=Kt(e);this._disabled!==t&&(this._disabled=t,t?this.hide(0):this._setupPointerEnterEventsIfNeeded(),this._syncAriaDescription(this.message))}get showDelay(){return this._showDelay}set showDelay(e){this._showDelay=It(e)}_showDelay;get hideDelay(){return this._hideDelay}set hideDelay(e){this._hideDelay=It(e),this._tooltipInstance&&(this._tooltipInstance._mouseLeaveHideDelay=this._hideDelay)}_hideDelay;touchGestures="auto";get message(){return this._message}set message(e){let t=this._message;this._message=e!=null?String(e).trim():"",!this._message&&this._isTooltipVisible()?this.hide(0):(this._setupPointerEnterEventsIfNeeded(),this._updateTooltipMessage()),this._syncAriaDescription(t)}_message="";get tooltipClass(){return this._tooltipClass}set tooltipClass(e){this._tooltipClass=e,this._tooltipInstance&&this._setTooltipClass(this._tooltipClass)}_eventCleanups=[];_touchstartTimeout=null;_destroyed=new P;_isDestroyed=!1;constructor(){let e=this._defaultOptions;e&&(this._showDelay=e.showDelay,this._hideDelay=e.hideDelay,e.position&&(this.position=e.position),e.positionAtOrigin&&(this.positionAtOrigin=e.positionAtOrigin),e.touchGestures&&(this.touchGestures=e.touchGestures),e.tooltipClass&&(this.tooltipClass=e.tooltipClass)),this._viewportMargin=Lx}ngAfterViewInit(){this._viewInitialized=!0,this._setupPointerEnterEventsIfNeeded(),this._focusMonitor.monitor(this._elementRef).pipe(te(this._destroyed)).subscribe(e=>{e?e==="keyboard"&&this._ngZone.run(()=>this.show()):this._ngZone.run(()=>this.hide(0))})}ngOnDestroy(){let e=this._elementRef.nativeElement;this._touchstartTimeout&&clearTimeout(this._touchstartTimeout),this._overlayRef&&(this._overlayRef.dispose(),this._tooltipInstance=null),this._eventCleanups.forEach(t=>t()),this._eventCleanups.length=0,this._destroyed.next(),this._destroyed.complete(),this._isDestroyed=!0,this._ariaDescriber.removeDescription(e,this.message,"tooltip"),this._focusMonitor.stopMonitoring(e)}show(e=this.showDelay,t){if(this.disabled||!this.message||this._isTooltipVisible()){this._tooltipInstance?._cancelPendingAnimations();return}let r=this._createOverlay(t);this._detach(),this._portal=this._portal||new wi(this._tooltipComponent,this._viewContainerRef);let o=this._tooltipInstance=r.attach(this._portal).instance;o._triggerElement=this._elementRef.nativeElement,o._mouseLeaveHideDelay=this._hideDelay,o.afterHidden().pipe(te(this._destroyed)).subscribe(()=>this._detach()),this._setTooltipClass(this._tooltipClass),this._updateTooltipMessage(),o.show(e)}hide(e=this.hideDelay){let t=this._tooltipInstance;t&&(t.isVisible()?t.hide(e):(t._cancelPendingAnimations(),this._detach()))}toggle(e){this._isTooltipVisible()?this.hide():this.show(void 0,e)}_isTooltipVisible(){return!!this._tooltipInstance&&this._tooltipInstance.isVisible()}_createOverlay(e){if(this._overlayRef){let a=this._overlayRef.getConfig().positionStrategy;if((!this.positionAtOrigin||!e)&&a._origin instanceof F)return this._overlayRef;this._detach()}let t=this._injector.get(zn).getAncestorScrollContainers(this._elementRef),r=`${this._cssClassPrefix}-${fg}`,o=Wn(this._injector,this.positionAtOrigin?e||this._elementRef:this._elementRef).withTransformOriginOn(`.${this._cssClassPrefix}-tooltip`).withFlexibleDimensions(!1).withViewportMargin(this._viewportMargin).withScrollableContainers(t).withPopoverLocation("global");return o.positionChanges.pipe(te(this._destroyed)).subscribe(a=>{this._updateCurrentPositionClass(a.connectionPair),this._tooltipInstance&&a.scrollableViewProperties.isOverlayClipped&&this._tooltipInstance.isVisible()&&this._ngZone.run(()=>this.hide(0))}),this._overlayRef=un(this._injector,{direction:this._dir,positionStrategy:o,panelClass:this._overlayPanelClass?[...this._overlayPanelClass,r]:r,scrollStrategy:this._injector.get(Fx)(),disableAnimations:this._animationsDisabled,eventPredicate:this._overlayEventPredicate}),this._updatePosition(this._overlayRef),this._overlayRef.detachments().pipe(te(this._destroyed)).subscribe(()=>this._detach()),this._overlayRef.outsidePointerEvents().pipe(te(this._destroyed)).subscribe(()=>this._tooltipInstance?._handleBodyInteraction()),this._overlayRef.keydownEvents().pipe(te(this._destroyed)).subscribe(a=>{a.preventDefault(),a.stopPropagation(),this._ngZone.run(()=>this.hide(0))}),this._defaultOptions?.disableTooltipInteractivity&&this._overlayRef.addPanelClass(`${this._cssClassPrefix}-tooltip-panel-non-interactive`),this._dirSubscribed||(this._dirSubscribed=!0,this._dir.change.pipe(te(this._destroyed)).subscribe(()=>{this._overlayRef&&this._updatePosition(this._overlayRef)})),this._overlayRef}_detach(){this._overlayRef&&this._overlayRef.hasAttached()&&this._overlayRef.detach(),this._tooltipInstance=null}_updatePosition(e){let t=e.getConfig().positionStrategy,r=this._getOrigin(),o=this._getOverlayPosition();t.withPositions([this._addOffset(f(f({},r.main),o.main)),this._addOffset(f(f({},r.fallback),o.fallback))])}_addOffset(e){let t=Vx,r=!this._dir||this._dir.value=="ltr";return e.originY==="top"?e.offsetY=-t:e.originY==="bottom"?e.offsetY=t:e.originX==="start"?e.offsetX=r?-t:t:e.originX==="end"&&(e.offsetX=r?t:-t),e}_getOrigin(){let e=!this._dir||this._dir.value=="ltr",t=this.position,r;t=="above"||t=="below"?r={originX:"center",originY:t=="above"?"top":"bottom"}:t=="before"||t=="left"&&e||t=="right"&&!e?r={originX:"start",originY:"center"}:(t=="after"||t=="right"&&e||t=="left"&&!e)&&(r={originX:"end",originY:"center"});let{x:o,y:a}=this._invertPosition(r.originX,r.originY);return{main:r,fallback:{originX:o,originY:a}}}_getOverlayPosition(){let e=!this._dir||this._dir.value=="ltr",t=this.position,r;t=="above"?r={overlayX:"center",overlayY:"bottom"}:t=="below"?r={overlayX:"center",overlayY:"top"}:t=="before"||t=="left"&&e||t=="right"&&!e?r={overlayX:"end",overlayY:"center"}:(t=="after"||t=="right"&&e||t=="left"&&!e)&&(r={overlayX:"start",overlayY:"center"});let{x:o,y:a}=this._invertPosition(r.overlayX,r.overlayY);return{main:r,fallback:{overlayX:o,overlayY:a}}}_updateTooltipMessage(){this._tooltipInstance&&(this._tooltipInstance.message=this.message,this._tooltipInstance._markForCheck(),Ie(()=>{this._tooltipInstance&&this._overlayRef.updatePosition()},{injector:this._injector}))}_setTooltipClass(e){this._tooltipInstance&&(this._tooltipInstance.tooltipClass=e instanceof Set?Array.from(e):e,this._tooltipInstance._markForCheck())}_invertPosition(e,t){return this.position==="above"||this.position==="below"?t==="top"?t="bottom":t==="bottom"&&(t="top"):e==="end"?e="start":e==="start"&&(e="end"),{x:e,y:t}}_updateCurrentPositionClass(e){let{overlayY:t,originX:r,originY:o}=e,a;if(t==="center"?this._dir&&this._dir.value==="rtl"?a=r==="end"?"left":"right":a=r==="start"?"left":"right":a=t==="bottom"&&o==="top"?"above":"below",a!==this._currentPosition){let s=this._overlayRef;if(s){let l=`${this._cssClassPrefix}-${fg}-`;s.removePanelClass(l+this._currentPosition),s.addPanelClass(l+a)}this._currentPosition=a}}_setupPointerEnterEventsIfNeeded(){this._disabled||!this.message||!this._viewInitialized||this._eventCleanups.length||(this._isTouchPlatform()?this.touchGestures!=="off"&&(this._disableNativeGesturesIfNecessary(),this._addListener("touchstart",e=>{let t=e.targetTouches?.[0],r=t?{x:t.clientX,y:t.clientY}:void 0;this._setupPointerExitEventsIfNeeded(),this._touchstartTimeout&&clearTimeout(this._touchstartTimeout);let o=500;this._touchstartTimeout=setTimeout(()=>{this._touchstartTimeout=null,this.show(void 0,r)},this._defaultOptions?.touchLongPressShowDelay??o)})):this._addListener("mouseenter",e=>{this._setupPointerExitEventsIfNeeded();let t;e.x!==void 0&&e.y!==void 0&&(t=e),this.show(void 0,t)}))}_setupPointerExitEventsIfNeeded(){if(!this._pointerExitEventsInitialized){if(this._pointerExitEventsInitialized=!0,!this._isTouchPlatform())this._addListener("mouseleave",e=>{let t=e.relatedTarget;(!t||!this._overlayRef?.overlayElement.contains(t))&&this.hide()}),this._addListener("wheel",e=>{if(this._isTooltipVisible()){let t=this._document.elementFromPoint(e.clientX,e.clientY),r=this._elementRef.nativeElement;t!==r&&!r.contains(t)&&this.hide()}});else if(this.touchGestures!=="off"){this._disableNativeGesturesIfNecessary();let e=()=>{this._touchstartTimeout&&clearTimeout(this._touchstartTimeout),this.hide(this._defaultOptions?.touchendHideDelay)};this._addListener("touchend",e),this._addListener("touchcancel",e)}}}_addListener(e,t){this._eventCleanups.push(this._renderer.listen(this._elementRef.nativeElement,e,t,Nx))}_isTouchPlatform(){let e=this._defaultOptions?.detectHoverCapability;return typeof e=="function"?!e():this._platform.IOS||this._platform.ANDROID?!0:this._platform.isBrowser?!!e&&this._mediaMatcher.matchMedia("(any-hover: none)").matches:!1}_disableNativeGesturesIfNecessary(){let e=this.touchGestures;if(e!=="off"){let t=this._elementRef.nativeElement,r=t.style;(e==="on"||t.nodeName!=="INPUT"&&t.nodeName!=="TEXTAREA")&&(r.userSelect=r.msUserSelect=r.webkitUserSelect=r.MozUserSelect="none"),(e==="on"||!t.draggable)&&(r.webkitUserDrag="none"),r.touchAction="none",r.webkitTapHighlightColor="transparent"}}_syncAriaDescription(e){this._ariaDescriptionPending||(this._ariaDescriptionPending=!0,this._ariaDescriber.removeDescription(this._elementRef.nativeElement,e,"tooltip"),this._isDestroyed||Ie({write:()=>{this._ariaDescriptionPending=!1,this.message&&!this.disabled&&this._ariaDescriber.describe(this._elementRef.nativeElement,this.message,"tooltip")}},{injector:this._injector}))}_overlayEventPredicate=e=>e.type==="keydown"?this._isTooltipVisible()&&e.keyCode===27&&!Re(e):!0;static \u0275fac=function(t){return new(t||n)};static \u0275dir=x({type:n,selectors:[["","matTooltip",""]],hostAttrs:[1,"mat-mdc-tooltip-trigger"],hostVars:2,hostBindings:function(t,r){t&2&&B("mat-mdc-tooltip-disabled",r.disabled)},inputs:{position:[0,"matTooltipPosition","position"],positionAtOrigin:[0,"matTooltipPositionAtOrigin","positionAtOrigin"],disabled:[0,"matTooltipDisabled","disabled"],showDelay:[0,"matTooltipShowDelay","showDelay"],hideDelay:[0,"matTooltipHideDelay","hideDelay"],touchGestures:[0,"matTooltipTouchGestures","touchGestures"],message:[0,"matTooltip","message"],tooltipClass:[0,"matTooltipClass","tooltipClass"]},exportAs:["matTooltip"]})}return n})(),gg=(()=>{class n{_changeDetectorRef=d(_e);_elementRef=d(F);_isMultiline=!1;message;tooltipClass;_showTimeoutId;_hideTimeoutId;_triggerElement;_mouseLeaveHideDelay;_animationsDisabled=xe();_tooltip;_closeOnInteraction=!1;_isVisible=!1;_onHide=new P;_showAnimation="mat-mdc-tooltip-show";_hideAnimation="mat-mdc-tooltip-hide";constructor(){}show(e){this._hideTimeoutId!=null&&clearTimeout(this._hideTimeoutId),this._showTimeoutId=setTimeout(()=>{this._toggleVisibility(!0),this._showTimeoutId=void 0},e)}hide(e){this._showTimeoutId!=null&&clearTimeout(this._showTimeoutId),this._hideTimeoutId=setTimeout(()=>{this._toggleVisibility(!1),this._hideTimeoutId=void 0},e)}afterHidden(){return this._onHide}isVisible(){return this._isVisible}ngOnDestroy(){this._cancelPendingAnimations(),this._onHide.complete(),this._triggerElement=null}_handleBodyInteraction(){this._closeOnInteraction&&this.hide(0)}_markForCheck(){this._changeDetectorRef.markForCheck()}_handleMouseLeave({relatedTarget:e}){(!e||!this._triggerElement.contains(e))&&(this.isVisible()?this.hide(this._mouseLeaveHideDelay):this._finalizeAnimation(!1))}_onShow(){this._isMultiline=this._isTooltipMultiline(),this._markForCheck()}_isTooltipMultiline(){let e=this._elementRef.nativeElement.getBoundingClientRect();return e.height>Bx&&e.width>=jx}_handleAnimationEnd({animationName:e}){(e===this._showAnimation||e===this._hideAnimation)&&this._finalizeAnimation(e===this._showAnimation)}_cancelPendingAnimations(){this._showTimeoutId!=null&&clearTimeout(this._showTimeoutId),this._hideTimeoutId!=null&&clearTimeout(this._hideTimeoutId),this._showTimeoutId=this._hideTimeoutId=void 0}_finalizeAnimation(e){e?this._closeOnInteraction=!0:this.isVisible()||this._onHide.next()}_toggleVisibility(e){let t=this._tooltip.nativeElement,r=this._showAnimation,o=this._hideAnimation;if(t.classList.remove(e?o:r),t.classList.add(e?r:o),this._isVisible!==e&&(this._isVisible=e,this._changeDetectorRef.markForCheck()),e&&!this._animationsDisabled&&typeof getComputedStyle=="function"){let a=getComputedStyle(t);(a.getPropertyValue("animation-duration")==="0s"||a.getPropertyValue("animation-name")==="none")&&(this._animationsDisabled=!0)}e&&this._onShow(),this._animationsDisabled&&(t.classList.add("_mat-animation-noopable"),this._finalizeAnimation(e))}static \u0275fac=function(t){return new(t||n)};static \u0275cmp=j({type:n,selectors:[["mat-tooltip-component"]],viewQuery:function(t,r){if(t&1&&De(Rx,7),t&2){let o;T(o=I())&&(r._tooltip=o.first)}},hostAttrs:["aria-hidden","true"],hostBindings:function(t,r){t&1&&X("mouseleave",function(a){return r._handleMouseLeave(a)})},decls:4,vars:5,consts:[["tooltip",""],[1,"mdc-tooltip","mat-mdc-tooltip",3,"animationend"],[1,"mat-mdc-tooltip-surface","mdc-tooltip__surface"]],template:function(t,r){t&1&&(Ne(0,"div",1,0),va("animationend",function(a){return r._handleAnimationEnd(a)}),Ne(2,"div",2),Lt(3),We()()),t&2&&(ze(r.tooltipClass),B("mdc-tooltip--multiline",r._isMultiline),z(3),Sn(r.message))},styles:[`.mat-mdc-tooltip {
  position: relative;
  transform: scale(0);
  display: inline-flex;
}
.mat-mdc-tooltip::before {
  content: "";
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: -1;
  position: absolute;
}
.mat-mdc-tooltip-panel-below .mat-mdc-tooltip::before {
  top: -8px;
}
.mat-mdc-tooltip-panel-above .mat-mdc-tooltip::before {
  bottom: -8px;
}
.mat-mdc-tooltip-panel-right .mat-mdc-tooltip::before {
  left: -8px;
}
.mat-mdc-tooltip-panel-left .mat-mdc-tooltip::before {
  right: -8px;
}
.mat-mdc-tooltip._mat-animation-noopable {
  animation: none;
  transform: scale(1);
}

.mat-mdc-tooltip-surface {
  word-break: normal;
  overflow-wrap: anywhere;
  padding: 4px 8px;
  min-width: 40px;
  max-width: 200px;
  min-height: 24px;
  max-height: 40vh;
  box-sizing: border-box;
  overflow: hidden;
  text-align: center;
  will-change: transform, opacity;
  background-color: var(--mat-tooltip-container-color, var(--mat-sys-inverse-surface));
  color: var(--mat-tooltip-supporting-text-color, var(--mat-sys-inverse-on-surface));
  border-radius: var(--mat-tooltip-container-shape, var(--mat-sys-corner-extra-small));
  font-family: var(--mat-tooltip-supporting-text-font, var(--mat-sys-body-small-font));
  font-size: var(--mat-tooltip-supporting-text-size, var(--mat-sys-body-small-size));
  font-weight: var(--mat-tooltip-supporting-text-weight, var(--mat-sys-body-small-weight));
  line-height: var(--mat-tooltip-supporting-text-line-height, var(--mat-sys-body-small-line-height));
  letter-spacing: var(--mat-tooltip-supporting-text-tracking, var(--mat-sys-body-small-tracking));
}
.mat-mdc-tooltip-surface::before {
  position: absolute;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  top: 0;
  left: 0;
  border: 1px solid transparent;
  border-radius: inherit;
  content: "";
  pointer-events: none;
}
.mdc-tooltip--multiline .mat-mdc-tooltip-surface {
  text-align: left;
}
[dir=rtl] .mdc-tooltip--multiline .mat-mdc-tooltip-surface {
  text-align: right;
}

.mat-mdc-tooltip-panel {
  line-height: normal;
}
.mat-mdc-tooltip-panel.mat-mdc-tooltip-panel-non-interactive {
  pointer-events: none;
}

@keyframes mat-mdc-tooltip-show {
  0% {
    opacity: 0;
    transform: scale(0.8);
  }
  100% {
    opacity: 1;
    transform: scale(1);
  }
}
@keyframes mat-mdc-tooltip-hide {
  0% {
    opacity: 1;
    transform: scale(1);
  }
  100% {
    opacity: 0;
    transform: scale(0.8);
  }
}
.mat-mdc-tooltip-show {
  animation: mat-mdc-tooltip-show 150ms cubic-bezier(0, 0, 0.2, 1) forwards;
}

.mat-mdc-tooltip-hide {
  animation: mat-mdc-tooltip-hide 75ms cubic-bezier(0.4, 0, 1, 1) forwards;
}
`],encapsulation:2,changeDetection:0})}return n})();var _g=(()=>{class n{static \u0275fac=function(t){return new(t||n)};static \u0275mod=L({type:n});static \u0275inj=N({imports:[Go,Ut,J,Rt]})}return n})();var Qr=["*"];function Hx(n,i){n&1&&U(0)}var xg=["tabListContainer"],wg=["tabList"],Cg=["tabListInner"],kg=["nextPaginator"],Dg=["previousPaginator"],Ux=["content"];function Wx(n,i){}var qx=["tabBodyWrapper"],Gx=["tabHeader"];function Qx(n,i){}function $x(n,i){if(n&1&&lt(0,Qx,0,0,"ng-template",12),n&2){let e=ce().$implicit;ge("cdkPortalOutlet",e.templateLabel)}}function Kx(n,i){if(n&1&&Lt(0),n&2){let e=ce().$implicit;Sn(e.textLabel)}}function Yx(n,i){if(n&1){let e=ti();V(0,"div",7,2),X("click",function(){let r=Et(e),o=r.$implicit,a=r.$index,s=ce(),l=qt(1);return Mt(s._handleClick(o,l,a))})("cdkFocusChange",function(r){let o=Et(e).$index,a=ce();return Mt(a._tabFocusChanged(r,o))}),ve(2,"span",8)(3,"div",9),V(4,"span",10)(5,"span",11),ae(6,$x,1,1,null,12)(7,Kx,1,1),H()()()}if(n&2){let e=i.$implicit,t=i.$index,r=qt(1),o=ce();ze(e.labelClass),B("mdc-tab--active",o.selectedIndex===t),ge("id",o._getTabLabelId(e,t))("disabled",e.disabled)("fitInkBarToContent",o.fitInkBarToContent),G("tabIndex",o._getTabIndex(t))("aria-posinset",t+1)("aria-setsize",o._tabs.length)("aria-controls",o._getTabContentId(t))("aria-selected",o.selectedIndex===t)("aria-label",e.ariaLabel||null)("aria-labelledby",!e.ariaLabel&&e.ariaLabelledby?e.ariaLabelledby:null),z(3),ge("matRippleTrigger",r)("matRippleDisabled",e.disabled||o.disableRipple),z(3),se(e.templateLabel?6:7)}}function Xx(n,i){n&1&&U(0)}function Zx(n,i){if(n&1){let e=ti();V(0,"mat-tab-body",13),X("_onCentered",function(){Et(e);let r=ce();return Mt(r._removeTabBodyWrapperHeight())})("_onCentering",function(r){Et(e);let o=ce();return Mt(o._setTabBodyWrapperHeight(r))})("_beforeCentering",function(r){Et(e);let o=ce();return Mt(o._bodyCentered(r))}),H()}if(n&2){let e=i.$implicit,t=i.$index,r=ce();ze(e.bodyClass),ge("id",r._getTabContentId(t))("content",e.content)("position",e.position)("animationDuration",r.animationDuration)("preserveContent",r.preserveContent),G("tabindex",r.contentTabIndex!=null&&r.selectedIndex===t?r.contentTabIndex:null)("aria-labelledby",r._getTabLabelId(e,t))("aria-hidden",r.selectedIndex!==t)}}var Jx=["mat-tab-nav-bar",""],ew=["mat-tab-link",""],tw=new k("MatTabContent"),nw=(()=>{class n{template=d(Fe);constructor(){}static \u0275fac=function(t){return new(t||n)};static \u0275dir=x({type:n,selectors:[["","matTabContent",""]],features:[Z([{provide:tw,useExisting:n}])]})}return n})(),iw=new k("MatTabLabel"),Sg=new k("MAT_TAB"),rw=(()=>{class n extends Mf{_closestTab=d(Sg,{optional:!0});static \u0275fac=(()=>{let e;return function(r){return(e||(e=pe(n)))(r||n)}})();static \u0275dir=x({type:n,selectors:[["","mat-tab-label",""],["","matTabLabel",""]],features:[Z([{provide:iw,useExisting:n}]),$]})}return n})(),Eg=new k("MAT_TAB_GROUP"),ow=(()=>{class n{_viewContainerRef=d(Qe);_closestTabGroup=d(Eg,{optional:!0});disabled=!1;get templateLabel(){return this._templateLabel}set templateLabel(e){this._setTemplateLabelInput(e)}_templateLabel;_explicitContent=void 0;_implicitContent;textLabel="";ariaLabel;ariaLabelledby;labelClass;bodyClass;id=null;_contentPortal=null;get content(){return this._contentPortal}_stateChanges=new P;position=null;origin=null;isActive=!1;constructor(){d(Ve).load(At)}ngOnChanges(e){(e.hasOwnProperty("textLabel")||e.hasOwnProperty("disabled"))&&this._stateChanges.next()}ngOnDestroy(){this._stateChanges.complete()}ngOnInit(){this._contentPortal=new St(this._explicitContent||this._implicitContent,this._viewContainerRef)}_setTemplateLabelInput(e){e&&e._closestTab===this&&(this._templateLabel=e)}static \u0275fac=function(t){return new(t||n)};static \u0275cmp=j({type:n,selectors:[["mat-tab"]],contentQueries:function(t,r,o){if(t&1&&je(o,rw,5)(o,nw,7,Fe),t&2){let a;T(a=I())&&(r.templateLabel=a.first),T(a=I())&&(r._explicitContent=a.first)}},viewQuery:function(t,r){if(t&1&&De(Fe,7),t&2){let o;T(o=I())&&(r._implicitContent=o.first)}},hostAttrs:["hidden",""],hostVars:1,hostBindings:function(t,r){t&2&&G("id",null)},inputs:{disabled:[2,"disabled","disabled",M],textLabel:[0,"label","textLabel"],ariaLabel:[0,"aria-label","ariaLabel"],ariaLabelledby:[0,"aria-labelledby","ariaLabelledby"],labelClass:"labelClass",bodyClass:"bodyClass",id:"id"},exportAs:["matTab"],features:[Z([{provide:Sg,useExisting:n}]),ke],ngContentSelectors:Qr,decls:1,vars:0,template:function(t,r){t&1&&(re(),sr(0,Hx,1,0,"ng-template"))},encapsulation:2})}return n})(),Rd="mdc-tab-indicator--active",bg="mdc-tab-indicator--no-transition",Ks=class{_items;_currentItem;constructor(i){this._items=i}hide(){this._items.forEach(i=>i.deactivateInkBar()),this._currentItem=void 0}alignToElement(i){let e=this._items.find(r=>r.elementRef.nativeElement===i),t=this._currentItem;if(e!==t&&(t?.deactivateInkBar(),e)){let r=t?.elementRef.nativeElement.getBoundingClientRect?.();e.activateInkBar(r),this._currentItem=e}}},Mg=(()=>{class n{_elementRef=d(F);_inkBarElement=null;_inkBarContentElement=null;_fitToContent=!1;get fitInkBarToContent(){return this._fitToContent}set fitInkBarToContent(e){this._fitToContent!==e&&(this._fitToContent=e,this._inkBarElement&&this._appendInkBarElement())}activateInkBar(e){let t=this._elementRef.nativeElement;if(!e||!t.getBoundingClientRect||!this._inkBarContentElement){t.classList.add(Rd);return}let r=t.getBoundingClientRect(),o=e.width/r.width,a=e.left-r.left;t.classList.add(bg),this._inkBarContentElement.style.setProperty("transform",`translateX(${a}px) scaleX(${o})`),t.getBoundingClientRect(),t.classList.remove(bg),t.classList.add(Rd),this._inkBarContentElement.style.setProperty("transform","")}deactivateInkBar(){this._elementRef.nativeElement.classList.remove(Rd)}ngOnInit(){this._createInkBarElement()}ngOnDestroy(){this._inkBarElement?.remove(),this._inkBarElement=this._inkBarContentElement=null}_createInkBarElement(){let e=this._elementRef.nativeElement.ownerDocument||document,t=this._inkBarElement=e.createElement("span"),r=this._inkBarContentElement=e.createElement("span");t.className="mdc-tab-indicator",r.className="mdc-tab-indicator__content mdc-tab-indicator__content--underline",t.appendChild(this._inkBarContentElement),this._appendInkBarElement()}_appendInkBarElement(){this._inkBarElement;let e=this._fitToContent?this._elementRef.nativeElement.querySelector(".mdc-tab__content"):this._elementRef.nativeElement;e.appendChild(this._inkBarElement)}static \u0275fac=function(t){return new(t||n)};static \u0275dir=x({type:n,inputs:{fitInkBarToContent:[2,"fitInkBarToContent","fitInkBarToContent",M]}})}return n})();var Tg=(()=>{class n extends Mg{elementRef=d(F);disabled=!1;focus(){this.elementRef.nativeElement.focus()}getOffsetLeft(){return this.elementRef.nativeElement.offsetLeft}getOffsetWidth(){return this.elementRef.nativeElement.offsetWidth}static \u0275fac=(()=>{let e;return function(r){return(e||(e=pe(n)))(r||n)}})();static \u0275dir=x({type:n,selectors:[["","matTabLabelWrapper",""]],hostVars:3,hostBindings:function(t,r){t&2&&(G("aria-disabled",!!r.disabled),B("mat-mdc-tab-disabled",r.disabled))},inputs:{disabled:[2,"disabled","disabled",M]},features:[$]})}return n})(),vg={passive:!0},aw=650,sw=100,Ig=(()=>{class n{_elementRef=d(F);_changeDetectorRef=d(_e);_viewportRuler=d(gt);_dir=d(Oe,{optional:!0});_ngZone=d(Y);_platform=d(me);_sharedResizeObserver=d(Ns);_injector=d(ie);_renderer=d(be);_animationsDisabled=xe();_eventCleanups;_scrollDistance=0;_selectedIndexChanged=!1;_destroyed=new P;_showPaginationControls=!1;_disableScrollAfter=!0;_disableScrollBefore=!0;_tabLabelCount;_scrollDistanceChanged=!1;_keyManager;_currentTextContent;_stopScrolling=new P;disablePagination=!1;get selectedIndex(){return this._selectedIndex}set selectedIndex(e){let t=isNaN(e)?0:e;this._selectedIndex!=t&&(this._selectedIndexChanged=!0,this._selectedIndex=t,this._keyManager&&this._keyManager.updateActiveItem(t))}_selectedIndex=0;selectFocusedIndex=new q;indexFocused=new q;constructor(){this._eventCleanups=this._ngZone.runOutsideAngular(()=>[this._renderer.listen(this._elementRef.nativeElement,"mouseleave",()=>this._stopInterval())])}ngAfterViewInit(){this._eventCleanups.push(this._renderer.listen(this._previousPaginator.nativeElement,"touchstart",()=>this._handlePaginatorPress("before"),vg),this._renderer.listen(this._nextPaginator.nativeElement,"touchstart",()=>this._handlePaginatorPress("after"),vg))}ngAfterContentInit(){let e=this._dir?this._dir.change:we("ltr"),t=this._sharedResizeObserver.observe(this._elementRef.nativeElement).pipe(Kn(32),te(this._destroyed)),r=this._viewportRuler.change(150).pipe(te(this._destroyed)),o=()=>{this.updatePagination(),this._alignInkBarToSelectedTab()};this._keyManager=new Bn(this._items).withHorizontalOrientation(this._getLayoutDirection()).withHomeAndEnd().withWrap().skipPredicate(()=>!1),this._keyManager.updateActiveItem(Math.max(this._selectedIndex,0)),Ie(o,{injector:this._injector}),Ue(e,r,t,this._items.changes,this._itemsResized()).pipe(te(this._destroyed)).subscribe(()=>{this._ngZone.run(()=>{Promise.resolve().then(()=>{this._scrollDistance=Math.max(0,Math.min(this._getMaxScrollDistance(),this._scrollDistance)),o()})}),this._keyManager?.withHorizontalOrientation(this._getLayoutDirection())}),this._keyManager.change.subscribe(a=>{this.indexFocused.emit(a),this._setTabFocus(a)})}_itemsResized(){return typeof ResizeObserver!="function"?Ft:this._items.changes.pipe(Me(this._items),nt(e=>new Ee(t=>this._ngZone.runOutsideAngular(()=>{let r=new ResizeObserver(o=>t.next(o));return e.forEach(o=>r.observe(o.elementRef.nativeElement)),()=>{r.disconnect()}}))),ar(1),Ce(e=>e.some(t=>t.contentRect.width>0&&t.contentRect.height>0)))}ngAfterContentChecked(){this._tabLabelCount!=this._items.length&&(this.updatePagination(),this._tabLabelCount=this._items.length,this._changeDetectorRef.markForCheck()),this._selectedIndexChanged&&(this._scrollToLabel(this._selectedIndex),this._checkScrollingControls(),this._alignInkBarToSelectedTab(),this._selectedIndexChanged=!1,this._changeDetectorRef.markForCheck()),this._scrollDistanceChanged&&(this._updateTabScrollPosition(),this._scrollDistanceChanged=!1,this._changeDetectorRef.markForCheck())}ngOnDestroy(){this._eventCleanups.forEach(e=>e()),this._keyManager?.destroy(),this._destroyed.next(),this._destroyed.complete(),this._stopScrolling.complete()}_handleKeydown(e){if(!Re(e))switch(e.keyCode){case 13:case 32:if(this.focusIndex!==this.selectedIndex){let t=this._items.get(this.focusIndex);t&&!t.disabled&&(this.selectFocusedIndex.emit(this.focusIndex),this._itemSelected(e))}break;default:this._keyManager?.onKeydown(e)}}_onContentChanges(){let e=this._elementRef.nativeElement.textContent;e!==this._currentTextContent&&(this._currentTextContent=e||"",this._ngZone.run(()=>{this.updatePagination(),this._alignInkBarToSelectedTab(),this._changeDetectorRef.markForCheck()}))}updatePagination(){this._checkPaginationEnabled(),this._checkScrollingControls(),this._updateTabScrollPosition()}get focusIndex(){return this._keyManager?this._keyManager.activeItemIndex:0}set focusIndex(e){!this._isValidIndex(e)||this.focusIndex===e||!this._keyManager||this._keyManager.setActiveItem(e)}_isValidIndex(e){return this._items?!!this._items.toArray()[e]:!0}_setTabFocus(e){if(this._showPaginationControls&&this._scrollToLabel(e),this._items&&this._items.length){this._items.toArray()[e].focus();let t=this._tabListContainer.nativeElement;this._getLayoutDirection()=="ltr"?t.scrollLeft=0:t.scrollLeft=t.scrollWidth-t.offsetWidth}}_getLayoutDirection(){return this._dir&&this._dir.value==="rtl"?"rtl":"ltr"}_updateTabScrollPosition(){if(this.disablePagination)return;let e=this.scrollDistance,t=this._getLayoutDirection()==="ltr"?-e:e;this._tabList.nativeElement.style.transform=`translateX(${Math.round(t)}px)`,(this._platform.TRIDENT||this._platform.EDGE)&&(this._tabListContainer.nativeElement.scrollLeft=0)}get scrollDistance(){return this._scrollDistance}set scrollDistance(e){this._scrollTo(e)}_scrollHeader(e){let t=this._tabListContainer.nativeElement.offsetWidth,r=(e=="before"?-1:1)*t/3;return this._scrollTo(this._scrollDistance+r)}_handlePaginatorClick(e){this._stopInterval(),this._scrollHeader(e)}_scrollToLabel(e){if(this.disablePagination)return;let t=this._items?this._items.toArray()[e]:null;if(!t)return;let r=this._tabListContainer.nativeElement.offsetWidth,{offsetLeft:o,offsetWidth:a}=t.elementRef.nativeElement,s,l;this._getLayoutDirection()=="ltr"?(s=o,l=s+a):(l=this._tabListInner.nativeElement.offsetWidth-o,s=l-a);let c=this.scrollDistance,m=this.scrollDistance+r;s<c?this.scrollDistance-=c-s:l>m&&(this.scrollDistance+=Math.min(l-m,s-c))}_checkPaginationEnabled(){if(this.disablePagination)this._showPaginationControls=!1;else{let e=this._tabListInner.nativeElement.scrollWidth,t=this._elementRef.nativeElement.offsetWidth,r=e-t>=5;r||(this.scrollDistance=0),r!==this._showPaginationControls&&(this._showPaginationControls=r,this._changeDetectorRef.markForCheck())}}_checkScrollingControls(){this.disablePagination?this._disableScrollAfter=this._disableScrollBefore=!0:(this._disableScrollBefore=this.scrollDistance==0,this._disableScrollAfter=this.scrollDistance==this._getMaxScrollDistance(),this._changeDetectorRef.markForCheck())}_getMaxScrollDistance(){let e=this._tabListInner.nativeElement.scrollWidth,t=this._tabListContainer.nativeElement.offsetWidth;return e-t||0}_alignInkBarToSelectedTab(){let e=this._items&&this._items.length?this._items.toArray()[this.selectedIndex]:null,t=e?e.elementRef.nativeElement:null;t?this._inkBar.alignToElement(t):this._inkBar.hide()}_stopInterval(){this._stopScrolling.next()}_handlePaginatorPress(e,t){t&&t.button!=null&&t.button!==0||(this._stopInterval(),ha(aw,sw).pipe(te(Ue(this._stopScrolling,this._destroyed))).subscribe(()=>{let{maxScrollDistance:r,distance:o}=this._scrollHeader(e);(o===0||o>=r)&&this._stopInterval()}))}_scrollTo(e){if(this.disablePagination)return{maxScrollDistance:0,distance:0};let t=this._getMaxScrollDistance();return this._scrollDistance=Math.max(0,Math.min(t,e)),this._scrollDistanceChanged=!0,this._checkScrollingControls(),{maxScrollDistance:t,distance:this._scrollDistance}}static \u0275fac=function(t){return new(t||n)};static \u0275dir=x({type:n,inputs:{disablePagination:[2,"disablePagination","disablePagination",M],selectedIndex:[2,"selectedIndex","selectedIndex",Ke]},outputs:{selectFocusedIndex:"selectFocusedIndex",indexFocused:"indexFocused"}})}return n})(),lw=(()=>{class n extends Ig{_items;_tabListContainer;_tabList;_tabListInner;_nextPaginator;_previousPaginator;_inkBar;ariaLabel;ariaLabelledby;disableRipple=!1;ngAfterContentInit(){this._inkBar=new Ks(this._items),super.ngAfterContentInit()}_itemSelected(e){e.preventDefault()}static \u0275fac=(()=>{let e;return function(r){return(e||(e=pe(n)))(r||n)}})();static \u0275cmp=j({type:n,selectors:[["mat-tab-header"]],contentQueries:function(t,r,o){if(t&1&&je(o,Tg,4),t&2){let a;T(a=I())&&(r._items=a)}},viewQuery:function(t,r){if(t&1&&De(xg,7)(wg,7)(Cg,7)(kg,5)(Dg,5),t&2){let o;T(o=I())&&(r._tabListContainer=o.first),T(o=I())&&(r._tabList=o.first),T(o=I())&&(r._tabListInner=o.first),T(o=I())&&(r._nextPaginator=o.first),T(o=I())&&(r._previousPaginator=o.first)}},hostAttrs:[1,"mat-mdc-tab-header"],hostVars:4,hostBindings:function(t,r){t&2&&B("mat-mdc-tab-header-pagination-controls-enabled",r._showPaginationControls)("mat-mdc-tab-header-rtl",r._getLayoutDirection()=="rtl")},inputs:{ariaLabel:[0,"aria-label","ariaLabel"],ariaLabelledby:[0,"aria-labelledby","ariaLabelledby"],disableRipple:[2,"disableRipple","disableRipple",M]},features:[$],ngContentSelectors:Qr,decls:13,vars:10,consts:[["previousPaginator",""],["tabListContainer",""],["tabList",""],["tabListInner",""],["nextPaginator",""],["mat-ripple","",1,"mat-mdc-tab-header-pagination","mat-mdc-tab-header-pagination-before",3,"click","mousedown","touchend","matRippleDisabled"],[1,"mat-mdc-tab-header-pagination-chevron"],[1,"mat-mdc-tab-label-container",3,"keydown"],["role","tablist",1,"mat-mdc-tab-list",3,"cdkObserveContent"],[1,"mat-mdc-tab-labels"],["mat-ripple","",1,"mat-mdc-tab-header-pagination","mat-mdc-tab-header-pagination-after",3,"mousedown","click","touchend","matRippleDisabled"]],template:function(t,r){t&1&&(re(),V(0,"div",5,0),X("click",function(){return r._handlePaginatorClick("before")})("mousedown",function(a){return r._handlePaginatorPress("before",a)})("touchend",function(){return r._stopInterval()}),ve(2,"div",6),H(),V(3,"div",7,1),X("keydown",function(a){return r._handleKeydown(a)}),V(5,"div",8,2),X("cdkObserveContent",function(){return r._onContentChanges()}),V(7,"div",9,3),U(9),H()()(),V(10,"div",10,4),X("mousedown",function(a){return r._handlePaginatorPress("after",a)})("click",function(){return r._handlePaginatorClick("after")})("touchend",function(){return r._stopInterval()}),ve(12,"div",6),H()),t&2&&(B("mat-mdc-tab-header-pagination-disabled",r._disableScrollBefore),ge("matRippleDisabled",r._disableScrollBefore||r.disableRipple),z(3),B("_mat-animation-noopable",r._animationsDisabled),z(2),G("aria-label",r.ariaLabel||null)("aria-labelledby",r.ariaLabelledby||null),z(5),B("mat-mdc-tab-header-pagination-disabled",r._disableScrollAfter),ge("matRippleDisabled",r._disableScrollAfter||r.disableRipple))},dependencies:[cn,id],styles:[`.mat-mdc-tab-header {
  display: flex;
  overflow: hidden;
  position: relative;
  flex-shrink: 0;
}

.mdc-tab-indicator .mdc-tab-indicator__content {
  transition-duration: var(--mat-tab-animation-duration, 250ms);
}

.mat-mdc-tab-header-pagination {
  -webkit-user-select: none;
  user-select: none;
  position: relative;
  display: none;
  justify-content: center;
  align-items: center;
  min-width: 32px;
  cursor: pointer;
  z-index: 2;
  -webkit-tap-highlight-color: transparent;
  touch-action: none;
  box-sizing: content-box;
  outline: 0;
}
.mat-mdc-tab-header-pagination::-moz-focus-inner {
  border: 0;
}
.mat-mdc-tab-header-pagination .mat-ripple-element {
  opacity: 0.12;
  background-color: var(--mat-tab-inactive-ripple-color, var(--mat-sys-on-surface));
}
.mat-mdc-tab-header-pagination-controls-enabled .mat-mdc-tab-header-pagination {
  display: flex;
}

.mat-mdc-tab-header-pagination-before,
.mat-mdc-tab-header-rtl .mat-mdc-tab-header-pagination-after {
  padding-left: 4px;
}
.mat-mdc-tab-header-pagination-before .mat-mdc-tab-header-pagination-chevron,
.mat-mdc-tab-header-rtl .mat-mdc-tab-header-pagination-after .mat-mdc-tab-header-pagination-chevron {
  transform: rotate(-135deg);
}

.mat-mdc-tab-header-rtl .mat-mdc-tab-header-pagination-before,
.mat-mdc-tab-header-pagination-after {
  padding-right: 4px;
}
.mat-mdc-tab-header-rtl .mat-mdc-tab-header-pagination-before .mat-mdc-tab-header-pagination-chevron,
.mat-mdc-tab-header-pagination-after .mat-mdc-tab-header-pagination-chevron {
  transform: rotate(45deg);
}

.mat-mdc-tab-header-pagination-chevron {
  border-style: solid;
  border-width: 2px 2px 0 0;
  height: 8px;
  width: 8px;
  border-color: var(--mat-tab-pagination-icon-color, var(--mat-sys-on-surface));
}

.mat-mdc-tab-header-pagination-disabled {
  box-shadow: none;
  cursor: default;
  pointer-events: none;
}
.mat-mdc-tab-header-pagination-disabled .mat-mdc-tab-header-pagination-chevron {
  opacity: 0.4;
}

.mat-mdc-tab-list {
  flex-grow: 1;
  position: relative;
  transition: transform 500ms cubic-bezier(0.35, 0, 0.25, 1);
}
._mat-animation-noopable .mat-mdc-tab-list {
  transition: none;
}

.mat-mdc-tab-label-container {
  display: flex;
  flex-grow: 1;
  overflow: hidden;
  z-index: 1;
  border-bottom-style: solid;
  border-bottom-width: var(--mat-tab-divider-height, 1px);
  border-bottom-color: var(--mat-tab-divider-color, var(--mat-sys-surface-variant));
}
.mat-mdc-tab-group-inverted-header .mat-mdc-tab-label-container {
  border-bottom: none;
  border-top-style: solid;
  border-top-width: var(--mat-tab-divider-height, 1px);
  border-top-color: var(--mat-tab-divider-color, var(--mat-sys-surface-variant));
}

.mat-mdc-tab-labels {
  display: flex;
  flex: 1 0 auto;
}
[mat-align-tabs=center] > .mat-mdc-tab-header .mat-mdc-tab-labels {
  justify-content: center;
}
[mat-align-tabs=end] > .mat-mdc-tab-header .mat-mdc-tab-labels {
  justify-content: flex-end;
}
.cdk-drop-list .mat-mdc-tab-labels, .mat-mdc-tab-labels.cdk-drop-list {
  min-height: var(--mat-tab-container-height, 48px);
}

.mat-mdc-tab::before {
  margin: 5px;
}
@media (forced-colors: active) {
  .mat-mdc-tab[aria-disabled=true] {
    color: GrayText;
  }
}
`],encapsulation:2})}return n})(),Ag=new k("MAT_TABS_CONFIG"),yg=(()=>{class n extends Hn{_host=d(Od);_ngZone=d(Y);_centeringSub=Te.EMPTY;_leavingSub=Te.EMPTY;constructor(){super()}ngOnInit(){super.ngOnInit(),this._centeringSub=this._host._beforeCentering.pipe(Me(this._host._isCenterPosition())).subscribe(e=>{this._host._content&&e&&!this.hasAttached()&&this._ngZone.run(()=>{Promise.resolve().then(),this.attach(this._host._content)})}),this._leavingSub=this._host._afterLeavingCenter.subscribe(()=>{this._host.preserveContent||this._ngZone.run(()=>this.detach())})}ngOnDestroy(){super.ngOnDestroy(),this._centeringSub.unsubscribe(),this._leavingSub.unsubscribe()}static \u0275fac=function(t){return new(t||n)};static \u0275dir=x({type:n,selectors:[["","matTabBodyHost",""]],features:[$]})}return n})(),Od=(()=>{class n{_elementRef=d(F);_dir=d(Oe,{optional:!0});_ngZone=d(Y);_injector=d(ie);_renderer=d(be);_diAnimationsDisabled=xe();_eventCleanups;_initialized=!1;_fallbackTimer;_positionIndex;_dirChangeSubscription=Te.EMPTY;_position;_previousPosition;_onCentering=new q;_beforeCentering=new q;_afterLeavingCenter=new q;_onCentered=new q(!0);_portalHost;_contentElement;_content;animationDuration="500ms";preserveContent=!1;set position(e){this._positionIndex=e,this._computePositionAnimationState()}constructor(){if(this._dir){let e=d(_e);this._dirChangeSubscription=this._dir.change.subscribe(t=>{this._computePositionAnimationState(t),e.markForCheck()})}}ngOnInit(){this._bindTransitionEvents(),this._position==="center"&&(this._setActiveClass(!0),Ie(()=>this._onCentering.emit(this._elementRef.nativeElement.clientHeight),{injector:this._injector})),this._initialized=!0}ngOnDestroy(){clearTimeout(this._fallbackTimer),this._eventCleanups?.forEach(e=>e()),this._dirChangeSubscription.unsubscribe()}_bindTransitionEvents(){this._ngZone.runOutsideAngular(()=>{let e=this._elementRef.nativeElement,t=r=>{r.target===this._contentElement?.nativeElement&&(this._elementRef.nativeElement.classList.remove("mat-tab-body-animating"),r.type==="transitionend"&&this._transitionDone())};this._eventCleanups=[this._renderer.listen(e,"transitionstart",r=>{r.target===this._contentElement?.nativeElement&&(this._elementRef.nativeElement.classList.add("mat-tab-body-animating"),this._transitionStarted())}),this._renderer.listen(e,"transitionend",t),this._renderer.listen(e,"transitioncancel",t)]})}_transitionStarted(){clearTimeout(this._fallbackTimer);let e=this._position==="center";this._beforeCentering.emit(e),e&&this._onCentering.emit(this._elementRef.nativeElement.clientHeight)}_transitionDone(){this._position==="center"?this._onCentered.emit():this._previousPosition==="center"&&this._afterLeavingCenter.emit()}_setActiveClass(e){this._elementRef.nativeElement.classList.toggle("mat-mdc-tab-body-active",e)}_getLayoutDirection(){return this._dir&&this._dir.value==="rtl"?"rtl":"ltr"}_isCenterPosition(){return this._positionIndex===0}_computePositionAnimationState(e=this._getLayoutDirection()){this._previousPosition=this._position,this._positionIndex<0?this._position=e=="ltr"?"left":"right":this._positionIndex>0?this._position=e=="ltr"?"right":"left":this._position="center",this._animationsDisabled()?this._simulateTransitionEvents():this._initialized&&(this._position==="center"||this._previousPosition==="center")&&(clearTimeout(this._fallbackTimer),this._fallbackTimer=this._ngZone.runOutsideAngular(()=>setTimeout(()=>this._simulateTransitionEvents(),100)))}_simulateTransitionEvents(){this._transitionStarted(),Ie(()=>this._transitionDone(),{injector:this._injector})}_animationsDisabled(){return this._diAnimationsDisabled||this.animationDuration==="0ms"||this.animationDuration==="0s"}static \u0275fac=function(t){return new(t||n)};static \u0275cmp=j({type:n,selectors:[["mat-tab-body"]],viewQuery:function(t,r){if(t&1&&De(yg,5)(Ux,5),t&2){let o;T(o=I())&&(r._portalHost=o.first),T(o=I())&&(r._contentElement=o.first)}},hostAttrs:[1,"mat-mdc-tab-body"],hostVars:1,hostBindings:function(t,r){t&2&&G("inert",r._position==="center"?null:"")},inputs:{_content:[0,"content","_content"],animationDuration:"animationDuration",preserveContent:"preserveContent",position:"position"},outputs:{_onCentering:"_onCentering",_beforeCentering:"_beforeCentering",_onCentered:"_onCentered"},decls:3,vars:6,consts:[["content",""],["cdkScrollable","",1,"mat-mdc-tab-body-content"],["matTabBodyHost",""]],template:function(t,r){t&1&&(V(0,"div",1,0),lt(2,Wx,0,0,"ng-template",2),H()),t&2&&B("mat-tab-body-content-left",r._position==="left")("mat-tab-body-content-right",r._position==="right")("mat-tab-body-content-can-animate",r._position==="center"||r._previousPosition==="center")},dependencies:[yg,zr],styles:[`.mat-mdc-tab-body {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  display: block;
  overflow: hidden;
  outline: 0;
  flex-basis: 100%;
}
.mat-mdc-tab-body.mat-mdc-tab-body-active {
  position: relative;
  overflow-x: hidden;
  overflow-y: auto;
  z-index: 1;
  flex-grow: 1;
}
.mat-mdc-tab-group.mat-mdc-tab-group-dynamic-height .mat-mdc-tab-body.mat-mdc-tab-body-active {
  overflow-y: hidden;
}

.mat-mdc-tab-body-content {
  height: 100%;
  overflow: auto;
  transform: none;
  visibility: hidden;
}
.mat-tab-body-animating > .mat-mdc-tab-body-content, .mat-mdc-tab-body-active > .mat-mdc-tab-body-content {
  visibility: visible;
}
.mat-tab-body-animating > .mat-mdc-tab-body-content {
  min-height: 1px;
}
.mat-mdc-tab-group-dynamic-height .mat-mdc-tab-body-content {
  overflow: hidden;
}

.mat-tab-body-content-can-animate {
  transition: transform var(--mat-tab-animation-duration) 1ms cubic-bezier(0.35, 0, 0.25, 1);
}
.mat-mdc-tab-body-wrapper._mat-animation-noopable .mat-tab-body-content-can-animate {
  transition: none;
}

.mat-tab-body-content-left {
  transform: translate3d(-100%, 0, 0);
}

.mat-tab-body-content-right {
  transform: translate3d(100%, 0, 0);
}
`],encapsulation:2})}return n})(),wH=(()=>{class n{_elementRef=d(F);_changeDetectorRef=d(_e);_ngZone=d(Y);_tabsSubscription=Te.EMPTY;_tabLabelSubscription=Te.EMPTY;_tabBodySubscription=Te.EMPTY;_diAnimationsDisabled=xe();_allTabs;_tabBodies;_tabBodyWrapper;_tabHeader;_tabs=new Dn;_indexToSelect=0;_lastFocusedTabIndex=null;_tabBodyWrapperHeight=0;color;get fitInkBarToContent(){return this._fitInkBarToContent}set fitInkBarToContent(e){this._fitInkBarToContent=e,this._changeDetectorRef.markForCheck()}_fitInkBarToContent=!1;stretchTabs=!0;alignTabs=null;dynamicHeight=!1;get selectedIndex(){return this._selectedIndex}set selectedIndex(e){this._indexToSelect=isNaN(e)?null:e}_selectedIndex=null;headerPosition="above";get animationDuration(){return this._animationDuration}set animationDuration(e){let t=e+"";this._animationDuration=/^\d+$/.test(t)?e+"ms":t}_animationDuration;get contentTabIndex(){return this._contentTabIndex}set contentTabIndex(e){this._contentTabIndex=isNaN(e)?null:e}_contentTabIndex=null;disablePagination=!1;disableRipple=!1;preserveContent=!1;get backgroundColor(){return this._backgroundColor}set backgroundColor(e){let t=this._elementRef.nativeElement.classList;t.remove("mat-tabs-with-background",`mat-background-${this.backgroundColor}`),e&&t.add("mat-tabs-with-background",`mat-background-${e}`),this._backgroundColor=e}_backgroundColor;ariaLabel;ariaLabelledby;selectedIndexChange=new q;focusChange=new q;animationDone=new q;selectedTabChange=new q(!0);_groupId;_isServer=!d(me).isBrowser;constructor(){let e=d(Ag,{optional:!0});this._groupId=d(ye).getId("mat-tab-group-"),this.animationDuration=e&&e.animationDuration?e.animationDuration:"500ms",this.disablePagination=e&&e.disablePagination!=null?e.disablePagination:!1,this.dynamicHeight=e&&e.dynamicHeight!=null?e.dynamicHeight:!1,e?.contentTabIndex!=null&&(this.contentTabIndex=e.contentTabIndex),this.preserveContent=!!e?.preserveContent,this.fitInkBarToContent=e&&e.fitInkBarToContent!=null?e.fitInkBarToContent:!1,this.stretchTabs=e&&e.stretchTabs!=null?e.stretchTabs:!0,this.alignTabs=e&&e.alignTabs!=null?e.alignTabs:null}ngAfterContentChecked(){let e=this._indexToSelect=this._clampTabIndex(this._indexToSelect);if(this._selectedIndex!=e){let t=this._selectedIndex==null;if(!t){this.selectedTabChange.emit(this._createChangeEvent(e));let r=this._tabBodyWrapper.nativeElement;r.style.minHeight=r.clientHeight+"px"}Promise.resolve().then(()=>{this._tabs.forEach((r,o)=>r.isActive=o===e),t||(this.selectedIndexChange.emit(e),this._tabBodyWrapper.nativeElement.style.minHeight="")})}this._tabs.forEach((t,r)=>{t.position=r-e,this._selectedIndex!=null&&t.position==0&&!t.origin&&(t.origin=e-this._selectedIndex)}),this._selectedIndex!==e&&(this._selectedIndex=e,this._lastFocusedTabIndex=null,this._changeDetectorRef.markForCheck())}ngAfterContentInit(){this._subscribeToAllTabChanges(),this._subscribeToTabLabels(),this._tabsSubscription=this._tabs.changes.subscribe(()=>{let e=this._clampTabIndex(this._indexToSelect);if(e===this._selectedIndex){let t=this._tabs.toArray(),r;for(let o=0;o<t.length;o++)if(t[o].isActive){this._indexToSelect=this._selectedIndex=o,this._lastFocusedTabIndex=null,r=t[o];break}!r&&t[e]&&Promise.resolve().then(()=>{t[e].isActive=!0,this.selectedTabChange.emit(this._createChangeEvent(e))})}this._changeDetectorRef.markForCheck()})}ngAfterViewInit(){this._tabBodySubscription=this._tabBodies.changes.subscribe(()=>this._bodyCentered(!0))}_subscribeToAllTabChanges(){this._allTabs.changes.pipe(Me(this._allTabs)).subscribe(e=>{this._tabs.reset(e.filter(t=>t._closestTabGroup===this||!t._closestTabGroup)),this._tabs.notifyOnChanges()})}ngOnDestroy(){this._tabs.destroy(),this._tabsSubscription.unsubscribe(),this._tabLabelSubscription.unsubscribe(),this._tabBodySubscription.unsubscribe()}realignInkBar(){this._tabHeader&&this._tabHeader._alignInkBarToSelectedTab()}updatePagination(){this._tabHeader&&this._tabHeader.updatePagination()}focusTab(e){let t=this._tabHeader;t&&(t.focusIndex=e)}_focusChanged(e){this._lastFocusedTabIndex=e,this.focusChange.emit(this._createChangeEvent(e))}_createChangeEvent(e){let t=new Fd;return t.index=e,this._tabs&&this._tabs.length&&(t.tab=this._tabs.toArray()[e]),t}_subscribeToTabLabels(){this._tabLabelSubscription&&this._tabLabelSubscription.unsubscribe(),this._tabLabelSubscription=Ue(...this._tabs.map(e=>e._stateChanges)).subscribe(()=>this._changeDetectorRef.markForCheck())}_clampTabIndex(e){return Math.min(this._tabs.length-1,Math.max(e||0,0))}_getTabLabelId(e,t){return e.id||`${this._groupId}-label-${t}`}_getTabContentId(e){return`${this._groupId}-content-${e}`}_setTabBodyWrapperHeight(e){if(!this.dynamicHeight||!this._tabBodyWrapperHeight){this._tabBodyWrapperHeight=e;return}let t=this._tabBodyWrapper.nativeElement;t.style.height=this._tabBodyWrapperHeight+"px",this._tabBodyWrapper.nativeElement.offsetHeight&&(t.style.height=e+"px")}_removeTabBodyWrapperHeight(){let e=this._tabBodyWrapper.nativeElement;this._tabBodyWrapperHeight=e.clientHeight,e.style.height="",this._ngZone.run(()=>this.animationDone.emit())}_handleClick(e,t,r){t.focusIndex=r,e.disabled||(this.selectedIndex=r)}_getTabIndex(e){let t=this._lastFocusedTabIndex??this.selectedIndex;return e===t?0:-1}_tabFocusChanged(e,t){e&&e!=="mouse"&&e!=="touch"&&(this._tabHeader.focusIndex=t)}_bodyCentered(e){e&&this._tabBodies?.forEach((t,r)=>t._setActiveClass(r===this._selectedIndex))}_animationsDisabled(){return this._diAnimationsDisabled||this.animationDuration==="0"||this.animationDuration==="0ms"}static \u0275fac=function(t){return new(t||n)};static \u0275cmp=j({type:n,selectors:[["mat-tab-group"]],contentQueries:function(t,r,o){if(t&1&&je(o,ow,5),t&2){let a;T(a=I())&&(r._allTabs=a)}},viewQuery:function(t,r){if(t&1&&De(qx,5)(Gx,5)(Od,5),t&2){let o;T(o=I())&&(r._tabBodyWrapper=o.first),T(o=I())&&(r._tabHeader=o.first),T(o=I())&&(r._tabBodies=o)}},hostAttrs:[1,"mat-mdc-tab-group"],hostVars:11,hostBindings:function(t,r){t&2&&(G("mat-align-tabs",r.alignTabs),ze("mat-"+(r.color||"primary")),bt("--mat-tab-animation-duration",r.animationDuration),B("mat-mdc-tab-group-dynamic-height",r.dynamicHeight)("mat-mdc-tab-group-inverted-header",r.headerPosition==="below")("mat-mdc-tab-group-stretch-tabs",r.stretchTabs))},inputs:{color:"color",fitInkBarToContent:[2,"fitInkBarToContent","fitInkBarToContent",M],stretchTabs:[2,"mat-stretch-tabs","stretchTabs",M],alignTabs:[0,"mat-align-tabs","alignTabs"],dynamicHeight:[2,"dynamicHeight","dynamicHeight",M],selectedIndex:[2,"selectedIndex","selectedIndex",Ke],headerPosition:"headerPosition",animationDuration:"animationDuration",contentTabIndex:[2,"contentTabIndex","contentTabIndex",Ke],disablePagination:[2,"disablePagination","disablePagination",M],disableRipple:[2,"disableRipple","disableRipple",M],preserveContent:[2,"preserveContent","preserveContent",M],backgroundColor:"backgroundColor",ariaLabel:[0,"aria-label","ariaLabel"],ariaLabelledby:[0,"aria-labelledby","ariaLabelledby"]},outputs:{selectedIndexChange:"selectedIndexChange",focusChange:"focusChange",animationDone:"animationDone",selectedTabChange:"selectedTabChange"},exportAs:["matTabGroup"],features:[Z([{provide:Eg,useExisting:n}])],ngContentSelectors:Qr,decls:9,vars:8,consts:[["tabHeader",""],["tabBodyWrapper",""],["tabNode",""],[3,"indexFocused","selectFocusedIndex","selectedIndex","disableRipple","disablePagination","aria-label","aria-labelledby"],["role","tab","matTabLabelWrapper","","cdkMonitorElementFocus","",1,"mdc-tab","mat-mdc-tab","mat-focus-indicator",3,"id","mdc-tab--active","class","disabled","fitInkBarToContent"],[1,"mat-mdc-tab-body-wrapper"],["role","tabpanel",3,"id","class","content","position","animationDuration","preserveContent"],["role","tab","matTabLabelWrapper","","cdkMonitorElementFocus","",1,"mdc-tab","mat-mdc-tab","mat-focus-indicator",3,"click","cdkFocusChange","id","disabled","fitInkBarToContent"],[1,"mdc-tab__ripple"],["mat-ripple","",1,"mat-mdc-tab-ripple",3,"matRippleTrigger","matRippleDisabled"],[1,"mdc-tab__content"],[1,"mdc-tab__text-label"],[3,"cdkPortalOutlet"],["role","tabpanel",3,"_onCentered","_onCentering","_beforeCentering","id","content","position","animationDuration","preserveContent"]],template:function(t,r){t&1&&(re(),V(0,"mat-tab-header",3,0),X("indexFocused",function(a){return r._focusChanged(a)})("selectFocusedIndex",function(a){return r.selectedIndex=a}),ul(2,Yx,8,17,"div",4,ml),H(),ae(4,Xx,1,0),V(5,"div",5,1),ul(7,Zx,1,10,"mat-tab-body",6,ml),H()),t&2&&(ge("selectedIndex",r.selectedIndex||0)("disableRipple",r.disableRipple)("disablePagination",r.disablePagination),ym("aria-label",r.ariaLabel)("aria-labelledby",r.ariaLabelledby),z(2),hl(r._tabs),z(2),se(r._isServer?4:-1),z(),B("_mat-animation-noopable",r._animationsDisabled()),z(2),hl(r._tabs))},dependencies:[lw,Tg,nd,cn,Hn,Od],styles:[`.mdc-tab {
  min-width: 90px;
  padding: 0 24px;
  display: flex;
  flex: 1 0 auto;
  justify-content: center;
  box-sizing: border-box;
  border: none;
  outline: none;
  text-align: center;
  white-space: nowrap;
  cursor: pointer;
  z-index: 1;
  touch-action: manipulation;
}

.mdc-tab__content {
  display: flex;
  align-items: center;
  justify-content: center;
  height: inherit;
  pointer-events: none;
}

.mdc-tab__text-label {
  transition: 150ms color linear;
  display: inline-block;
  line-height: 1;
  z-index: 2;
}

.mdc-tab--active .mdc-tab__text-label {
  transition-delay: 100ms;
}

._mat-animation-noopable .mdc-tab__text-label {
  transition: none;
}

.mdc-tab-indicator {
  display: flex;
  position: absolute;
  top: 0;
  left: 0;
  justify-content: center;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 1;
}

.mdc-tab-indicator__content {
  transition: var(--mat-tab-animation-duration, 250ms) transform cubic-bezier(0.4, 0, 0.2, 1);
  transform-origin: left;
  opacity: 0;
}

.mdc-tab-indicator__content--underline {
  align-self: flex-end;
  box-sizing: border-box;
  width: 100%;
  border-top-style: solid;
}

.mdc-tab-indicator--active .mdc-tab-indicator__content {
  opacity: 1;
}

._mat-animation-noopable .mdc-tab-indicator__content, .mdc-tab-indicator--no-transition .mdc-tab-indicator__content {
  transition: none;
}

.mat-mdc-tab-ripple.mat-mdc-tab-ripple {
  position: absolute;
  top: 0;
  left: 0;
  bottom: 0;
  right: 0;
  pointer-events: none;
}

.mat-mdc-tab {
  -webkit-tap-highlight-color: transparent;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-decoration: none;
  background: none;
  height: var(--mat-tab-container-height, 48px);
  font-family: var(--mat-tab-label-text-font, var(--mat-sys-title-small-font));
  font-size: var(--mat-tab-label-text-size, var(--mat-sys-title-small-size));
  letter-spacing: var(--mat-tab-label-text-tracking, var(--mat-sys-title-small-tracking));
  line-height: var(--mat-tab-label-text-line-height, var(--mat-sys-title-small-line-height));
  font-weight: var(--mat-tab-label-text-weight, var(--mat-sys-title-small-weight));
}
.mat-mdc-tab.mdc-tab {
  flex-grow: 0;
}
.mat-mdc-tab .mdc-tab-indicator__content--underline {
  border-color: var(--mat-tab-active-indicator-color, var(--mat-sys-primary));
  border-top-width: var(--mat-tab-active-indicator-height, 2px);
  border-radius: var(--mat-tab-active-indicator-shape, 0);
}
.mat-mdc-tab:hover .mdc-tab__text-label {
  color: var(--mat-tab-inactive-hover-label-text-color, var(--mat-sys-on-surface));
}
.mat-mdc-tab:focus .mdc-tab__text-label {
  color: var(--mat-tab-inactive-focus-label-text-color, var(--mat-sys-on-surface));
}
.mat-mdc-tab.mdc-tab--active .mdc-tab__text-label {
  color: var(--mat-tab-active-label-text-color, var(--mat-sys-on-surface));
}
.mat-mdc-tab.mdc-tab--active .mdc-tab__ripple::before,
.mat-mdc-tab.mdc-tab--active .mat-ripple-element {
  background-color: var(--mat-tab-active-ripple-color, var(--mat-sys-on-surface));
}
.mat-mdc-tab.mdc-tab--active:hover .mdc-tab__text-label {
  color: var(--mat-tab-active-hover-label-text-color, var(--mat-sys-on-surface));
}
.mat-mdc-tab.mdc-tab--active:hover .mdc-tab-indicator__content--underline {
  border-color: var(--mat-tab-active-hover-indicator-color, var(--mat-sys-primary));
}
.mat-mdc-tab.mdc-tab--active:focus .mdc-tab__text-label {
  color: var(--mat-tab-active-focus-label-text-color, var(--mat-sys-on-surface));
}
.mat-mdc-tab.mdc-tab--active:focus .mdc-tab-indicator__content--underline {
  border-color: var(--mat-tab-active-focus-indicator-color, var(--mat-sys-primary));
}
.mat-mdc-tab.mat-mdc-tab-disabled {
  opacity: 0.4;
  pointer-events: none;
}
.mat-mdc-tab.mat-mdc-tab-disabled .mdc-tab__content {
  pointer-events: none;
}
.mat-mdc-tab.mat-mdc-tab-disabled .mdc-tab__ripple::before,
.mat-mdc-tab.mat-mdc-tab-disabled .mat-ripple-element {
  background-color: var(--mat-tab-disabled-ripple-color, var(--mat-sys-on-surface-variant));
}
.mat-mdc-tab .mdc-tab__ripple::before {
  content: "";
  display: block;
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  opacity: 0;
  pointer-events: none;
  background-color: var(--mat-tab-inactive-ripple-color, var(--mat-sys-on-surface));
}
.mat-mdc-tab .mdc-tab__text-label {
  color: var(--mat-tab-inactive-label-text-color, var(--mat-sys-on-surface));
  display: inline-flex;
  align-items: center;
}
.mat-mdc-tab .mdc-tab__content {
  position: relative;
  pointer-events: auto;
}
.mat-mdc-tab:hover .mdc-tab__ripple::before {
  opacity: 0.04;
}
.mat-mdc-tab.cdk-program-focused .mdc-tab__ripple::before, .mat-mdc-tab.cdk-keyboard-focused .mdc-tab__ripple::before {
  opacity: 0.12;
}
.mat-mdc-tab .mat-ripple-element {
  opacity: 0.12;
  background-color: var(--mat-tab-inactive-ripple-color, var(--mat-sys-on-surface));
}
.mat-mdc-tab-group.mat-mdc-tab-group-stretch-tabs > .mat-mdc-tab-header .mat-mdc-tab {
  flex-grow: 1;
}

.mat-mdc-tab-group {
  display: flex;
  flex-direction: column;
  max-width: 100%;
}
.mat-mdc-tab-group.mat-tabs-with-background > .mat-mdc-tab-header, .mat-mdc-tab-group.mat-tabs-with-background > .mat-mdc-tab-header-pagination {
  background-color: var(--mat-tab-background-color);
}
.mat-mdc-tab-group.mat-tabs-with-background.mat-primary > .mat-mdc-tab-header .mat-mdc-tab .mdc-tab__text-label {
  color: var(--mat-tab-foreground-color);
}
.mat-mdc-tab-group.mat-tabs-with-background.mat-primary > .mat-mdc-tab-header .mdc-tab-indicator__content--underline {
  border-color: var(--mat-tab-foreground-color);
}
.mat-mdc-tab-group.mat-tabs-with-background:not(.mat-primary) > .mat-mdc-tab-header .mat-mdc-tab:not(.mdc-tab--active) .mdc-tab__text-label {
  color: var(--mat-tab-foreground-color);
}
.mat-mdc-tab-group.mat-tabs-with-background:not(.mat-primary) > .mat-mdc-tab-header .mat-mdc-tab:not(.mdc-tab--active) .mdc-tab-indicator__content--underline {
  border-color: var(--mat-tab-foreground-color);
}
.mat-mdc-tab-group.mat-tabs-with-background > .mat-mdc-tab-header .mat-mdc-tab-header-pagination-chevron,
.mat-mdc-tab-group.mat-tabs-with-background > .mat-mdc-tab-header .mat-focus-indicator::before, .mat-mdc-tab-group.mat-tabs-with-background > .mat-mdc-tab-header-pagination .mat-mdc-tab-header-pagination-chevron,
.mat-mdc-tab-group.mat-tabs-with-background > .mat-mdc-tab-header-pagination .mat-focus-indicator::before {
  border-color: var(--mat-tab-foreground-color);
}
.mat-mdc-tab-group.mat-tabs-with-background > .mat-mdc-tab-header .mat-ripple-element, .mat-mdc-tab-group.mat-tabs-with-background > .mat-mdc-tab-header .mdc-tab__ripple::before, .mat-mdc-tab-group.mat-tabs-with-background > .mat-mdc-tab-header-pagination .mat-ripple-element, .mat-mdc-tab-group.mat-tabs-with-background > .mat-mdc-tab-header-pagination .mdc-tab__ripple::before {
  background-color: var(--mat-tab-foreground-color);
}
.mat-mdc-tab-group.mat-tabs-with-background > .mat-mdc-tab-header .mat-mdc-tab-header-pagination-chevron, .mat-mdc-tab-group.mat-tabs-with-background > .mat-mdc-tab-header-pagination .mat-mdc-tab-header-pagination-chevron {
  color: var(--mat-tab-foreground-color);
}
.mat-mdc-tab-group.mat-mdc-tab-group-inverted-header {
  flex-direction: column-reverse;
}
.mat-mdc-tab-group.mat-mdc-tab-group-inverted-header .mdc-tab-indicator__content--underline {
  align-self: flex-start;
}

.mat-mdc-tab-body-wrapper {
  position: relative;
  overflow: hidden;
  display: flex;
  transition: height 500ms cubic-bezier(0.35, 0, 0.25, 1);
}
.mat-mdc-tab-body-wrapper._mat-animation-noopable {
  transition: none !important;
  animation: none !important;
}
`],encapsulation:2})}return n})(),Fd=class{index;tab},cw=(()=>{class n extends Ig{_focusedItem=Se(null);get fitInkBarToContent(){return this._fitInkBarToContent.value}set fitInkBarToContent(e){this._fitInkBarToContent.next(e),this._changeDetectorRef.markForCheck()}_fitInkBarToContent=new pn(!1);stretchTabs=!0;get animationDuration(){return this._animationDuration}set animationDuration(e){let t=e+"";this._animationDuration=/^\d+$/.test(t)?e+"ms":t}_animationDuration;_items;get backgroundColor(){return this._backgroundColor}set backgroundColor(e){let t=this._elementRef.nativeElement.classList;t.remove("mat-tabs-with-background",`mat-background-${this.backgroundColor}`),e&&t.add("mat-tabs-with-background",`mat-background-${e}`),this._backgroundColor=e}_backgroundColor;get disableRipple(){return this._disableRipple()}set disableRipple(e){this._disableRipple.set(e)}_disableRipple=Se(!1);color="primary";tabPanel;_tabListContainer;_tabList;_tabListInner;_nextPaginator;_previousPaginator;_inkBar;constructor(){let e=d(Ag,{optional:!0});super(),this.disablePagination=e&&e.disablePagination!=null?e.disablePagination:!1,this.fitInkBarToContent=e&&e.fitInkBarToContent!=null?e.fitInkBarToContent:!1,this.stretchTabs=e&&e.stretchTabs!=null?e.stretchTabs:!0}_itemSelected(){}ngAfterContentInit(){this._inkBar=new Ks(this._items),this._items.changes.pipe(Me(null),te(this._destroyed)).subscribe(()=>this.updateActiveLink()),super.ngAfterContentInit(),this._keyManager.change.pipe(Me(null),te(this._destroyed)).subscribe(()=>this._focusedItem.set(this._keyManager?.activeItem||null))}ngAfterViewInit(){this.tabPanel,super.ngAfterViewInit()}updateActiveLink(){if(!this._items)return;let e=this._items.toArray();for(let t=0;t<e.length;t++)if(e[t].active){this.selectedIndex=t,this.tabPanel&&(this.tabPanel._activeTabId=e[t].id),this._focusedItem.set(e[t]),this._changeDetectorRef.markForCheck();return}this.selectedIndex=-1}_getRole(){return this.tabPanel?"tablist":this._elementRef.nativeElement.getAttribute("role")}_hasFocus(e){return this._keyManager?.activeItem===e}static \u0275fac=function(t){return new(t||n)};static \u0275cmp=j({type:n,selectors:[["","mat-tab-nav-bar",""]],contentQueries:function(t,r,o){if(t&1&&je(o,dw,5),t&2){let a;T(a=I())&&(r._items=a)}},viewQuery:function(t,r){if(t&1&&De(xg,7)(wg,7)(Cg,7)(kg,5)(Dg,5),t&2){let o;T(o=I())&&(r._tabListContainer=o.first),T(o=I())&&(r._tabList=o.first),T(o=I())&&(r._tabListInner=o.first),T(o=I())&&(r._nextPaginator=o.first),T(o=I())&&(r._previousPaginator=o.first)}},hostAttrs:[1,"mat-mdc-tab-nav-bar","mat-mdc-tab-header"],hostVars:17,hostBindings:function(t,r){t&2&&(G("role",r._getRole()),bt("--mat-tab-animation-duration",r.animationDuration),B("mat-mdc-tab-header-pagination-controls-enabled",r._showPaginationControls)("mat-mdc-tab-header-rtl",r._getLayoutDirection()=="rtl")("mat-mdc-tab-nav-bar-stretch-tabs",r.stretchTabs)("mat-primary",r.color!=="warn"&&r.color!=="accent")("mat-accent",r.color==="accent")("mat-warn",r.color==="warn")("_mat-animation-noopable",r._animationsDisabled))},inputs:{fitInkBarToContent:[2,"fitInkBarToContent","fitInkBarToContent",M],stretchTabs:[2,"mat-stretch-tabs","stretchTabs",M],animationDuration:"animationDuration",backgroundColor:"backgroundColor",disableRipple:[2,"disableRipple","disableRipple",M],color:"color",tabPanel:"tabPanel"},exportAs:["matTabNavBar","matTabNav"],features:[$],attrs:Jx,ngContentSelectors:Qr,decls:13,vars:6,consts:[["previousPaginator",""],["tabListContainer",""],["tabList",""],["tabListInner",""],["nextPaginator",""],["mat-ripple","",1,"mat-mdc-tab-header-pagination","mat-mdc-tab-header-pagination-before",3,"click","mousedown","touchend","matRippleDisabled"],[1,"mat-mdc-tab-header-pagination-chevron"],[1,"mat-mdc-tab-link-container",3,"keydown"],[1,"mat-mdc-tab-list",3,"cdkObserveContent"],[1,"mat-mdc-tab-links"],["mat-ripple","",1,"mat-mdc-tab-header-pagination","mat-mdc-tab-header-pagination-after",3,"mousedown","click","touchend","matRippleDisabled"]],template:function(t,r){t&1&&(re(),V(0,"div",5,0),X("click",function(){return r._handlePaginatorClick("before")})("mousedown",function(a){return r._handlePaginatorPress("before",a)})("touchend",function(){return r._stopInterval()}),ve(2,"div",6),H(),V(3,"div",7,1),X("keydown",function(a){return r._handleKeydown(a)}),V(5,"div",8,2),X("cdkObserveContent",function(){return r._onContentChanges()}),V(7,"div",9,3),U(9),H()()(),V(10,"div",10,4),X("mousedown",function(a){return r._handlePaginatorPress("after",a)})("click",function(){return r._handlePaginatorClick("after")})("touchend",function(){return r._stopInterval()}),ve(12,"div",6),H()),t&2&&(B("mat-mdc-tab-header-pagination-disabled",r._disableScrollBefore),ge("matRippleDisabled",r._disableScrollBefore||r.disableRipple),z(10),B("mat-mdc-tab-header-pagination-disabled",r._disableScrollAfter),ge("matRippleDisabled",r._disableScrollAfter||r.disableRipple))},dependencies:[cn,id],styles:[`.mdc-tab {
  min-width: 90px;
  padding: 0 24px;
  display: flex;
  flex: 1 0 auto;
  justify-content: center;
  box-sizing: border-box;
  border: none;
  outline: none;
  text-align: center;
  white-space: nowrap;
  cursor: pointer;
  z-index: 1;
  touch-action: manipulation;
}

.mdc-tab__content {
  display: flex;
  align-items: center;
  justify-content: center;
  height: inherit;
  pointer-events: none;
}

.mdc-tab__text-label {
  transition: 150ms color linear;
  display: inline-block;
  line-height: 1;
  z-index: 2;
}

.mdc-tab--active .mdc-tab__text-label {
  transition-delay: 100ms;
}

._mat-animation-noopable .mdc-tab__text-label {
  transition: none;
}

.mdc-tab-indicator {
  display: flex;
  position: absolute;
  top: 0;
  left: 0;
  justify-content: center;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 1;
}

.mdc-tab-indicator__content {
  transition: var(--mat-tab-animation-duration, 250ms) transform cubic-bezier(0.4, 0, 0.2, 1);
  transform-origin: left;
  opacity: 0;
}

.mdc-tab-indicator__content--underline {
  align-self: flex-end;
  box-sizing: border-box;
  width: 100%;
  border-top-style: solid;
}

.mdc-tab-indicator--active .mdc-tab-indicator__content {
  opacity: 1;
}

._mat-animation-noopable .mdc-tab-indicator__content, .mdc-tab-indicator--no-transition .mdc-tab-indicator__content {
  transition: none;
}

.mat-mdc-tab-ripple.mat-mdc-tab-ripple {
  position: absolute;
  top: 0;
  left: 0;
  bottom: 0;
  right: 0;
  pointer-events: none;
}

.mat-mdc-tab-header {
  display: flex;
  overflow: hidden;
  position: relative;
  flex-shrink: 0;
}

.mdc-tab-indicator .mdc-tab-indicator__content {
  transition-duration: var(--mat-tab-animation-duration, 250ms);
}

.mat-mdc-tab-header-pagination {
  -webkit-user-select: none;
  user-select: none;
  position: relative;
  display: none;
  justify-content: center;
  align-items: center;
  min-width: 32px;
  cursor: pointer;
  z-index: 2;
  -webkit-tap-highlight-color: transparent;
  touch-action: none;
  box-sizing: content-box;
  outline: 0;
}
.mat-mdc-tab-header-pagination::-moz-focus-inner {
  border: 0;
}
.mat-mdc-tab-header-pagination .mat-ripple-element {
  opacity: 0.12;
  background-color: var(--mat-tab-inactive-ripple-color, var(--mat-sys-on-surface));
}
.mat-mdc-tab-header-pagination-controls-enabled .mat-mdc-tab-header-pagination {
  display: flex;
}

.mat-mdc-tab-header-pagination-before,
.mat-mdc-tab-header-rtl .mat-mdc-tab-header-pagination-after {
  padding-left: 4px;
}
.mat-mdc-tab-header-pagination-before .mat-mdc-tab-header-pagination-chevron,
.mat-mdc-tab-header-rtl .mat-mdc-tab-header-pagination-after .mat-mdc-tab-header-pagination-chevron {
  transform: rotate(-135deg);
}

.mat-mdc-tab-header-rtl .mat-mdc-tab-header-pagination-before,
.mat-mdc-tab-header-pagination-after {
  padding-right: 4px;
}
.mat-mdc-tab-header-rtl .mat-mdc-tab-header-pagination-before .mat-mdc-tab-header-pagination-chevron,
.mat-mdc-tab-header-pagination-after .mat-mdc-tab-header-pagination-chevron {
  transform: rotate(45deg);
}

.mat-mdc-tab-header-pagination-chevron {
  border-style: solid;
  border-width: 2px 2px 0 0;
  height: 8px;
  width: 8px;
  border-color: var(--mat-tab-pagination-icon-color, var(--mat-sys-on-surface));
}

.mat-mdc-tab-header-pagination-disabled {
  box-shadow: none;
  cursor: default;
  pointer-events: none;
}
.mat-mdc-tab-header-pagination-disabled .mat-mdc-tab-header-pagination-chevron {
  opacity: 0.4;
}

.mat-mdc-tab-list {
  flex-grow: 1;
  position: relative;
  transition: transform 500ms cubic-bezier(0.35, 0, 0.25, 1);
}
._mat-animation-noopable .mat-mdc-tab-list {
  transition: none;
}

.mat-mdc-tab-links {
  display: flex;
  flex: 1 0 auto;
}
[mat-align-tabs=center] > .mat-mdc-tab-link-container .mat-mdc-tab-links {
  justify-content: center;
}
[mat-align-tabs=end] > .mat-mdc-tab-link-container .mat-mdc-tab-links {
  justify-content: flex-end;
}
.cdk-drop-list .mat-mdc-tab-links, .mat-mdc-tab-links.cdk-drop-list {
  min-height: var(--mat-tab-container-height, 48px);
}

.mat-mdc-tab-link-container {
  display: flex;
  flex-grow: 1;
  overflow: hidden;
  z-index: 1;
  border-bottom-style: solid;
  border-bottom-width: var(--mat-tab-divider-height, 1px);
  border-bottom-color: var(--mat-tab-divider-color, var(--mat-sys-surface-variant));
}

.mat-mdc-tab-nav-bar.mat-tabs-with-background > .mat-mdc-tab-link-container, .mat-mdc-tab-nav-bar.mat-tabs-with-background > .mat-mdc-tab-header-pagination {
  background-color: var(--mat-tab-background-color);
}
.mat-mdc-tab-nav-bar.mat-tabs-with-background.mat-primary > .mat-mdc-tab-link-container .mat-mdc-tab-link .mdc-tab__text-label {
  color: var(--mat-tab-foreground-color);
}
.mat-mdc-tab-nav-bar.mat-tabs-with-background.mat-primary > .mat-mdc-tab-link-container .mdc-tab-indicator__content--underline {
  border-color: var(--mat-tab-foreground-color);
}
.mat-mdc-tab-nav-bar.mat-tabs-with-background:not(.mat-primary) > .mat-mdc-tab-link-container .mat-mdc-tab-link:not(.mdc-tab--active) .mdc-tab__text-label {
  color: var(--mat-tab-foreground-color);
}
.mat-mdc-tab-nav-bar.mat-tabs-with-background:not(.mat-primary) > .mat-mdc-tab-link-container .mat-mdc-tab-link:not(.mdc-tab--active) .mdc-tab-indicator__content--underline {
  border-color: var(--mat-tab-foreground-color);
}
.mat-mdc-tab-nav-bar.mat-tabs-with-background > .mat-mdc-tab-link-container .mat-mdc-tab-header-pagination-chevron,
.mat-mdc-tab-nav-bar.mat-tabs-with-background > .mat-mdc-tab-link-container .mat-focus-indicator::before, .mat-mdc-tab-nav-bar.mat-tabs-with-background > .mat-mdc-tab-header-pagination .mat-mdc-tab-header-pagination-chevron,
.mat-mdc-tab-nav-bar.mat-tabs-with-background > .mat-mdc-tab-header-pagination .mat-focus-indicator::before {
  border-color: var(--mat-tab-foreground-color);
}
.mat-mdc-tab-nav-bar.mat-tabs-with-background > .mat-mdc-tab-link-container .mat-ripple-element, .mat-mdc-tab-nav-bar.mat-tabs-with-background > .mat-mdc-tab-link-container .mdc-tab__ripple::before, .mat-mdc-tab-nav-bar.mat-tabs-with-background > .mat-mdc-tab-header-pagination .mat-ripple-element, .mat-mdc-tab-nav-bar.mat-tabs-with-background > .mat-mdc-tab-header-pagination .mdc-tab__ripple::before {
  background-color: var(--mat-tab-foreground-color);
}
.mat-mdc-tab-nav-bar.mat-tabs-with-background > .mat-mdc-tab-link-container .mat-mdc-tab-header-pagination-chevron, .mat-mdc-tab-nav-bar.mat-tabs-with-background > .mat-mdc-tab-header-pagination .mat-mdc-tab-header-pagination-chevron {
  color: var(--mat-tab-foreground-color);
}
`],encapsulation:2})}return n})(),dw=(()=>{class n extends Mg{_tabNavBar=d(cw);elementRef=d(F);_focusMonitor=d(Dt);_destroyed=new P;_isActive=!1;_tabIndex=vt(()=>this._tabNavBar._focusedItem()===this?this.tabIndex:-1);get active(){return this._isActive}set active(e){e!==this._isActive&&(this._isActive=e,this._tabNavBar.updateActiveLink())}disabled=!1;get disableRipple(){return this._disableRipple()}set disableRipple(e){this._disableRipple.set(e)}_disableRipple=Se(!1);tabIndex=0;rippleConfig;get rippleDisabled(){return this.disabled||this.disableRipple||this._tabNavBar.disableRipple||!!this.rippleConfig.disabled}id=d(ye).getId("mat-tab-link-");constructor(){super(),d(Ve).load(At);let e=d(Zi,{optional:!0}),t=d(new gn("tabindex"),{optional:!0});this.rippleConfig=e||{},this.tabIndex=t==null?0:parseInt(t)||0,xe()&&(this.rippleConfig.animation={enterDuration:0,exitDuration:0}),this._tabNavBar._fitInkBarToContent.pipe(te(this._destroyed)).subscribe(r=>{this.fitInkBarToContent=r})}focus(){this.elementRef.nativeElement.focus()}ngAfterViewInit(){this._focusMonitor.monitor(this.elementRef)}ngOnDestroy(){this._destroyed.next(),this._destroyed.complete(),super.ngOnDestroy(),this._focusMonitor.stopMonitoring(this.elementRef)}_handleFocus(){this._tabNavBar.focusIndex=this._tabNavBar._items.toArray().indexOf(this)}_handleKeydown(e){(e.keyCode===32||e.keyCode===13)&&(this.disabled?e.preventDefault():this._tabNavBar.tabPanel&&(e.keyCode===32&&e.preventDefault(),this.elementRef.nativeElement.click()))}_getAriaControls(){return this._tabNavBar.tabPanel?this._tabNavBar.tabPanel?.id:this.elementRef.nativeElement.getAttribute("aria-controls")}_getAriaSelected(){return this._tabNavBar.tabPanel?this.active?"true":"false":this.elementRef.nativeElement.getAttribute("aria-selected")}_getAriaCurrent(){return this.active&&!this._tabNavBar.tabPanel?"page":null}_getRole(){return this._tabNavBar.tabPanel?"tab":this.elementRef.nativeElement.getAttribute("role")}static \u0275fac=function(t){return new(t||n)};static \u0275cmp=j({type:n,selectors:[["","mat-tab-link",""],["","matTabLink",""]],hostAttrs:[1,"mdc-tab","mat-mdc-tab-link","mat-focus-indicator"],hostVars:11,hostBindings:function(t,r){t&1&&X("focus",function(){return r._handleFocus()})("keydown",function(a){return r._handleKeydown(a)}),t&2&&(G("aria-controls",r._getAriaControls())("aria-current",r._getAriaCurrent())("aria-disabled",r.disabled)("aria-selected",r._getAriaSelected())("id",r.id)("tabIndex",r._tabIndex())("role",r._getRole()),B("mat-mdc-tab-disabled",r.disabled)("mdc-tab--active",r.active))},inputs:{active:[2,"active","active",M],disabled:[2,"disabled","disabled",M],disableRipple:[2,"disableRipple","disableRipple",M],tabIndex:[2,"tabIndex","tabIndex",e=>e==null?0:Ke(e)],id:"id"},exportAs:["matTabLink"],features:[$],attrs:ew,ngContentSelectors:Qr,decls:5,vars:2,consts:[[1,"mdc-tab__ripple"],["mat-ripple","",1,"mat-mdc-tab-ripple",3,"matRippleTrigger","matRippleDisabled"],[1,"mdc-tab__content"],[1,"mdc-tab__text-label"]],template:function(t,r){t&1&&(re(),ve(0,"span",0)(1,"div",1),V(2,"span",2)(3,"span",3),U(4),H()()),t&2&&(z(),ge("matRippleTrigger",r.elementRef.nativeElement)("matRippleDisabled",r.rippleDisabled))},dependencies:[cn],styles:[`.mat-mdc-tab-link {
  -webkit-tap-highlight-color: transparent;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-decoration: none;
  background: none;
  height: var(--mat-tab-container-height, 48px);
  font-family: var(--mat-tab-label-text-font, var(--mat-sys-title-small-font));
  font-size: var(--mat-tab-label-text-size, var(--mat-sys-title-small-size));
  letter-spacing: var(--mat-tab-label-text-tracking, var(--mat-sys-title-small-tracking));
  line-height: var(--mat-tab-label-text-line-height, var(--mat-sys-title-small-line-height));
  font-weight: var(--mat-tab-label-text-weight, var(--mat-sys-title-small-weight));
}
.mat-mdc-tab-link.mdc-tab {
  flex-grow: 0;
}
.mat-mdc-tab-link .mdc-tab-indicator__content--underline {
  border-color: var(--mat-tab-active-indicator-color, var(--mat-sys-primary));
  border-top-width: var(--mat-tab-active-indicator-height, 2px);
  border-radius: var(--mat-tab-active-indicator-shape, 0);
}
.mat-mdc-tab-link:hover .mdc-tab__text-label {
  color: var(--mat-tab-inactive-hover-label-text-color, var(--mat-sys-on-surface));
}
.mat-mdc-tab-link:focus .mdc-tab__text-label {
  color: var(--mat-tab-inactive-focus-label-text-color, var(--mat-sys-on-surface));
}
.mat-mdc-tab-link.mdc-tab--active .mdc-tab__text-label {
  color: var(--mat-tab-active-label-text-color, var(--mat-sys-on-surface));
}
.mat-mdc-tab-link.mdc-tab--active .mdc-tab__ripple::before,
.mat-mdc-tab-link.mdc-tab--active .mat-ripple-element {
  background-color: var(--mat-tab-active-ripple-color, var(--mat-sys-on-surface));
}
.mat-mdc-tab-link.mdc-tab--active:hover .mdc-tab__text-label {
  color: var(--mat-tab-active-hover-label-text-color, var(--mat-sys-on-surface));
}
.mat-mdc-tab-link.mdc-tab--active:hover .mdc-tab-indicator__content--underline {
  border-color: var(--mat-tab-active-hover-indicator-color, var(--mat-sys-primary));
}
.mat-mdc-tab-link.mdc-tab--active:focus .mdc-tab__text-label {
  color: var(--mat-tab-active-focus-label-text-color, var(--mat-sys-on-surface));
}
.mat-mdc-tab-link.mdc-tab--active:focus .mdc-tab-indicator__content--underline {
  border-color: var(--mat-tab-active-focus-indicator-color, var(--mat-sys-primary));
}
.mat-mdc-tab-link.mat-mdc-tab-disabled {
  opacity: 0.4;
  pointer-events: none;
}
.mat-mdc-tab-link.mat-mdc-tab-disabled .mdc-tab__content {
  pointer-events: none;
}
.mat-mdc-tab-link.mat-mdc-tab-disabled .mdc-tab__ripple::before,
.mat-mdc-tab-link.mat-mdc-tab-disabled .mat-ripple-element {
  background-color: var(--mat-tab-disabled-ripple-color, var(--mat-sys-on-surface-variant));
}
.mat-mdc-tab-link .mdc-tab__ripple::before {
  content: "";
  display: block;
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  opacity: 0;
  pointer-events: none;
  background-color: var(--mat-tab-inactive-ripple-color, var(--mat-sys-on-surface));
}
.mat-mdc-tab-link .mdc-tab__text-label {
  color: var(--mat-tab-inactive-label-text-color, var(--mat-sys-on-surface));
  display: inline-flex;
  align-items: center;
}
.mat-mdc-tab-link .mdc-tab__content {
  position: relative;
  pointer-events: auto;
}
.mat-mdc-tab-link:hover .mdc-tab__ripple::before {
  opacity: 0.04;
}
.mat-mdc-tab-link.cdk-program-focused .mdc-tab__ripple::before, .mat-mdc-tab-link.cdk-keyboard-focused .mdc-tab__ripple::before {
  opacity: 0.12;
}
.mat-mdc-tab-link .mat-ripple-element {
  opacity: 0.12;
  background-color: var(--mat-tab-inactive-ripple-color, var(--mat-sys-on-surface));
}
.mat-mdc-tab-header.mat-mdc-tab-nav-bar-stretch-tabs .mat-mdc-tab-link {
  flex-grow: 1;
}
.mat-mdc-tab-link::before {
  margin: 5px;
}

@media (max-width: 599px) {
  .mat-mdc-tab-link {
    min-width: 72px;
  }
}
`],encapsulation:2,changeDetection:0})}return n})(),CH=(()=>{class n{id=d(ye).getId("mat-tab-nav-panel-");_activeTabId;static \u0275fac=function(t){return new(t||n)};static \u0275cmp=j({type:n,selectors:[["mat-tab-nav-panel"]],hostAttrs:["role","tabpanel",1,"mat-mdc-tab-nav-panel"],hostVars:2,hostBindings:function(t,r){t&2&&G("aria-labelledby",r._activeTabId)("id",r.id)},inputs:{id:"id"},exportAs:["matTabNavPanel"],ngContentSelectors:Qr,decls:1,vars:0,template:function(t,r){t&1&&(re(),U(0))},encapsulation:2,changeDetection:0})}return n})(),Rg=(()=>{class n{static \u0275fac=function(t){return new(t||n)};static \u0275mod=L({type:n});static \u0275inj=N({imports:[J]})}return n})();var Og=(()=>{class n{_animationsDisabled=xe();state="unchecked";disabled=!1;appearance="full";constructor(){}static \u0275fac=function(t){return new(t||n)};static \u0275cmp=j({type:n,selectors:[["mat-pseudo-checkbox"]],hostAttrs:[1,"mat-pseudo-checkbox"],hostVars:12,hostBindings:function(t,r){t&2&&B("mat-pseudo-checkbox-indeterminate",r.state==="indeterminate")("mat-pseudo-checkbox-checked",r.state==="checked")("mat-pseudo-checkbox-disabled",r.disabled)("mat-pseudo-checkbox-minimal",r.appearance==="minimal")("mat-pseudo-checkbox-full",r.appearance==="full")("_mat-animation-noopable",r._animationsDisabled)},inputs:{state:"state",disabled:"disabled",appearance:"appearance"},decls:0,vars:0,template:function(t,r){},styles:[`.mat-pseudo-checkbox {
  border-radius: 2px;
  cursor: pointer;
  display: inline-block;
  vertical-align: middle;
  box-sizing: border-box;
  position: relative;
  flex-shrink: 0;
  transition: border-color 90ms cubic-bezier(0, 0, 0.2, 0.1), background-color 90ms cubic-bezier(0, 0, 0.2, 0.1);
}
.mat-pseudo-checkbox::after {
  position: absolute;
  opacity: 0;
  content: "";
  border-bottom: 2px solid currentColor;
  transition: opacity 90ms cubic-bezier(0, 0, 0.2, 0.1);
}
.mat-pseudo-checkbox._mat-animation-noopable {
  transition: none !important;
  animation: none !important;
}
.mat-pseudo-checkbox._mat-animation-noopable::after {
  transition: none;
}

.mat-pseudo-checkbox-disabled {
  cursor: default;
}

.mat-pseudo-checkbox-indeterminate::after {
  left: 1px;
  opacity: 1;
  border-radius: 2px;
}

.mat-pseudo-checkbox-checked::after {
  left: 1px;
  border-left: 2px solid currentColor;
  transform: rotate(-45deg);
  opacity: 1;
  box-sizing: content-box;
}

.mat-pseudo-checkbox-minimal.mat-pseudo-checkbox-checked::after, .mat-pseudo-checkbox-minimal.mat-pseudo-checkbox-indeterminate::after {
  color: var(--mat-pseudo-checkbox-minimal-selected-checkmark-color, var(--mat-sys-primary));
}
.mat-pseudo-checkbox-minimal.mat-pseudo-checkbox-checked.mat-pseudo-checkbox-disabled::after, .mat-pseudo-checkbox-minimal.mat-pseudo-checkbox-indeterminate.mat-pseudo-checkbox-disabled::after {
  color: var(--mat-pseudo-checkbox-minimal-disabled-selected-checkmark-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}

.mat-pseudo-checkbox-full {
  border-color: var(--mat-pseudo-checkbox-full-unselected-icon-color, var(--mat-sys-on-surface-variant));
  border-width: 2px;
  border-style: solid;
}
.mat-pseudo-checkbox-full.mat-pseudo-checkbox-disabled {
  border-color: var(--mat-pseudo-checkbox-full-disabled-unselected-icon-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}
.mat-pseudo-checkbox-full.mat-pseudo-checkbox-checked, .mat-pseudo-checkbox-full.mat-pseudo-checkbox-indeterminate {
  background-color: var(--mat-pseudo-checkbox-full-selected-icon-color, var(--mat-sys-primary));
  border-color: transparent;
}
.mat-pseudo-checkbox-full.mat-pseudo-checkbox-checked::after, .mat-pseudo-checkbox-full.mat-pseudo-checkbox-indeterminate::after {
  color: var(--mat-pseudo-checkbox-full-selected-checkmark-color, var(--mat-sys-on-primary));
}
.mat-pseudo-checkbox-full.mat-pseudo-checkbox-checked.mat-pseudo-checkbox-disabled, .mat-pseudo-checkbox-full.mat-pseudo-checkbox-indeterminate.mat-pseudo-checkbox-disabled {
  background-color: var(--mat-pseudo-checkbox-full-disabled-selected-icon-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}
.mat-pseudo-checkbox-full.mat-pseudo-checkbox-checked.mat-pseudo-checkbox-disabled::after, .mat-pseudo-checkbox-full.mat-pseudo-checkbox-indeterminate.mat-pseudo-checkbox-disabled::after {
  color: var(--mat-pseudo-checkbox-full-disabled-selected-checkmark-color, var(--mat-sys-surface));
}

.mat-pseudo-checkbox {
  width: 18px;
  height: 18px;
}

.mat-pseudo-checkbox-minimal.mat-pseudo-checkbox-checked::after {
  width: 14px;
  height: 6px;
  transform-origin: center;
  top: -4.2426406871px;
  left: 0;
  bottom: 0;
  right: 0;
  margin: auto;
}
.mat-pseudo-checkbox-minimal.mat-pseudo-checkbox-indeterminate::after {
  top: 8px;
  width: 16px;
}

.mat-pseudo-checkbox-full.mat-pseudo-checkbox-checked::after {
  width: 10px;
  height: 4px;
  transform-origin: center;
  top: -2.8284271247px;
  left: 0;
  bottom: 0;
  right: 0;
  margin: auto;
}
.mat-pseudo-checkbox-full.mat-pseudo-checkbox-indeterminate::after {
  top: 6px;
  width: 12px;
}
`],encapsulation:2,changeDetection:0})}return n})();var mw=["text"],uw=[[["mat-icon"]],"*"],hw=["mat-icon","*"];function pw(n,i){if(n&1&&ve(0,"mat-pseudo-checkbox",1),n&2){let e=ce();ge("disabled",e.disabled)("state",e.selected?"checked":"unchecked")}}function fw(n,i){if(n&1&&ve(0,"mat-pseudo-checkbox",3),n&2){let e=ce();ge("disabled",e.disabled)}}function gw(n,i){if(n&1&&(V(0,"span",4),Lt(1),H()),n&2){let e=ce();z(),ya("(",e.group.label,")")}}var sa=new k("MAT_OPTION_PARENT_COMPONENT"),la=new k("MatOptgroup");var aa=class{source;isUserInput;constructor(i,e=!1){this.source=i,this.isUserInput=e}},$r=(()=>{class n{_element=d(F);_changeDetectorRef=d(_e);_parent=d(sa,{optional:!0});group=d(la,{optional:!0});_signalDisableRipple=!1;_selected=!1;_active=!1;_mostRecentViewValue="";get multiple(){return this._parent&&this._parent.multiple}get selected(){return this._selected}value;id=d(ye).getId("mat-option-");get disabled(){return this.group&&this.group.disabled||this._disabled()}set disabled(e){this._disabled.set(e)}_disabled=Se(!1);get disableRipple(){return this._signalDisableRipple?this._parent.disableRipple():!!this._parent?.disableRipple}get hideSingleSelectionIndicator(){return!!(this._parent&&this._parent.hideSingleSelectionIndicator)}onSelectionChange=new q;_text;_stateChanges=new P;constructor(){let e=d(Ve);e.load(At),e.load(bi),this._signalDisableRipple=!!this._parent&&Jn(this._parent.disableRipple)}get active(){return this._active}get viewValue(){return(this._text?.nativeElement.textContent||"").trim()}select(e=!0){this._selected||(this._selected=!0,this._changeDetectorRef.markForCheck(),e&&this._emitSelectionChangeEvent())}deselect(e=!0){this._selected&&(this._selected=!1,this._changeDetectorRef.markForCheck(),e&&this._emitSelectionChangeEvent())}focus(e,t){let r=this._getHostElement();typeof r.focus=="function"&&r.focus(t)}setActiveStyles(){this._active||(this._active=!0,this._changeDetectorRef.markForCheck())}setInactiveStyles(){this._active&&(this._active=!1,this._changeDetectorRef.markForCheck())}getLabel(){return this.viewValue}_handleKeydown(e){(e.keyCode===13||e.keyCode===32)&&!Re(e)&&(this._selectViaInteraction(),e.preventDefault())}_selectViaInteraction(){this.disabled||(this._selected=this.multiple?!this._selected:!0,this._changeDetectorRef.markForCheck(),this._emitSelectionChangeEvent(!0))}_getTabIndex(){return this.disabled?"-1":"0"}_getHostElement(){return this._element.nativeElement}ngAfterViewChecked(){if(this._selected){let e=this.viewValue;e!==this._mostRecentViewValue&&(this._mostRecentViewValue&&this._stateChanges.next(),this._mostRecentViewValue=e)}}ngOnDestroy(){this._stateChanges.complete()}_emitSelectionChangeEvent(e=!1){this.onSelectionChange.emit(new aa(this,e))}static \u0275fac=function(t){return new(t||n)};static \u0275cmp=j({type:n,selectors:[["mat-option"]],viewQuery:function(t,r){if(t&1&&De(mw,7),t&2){let o;T(o=I())&&(r._text=o.first)}},hostAttrs:["role","option",1,"mat-mdc-option","mdc-list-item"],hostVars:11,hostBindings:function(t,r){t&1&&X("click",function(){return r._selectViaInteraction()})("keydown",function(a){return r._handleKeydown(a)}),t&2&&($e("id",r.id),G("aria-selected",r.selected)("aria-disabled",r.disabled.toString()),B("mdc-list-item--selected",r.selected)("mat-mdc-option-multiple",r.multiple)("mat-mdc-option-active",r.active)("mdc-list-item--disabled",r.disabled))},inputs:{value:"value",id:"id",disabled:[2,"disabled","disabled",M]},outputs:{onSelectionChange:"onSelectionChange"},exportAs:["matOption"],ngContentSelectors:hw,decls:8,vars:5,consts:[["text",""],["aria-hidden","true",1,"mat-mdc-option-pseudo-checkbox",3,"disabled","state"],[1,"mdc-list-item__primary-text"],["state","checked","aria-hidden","true","appearance","minimal",1,"mat-mdc-option-pseudo-checkbox",3,"disabled"],[1,"cdk-visually-hidden"],["aria-hidden","true","mat-ripple","",1,"mat-mdc-option-ripple","mat-focus-indicator",3,"matRippleTrigger","matRippleDisabled"]],template:function(t,r){t&1&&(re(uw),ae(0,pw,1,2,"mat-pseudo-checkbox",1),U(1),V(2,"span",2,0),U(4,1),H(),ae(5,fw,1,1,"mat-pseudo-checkbox",3),ae(6,gw,2,1,"span",4),ve(7,"div",5)),t&2&&(se(r.multiple?0:-1),z(5),se(!r.multiple&&r.selected&&!r.hideSingleSelectionIndicator?5:-1),z(),se(r.group&&r.group._inert?6:-1),z(),ge("matRippleTrigger",r._getHostElement())("matRippleDisabled",r.disabled||r.disableRipple))},dependencies:[Og,cn],styles:[`.mat-mdc-option {
  -webkit-user-select: none;
  user-select: none;
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  display: flex;
  position: relative;
  align-items: center;
  justify-content: flex-start;
  overflow: hidden;
  min-height: 48px;
  padding: 0 16px;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  color: var(--mat-option-label-text-color, var(--mat-sys-on-surface));
  font-family: var(--mat-option-label-text-font, var(--mat-sys-label-large-font));
  line-height: var(--mat-option-label-text-line-height, var(--mat-sys-label-large-line-height));
  font-size: var(--mat-option-label-text-size, var(--mat-sys-body-large-size));
  letter-spacing: var(--mat-option-label-text-tracking, var(--mat-sys-label-large-tracking));
  font-weight: var(--mat-option-label-text-weight, var(--mat-sys-body-large-weight));
}
.mat-mdc-option:hover:not(.mdc-list-item--disabled) {
  background-color: var(--mat-option-hover-state-layer-color, color-mix(in srgb, var(--mat-sys-on-surface) calc(var(--mat-sys-hover-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-option:focus.mdc-list-item, .mat-mdc-option.mat-mdc-option-active.mdc-list-item {
  background-color: var(--mat-option-focus-state-layer-color, color-mix(in srgb, var(--mat-sys-on-surface) calc(var(--mat-sys-focus-state-layer-opacity) * 100%), transparent));
  outline: 0;
}
.mat-mdc-option.mdc-list-item--selected:not(.mdc-list-item--disabled):not(.mat-mdc-option-active, .mat-mdc-option-multiple, :focus, :hover) {
  background-color: var(--mat-option-selected-state-layer-color, var(--mat-sys-secondary-container));
}
.mat-mdc-option.mdc-list-item--selected:not(.mdc-list-item--disabled):not(.mat-mdc-option-active, .mat-mdc-option-multiple, :focus, :hover) .mdc-list-item__primary-text {
  color: var(--mat-option-selected-state-label-text-color, var(--mat-sys-on-secondary-container));
}
.mat-mdc-option .mat-pseudo-checkbox {
  --mat-pseudo-checkbox-minimal-selected-checkmark-color: var(--mat-option-selected-state-label-text-color, var(--mat-sys-on-secondary-container));
}
.mat-mdc-option.mdc-list-item {
  align-items: center;
  background: transparent;
}
.mat-mdc-option.mdc-list-item--disabled {
  cursor: default;
  pointer-events: none;
}
.mat-mdc-option.mdc-list-item--disabled .mat-mdc-option-pseudo-checkbox, .mat-mdc-option.mdc-list-item--disabled .mdc-list-item__primary-text, .mat-mdc-option.mdc-list-item--disabled > mat-icon {
  opacity: 0.38;
}
.mat-mdc-optgroup .mat-mdc-option:not(.mat-mdc-option-multiple) {
  padding-left: 32px;
}
[dir=rtl] .mat-mdc-optgroup .mat-mdc-option:not(.mat-mdc-option-multiple) {
  padding-left: 16px;
  padding-right: 32px;
}
.mat-mdc-option .mat-icon,
.mat-mdc-option .mat-pseudo-checkbox-full {
  margin-right: 16px;
  flex-shrink: 0;
}
[dir=rtl] .mat-mdc-option .mat-icon,
[dir=rtl] .mat-mdc-option .mat-pseudo-checkbox-full {
  margin-right: 0;
  margin-left: 16px;
}
.mat-mdc-option .mat-pseudo-checkbox-minimal {
  margin-left: 16px;
  flex-shrink: 0;
}
[dir=rtl] .mat-mdc-option .mat-pseudo-checkbox-minimal {
  margin-right: 16px;
  margin-left: 0;
}
.mat-mdc-option .mat-mdc-option-ripple {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
}
.mat-mdc-option .mdc-list-item__primary-text {
  white-space: normal;
  font-size: inherit;
  font-weight: inherit;
  letter-spacing: inherit;
  line-height: inherit;
  font-family: inherit;
  text-decoration: inherit;
  text-transform: inherit;
  margin-right: auto;
}
[dir=rtl] .mat-mdc-option .mdc-list-item__primary-text {
  margin-right: 0;
  margin-left: auto;
}
@media (forced-colors: active) {
  .mat-mdc-option.mdc-list-item--selected:not(:has(.mat-mdc-option-pseudo-checkbox))::after {
    content: "";
    position: absolute;
    top: 50%;
    right: 16px;
    transform: translateY(-50%);
    width: 10px;
    height: 0;
    border-bottom: solid 10px;
    border-radius: 10px;
  }
  [dir=rtl] .mat-mdc-option.mdc-list-item--selected:not(:has(.mat-mdc-option-pseudo-checkbox))::after {
    right: auto;
    left: 16px;
  }
}

.mat-mdc-option-multiple {
  --mat-list-list-item-selected-container-color: var(--mat-list-list-item-container-color, transparent);
}

.mat-mdc-option-active .mat-focus-indicator::before {
  content: "";
}
`],encapsulation:2,changeDetection:0})}return n})();function Ys(n,i,e){if(e.length){let t=i.toArray(),r=e.toArray(),o=0;for(let a=0;a<n+1;a++)t[a].group&&t[a].group===r[o]&&o++;return o}return 0}function Xs(n,i,e,t){return n<e?n:n+i>e+t?Math.max(0,n-t+i):e}var Fg=(()=>{class n{static \u0275fac=function(t){return new(t||n)};static \u0275mod=L({type:n});static \u0275inj=N({imports:[J]})}return n})();var Kr=(()=>{class n{static \u0275fac=function(t){return new(t||n)};static \u0275mod=L({type:n});static \u0275inj=N({imports:[xi,Fg,$r,J]})}return n})();var _w=["panel"],bw=["*"];function vw(n,i){if(n&1&&(Ne(0,"div",1,0),U(2),We()),n&2){let e=i.id,t=ce();ze(t._classList),B("mat-mdc-autocomplete-visible",t.showPanel)("mat-mdc-autocomplete-hidden",!t.showPanel)("mat-autocomplete-panel-animations-enabled",!t._animationsDisabled)("mat-primary",t._color==="primary")("mat-accent",t._color==="accent")("mat-warn",t._color==="warn"),$e("id",t.id),G("aria-label",t.ariaLabel||null)("aria-labelledby",t._getPanelAriaLabelledby(e))}}var Pd=class{source;option;constructor(i,e){this.source=i,this.option=e}},Pg=new k("mat-autocomplete-default-options",{providedIn:"root",factory:()=>({autoActiveFirstOption:!1,autoSelectActiveOption:!1,hideSingleSelectionIndicator:!1,requireSelection:!1,hasBackdrop:!1})}),wU=(()=>{class n{_changeDetectorRef=d(_e);_elementRef=d(F);_defaults=d(Pg);_animationsDisabled=xe();_activeOptionChanges=Te.EMPTY;_keyManager;showPanel=!1;get isOpen(){return this._isOpen&&this.showPanel}_isOpen=!1;_latestOpeningTrigger;_setColor(e){this._color=e,this._changeDetectorRef.markForCheck()}_color;template;panel;options;optionGroups;ariaLabel;ariaLabelledby;displayWith=null;autoActiveFirstOption;autoSelectActiveOption;requireSelection;panelWidth;disableRipple=!1;optionSelected=new q;opened=new q;closed=new q;optionActivated=new q;set classList(e){this._classList=e,this._elementRef.nativeElement.className=""}_classList;get hideSingleSelectionIndicator(){return this._hideSingleSelectionIndicator}set hideSingleSelectionIndicator(e){this._hideSingleSelectionIndicator=e,this._syncParentProperties()}_hideSingleSelectionIndicator;_syncParentProperties(){if(this.options)for(let e of this.options)e._changeDetectorRef.markForCheck()}id=d(ye).getId("mat-autocomplete-");inertGroups;constructor(){let e=d(me);this.inertGroups=e?.SAFARI||!1,this.autoActiveFirstOption=!!this._defaults.autoActiveFirstOption,this.autoSelectActiveOption=!!this._defaults.autoSelectActiveOption,this.requireSelection=!!this._defaults.requireSelection,this._hideSingleSelectionIndicator=this._defaults.hideSingleSelectionIndicator??!1}ngAfterContentInit(){this._keyManager=new Yi(this.options).withWrap().skipPredicate(this._skipPredicate),this._activeOptionChanges=this._keyManager.change.subscribe(e=>{this.isOpen&&this.optionActivated.emit({source:this,option:this.options.toArray()[e]||null})}),this._setVisibility()}ngOnDestroy(){this._keyManager?.destroy(),this._activeOptionChanges.unsubscribe()}_setScrollTop(e){this.panel&&(this.panel.nativeElement.scrollTop=e)}_getScrollTop(){return this.panel?this.panel.nativeElement.scrollTop:0}_setVisibility(){this.showPanel=!!this.options?.length,this._changeDetectorRef.markForCheck()}_emitSelectEvent(e){let t=new Pd(this,e);this.optionSelected.emit(t)}_getPanelAriaLabelledby(e){if(this.ariaLabel)return null;let t=e?e+" ":"";return this.ariaLabelledby?t+this.ariaLabelledby:e}_skipPredicate(){return!1}static \u0275fac=function(t){return new(t||n)};static \u0275cmp=j({type:n,selectors:[["mat-autocomplete"]],contentQueries:function(t,r,o){if(t&1&&je(o,$r,5)(o,la,5),t&2){let a;T(a=I())&&(r.options=a),T(a=I())&&(r.optionGroups=a)}},viewQuery:function(t,r){if(t&1&&De(Fe,7)(_w,5),t&2){let o;T(o=I())&&(r.template=o.first),T(o=I())&&(r.panel=o.first)}},hostAttrs:[1,"mat-mdc-autocomplete"],inputs:{ariaLabel:[0,"aria-label","ariaLabel"],ariaLabelledby:[0,"aria-labelledby","ariaLabelledby"],displayWith:"displayWith",autoActiveFirstOption:[2,"autoActiveFirstOption","autoActiveFirstOption",M],autoSelectActiveOption:[2,"autoSelectActiveOption","autoSelectActiveOption",M],requireSelection:[2,"requireSelection","requireSelection",M],panelWidth:"panelWidth",disableRipple:[2,"disableRipple","disableRipple",M],classList:[0,"class","classList"],hideSingleSelectionIndicator:[2,"hideSingleSelectionIndicator","hideSingleSelectionIndicator",M]},outputs:{optionSelected:"optionSelected",opened:"opened",closed:"closed",optionActivated:"optionActivated"},exportAs:["matAutocomplete"],features:[Z([{provide:sa,useExisting:n}])],ngContentSelectors:bw,decls:1,vars:0,consts:[["panel",""],["role","listbox",1,"mat-mdc-autocomplete-panel","mdc-menu-surface","mdc-menu-surface--open",3,"id"]],template:function(t,r){t&1&&(re(),sr(0,vw,3,17,"ng-template"))},styles:[`div.mat-mdc-autocomplete-panel {
  width: 100%;
  max-height: 256px;
  visibility: hidden;
  transform-origin: center top;
  overflow: auto;
  padding: 8px 0;
  box-sizing: border-box;
  position: relative;
  border-radius: var(--mat-autocomplete-container-shape, var(--mat-sys-corner-extra-small));
  box-shadow: var(--mat-autocomplete-container-elevation-shadow, 0px 3px 1px -2px rgba(0, 0, 0, 0.2), 0px 2px 2px 0px rgba(0, 0, 0, 0.14), 0px 1px 5px 0px rgba(0, 0, 0, 0.12));
  background-color: var(--mat-autocomplete-background-color, var(--mat-sys-surface-container));
}
@media (forced-colors: active) {
  div.mat-mdc-autocomplete-panel {
    outline: solid 1px;
  }
}
.cdk-overlay-pane:not(.mat-mdc-autocomplete-panel-above) div.mat-mdc-autocomplete-panel {
  border-top-left-radius: 0;
  border-top-right-radius: 0;
}
.mat-mdc-autocomplete-panel-above div.mat-mdc-autocomplete-panel {
  border-bottom-left-radius: 0;
  border-bottom-right-radius: 0;
  transform-origin: center bottom;
}
div.mat-mdc-autocomplete-panel.mat-mdc-autocomplete-visible {
  visibility: visible;
}

div.mat-mdc-autocomplete-panel.mat-mdc-autocomplete-hidden,
.cdk-overlay-pane:has(> .mat-mdc-autocomplete-hidden) {
  visibility: hidden;
  pointer-events: none;
}

@keyframes _mat-autocomplete-enter {
  from {
    opacity: 0;
    transform: scaleY(0.8);
  }
  to {
    opacity: 1;
    transform: none;
  }
}
.mat-autocomplete-panel-animations-enabled {
  animation: _mat-autocomplete-enter 120ms cubic-bezier(0, 0, 0.2, 1);
}

mat-autocomplete {
  display: none;
}
`],encapsulation:2,changeDetection:0})}return n})();var yw={provide:Ht,useExisting:rt(()=>ww),multi:!0};var xw=new k("mat-autocomplete-scroll-strategy",{providedIn:"root",factory:()=>{let n=d(ie);return()=>mn(n)}}),ww=(()=>{class n{_environmentInjector=d(Yn);_element=d(F);_injector=d(ie);_viewContainerRef=d(Qe);_zone=d(Y);_changeDetectorRef=d(_e);_dir=d(Oe,{optional:!0});_formField=d(jn,{optional:!0,host:!0});_viewportRuler=d(gt);_scrollStrategy=d(xw);_renderer=d(be);_animationsDisabled=xe();_defaults=d(Pg,{optional:!0});_overlayRef=null;_portal;_componentDestroyed=!1;_initialized=new P;_keydownSubscription;_outsideClickSubscription;_cleanupWindowBlur;_previousValue=null;_valueOnAttach=null;_valueOnLastKeydown=null;_positionStrategy;_manuallyFloatingLabel=!1;_closingActionsSubscription;_viewportSubscription=Te.EMPTY;_breakpointObserver=d(qo);_handsetLandscapeSubscription=Te.EMPTY;_canOpenOnNextFocus=!0;_valueBeforeAutoSelection;_pendingAutoselectedOption=null;_closeKeyEventStream=new P;_overlayPanelClass=Ln(this._defaults?.overlayPanelClass||[]);_windowBlurHandler=()=>{this._canOpenOnNextFocus=this.panelOpen||!this._hasFocus()};_onChange=()=>{};_onTouched=()=>{};autocomplete;position="auto";connectedTo;autocompleteAttribute="off";autocompleteDisabled=!1;constructor(){}_aboveClass="mat-mdc-autocomplete-panel-above";ngAfterViewInit(){this._initialized.next(),this._initialized.complete(),this._cleanupWindowBlur=this._renderer.listen("window","blur",this._windowBlurHandler)}ngOnChanges(e){e.position&&this._positionStrategy&&(this._setStrategyPositions(this._positionStrategy),this.panelOpen&&this._overlayRef.updatePosition())}ngOnDestroy(){this._cleanupWindowBlur?.(),this._handsetLandscapeSubscription.unsubscribe(),this._viewportSubscription.unsubscribe(),this._componentDestroyed=!0,this._destroyPanel(),this._closeKeyEventStream.complete(),this._clearFromModal()}get panelOpen(){return this._overlayAttached&&this.autocomplete.showPanel}_overlayAttached=!1;openPanel(){this._openPanelInternal()}closePanel(){this._resetLabel(),this._overlayAttached&&(this.panelOpen&&this._zone.run(()=>{this.autocomplete.closed.emit()}),this.autocomplete._latestOpeningTrigger===this&&(this.autocomplete._isOpen=!1,this.autocomplete._latestOpeningTrigger=null),this._overlayAttached=!1,this._pendingAutoselectedOption=null,this._overlayRef&&this._overlayRef.hasAttached()&&(this._overlayRef.detach(),this._closingActionsSubscription.unsubscribe()),this._updatePanelState(),this._componentDestroyed||this._changeDetectorRef.detectChanges(),this._trackedModal&&yi(this._trackedModal,"aria-owns",this.autocomplete.id))}updatePosition(){this._overlayAttached&&this._overlayRef.updatePosition()}get panelClosingActions(){return Ue(this.optionSelections,this.autocomplete._keyManager.tabOut.pipe(Ce(()=>this._overlayAttached)),this._closeKeyEventStream,this._getOutsideClickStream(),this._overlayRef?this._overlayRef.detachments().pipe(Ce(()=>this._overlayAttached)):we()).pipe(ne(e=>e instanceof aa?e:null))}optionSelections=Qn(()=>{let e=this.autocomplete?this.autocomplete.options:null;return e?e.changes.pipe(Me(e),nt(()=>Ue(...e.map(t=>t.onSelectionChange)))):this._initialized.pipe(nt(()=>this.optionSelections))});get activeOption(){return this.autocomplete&&this.autocomplete._keyManager?this.autocomplete._keyManager.activeItem:null}_getOutsideClickStream(){return new Ee(e=>{let t=o=>{let a=ot(o),s=this._formField?this._formField.getConnectedOverlayOrigin().nativeElement:null,l=this.connectedTo?this.connectedTo.elementRef.nativeElement:null;this._overlayAttached&&a!==this._element.nativeElement&&!this._hasFocus()&&(!s||!s.contains(a))&&(!l||!l.contains(a))&&this._overlayRef&&!this._overlayRef.overlayElement.contains(a)&&e.next(o)},r=[this._renderer.listen("document","click",t),this._renderer.listen("document","auxclick",t),this._renderer.listen("document","touchend",t)];return()=>{r.forEach(o=>o())}})}writeValue(e){Promise.resolve(null).then(()=>this._assignOptionValue(e))}registerOnChange(e){this._onChange=e}registerOnTouched(e){this._onTouched=e}setDisabledState(e){this._element.nativeElement.disabled=e}_handleKeydown(e){let t=e,r=t.keyCode,o=Re(t);if(r===27&&!o&&t.preventDefault(),this._valueOnLastKeydown=this._element.nativeElement.value,this.activeOption&&r===13&&this.panelOpen&&!o)this.activeOption._selectViaInteraction(),this._resetActiveItem(),t.preventDefault();else if(this.autocomplete){let a=this.autocomplete._keyManager.activeItem,s=r===38||r===40;r===9||s&&!o&&this.panelOpen?this.autocomplete._keyManager.onKeydown(t):s&&this._canOpen()&&this._openPanelInternal(this._valueOnLastKeydown),(s||this.autocomplete._keyManager.activeItem!==a)&&(this._scrollToOption(this.autocomplete._keyManager.activeItemIndex||0),this.autocomplete.autoSelectActiveOption&&this.activeOption&&(this._pendingAutoselectedOption||(this._valueBeforeAutoSelection=this._valueOnLastKeydown),this._pendingAutoselectedOption=this.activeOption,this._assignOptionValue(this.activeOption.value)))}}_handleInput(e){let t=e.target,r=t.value;if(t.type==="number"&&(r=r==""?null:parseFloat(r)),this._previousValue!==r){if(this._previousValue=r,this._pendingAutoselectedOption=null,(!this.autocomplete||!this.autocomplete.requireSelection)&&this._onChange(r),!r)this._clearPreviousSelectedOption(null,!1);else if(this.panelOpen&&!this.autocomplete.requireSelection){let o=this.autocomplete.options?.find(a=>a.selected);if(o){let a=this._getDisplayValue(o.value);r!==a&&o.deselect(!1)}}if(this._canOpen()&&this._hasFocus()){let o=this._valueOnLastKeydown??this._element.nativeElement.value;this._valueOnLastKeydown=null,this._openPanelInternal(o)}}}_handleFocus(){this._canOpenOnNextFocus?this._canOpen()&&(this._previousValue=this._element.nativeElement.value,this._attachOverlay(this._previousValue),this._floatLabel(!0)):this._canOpenOnNextFocus=!0}_handleClick(){this._canOpen()&&!this.panelOpen&&this._openPanelInternal()}_hasFocus(){return Qi()===this._element.nativeElement}_floatLabel(e=!1){this._formField&&this._formField.floatLabel==="auto"&&(e?this._formField._animateAndLockLabel():this._formField.floatLabel="always",this._manuallyFloatingLabel=!0)}_resetLabel(){this._manuallyFloatingLabel&&(this._formField&&(this._formField.floatLabel="auto"),this._manuallyFloatingLabel=!1)}_subscribeToClosingActions(){let e=new Ee(r=>{Ie(()=>{r.next()},{injector:this._environmentInjector})}),t=this.autocomplete.options?.changes.pipe(st(()=>this._positionStrategy.reapplyLastPosition()),dm(0))??we();return Ue(e,t).pipe(nt(()=>this._zone.run(()=>{let r=this.panelOpen;return this._resetActiveItem(),this._updatePanelState(),this._changeDetectorRef.detectChanges(),this.panelOpen&&this._overlayRef.updatePosition(),r!==this.panelOpen&&(this.panelOpen?this._emitOpened():this.autocomplete.closed.emit()),this.panelClosingActions})),at(1)).subscribe(r=>this._setValueAndClose(r))}_emitOpened(){this.autocomplete.opened.emit()}_destroyPanel(){this._overlayRef&&(this.closePanel(),this._overlayRef.dispose(),this._overlayRef=null)}_getDisplayValue(e){let t=this.autocomplete;return t&&t.displayWith?t.displayWith(e):e}_assignOptionValue(e){let t=this._getDisplayValue(e);e==null&&this._clearPreviousSelectedOption(null,!1),this._updateNativeInputValue(t??"")}_updateNativeInputValue(e){this._formField?this._formField._control.value=e:this._element.nativeElement.value=e,this._previousValue=e}_setValueAndClose(e){let t=this.autocomplete,r=e?e.source:this._pendingAutoselectedOption;r?(this._clearPreviousSelectedOption(r),this._assignOptionValue(r.value),this._onChange(r.value),t._emitSelectEvent(r),this._element.nativeElement.focus()):t.requireSelection&&this._element.nativeElement.value!==this._valueOnAttach&&(this._clearPreviousSelectedOption(null),this._assignOptionValue(null),this._onChange(null)),this.closePanel()}_clearPreviousSelectedOption(e,t){this.autocomplete?.options?.forEach(r=>{r!==e&&r.selected&&r.deselect(t)})}_openPanelInternal(e=this._element.nativeElement.value){if(this._attachOverlay(e),this._floatLabel(),this._trackedModal){let t=this.autocomplete.id;Vr(this._trackedModal,"aria-owns",t)}}_attachOverlay(e){if(!this.autocomplete)return;let t=this._overlayRef;t?(this._positionStrategy.setOrigin(this._getConnectedElement()),t.updateSize({width:this._getPanelWidth()})):(this._portal=new St(this.autocomplete.template,this._viewContainerRef,{id:this._formField?.getLabelId()}),t=un(this._injector,this._getOverlayConfig()),this._overlayRef=t,this._viewportSubscription=this._viewportRuler.change().subscribe(()=>{this.panelOpen&&t&&t.updateSize({width:this._getPanelWidth()})}),this._handsetLandscapeSubscription=this._breakpointObserver.observe(qp.HandsetLandscape).subscribe(o=>{o.matches?this._positionStrategy.withFlexibleDimensions(!0).withGrowAfterOpen(!0).withViewportMargin(8):this._positionStrategy.withFlexibleDimensions(!1).withGrowAfterOpen(!1).withViewportMargin(0)})),t&&!t.hasAttached()&&(t.attach(this._portal),this._valueOnAttach=e,this._valueOnLastKeydown=null,this._closingActionsSubscription=this._subscribeToClosingActions());let r=this.panelOpen;this.autocomplete._isOpen=this._overlayAttached=!0,this.autocomplete._latestOpeningTrigger=this,this.autocomplete._setColor(this._formField?.color),this._updatePanelState(),this._applyModalPanelOwnership(),this.panelOpen&&r!==this.panelOpen&&this._emitOpened()}_handlePanelKeydown=e=>{(e.keyCode===27&&!Re(e)||e.keyCode===38&&Re(e,"altKey"))&&(this._pendingAutoselectedOption&&(this._updateNativeInputValue(this._valueBeforeAutoSelection??""),this._pendingAutoselectedOption=null),this._closeKeyEventStream.next(),this._resetActiveItem(),e.stopPropagation(),e.preventDefault())};_updatePanelState(){if(this.autocomplete._setVisibility(),this.panelOpen){let e=this._overlayRef;this._keydownSubscription||(this._keydownSubscription=e.keydownEvents().subscribe(this._handlePanelKeydown)),this._outsideClickSubscription||(this._outsideClickSubscription=e.outsidePointerEvents().subscribe())}else this._keydownSubscription?.unsubscribe(),this._outsideClickSubscription?.unsubscribe(),this._keydownSubscription=this._outsideClickSubscription=void 0}_getOverlayConfig(){return new dn({positionStrategy:this._getOverlayPosition(),scrollStrategy:this._scrollStrategy(),width:this._getPanelWidth(),direction:this._dir??void 0,hasBackdrop:this._defaults?.hasBackdrop,backdropClass:this._defaults?.backdropClass||"cdk-overlay-transparent-backdrop",panelClass:this._overlayPanelClass,disableAnimations:this._animationsDisabled})}_getOverlayPosition(){let e=Wn(this._injector,this._getConnectedElement()).withFlexibleDimensions(!1).withPush(!1).withPopoverLocation("inline");return this._setStrategyPositions(e),this._positionStrategy=e,e}_setStrategyPositions(e){let t=[{originX:"start",originY:"bottom",overlayX:"start",overlayY:"top"},{originX:"end",originY:"bottom",overlayX:"end",overlayY:"top"}],r=this._aboveClass,o=[{originX:"start",originY:"top",overlayX:"start",overlayY:"bottom",panelClass:r},{originX:"end",originY:"top",overlayX:"end",overlayY:"bottom",panelClass:r}],a;this.position==="above"?a=o:this.position==="below"?a=t:a=[...t,...o],e.withPositions(a)}_getConnectedElement(){return this.connectedTo?this.connectedTo.elementRef:this._formField?this._formField.getConnectedOverlayOrigin():this._element}_getPanelWidth(){return this.autocomplete.panelWidth||this._getHostWidth()}_getHostWidth(){return this._getConnectedElement().nativeElement.getBoundingClientRect().width}_resetActiveItem(){let e=this.autocomplete;if(e.autoActiveFirstOption){let t=-1;for(let r=0;r<e.options.length;r++)if(!e.options.get(r).disabled){t=r;break}e._keyManager.setActiveItem(t)}else e._keyManager.setActiveItem(-1)}_canOpen(){let e=this._element.nativeElement;return!e.readOnly&&!e.disabled&&!this.autocompleteDisabled}_scrollToOption(e){let t=this.autocomplete,r=Ys(e,t.options,t.optionGroups);if(e===0&&r===1)t._setScrollTop(0);else if(t.panel){let o=t.options.toArray()[e];if(o){let a=o._getHostElement(),s=Xs(a.offsetTop,a.offsetHeight,t._getScrollTop(),t.panel.nativeElement.offsetHeight);t._setScrollTop(s)}}}_trackedModal=null;_applyModalPanelOwnership(){let e=this._element.nativeElement.closest('body > .cdk-overlay-container [aria-modal="true"]');if(!e)return;let t=this.autocomplete.id;this._trackedModal&&yi(this._trackedModal,"aria-owns",t),Vr(e,"aria-owns",t),this._trackedModal=e}_clearFromModal(){if(this._trackedModal){let e=this.autocomplete.id;yi(this._trackedModal,"aria-owns",e),this._trackedModal=null}}static \u0275fac=function(t){return new(t||n)};static \u0275dir=x({type:n,selectors:[["input","matAutocomplete",""],["textarea","matAutocomplete",""]],hostAttrs:[1,"mat-mdc-autocomplete-trigger"],hostVars:7,hostBindings:function(t,r){t&1&&X("focusin",function(){return r._handleFocus()})("blur",function(){return r._onTouched()})("input",function(a){return r._handleInput(a)})("keydown",function(a){return r._handleKeydown(a)})("click",function(){return r._handleClick()}),t&2&&G("autocomplete",r.autocompleteAttribute)("role",r.autocompleteDisabled?null:"combobox")("aria-autocomplete",r.autocompleteDisabled?null:"list")("aria-activedescendant",r.panelOpen&&r.activeOption?r.activeOption.id:null)("aria-expanded",r.autocompleteDisabled?null:r.panelOpen.toString())("aria-controls",r.autocompleteDisabled||!r.panelOpen||r.autocomplete==null?null:r.autocomplete.id)("aria-haspopup",r.autocompleteDisabled?null:"listbox")},inputs:{autocomplete:[0,"matAutocomplete","autocomplete"],position:[0,"matAutocompletePosition","position"],connectedTo:[0,"matAutocompleteConnectedTo","connectedTo"],autocompleteAttribute:[0,"autocomplete","autocompleteAttribute"],autocompleteDisabled:[2,"matAutocompleteDisabled","autocompleteDisabled",M]},exportAs:["matAutocompleteTrigger"],features:[Z([yw]),ke]})}return n})(),Ng=(()=>{class n{static \u0275fac=function(t){return new(t||n)};static \u0275mod=L({type:n});static \u0275inj=N({imports:[Ut,Kr,Rt,Kr,J]})}return n})();var kw=["*",[["mat-chip-avatar"],["","matChipAvatar",""]],[["mat-chip-trailing-icon"],["","matChipRemove",""],["","matChipTrailingIcon",""]]],Dw=["*","mat-chip-avatar, [matChipAvatar]","mat-chip-trailing-icon,[matChipRemove],[matChipTrailingIcon]"];function Sw(n,i){n&1&&(V(0,"span",3),U(1,1),H())}function Ew(n,i){n&1&&(V(0,"span",6),U(1,2),H())}var Mw=`.mdc-evolution-chip,
.mdc-evolution-chip__cell,
.mdc-evolution-chip__action {
  display: inline-flex;
  align-items: center;
}

.mdc-evolution-chip {
  position: relative;
  max-width: 100%;
}

.mdc-evolution-chip__cell,
.mdc-evolution-chip__action {
  height: 100%;
}

.mdc-evolution-chip__cell--primary {
  flex-basis: 100%;
  overflow-x: hidden;
}

.mdc-evolution-chip__cell--trailing {
  flex: 1 0 auto;
}

.mdc-evolution-chip__action {
  align-items: center;
  background: none;
  border: none;
  box-sizing: content-box;
  cursor: pointer;
  display: inline-flex;
  justify-content: center;
  outline: none;
  padding: 0;
  text-decoration: none;
  color: inherit;
}

.mdc-evolution-chip__action--presentational {
  cursor: auto;
}

.mdc-evolution-chip--disabled,
.mdc-evolution-chip__action:disabled {
  pointer-events: none;
}
@media (forced-colors: active) {
  .mdc-evolution-chip--disabled,
  .mdc-evolution-chip__action:disabled {
    forced-color-adjust: none;
  }
}

.mdc-evolution-chip__action--primary {
  font: inherit;
  letter-spacing: inherit;
  white-space: inherit;
  overflow-x: hidden;
}
.mat-mdc-standard-chip .mdc-evolution-chip__action--primary::before {
  border-width: var(--mat-chip-outline-width, 1px);
  border-radius: var(--mat-chip-container-shape-radius, 8px);
  box-sizing: border-box;
  content: "";
  height: 100%;
  left: 0;
  position: absolute;
  pointer-events: none;
  top: 0;
  width: 100%;
  z-index: 1;
  border-style: solid;
}
.mat-mdc-standard-chip .mdc-evolution-chip__action--primary {
  padding-left: 12px;
  padding-right: 12px;
}
.mat-mdc-standard-chip.mdc-evolution-chip--with-primary-graphic .mdc-evolution-chip__action--primary {
  padding-left: 0;
  padding-right: 12px;
}
[dir=rtl] .mat-mdc-standard-chip.mdc-evolution-chip--with-primary-graphic .mdc-evolution-chip__action--primary {
  padding-left: 12px;
  padding-right: 0;
}
.mat-mdc-standard-chip:not(.mdc-evolution-chip--disabled) .mdc-evolution-chip__action--primary::before {
  border-color: var(--mat-chip-outline-color, var(--mat-sys-outline));
}
.mdc-evolution-chip__action--primary:not(.mdc-evolution-chip__action--presentational):not(.mdc-ripple-upgraded):focus::before {
  border-color: var(--mat-chip-focus-outline-color, var(--mat-sys-on-surface-variant));
}
.mat-mdc-standard-chip.mdc-evolution-chip--disabled .mdc-evolution-chip__action--primary::before {
  border-color: var(--mat-chip-disabled-outline-color, color-mix(in srgb, var(--mat-sys-on-surface) 12%, transparent));
}
.mat-mdc-standard-chip.mdc-evolution-chip--selected .mdc-evolution-chip__action--primary::before {
  border-width: var(--mat-chip-flat-selected-outline-width, 0);
}
.mat-mdc-basic-chip .mdc-evolution-chip__action--primary {
  font: inherit;
}
.mat-mdc-standard-chip.mdc-evolution-chip--with-leading-action .mdc-evolution-chip__action--primary {
  padding-left: 0;
  padding-right: 12px;
}
[dir=rtl] .mat-mdc-standard-chip.mdc-evolution-chip--with-leading-action .mdc-evolution-chip__action--primary {
  padding-left: 12px;
  padding-right: 0;
}
.mat-mdc-standard-chip.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__action--primary {
  padding-left: 12px;
  padding-right: 0;
}
[dir=rtl] .mat-mdc-standard-chip.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__action--primary {
  padding-left: 0;
  padding-right: 12px;
}
.mat-mdc-standard-chip.mdc-evolution-chip--with-leading-action.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__action--primary {
  padding-left: 0;
  padding-right: 0;
}
.mat-mdc-standard-chip.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__action--primary {
  padding-left: 0;
  padding-right: 0;
}
[dir=rtl] .mat-mdc-standard-chip.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__action--primary {
  padding-left: 0;
  padding-right: 0;
}
.mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic .mdc-evolution-chip__action--primary {
  padding-left: 0;
  padding-right: 12px;
}
[dir=rtl] .mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic .mdc-evolution-chip__action--primary {
  padding-left: 12px;
  padding-right: 0;
}
.mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__action--primary {
  padding-left: 0;
  padding-right: 0;
}
[dir=rtl] .mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__action--primary {
  padding-left: 0;
  padding-right: 0;
}

.mdc-evolution-chip__action--secondary {
  position: relative;
  overflow: visible;
}
.mat-mdc-standard-chip:not(.mdc-evolution-chip--disabled) .mdc-evolution-chip__action--secondary {
  color: var(--mat-chip-with-trailing-icon-trailing-icon-color, var(--mat-sys-on-surface-variant));
}
.mat-mdc-standard-chip.mdc-evolution-chip--disabled .mdc-evolution-chip__action--secondary {
  color: var(--mat-chip-with-trailing-icon-disabled-trailing-icon-color, var(--mat-sys-on-surface));
}
.mat-mdc-standard-chip.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__action--secondary {
  padding-left: 8px;
  padding-right: 8px;
}
.mat-mdc-standard-chip.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__action--secondary {
  padding-left: 8px;
  padding-right: 8px;
}
.mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__action--secondary {
  padding-left: 8px;
  padding-right: 8px;
}
[dir=rtl] .mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__action--secondary {
  padding-left: 8px;
  padding-right: 8px;
}

.mdc-evolution-chip__text-label {
  -webkit-user-select: none;
  user-select: none;
  white-space: nowrap;
  text-overflow: ellipsis;
  overflow: hidden;
}
.mat-mdc-standard-chip .mdc-evolution-chip__text-label {
  font-family: var(--mat-chip-label-text-font, var(--mat-sys-label-large-font));
  line-height: var(--mat-chip-label-text-line-height, var(--mat-sys-label-large-line-height));
  font-size: var(--mat-chip-label-text-size, var(--mat-sys-label-large-size));
  font-weight: var(--mat-chip-label-text-weight, var(--mat-sys-label-large-weight));
  letter-spacing: var(--mat-chip-label-text-tracking, var(--mat-sys-label-large-tracking));
}
.mat-mdc-standard-chip:not(.mdc-evolution-chip--disabled) .mdc-evolution-chip__text-label {
  color: var(--mat-chip-label-text-color, var(--mat-sys-on-surface-variant));
}
.mat-mdc-standard-chip.mdc-evolution-chip--selected:not(.mdc-evolution-chip--disabled) .mdc-evolution-chip__text-label {
  color: var(--mat-chip-selected-label-text-color, var(--mat-sys-on-secondary-container));
}
.mat-mdc-standard-chip.mdc-evolution-chip--disabled .mdc-evolution-chip__text-label, .mat-mdc-standard-chip.mdc-evolution-chip--selected.mdc-evolution-chip--disabled .mdc-evolution-chip__text-label {
  color: var(--mat-chip-disabled-label-text-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}

.mdc-evolution-chip__graphic {
  align-items: center;
  display: inline-flex;
  justify-content: center;
  overflow: hidden;
  pointer-events: none;
  position: relative;
  flex: 1 0 auto;
}
.mat-mdc-standard-chip .mdc-evolution-chip__graphic {
  width: var(--mat-chip-with-avatar-avatar-size, 24px);
  height: var(--mat-chip-with-avatar-avatar-size, 24px);
  font-size: var(--mat-chip-with-avatar-avatar-size, 24px);
}
.mdc-evolution-chip--selecting .mdc-evolution-chip__graphic {
  transition: width 150ms 0ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mdc-evolution-chip--selectable:not(.mdc-evolution-chip--selected):not(.mdc-evolution-chip--with-primary-icon) .mdc-evolution-chip__graphic {
  width: 0;
}
.mat-mdc-standard-chip.mdc-evolution-chip--with-primary-graphic .mdc-evolution-chip__graphic {
  padding-left: 6px;
  padding-right: 6px;
}
.mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic .mdc-evolution-chip__graphic {
  padding-left: 4px;
  padding-right: 8px;
}
[dir=rtl] .mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic .mdc-evolution-chip__graphic {
  padding-left: 8px;
  padding-right: 4px;
}
.mat-mdc-standard-chip.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__graphic {
  padding-left: 6px;
  padding-right: 6px;
}
.mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__graphic {
  padding-left: 4px;
  padding-right: 8px;
}
[dir=rtl] .mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__graphic {
  padding-left: 8px;
  padding-right: 4px;
}
.mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-leading-action .mdc-evolution-chip__graphic {
  padding-left: 0;
}

.mdc-evolution-chip__checkmark {
  position: absolute;
  opacity: 0;
  top: 50%;
  left: 50%;
  height: 20px;
  width: 20px;
}
.mat-mdc-standard-chip:not(.mdc-evolution-chip--disabled) .mdc-evolution-chip__checkmark {
  color: var(--mat-chip-with-icon-selected-icon-color, var(--mat-sys-on-secondary-container));
}
.mat-mdc-standard-chip.mdc-evolution-chip--disabled .mdc-evolution-chip__checkmark {
  color: var(--mat-chip-with-icon-disabled-icon-color, var(--mat-sys-on-surface));
}
.mdc-evolution-chip--selecting .mdc-evolution-chip__checkmark {
  transition: transform 150ms 0ms cubic-bezier(0.4, 0, 0.2, 1);
  transform: translate(-75%, -50%);
}
.mdc-evolution-chip--selected .mdc-evolution-chip__checkmark {
  transform: translate(-50%, -50%);
  opacity: 1;
}

.mdc-evolution-chip__checkmark-svg {
  display: block;
}

.mdc-evolution-chip__checkmark-path {
  stroke-width: 2px;
  stroke-dasharray: 29.7833385;
  stroke-dashoffset: 29.7833385;
  stroke: currentColor;
}
.mdc-evolution-chip--selecting .mdc-evolution-chip__checkmark-path {
  transition: stroke-dashoffset 150ms 45ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mdc-evolution-chip--selected .mdc-evolution-chip__checkmark-path {
  stroke-dashoffset: 0;
}
@media (forced-colors: active) {
  .mdc-evolution-chip__checkmark-path {
    stroke: CanvasText !important;
  }
}

.mat-mdc-standard-chip .mdc-evolution-chip__icon--trailing {
  height: 18px;
  width: 18px;
  font-size: 18px;
}
.mdc-evolution-chip--disabled .mdc-evolution-chip__icon--trailing.mat-mdc-chip-remove {
  opacity: calc(var(--mat-chip-trailing-action-opacity, 1) * var(--mat-chip-with-trailing-icon-disabled-trailing-icon-opacity, 0.38));
}
.mdc-evolution-chip--disabled .mdc-evolution-chip__icon--trailing.mat-mdc-chip-remove:focus {
  opacity: calc(var(--mat-chip-trailing-action-focus-opacity, 1) * var(--mat-chip-with-trailing-icon-disabled-trailing-icon-opacity, 0.38));
}

.mat-mdc-standard-chip {
  border-radius: var(--mat-chip-container-shape-radius, 8px);
  height: var(--mat-chip-container-height, 32px);
}
.mat-mdc-standard-chip:not(.mdc-evolution-chip--disabled) {
  background-color: var(--mat-chip-elevated-container-color, transparent);
}
.mat-mdc-standard-chip.mdc-evolution-chip--disabled {
  background-color: var(--mat-chip-elevated-disabled-container-color);
}
.mat-mdc-standard-chip.mdc-evolution-chip--selected:not(.mdc-evolution-chip--disabled) {
  background-color: var(--mat-chip-elevated-selected-container-color, var(--mat-sys-secondary-container));
}
.mat-mdc-standard-chip.mdc-evolution-chip--selected.mdc-evolution-chip--disabled {
  background-color: var(--mat-chip-flat-disabled-selected-container-color, color-mix(in srgb, var(--mat-sys-on-surface) 12%, transparent));
}
@media (forced-colors: active) {
  .mat-mdc-standard-chip {
    outline: solid 1px;
  }
}

.mat-mdc-standard-chip .mdc-evolution-chip__icon--primary {
  border-radius: var(--mat-chip-with-avatar-avatar-shape-radius, 24px);
  width: var(--mat-chip-with-icon-icon-size, 18px);
  height: var(--mat-chip-with-icon-icon-size, 18px);
  font-size: var(--mat-chip-with-icon-icon-size, 18px);
}
.mdc-evolution-chip--selected .mdc-evolution-chip__icon--primary {
  opacity: 0;
}
.mat-mdc-standard-chip:not(.mdc-evolution-chip--disabled) .mdc-evolution-chip__icon--primary {
  color: var(--mat-chip-with-icon-icon-color, var(--mat-sys-on-surface-variant));
}
.mat-mdc-standard-chip.mdc-evolution-chip--disabled .mdc-evolution-chip__icon--primary {
  color: var(--mat-chip-with-icon-disabled-icon-color, var(--mat-sys-on-surface));
}

.mat-mdc-chip-highlighted {
  --mat-chip-with-icon-icon-color: var(--mat-chip-with-icon-selected-icon-color, var(--mat-sys-on-secondary-container));
  --mat-chip-elevated-container-color: var(--mat-chip-elevated-selected-container-color, var(--mat-sys-secondary-container));
  --mat-chip-label-text-color: var(--mat-chip-selected-label-text-color, var(--mat-sys-on-secondary-container));
  --mat-chip-outline-width: var(--mat-chip-flat-selected-outline-width, 0);
}

.mat-mdc-chip-focus-overlay {
  background: var(--mat-chip-focus-state-layer-color, var(--mat-sys-on-surface-variant));
}
.mat-mdc-chip-selected .mat-mdc-chip-focus-overlay, .mat-mdc-chip-highlighted .mat-mdc-chip-focus-overlay {
  background: var(--mat-chip-selected-focus-state-layer-color, var(--mat-sys-on-secondary-container));
}
.mat-mdc-chip:hover .mat-mdc-chip-focus-overlay {
  background: var(--mat-chip-hover-state-layer-color, var(--mat-sys-on-surface-variant));
  opacity: var(--mat-chip-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity));
}
.mat-mdc-chip-focus-overlay .mat-mdc-chip-selected:hover, .mat-mdc-chip-highlighted:hover .mat-mdc-chip-focus-overlay {
  background: var(--mat-chip-selected-hover-state-layer-color, var(--mat-sys-on-secondary-container));
  opacity: var(--mat-chip-selected-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity));
}
.mat-mdc-chip.cdk-focused .mat-mdc-chip-focus-overlay {
  background: var(--mat-chip-focus-state-layer-color, var(--mat-sys-on-surface-variant));
  opacity: var(--mat-chip-focus-state-layer-opacity, var(--mat-sys-focus-state-layer-opacity));
}
.mat-mdc-chip-selected.cdk-focused .mat-mdc-chip-focus-overlay, .mat-mdc-chip-highlighted.cdk-focused .mat-mdc-chip-focus-overlay {
  background: var(--mat-chip-selected-focus-state-layer-color, var(--mat-sys-on-secondary-container));
  opacity: var(--mat-chip-selected-focus-state-layer-opacity, var(--mat-sys-focus-state-layer-opacity));
}

.mdc-evolution-chip--disabled:not(.mdc-evolution-chip--selected) .mat-mdc-chip-avatar {
  opacity: var(--mat-chip-with-avatar-disabled-avatar-opacity, 0.38);
}

.mdc-evolution-chip--disabled .mdc-evolution-chip__icon--trailing {
  opacity: var(--mat-chip-with-trailing-icon-disabled-trailing-icon-opacity, 0.38);
}

.mdc-evolution-chip--disabled.mdc-evolution-chip--selected .mdc-evolution-chip__checkmark {
  opacity: var(--mat-chip-with-icon-disabled-icon-opacity, 0.38);
}

.mat-mdc-standard-chip.mdc-evolution-chip--disabled {
  opacity: var(--mat-chip-disabled-container-opacity, 1);
}
.mat-mdc-standard-chip.mdc-evolution-chip--selected .mdc-evolution-chip__icon--trailing, .mat-mdc-standard-chip.mat-mdc-chip-highlighted .mdc-evolution-chip__icon--trailing {
  color: var(--mat-chip-selected-trailing-icon-color, var(--mat-sys-on-secondary-container));
}
.mat-mdc-standard-chip.mdc-evolution-chip--selected.mdc-evolution-chip--disabled .mdc-evolution-chip__icon--trailing, .mat-mdc-standard-chip.mat-mdc-chip-highlighted.mdc-evolution-chip--disabled .mdc-evolution-chip__icon--trailing {
  color: var(--mat-chip-selected-disabled-trailing-icon-color, var(--mat-sys-on-surface));
}

.mat-mdc-chip-edit, .mat-mdc-chip-remove {
  opacity: var(--mat-chip-trailing-action-opacity, 1);
}
.mat-mdc-chip-edit:focus, .mat-mdc-chip-remove:focus {
  opacity: var(--mat-chip-trailing-action-focus-opacity, 1);
}
.mat-mdc-chip-edit::after, .mat-mdc-chip-remove::after {
  background-color: var(--mat-chip-trailing-action-state-layer-color, var(--mat-sys-on-surface-variant));
}
.mat-mdc-chip-edit:hover::after, .mat-mdc-chip-remove:hover::after {
  opacity: calc(var(--mat-chip-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity)) + var(--mat-chip-trailing-action-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity)));
}
.mat-mdc-chip-edit:focus::after, .mat-mdc-chip-remove:focus::after {
  opacity: calc(var(--mat-chip-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity)) + var(--mat-chip-trailing-action-focus-state-layer-opacity, var(--mat-sys-focus-state-layer-opacity)));
}

.mat-mdc-chip-selected .mat-mdc-chip-remove::after,
.mat-mdc-chip-highlighted .mat-mdc-chip-remove::after {
  background-color: var(--mat-chip-selected-trailing-action-state-layer-color, var(--mat-sys-on-secondary-container));
}

.mat-mdc-chip.cdk-focused .mat-mdc-chip-edit:focus::after, .mat-mdc-chip.cdk-focused .mat-mdc-chip-remove:focus::after {
  opacity: calc(var(--mat-chip-selected-focus-state-layer-opacity, var(--mat-sys-focus-state-layer-opacity)) + var(--mat-chip-trailing-action-focus-state-layer-opacity, var(--mat-sys-focus-state-layer-opacity)));
}
.mat-mdc-chip.cdk-focused .mat-mdc-chip-edit:hover::after, .mat-mdc-chip.cdk-focused .mat-mdc-chip-remove:hover::after {
  opacity: calc(var(--mat-chip-selected-focus-state-layer-opacity, var(--mat-sys-focus-state-layer-opacity)) + var(--mat-chip-trailing-action-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity)));
}

.mat-mdc-standard-chip {
  -webkit-tap-highlight-color: transparent;
}
.mat-mdc-standard-chip .mat-mdc-chip-graphic,
.mat-mdc-standard-chip .mat-mdc-chip-trailing-icon {
  box-sizing: content-box;
}
.mat-mdc-standard-chip._mat-animation-noopable,
.mat-mdc-standard-chip._mat-animation-noopable .mdc-evolution-chip__graphic,
.mat-mdc-standard-chip._mat-animation-noopable .mdc-evolution-chip__checkmark,
.mat-mdc-standard-chip._mat-animation-noopable .mdc-evolution-chip__checkmark-path {
  transition-duration: 1ms;
  animation-duration: 1ms;
}

.mat-mdc-chip-focus-overlay {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
  opacity: 0;
  border-radius: inherit;
  transition: opacity 150ms linear;
}
._mat-animation-noopable .mat-mdc-chip-focus-overlay {
  transition: none;
}
.mat-mdc-basic-chip .mat-mdc-chip-focus-overlay {
  display: none;
}

.mat-mdc-chip .mat-ripple.mat-mdc-chip-ripple {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
  border-radius: inherit;
}

.mat-mdc-chip-avatar {
  text-align: center;
  line-height: 1;
  color: var(--mat-chip-with-icon-icon-color, currentColor);
}

.mat-mdc-chip {
  position: relative;
  z-index: 0;
}

.mat-mdc-chip-action-label {
  text-align: left;
  z-index: 1;
}
[dir=rtl] .mat-mdc-chip-action-label {
  text-align: right;
}
.mat-mdc-chip.mdc-evolution-chip--with-trailing-action .mat-mdc-chip-action-label {
  position: relative;
}
.mat-mdc-chip-action-label .mat-mdc-chip-primary-focus-indicator {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  pointer-events: none;
}
.mat-mdc-chip-action-label .mat-focus-indicator::before {
  margin: calc(calc(var(--mat-focus-indicator-border-width, 3px) + 2px) * -1);
}

.mat-mdc-chip-edit::before, .mat-mdc-chip-remove::before {
  margin: calc(var(--mat-focus-indicator-border-width, 3px) * -1);
  left: 8px;
  right: 8px;
}
.mat-mdc-chip-edit::after, .mat-mdc-chip-remove::after {
  content: "";
  display: block;
  opacity: 0;
  position: absolute;
  top: -3px;
  bottom: -3px;
  left: 5px;
  right: 5px;
  border-radius: 50%;
  box-sizing: border-box;
  padding: 12px;
  margin: -12px;
  background-clip: content-box;
}
.mat-mdc-chip-edit .mat-icon, .mat-mdc-chip-remove .mat-icon {
  width: 18px;
  height: 18px;
  font-size: 18px;
  box-sizing: content-box;
}

.mat-chip-edit-input {
  cursor: text;
  display: inline-block;
  color: inherit;
  outline: 0;
}

@media (forced-colors: active) {
  .mat-mdc-chip-selected:not(.mat-mdc-chip-multiple) {
    outline-width: 3px;
  }
}

.mat-mdc-chip-action:focus-visible .mat-focus-indicator::before {
  content: "";
}

.mdc-evolution-chip__icon, .mat-mdc-chip-edit .mat-icon, .mat-mdc-chip-remove .mat-icon {
  min-height: fit-content;
}

img.mdc-evolution-chip__icon {
  min-height: 0;
}
`,Tw=[[["","matChipEdit",""]],[["mat-chip-avatar"],["","matChipAvatar",""]],[["","matChipEditInput",""]],"*",[["mat-chip-trailing-icon"],["","matChipRemove",""],["","matChipTrailingIcon",""]]],Iw=["[matChipEdit]","mat-chip-avatar, [matChipAvatar]","[matChipEditInput]","*","mat-chip-trailing-icon,[matChipRemove],[matChipTrailingIcon]"];function Aw(n,i){n&1&&ve(0,"span",0)}function Rw(n,i){n&1&&(V(0,"span",1),U(1),H())}function Ow(n,i){n&1&&(V(0,"span",3),U(1,1),H())}function Fw(n,i){n&1&&U(0,2)}function Pw(n,i){n&1&&ve(0,"span",7)}function Nw(n,i){if(n&1&&ae(0,Fw,1,0)(1,Pw,1,0,"span",7),n&2){let e=ce();se(e.contentEditInput?0:1)}}function Lw(n,i){n&1&&U(0,3)}function Vw(n,i){n&1&&(V(0,"span",6),U(1,4),H())}var jg=["*"],Bw=`.mat-mdc-chip-set {
  display: flex;
}
.mat-mdc-chip-set:focus {
  outline: none;
}
.mat-mdc-chip-set .mdc-evolution-chip-set__chips {
  min-width: 100%;
  margin-left: -8px;
  margin-right: 0;
}
.mat-mdc-chip-set .mdc-evolution-chip {
  margin: 4px 0 4px 8px;
}
[dir=rtl] .mat-mdc-chip-set .mdc-evolution-chip-set__chips {
  margin-left: 0;
  margin-right: -8px;
}
[dir=rtl] .mat-mdc-chip-set .mdc-evolution-chip {
  margin-left: 0;
  margin-right: 8px;
}

.mdc-evolution-chip-set__chips {
  display: flex;
  flex-flow: wrap;
  min-width: 0;
}

.mat-mdc-chip-set-stacked {
  flex-direction: column;
  align-items: flex-start;
}
.mat-mdc-chip-set-stacked .mat-mdc-chip {
  width: 100%;
}
.mat-mdc-chip-set-stacked .mdc-evolution-chip__graphic {
  flex-grow: 0;
}
.mat-mdc-chip-set-stacked .mdc-evolution-chip__action--primary {
  flex-basis: 100%;
  justify-content: start;
}

input.mat-mdc-chip-input {
  flex: 1 0 150px;
  margin-left: 8px;
}
[dir=rtl] input.mat-mdc-chip-input {
  margin-left: 0;
  margin-right: 8px;
}
.mat-mdc-form-field:not(.mat-form-field-hide-placeholder) input.mat-mdc-chip-input::placeholder {
  opacity: 1;
}
.mat-mdc-form-field:not(.mat-form-field-hide-placeholder) input.mat-mdc-chip-input::-moz-placeholder {
  opacity: 1;
}
.mat-mdc-form-field:not(.mat-form-field-hide-placeholder) input.mat-mdc-chip-input::-webkit-input-placeholder {
  opacity: 1;
}
.mat-mdc-form-field:not(.mat-form-field-hide-placeholder) input.mat-mdc-chip-input:-ms-input-placeholder {
  opacity: 1;
}
.mat-mdc-chip-set + input.mat-mdc-chip-input {
  margin-left: 0;
  margin-right: 0;
}
`,zg=new k("mat-chips-default-options",{providedIn:"root",factory:()=>({separatorKeyCodes:[13]})}),Ld=new k("MatChipAvatar"),Lg=new k("MatChipTrailingIcon"),Vg=new k("MatChipEdit"),Vd=new k("MatChipRemove"),zd=new k("MatChip"),Hg=(()=>{class n{_elementRef=d(F);_parentChip=d(zd);_isPrimary=!0;_isLeading=!1;get disabled(){return this._disabled||this._parentChip?.disabled||!1}set disabled(e){this._disabled=e}_disabled=!1;tabIndex=-1;_allowFocusWhenDisabled=!1;_getDisabledAttribute(){return this.disabled&&!this._allowFocusWhenDisabled?"":null}constructor(){d(Ve).load(At),this._elementRef.nativeElement.nodeName==="BUTTON"&&this._elementRef.nativeElement.setAttribute("type","button")}focus(){this._elementRef.nativeElement.focus()}static \u0275fac=function(t){return new(t||n)};static \u0275dir=x({type:n,selectors:[["","matChipContent",""]],hostAttrs:[1,"mat-mdc-chip-action","mdc-evolution-chip__action","mdc-evolution-chip__action--presentational"],hostVars:8,hostBindings:function(t,r){t&2&&(G("disabled",r._getDisabledAttribute())("aria-disabled",r.disabled),B("mdc-evolution-chip__action--primary",r._isPrimary)("mdc-evolution-chip__action--secondary",!r._isPrimary)("mdc-evolution-chip__action--trailing",!r._isPrimary&&!r._isLeading))},inputs:{disabled:[2,"disabled","disabled",M],tabIndex:[2,"tabIndex","tabIndex",e=>e==null?-1:Ke(e)],_allowFocusWhenDisabled:"_allowFocusWhenDisabled"}})}return n})(),Hd=(()=>{class n extends Hg{_getTabindex(){return this.disabled&&!this._allowFocusWhenDisabled?null:this.tabIndex.toString()}_handleClick(e){!this.disabled&&this._isPrimary&&(e.preventDefault(),this._parentChip._handlePrimaryActionInteraction())}_handleKeydown(e){(e.keyCode===13||e.keyCode===32)&&!this.disabled&&this._isPrimary&&!this._parentChip._isEditing&&(e.preventDefault(),this._parentChip._handlePrimaryActionInteraction())}static \u0275fac=(()=>{let e;return function(r){return(e||(e=pe(n)))(r||n)}})();static \u0275dir=x({type:n,selectors:[["","matChipAction",""]],hostVars:3,hostBindings:function(t,r){t&1&&X("click",function(a){return r._handleClick(a)})("keydown",function(a){return r._handleKeydown(a)}),t&2&&(G("tabindex",r._getTabindex()),B("mdc-evolution-chip__action--presentational",!1))},features:[$]})}return n})(),YU=(()=>{class n{static \u0275fac=function(t){return new(t||n)};static \u0275dir=x({type:n,selectors:[["mat-chip-avatar"],["","matChipAvatar",""]],hostAttrs:["role","img",1,"mat-mdc-chip-avatar","mdc-evolution-chip__icon","mdc-evolution-chip__icon--primary"],features:[Z([{provide:Ld,useExisting:n}])]})}return n})();var XU=(()=>{class n extends Hd{_isPrimary=!1;_handleClick(e){this.disabled||(e.stopPropagation(),e.preventDefault(),this._parentChip.remove())}_handleKeydown(e){(e.keyCode===13||e.keyCode===32)&&!this.disabled&&(e.stopPropagation(),e.preventDefault(),this._parentChip.remove())}static \u0275fac=(()=>{let e;return function(r){return(e||(e=pe(n)))(r||n)}})();static \u0275dir=x({type:n,selectors:[["","matChipRemove",""]],hostAttrs:["role","button",1,"mat-mdc-chip-remove","mat-mdc-chip-trailing-icon","mat-focus-indicator","mdc-evolution-chip__icon","mdc-evolution-chip__icon--trailing"],hostVars:1,hostBindings:function(t,r){t&2&&G("aria-hidden",null)},features:[Z([{provide:Vd,useExisting:n}]),$]})}return n})(),Bd=(()=>{class n{_changeDetectorRef=d(_e);_elementRef=d(F);_tagName=d(Cm);_ngZone=d(Y);_focusMonitor=d(Dt);_globalRippleOptions=d(Zi,{optional:!0});_document=d(de);_onFocus=new P;_onBlur=new P;_isBasicChip=!1;role=null;_hasFocusInternal=!1;_pendingFocus=!1;_actionChanges;_animationsDisabled=xe();_allLeadingIcons;_allTrailingIcons;_allEditIcons;_allRemoveIcons;_hasFocus(){return this._hasFocusInternal}id=d(ye).getId("mat-mdc-chip-");ariaLabel=null;ariaDescription=null;_chipListDisabled=!1;_hadFocusOnRemove=!1;_textElement;get value(){return this._value!==void 0?this._value:this._textElement.textContent.trim()}set value(e){this._value=e}_value;color;removable=!0;highlighted=!1;disableRipple=!1;get disabled(){return this._disabled||this._chipListDisabled}set disabled(e){this._disabled=e}_disabled=!1;removed=new q;destroyed=new q;basicChipAttrName="mat-basic-chip";leadingIcon;editIcon;trailingIcon;removeIcon;primaryAction;_rippleLoader=d(Ps);_injector=d(ie);constructor(){let e=d(Ve);e.load(At),e.load(bi),this._monitorFocus(),this._rippleLoader?.configureRipple(this._elementRef.nativeElement,{className:"mat-mdc-chip-ripple",disabled:this._isRippleDisabled()})}ngOnInit(){this._isBasicChip=this._elementRef.nativeElement.hasAttribute(this.basicChipAttrName)||this._tagName.toLowerCase()===this.basicChipAttrName}ngAfterViewInit(){this._textElement=this._elementRef.nativeElement.querySelector(".mat-mdc-chip-action-label"),this._pendingFocus&&(this._pendingFocus=!1,this.focus())}ngAfterContentInit(){this._actionChanges=Ue(this._allLeadingIcons.changes,this._allTrailingIcons.changes,this._allEditIcons.changes,this._allRemoveIcons.changes).subscribe(()=>this._changeDetectorRef.markForCheck())}ngDoCheck(){this._rippleLoader.setDisabled(this._elementRef.nativeElement,this._isRippleDisabled())}ngOnDestroy(){this._focusMonitor.stopMonitoring(this._elementRef),this._rippleLoader?.destroyRipple(this._elementRef.nativeElement),this._actionChanges?.unsubscribe(),this.destroyed.emit({chip:this}),this.destroyed.complete()}remove(){this.removable&&(this._hadFocusOnRemove=this._hasFocus(),this.removed.emit({chip:this}))}_isRippleDisabled(){return this.disabled||this.disableRipple||this._animationsDisabled||this._isBasicChip||!this._hasInteractiveActions()||!!this._globalRippleOptions?.disabled}_hasTrailingIcon(){return!!(this.trailingIcon||this.removeIcon)}_handleKeydown(e){(e.keyCode===8&&!e.repeat||e.keyCode===46)&&(e.preventDefault(),this.remove())}focus(){this.disabled||(this.primaryAction?this.primaryAction.focus():this._pendingFocus=!0)}_getSourceAction(e){return this._getActions().find(t=>{let r=t._elementRef.nativeElement;return r===e||r.contains(e)})}_getActions(){let e=[];return this.editIcon&&e.push(this.editIcon),this.primaryAction&&e.push(this.primaryAction),this.removeIcon&&e.push(this.removeIcon),e}_handlePrimaryActionInteraction(){}_hasInteractiveActions(){return this._getActions().length>0}_edit(e){}_monitorFocus(){this._focusMonitor.monitor(this._elementRef,!0).subscribe(e=>{let t=e!==null;t!==this._hasFocusInternal&&(this._hasFocusInternal=t,t?this._onFocus.next({chip:this}):(this._changeDetectorRef.markForCheck(),setTimeout(()=>this._ngZone.run(()=>this._onBlur.next({chip:this})))))})}static \u0275fac=function(t){return new(t||n)};static \u0275cmp=j({type:n,selectors:[["mat-basic-chip"],["","mat-basic-chip",""],["mat-chip"],["","mat-chip",""]],contentQueries:function(t,r,o){if(t&1&&je(o,Ld,5)(o,Vg,5)(o,Lg,5)(o,Vd,5)(o,Ld,5)(o,Lg,5)(o,Vg,5)(o,Vd,5),t&2){let a;T(a=I())&&(r.leadingIcon=a.first),T(a=I())&&(r.editIcon=a.first),T(a=I())&&(r.trailingIcon=a.first),T(a=I())&&(r.removeIcon=a.first),T(a=I())&&(r._allLeadingIcons=a),T(a=I())&&(r._allTrailingIcons=a),T(a=I())&&(r._allEditIcons=a),T(a=I())&&(r._allRemoveIcons=a)}},viewQuery:function(t,r){if(t&1&&De(Hd,5),t&2){let o;T(o=I())&&(r.primaryAction=o.first)}},hostAttrs:[1,"mat-mdc-chip"],hostVars:31,hostBindings:function(t,r){t&1&&X("keydown",function(a){return r._handleKeydown(a)}),t&2&&($e("id",r.id),G("role",r.role)("aria-label",r.ariaLabel),ze("mat-"+(r.color||"primary")),B("mdc-evolution-chip",!r._isBasicChip)("mdc-evolution-chip--disabled",r.disabled)("mdc-evolution-chip--with-trailing-action",r._hasTrailingIcon())("mdc-evolution-chip--with-primary-graphic",r.leadingIcon)("mdc-evolution-chip--with-primary-icon",r.leadingIcon)("mdc-evolution-chip--with-avatar",r.leadingIcon)("mat-mdc-chip-with-avatar",r.leadingIcon)("mat-mdc-chip-highlighted",r.highlighted)("mat-mdc-chip-disabled",r.disabled)("mat-mdc-basic-chip",r._isBasicChip)("mat-mdc-standard-chip",!r._isBasicChip)("mat-mdc-chip-with-trailing-icon",r._hasTrailingIcon())("_mat-animation-noopable",r._animationsDisabled))},inputs:{role:"role",id:"id",ariaLabel:[0,"aria-label","ariaLabel"],ariaDescription:[0,"aria-description","ariaDescription"],value:"value",color:"color",removable:[2,"removable","removable",M],highlighted:[2,"highlighted","highlighted",M],disableRipple:[2,"disableRipple","disableRipple",M],disabled:[2,"disabled","disabled",M]},outputs:{removed:"removed",destroyed:"destroyed"},exportAs:["matChip"],features:[Z([{provide:zd,useExisting:n}])],ngContentSelectors:Dw,decls:8,vars:2,consts:[[1,"mat-mdc-chip-focus-overlay"],[1,"mdc-evolution-chip__cell","mdc-evolution-chip__cell--primary"],["matChipContent",""],[1,"mdc-evolution-chip__graphic","mat-mdc-chip-graphic"],[1,"mdc-evolution-chip__text-label","mat-mdc-chip-action-label"],[1,"mat-mdc-chip-primary-focus-indicator","mat-focus-indicator"],[1,"mdc-evolution-chip__cell","mdc-evolution-chip__cell--trailing"]],template:function(t,r){t&1&&(re(kw),ve(0,"span",0),V(1,"span",1)(2,"span",2),ae(3,Sw,2,0,"span",3),V(4,"span",4),U(5),ve(6,"span",5),H()()(),ae(7,Ew,2,0,"span",6)),t&2&&(z(3),se(r.leadingIcon?3:-1),z(4),se(r._hasTrailingIcon()?7:-1))},dependencies:[Hg],styles:[`.mdc-evolution-chip,
.mdc-evolution-chip__cell,
.mdc-evolution-chip__action {
  display: inline-flex;
  align-items: center;
}

.mdc-evolution-chip {
  position: relative;
  max-width: 100%;
}

.mdc-evolution-chip__cell,
.mdc-evolution-chip__action {
  height: 100%;
}

.mdc-evolution-chip__cell--primary {
  flex-basis: 100%;
  overflow-x: hidden;
}

.mdc-evolution-chip__cell--trailing {
  flex: 1 0 auto;
}

.mdc-evolution-chip__action {
  align-items: center;
  background: none;
  border: none;
  box-sizing: content-box;
  cursor: pointer;
  display: inline-flex;
  justify-content: center;
  outline: none;
  padding: 0;
  text-decoration: none;
  color: inherit;
}

.mdc-evolution-chip__action--presentational {
  cursor: auto;
}

.mdc-evolution-chip--disabled,
.mdc-evolution-chip__action:disabled {
  pointer-events: none;
}
@media (forced-colors: active) {
  .mdc-evolution-chip--disabled,
  .mdc-evolution-chip__action:disabled {
    forced-color-adjust: none;
  }
}

.mdc-evolution-chip__action--primary {
  font: inherit;
  letter-spacing: inherit;
  white-space: inherit;
  overflow-x: hidden;
}
.mat-mdc-standard-chip .mdc-evolution-chip__action--primary::before {
  border-width: var(--mat-chip-outline-width, 1px);
  border-radius: var(--mat-chip-container-shape-radius, 8px);
  box-sizing: border-box;
  content: "";
  height: 100%;
  left: 0;
  position: absolute;
  pointer-events: none;
  top: 0;
  width: 100%;
  z-index: 1;
  border-style: solid;
}
.mat-mdc-standard-chip .mdc-evolution-chip__action--primary {
  padding-left: 12px;
  padding-right: 12px;
}
.mat-mdc-standard-chip.mdc-evolution-chip--with-primary-graphic .mdc-evolution-chip__action--primary {
  padding-left: 0;
  padding-right: 12px;
}
[dir=rtl] .mat-mdc-standard-chip.mdc-evolution-chip--with-primary-graphic .mdc-evolution-chip__action--primary {
  padding-left: 12px;
  padding-right: 0;
}
.mat-mdc-standard-chip:not(.mdc-evolution-chip--disabled) .mdc-evolution-chip__action--primary::before {
  border-color: var(--mat-chip-outline-color, var(--mat-sys-outline));
}
.mdc-evolution-chip__action--primary:not(.mdc-evolution-chip__action--presentational):not(.mdc-ripple-upgraded):focus::before {
  border-color: var(--mat-chip-focus-outline-color, var(--mat-sys-on-surface-variant));
}
.mat-mdc-standard-chip.mdc-evolution-chip--disabled .mdc-evolution-chip__action--primary::before {
  border-color: var(--mat-chip-disabled-outline-color, color-mix(in srgb, var(--mat-sys-on-surface) 12%, transparent));
}
.mat-mdc-standard-chip.mdc-evolution-chip--selected .mdc-evolution-chip__action--primary::before {
  border-width: var(--mat-chip-flat-selected-outline-width, 0);
}
.mat-mdc-basic-chip .mdc-evolution-chip__action--primary {
  font: inherit;
}
.mat-mdc-standard-chip.mdc-evolution-chip--with-leading-action .mdc-evolution-chip__action--primary {
  padding-left: 0;
  padding-right: 12px;
}
[dir=rtl] .mat-mdc-standard-chip.mdc-evolution-chip--with-leading-action .mdc-evolution-chip__action--primary {
  padding-left: 12px;
  padding-right: 0;
}
.mat-mdc-standard-chip.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__action--primary {
  padding-left: 12px;
  padding-right: 0;
}
[dir=rtl] .mat-mdc-standard-chip.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__action--primary {
  padding-left: 0;
  padding-right: 12px;
}
.mat-mdc-standard-chip.mdc-evolution-chip--with-leading-action.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__action--primary {
  padding-left: 0;
  padding-right: 0;
}
.mat-mdc-standard-chip.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__action--primary {
  padding-left: 0;
  padding-right: 0;
}
[dir=rtl] .mat-mdc-standard-chip.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__action--primary {
  padding-left: 0;
  padding-right: 0;
}
.mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic .mdc-evolution-chip__action--primary {
  padding-left: 0;
  padding-right: 12px;
}
[dir=rtl] .mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic .mdc-evolution-chip__action--primary {
  padding-left: 12px;
  padding-right: 0;
}
.mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__action--primary {
  padding-left: 0;
  padding-right: 0;
}
[dir=rtl] .mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__action--primary {
  padding-left: 0;
  padding-right: 0;
}

.mdc-evolution-chip__action--secondary {
  position: relative;
  overflow: visible;
}
.mat-mdc-standard-chip:not(.mdc-evolution-chip--disabled) .mdc-evolution-chip__action--secondary {
  color: var(--mat-chip-with-trailing-icon-trailing-icon-color, var(--mat-sys-on-surface-variant));
}
.mat-mdc-standard-chip.mdc-evolution-chip--disabled .mdc-evolution-chip__action--secondary {
  color: var(--mat-chip-with-trailing-icon-disabled-trailing-icon-color, var(--mat-sys-on-surface));
}
.mat-mdc-standard-chip.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__action--secondary {
  padding-left: 8px;
  padding-right: 8px;
}
.mat-mdc-standard-chip.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__action--secondary {
  padding-left: 8px;
  padding-right: 8px;
}
.mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__action--secondary {
  padding-left: 8px;
  padding-right: 8px;
}
[dir=rtl] .mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__action--secondary {
  padding-left: 8px;
  padding-right: 8px;
}

.mdc-evolution-chip__text-label {
  -webkit-user-select: none;
  user-select: none;
  white-space: nowrap;
  text-overflow: ellipsis;
  overflow: hidden;
}
.mat-mdc-standard-chip .mdc-evolution-chip__text-label {
  font-family: var(--mat-chip-label-text-font, var(--mat-sys-label-large-font));
  line-height: var(--mat-chip-label-text-line-height, var(--mat-sys-label-large-line-height));
  font-size: var(--mat-chip-label-text-size, var(--mat-sys-label-large-size));
  font-weight: var(--mat-chip-label-text-weight, var(--mat-sys-label-large-weight));
  letter-spacing: var(--mat-chip-label-text-tracking, var(--mat-sys-label-large-tracking));
}
.mat-mdc-standard-chip:not(.mdc-evolution-chip--disabled) .mdc-evolution-chip__text-label {
  color: var(--mat-chip-label-text-color, var(--mat-sys-on-surface-variant));
}
.mat-mdc-standard-chip.mdc-evolution-chip--selected:not(.mdc-evolution-chip--disabled) .mdc-evolution-chip__text-label {
  color: var(--mat-chip-selected-label-text-color, var(--mat-sys-on-secondary-container));
}
.mat-mdc-standard-chip.mdc-evolution-chip--disabled .mdc-evolution-chip__text-label, .mat-mdc-standard-chip.mdc-evolution-chip--selected.mdc-evolution-chip--disabled .mdc-evolution-chip__text-label {
  color: var(--mat-chip-disabled-label-text-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}

.mdc-evolution-chip__graphic {
  align-items: center;
  display: inline-flex;
  justify-content: center;
  overflow: hidden;
  pointer-events: none;
  position: relative;
  flex: 1 0 auto;
}
.mat-mdc-standard-chip .mdc-evolution-chip__graphic {
  width: var(--mat-chip-with-avatar-avatar-size, 24px);
  height: var(--mat-chip-with-avatar-avatar-size, 24px);
  font-size: var(--mat-chip-with-avatar-avatar-size, 24px);
}
.mdc-evolution-chip--selecting .mdc-evolution-chip__graphic {
  transition: width 150ms 0ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mdc-evolution-chip--selectable:not(.mdc-evolution-chip--selected):not(.mdc-evolution-chip--with-primary-icon) .mdc-evolution-chip__graphic {
  width: 0;
}
.mat-mdc-standard-chip.mdc-evolution-chip--with-primary-graphic .mdc-evolution-chip__graphic {
  padding-left: 6px;
  padding-right: 6px;
}
.mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic .mdc-evolution-chip__graphic {
  padding-left: 4px;
  padding-right: 8px;
}
[dir=rtl] .mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic .mdc-evolution-chip__graphic {
  padding-left: 8px;
  padding-right: 4px;
}
.mat-mdc-standard-chip.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__graphic {
  padding-left: 6px;
  padding-right: 6px;
}
.mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__graphic {
  padding-left: 4px;
  padding-right: 8px;
}
[dir=rtl] .mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__graphic {
  padding-left: 8px;
  padding-right: 4px;
}
.mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-leading-action .mdc-evolution-chip__graphic {
  padding-left: 0;
}

.mdc-evolution-chip__checkmark {
  position: absolute;
  opacity: 0;
  top: 50%;
  left: 50%;
  height: 20px;
  width: 20px;
}
.mat-mdc-standard-chip:not(.mdc-evolution-chip--disabled) .mdc-evolution-chip__checkmark {
  color: var(--mat-chip-with-icon-selected-icon-color, var(--mat-sys-on-secondary-container));
}
.mat-mdc-standard-chip.mdc-evolution-chip--disabled .mdc-evolution-chip__checkmark {
  color: var(--mat-chip-with-icon-disabled-icon-color, var(--mat-sys-on-surface));
}
.mdc-evolution-chip--selecting .mdc-evolution-chip__checkmark {
  transition: transform 150ms 0ms cubic-bezier(0.4, 0, 0.2, 1);
  transform: translate(-75%, -50%);
}
.mdc-evolution-chip--selected .mdc-evolution-chip__checkmark {
  transform: translate(-50%, -50%);
  opacity: 1;
}

.mdc-evolution-chip__checkmark-svg {
  display: block;
}

.mdc-evolution-chip__checkmark-path {
  stroke-width: 2px;
  stroke-dasharray: 29.7833385;
  stroke-dashoffset: 29.7833385;
  stroke: currentColor;
}
.mdc-evolution-chip--selecting .mdc-evolution-chip__checkmark-path {
  transition: stroke-dashoffset 150ms 45ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mdc-evolution-chip--selected .mdc-evolution-chip__checkmark-path {
  stroke-dashoffset: 0;
}
@media (forced-colors: active) {
  .mdc-evolution-chip__checkmark-path {
    stroke: CanvasText !important;
  }
}

.mat-mdc-standard-chip .mdc-evolution-chip__icon--trailing {
  height: 18px;
  width: 18px;
  font-size: 18px;
}
.mdc-evolution-chip--disabled .mdc-evolution-chip__icon--trailing.mat-mdc-chip-remove {
  opacity: calc(var(--mat-chip-trailing-action-opacity, 1) * var(--mat-chip-with-trailing-icon-disabled-trailing-icon-opacity, 0.38));
}
.mdc-evolution-chip--disabled .mdc-evolution-chip__icon--trailing.mat-mdc-chip-remove:focus {
  opacity: calc(var(--mat-chip-trailing-action-focus-opacity, 1) * var(--mat-chip-with-trailing-icon-disabled-trailing-icon-opacity, 0.38));
}

.mat-mdc-standard-chip {
  border-radius: var(--mat-chip-container-shape-radius, 8px);
  height: var(--mat-chip-container-height, 32px);
}
.mat-mdc-standard-chip:not(.mdc-evolution-chip--disabled) {
  background-color: var(--mat-chip-elevated-container-color, transparent);
}
.mat-mdc-standard-chip.mdc-evolution-chip--disabled {
  background-color: var(--mat-chip-elevated-disabled-container-color);
}
.mat-mdc-standard-chip.mdc-evolution-chip--selected:not(.mdc-evolution-chip--disabled) {
  background-color: var(--mat-chip-elevated-selected-container-color, var(--mat-sys-secondary-container));
}
.mat-mdc-standard-chip.mdc-evolution-chip--selected.mdc-evolution-chip--disabled {
  background-color: var(--mat-chip-flat-disabled-selected-container-color, color-mix(in srgb, var(--mat-sys-on-surface) 12%, transparent));
}
@media (forced-colors: active) {
  .mat-mdc-standard-chip {
    outline: solid 1px;
  }
}

.mat-mdc-standard-chip .mdc-evolution-chip__icon--primary {
  border-radius: var(--mat-chip-with-avatar-avatar-shape-radius, 24px);
  width: var(--mat-chip-with-icon-icon-size, 18px);
  height: var(--mat-chip-with-icon-icon-size, 18px);
  font-size: var(--mat-chip-with-icon-icon-size, 18px);
}
.mdc-evolution-chip--selected .mdc-evolution-chip__icon--primary {
  opacity: 0;
}
.mat-mdc-standard-chip:not(.mdc-evolution-chip--disabled) .mdc-evolution-chip__icon--primary {
  color: var(--mat-chip-with-icon-icon-color, var(--mat-sys-on-surface-variant));
}
.mat-mdc-standard-chip.mdc-evolution-chip--disabled .mdc-evolution-chip__icon--primary {
  color: var(--mat-chip-with-icon-disabled-icon-color, var(--mat-sys-on-surface));
}

.mat-mdc-chip-highlighted {
  --mat-chip-with-icon-icon-color: var(--mat-chip-with-icon-selected-icon-color, var(--mat-sys-on-secondary-container));
  --mat-chip-elevated-container-color: var(--mat-chip-elevated-selected-container-color, var(--mat-sys-secondary-container));
  --mat-chip-label-text-color: var(--mat-chip-selected-label-text-color, var(--mat-sys-on-secondary-container));
  --mat-chip-outline-width: var(--mat-chip-flat-selected-outline-width, 0);
}

.mat-mdc-chip-focus-overlay {
  background: var(--mat-chip-focus-state-layer-color, var(--mat-sys-on-surface-variant));
}
.mat-mdc-chip-selected .mat-mdc-chip-focus-overlay, .mat-mdc-chip-highlighted .mat-mdc-chip-focus-overlay {
  background: var(--mat-chip-selected-focus-state-layer-color, var(--mat-sys-on-secondary-container));
}
.mat-mdc-chip:hover .mat-mdc-chip-focus-overlay {
  background: var(--mat-chip-hover-state-layer-color, var(--mat-sys-on-surface-variant));
  opacity: var(--mat-chip-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity));
}
.mat-mdc-chip-focus-overlay .mat-mdc-chip-selected:hover, .mat-mdc-chip-highlighted:hover .mat-mdc-chip-focus-overlay {
  background: var(--mat-chip-selected-hover-state-layer-color, var(--mat-sys-on-secondary-container));
  opacity: var(--mat-chip-selected-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity));
}
.mat-mdc-chip.cdk-focused .mat-mdc-chip-focus-overlay {
  background: var(--mat-chip-focus-state-layer-color, var(--mat-sys-on-surface-variant));
  opacity: var(--mat-chip-focus-state-layer-opacity, var(--mat-sys-focus-state-layer-opacity));
}
.mat-mdc-chip-selected.cdk-focused .mat-mdc-chip-focus-overlay, .mat-mdc-chip-highlighted.cdk-focused .mat-mdc-chip-focus-overlay {
  background: var(--mat-chip-selected-focus-state-layer-color, var(--mat-sys-on-secondary-container));
  opacity: var(--mat-chip-selected-focus-state-layer-opacity, var(--mat-sys-focus-state-layer-opacity));
}

.mdc-evolution-chip--disabled:not(.mdc-evolution-chip--selected) .mat-mdc-chip-avatar {
  opacity: var(--mat-chip-with-avatar-disabled-avatar-opacity, 0.38);
}

.mdc-evolution-chip--disabled .mdc-evolution-chip__icon--trailing {
  opacity: var(--mat-chip-with-trailing-icon-disabled-trailing-icon-opacity, 0.38);
}

.mdc-evolution-chip--disabled.mdc-evolution-chip--selected .mdc-evolution-chip__checkmark {
  opacity: var(--mat-chip-with-icon-disabled-icon-opacity, 0.38);
}

.mat-mdc-standard-chip.mdc-evolution-chip--disabled {
  opacity: var(--mat-chip-disabled-container-opacity, 1);
}
.mat-mdc-standard-chip.mdc-evolution-chip--selected .mdc-evolution-chip__icon--trailing, .mat-mdc-standard-chip.mat-mdc-chip-highlighted .mdc-evolution-chip__icon--trailing {
  color: var(--mat-chip-selected-trailing-icon-color, var(--mat-sys-on-secondary-container));
}
.mat-mdc-standard-chip.mdc-evolution-chip--selected.mdc-evolution-chip--disabled .mdc-evolution-chip__icon--trailing, .mat-mdc-standard-chip.mat-mdc-chip-highlighted.mdc-evolution-chip--disabled .mdc-evolution-chip__icon--trailing {
  color: var(--mat-chip-selected-disabled-trailing-icon-color, var(--mat-sys-on-surface));
}

.mat-mdc-chip-edit, .mat-mdc-chip-remove {
  opacity: var(--mat-chip-trailing-action-opacity, 1);
}
.mat-mdc-chip-edit:focus, .mat-mdc-chip-remove:focus {
  opacity: var(--mat-chip-trailing-action-focus-opacity, 1);
}
.mat-mdc-chip-edit::after, .mat-mdc-chip-remove::after {
  background-color: var(--mat-chip-trailing-action-state-layer-color, var(--mat-sys-on-surface-variant));
}
.mat-mdc-chip-edit:hover::after, .mat-mdc-chip-remove:hover::after {
  opacity: calc(var(--mat-chip-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity)) + var(--mat-chip-trailing-action-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity)));
}
.mat-mdc-chip-edit:focus::after, .mat-mdc-chip-remove:focus::after {
  opacity: calc(var(--mat-chip-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity)) + var(--mat-chip-trailing-action-focus-state-layer-opacity, var(--mat-sys-focus-state-layer-opacity)));
}

.mat-mdc-chip-selected .mat-mdc-chip-remove::after,
.mat-mdc-chip-highlighted .mat-mdc-chip-remove::after {
  background-color: var(--mat-chip-selected-trailing-action-state-layer-color, var(--mat-sys-on-secondary-container));
}

.mat-mdc-chip.cdk-focused .mat-mdc-chip-edit:focus::after, .mat-mdc-chip.cdk-focused .mat-mdc-chip-remove:focus::after {
  opacity: calc(var(--mat-chip-selected-focus-state-layer-opacity, var(--mat-sys-focus-state-layer-opacity)) + var(--mat-chip-trailing-action-focus-state-layer-opacity, var(--mat-sys-focus-state-layer-opacity)));
}
.mat-mdc-chip.cdk-focused .mat-mdc-chip-edit:hover::after, .mat-mdc-chip.cdk-focused .mat-mdc-chip-remove:hover::after {
  opacity: calc(var(--mat-chip-selected-focus-state-layer-opacity, var(--mat-sys-focus-state-layer-opacity)) + var(--mat-chip-trailing-action-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity)));
}

.mat-mdc-standard-chip {
  -webkit-tap-highlight-color: transparent;
}
.mat-mdc-standard-chip .mat-mdc-chip-graphic,
.mat-mdc-standard-chip .mat-mdc-chip-trailing-icon {
  box-sizing: content-box;
}
.mat-mdc-standard-chip._mat-animation-noopable,
.mat-mdc-standard-chip._mat-animation-noopable .mdc-evolution-chip__graphic,
.mat-mdc-standard-chip._mat-animation-noopable .mdc-evolution-chip__checkmark,
.mat-mdc-standard-chip._mat-animation-noopable .mdc-evolution-chip__checkmark-path {
  transition-duration: 1ms;
  animation-duration: 1ms;
}

.mat-mdc-chip-focus-overlay {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
  opacity: 0;
  border-radius: inherit;
  transition: opacity 150ms linear;
}
._mat-animation-noopable .mat-mdc-chip-focus-overlay {
  transition: none;
}
.mat-mdc-basic-chip .mat-mdc-chip-focus-overlay {
  display: none;
}

.mat-mdc-chip .mat-ripple.mat-mdc-chip-ripple {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
  border-radius: inherit;
}

.mat-mdc-chip-avatar {
  text-align: center;
  line-height: 1;
  color: var(--mat-chip-with-icon-icon-color, currentColor);
}

.mat-mdc-chip {
  position: relative;
  z-index: 0;
}

.mat-mdc-chip-action-label {
  text-align: left;
  z-index: 1;
}
[dir=rtl] .mat-mdc-chip-action-label {
  text-align: right;
}
.mat-mdc-chip.mdc-evolution-chip--with-trailing-action .mat-mdc-chip-action-label {
  position: relative;
}
.mat-mdc-chip-action-label .mat-mdc-chip-primary-focus-indicator {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  pointer-events: none;
}
.mat-mdc-chip-action-label .mat-focus-indicator::before {
  margin: calc(calc(var(--mat-focus-indicator-border-width, 3px) + 2px) * -1);
}

.mat-mdc-chip-edit::before, .mat-mdc-chip-remove::before {
  margin: calc(var(--mat-focus-indicator-border-width, 3px) * -1);
  left: 8px;
  right: 8px;
}
.mat-mdc-chip-edit::after, .mat-mdc-chip-remove::after {
  content: "";
  display: block;
  opacity: 0;
  position: absolute;
  top: -3px;
  bottom: -3px;
  left: 5px;
  right: 5px;
  border-radius: 50%;
  box-sizing: border-box;
  padding: 12px;
  margin: -12px;
  background-clip: content-box;
}
.mat-mdc-chip-edit .mat-icon, .mat-mdc-chip-remove .mat-icon {
  width: 18px;
  height: 18px;
  font-size: 18px;
  box-sizing: content-box;
}

.mat-chip-edit-input {
  cursor: text;
  display: inline-block;
  color: inherit;
  outline: 0;
}

@media (forced-colors: active) {
  .mat-mdc-chip-selected:not(.mat-mdc-chip-multiple) {
    outline-width: 3px;
  }
}

.mat-mdc-chip-action:focus-visible .mat-focus-indicator::before {
  content: "";
}

.mdc-evolution-chip__icon, .mat-mdc-chip-edit .mat-icon, .mat-mdc-chip-remove .mat-icon {
  min-height: fit-content;
}

img.mdc-evolution-chip__icon {
  min-height: 0;
}
`],encapsulation:2,changeDetection:0})}return n})();var Nd=(()=>{class n{_elementRef=d(F);_document=d(de);constructor(){}initialize(e){this.getNativeElement().focus(),this.setValue(e)}getNativeElement(){return this._elementRef.nativeElement}setValue(e){this.getNativeElement().textContent=e,this._moveCursorToEndOfInput()}getValue(){return this.getNativeElement().textContent||""}_moveCursorToEndOfInput(){let e=this._document.createRange();e.selectNodeContents(this.getNativeElement()),e.collapse(!1);let t=window.getSelection();t.removeAllRanges(),t.addRange(e)}static \u0275fac=function(t){return new(t||n)};static \u0275dir=x({type:n,selectors:[["span","matChipEditInput",""]],hostAttrs:["role","textbox","tabindex","-1","contenteditable","true",1,"mat-chip-edit-input"]})}return n})(),jw=(()=>{class n extends Bd{basicChipAttrName="mat-basic-chip-row";_renderer=d(be);_cleanupMousedown;_editStartPending=!1;editable=!1;edited=new q;defaultEditInput;contentEditInput;_alreadyFocused=!1;_isEditing=!1;constructor(){super(),this.role="row",this._onBlur.pipe(te(this.destroyed)).subscribe(()=>{this._isEditing&&!this._editStartPending&&this._onEditFinish(),this._alreadyFocused=!1})}ngAfterViewInit(){super.ngAfterViewInit(),this._cleanupMousedown=this._ngZone.runOutsideAngular(()=>this._renderer.listen(this._elementRef.nativeElement,"mousedown",()=>{this._alreadyFocused=this._hasFocus()}))}ngOnDestroy(){super.ngOnDestroy(),this._cleanupMousedown?.()}_hasLeadingActionIcon(){return!this._isEditing&&!!this.editIcon}_hasTrailingIcon(){return!this._isEditing&&super._hasTrailingIcon()}_handleFocus(){!this._isEditing&&!this.disabled&&this.focus()}_handleKeydown(e){e.keyCode===13&&!this.disabled?this._isEditing?(e.preventDefault(),this._onEditFinish()):this.editable&&this._startEditing(e):this._isEditing?e.stopPropagation():super._handleKeydown(e)}_handleClick(e){!this.disabled&&this.editable&&!this._isEditing&&this._alreadyFocused&&(e.preventDefault(),e.stopPropagation(),this._startEditing(e))}_handleDoubleclick(e){!this.disabled&&this.editable&&this._startEditing(e)}_edit(){this._changeDetectorRef.markForCheck(),this._startEditing()}_startEditing(e){if(!this.primaryAction||this.removeIcon&&e&&this._getSourceAction(e.target)===this.removeIcon)return;let t=this.value;this._isEditing=this._editStartPending=!0,Ie(()=>{this._getEditInput().initialize(t),setTimeout(()=>this._ngZone.run(()=>this._editStartPending=!1))},{injector:this._injector})}_onEditFinish(){this._isEditing=this._editStartPending=!1,this.edited.emit({chip:this,value:this._getEditInput().getValue()}),(this._document.activeElement===this._getEditInput().getNativeElement()||this._document.activeElement===this._document.body)&&this.primaryAction.focus()}_isRippleDisabled(){return super._isRippleDisabled()||this._isEditing}_getEditInput(){return this.contentEditInput||this.defaultEditInput}static \u0275fac=function(t){return new(t||n)};static \u0275cmp=j({type:n,selectors:[["mat-chip-row"],["","mat-chip-row",""],["mat-basic-chip-row"],["","mat-basic-chip-row",""]],contentQueries:function(t,r,o){if(t&1&&je(o,Nd,5),t&2){let a;T(a=I())&&(r.contentEditInput=a.first)}},viewQuery:function(t,r){if(t&1&&De(Nd,5),t&2){let o;T(o=I())&&(r.defaultEditInput=o.first)}},hostAttrs:[1,"mat-mdc-chip","mat-mdc-chip-row","mdc-evolution-chip"],hostVars:29,hostBindings:function(t,r){t&1&&X("focus",function(){return r._handleFocus()})("click",function(a){return r._hasInteractiveActions()?r._handleClick(a):null})("dblclick",function(a){return r._handleDoubleclick(a)}),t&2&&($e("id",r.id),G("tabindex",r.disabled?null:-1)("aria-label",null)("aria-description",null)("role",r.role),B("mat-mdc-chip-with-avatar",r.leadingIcon)("mat-mdc-chip-disabled",r.disabled)("mat-mdc-chip-editing",r._isEditing)("mat-mdc-chip-editable",r.editable)("mdc-evolution-chip--disabled",r.disabled)("mdc-evolution-chip--with-leading-action",r._hasLeadingActionIcon())("mdc-evolution-chip--with-trailing-action",r._hasTrailingIcon())("mdc-evolution-chip--with-primary-graphic",r.leadingIcon)("mdc-evolution-chip--with-primary-icon",r.leadingIcon)("mdc-evolution-chip--with-avatar",r.leadingIcon)("mat-mdc-chip-highlighted",r.highlighted)("mat-mdc-chip-with-trailing-icon",r._hasTrailingIcon()))},inputs:{editable:"editable"},outputs:{edited:"edited"},features:[Z([{provide:Bd,useExisting:n},{provide:zd,useExisting:n}]),$],ngContentSelectors:Iw,decls:9,vars:8,consts:[[1,"mat-mdc-chip-focus-overlay"],["role","gridcell",1,"mdc-evolution-chip__cell","mdc-evolution-chip__cell--leading"],["role","gridcell","matChipAction","",1,"mdc-evolution-chip__cell","mdc-evolution-chip__cell--primary",3,"disabled"],[1,"mdc-evolution-chip__graphic","mat-mdc-chip-graphic"],[1,"mdc-evolution-chip__text-label","mat-mdc-chip-action-label"],["aria-hidden","true",1,"mat-mdc-chip-primary-focus-indicator","mat-focus-indicator"],["role","gridcell",1,"mdc-evolution-chip__cell","mdc-evolution-chip__cell--trailing"],["matChipEditInput",""]],template:function(t,r){t&1&&(re(Tw),ae(0,Aw,1,0,"span",0),ae(1,Rw,2,0,"span",1),V(2,"span",2),ae(3,Ow,2,0,"span",3),V(4,"span",4),ae(5,Nw,2,1)(6,Lw,1,0),ve(7,"span",5),H()(),ae(8,Vw,2,0,"span",6)),t&2&&(se(r._isEditing?-1:0),z(),se(r._hasLeadingActionIcon()?1:-1),z(),ge("disabled",r.disabled),G("aria-description",r.ariaDescription)("aria-label",r.ariaLabel),z(),se(r.leadingIcon?3:-1),z(2),se(r._isEditing?5:6),z(3),se(r._hasTrailingIcon()?8:-1))},dependencies:[Hd,Nd],styles:[Mw],encapsulation:2,changeDetection:0})}return n})(),zw=(()=>{class n{_elementRef=d(F);_changeDetectorRef=d(_e);_dir=d(Oe,{optional:!0});_lastDestroyedFocusedChipIndex=null;_keyManager;_destroyed=new P;_defaultRole="presentation";get chipFocusChanges(){return this._getChipStream(e=>e._onFocus)}get chipDestroyedChanges(){return this._getChipStream(e=>e.destroyed)}get chipRemovedChanges(){return this._getChipStream(e=>e.removed)}get disabled(){return this._disabled}set disabled(e){this._disabled=e,this._syncChipsState()}_disabled=!1;get empty(){return!this._chips||this._chips.length===0}get role(){return this._explicitRole?this._explicitRole:this.empty?null:this._defaultRole}tabIndex=0;set role(e){this._explicitRole=e}_explicitRole=null;get focused(){return this._hasFocusedChip()}_chips;_chipActions=new Dn;constructor(){}ngAfterViewInit(){this._setUpFocusManagement(),this._trackChipSetChanges(),this._trackDestroyedFocusedChip()}ngOnDestroy(){this._keyManager?.destroy(),this._chipActions.destroy(),this._destroyed.next(),this._destroyed.complete()}_hasFocusedChip(){return this._chips&&this._chips.some(e=>e._hasFocus())}_syncChipsState(){this._chips?.forEach(e=>{e._chipListDisabled=this._disabled,e._changeDetectorRef.markForCheck()})}focus(){}_handleKeydown(e){this._originatesFromChip(e)&&this._keyManager.onKeydown(e)}_isValidIndex(e){return e>=0&&e<this._chips.length}_allowFocusEscape(){let e=this._elementRef.nativeElement.tabIndex;e!==-1&&(this._elementRef.nativeElement.tabIndex=-1,setTimeout(()=>this._elementRef.nativeElement.tabIndex=e))}_getChipStream(e){return this._chips.changes.pipe(Me(null),nt(()=>Ue(...this._chips.map(e))))}_originatesFromChip(e){let t=e.target;for(;t&&t!==this._elementRef.nativeElement;){if(t.classList.contains("mat-mdc-chip"))return!0;t=t.parentElement}return!1}_setUpFocusManagement(){this._chips.changes.pipe(Me(this._chips)).subscribe(e=>{let t=[];e.forEach(r=>r._getActions().forEach(o=>t.push(o))),this._chipActions.reset(t),this._chipActions.notifyOnChanges()}),this._keyManager=new Bn(this._chipActions).withVerticalOrientation().withHorizontalOrientation(this._dir?this._dir.value:"ltr").withHomeAndEnd().skipPredicate(e=>this._skipPredicate(e)),this.chipFocusChanges.pipe(te(this._destroyed)).subscribe(({chip:e})=>{let t=e._getSourceAction(document.activeElement);t&&this._keyManager.updateActiveItem(t)}),this._dir?.change.pipe(te(this._destroyed)).subscribe(e=>this._keyManager.withHorizontalOrientation(e))}_skipPredicate(e){return e.disabled}_trackChipSetChanges(){this._chips.changes.pipe(Me(null),te(this._destroyed)).subscribe(()=>{this.disabled&&Promise.resolve().then(()=>this._syncChipsState()),this._redirectDestroyedChipFocus()})}_trackDestroyedFocusedChip(){this.chipDestroyedChanges.pipe(te(this._destroyed)).subscribe(e=>{let r=this._chips.toArray().indexOf(e.chip),o=e.chip._hasFocus(),a=e.chip._hadFocusOnRemove&&this._keyManager.activeItem&&e.chip._getActions().includes(this._keyManager.activeItem),s=o||a;this._isValidIndex(r)&&s&&(this._lastDestroyedFocusedChipIndex=r)})}_redirectDestroyedChipFocus(){if(this._lastDestroyedFocusedChipIndex!=null){if(this._chips.length){let e=Math.min(this._lastDestroyedFocusedChipIndex,this._chips.length-1),t=this._chips.toArray()[e];t.disabled?this._chips.length===1?this.focus():this._keyManager.setPreviousItemActive():t.focus()}else this.focus();this._lastDestroyedFocusedChipIndex=null}}static \u0275fac=function(t){return new(t||n)};static \u0275cmp=j({type:n,selectors:[["mat-chip-set"]],contentQueries:function(t,r,o){if(t&1&&je(o,Bd,5),t&2){let a;T(a=I())&&(r._chips=a)}},hostAttrs:[1,"mat-mdc-chip-set","mdc-evolution-chip-set"],hostVars:1,hostBindings:function(t,r){t&1&&X("keydown",function(a){return r._handleKeydown(a)}),t&2&&G("role",r.role)},inputs:{disabled:[2,"disabled","disabled",M],role:"role",tabIndex:[2,"tabIndex","tabIndex",e=>e==null?0:Ke(e)]},ngContentSelectors:jg,decls:2,vars:0,consts:[["role","presentation",1,"mdc-evolution-chip-set__chips"]],template:function(t,r){t&1&&(re(),Ne(0,"div",0),U(1),We())},styles:[`.mat-mdc-chip-set {
  display: flex;
}
.mat-mdc-chip-set:focus {
  outline: none;
}
.mat-mdc-chip-set .mdc-evolution-chip-set__chips {
  min-width: 100%;
  margin-left: -8px;
  margin-right: 0;
}
.mat-mdc-chip-set .mdc-evolution-chip {
  margin: 4px 0 4px 8px;
}
[dir=rtl] .mat-mdc-chip-set .mdc-evolution-chip-set__chips {
  margin-left: 0;
  margin-right: -8px;
}
[dir=rtl] .mat-mdc-chip-set .mdc-evolution-chip {
  margin-left: 0;
  margin-right: 8px;
}

.mdc-evolution-chip-set__chips {
  display: flex;
  flex-flow: wrap;
  min-width: 0;
}

.mat-mdc-chip-set-stacked {
  flex-direction: column;
  align-items: flex-start;
}
.mat-mdc-chip-set-stacked .mat-mdc-chip {
  width: 100%;
}
.mat-mdc-chip-set-stacked .mdc-evolution-chip__graphic {
  flex-grow: 0;
}
.mat-mdc-chip-set-stacked .mdc-evolution-chip__action--primary {
  flex-basis: 100%;
  justify-content: start;
}

input.mat-mdc-chip-input {
  flex: 1 0 150px;
  margin-left: 8px;
}
[dir=rtl] input.mat-mdc-chip-input {
  margin-left: 0;
  margin-right: 8px;
}
.mat-mdc-form-field:not(.mat-form-field-hide-placeholder) input.mat-mdc-chip-input::placeholder {
  opacity: 1;
}
.mat-mdc-form-field:not(.mat-form-field-hide-placeholder) input.mat-mdc-chip-input::-moz-placeholder {
  opacity: 1;
}
.mat-mdc-form-field:not(.mat-form-field-hide-placeholder) input.mat-mdc-chip-input::-webkit-input-placeholder {
  opacity: 1;
}
.mat-mdc-form-field:not(.mat-form-field-hide-placeholder) input.mat-mdc-chip-input:-ms-input-placeholder {
  opacity: 1;
}
.mat-mdc-chip-set + input.mat-mdc-chip-input {
  margin-left: 0;
  margin-right: 0;
}
`],encapsulation:2,changeDetection:0})}return n})();var jd=class{source;value;constructor(i,e){this.source=i,this.value=e}},ZU=(()=>{class n extends zw{ngControl=d(Ct,{optional:!0,self:!0});controlType="mat-chip-grid";_chipInput;_defaultRole="grid";_errorStateTracker;_uid=d(ye).getId("mat-chip-grid-");_ariaDescribedbyIds=[];_onTouched=()=>{};_onChange=()=>{};get disabled(){return this.ngControl?!!this.ngControl.disabled:this._disabled}set disabled(e){this._disabled=e,this._syncChipsState(),this.stateChanges.next()}get id(){return this._chipInput?this._chipInput.id:this._uid}get empty(){return(!this._chipInput||this._chipInput.empty)&&(!this._chips||this._chips.length===0)}get placeholder(){return this._chipInput?this._chipInput.placeholder:this._placeholder}set placeholder(e){this._placeholder=e,this.stateChanges.next()}_placeholder="";get focused(){return this._chipInput?.focused||this._hasFocusedChip()}get required(){return this._required??this.ngControl?.control?.hasValidator(gi.required)??!1}set required(e){this._required=e,this.stateChanges.next()}_required;get shouldLabelFloat(){return!this.empty||this.focused}get value(){return this._value}set value(e){this._value=e}_value=[];get errorStateMatcher(){return this._errorStateTracker.matcher}set errorStateMatcher(e){this._errorStateTracker.matcher=e}get chipBlurChanges(){return this._getChipStream(e=>e._onBlur)}change=new q;valueChange=new q;_chips=void 0;stateChanges=new P;get errorState(){return this._errorStateTracker.errorState}set errorState(e){this._errorStateTracker.errorState=e}constructor(){super();let e=d(Ui,{optional:!0}),t=d(Wi,{optional:!0}),r=d(nr);this.ngControl&&(this.ngControl.valueAccessor=this),this._errorStateTracker=new ki(r,this.ngControl,t,e,this.stateChanges)}ngAfterContentInit(){this.chipBlurChanges.pipe(te(this._destroyed)).subscribe(()=>{this._blur(),this.stateChanges.next()}),Ue(this.chipFocusChanges,this._chips.changes).pipe(te(this._destroyed)).subscribe(()=>this.stateChanges.next())}ngDoCheck(){this.ngControl&&this.updateErrorState()}ngOnDestroy(){super.ngOnDestroy(),this.stateChanges.complete()}registerInput(e){this._chipInput=e,this._chipInput.setDescribedByIds(this._ariaDescribedbyIds),this._elementRef.nativeElement.removeAttribute("aria-describedby")}onContainerClick(e){!this.disabled&&!this._originatesFromChip(e)&&this.focus()}focus(){if(!(this.disabled||this._chipInput?.focused)){if(!this._chips.length||this._chips.first.disabled){if(!this._chipInput)return;Promise.resolve().then(()=>this._chipInput.focus())}else{let e=this._keyManager.activeItem;e?e.focus():this._keyManager.setFirstItemActive()}this.stateChanges.next()}}get describedByIds(){if(this._chipInput)return this._chipInput.describedByIds||[];let e=this._elementRef.nativeElement.getAttribute("aria-describedby");return e?e.split(" "):[]}setDescribedByIds(e){this._ariaDescribedbyIds=e,this._chipInput?this._chipInput.setDescribedByIds(e):e.length?this._elementRef.nativeElement.setAttribute("aria-describedby",e.join(" ")):this._elementRef.nativeElement.removeAttribute("aria-describedby")}writeValue(e){this._value=e}registerOnChange(e){this._onChange=e}registerOnTouched(e){this._onTouched=e}setDisabledState(e){this.disabled=e,this.stateChanges.next()}updateErrorState(){this._errorStateTracker.updateErrorState()}_blur(){this.disabled||setTimeout(()=>{this.focused||(this._propagateChanges(),this._markAsTouched())})}_allowFocusEscape(){this._chipInput?.focused||super._allowFocusEscape()}_handleKeydown(e){let t=e.keyCode,r=this._keyManager.activeItem;if(t===9)this._chipInput?.focused&&Re(e,"shiftKey")&&this._chips.length&&!this._chips.last.disabled?(e.preventDefault(),r?this._keyManager.setActiveItem(r):this._focusLastChip()):super._allowFocusEscape();else if(!this._chipInput?.focused)if((t===38||t===40)&&r){let o=this._chipActions.filter(l=>l._isPrimary===r._isPrimary&&!this._skipPredicate(l)),a=o.indexOf(r),s=e.keyCode===38?-1:1;e.preventDefault(),a>-1&&this._isValidIndex(a+s)&&this._keyManager.setActiveItem(o[a+s])}else super._handleKeydown(e);this.stateChanges.next()}_focusLastChip(){this._chips.length&&this._chips.last.focus()}_propagateChanges(){let e=this._chips.length?this._chips.toArray().map(t=>t.value):[];this._value=e,this.change.emit(new jd(this,e)),this.valueChange.emit(e),this._onChange(e),this._changeDetectorRef.markForCheck()}_markAsTouched(){this._onTouched(),this._changeDetectorRef.markForCheck(),this.stateChanges.next()}static \u0275fac=function(t){return new(t||n)};static \u0275cmp=j({type:n,selectors:[["mat-chip-grid"]],contentQueries:function(t,r,o){if(t&1&&je(o,jw,5),t&2){let a;T(a=I())&&(r._chips=a)}},hostAttrs:[1,"mat-mdc-chip-set","mat-mdc-chip-grid","mdc-evolution-chip-set"],hostVars:10,hostBindings:function(t,r){t&1&&X("focus",function(){return r.focus()})("blur",function(){return r._blur()}),t&2&&(G("role",r.role)("tabindex",r.disabled||r._chips&&r._chips.length===0?-1:r.tabIndex)("aria-disabled",r.disabled.toString())("aria-invalid",r.errorState),B("mat-mdc-chip-list-disabled",r.disabled)("mat-mdc-chip-list-invalid",r.errorState)("mat-mdc-chip-list-required",r.required))},inputs:{disabled:[2,"disabled","disabled",M],placeholder:"placeholder",required:[2,"required","required",M],value:"value",errorStateMatcher:"errorStateMatcher"},outputs:{change:"change",valueChange:"valueChange"},features:[Z([{provide:Ji,useExisting:n}]),$],ngContentSelectors:jg,decls:2,vars:0,consts:[["role","presentation",1,"mdc-evolution-chip-set__chips"]],template:function(t,r){t&1&&(re(),Ne(0,"div",0),U(1),We())},styles:[Bw],encapsulation:2,changeDetection:0})}return n})(),JU=(()=>{class n{_elementRef=d(F);focused=!1;get chipGrid(){return this._chipGrid}set chipGrid(e){e&&(this._chipGrid=e,this._chipGrid.registerInput(this))}_chipGrid;addOnBlur=!1;separatorKeyCodes;chipEnd=new q;placeholder="";id=d(ye).getId("mat-mdc-chip-list-input-");get disabled(){return this._disabled||this._chipGrid&&this._chipGrid.disabled}set disabled(e){this._disabled=e}_disabled=!1;readonly=!1;disabledInteractive;get empty(){return!this.inputElement.value}inputElement;constructor(){let e=d(zg),t=d(jn,{optional:!0});this.inputElement=this._elementRef.nativeElement,this.separatorKeyCodes=e.separatorKeyCodes,this.disabledInteractive=e.inputDisabledInteractive??!1,t&&this.inputElement.classList.add("mat-mdc-form-field-input-control")}ngOnChanges(){this._chipGrid.stateChanges.next()}ngOnDestroy(){this.chipEnd.complete()}_keydown(e){this.empty&&e.keyCode===8?(e.repeat||this._chipGrid._focusLastChip(),e.preventDefault()):this._emitChipEnd(e)}_blur(){this.addOnBlur&&this._emitChipEnd(),this.focused=!1,this._chipGrid.focused||this._chipGrid._blur(),this._chipGrid.stateChanges.next()}_focus(){this.focused=!0,this._chipGrid.stateChanges.next()}_emitChipEnd(e){(!e||this._isSeparatorKey(e)&&!e.repeat)&&(this.chipEnd.emit({input:this.inputElement,value:this.inputElement.value,chipInput:this}),e?.preventDefault())}_onInput(){this._chipGrid.stateChanges.next()}focus(){this.inputElement.focus()}clear(){this.inputElement.value=""}get describedByIds(){return this._elementRef.nativeElement.getAttribute("aria-describedby")?.split(" ")||[]}setDescribedByIds(e){let t=this._elementRef.nativeElement;e.length?t.setAttribute("aria-describedby",e.join(" ")):t.removeAttribute("aria-describedby")}_isSeparatorKey(e){if(!this.separatorKeyCodes)return!1;for(let t of this.separatorKeyCodes){let r,o;typeof t=="number"?(r=t,o=null):(r=t.keyCode,o=t.modifiers);let a=o?.length?Re(e,...o):!Re(e);if(r===e.keyCode&&a)return!0}return!1}_getReadonlyAttribute(){return this.readonly||this.disabled&&this.disabledInteractive?"true":null}static \u0275fac=function(t){return new(t||n)};static \u0275dir=x({type:n,selectors:[["input","matChipInputFor",""]],hostAttrs:[1,"mat-mdc-chip-input","mat-mdc-input-element","mdc-text-field__input","mat-input-element"],hostVars:8,hostBindings:function(t,r){t&1&&X("keydown",function(a){return r._keydown(a)})("blur",function(){return r._blur()})("focus",function(){return r._focus()})("input",function(){return r._onInput()}),t&2&&($e("id",r.id),G("disabled",r.disabled&&!r.disabledInteractive?"":null)("placeholder",r.placeholder||null)("aria-invalid",r._chipGrid&&r._chipGrid.ngControl?r._chipGrid.ngControl.invalid:null)("aria-required",r._chipGrid&&r._chipGrid.required||null)("aria-disabled",r.disabled&&r.disabledInteractive?"true":null)("readonly",r._getReadonlyAttribute())("required",r._chipGrid&&r._chipGrid.required||null))},inputs:{chipGrid:[0,"matChipInputFor","chipGrid"],addOnBlur:[2,"matChipInputAddOnBlur","addOnBlur",M],separatorKeyCodes:[0,"matChipInputSeparatorKeyCodes","separatorKeyCodes"],placeholder:"placeholder",id:"id",disabled:[2,"disabled","disabled",M],readonly:[2,"readonly","readonly",M],disabledInteractive:[2,"matChipInputDisabledInteractive","disabledInteractive",M]},outputs:{chipEnd:"matChipInputTokenEnd"},exportAs:["matChipInput","matChipInputFor"],features:[ke]})}return n})();var Ug=(()=>{class n{static \u0275fac=function(t){return new(t||n)};static \u0275mod=L({type:n});static \u0275inj=N({providers:[nr,{provide:zg,useValue:{separatorKeyCodes:[13]}}],imports:[xi,J]})}return n})();var Hw=["mat-internal-form-field",""],Uw=["*"],Wg=(()=>{class n{labelPosition="after";static \u0275fac=function(t){return new(t||n)};static \u0275cmp=j({type:n,selectors:[["div","mat-internal-form-field",""]],hostAttrs:[1,"mdc-form-field","mat-internal-form-field"],hostVars:2,hostBindings:function(t,r){t&2&&B("mdc-form-field--align-end",r.labelPosition==="before")},inputs:{labelPosition:"labelPosition"},attrs:Hw,ngContentSelectors:Uw,decls:1,vars:0,template:function(t,r){t&1&&(re(),U(0))},styles:[`.mat-internal-form-field {
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  display: inline-flex;
  align-items: center;
  vertical-align: middle;
}
.mat-internal-form-field > label {
  margin-left: 0;
  margin-right: auto;
  padding-left: 4px;
  padding-right: 0;
  order: 0;
}
[dir=rtl] .mat-internal-form-field > label {
  margin-left: auto;
  margin-right: 0;
  padding-left: 0;
  padding-right: 4px;
}

.mdc-form-field--align-end > label {
  margin-left: auto;
  margin-right: 0;
  padding-left: 0;
  padding-right: 4px;
  order: -1;
}
[dir=rtl] .mdc-form-field--align-end .mdc-form-field--align-end label {
  margin-left: 0;
  margin-right: auto;
  padding-left: 4px;
  padding-right: 0;
}
`],encapsulation:2,changeDetection:0})}return n})();var Ww=["input"],qw=["label"],Gw=["*"],Ud={color:"accent",clickAction:"check-indeterminate",disabledInteractive:!1},Qw=new k("mat-checkbox-default-options",{providedIn:"root",factory:()=>Ud}),_t=(function(n){return n[n.Init=0]="Init",n[n.Checked=1]="Checked",n[n.Unchecked=2]="Unchecked",n[n.Indeterminate=3]="Indeterminate",n})(_t||{}),Wd=class{source;checked},$w=(()=>{class n{_elementRef=d(F);_changeDetectorRef=d(_e);_ngZone=d(Y);_animationsDisabled=xe();_options=d(Qw,{optional:!0});focus(){this._inputElement.nativeElement.focus()}_createChangeEvent(e){let t=new Wd;return t.source=this,t.checked=e,t}_getAnimationTargetElement(){return this._inputElement?.nativeElement}_animationClasses={uncheckedToChecked:"mdc-checkbox--anim-unchecked-checked",uncheckedToIndeterminate:"mdc-checkbox--anim-unchecked-indeterminate",checkedToUnchecked:"mdc-checkbox--anim-checked-unchecked",checkedToIndeterminate:"mdc-checkbox--anim-checked-indeterminate",indeterminateToChecked:"mdc-checkbox--anim-indeterminate-checked",indeterminateToUnchecked:"mdc-checkbox--anim-indeterminate-unchecked"};ariaLabel="";ariaLabelledby=null;ariaDescribedby;ariaExpanded;ariaControls;ariaOwns;_uniqueId;id;get inputId(){return`${this.id||this._uniqueId}-input`}required=!1;labelPosition="after";name=null;change=new q;indeterminateChange=new q;value;disableRipple=!1;_inputElement;_labelElement;tabIndex;color;disabledInteractive;_onTouched=()=>{};_currentAnimationClass="";_currentCheckState=_t.Init;_controlValueAccessorChangeFn=()=>{};_validatorChangeFn=()=>{};constructor(){d(Ve).load(At);let e=d(new gn("tabindex"),{optional:!0});this._options=this._options||Ud,this.color=this._options.color||Ud.color,this.tabIndex=e==null?0:parseInt(e)||0,this.id=this._uniqueId=d(ye).getId("mat-mdc-checkbox-"),this.disabledInteractive=this._options?.disabledInteractive??!1}ngOnChanges(e){e.required&&this._validatorChangeFn()}ngAfterViewInit(){this._syncIndeterminate(this.indeterminate)}get checked(){return this._checked}set checked(e){e!=this.checked&&(this._checked=e,this._changeDetectorRef.markForCheck())}_checked=!1;get disabled(){return this._disabled}set disabled(e){e!==this.disabled&&(this._disabled=e,this._changeDetectorRef.markForCheck())}_disabled=!1;get indeterminate(){return this._indeterminate()}set indeterminate(e){let t=e!=this._indeterminate();this._indeterminate.set(e),t&&(e?this._transitionCheckState(_t.Indeterminate):this._transitionCheckState(this.checked?_t.Checked:_t.Unchecked),this.indeterminateChange.emit(e)),this._syncIndeterminate(e)}_indeterminate=Se(!1);_isRippleDisabled(){return this.disableRipple||this.disabled}_onLabelTextChange(){this._changeDetectorRef.detectChanges()}writeValue(e){this.checked=!!e}registerOnChange(e){this._controlValueAccessorChangeFn=e}registerOnTouched(e){this._onTouched=e}setDisabledState(e){this.disabled=e}validate(e){return this.required&&e.value!==!0?{required:!0}:null}registerOnValidatorChange(e){this._validatorChangeFn=e}_transitionCheckState(e){let t=this._currentCheckState,r=this._getAnimationTargetElement();if(!(t===e||!r)&&(this._currentAnimationClass&&r.classList.remove(this._currentAnimationClass),this._currentAnimationClass=this._getAnimationClassForCheckStateTransition(t,e),this._currentCheckState=e,this._currentAnimationClass.length>0)){r.classList.add(this._currentAnimationClass);let o=this._currentAnimationClass;this._ngZone.runOutsideAngular(()=>{setTimeout(()=>{r.classList.remove(o)},1e3)})}}_emitChangeEvent(){this._controlValueAccessorChangeFn(this.checked),this.change.emit(this._createChangeEvent(this.checked)),this._inputElement&&(this._inputElement.nativeElement.checked=this.checked)}toggle(){this.checked=!this.checked,this._controlValueAccessorChangeFn(this.checked)}_handleInputClick(){let e=this._options?.clickAction;!this.disabled&&e!=="noop"?(this.indeterminate&&e!=="check"&&Promise.resolve().then(()=>{this._indeterminate.set(!1),this.indeterminateChange.emit(!1)}),this._checked=!this._checked,this._transitionCheckState(this._checked?_t.Checked:_t.Unchecked),this._emitChangeEvent()):(this.disabled&&this.disabledInteractive||!this.disabled&&e==="noop")&&(this._inputElement.nativeElement.checked=this.checked,this._inputElement.nativeElement.indeterminate=this.indeterminate)}_onInteractionEvent(e){e.stopPropagation()}_onBlur(){Promise.resolve().then(()=>{this._onTouched(),this._changeDetectorRef.markForCheck()})}_getAnimationClassForCheckStateTransition(e,t){if(this._animationsDisabled)return"";switch(e){case _t.Init:if(t===_t.Checked)return this._animationClasses.uncheckedToChecked;if(t==_t.Indeterminate)return this._checked?this._animationClasses.checkedToIndeterminate:this._animationClasses.uncheckedToIndeterminate;break;case _t.Unchecked:return t===_t.Checked?this._animationClasses.uncheckedToChecked:this._animationClasses.uncheckedToIndeterminate;case _t.Checked:return t===_t.Unchecked?this._animationClasses.checkedToUnchecked:this._animationClasses.checkedToIndeterminate;case _t.Indeterminate:return t===_t.Checked?this._animationClasses.indeterminateToChecked:this._animationClasses.indeterminateToUnchecked}return""}_syncIndeterminate(e){let t=this._inputElement;t&&(t.nativeElement.indeterminate=e)}_onInputClick(){this._handleInputClick()}_onTouchTargetClick(){this._handleInputClick(),this.disabled||this._inputElement.nativeElement.focus()}_preventBubblingFromLabel(e){e.target&&this._labelElement.nativeElement.contains(e.target)&&e.stopPropagation()}static \u0275fac=function(t){return new(t||n)};static \u0275cmp=j({type:n,selectors:[["mat-checkbox"]],viewQuery:function(t,r){if(t&1&&De(Ww,5)(qw,5),t&2){let o;T(o=I())&&(r._inputElement=o.first),T(o=I())&&(r._labelElement=o.first)}},hostAttrs:[1,"mat-mdc-checkbox"],hostVars:16,hostBindings:function(t,r){t&2&&($e("id",r.id),G("tabindex",null)("aria-label",null)("aria-labelledby",null),ze(r.color?"mat-"+r.color:"mat-accent"),B("_mat-animation-noopable",r._animationsDisabled)("mdc-checkbox--disabled",r.disabled)("mat-mdc-checkbox-disabled",r.disabled)("mat-mdc-checkbox-checked",r.checked)("mat-mdc-checkbox-disabled-interactive",r.disabledInteractive))},inputs:{ariaLabel:[0,"aria-label","ariaLabel"],ariaLabelledby:[0,"aria-labelledby","ariaLabelledby"],ariaDescribedby:[0,"aria-describedby","ariaDescribedby"],ariaExpanded:[2,"aria-expanded","ariaExpanded",M],ariaControls:[0,"aria-controls","ariaControls"],ariaOwns:[0,"aria-owns","ariaOwns"],id:"id",required:[2,"required","required",M],labelPosition:"labelPosition",name:"name",value:"value",disableRipple:[2,"disableRipple","disableRipple",M],tabIndex:[2,"tabIndex","tabIndex",e=>e==null?void 0:Ke(e)],color:"color",disabledInteractive:[2,"disabledInteractive","disabledInteractive",M],checked:[2,"checked","checked",M],disabled:[2,"disabled","disabled",M],indeterminate:[2,"indeterminate","indeterminate",M]},outputs:{change:"change",indeterminateChange:"indeterminateChange"},exportAs:["matCheckbox"],features:[Z([{provide:Ht,useExisting:rt(()=>n),multi:!0},{provide:Nn,useExisting:n,multi:!0}]),ke],ngContentSelectors:Gw,decls:15,vars:23,consts:[["checkbox",""],["input",""],["label",""],["mat-internal-form-field","",3,"click","labelPosition"],[1,"mdc-checkbox"],["aria-hidden","true",1,"mat-mdc-checkbox-touch-target",3,"click"],["type","checkbox",1,"mdc-checkbox__native-control",3,"blur","click","change","checked","indeterminate","disabled","id","required","tabIndex"],["aria-hidden","true",1,"mdc-checkbox__ripple"],["aria-hidden","true",1,"mdc-checkbox__background"],["focusable","false","viewBox","0 0 24 24",1,"mdc-checkbox__checkmark"],["fill","none","d","M1.73,12.91 8.1,19.28 22.79,4.59",1,"mdc-checkbox__checkmark-path"],[1,"mdc-checkbox__mixedmark"],["mat-ripple","","aria-hidden","true",1,"mat-mdc-checkbox-ripple","mat-focus-indicator",3,"matRippleTrigger","matRippleDisabled","matRippleCentered"],[1,"mdc-label",3,"for"]],template:function(t,r){if(t&1&&(re(),V(0,"div",3),X("click",function(a){return r._preventBubblingFromLabel(a)}),V(1,"div",4,0)(3,"div",5),X("click",function(){return r._onTouchTargetClick()}),H(),V(4,"input",6,1),X("blur",function(){return r._onBlur()})("click",function(){return r._onInputClick()})("change",function(a){return r._onInteractionEvent(a)}),H(),ve(6,"div",7),V(7,"div",8),Jt(),V(8,"svg",9),ve(9,"path",10),H(),fa(),ve(10,"div",11),H(),ve(11,"div",12),H(),V(12,"label",13,2),U(14),H()()),t&2){let o=qt(2);ge("labelPosition",r.labelPosition),z(4),B("mdc-checkbox--selected",r.checked),ge("checked",r.checked)("indeterminate",r.indeterminate)("disabled",r.disabled&&!r.disabledInteractive)("id",r.inputId)("required",r.required)("tabIndex",r.disabled&&!r.disabledInteractive?-1:r.tabIndex),G("aria-label",r.ariaLabel||null)("aria-labelledby",r.ariaLabelledby)("aria-describedby",r.ariaDescribedby)("aria-checked",r.indeterminate?"mixed":null)("aria-controls",r.ariaControls)("aria-disabled",r.disabled&&r.disabledInteractive?!0:null)("aria-expanded",r.ariaExpanded)("aria-owns",r.ariaOwns)("name",r.name)("value",r.value),z(7),ge("matRippleTrigger",o)("matRippleDisabled",r.disableRipple||r.disabled)("matRippleCentered",!0),z(),ge("for",r.inputId)}},dependencies:[cn,Wg],styles:[`.mdc-checkbox {
  display: inline-block;
  position: relative;
  flex: 0 0 18px;
  box-sizing: content-box;
  width: 18px;
  height: 18px;
  line-height: 0;
  white-space: nowrap;
  cursor: pointer;
  vertical-align: bottom;
  padding: calc((var(--mat-checkbox-state-layer-size, 40px) - 18px) / 2);
  margin: calc((var(--mat-checkbox-state-layer-size, 40px) - var(--mat-checkbox-state-layer-size, 40px)) / 2);
}
.mdc-checkbox:hover > .mdc-checkbox__ripple {
  opacity: var(--mat-checkbox-unselected-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity));
  background-color: var(--mat-checkbox-unselected-hover-state-layer-color, var(--mat-sys-on-surface));
}
.mdc-checkbox:hover > .mat-mdc-checkbox-ripple > .mat-ripple-element {
  background-color: var(--mat-checkbox-unselected-hover-state-layer-color, var(--mat-sys-on-surface));
}
.mdc-checkbox .mdc-checkbox__native-control:focus + .mdc-checkbox__ripple {
  opacity: var(--mat-checkbox-unselected-focus-state-layer-opacity, var(--mat-sys-focus-state-layer-opacity));
  background-color: var(--mat-checkbox-unselected-focus-state-layer-color, var(--mat-sys-on-surface));
}
.mdc-checkbox .mdc-checkbox__native-control:focus ~ .mat-mdc-checkbox-ripple .mat-ripple-element {
  background-color: var(--mat-checkbox-unselected-focus-state-layer-color, var(--mat-sys-on-surface));
}
.mdc-checkbox:active > .mdc-checkbox__native-control + .mdc-checkbox__ripple {
  opacity: var(--mat-checkbox-unselected-pressed-state-layer-opacity, var(--mat-sys-pressed-state-layer-opacity));
  background-color: var(--mat-checkbox-unselected-pressed-state-layer-color, var(--mat-sys-primary));
}
.mdc-checkbox:active > .mdc-checkbox__native-control ~ .mat-mdc-checkbox-ripple .mat-ripple-element {
  background-color: var(--mat-checkbox-unselected-pressed-state-layer-color, var(--mat-sys-primary));
}
.mdc-checkbox:hover > .mdc-checkbox__native-control:checked + .mdc-checkbox__ripple {
  opacity: var(--mat-checkbox-selected-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity));
  background-color: var(--mat-checkbox-selected-hover-state-layer-color, var(--mat-sys-primary));
}
.mdc-checkbox:hover > .mdc-checkbox__native-control:checked ~ .mat-mdc-checkbox-ripple .mat-ripple-element {
  background-color: var(--mat-checkbox-selected-hover-state-layer-color, var(--mat-sys-primary));
}
.mdc-checkbox .mdc-checkbox__native-control:focus:checked + .mdc-checkbox__ripple {
  opacity: var(--mat-checkbox-selected-focus-state-layer-opacity, var(--mat-sys-focus-state-layer-opacity));
  background-color: var(--mat-checkbox-selected-focus-state-layer-color, var(--mat-sys-primary));
}
.mdc-checkbox .mdc-checkbox__native-control:focus:checked ~ .mat-mdc-checkbox-ripple .mat-ripple-element {
  background-color: var(--mat-checkbox-selected-focus-state-layer-color, var(--mat-sys-primary));
}
.mdc-checkbox:active > .mdc-checkbox__native-control:checked + .mdc-checkbox__ripple {
  opacity: var(--mat-checkbox-selected-pressed-state-layer-opacity, var(--mat-sys-pressed-state-layer-opacity));
  background-color: var(--mat-checkbox-selected-pressed-state-layer-color, var(--mat-sys-on-surface));
}
.mdc-checkbox:active > .mdc-checkbox__native-control:checked ~ .mat-mdc-checkbox-ripple .mat-ripple-element {
  background-color: var(--mat-checkbox-selected-pressed-state-layer-color, var(--mat-sys-on-surface));
}
.mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox .mdc-checkbox__native-control ~ .mat-mdc-checkbox-ripple .mat-ripple-element,
.mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox .mdc-checkbox__native-control + .mdc-checkbox__ripple {
  background-color: var(--mat-checkbox-unselected-hover-state-layer-color, var(--mat-sys-on-surface));
}
.mdc-checkbox .mdc-checkbox__native-control {
  position: absolute;
  margin: 0;
  padding: 0;
  opacity: 0;
  cursor: inherit;
  z-index: 1;
  width: var(--mat-checkbox-state-layer-size, 40px);
  height: var(--mat-checkbox-state-layer-size, 40px);
  top: calc((var(--mat-checkbox-state-layer-size, 40px) - var(--mat-checkbox-state-layer-size, 40px)) / 2);
  right: calc((var(--mat-checkbox-state-layer-size, 40px) - var(--mat-checkbox-state-layer-size, 40px)) / 2);
  left: calc((var(--mat-checkbox-state-layer-size, 40px) - var(--mat-checkbox-state-layer-size, 40px)) / 2);
}

.mdc-checkbox--disabled {
  cursor: default;
  pointer-events: none;
}

.mdc-checkbox__background {
  display: inline-flex;
  position: absolute;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  width: 18px;
  height: 18px;
  border: 2px solid currentColor;
  border-radius: 2px;
  background-color: transparent;
  pointer-events: none;
  will-change: background-color, border-color;
  transition: background-color 90ms cubic-bezier(0.4, 0, 0.6, 1), border-color 90ms cubic-bezier(0.4, 0, 0.6, 1);
  -webkit-print-color-adjust: exact;
  color-adjust: exact;
  border-color: var(--mat-checkbox-unselected-icon-color, var(--mat-sys-on-surface-variant));
  top: calc((var(--mat-checkbox-state-layer-size, 40px) - 18px) / 2);
  left: calc((var(--mat-checkbox-state-layer-size, 40px) - 18px) / 2);
}

.mdc-checkbox__native-control:enabled:checked ~ .mdc-checkbox__background,
.mdc-checkbox__native-control:enabled:indeterminate ~ .mdc-checkbox__background {
  border-color: var(--mat-checkbox-selected-icon-color, var(--mat-sys-primary));
  background-color: var(--mat-checkbox-selected-icon-color, var(--mat-sys-primary));
}

.mdc-checkbox--disabled .mdc-checkbox__background {
  border-color: var(--mat-checkbox-disabled-unselected-icon-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}
@media (forced-colors: active) {
  .mdc-checkbox--disabled .mdc-checkbox__background {
    border-color: GrayText;
  }
}

.mdc-checkbox__native-control:disabled:checked ~ .mdc-checkbox__background,
.mdc-checkbox__native-control:disabled:indeterminate ~ .mdc-checkbox__background {
  background-color: var(--mat-checkbox-disabled-selected-icon-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
  border-color: transparent;
}
@media (forced-colors: active) {
  .mdc-checkbox__native-control:disabled:checked ~ .mdc-checkbox__background,
  .mdc-checkbox__native-control:disabled:indeterminate ~ .mdc-checkbox__background {
    border-color: GrayText;
  }
}

.mdc-checkbox:hover > .mdc-checkbox__native-control:not(:checked) ~ .mdc-checkbox__background,
.mdc-checkbox:hover > .mdc-checkbox__native-control:not(:indeterminate) ~ .mdc-checkbox__background {
  border-color: var(--mat-checkbox-unselected-hover-icon-color, var(--mat-sys-on-surface));
  background-color: transparent;
}

.mdc-checkbox:hover > .mdc-checkbox__native-control:checked ~ .mdc-checkbox__background,
.mdc-checkbox:hover > .mdc-checkbox__native-control:indeterminate ~ .mdc-checkbox__background {
  border-color: var(--mat-checkbox-selected-hover-icon-color, var(--mat-sys-primary));
  background-color: var(--mat-checkbox-selected-hover-icon-color, var(--mat-sys-primary));
}

.mdc-checkbox__native-control:focus:focus:not(:checked) ~ .mdc-checkbox__background,
.mdc-checkbox__native-control:focus:focus:not(:indeterminate) ~ .mdc-checkbox__background {
  border-color: var(--mat-checkbox-unselected-focus-icon-color, var(--mat-sys-on-surface));
}

.mdc-checkbox__native-control:focus:focus:checked ~ .mdc-checkbox__background,
.mdc-checkbox__native-control:focus:focus:indeterminate ~ .mdc-checkbox__background {
  border-color: var(--mat-checkbox-selected-focus-icon-color, var(--mat-sys-primary));
  background-color: var(--mat-checkbox-selected-focus-icon-color, var(--mat-sys-primary));
}

.mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox:hover > .mdc-checkbox__native-control ~ .mdc-checkbox__background,
.mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox .mdc-checkbox__native-control:focus ~ .mdc-checkbox__background,
.mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox__background {
  border-color: var(--mat-checkbox-disabled-unselected-icon-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}
@media (forced-colors: active) {
  .mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox:hover > .mdc-checkbox__native-control ~ .mdc-checkbox__background,
  .mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox .mdc-checkbox__native-control:focus ~ .mdc-checkbox__background,
  .mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox__background {
    border-color: GrayText;
  }
}
.mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox__native-control:checked ~ .mdc-checkbox__background,
.mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox__native-control:indeterminate ~ .mdc-checkbox__background {
  background-color: var(--mat-checkbox-disabled-selected-icon-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
  border-color: transparent;
}

.mdc-checkbox__checkmark {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  width: 100%;
  opacity: 0;
  transition: opacity 180ms cubic-bezier(0.4, 0, 0.6, 1);
  color: var(--mat-checkbox-selected-checkmark-color, var(--mat-sys-on-primary));
}
@media (forced-colors: active) {
  .mdc-checkbox__checkmark {
    color: CanvasText;
  }
}

.mdc-checkbox--disabled .mdc-checkbox__checkmark, .mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox__checkmark {
  color: var(--mat-checkbox-disabled-selected-checkmark-color, var(--mat-sys-surface));
}
@media (forced-colors: active) {
  .mdc-checkbox--disabled .mdc-checkbox__checkmark, .mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox__checkmark {
    color: GrayText;
  }
}

.mdc-checkbox__checkmark-path {
  transition: stroke-dashoffset 180ms cubic-bezier(0.4, 0, 0.6, 1);
  stroke: currentColor;
  stroke-width: 3.12px;
  stroke-dashoffset: 29.7833385;
  stroke-dasharray: 29.7833385;
}

.mdc-checkbox__mixedmark {
  width: 100%;
  height: 0;
  transform: scaleX(0) rotate(0deg);
  border-width: 1px;
  border-style: solid;
  opacity: 0;
  transition: opacity 90ms cubic-bezier(0.4, 0, 0.6, 1), transform 90ms cubic-bezier(0.4, 0, 0.6, 1);
  border-color: var(--mat-checkbox-selected-checkmark-color, var(--mat-sys-on-primary));
}
@media (forced-colors: active) {
  .mdc-checkbox__mixedmark {
    margin: 0 1px;
  }
}

.mdc-checkbox--disabled .mdc-checkbox__mixedmark, .mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox__mixedmark {
  border-color: var(--mat-checkbox-disabled-selected-checkmark-color, var(--mat-sys-surface));
}
@media (forced-colors: active) {
  .mdc-checkbox--disabled .mdc-checkbox__mixedmark, .mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox__mixedmark {
    border-color: GrayText;
  }
}

.mdc-checkbox--anim-unchecked-checked .mdc-checkbox__background,
.mdc-checkbox--anim-unchecked-indeterminate .mdc-checkbox__background,
.mdc-checkbox--anim-checked-unchecked .mdc-checkbox__background,
.mdc-checkbox--anim-indeterminate-unchecked .mdc-checkbox__background {
  animation-duration: 180ms;
  animation-timing-function: linear;
}

.mdc-checkbox--anim-unchecked-checked .mdc-checkbox__checkmark-path {
  animation: mdc-checkbox-unchecked-checked-checkmark-path 180ms linear;
  transition: none;
}

.mdc-checkbox--anim-unchecked-indeterminate .mdc-checkbox__mixedmark {
  animation: mdc-checkbox-unchecked-indeterminate-mixedmark 90ms linear;
  transition: none;
}

.mdc-checkbox--anim-checked-unchecked .mdc-checkbox__checkmark-path {
  animation: mdc-checkbox-checked-unchecked-checkmark-path 90ms linear;
  transition: none;
}

.mdc-checkbox--anim-checked-indeterminate .mdc-checkbox__checkmark {
  animation: mdc-checkbox-checked-indeterminate-checkmark 90ms linear;
  transition: none;
}
.mdc-checkbox--anim-checked-indeterminate .mdc-checkbox__mixedmark {
  animation: mdc-checkbox-checked-indeterminate-mixedmark 90ms linear;
  transition: none;
}

.mdc-checkbox--anim-indeterminate-checked .mdc-checkbox__checkmark {
  animation: mdc-checkbox-indeterminate-checked-checkmark 500ms linear;
  transition: none;
}
.mdc-checkbox--anim-indeterminate-checked .mdc-checkbox__mixedmark {
  animation: mdc-checkbox-indeterminate-checked-mixedmark 500ms linear;
  transition: none;
}

.mdc-checkbox--anim-indeterminate-unchecked .mdc-checkbox__mixedmark {
  animation: mdc-checkbox-indeterminate-unchecked-mixedmark 300ms linear;
  transition: none;
}

.mdc-checkbox__native-control:checked ~ .mdc-checkbox__background,
.mdc-checkbox__native-control:indeterminate ~ .mdc-checkbox__background {
  transition: border-color 90ms cubic-bezier(0, 0, 0.2, 1), background-color 90ms cubic-bezier(0, 0, 0.2, 1);
}
.mdc-checkbox__native-control:checked ~ .mdc-checkbox__background > .mdc-checkbox__checkmark > .mdc-checkbox__checkmark-path,
.mdc-checkbox__native-control:indeterminate ~ .mdc-checkbox__background > .mdc-checkbox__checkmark > .mdc-checkbox__checkmark-path {
  stroke-dashoffset: 0;
}

.mdc-checkbox__native-control:checked ~ .mdc-checkbox__background > .mdc-checkbox__checkmark {
  transition: opacity 180ms cubic-bezier(0, 0, 0.2, 1), transform 180ms cubic-bezier(0, 0, 0.2, 1);
  opacity: 1;
}
.mdc-checkbox__native-control:checked ~ .mdc-checkbox__background > .mdc-checkbox__mixedmark {
  transform: scaleX(1) rotate(-45deg);
}

.mdc-checkbox__native-control:indeterminate ~ .mdc-checkbox__background > .mdc-checkbox__checkmark {
  transform: rotate(45deg);
  opacity: 0;
  transition: opacity 90ms cubic-bezier(0.4, 0, 0.6, 1), transform 90ms cubic-bezier(0.4, 0, 0.6, 1);
}
.mdc-checkbox__native-control:indeterminate ~ .mdc-checkbox__background > .mdc-checkbox__mixedmark {
  transform: scaleX(1) rotate(0deg);
  opacity: 1;
}

@keyframes mdc-checkbox-unchecked-checked-checkmark-path {
  0%, 50% {
    stroke-dashoffset: 29.7833385;
  }
  50% {
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  100% {
    stroke-dashoffset: 0;
  }
}
@keyframes mdc-checkbox-unchecked-indeterminate-mixedmark {
  0%, 68.2% {
    transform: scaleX(0);
  }
  68.2% {
    animation-timing-function: cubic-bezier(0, 0, 0, 1);
  }
  100% {
    transform: scaleX(1);
  }
}
@keyframes mdc-checkbox-checked-unchecked-checkmark-path {
  from {
    animation-timing-function: cubic-bezier(0.4, 0, 1, 1);
    opacity: 1;
    stroke-dashoffset: 0;
  }
  to {
    opacity: 0;
    stroke-dashoffset: -29.7833385;
  }
}
@keyframes mdc-checkbox-checked-indeterminate-checkmark {
  from {
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    transform: rotate(0deg);
    opacity: 1;
  }
  to {
    transform: rotate(45deg);
    opacity: 0;
  }
}
@keyframes mdc-checkbox-indeterminate-checked-checkmark {
  from {
    animation-timing-function: cubic-bezier(0.14, 0, 0, 1);
    transform: rotate(45deg);
    opacity: 0;
  }
  to {
    transform: rotate(360deg);
    opacity: 1;
  }
}
@keyframes mdc-checkbox-checked-indeterminate-mixedmark {
  from {
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    transform: rotate(-45deg);
    opacity: 0;
  }
  to {
    transform: rotate(0deg);
    opacity: 1;
  }
}
@keyframes mdc-checkbox-indeterminate-checked-mixedmark {
  from {
    animation-timing-function: cubic-bezier(0.14, 0, 0, 1);
    transform: rotate(0deg);
    opacity: 1;
  }
  to {
    transform: rotate(315deg);
    opacity: 0;
  }
}
@keyframes mdc-checkbox-indeterminate-unchecked-mixedmark {
  0% {
    animation-timing-function: linear;
    transform: scaleX(1);
    opacity: 1;
  }
  32.8%, 100% {
    transform: scaleX(0);
    opacity: 0;
  }
}
.mat-mdc-checkbox {
  display: inline-block;
  position: relative;
  -webkit-tap-highlight-color: transparent;
}
.mat-mdc-checkbox._mat-animation-noopable > .mat-internal-form-field > .mdc-checkbox > .mat-mdc-checkbox-touch-target,
.mat-mdc-checkbox._mat-animation-noopable > .mat-internal-form-field > .mdc-checkbox > .mdc-checkbox__native-control,
.mat-mdc-checkbox._mat-animation-noopable > .mat-internal-form-field > .mdc-checkbox > .mdc-checkbox__ripple,
.mat-mdc-checkbox._mat-animation-noopable > .mat-internal-form-field > .mdc-checkbox > .mat-mdc-checkbox-ripple::before,
.mat-mdc-checkbox._mat-animation-noopable > .mat-internal-form-field > .mdc-checkbox > .mdc-checkbox__background,
.mat-mdc-checkbox._mat-animation-noopable > .mat-internal-form-field > .mdc-checkbox > .mdc-checkbox__background > .mdc-checkbox__checkmark,
.mat-mdc-checkbox._mat-animation-noopable > .mat-internal-form-field > .mdc-checkbox > .mdc-checkbox__background > .mdc-checkbox__checkmark > .mdc-checkbox__checkmark-path,
.mat-mdc-checkbox._mat-animation-noopable > .mat-internal-form-field > .mdc-checkbox > .mdc-checkbox__background > .mdc-checkbox__mixedmark {
  transition: none !important;
  animation: none !important;
}
.mat-mdc-checkbox label {
  cursor: pointer;
}
.mat-mdc-checkbox .mat-internal-form-field {
  color: var(--mat-checkbox-label-text-color, var(--mat-sys-on-surface));
  font-family: var(--mat-checkbox-label-text-font, var(--mat-sys-body-medium-font));
  line-height: var(--mat-checkbox-label-text-line-height, var(--mat-sys-body-medium-line-height));
  font-size: var(--mat-checkbox-label-text-size, var(--mat-sys-body-medium-size));
  letter-spacing: var(--mat-checkbox-label-text-tracking, var(--mat-sys-body-medium-tracking));
  font-weight: var(--mat-checkbox-label-text-weight, var(--mat-sys-body-medium-weight));
}
.mat-mdc-checkbox.mat-mdc-checkbox-disabled.mat-mdc-checkbox-disabled-interactive {
  pointer-events: auto;
}
.mat-mdc-checkbox.mat-mdc-checkbox-disabled.mat-mdc-checkbox-disabled-interactive input {
  cursor: default;
}
.mat-mdc-checkbox.mat-mdc-checkbox-disabled label {
  cursor: default;
  color: var(--mat-checkbox-disabled-label-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}
@media (forced-colors: active) {
  .mat-mdc-checkbox.mat-mdc-checkbox-disabled label {
    color: GrayText;
  }
}
.mat-mdc-checkbox label:empty {
  display: none;
}
.mat-mdc-checkbox .mdc-checkbox__ripple {
  opacity: 0;
}

.mat-mdc-checkbox .mat-mdc-checkbox-ripple,
.mdc-checkbox__ripple {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  border-radius: 50%;
  pointer-events: none;
}
.mat-mdc-checkbox .mat-mdc-checkbox-ripple:not(:empty),
.mdc-checkbox__ripple:not(:empty) {
  transform: translateZ(0);
}

.mat-mdc-checkbox-ripple .mat-ripple-element {
  opacity: 0.1;
}

.mat-mdc-checkbox-touch-target {
  position: absolute;
  top: 50%;
  left: 50%;
  height: var(--mat-checkbox-touch-target-size, 48px);
  width: var(--mat-checkbox-touch-target-size, 48px);
  transform: translate(-50%, -50%);
  display: var(--mat-checkbox-touch-target-display, block);
}

.mat-mdc-checkbox .mat-mdc-checkbox-ripple::before {
  border-radius: 50%;
}

.mdc-checkbox__native-control:focus-visible ~ .mat-focus-indicator::before {
  content: "";
}
`],encapsulation:2,changeDetection:0})}return n})(),qg=(()=>{class n{static \u0275fac=function(t){return new(t||n)};static \u0275mod=L({type:n});static \u0275inj=N({imports:[$w,J]})}return n})();var xW=(()=>{class n{get vertical(){return this._vertical}set vertical(e){this._vertical=Kt(e)}_vertical=!1;get inset(){return this._inset}set inset(e){this._inset=Kt(e)}_inset=!1;static \u0275fac=function(t){return new(t||n)};static \u0275cmp=j({type:n,selectors:[["mat-divider"]],hostAttrs:["role","separator",1,"mat-divider"],hostVars:7,hostBindings:function(t,r){t&2&&(G("aria-orientation",r.vertical?"vertical":"horizontal"),B("mat-divider-vertical",r.vertical)("mat-divider-horizontal",!r.vertical)("mat-divider-inset",r.inset))},inputs:{vertical:"vertical",inset:"inset"},decls:0,vars:0,template:function(t,r){},styles:[`.mat-divider {
  display: block;
  margin: 0;
  border-top-style: solid;
  border-top-color: var(--mat-divider-color, var(--mat-sys-outline-variant));
  border-top-width: var(--mat-divider-width, 1px);
}
.mat-divider.mat-divider-vertical {
  border-top: 0;
  border-right-style: solid;
  border-right-color: var(--mat-divider-color, var(--mat-sys-outline-variant));
  border-right-width: var(--mat-divider-width, 1px);
}
.mat-divider.mat-divider-inset {
  margin-left: 80px;
}
[dir=rtl] .mat-divider.mat-divider-inset {
  margin-left: auto;
  margin-right: 80px;
}
`],encapsulation:2,changeDetection:0})}return n})(),Gg=(()=>{class n{static \u0275fac=function(t){return new(t||n)};static \u0275mod=L({type:n});static \u0275inj=N({imports:[J]})}return n})();var Qg=(()=>{class n{static \u0275fac=function(t){return new(t||n)};static \u0275mod=L({type:n});static \u0275inj=N({})}return n})();var $g=(()=>{class n{static \u0275fac=function(t){return new(t||n)};static \u0275mod=L({type:n});static \u0275inj=N({imports:[Qg,Un,J]})}return n})();var qd=(()=>{class n{static \u0275fac=function(t){return new(t||n)};static \u0275mod=L({type:n});static \u0275inj=N({imports:[J]})}return n})();var Kw=["*"];var Yw=new k("MAT_GRID_LIST"),qW=(()=>{class n{_element=d(F);_gridList=d(Yw,{optional:!0});_rowspan=1;_colspan=1;constructor(){}get rowspan(){return this._rowspan}set rowspan(e){this._rowspan=Math.round(It(e))}get colspan(){return this._colspan}set colspan(e){this._colspan=Math.round(It(e))}_setStyle(e,t){this._element.nativeElement.style[e]=t}static \u0275fac=function(t){return new(t||n)};static \u0275cmp=j({type:n,selectors:[["mat-grid-tile"]],hostAttrs:[1,"mat-grid-tile"],hostVars:2,hostBindings:function(t,r){t&2&&G("rowspan",r.rowspan)("colspan",r.colspan)},inputs:{rowspan:"rowspan",colspan:"colspan"},exportAs:["matGridTile"],ngContentSelectors:Kw,decls:2,vars:0,consts:[[1,"mat-grid-tile-content"]],template:function(t,r){t&1&&(re(),Ne(0,"div",0),U(1),We())},styles:[`.mat-grid-list {
  display: block;
  position: relative;
}

.mat-grid-tile {
  display: block;
  position: absolute;
  overflow: hidden;
}
.mat-grid-tile .mat-grid-tile-header,
.mat-grid-tile .mat-grid-tile-footer {
  display: flex;
  align-items: center;
  height: 48px;
  color: #fff;
  background: rgba(0, 0, 0, 0.38);
  overflow: hidden;
  padding: 0 16px;
  position: absolute;
  left: 0;
  right: 0;
}
.mat-grid-tile .mat-grid-tile-header > *,
.mat-grid-tile .mat-grid-tile-footer > * {
  margin: 0;
  padding: 0;
  font-weight: normal;
  font-size: inherit;
}
.mat-grid-tile .mat-grid-tile-header.mat-2-line,
.mat-grid-tile .mat-grid-tile-footer.mat-2-line {
  height: 68px;
}
.mat-grid-tile .mat-grid-list-text {
  display: flex;
  flex-direction: column;
  flex: auto;
  box-sizing: border-box;
  overflow: hidden;
}
.mat-grid-tile .mat-grid-list-text > * {
  margin: 0;
  padding: 0;
  font-weight: normal;
  font-size: inherit;
}
.mat-grid-tile .mat-grid-list-text:empty {
  display: none;
}
.mat-grid-tile .mat-grid-tile-header {
  top: 0;
}
.mat-grid-tile .mat-grid-tile-footer {
  bottom: 0;
}
.mat-grid-tile .mat-grid-avatar {
  padding-right: 16px;
}
[dir=rtl] .mat-grid-tile .mat-grid-avatar {
  padding-right: 0;
  padding-left: 16px;
}
.mat-grid-tile .mat-grid-avatar:empty {
  display: none;
}

.mat-grid-tile-header {
  font-size: var(--mat-grid-list-tile-header-primary-text-size, var(--mat-sys-body-large));
}
.mat-grid-tile-header .mat-line {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  display: block;
  box-sizing: border-box;
}
.mat-grid-tile-header .mat-line:nth-child(n+2) {
  font-size: var(--mat-grid-list-tile-header-secondary-text-size, var(--mat-sys-body-medium));
}

.mat-grid-tile-footer {
  font-size: var(--mat-grid-list-tile-footer-primary-text-size, var(--mat-sys-body-large));
}
.mat-grid-tile-footer .mat-line {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  display: block;
  box-sizing: border-box;
}
.mat-grid-tile-footer .mat-line:nth-child(n+2) {
  font-size: var(--mat-grid-list-tile-footer-secondary-text-size, var(--mat-sys-body-medium));
}

.mat-grid-tile-content {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
  padding: 0;
  margin: 0;
}
`],encapsulation:2,changeDetection:0})}return n})();var Kg=(()=>{class n{static \u0275fac=function(t){return new(t||n)};static \u0275mod=L({type:n});static \u0275inj=N({imports:[qd,J,qd]})}return n})();var Xw=["mat-menu-item",""],Zw=[[["mat-icon"],["","matMenuItemIcon",""]],"*"],Jw=["mat-icon, [matMenuItemIcon]","*"];function eC(n,i){n&1&&(Jt(),V(0,"svg",2),ve(1,"polygon",3),H())}var tC=["*"];function nC(n,i){if(n&1){let e=ti();Ne(0,"div",0),va("click",function(){Et(e);let r=ce();return Mt(r.closed.emit("click"))})("animationstart",function(r){Et(e);let o=ce();return Mt(o._onAnimationStart(r.animationName))})("animationend",function(r){Et(e);let o=ce();return Mt(o._onAnimationDone(r.animationName))})("animationcancel",function(r){Et(e);let o=ce();return Mt(o._onAnimationDone(r.animationName))}),Ne(1,"div",1),U(2),We()()}if(n&2){let e=ce();ze(e._classList),B("mat-menu-panel-animations-disabled",e._animationsDisabled)("mat-menu-panel-exit-animation",e._panelAnimationState==="void")("mat-menu-panel-animating",e._isAnimating()),$e("id",e.panelId),G("aria-label",e.ariaLabel||null)("aria-labelledby",e.ariaLabelledby||null)("aria-describedby",e.ariaDescribedby||null)}}var $d=new k("MAT_MENU_PANEL"),Qd=(()=>{class n{_elementRef=d(F);_document=d(de);_focusMonitor=d(Dt);_parentMenu=d($d,{optional:!0});_changeDetectorRef=d(_e);role="menuitem";disabled=!1;disableRipple=!1;_hovered=new P;_focused=new P;_highlighted=!1;_triggersSubmenu=!1;constructor(){d(Ve).load(At),this._parentMenu?.addItem?.(this)}focus(e,t){this._focusMonitor&&e?this._focusMonitor.focusVia(this._getHostElement(),e,t):this._getHostElement().focus(t),this._focused.next(this)}ngAfterViewInit(){this._focusMonitor&&this._focusMonitor.monitor(this._elementRef,!1)}ngOnDestroy(){this._focusMonitor&&this._focusMonitor.stopMonitoring(this._elementRef),this._parentMenu&&this._parentMenu.removeItem&&this._parentMenu.removeItem(this),this._hovered.complete(),this._focused.complete()}_getTabIndex(){return this.disabled?"-1":"0"}_getHostElement(){return this._elementRef.nativeElement}_checkDisabled(e){this.disabled&&(e.preventDefault(),e.stopPropagation())}_handleMouseEnter(){this._hovered.next(this)}getLabel(){let e=this._elementRef.nativeElement.cloneNode(!0),t=e.querySelectorAll("mat-icon, .material-icons");for(let r=0;r<t.length;r++)t[r].remove();return e.textContent?.trim()||""}_setHighlighted(e){this._highlighted=e,this._changeDetectorRef.markForCheck()}_setTriggersSubmenu(e){this._triggersSubmenu=e,this._changeDetectorRef.markForCheck()}_hasFocus(){return this._document&&this._document.activeElement===this._getHostElement()}static \u0275fac=function(t){return new(t||n)};static \u0275cmp=j({type:n,selectors:[["","mat-menu-item",""]],hostAttrs:[1,"mat-mdc-menu-item","mat-focus-indicator"],hostVars:8,hostBindings:function(t,r){t&1&&X("click",function(a){return r._checkDisabled(a)})("mouseenter",function(){return r._handleMouseEnter()}),t&2&&(G("role",r.role)("tabindex",r._getTabIndex())("aria-disabled",r.disabled)("disabled",r.disabled||null),B("mat-mdc-menu-item-highlighted",r._highlighted)("mat-mdc-menu-item-submenu-trigger",r._triggersSubmenu))},inputs:{role:"role",disabled:[2,"disabled","disabled",M],disableRipple:[2,"disableRipple","disableRipple",M]},exportAs:["matMenuItem"],attrs:Xw,ngContentSelectors:Jw,decls:5,vars:3,consts:[[1,"mat-mdc-menu-item-text"],["matRipple","",1,"mat-mdc-menu-ripple",3,"matRippleDisabled","matRippleTrigger"],["viewBox","0 0 5 10","focusable","false","aria-hidden","true",1,"mat-mdc-menu-submenu-icon"],["points","0,0 5,5 0,10"]],template:function(t,r){t&1&&(re(Zw),U(0),V(1,"span",0),U(2,1),H(),ve(3,"div",1),ae(4,eC,2,0,":svg:svg",2)),t&2&&(z(3),ge("matRippleDisabled",r.disableRipple||r.disabled)("matRippleTrigger",r._getHostElement()),z(),se(r._triggersSubmenu?4:-1))},dependencies:[cn],encapsulation:2,changeDetection:0})}return n})();var iC=new k("MatMenuContent");var rC=new k("mat-menu-default-options",{providedIn:"root",factory:()=>({overlapTrigger:!1,xPosition:"after",yPosition:"below",backdropClass:"cdk-overlay-transparent-backdrop"})}),Gd="_mat-menu-enter",Zs="_mat-menu-exit",Js=(()=>{class n{_elementRef=d(F);_changeDetectorRef=d(_e);_injector=d(ie);_keyManager;_xPosition;_yPosition;_firstItemFocusRef;_exitFallbackTimeout;_animationsDisabled=xe();_allItems;_directDescendantItems=new Dn;_classList={};_panelAnimationState="void";_animationDone=new P;_isAnimating=Se(!1);parentMenu;direction;overlayPanelClass;backdropClass;ariaLabel;ariaLabelledby;ariaDescribedby;get xPosition(){return this._xPosition}set xPosition(e){this._xPosition=e,this.setPositionClasses()}get yPosition(){return this._yPosition}set yPosition(e){this._yPosition=e,this.setPositionClasses()}templateRef;items;lazyContent;overlapTrigger=!1;hasBackdrop;set panelClass(e){let t=this._previousPanelClass,r=f({},this._classList);t&&t.length&&t.split(" ").forEach(o=>{r[o]=!1}),this._previousPanelClass=e,e&&e.length&&(e.split(" ").forEach(o=>{r[o]=!0}),this._elementRef.nativeElement.className=""),this._classList=r}_previousPanelClass;get classList(){return this.panelClass}set classList(e){this.panelClass=e}closed=new q;close=this.closed;panelId=d(ye).getId("mat-menu-panel-");constructor(){let e=d(rC);this.overlayPanelClass=e.overlayPanelClass||"",this._xPosition=e.xPosition,this._yPosition=e.yPosition,this.backdropClass=e.backdropClass,this.overlapTrigger=e.overlapTrigger,this.hasBackdrop=e.hasBackdrop}ngOnInit(){this.setPositionClasses()}ngAfterContentInit(){this._updateDirectDescendants(),this._keyManager=new Bn(this._directDescendantItems).withWrap().withTypeAhead().withHomeAndEnd(),this._keyManager.tabOut.subscribe(()=>this.closed.emit("tab")),this._directDescendantItems.changes.pipe(Me(this._directDescendantItems),nt(e=>Ue(...e.map(t=>t._focused)))).subscribe(e=>this._keyManager.updateActiveItem(e)),this._directDescendantItems.changes.subscribe(e=>{let t=this._keyManager;if(this._panelAnimationState==="enter"&&t.activeItem?._hasFocus()){let r=e.toArray(),o=Math.max(0,Math.min(r.length-1,t.activeItemIndex||0));r[o]&&!r[o].disabled?t.setActiveItem(o):t.setNextItemActive()}})}ngOnDestroy(){this._keyManager?.destroy(),this._directDescendantItems.destroy(),this.closed.complete(),this._firstItemFocusRef?.destroy(),clearTimeout(this._exitFallbackTimeout)}_hovered(){return this._directDescendantItems.changes.pipe(Me(this._directDescendantItems),nt(t=>Ue(...t.map(r=>r._hovered))))}addItem(e){}removeItem(e){}_handleKeydown(e){let t=e.keyCode,r=this._keyManager;switch(t){case 27:Re(e)||(e.preventDefault(),this.closed.emit("keydown"));break;case 37:this.parentMenu&&this.direction==="ltr"&&this.closed.emit("keydown");break;case 39:this.parentMenu&&this.direction==="rtl"&&this.closed.emit("keydown");break;default:(t===38||t===40)&&r.setFocusOrigin("keyboard"),r.onKeydown(e);return}}focusFirstItem(e="program"){this._firstItemFocusRef?.destroy(),this._firstItemFocusRef=Ie(()=>{let t=this._resolvePanel();if(!t||!t.contains(document.activeElement)){let r=this._keyManager;r.setFocusOrigin(e).setFirstItemActive(),!r.activeItem&&t&&t.focus()}},{injector:this._injector})}resetActiveItem(){this._keyManager.setActiveItem(-1)}setElevation(e){}setPositionClasses(e=this.xPosition,t=this.yPosition){this._classList=S(f({},this._classList),{"mat-menu-before":e==="before","mat-menu-after":e==="after","mat-menu-above":t==="above","mat-menu-below":t==="below"}),this._changeDetectorRef.markForCheck()}_onAnimationDone(e){let t=e===Zs;(t||e===Gd)&&(t&&(clearTimeout(this._exitFallbackTimeout),this._exitFallbackTimeout=void 0),this._animationDone.next(t?"void":"enter"),this._isAnimating.set(!1))}_onAnimationStart(e){(e===Gd||e===Zs)&&this._isAnimating.set(!0)}_setIsOpen(e){if(this._panelAnimationState=e?"enter":"void",e){if(this._keyManager.activeItemIndex===0){let t=this._resolvePanel();t&&(t.scrollTop=0)}}else this._animationsDisabled||(this._exitFallbackTimeout=setTimeout(()=>this._onAnimationDone(Zs),200));this._animationsDisabled&&setTimeout(()=>{this._onAnimationDone(e?Gd:Zs)}),this._changeDetectorRef.markForCheck()}_updateDirectDescendants(){this._allItems.changes.pipe(Me(this._allItems)).subscribe(e=>{this._directDescendantItems.reset(e.filter(t=>t._parentMenu===this)),this._directDescendantItems.notifyOnChanges()})}_resolvePanel(){let e=null;return this._directDescendantItems.length&&(e=this._directDescendantItems.first._getHostElement().closest('[role="menu"]')),e}static \u0275fac=function(t){return new(t||n)};static \u0275cmp=j({type:n,selectors:[["mat-menu"]],contentQueries:function(t,r,o){if(t&1&&je(o,iC,5)(o,Qd,5)(o,Qd,4),t&2){let a;T(a=I())&&(r.lazyContent=a.first),T(a=I())&&(r._allItems=a),T(a=I())&&(r.items=a)}},viewQuery:function(t,r){if(t&1&&De(Fe,5),t&2){let o;T(o=I())&&(r.templateRef=o.first)}},hostVars:3,hostBindings:function(t,r){t&2&&G("aria-label",null)("aria-labelledby",null)("aria-describedby",null)},inputs:{backdropClass:"backdropClass",ariaLabel:[0,"aria-label","ariaLabel"],ariaLabelledby:[0,"aria-labelledby","ariaLabelledby"],ariaDescribedby:[0,"aria-describedby","ariaDescribedby"],xPosition:"xPosition",yPosition:"yPosition",overlapTrigger:[2,"overlapTrigger","overlapTrigger",M],hasBackdrop:[2,"hasBackdrop","hasBackdrop",e=>e==null?null:M(e)],panelClass:[0,"class","panelClass"],classList:"classList"},outputs:{closed:"closed",close:"close"},exportAs:["matMenu"],features:[Z([{provide:$d,useExisting:n}])],ngContentSelectors:tC,decls:1,vars:0,consts:[["tabindex","-1","role","menu",1,"mat-mdc-menu-panel",3,"click","animationstart","animationend","animationcancel","id"],[1,"mat-mdc-menu-content"]],template:function(t,r){t&1&&(re(),sr(0,nC,3,12,"ng-template"))},styles:[`mat-menu {
  display: none;
}

.mat-mdc-menu-content {
  margin: 0;
  padding: 8px 0;
  outline: 0;
}
.mat-mdc-menu-content,
.mat-mdc-menu-content .mat-mdc-menu-item .mat-mdc-menu-item-text {
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  flex: 1;
  white-space: normal;
  font-family: var(--mat-menu-item-label-text-font, var(--mat-sys-label-large-font));
  line-height: var(--mat-menu-item-label-text-line-height, var(--mat-sys-label-large-line-height));
  font-size: var(--mat-menu-item-label-text-size, var(--mat-sys-label-large-size));
  letter-spacing: var(--mat-menu-item-label-text-tracking, var(--mat-sys-label-large-tracking));
  font-weight: var(--mat-menu-item-label-text-weight, var(--mat-sys-label-large-weight));
}

@keyframes _mat-menu-enter {
  from {
    opacity: 0;
    transform: scale(0.8);
  }
  to {
    opacity: 1;
    transform: none;
  }
}
@keyframes _mat-menu-exit {
  from {
    opacity: 1;
  }
  to {
    opacity: 0;
  }
}
.mat-mdc-menu-panel {
  min-width: 112px;
  max-width: 280px;
  overflow: auto;
  box-sizing: border-box;
  outline: 0;
  animation: _mat-menu-enter 120ms cubic-bezier(0, 0, 0.2, 1);
  border-radius: var(--mat-menu-container-shape, var(--mat-sys-corner-extra-small));
  background-color: var(--mat-menu-container-color, var(--mat-sys-surface-container));
  box-shadow: var(--mat-menu-container-elevation-shadow, 0px 3px 1px -2px rgba(0, 0, 0, 0.2), 0px 2px 2px 0px rgba(0, 0, 0, 0.14), 0px 1px 5px 0px rgba(0, 0, 0, 0.12));
  will-change: transform, opacity;
}
.mat-mdc-menu-panel.mat-menu-panel-exit-animation {
  animation: _mat-menu-exit 100ms 25ms linear forwards;
}
.mat-mdc-menu-panel.mat-menu-panel-animations-disabled {
  animation: none;
}
.mat-mdc-menu-panel.mat-menu-panel-animating {
  pointer-events: none;
}
.mat-mdc-menu-panel.mat-menu-panel-animating:has(.mat-mdc-menu-content:empty) {
  display: none;
}
@media (forced-colors: active) {
  .mat-mdc-menu-panel {
    outline: solid 1px;
  }
}
.mat-mdc-menu-panel .mat-divider {
  border-top-color: var(--mat-menu-divider-color, var(--mat-sys-surface-variant));
  margin-bottom: var(--mat-menu-divider-bottom-spacing, 8px);
  margin-top: var(--mat-menu-divider-top-spacing, 8px);
}

.mat-mdc-menu-item {
  display: flex;
  position: relative;
  align-items: center;
  justify-content: flex-start;
  overflow: hidden;
  padding: 0;
  cursor: pointer;
  width: 100%;
  text-align: left;
  box-sizing: border-box;
  color: inherit;
  font-size: inherit;
  background: none;
  text-decoration: none;
  margin: 0;
  min-height: 48px;
  padding-left: var(--mat-menu-item-leading-spacing, 12px);
  padding-right: var(--mat-menu-item-trailing-spacing, 12px);
  -webkit-user-select: none;
  user-select: none;
  cursor: pointer;
  outline: none;
  border: none;
  -webkit-tap-highlight-color: transparent;
}
.mat-mdc-menu-item::-moz-focus-inner {
  border: 0;
}
[dir=rtl] .mat-mdc-menu-item {
  padding-left: var(--mat-menu-item-trailing-spacing, 12px);
  padding-right: var(--mat-menu-item-leading-spacing, 12px);
}
.mat-mdc-menu-item:has(.material-icons, mat-icon, [matButtonIcon]) {
  padding-left: var(--mat-menu-item-with-icon-leading-spacing, 12px);
  padding-right: var(--mat-menu-item-with-icon-trailing-spacing, 12px);
}
[dir=rtl] .mat-mdc-menu-item:has(.material-icons, mat-icon, [matButtonIcon]) {
  padding-left: var(--mat-menu-item-with-icon-trailing-spacing, 12px);
  padding-right: var(--mat-menu-item-with-icon-leading-spacing, 12px);
}
.mat-mdc-menu-item, .mat-mdc-menu-item:visited, .mat-mdc-menu-item:link {
  color: var(--mat-menu-item-label-text-color, var(--mat-sys-on-surface));
}
.mat-mdc-menu-item .mat-icon-no-color,
.mat-mdc-menu-item .mat-mdc-menu-submenu-icon {
  color: var(--mat-menu-item-icon-color, var(--mat-sys-on-surface-variant));
}
.mat-mdc-menu-item[disabled] {
  cursor: default;
  opacity: 0.38;
}
.mat-mdc-menu-item[disabled]::after {
  display: block;
  position: absolute;
  content: "";
  top: 0;
  left: 0;
  bottom: 0;
  right: 0;
}
.mat-mdc-menu-item:focus {
  outline: 0;
}
.mat-mdc-menu-item .mat-icon {
  flex-shrink: 0;
  margin-right: var(--mat-menu-item-spacing, 12px);
  height: var(--mat-menu-item-icon-size, 24px);
  width: var(--mat-menu-item-icon-size, 24px);
}
[dir=rtl] .mat-mdc-menu-item {
  text-align: right;
}
[dir=rtl] .mat-mdc-menu-item .mat-icon {
  margin-right: 0;
  margin-left: var(--mat-menu-item-spacing, 12px);
}
.mat-mdc-menu-item:not([disabled]):hover {
  background-color: var(--mat-menu-item-hover-state-layer-color, color-mix(in srgb, var(--mat-sys-on-surface) calc(var(--mat-sys-hover-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-menu-item:not([disabled]).cdk-program-focused, .mat-mdc-menu-item:not([disabled]).cdk-keyboard-focused, .mat-mdc-menu-item:not([disabled]).mat-mdc-menu-item-highlighted {
  background-color: var(--mat-menu-item-focus-state-layer-color, color-mix(in srgb, var(--mat-sys-on-surface) calc(var(--mat-sys-focus-state-layer-opacity) * 100%), transparent));
}
@media (forced-colors: active) {
  .mat-mdc-menu-item {
    margin-top: 1px;
  }
}

.mat-mdc-menu-submenu-icon {
  width: var(--mat-menu-item-icon-size, 24px);
  height: 10px;
  fill: currentColor;
  padding-left: var(--mat-menu-item-spacing, 12px);
}
[dir=rtl] .mat-mdc-menu-submenu-icon {
  padding-right: var(--mat-menu-item-spacing, 12px);
  padding-left: 0;
}
[dir=rtl] .mat-mdc-menu-submenu-icon polygon {
  transform: scaleX(-1);
  transform-origin: center;
}
@media (forced-colors: active) {
  .mat-mdc-menu-submenu-icon {
    fill: CanvasText;
  }
}

.mat-mdc-menu-item .mat-mdc-menu-ripple {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
}
`],encapsulation:2,changeDetection:0})}return n})(),oC=new k("mat-menu-scroll-strategy",{providedIn:"root",factory:()=>{let n=d(ie);return()=>mn(n)}});var Yr=new WeakMap,aC=(()=>{class n{_canHaveBackdrop;_element=d(F);_viewContainerRef=d(Qe);_menuItemInstance=d(Qd,{optional:!0,self:!0});_dir=d(Oe,{optional:!0});_focusMonitor=d(Dt);_ngZone=d(Y);_injector=d(ie);_scrollStrategy=d(oC);_changeDetectorRef=d(_e);_animationsDisabled=xe();_portal;_overlayRef=null;_menuOpen=!1;_closingActionsSubscription=Te.EMPTY;_menuCloseSubscription=Te.EMPTY;_pendingRemoval;_parentMaterialMenu;_parentInnerPadding;_openedBy=void 0;get _menu(){return this._menuInternal}set _menu(e){e!==this._menuInternal&&(this._menuInternal=e,this._menuCloseSubscription.unsubscribe(),e&&(this._parentMaterialMenu,this._menuCloseSubscription=e.close.subscribe(t=>{this._destroyMenu(t),(t==="click"||t==="tab")&&this._parentMaterialMenu&&this._parentMaterialMenu.closed.emit(t)})),this._menuItemInstance?._setTriggersSubmenu(this._triggersSubmenu()))}_menuInternal=null;constructor(e){this._canHaveBackdrop=e;let t=d($d,{optional:!0});this._parentMaterialMenu=t instanceof Js?t:void 0}ngOnDestroy(){this._menu&&this._ownsMenu(this._menu)&&Yr.delete(this._menu),this._pendingRemoval?.unsubscribe(),this._menuCloseSubscription.unsubscribe(),this._closingActionsSubscription.unsubscribe(),this._overlayRef&&(this._overlayRef.dispose(),this._overlayRef=null)}get menuOpen(){return this._menuOpen}get dir(){return this._dir&&this._dir.value==="rtl"?"rtl":"ltr"}_triggersSubmenu(){return!!(this._menuItemInstance&&this._parentMaterialMenu&&this._menu)}_closeMenu(){this._menu?.close.emit()}_openMenu(e){if(this._triggerIsAriaDisabled())return;let t=this._menu;if(this._menuOpen||!t)return;this._pendingRemoval?.unsubscribe();let r=Yr.get(t);Yr.set(t,this),r&&r!==this&&r._closeMenu();let o=this._createOverlay(t),a=o.getConfig(),s=a.positionStrategy;this._setPosition(t,s),this._canHaveBackdrop?a.hasBackdrop=t.hasBackdrop==null?!this._triggersSubmenu():t.hasBackdrop:a.hasBackdrop=t.hasBackdrop??!1,o.hasAttached()||(o.attach(this._getPortal(t)),t.lazyContent?.attach(this.menuData)),this._closingActionsSubscription=this._menuClosingActions().subscribe(()=>this._closeMenu()),t.parentMenu=this._triggersSubmenu()?this._parentMaterialMenu:void 0,t.direction=this.dir,e&&t.focusFirstItem(this._openedBy||"program"),this._setIsMenuOpen(!0),t instanceof Js&&(t._setIsOpen(!0),t._directDescendantItems.changes.pipe(te(t.close)).subscribe(()=>{s.withLockedPosition(!1).reapplyLastPosition(),s.withLockedPosition(!0)}))}focus(e,t){this._focusMonitor&&e?this._focusMonitor.focusVia(this._element,e,t):this._element.nativeElement.focus(t)}_destroyMenu(e){let t=this._overlayRef,r=this._menu;!t||!this.menuOpen||(this._closingActionsSubscription.unsubscribe(),this._pendingRemoval?.unsubscribe(),r instanceof Js&&this._ownsMenu(r)?(this._pendingRemoval=r._animationDone.pipe(at(1)).subscribe(()=>{t.detach(),Yr.has(r)||r.lazyContent?.detach()}),r._setIsOpen(!1)):(t.detach(),r?.lazyContent?.detach()),r&&this._ownsMenu(r)&&Yr.delete(r),this.restoreFocus&&(e==="keydown"||!this._openedBy||!this._triggersSubmenu())&&this.focus(this._openedBy),this._openedBy=void 0,this._setIsMenuOpen(!1))}_setIsMenuOpen(e){e!==this._menuOpen&&(this._menuOpen=e,this._menuOpen?this.menuOpened.emit():this.menuClosed.emit(),this._triggersSubmenu()&&this._menuItemInstance._setHighlighted(e),this._changeDetectorRef.markForCheck())}_createOverlay(e){if(!this._overlayRef){let t=this._getOverlayConfig(e);this._subscribeToPositions(e,t.positionStrategy),this._overlayRef=un(this._injector,t),this._overlayRef.keydownEvents().subscribe(r=>{this._menu instanceof Js&&this._menu._handleKeydown(r)})}return this._overlayRef}_getOverlayConfig(e){return new dn({positionStrategy:Wn(this._injector,this._getOverlayOrigin()).withLockedPosition().withGrowAfterOpen().withTransformOriginOn(".mat-menu-panel, .mat-mdc-menu-panel"),backdropClass:e.backdropClass||"cdk-overlay-transparent-backdrop",panelClass:e.overlayPanelClass,scrollStrategy:this._scrollStrategy(),direction:this._dir||"ltr",disableAnimations:this._animationsDisabled})}_subscribeToPositions(e,t){e.setPositionClasses&&t.positionChanges.subscribe(r=>{this._ngZone.run(()=>{let o=r.connectionPair.overlayX==="start"?"after":"before",a=r.connectionPair.overlayY==="top"?"below":"above";e.setPositionClasses(o,a)})})}_setPosition(e,t){let[r,o]=e.xPosition==="before"?["end","start"]:["start","end"],[a,s]=e.yPosition==="above"?["bottom","top"]:["top","bottom"],[l,c]=[a,s],[m,u]=[r,o],h=0;if(this._triggersSubmenu()){if(u=r=e.xPosition==="before"?"start":"end",o=m=r==="end"?"start":"end",this._parentMaterialMenu){if(this._parentInnerPadding==null){let p=this._parentMaterialMenu.items.first;this._parentInnerPadding=p?p._getHostElement().offsetTop:0}h=a==="bottom"?this._parentInnerPadding:-this._parentInnerPadding}}else e.overlapTrigger||(l=a==="top"?"bottom":"top",c=s==="top"?"bottom":"top");t.withPositions([{originX:r,originY:l,overlayX:m,overlayY:a,offsetY:h},{originX:o,originY:l,overlayX:u,overlayY:a,offsetY:h},{originX:r,originY:c,overlayX:m,overlayY:s,offsetY:-h},{originX:o,originY:c,overlayX:u,overlayY:s,offsetY:-h}])}_menuClosingActions(){let e=this._getOutsideClickStream(this._overlayRef),t=this._overlayRef.detachments(),r=this._parentMaterialMenu?this._parentMaterialMenu.closed:we(),o=this._parentMaterialMenu?this._parentMaterialMenu._hovered().pipe(Ce(a=>this._menuOpen&&a!==this._menuItemInstance)):we();return Ue(e,r,o,t)}_getPortal(e){return(!this._portal||this._portal.templateRef!==e.templateRef)&&(this._portal=new St(e.templateRef,this._viewContainerRef)),this._portal}_ownsMenu(e){return Yr.get(e)===this}_triggerIsAriaDisabled(){return M(this._element.nativeElement.getAttribute("aria-disabled"))}static \u0275fac=function(t){_m()};static \u0275dir=x({type:n})}return n})(),b3=(()=>{class n extends aC{_cleanupTouchstart;_hoverSubscription=Te.EMPTY;get _deprecatedMatMenuTriggerFor(){return this.menu}set _deprecatedMatMenuTriggerFor(e){this.menu=e}get menu(){return this._menu}set menu(e){this._menu=e}menuData;restoreFocus=!0;menuOpened=new q;onMenuOpen=this.menuOpened;menuClosed=new q;onMenuClose=this.menuClosed;constructor(){super(!0);let e=d(be);this._cleanupTouchstart=e.listen(this._element.nativeElement,"touchstart",t=>{Gi(t)||(this._openedBy="touch")},{passive:!0})}triggersSubmenu(){return super._triggersSubmenu()}toggleMenu(){return this.menuOpen?this.closeMenu():this.openMenu()}openMenu(){this._openMenu(!0)}closeMenu(){this._closeMenu()}updatePosition(){this._overlayRef?.updatePosition()}ngAfterContentInit(){this._handleHover()}ngOnDestroy(){super.ngOnDestroy(),this._cleanupTouchstart(),this._hoverSubscription.unsubscribe()}_getOverlayOrigin(){return this._element}_getOutsideClickStream(e){return e.backdropClick()}_handleMousedown(e){qi(e)||(this._openedBy=e.button===0?"mouse":void 0,this.triggersSubmenu()&&e.preventDefault())}_handleKeydown(e){let t=e.keyCode;(t===13||t===32)&&(this._openedBy="keyboard"),this.triggersSubmenu()&&(t===39&&this.dir==="ltr"||t===37&&this.dir==="rtl")&&(this._openedBy="keyboard",this.openMenu())}_handleClick(e){this.triggersSubmenu()?(e.stopPropagation(),this.openMenu()):this.toggleMenu()}_handleHover(){this.triggersSubmenu()&&this._parentMaterialMenu&&(this._hoverSubscription=this._parentMaterialMenu._hovered().subscribe(e=>{e===this._menuItemInstance&&!e.disabled&&this._parentMaterialMenu?._panelAnimationState!=="void"&&(this._openedBy="mouse",this._openMenu(!1))}))}static \u0275fac=function(t){return new(t||n)};static \u0275dir=x({type:n,selectors:[["","mat-menu-trigger-for",""],["","matMenuTriggerFor",""]],hostAttrs:[1,"mat-mdc-menu-trigger"],hostVars:3,hostBindings:function(t,r){t&1&&X("click",function(a){return r._handleClick(a)})("mousedown",function(a){return r._handleMousedown(a)})("keydown",function(a){return r._handleKeydown(a)}),t&2&&G("aria-haspopup",r.menu?"menu":null)("aria-expanded",r.menuOpen)("aria-controls",r.menuOpen?r.menu==null?null:r.menu.panelId:null)},inputs:{_deprecatedMatMenuTriggerFor:[0,"mat-menu-trigger-for","_deprecatedMatMenuTriggerFor"],menu:[0,"matMenuTriggerFor","menu"],menuData:[0,"matMenuTriggerData","menuData"],restoreFocus:[0,"matMenuTriggerRestoreFocus","restoreFocus"]},outputs:{menuOpened:"menuOpened",onMenuOpen:"onMenuOpen",menuClosed:"menuClosed",onMenuClose:"onMenuClose"},exportAs:["matMenuTrigger"],features:[$]})}return n})();var Yg=(()=>{class n{static \u0275fac=function(t){return new(t||n)};static \u0275mod=L({type:n});static \u0275inj=N({imports:[xi,Ut,J,Rt]})}return n})();var Xg=(()=>{class n{static \u0275fac=function(t){return new(t||n)};static \u0275mod=L({type:n});static \u0275inj=N({imports:[J]})}return n})();var sC=["trigger"],lC=["panel"],cC=[[["mat-select-trigger"]],"*"],dC=["mat-select-trigger","*"];function mC(n,i){if(n&1&&(V(0,"span",4),Lt(1),H()),n&2){let e=ce();z(),Sn(e.placeholder)}}function uC(n,i){n&1&&U(0)}function hC(n,i){if(n&1&&(V(0,"span",11),Lt(1),H()),n&2){let e=ce(2);z(),Sn(e.triggerValue)}}function pC(n,i){if(n&1&&(V(0,"span",5),ae(1,uC,1,0)(2,hC,2,1,"span",11),H()),n&2){let e=ce();z(),se(e.customTrigger?1:2)}}function fC(n,i){if(n&1){let e=ti();V(0,"div",12,1),X("keydown",function(r){Et(e);let o=ce();return Mt(o._handleKeydown(r))}),U(2,1),H()}if(n&2){let e=ce();ze(e.panelClass),B("mat-select-panel-animations-enabled",!e._animationsDisabled)("mat-primary",(e._parentFormField==null?null:e._parentFormField.color)==="primary")("mat-accent",(e._parentFormField==null?null:e._parentFormField.color)==="accent")("mat-warn",(e._parentFormField==null?null:e._parentFormField.color)==="warn")("mat-undefined",!(e._parentFormField!=null&&e._parentFormField.color)),G("id",e.id+"-panel")("aria-multiselectable",e.multiple)("aria-label",e.ariaLabel||null)("aria-labelledby",e._getPanelAriaLabelledby())}}var gC=new k("mat-select-scroll-strategy",{providedIn:"root",factory:()=>{let n=d(ie);return()=>mn(n)}}),_C=new k("MAT_SELECT_CONFIG"),bC=new k("MatSelectTrigger"),Kd=class{source;value;constructor(i,e){this.source=i,this.value=e}},X3=(()=>{class n{_viewportRuler=d(gt);_changeDetectorRef=d(_e);_elementRef=d(F);_dir=d(Oe,{optional:!0});_idGenerator=d(ye);_renderer=d(be);_parentFormField=d(jn,{optional:!0});ngControl=d(Ct,{self:!0,optional:!0});_liveAnnouncer=d(ld);_defaultOptions=d(_C,{optional:!0});_animationsDisabled=xe();_popoverLocation;_initialized=new P;_cleanupDetach;options;optionGroups;customTrigger;_positions=[{originX:"start",originY:"bottom",overlayX:"start",overlayY:"top"},{originX:"end",originY:"bottom",overlayX:"end",overlayY:"top"},{originX:"start",originY:"top",overlayX:"start",overlayY:"bottom",panelClass:"mat-mdc-select-panel-above"},{originX:"end",originY:"top",overlayX:"end",overlayY:"bottom",panelClass:"mat-mdc-select-panel-above"}];_scrollOptionIntoView(e){let t=this.options.toArray()[e];if(t){let r=this.panel.nativeElement,o=Ys(e,this.options,this.optionGroups),a=t._getHostElement();e===0&&o===1?r.scrollTop=0:r.scrollTop=Xs(a.offsetTop,a.offsetHeight,r.scrollTop,r.offsetHeight)}}_positioningSettled(){this._scrollOptionIntoView(this._keyManager.activeItemIndex||0)}_getChangeEvent(e){return new Kd(this,e)}_scrollStrategyFactory=d(gC);_panelOpen=!1;_compareWith=(e,t)=>e===t;_uid=this._idGenerator.getId("mat-select-");_triggerAriaLabelledBy=null;_previousControl;_destroy=new P;_errorStateTracker;stateChanges=new P;disableAutomaticLabeling=!0;userAriaDescribedBy;_selectionModel;_keyManager;_preferredOverlayOrigin;_overlayWidth;_onChange=()=>{};_onTouched=()=>{};_valueId=this._idGenerator.getId("mat-select-value-");_scrollStrategy;_overlayPanelClass=this._defaultOptions?.overlayPanelClass||"";get focused(){return this._focused||this._panelOpen}_focused=!1;controlType="mat-select";trigger;panel;_overlayDir;panelClass;disabled=!1;get disableRipple(){return this._disableRipple()}set disableRipple(e){this._disableRipple.set(e)}_disableRipple=Se(!1);tabIndex=0;get hideSingleSelectionIndicator(){return this._hideSingleSelectionIndicator}set hideSingleSelectionIndicator(e){this._hideSingleSelectionIndicator=e,this._syncParentProperties()}_hideSingleSelectionIndicator=this._defaultOptions?.hideSingleSelectionIndicator??!1;get placeholder(){return this._placeholder}set placeholder(e){this._placeholder=e,this.stateChanges.next()}_placeholder;get required(){return this._required??this.ngControl?.control?.hasValidator(gi.required)??!1}set required(e){this._required=e,this.stateChanges.next()}_required;get multiple(){return this._multiple}set multiple(e){this._selectionModel,this._multiple=e}_multiple=!1;disableOptionCentering=this._defaultOptions?.disableOptionCentering??!1;get compareWith(){return this._compareWith}set compareWith(e){this._compareWith=e,this._selectionModel&&this._initializeSelection()}get value(){return this._value}set value(e){this._assignValue(e)&&this._onChange(e)}_value;ariaLabel="";ariaLabelledby;get errorStateMatcher(){return this._errorStateTracker.matcher}set errorStateMatcher(e){this._errorStateTracker.matcher=e}typeaheadDebounceInterval;sortComparator;get id(){return this._id}set id(e){this._id=e||this._uid,this.stateChanges.next()}_id;get errorState(){return this._errorStateTracker.errorState}set errorState(e){this._errorStateTracker.errorState=e}panelWidth=this._defaultOptions&&typeof this._defaultOptions.panelWidth<"u"?this._defaultOptions.panelWidth:"auto";canSelectNullableOptions=this._defaultOptions?.canSelectNullableOptions??!1;optionSelectionChanges=Qn(()=>{let e=this.options;return e?e.changes.pipe(Me(e),nt(()=>Ue(...e.map(t=>t.onSelectionChange)))):this._initialized.pipe(nt(()=>this.optionSelectionChanges))});openedChange=new q;_openedStream=this.openedChange.pipe(Ce(e=>e),ne(()=>{}));_closedStream=this.openedChange.pipe(Ce(e=>!e),ne(()=>{}));selectionChange=new q;valueChange=new q;constructor(){let e=d(nr),t=d(Ui,{optional:!0}),r=d(Wi,{optional:!0}),o=d(new gn("tabindex"),{optional:!0}),a=d(ia,{optional:!0});this.ngControl&&(this.ngControl.valueAccessor=this),this._defaultOptions?.typeaheadDebounceInterval!=null&&(this.typeaheadDebounceInterval=this._defaultOptions.typeaheadDebounceInterval),this._errorStateTracker=new ki(e,this.ngControl,r,t,this.stateChanges),this._scrollStrategy=this._scrollStrategyFactory(),this.tabIndex=o==null?0:parseInt(o)||0,this._popoverLocation=a?.usePopover===!1?null:"inline",this.id=this.id}ngOnInit(){this._selectionModel=new Ho(this.multiple),this.stateChanges.next(),this._viewportRuler.change().pipe(te(this._destroy)).subscribe(()=>{this.panelOpen&&(this._overlayWidth=this._getOverlayWidth(this._preferredOverlayOrigin),this._changeDetectorRef.detectChanges())})}ngAfterContentInit(){this._initialized.next(),this._initialized.complete(),this._initKeyManager(),this._selectionModel.changed.pipe(te(this._destroy)).subscribe(e=>{e.added.forEach(t=>t.select()),e.removed.forEach(t=>t.deselect())}),this.options.changes.pipe(Me(null),te(this._destroy)).subscribe(()=>{this._resetOptions(),this._initializeSelection()})}ngDoCheck(){let e=this._getTriggerAriaLabelledby(),t=this.ngControl;if(e!==this._triggerAriaLabelledBy){let r=this._elementRef.nativeElement;this._triggerAriaLabelledBy=e,e?r.setAttribute("aria-labelledby",e):r.removeAttribute("aria-labelledby")}t&&(this._previousControl!==t.control&&(this._previousControl!==void 0&&t.disabled!==null&&t.disabled!==this.disabled&&(this.disabled=t.disabled),this._previousControl=t.control),this.updateErrorState())}ngOnChanges(e){(e.disabled||e.userAriaDescribedBy)&&this.stateChanges.next(),e.typeaheadDebounceInterval&&this._keyManager&&this._keyManager.withTypeAhead(this.typeaheadDebounceInterval),e.panelClass&&this.panelClass instanceof Set&&(this.panelClass=Array.from(this.panelClass))}ngOnDestroy(){this._cleanupDetach?.(),this._keyManager?.destroy(),this._destroy.next(),this._destroy.complete(),this.stateChanges.complete(),this._clearFromModal()}toggle(){this.panelOpen?this.close():this.open()}open(){this._canOpen()&&(this._parentFormField&&(this._preferredOverlayOrigin=this._parentFormField.getConnectedOverlayOrigin()),this._cleanupDetach?.(),this._overlayWidth=this._getOverlayWidth(this._preferredOverlayOrigin),this._applyModalPanelOwnership(),this._panelOpen=!0,this._overlayDir.positionChange.pipe(at(1)).subscribe(()=>{this._changeDetectorRef.detectChanges(),this._positioningSettled()}),this._overlayDir.attachOverlay(),this._keyManager.withHorizontalOrientation(null),this._highlightCorrectOption(),this._changeDetectorRef.markForCheck(),this.stateChanges.next(),Promise.resolve().then(()=>this.openedChange.emit(!0)))}_trackedModal=null;_applyModalPanelOwnership(){let e=this._elementRef.nativeElement.closest('body > .cdk-overlay-container [aria-modal="true"]');if(!e)return;let t=`${this.id}-panel`;this._trackedModal&&yi(this._trackedModal,"aria-owns",t),Vr(e,"aria-owns",t),this._trackedModal=e}_clearFromModal(){if(!this._trackedModal)return;let e=`${this.id}-panel`;yi(this._trackedModal,"aria-owns",e),this._trackedModal=null}close(){this._panelOpen&&(this._panelOpen=!1,this._exitAndDetach(),this._keyManager.withHorizontalOrientation(this._isRtl()?"rtl":"ltr"),this._changeDetectorRef.markForCheck(),this._onTouched(),this.stateChanges.next(),Promise.resolve().then(()=>this.openedChange.emit(!1)))}_exitAndDetach(){if(this._animationsDisabled||!this.panel){this._detachOverlay();return}this._cleanupDetach?.(),this._cleanupDetach=()=>{t(),clearTimeout(r),this._cleanupDetach=void 0};let e=this.panel.nativeElement,t=this._renderer.listen(e,"animationend",o=>{o.animationName==="_mat-select-exit"&&(this._cleanupDetach?.(),this._detachOverlay())}),r=setTimeout(()=>{this._cleanupDetach?.(),this._detachOverlay()},200);e.classList.add("mat-select-panel-exit")}_detachOverlay(){this._overlayDir.detachOverlay(),this._changeDetectorRef.markForCheck()}writeValue(e){this._assignValue(e)}registerOnChange(e){this._onChange=e}registerOnTouched(e){this._onTouched=e}setDisabledState(e){this.disabled=e,this._changeDetectorRef.markForCheck(),this.stateChanges.next()}get panelOpen(){return this._panelOpen}get selected(){return this.multiple?this._selectionModel?.selected||[]:this._selectionModel?.selected[0]}get triggerValue(){if(this.empty)return"";if(this._multiple){let e=this._selectionModel.selected.map(t=>t.viewValue);return this._isRtl()&&e.reverse(),e.join(", ")}return this._selectionModel.selected[0].viewValue}updateErrorState(){this._errorStateTracker.updateErrorState()}_isRtl(){return this._dir?this._dir.value==="rtl":!1}_handleKeydown(e){this.disabled||(this.panelOpen?this._handleOpenKeydown(e):this._handleClosedKeydown(e))}_handleClosedKeydown(e){let t=e.keyCode,r=t===40||t===38||t===37||t===39,o=t===13||t===32,a=this._keyManager;if(!a.isTyping()&&o&&!Re(e)||(this.multiple||e.altKey)&&r)e.preventDefault(),this.open();else if(!this.multiple){let s=this.selected;a.onKeydown(e);let l=this.selected;l&&s!==l&&this._liveAnnouncer.announce(l.viewValue,1e4)}}_handleOpenKeydown(e){let t=this._keyManager,r=e.keyCode,o=r===40||r===38,a=t.isTyping();if(o&&e.altKey)e.preventDefault(),this.close();else if(!a&&(r===13||r===32)&&t.activeItem&&!Re(e))e.preventDefault(),t.activeItem._selectViaInteraction();else if(!a&&this._multiple&&r===65&&e.ctrlKey){e.preventDefault();let s=this.options.some(l=>!l.disabled&&!l.selected);this.options.forEach(l=>{l.disabled||(s?l.select():l.deselect())})}else{let s=t.activeItemIndex;t.onKeydown(e),this._multiple&&o&&e.shiftKey&&t.activeItem&&t.activeItemIndex!==s&&t.activeItem._selectViaInteraction()}}_handleOverlayKeydown(e){e.keyCode===27&&!Re(e)&&(e.preventDefault(),this.close())}_onFocus(){this.disabled||(this._focused=!0,this.stateChanges.next())}_onBlur(){this._focused=!1,this._keyManager?.cancelTypeahead(),!this.disabled&&!this.panelOpen&&(this._onTouched(),this._changeDetectorRef.markForCheck(),this.stateChanges.next())}get empty(){return!this._selectionModel||this._selectionModel.isEmpty()}_initializeSelection(){Promise.resolve().then(()=>{this.ngControl&&(this._value=this.ngControl.value),this._setSelectionByValue(this._value),this.stateChanges.next()})}_setSelectionByValue(e){if(this.options.forEach(t=>t.setInactiveStyles()),this._selectionModel.clear(),this.multiple&&e)Array.isArray(e),e.forEach(t=>this._selectOptionByValue(t)),this._sortValues();else{let t=this._selectOptionByValue(e);t?this._keyManager.updateActiveItem(t):this.panelOpen||this._keyManager.updateActiveItem(-1)}this._changeDetectorRef.markForCheck()}_selectOptionByValue(e){let t=this.options.find(r=>{if(this._selectionModel.isSelected(r))return!1;try{return(r.value!=null||this.canSelectNullableOptions)&&this._compareWith(r.value,e)}catch(o){return!1}});return t&&this._selectionModel.select(t),t}_assignValue(e){return e!==this._value||this._multiple&&Array.isArray(e)?(this.options&&this._setSelectionByValue(e),this._value=e,!0):!1}_skipPredicate=e=>this.panelOpen?!1:e.disabled;_getOverlayWidth(e){return this.panelWidth==="auto"?(e instanceof Wr?e.elementRef:e||this._elementRef).nativeElement.getBoundingClientRect().width:this.panelWidth===null?"":this.panelWidth}_syncParentProperties(){if(this.options)for(let e of this.options)e._changeDetectorRef.markForCheck()}_initKeyManager(){this._keyManager=new Yi(this.options).withTypeAhead(this.typeaheadDebounceInterval).withVerticalOrientation().withHorizontalOrientation(this._isRtl()?"rtl":"ltr").withHomeAndEnd().withPageUpDown().withAllowedModifierKeys(["shiftKey"]).skipPredicate(this._skipPredicate),this._keyManager.tabOut.subscribe(()=>{this.panelOpen&&(!this.multiple&&this._keyManager.activeItem&&this._keyManager.activeItem._selectViaInteraction(),this.focus(),this.close())}),this._keyManager.change.subscribe(()=>{this._panelOpen&&this.panel?this._scrollOptionIntoView(this._keyManager.activeItemIndex||0):!this._panelOpen&&!this.multiple&&this._keyManager.activeItem&&this._keyManager.activeItem._selectViaInteraction()})}_resetOptions(){let e=Ue(this.options.changes,this._destroy);this.optionSelectionChanges.pipe(te(e)).subscribe(t=>{this._onSelect(t.source,t.isUserInput),t.isUserInput&&!this.multiple&&this._panelOpen&&(this.close(),this.focus())}),Ue(...this.options.map(t=>t._stateChanges)).pipe(te(e)).subscribe(()=>{this._changeDetectorRef.detectChanges(),this.stateChanges.next()})}_onSelect(e,t){let r=this._selectionModel.isSelected(e);!this.canSelectNullableOptions&&e.value==null&&!this._multiple?(e.deselect(),this._selectionModel.clear(),this.value!=null&&this._propagateChanges(e.value)):(r!==e.selected&&(e.selected?this._selectionModel.select(e):this._selectionModel.deselect(e)),t&&this._keyManager.setActiveItem(e),this.multiple&&(this._sortValues(),t&&this.focus())),r!==this._selectionModel.isSelected(e)&&this._propagateChanges(),this.stateChanges.next()}_sortValues(){if(this.multiple){let e=this.options.toArray();this._selectionModel.sort((t,r)=>this.sortComparator?this.sortComparator(t,r,e):e.indexOf(t)-e.indexOf(r)),this.stateChanges.next()}}_propagateChanges(e){let t;this.multiple?t=this.selected.map(r=>r.value):t=this.selected?this.selected.value:e,this._value=t,this.valueChange.emit(t),this._onChange(t),this.selectionChange.emit(this._getChangeEvent(t)),this._changeDetectorRef.markForCheck()}_highlightCorrectOption(){if(this._keyManager)if(this.empty){let e=-1;for(let t=0;t<this.options.length;t++)if(!this.options.get(t).disabled){e=t;break}this._keyManager.setActiveItem(e)}else this._keyManager.setActiveItem(this._selectionModel.selected[0])}_canOpen(){return!this._panelOpen&&!this.disabled&&this.options?.length>0&&!!this._overlayDir}focus(e){this._elementRef.nativeElement.focus(e)}_getPanelAriaLabelledby(){if(this.ariaLabel)return null;let e=this._parentFormField?.getLabelId()||null,t=e?e+" ":"";return this.ariaLabelledby?t+this.ariaLabelledby:e}_getAriaActiveDescendant(){return this.panelOpen&&this._keyManager&&this._keyManager.activeItem?this._keyManager.activeItem.id:null}_getTriggerAriaLabelledby(){if(this.ariaLabel)return null;let e=this._parentFormField?.getLabelId()||"";return this.ariaLabelledby&&(e+=" "+this.ariaLabelledby),e||(e=this._valueId),e}get describedByIds(){return this._elementRef.nativeElement.getAttribute("aria-describedby")?.split(" ")||[]}setDescribedByIds(e){let t=this._elementRef.nativeElement;e.length?t.setAttribute("aria-describedby",e.join(" ")):t.removeAttribute("aria-describedby")}onContainerClick(e){let t=ot(e);t&&(t.tagName==="MAT-OPTION"||t.classList.contains("cdk-overlay-backdrop")||t.closest(".mat-mdc-select-panel"))||(this.focus(),this.open())}get shouldLabelFloat(){return this.panelOpen||!this.empty||this.focused&&!!this.placeholder}static \u0275fac=function(t){return new(t||n)};static \u0275cmp=j({type:n,selectors:[["mat-select"]],contentQueries:function(t,r,o){if(t&1&&je(o,bC,5)(o,$r,5)(o,la,5),t&2){let a;T(a=I())&&(r.customTrigger=a.first),T(a=I())&&(r.options=a),T(a=I())&&(r.optionGroups=a)}},viewQuery:function(t,r){if(t&1&&De(sC,5)(lC,5)(qs,5),t&2){let o;T(o=I())&&(r.trigger=o.first),T(o=I())&&(r.panel=o.first),T(o=I())&&(r._overlayDir=o.first)}},hostAttrs:["role","combobox","aria-haspopup","listbox",1,"mat-mdc-select"],hostVars:21,hostBindings:function(t,r){t&1&&X("keydown",function(a){return r._handleKeydown(a)})("focus",function(){return r._onFocus()})("blur",function(){return r._onBlur()}),t&2&&(G("id",r.id)("tabindex",r.disabled?-1:r.tabIndex)("aria-controls",r.panelOpen?r.id+"-panel":null)("aria-expanded",r.panelOpen)("aria-label",r.ariaLabel||null)("aria-required",r.required.toString())("aria-disabled",r.disabled.toString())("aria-invalid",r.errorState)("aria-activedescendant",r._getAriaActiveDescendant()),B("mat-mdc-select-disabled",r.disabled)("mat-mdc-select-invalid",r.errorState)("mat-mdc-select-required",r.required)("mat-mdc-select-empty",r.empty)("mat-mdc-select-multiple",r.multiple)("mat-select-open",r.panelOpen))},inputs:{userAriaDescribedBy:[0,"aria-describedby","userAriaDescribedBy"],panelClass:"panelClass",disabled:[2,"disabled","disabled",M],disableRipple:[2,"disableRipple","disableRipple",M],tabIndex:[2,"tabIndex","tabIndex",e=>e==null?0:Ke(e)],hideSingleSelectionIndicator:[2,"hideSingleSelectionIndicator","hideSingleSelectionIndicator",M],placeholder:"placeholder",required:[2,"required","required",M],multiple:[2,"multiple","multiple",M],disableOptionCentering:[2,"disableOptionCentering","disableOptionCentering",M],compareWith:"compareWith",value:"value",ariaLabel:[0,"aria-label","ariaLabel"],ariaLabelledby:[0,"aria-labelledby","ariaLabelledby"],errorStateMatcher:"errorStateMatcher",typeaheadDebounceInterval:[2,"typeaheadDebounceInterval","typeaheadDebounceInterval",Ke],sortComparator:"sortComparator",id:"id",panelWidth:"panelWidth",canSelectNullableOptions:[2,"canSelectNullableOptions","canSelectNullableOptions",M]},outputs:{openedChange:"openedChange",_openedStream:"opened",_closedStream:"closed",selectionChange:"selectionChange",valueChange:"valueChange"},exportAs:["matSelect"],features:[Z([{provide:Ji,useExisting:n},{provide:sa,useExisting:n}]),ke],ngContentSelectors:dC,decls:11,vars:10,consts:[["fallbackOverlayOrigin","cdkOverlayOrigin","trigger",""],["panel",""],["cdk-overlay-origin","",1,"mat-mdc-select-trigger",3,"click"],[1,"mat-mdc-select-value"],[1,"mat-mdc-select-placeholder","mat-mdc-select-min-line"],[1,"mat-mdc-select-value-text"],[1,"mat-mdc-select-arrow-wrapper"],[1,"mat-mdc-select-arrow"],["viewBox","0 0 24 24","width","24px","height","24px","focusable","false","aria-hidden","true"],["d","M7 10l5 5 5-5z"],["cdk-connected-overlay","","cdkConnectedOverlayHasBackdrop","","cdkConnectedOverlayBackdropClass","cdk-overlay-transparent-backdrop",3,"detach","backdropClick","overlayKeydown","cdkConnectedOverlayDisableClose","cdkConnectedOverlayPanelClass","cdkConnectedOverlayScrollStrategy","cdkConnectedOverlayOrigin","cdkConnectedOverlayPositions","cdkConnectedOverlayWidth","cdkConnectedOverlayFlexibleDimensions","cdkConnectedOverlayUsePopover"],[1,"mat-mdc-select-min-line"],["role","listbox","tabindex","-1",1,"mat-mdc-select-panel","mdc-menu-surface","mdc-menu-surface--open",3,"keydown"]],template:function(t,r){if(t&1&&(re(cC),V(0,"div",2,0),X("click",function(){return r.open()}),V(3,"div",3),ae(4,mC,2,1,"span",4)(5,pC,3,1,"span",5),H(),V(6,"div",6)(7,"div",7),Jt(),V(8,"svg",8),ve(9,"path",9),H()()()(),lt(10,fC,3,16,"ng-template",10),X("detach",function(){return r.close()})("backdropClick",function(){return r.close()})("overlayKeydown",function(a){return r._handleOverlayKeydown(a)})),t&2){let o=qt(1);z(3),G("id",r._valueId),z(),se(r.empty?4:5),z(6),ge("cdkConnectedOverlayDisableClose",!0)("cdkConnectedOverlayPanelClass",r._overlayPanelClass)("cdkConnectedOverlayScrollStrategy",r._scrollStrategy)("cdkConnectedOverlayOrigin",r._preferredOverlayOrigin||o)("cdkConnectedOverlayPositions",r._positions)("cdkConnectedOverlayWidth",r._overlayWidth)("cdkConnectedOverlayFlexibleDimensions",!0)("cdkConnectedOverlayUsePopover",r._popoverLocation)}},dependencies:[Wr,qs],styles:[`@keyframes _mat-select-enter {
  from {
    opacity: 0;
    transform: scaleY(0.8);
  }
  to {
    opacity: 1;
    transform: none;
  }
}
@keyframes _mat-select-exit {
  from {
    opacity: 1;
  }
  to {
    opacity: 0;
  }
}
.mat-mdc-select {
  display: inline-block;
  width: 100%;
  outline: none;
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  color: var(--mat-select-enabled-trigger-text-color, var(--mat-sys-on-surface));
  font-family: var(--mat-select-trigger-text-font, var(--mat-sys-body-large-font));
  line-height: var(--mat-select-trigger-text-line-height, var(--mat-sys-body-large-line-height));
  font-size: var(--mat-select-trigger-text-size, var(--mat-sys-body-large-size));
  font-weight: var(--mat-select-trigger-text-weight, var(--mat-sys-body-large-weight));
  letter-spacing: var(--mat-select-trigger-text-tracking, var(--mat-sys-body-large-tracking));
}

div.mat-mdc-select-panel {
  box-shadow: var(--mat-select-container-elevation-shadow, 0px 3px 1px -2px rgba(0, 0, 0, 0.2), 0px 2px 2px 0px rgba(0, 0, 0, 0.14), 0px 1px 5px 0px rgba(0, 0, 0, 0.12));
}

.mat-mdc-select-disabled {
  color: var(--mat-select-disabled-trigger-text-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}
.mat-mdc-select-disabled .mat-mdc-select-placeholder {
  color: var(--mat-select-disabled-trigger-text-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}

.mat-mdc-select-trigger {
  display: inline-flex;
  align-items: center;
  cursor: pointer;
  position: relative;
  box-sizing: border-box;
  width: 100%;
}
.mat-mdc-select-disabled .mat-mdc-select-trigger {
  -webkit-user-select: none;
  user-select: none;
  cursor: default;
}

.mat-mdc-select-value {
  width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.mat-mdc-select-value-text {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.mat-mdc-select-arrow-wrapper {
  height: 24px;
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
}
.mat-form-field-appearance-fill .mdc-text-field--no-label .mat-mdc-select-arrow-wrapper {
  transform: none;
}

.mat-mdc-form-field .mat-mdc-select.mat-mdc-select-invalid .mat-mdc-select-arrow,
.mat-form-field-invalid:not(.mat-form-field-disabled) .mat-mdc-form-field-infix::after {
  color: var(--mat-select-invalid-arrow-color, var(--mat-sys-error));
}

.mat-mdc-select-arrow {
  width: 10px;
  height: 5px;
  position: relative;
  color: var(--mat-select-enabled-arrow-color, var(--mat-sys-on-surface-variant));
}
.mat-mdc-form-field.mat-focused .mat-mdc-select-arrow {
  color: var(--mat-select-focused-arrow-color, var(--mat-sys-primary));
}
.mat-mdc-form-field .mat-mdc-select.mat-mdc-select-disabled .mat-mdc-select-arrow {
  color: var(--mat-select-disabled-arrow-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}
.mat-select-open .mat-mdc-select-arrow {
  transform: rotate(180deg);
}
.mat-form-field-animations-enabled .mat-mdc-select-arrow {
  transition: transform 80ms linear;
}
.mat-mdc-select-arrow svg {
  fill: currentColor;
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}
@media (forced-colors: active) {
  .mat-mdc-select-arrow svg {
    fill: CanvasText;
  }
  .mat-mdc-select-disabled .mat-mdc-select-arrow svg {
    fill: GrayText;
  }
}

div.mat-mdc-select-panel {
  width: 100%;
  max-height: 275px;
  outline: 0;
  overflow: auto;
  padding: 8px 0;
  box-sizing: border-box;
  transform-origin: top center;
  border-radius: 0 0 4px 4px;
  position: relative;
  background-color: var(--mat-select-panel-background-color, var(--mat-sys-surface-container));
}
.mat-mdc-select-panel-above div.mat-mdc-select-panel {
  border-radius: 4px 4px 0 0;
  transform-origin: bottom center;
}
@media (forced-colors: active) {
  div.mat-mdc-select-panel {
    outline: solid 1px;
  }
}

.mat-select-panel-animations-enabled {
  animation: _mat-select-enter 120ms cubic-bezier(0, 0, 0.2, 1);
}
.mat-select-panel-animations-enabled.mat-select-panel-exit {
  animation: _mat-select-exit 100ms linear;
}

.mat-mdc-select-placeholder {
  transition: color 400ms 133.3333333333ms cubic-bezier(0.25, 0.8, 0.25, 1);
  color: var(--mat-select-placeholder-text-color, var(--mat-sys-on-surface-variant));
}
.mat-mdc-form-field:not(.mat-form-field-animations-enabled) .mat-mdc-select-placeholder, ._mat-animation-noopable .mat-mdc-select-placeholder {
  transition: none;
}
.mat-form-field-hide-placeholder .mat-mdc-select-placeholder {
  color: transparent;
  -webkit-text-fill-color: transparent;
  transition: none;
  display: block;
}

.mat-mdc-form-field-type-mat-select:not(.mat-form-field-disabled) .mat-mdc-text-field-wrapper {
  cursor: pointer;
}
.mat-mdc-form-field-type-mat-select.mat-form-field-appearance-fill .mat-mdc-floating-label {
  max-width: calc(100% - 18px);
}
.mat-mdc-form-field-type-mat-select.mat-form-field-appearance-fill .mdc-floating-label--float-above {
  max-width: calc(100% / 0.75 - 24px);
}
.mat-mdc-form-field-type-mat-select.mat-form-field-appearance-outline .mdc-notched-outline__notch {
  max-width: calc(100% - 60px);
}
.mat-mdc-form-field-type-mat-select.mat-form-field-appearance-outline .mdc-text-field--label-floating .mdc-notched-outline__notch {
  max-width: calc(100% - 24px);
}

.mat-mdc-select-min-line:empty::before {
  content: " ";
  white-space: pre;
  width: 1px;
  display: inline-block;
  visibility: hidden;
}

.mat-form-field-appearance-fill .mat-mdc-select-arrow-wrapper {
  transform: var(--mat-select-arrow-transform, translateY(-8px));
}
`],encapsulation:2,changeDetection:0})}return n})();var Zg=(()=>{class n{static \u0275fac=function(t){return new(t||n)};static \u0275mod=L({type:n});static \u0275inj=N({imports:[Ut,Kr,J,Rt,tr,Kr]})}return n})();var Jg=(()=>{class n{static \u0275fac=function(t){return new(t||n)};static \u0275mod=L({type:n});static \u0275inj=N({imports:[Rt,J,Rt]})}return n})();var xC=[[["caption"]],[["colgroup"],["col"]],"*"],wC=["caption","colgroup, col","*"];function CC(n,i){n&1&&U(0,2)}function kC(n,i){n&1&&(V(0,"thead",0),dt(1,1),H(),V(2,"tbody",0),dt(3,2)(4,3),H(),V(5,"tfoot",0),dt(6,4),H())}function DC(n,i){n&1&&dt(0,1)(1,2)(2,3)(3,4)}var hn=new k("CDK_TABLE");var nl=(()=>{class n{template=d(Fe);constructor(){}static \u0275fac=function(t){return new(t||n)};static \u0275dir=x({type:n,selectors:[["","cdkCellDef",""]]})}return n})(),il=(()=>{class n{template=d(Fe);constructor(){}static \u0275fac=function(t){return new(t||n)};static \u0275dir=x({type:n,selectors:[["","cdkHeaderCellDef",""]]})}return n})(),n_=(()=>{class n{template=d(Fe);constructor(){}static \u0275fac=function(t){return new(t||n)};static \u0275dir=x({type:n,selectors:[["","cdkFooterCellDef",""]]})}return n})(),Xr=(()=>{class n{_table=d(hn,{optional:!0});_hasStickyChanged=!1;get name(){return this._name}set name(e){this._setNameInput(e)}_name;get sticky(){return this._sticky}set sticky(e){e!==this._sticky&&(this._sticky=e,this._hasStickyChanged=!0)}_sticky=!1;get stickyEnd(){return this._stickyEnd}set stickyEnd(e){e!==this._stickyEnd&&(this._stickyEnd=e,this._hasStickyChanged=!0)}_stickyEnd=!1;cell;headerCell;footerCell;cssClassFriendlyName;_columnCssClassName;constructor(){}hasStickyChanged(){let e=this._hasStickyChanged;return this.resetStickyChanged(),e}resetStickyChanged(){this._hasStickyChanged=!1}_updateColumnCssClassName(){this._columnCssClassName=[`cdk-column-${this.cssClassFriendlyName}`]}_setNameInput(e){e&&(this._name=e,this.cssClassFriendlyName=e.replace(/[^a-z0-9_-]/gi,"-"),this._updateColumnCssClassName())}static \u0275fac=function(t){return new(t||n)};static \u0275dir=x({type:n,selectors:[["","cdkColumnDef",""]],contentQueries:function(t,r,o){if(t&1&&je(o,nl,5)(o,il,5)(o,n_,5),t&2){let a;T(a=I())&&(r.cell=a.first),T(a=I())&&(r.headerCell=a.first),T(a=I())&&(r.footerCell=a.first)}},inputs:{name:[0,"cdkColumnDef","name"],sticky:[2,"sticky","sticky",M],stickyEnd:[2,"stickyEnd","stickyEnd",M]}})}return n})(),tl=class{constructor(i,e){e.nativeElement.classList.add(...i._columnCssClassName)}},i_=(()=>{class n extends tl{constructor(){super(d(Xr),d(F))}static \u0275fac=function(t){return new(t||n)};static \u0275dir=x({type:n,selectors:[["cdk-header-cell"],["th","cdk-header-cell",""]],hostAttrs:["role","columnheader",1,"cdk-header-cell"],features:[$]})}return n})();var r_=(()=>{class n extends tl{constructor(){let e=d(Xr),t=d(F);super(e,t);let r=e._table?._getCellRole();r&&t.nativeElement.setAttribute("role",r)}static \u0275fac=function(t){return new(t||n)};static \u0275dir=x({type:n,selectors:[["cdk-cell"],["td","cdk-cell",""]],hostAttrs:[1,"cdk-cell"],features:[$]})}return n})();var Xd=(()=>{class n{template=d(Fe);_differs=d(Mi);columns;_columnsDiffer;constructor(){}ngOnChanges(e){if(!this._columnsDiffer){let t=e.columns&&e.columns.currentValue||[];this._columnsDiffer=this._differs.find(t).create(),this._columnsDiffer.diff(t)}}getColumnsDiff(){return this._columnsDiffer.diff(this.columns)}extractCellTemplate(e){return this instanceof da?e.headerCell.template:this instanceof Zd?e.footerCell.template:e.cell.template}static \u0275fac=function(t){return new(t||n)};static \u0275dir=x({type:n,features:[ke]})}return n})(),da=(()=>{class n extends Xd{_table=d(hn,{optional:!0});_hasStickyChanged=!1;get sticky(){return this._sticky}set sticky(e){e!==this._sticky&&(this._sticky=e,this._hasStickyChanged=!0)}_sticky=!1;constructor(){super(d(Fe),d(Mi))}ngOnChanges(e){super.ngOnChanges(e)}hasStickyChanged(){let e=this._hasStickyChanged;return this.resetStickyChanged(),e}resetStickyChanged(){this._hasStickyChanged=!1}static \u0275fac=function(t){return new(t||n)};static \u0275dir=x({type:n,selectors:[["","cdkHeaderRowDef",""]],inputs:{columns:[0,"cdkHeaderRowDef","columns"],sticky:[2,"cdkHeaderRowDefSticky","sticky",M]},features:[$,ke]})}return n})(),Zd=(()=>{class n extends Xd{_table=d(hn,{optional:!0});_hasStickyChanged=!1;get sticky(){return this._sticky}set sticky(e){e!==this._sticky&&(this._sticky=e,this._hasStickyChanged=!0)}_sticky=!1;constructor(){super(d(Fe),d(Mi))}ngOnChanges(e){super.ngOnChanges(e)}hasStickyChanged(){let e=this._hasStickyChanged;return this.resetStickyChanged(),e}resetStickyChanged(){this._hasStickyChanged=!1}static \u0275fac=function(t){return new(t||n)};static \u0275dir=x({type:n,selectors:[["","cdkFooterRowDef",""]],inputs:{columns:[0,"cdkFooterRowDef","columns"],sticky:[2,"cdkFooterRowDefSticky","sticky",M]},features:[$,ke]})}return n})(),rl=(()=>{class n extends Xd{_table=d(hn,{optional:!0});when;constructor(){super(d(Fe),d(Mi))}static \u0275fac=function(t){return new(t||n)};static \u0275dir=x({type:n,selectors:[["","cdkRowDef",""]],inputs:{columns:[0,"cdkRowDefColumns","columns"],when:[0,"cdkRowDefWhen","when"]},features:[$]})}return n})(),ir=(()=>{class n{_viewContainer=d(Qe);cells;context;static mostRecentCellOutlet=null;constructor(){n.mostRecentCellOutlet=this}ngOnDestroy(){n.mostRecentCellOutlet===this&&(n.mostRecentCellOutlet=null)}static \u0275fac=function(t){return new(t||n)};static \u0275dir=x({type:n,selectors:[["","cdkCellOutlet",""]]})}return n})(),Jd=(()=>{class n{static \u0275fac=function(t){return new(t||n)};static \u0275cmp=j({type:n,selectors:[["cdk-header-row"],["tr","cdk-header-row",""]],hostAttrs:["role","row",1,"cdk-header-row"],decls:1,vars:0,consts:[["cdkCellOutlet",""]],template:function(t,r){t&1&&dt(0,0)},dependencies:[ir],encapsulation:2})}return n})();var em=(()=>{class n{static \u0275fac=function(t){return new(t||n)};static \u0275cmp=j({type:n,selectors:[["cdk-row"],["tr","cdk-row",""]],hostAttrs:["role","row",1,"cdk-row"],decls:1,vars:0,consts:[["cdkCellOutlet",""]],template:function(t,r){t&1&&dt(0,0)},dependencies:[ir],encapsulation:2})}return n})(),o_=(()=>{class n{templateRef=d(Fe);_contentClassNames=["cdk-no-data-row","cdk-row"];_cellClassNames=["cdk-cell","cdk-no-data-cell"];_cellSelector="td, cdk-cell, [cdk-cell], .cdk-cell";constructor(){}static \u0275fac=function(t){return new(t||n)};static \u0275dir=x({type:n,selectors:[["ng-template","cdkNoDataRow",""]]})}return n})(),e_=["top","bottom","left","right"],Yd=class{_isNativeHtmlTable;_stickCellCss;_isBrowser;_needsPositionStickyOnElement;direction;_positionListener;_tableInjector;_elemSizeCache=new WeakMap;_resizeObserver=globalThis?.ResizeObserver?new globalThis.ResizeObserver(i=>this._updateCachedSizes(i)):null;_updatedStickyColumnsParamsToReplay=[];_stickyColumnsReplayTimeout=null;_cachedCellWidths=[];_borderCellCss;_destroyed=!1;constructor(i,e,t=!0,r=!0,o,a,s){this._isNativeHtmlTable=i,this._stickCellCss=e,this._isBrowser=t,this._needsPositionStickyOnElement=r,this.direction=o,this._positionListener=a,this._tableInjector=s,this._borderCellCss={top:`${e}-border-elem-top`,bottom:`${e}-border-elem-bottom`,left:`${e}-border-elem-left`,right:`${e}-border-elem-right`}}clearStickyPositioning(i,e){(e.includes("left")||e.includes("right"))&&this._removeFromStickyColumnReplayQueue(i);let t=[];for(let r of i)r.nodeType===r.ELEMENT_NODE&&t.push(r,...Array.from(r.children));Ie({write:()=>{for(let r of t)this._removeStickyStyle(r,e)}},{injector:this._tableInjector})}updateStickyColumns(i,e,t,r=!0,o=!0){if(!i.length||!this._isBrowser||!(e.some(_=>_)||t.some(_=>_))){this._positionListener?.stickyColumnsUpdated({sizes:[]}),this._positionListener?.stickyEndColumnsUpdated({sizes:[]});return}let a=i[0],s=a.children.length,l=this.direction==="rtl",c=l?"right":"left",m=l?"left":"right",u=e.lastIndexOf(!0),h=t.indexOf(!0),p,g,b;o&&this._updateStickyColumnReplayQueue({rows:[...i],stickyStartStates:[...e],stickyEndStates:[...t]}),Ie({earlyRead:()=>{p=this._getCellWidths(a,r),g=this._getStickyStartColumnPositions(p,e),b=this._getStickyEndColumnPositions(p,t)},write:()=>{for(let _ of i)for(let v=0;v<s;v++){let A=_.children[v];e[v]&&this._addStickyStyle(A,c,g[v],v===u),t[v]&&this._addStickyStyle(A,m,b[v],v===h)}this._positionListener&&p.some(_=>!!_)&&(this._positionListener.stickyColumnsUpdated({sizes:u===-1?[]:p.slice(0,u+1).map((_,v)=>e[v]?_:null)}),this._positionListener.stickyEndColumnsUpdated({sizes:h===-1?[]:p.slice(h).map((_,v)=>t[v+h]?_:null).reverse()}))}},{injector:this._tableInjector})}stickRows(i,e,t){if(!this._isBrowser)return;let r=t==="bottom"?i.slice().reverse():i,o=t==="bottom"?e.slice().reverse():e,a=[],s=[],l=[];Ie({earlyRead:()=>{for(let c=0,m=0;c<r.length;c++){if(!o[c])continue;a[c]=m;let u=r[c];l[c]=this._isNativeHtmlTable?Array.from(u.children):[u];let h=this._retrieveElementSize(u).height;m+=h,s[c]=h}},write:()=>{let c=o.lastIndexOf(!0);for(let m=0;m<r.length;m++){if(!o[m])continue;let u=a[m],h=m===c;for(let p of l[m])this._addStickyStyle(p,t,u,h)}t==="top"?this._positionListener?.stickyHeaderRowsUpdated({sizes:s,offsets:a,elements:l}):this._positionListener?.stickyFooterRowsUpdated({sizes:s,offsets:a,elements:l})}},{injector:this._tableInjector})}updateStickyFooterContainer(i,e){this._isNativeHtmlTable&&Ie({write:()=>{let t=i.querySelector("tfoot");t&&(e.some(r=>!r)?this._removeStickyStyle(t,["bottom"]):this._addStickyStyle(t,"bottom",0,!1))}},{injector:this._tableInjector})}destroy(){this._stickyColumnsReplayTimeout&&clearTimeout(this._stickyColumnsReplayTimeout),this._resizeObserver?.disconnect(),this._destroyed=!0}_removeStickyStyle(i,e){if(!i.classList.contains(this._stickCellCss))return;for(let r of e)i.style[r]="",i.classList.remove(this._borderCellCss[r]);e_.some(r=>e.indexOf(r)===-1&&i.style[r])?i.style.zIndex=this._getCalculatedZIndex(i):(i.style.zIndex="",this._needsPositionStickyOnElement&&(i.style.position=""),i.classList.remove(this._stickCellCss))}_addStickyStyle(i,e,t,r){i.classList.add(this._stickCellCss),r&&i.classList.add(this._borderCellCss[e]),i.style[e]=`${t}px`,i.style.zIndex=this._getCalculatedZIndex(i),this._needsPositionStickyOnElement&&(i.style.cssText+="position: -webkit-sticky; position: sticky; ")}_getCalculatedZIndex(i){let e={top:100,bottom:10,left:1,right:1},t=0;for(let r of e_)i.style[r]&&(t+=e[r]);return t?`${t}`:""}_getCellWidths(i,e=!0){if(!e&&this._cachedCellWidths.length)return this._cachedCellWidths;let t=[],r=i.children;for(let o=0;o<r.length;o++){let a=r[o];t.push(this._retrieveElementSize(a).width)}return this._cachedCellWidths=t,t}_getStickyStartColumnPositions(i,e){let t=[],r=0;for(let o=0;o<i.length;o++)e[o]&&(t[o]=r,r+=i[o]);return t}_getStickyEndColumnPositions(i,e){let t=[],r=0;for(let o=i.length;o>0;o--)e[o]&&(t[o]=r,r+=i[o]);return t}_retrieveElementSize(i){let e=this._elemSizeCache.get(i);if(e)return e;let t=i.getBoundingClientRect(),r={width:t.width,height:t.height};return this._resizeObserver&&(this._elemSizeCache.set(i,r),this._resizeObserver.observe(i,{box:"border-box"})),r}_updateStickyColumnReplayQueue(i){this._removeFromStickyColumnReplayQueue(i.rows),this._stickyColumnsReplayTimeout||this._updatedStickyColumnsParamsToReplay.push(i)}_removeFromStickyColumnReplayQueue(i){let e=new Set(i);for(let t of this._updatedStickyColumnsParamsToReplay)t.rows=t.rows.filter(r=>!e.has(r));this._updatedStickyColumnsParamsToReplay=this._updatedStickyColumnsParamsToReplay.filter(t=>!!t.rows.length)}_updateCachedSizes(i){let e=!1;for(let t of i){let r=t.borderBoxSize?.length?{width:t.borderBoxSize[0].inlineSize,height:t.borderBoxSize[0].blockSize}:{width:t.contentRect.width,height:t.contentRect.height};r.width!==this._elemSizeCache.get(t.target)?.width&&SC(t.target)&&(e=!0),this._elemSizeCache.set(t.target,r)}e&&this._updatedStickyColumnsParamsToReplay.length&&(this._stickyColumnsReplayTimeout&&clearTimeout(this._stickyColumnsReplayTimeout),this._stickyColumnsReplayTimeout=setTimeout(()=>{if(!this._destroyed){for(let t of this._updatedStickyColumnsParamsToReplay)this.updateStickyColumns(t.rows,t.stickyStartStates,t.stickyEndStates,!0,!1);this._updatedStickyColumnsParamsToReplay=[],this._stickyColumnsReplayTimeout=null}},0))}};function SC(n){return["cdk-cell","cdk-header-cell","cdk-footer-cell"].some(i=>n.classList.contains(i))}var ca=new k("STICKY_POSITIONING_LISTENER");var tm=(()=>{class n{viewContainer=d(Qe);elementRef=d(F);constructor(){let e=d(hn);e._rowOutlet=this,e._outletAssigned()}static \u0275fac=function(t){return new(t||n)};static \u0275dir=x({type:n,selectors:[["","rowOutlet",""]]})}return n})(),nm=(()=>{class n{viewContainer=d(Qe);elementRef=d(F);constructor(){let e=d(hn);e._headerRowOutlet=this,e._outletAssigned()}static \u0275fac=function(t){return new(t||n)};static \u0275dir=x({type:n,selectors:[["","headerRowOutlet",""]]})}return n})(),im=(()=>{class n{viewContainer=d(Qe);elementRef=d(F);constructor(){let e=d(hn);e._footerRowOutlet=this,e._outletAssigned()}static \u0275fac=function(t){return new(t||n)};static \u0275dir=x({type:n,selectors:[["","footerRowOutlet",""]]})}return n})(),rm=(()=>{class n{viewContainer=d(Qe);elementRef=d(F);constructor(){let e=d(hn);e._noDataRowOutlet=this,e._outletAssigned()}static \u0275fac=function(t){return new(t||n)};static \u0275dir=x({type:n,selectors:[["","noDataRowOutlet",""]]})}return n})(),om=(()=>{class n{_differs=d(Mi);_changeDetectorRef=d(_e);_elementRef=d(F);_dir=d(Oe,{optional:!0});_platform=d(me);_viewRepeater;_viewportRuler=d(gt);_injector=d(ie);_virtualScrollViewport=d(Ef,{optional:!0,host:!0});_positionListener=d(ca,{optional:!0})||d(ca,{optional:!0,skipSelf:!0});_document=d(de);_data;_renderedRange;_onDestroy=new P;_renderRows;_renderChangeSubscription=null;_columnDefsByName=new Map;_rowDefs;_headerRowDefs;_footerRowDefs;_dataDiffer;_defaultRowDef=null;_customColumnDefs=new Set;_customRowDefs=new Set;_customHeaderRowDefs=new Set;_customFooterRowDefs=new Set;_customNoDataRow=null;_headerRowDefChanged=!0;_footerRowDefChanged=!0;_stickyColumnStylesNeedReset=!0;_forceRecalculateCellWidths=!0;_cachedRenderRowsMap=new Map;_isNativeHtmlTable;_stickyStyler;stickyCssClass="cdk-table-sticky";needsPositionStickyOnElement=!0;_isServer;_isShowingNoDataRow=!1;_hasAllOutlets=!1;_hasInitialized=!1;_headerRowStickyUpdates=new P;_footerRowStickyUpdates=new P;_disableVirtualScrolling=!1;_getCellRole(){if(this._cellRoleInternal===void 0){let e=this._elementRef.nativeElement.getAttribute("role");return e==="grid"||e==="treegrid"?"gridcell":"cell"}return this._cellRoleInternal}_cellRoleInternal=void 0;get trackBy(){return this._trackByFn}set trackBy(e){this._trackByFn=e}_trackByFn;get dataSource(){return this._dataSource}set dataSource(e){this._dataSource!==e&&(this._switchDataSource(e),this._changeDetectorRef.markForCheck())}_dataSource;_dataSourceChanges=new P;_dataStream=new P;get multiTemplateDataRows(){return this._multiTemplateDataRows}set multiTemplateDataRows(e){this._multiTemplateDataRows=e,this._rowOutlet&&this._rowOutlet.viewContainer.length&&(this._forceRenderDataRows(),this.updateStickyColumnStyles())}_multiTemplateDataRows=!1;get fixedLayout(){return this._virtualScrollEnabled()?!0:this._fixedLayout}set fixedLayout(e){this._fixedLayout=e,this._forceRecalculateCellWidths=!0,this._stickyColumnStylesNeedReset=!0}_fixedLayout=!1;recycleRows=!1;contentChanged=new q;viewChange=new pn({start:0,end:Number.MAX_VALUE});_rowOutlet;_headerRowOutlet;_footerRowOutlet;_noDataRowOutlet;_contentColumnDefs;_contentRowDefs;_contentHeaderRowDefs;_contentFooterRowDefs;_noDataRow;constructor(){d(new gn("role"),{optional:!0})||this._elementRef.nativeElement.setAttribute("role","table"),this._isServer=!this._platform.isBrowser,this._isNativeHtmlTable=this._elementRef.nativeElement.nodeName==="TABLE",this._dataDiffer=this._differs.find([]).create((t,r)=>this.trackBy?this.trackBy(r.dataIndex,r.data):r)}ngOnInit(){this._setupStickyStyler(),this._viewportRuler.change().pipe(te(this._onDestroy)).subscribe(()=>{this._forceRecalculateCellWidths=!0})}ngAfterContentInit(){this._viewRepeater=this.recycleRows||this._virtualScrollEnabled()?new ws:new Cs,this._virtualScrollEnabled()&&this._setupVirtualScrolling(this._virtualScrollViewport),this._hasInitialized=!0}ngAfterContentChecked(){this._canRender()&&this._render()}ngOnDestroy(){this._stickyStyler?.destroy(),[this._rowOutlet?.viewContainer,this._headerRowOutlet?.viewContainer,this._footerRowOutlet?.viewContainer,this._cachedRenderRowsMap,this._customColumnDefs,this._customRowDefs,this._customHeaderRowDefs,this._customFooterRowDefs,this._columnDefsByName].forEach(e=>{e?.clear()}),this._headerRowDefs=[],this._footerRowDefs=[],this._defaultRowDef=null,this._headerRowStickyUpdates.complete(),this._footerRowStickyUpdates.complete(),this._onDestroy.next(),this._onDestroy.complete(),xs(this.dataSource)&&this.dataSource.disconnect(this)}renderRows(){this._renderRows=this._getAllRenderRows();let e=this._dataDiffer.diff(this._renderRows);if(!e){this._updateNoDataRow(),this.contentChanged.next();return}let t=this._rowOutlet.viewContainer;this._viewRepeater.applyChanges(e,t,(r,o,a)=>this._getEmbeddedViewArgs(r.item,a),r=>r.item.data,r=>{r.operation===an.INSERTED&&r.context&&this._renderCellTemplateForItem(r.record.item.rowDef,r.context)}),this._updateRowIndexContext(),e.forEachIdentityChange(r=>{let o=t.get(r.currentIndex);o.context.$implicit=r.item.data}),this._updateNoDataRow(),this.contentChanged.next(),this.updateStickyColumnStyles()}addColumnDef(e){this._customColumnDefs.add(e)}removeColumnDef(e){this._customColumnDefs.delete(e)}addRowDef(e){this._customRowDefs.add(e)}removeRowDef(e){this._customRowDefs.delete(e)}addHeaderRowDef(e){this._customHeaderRowDefs.add(e),this._headerRowDefChanged=!0}removeHeaderRowDef(e){this._customHeaderRowDefs.delete(e),this._headerRowDefChanged=!0}addFooterRowDef(e){this._customFooterRowDefs.add(e),this._footerRowDefChanged=!0}removeFooterRowDef(e){this._customFooterRowDefs.delete(e),this._footerRowDefChanged=!0}setNoDataRow(e){this._customNoDataRow=e}updateStickyHeaderRowStyles(){let e=this._getRenderedRows(this._headerRowOutlet);if(this._isNativeHtmlTable){let r=t_(this._headerRowOutlet,"thead");r&&(r.style.display=e.length?"":"none")}let t=this._headerRowDefs.map(r=>r.sticky);this._stickyStyler.clearStickyPositioning(e,["top"]),this._stickyStyler.stickRows(e,t,"top"),this._headerRowDefs.forEach(r=>r.resetStickyChanged())}updateStickyFooterRowStyles(){let e=this._getRenderedRows(this._footerRowOutlet);if(this._isNativeHtmlTable){let r=t_(this._footerRowOutlet,"tfoot");r&&(r.style.display=e.length?"":"none")}let t=this._footerRowDefs.map(r=>r.sticky);this._stickyStyler.clearStickyPositioning(e,["bottom"]),this._stickyStyler.stickRows(e,t,"bottom"),this._stickyStyler.updateStickyFooterContainer(this._elementRef.nativeElement,t),this._footerRowDefs.forEach(r=>r.resetStickyChanged())}updateStickyColumnStyles(){let e=this._getRenderedRows(this._headerRowOutlet),t=this._getRenderedRows(this._rowOutlet),r=this._getRenderedRows(this._footerRowOutlet);(this._isNativeHtmlTable&&!this.fixedLayout||this._stickyColumnStylesNeedReset)&&(this._stickyStyler.clearStickyPositioning([...e,...t,...r],["left","right"]),this._stickyColumnStylesNeedReset=!1),e.forEach((o,a)=>{this._addStickyColumnStyles([o],this._headerRowDefs[a])}),this._rowDefs.forEach(o=>{let a=[];for(let s=0;s<t.length;s++)this._renderRows[s].rowDef===o&&a.push(t[s]);this._addStickyColumnStyles(a,o)}),r.forEach((o,a)=>{this._addStickyColumnStyles([o],this._footerRowDefs[a])}),Array.from(this._columnDefsByName.values()).forEach(o=>o.resetStickyChanged())}stickyColumnsUpdated(e){this._positionListener?.stickyColumnsUpdated(e)}stickyEndColumnsUpdated(e){this._positionListener?.stickyEndColumnsUpdated(e)}stickyHeaderRowsUpdated(e){this._headerRowStickyUpdates.next(e),this._positionListener?.stickyHeaderRowsUpdated(e)}stickyFooterRowsUpdated(e){this._footerRowStickyUpdates.next(e),this._positionListener?.stickyFooterRowsUpdated(e)}_outletAssigned(){!this._hasAllOutlets&&this._rowOutlet&&this._headerRowOutlet&&this._footerRowOutlet&&this._noDataRowOutlet&&(this._hasAllOutlets=!0,this._canRender()&&this._render())}_canRender(){return this._hasAllOutlets&&this._hasInitialized}_render(){this._cacheRowDefs(),this._cacheColumnDefs(),!this._headerRowDefs.length&&!this._footerRowDefs.length&&this._rowDefs.length;let t=this._renderUpdatedColumns()||this._headerRowDefChanged||this._footerRowDefChanged;this._stickyColumnStylesNeedReset=this._stickyColumnStylesNeedReset||t,this._forceRecalculateCellWidths=t,this._headerRowDefChanged&&(this._forceRenderHeaderRows(),this._headerRowDefChanged=!1),this._footerRowDefChanged&&(this._forceRenderFooterRows(),this._footerRowDefChanged=!1),this.dataSource&&this._rowDefs.length>0&&!this._renderChangeSubscription?this._observeRenderChanges():this._stickyColumnStylesNeedReset&&this.updateStickyColumnStyles(),this._checkStickyStates()}_getAllRenderRows(){if(!Array.isArray(this._data)||!this._renderedRange)return[];let e=[],t=Math.min(this._data.length,this._renderedRange.end),r=this._cachedRenderRowsMap;this._cachedRenderRowsMap=new Map;for(let o=this._renderedRange.start;o<t;o++){let a=this._data[o],s=this._getRenderRowsForData(a,o,r.get(a));this._cachedRenderRowsMap.has(a)||this._cachedRenderRowsMap.set(a,new WeakMap);for(let l=0;l<s.length;l++){let c=s[l],m=this._cachedRenderRowsMap.get(c.data);m.has(c.rowDef)?m.get(c.rowDef).push(c):m.set(c.rowDef,[c]),e.push(c)}}return e}_getRenderRowsForData(e,t,r){return this._getRowDefs(e,t).map(a=>{let s=r&&r.has(a)?r.get(a):[];if(s.length){let l=s.shift();return l.dataIndex=t,l}else return{data:e,rowDef:a,dataIndex:t}})}_cacheColumnDefs(){this._columnDefsByName.clear(),el(this._getOwnDefs(this._contentColumnDefs),this._customColumnDefs).forEach(t=>{this._columnDefsByName.has(t.name),this._columnDefsByName.set(t.name,t)})}_cacheRowDefs(){this._headerRowDefs=el(this._getOwnDefs(this._contentHeaderRowDefs),this._customHeaderRowDefs),this._footerRowDefs=el(this._getOwnDefs(this._contentFooterRowDefs),this._customFooterRowDefs),this._rowDefs=el(this._getOwnDefs(this._contentRowDefs),this._customRowDefs);let e=this._rowDefs.filter(t=>!t.when);this._defaultRowDef=e[0]}_renderUpdatedColumns(){let e=(a,s)=>{let l=!!s.getColumnsDiff();return a||l},t=this._rowDefs.reduce(e,!1);t&&this._forceRenderDataRows();let r=this._headerRowDefs.reduce(e,!1);r&&this._forceRenderHeaderRows();let o=this._footerRowDefs.reduce(e,!1);return o&&this._forceRenderFooterRows(),t||r||o}_switchDataSource(e){this._data=[],xs(this.dataSource)&&this.dataSource.disconnect(this),this._renderChangeSubscription&&(this._renderChangeSubscription.unsubscribe(),this._renderChangeSubscription=null),e||(this._dataDiffer&&this._dataDiffer.diff([]),this._rowOutlet&&this._rowOutlet.viewContainer.clear()),this._dataSource=e}_observeRenderChanges(){if(!this.dataSource)return;let e;xs(this.dataSource)?e=this.dataSource.connect(this):ll(this.dataSource)?e=this.dataSource:Array.isArray(this.dataSource)&&(e=we(this.dataSource)),this._renderChangeSubscription=Gn([e,this.viewChange]).pipe(te(this._onDestroy)).subscribe(([t,r])=>{this._data=t||[],this._renderedRange=r,this._dataStream.next(t),this.renderRows()})}_forceRenderHeaderRows(){this._headerRowOutlet.viewContainer.length>0&&this._headerRowOutlet.viewContainer.clear(),this._headerRowDefs.forEach((e,t)=>this._renderRow(this._headerRowOutlet,e,t)),this.updateStickyHeaderRowStyles()}_forceRenderFooterRows(){this._footerRowOutlet.viewContainer.length>0&&this._footerRowOutlet.viewContainer.clear(),this._footerRowDefs.forEach((e,t)=>this._renderRow(this._footerRowOutlet,e,t)),this.updateStickyFooterRowStyles()}_addStickyColumnStyles(e,t){let r=Array.from(t?.columns||[]).map(s=>{let l=this._columnDefsByName.get(s);return l}),o=r.map(s=>s.sticky),a=r.map(s=>s.stickyEnd);this._stickyStyler.updateStickyColumns(e,o,a,!this.fixedLayout||this._forceRecalculateCellWidths)}_getRenderedRows(e){let t=[];for(let r=0;r<e.viewContainer.length;r++){let o=e.viewContainer.get(r);t.push(o.rootNodes[0])}return t}_getRowDefs(e,t){if(this._rowDefs.length===1)return[this._rowDefs[0]];let r=[];if(this.multiTemplateDataRows)r=this._rowDefs.filter(o=>!o.when||o.when(t,e));else{let o=this._rowDefs.find(a=>a.when&&a.when(t,e))||this._defaultRowDef;o&&r.push(o)}return r.length,r}_getEmbeddedViewArgs(e,t){let r=e.rowDef,o={$implicit:e.data};return{templateRef:r.template,context:o,index:t}}_renderRow(e,t,r,o={}){let a=e.viewContainer.createEmbeddedView(t.template,o,r);return this._renderCellTemplateForItem(t,o),a}_renderCellTemplateForItem(e,t){for(let r of this._getCellTemplates(e))ir.mostRecentCellOutlet&&ir.mostRecentCellOutlet._viewContainer.createEmbeddedView(r,t);this._changeDetectorRef.markForCheck()}_updateRowIndexContext(){let e=this._rowOutlet.viewContainer;for(let t=0,r=e.length;t<r;t++){let a=e.get(t).context;a.count=r,a.first=t===0,a.last=t===r-1,a.even=t%2===0,a.odd=!a.even,this.multiTemplateDataRows?(a.dataIndex=this._renderRows[t].dataIndex,a.renderIndex=t):a.index=this._renderRows[t].dataIndex}}_getCellTemplates(e){return!e||!e.columns?[]:Array.from(e.columns,t=>{let r=this._columnDefsByName.get(t);return e.extractCellTemplate(r)})}_forceRenderDataRows(){this._dataDiffer.diff([]),this._rowOutlet.viewContainer.clear(),this.renderRows()}_checkStickyStates(){let e=(t,r)=>t||r.hasStickyChanged();this._headerRowDefs.reduce(e,!1)&&this.updateStickyHeaderRowStyles(),this._footerRowDefs.reduce(e,!1)&&this.updateStickyFooterRowStyles(),Array.from(this._columnDefsByName.values()).reduce(e,!1)&&(this._stickyColumnStylesNeedReset=!0,this.updateStickyColumnStyles())}_setupStickyStyler(){let e=this._dir?this._dir.value:"ltr",t=this._injector;this._stickyStyler=new Yd(this._isNativeHtmlTable,this.stickyCssClass,this._platform.isBrowser,this.needsPositionStickyOnElement,e,this,t),(this._dir?this._dir.change:we()).pipe(te(this._onDestroy)).subscribe(r=>{this._stickyStyler.direction=r,this.updateStickyColumnStyles()})}_setupVirtualScrolling(e){let t=typeof requestAnimationFrame<"u"?al:ol;this.viewChange.next({start:0,end:0}),e.renderedRangeStream.pipe(eo(0,t),te(this._onDestroy)).subscribe(this.viewChange),e.attach({dataStream:this._dataStream,measureRangeSize:(r,o)=>this._measureRangeSize(r,o)}),Gn([e.renderedContentOffset,this._headerRowStickyUpdates]).pipe(te(this._onDestroy)).subscribe(([r,o])=>{if(!(!o.sizes||!o.offsets||!o.elements))for(let a=0;a<o.elements.length;a++){let s=o.elements[a];if(s){let l=o.offsets[a],c=r!==0?Math.max(r-l,l):-l;for(let m of s)m.style.top=`${-c}px`}}}),Gn([e.renderedContentOffset,this._footerRowStickyUpdates]).pipe(te(this._onDestroy)).subscribe(([r,o])=>{if(!(!o.sizes||!o.offsets||!o.elements))for(let a=0;a<o.elements.length;a++){let s=o.elements[a];if(s)for(let l of s)l.style.bottom=`${r+o.offsets[a]}px`}})}_getOwnDefs(e){return e.filter(t=>!t._table||t._table===this)}_updateNoDataRow(){let e=this._customNoDataRow||this._noDataRow;if(!e)return;let t=this._rowOutlet.viewContainer.length===0;if(t===this._isShowingNoDataRow)return;let r=this._noDataRowOutlet.viewContainer;if(t){let o=r.createEmbeddedView(e.templateRef),a=o.rootNodes[0];if(o.rootNodes.length===1&&a?.nodeType===this._document.ELEMENT_NODE){a.setAttribute("role","row"),a.classList.add(...e._contentClassNames);let s=a.querySelectorAll(e._cellSelector);for(let l=0;l<s.length;l++)s[l].classList.add(...e._cellClassNames)}}else r.clear();this._isShowingNoDataRow=t,this._changeDetectorRef.markForCheck()}_measureRangeSize(e,t){if(e.start>=e.end||t!=="vertical")return 0;let r=this.viewChange.value,o=this._rowOutlet.viewContainer;e.start<r.start||e.end>r.end;let a=e.start-r.start,s=e.end-e.start,l,c;for(let h=0;h<s;h++){let p=o.get(h+a);if(p&&p.rootNodes.length){l=c=p.rootNodes[0];break}}for(let h=s-1;h>-1;h--){let p=o.get(h+a);if(p&&p.rootNodes.length){c=p.rootNodes[p.rootNodes.length-1];break}}let m=l?.getBoundingClientRect?.(),u=c?.getBoundingClientRect?.();return m&&u?u.bottom-m.top:0}_virtualScrollEnabled(){return!this._disableVirtualScrolling&&this._virtualScrollViewport!=null}static \u0275fac=function(t){return new(t||n)};static \u0275cmp=j({type:n,selectors:[["cdk-table"],["table","cdk-table",""]],contentQueries:function(t,r,o){if(t&1&&je(o,o_,5)(o,Xr,5)(o,rl,5)(o,da,5)(o,Zd,5),t&2){let a;T(a=I())&&(r._noDataRow=a.first),T(a=I())&&(r._contentColumnDefs=a),T(a=I())&&(r._contentRowDefs=a),T(a=I())&&(r._contentHeaderRowDefs=a),T(a=I())&&(r._contentFooterRowDefs=a)}},hostAttrs:[1,"cdk-table"],hostVars:2,hostBindings:function(t,r){t&2&&B("cdk-table-fixed-layout",r.fixedLayout)},inputs:{trackBy:"trackBy",dataSource:"dataSource",multiTemplateDataRows:[2,"multiTemplateDataRows","multiTemplateDataRows",M],fixedLayout:[2,"fixedLayout","fixedLayout",M],recycleRows:[2,"recycleRows","recycleRows",M]},outputs:{contentChanged:"contentChanged"},exportAs:["cdkTable"],features:[Z([{provide:hn,useExisting:n},{provide:ca,useValue:null}])],ngContentSelectors:wC,decls:5,vars:2,consts:[["role","rowgroup"],["headerRowOutlet",""],["rowOutlet",""],["noDataRowOutlet",""],["footerRowOutlet",""]],template:function(t,r){t&1&&(re(xC),U(0),U(1,1),ae(2,CC,1,0),ae(3,kC,7,0)(4,DC,4,0)),t&2&&(z(2),se(r._isServer?2:-1),z(),se(r._isNativeHtmlTable?3:4))},dependencies:[nm,tm,rm,im],styles:[`.cdk-table-fixed-layout {
  table-layout: fixed;
}
`],encapsulation:2})}return n})();function el(n,i){return n.concat(Array.from(i))}function t_(n,i){let e=i.toUpperCase(),t=n.viewContainer.element.nativeElement;for(;t;){let r=t.nodeType===1?t.nodeName:null;if(r===e)return t;if(r==="TABLE")break;t=t.parentNode}return null}var a_=(()=>{class n{static \u0275fac=function(t){return new(t||n)};static \u0275mod=L({type:n});static \u0275inj=N({imports:[Jo]})}return n})();var EC=[[["caption"]],[["colgroup"],["col"]],"*"],MC=["caption","colgroup, col","*"];function TC(n,i){n&1&&U(0,2)}function IC(n,i){n&1&&(V(0,"thead",0),dt(1,1),H(),V(2,"tbody",2),dt(3,3)(4,4),H(),V(5,"tfoot",0),dt(6,5),H())}function AC(n,i){n&1&&dt(0,1)(1,3)(2,4)(3,5)}var F5=(()=>{class n extends om{stickyCssClass="mat-mdc-table-sticky";needsPositionStickyOnElement=!1;static \u0275fac=(()=>{let e;return function(r){return(e||(e=pe(n)))(r||n)}})();static \u0275cmp=j({type:n,selectors:[["mat-table"],["table","mat-table",""]],hostAttrs:[1,"mat-mdc-table","mdc-data-table__table"],hostVars:2,hostBindings:function(t,r){t&2&&B("mat-table-fixed-layout",r.fixedLayout)},exportAs:["matTable"],features:[Z([{provide:om,useExisting:n},{provide:hn,useExisting:n},{provide:ca,useValue:null}]),$],ngContentSelectors:MC,decls:5,vars:2,consts:[["role","rowgroup"],["headerRowOutlet",""],["role","rowgroup",1,"mdc-data-table__content"],["rowOutlet",""],["noDataRowOutlet",""],["footerRowOutlet",""]],template:function(t,r){t&1&&(re(EC),U(0),U(1,1),ae(2,TC,1,0),ae(3,IC,7,0)(4,AC,4,0)),t&2&&(z(2),se(r._isServer?2:-1),z(),se(r._isNativeHtmlTable?3:4))},dependencies:[nm,tm,rm,im],styles:[`.mat-mdc-table-sticky {
  position: sticky !important;
}

mat-table {
  display: block;
}

mat-header-row {
  min-height: var(--mat-table-header-container-height, 56px);
}

mat-row {
  min-height: var(--mat-table-row-item-container-height, 52px);
}

mat-footer-row {
  min-height: var(--mat-table-footer-container-height, 52px);
}

mat-row, mat-header-row, mat-footer-row {
  display: flex;
  border-width: 0;
  border-bottom-width: 1px;
  border-style: solid;
  align-items: center;
  box-sizing: border-box;
}

mat-cell:first-of-type, mat-header-cell:first-of-type, mat-footer-cell:first-of-type {
  padding-left: 24px;
}
[dir=rtl] mat-cell:first-of-type:not(:only-of-type), [dir=rtl] mat-header-cell:first-of-type:not(:only-of-type), [dir=rtl] mat-footer-cell:first-of-type:not(:only-of-type) {
  padding-left: 0;
  padding-right: 24px;
}
mat-cell:last-of-type, mat-header-cell:last-of-type, mat-footer-cell:last-of-type {
  padding-right: 24px;
}
[dir=rtl] mat-cell:last-of-type:not(:only-of-type), [dir=rtl] mat-header-cell:last-of-type:not(:only-of-type), [dir=rtl] mat-footer-cell:last-of-type:not(:only-of-type) {
  padding-right: 0;
  padding-left: 24px;
}

mat-cell, mat-header-cell, mat-footer-cell {
  flex: 1;
  display: flex;
  align-items: center;
  overflow: hidden;
  word-wrap: break-word;
  min-height: inherit;
}

.mat-mdc-table {
  min-width: 100%;
  border: 0;
  border-spacing: 0;
  table-layout: auto;
  white-space: normal;
  background-color: var(--mat-table-background-color, var(--mat-sys-surface));
}

.mat-table-fixed-layout {
  table-layout: fixed;
}

.mdc-data-table__cell {
  box-sizing: border-box;
  overflow: hidden;
  text-align: start;
  text-overflow: ellipsis;
}

.mdc-data-table__cell,
.mdc-data-table__header-cell {
  padding: 0 16px;
}

.mat-mdc-header-row {
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  height: var(--mat-table-header-container-height, 56px);
  color: var(--mat-table-header-headline-color, var(--mat-sys-on-surface, rgba(0, 0, 0, 0.87)));
  font-family: var(--mat-table-header-headline-font, var(--mat-sys-title-small-font, Roboto, sans-serif));
  line-height: var(--mat-table-header-headline-line-height, var(--mat-sys-title-small-line-height));
  font-size: var(--mat-table-header-headline-size, var(--mat-sys-title-small-size, 14px));
  font-weight: var(--mat-table-header-headline-weight, var(--mat-sys-title-small-weight, 500));
}

.mat-mdc-row {
  height: var(--mat-table-row-item-container-height, 52px);
  color: var(--mat-table-row-item-label-text-color, var(--mat-sys-on-surface, rgba(0, 0, 0, 0.87)));
}

.mat-mdc-row,
.mdc-data-table__content {
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  font-family: var(--mat-table-row-item-label-text-font, var(--mat-sys-body-medium-font, Roboto, sans-serif));
  line-height: var(--mat-table-row-item-label-text-line-height, var(--mat-sys-body-medium-line-height));
  font-size: var(--mat-table-row-item-label-text-size, var(--mat-sys-body-medium-size, 14px));
  font-weight: var(--mat-table-row-item-label-text-weight, var(--mat-sys-body-medium-weight));
}

.mat-mdc-footer-row {
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  height: var(--mat-table-footer-container-height, 52px);
  color: var(--mat-table-row-item-label-text-color, var(--mat-sys-on-surface, rgba(0, 0, 0, 0.87)));
  font-family: var(--mat-table-footer-supporting-text-font, var(--mat-sys-body-medium-font, Roboto, sans-serif));
  line-height: var(--mat-table-footer-supporting-text-line-height, var(--mat-sys-body-medium-line-height));
  font-size: var(--mat-table-footer-supporting-text-size, var(--mat-sys-body-medium-size, 14px));
  font-weight: var(--mat-table-footer-supporting-text-weight, var(--mat-sys-body-medium-weight));
  letter-spacing: var(--mat-table-footer-supporting-text-tracking, var(--mat-sys-body-medium-tracking));
}

.mat-mdc-header-cell {
  border-bottom-color: var(--mat-table-row-item-outline-color, var(--mat-sys-outline, rgba(0, 0, 0, 0.12)));
  border-bottom-width: var(--mat-table-row-item-outline-width, 1px);
  border-bottom-style: solid;
  letter-spacing: var(--mat-table-header-headline-tracking, var(--mat-sys-title-small-tracking));
  font-weight: inherit;
  line-height: inherit;
  box-sizing: border-box;
  text-overflow: ellipsis;
  overflow: hidden;
  outline: none;
  text-align: start;
}
.mdc-data-table__row:last-child > .mat-mdc-header-cell {
  border-bottom: none;
}

.mat-mdc-cell {
  border-bottom-color: var(--mat-table-row-item-outline-color, var(--mat-sys-outline, rgba(0, 0, 0, 0.12)));
  border-bottom-width: var(--mat-table-row-item-outline-width, 1px);
  border-bottom-style: solid;
  letter-spacing: var(--mat-table-row-item-label-text-tracking, var(--mat-sys-body-medium-tracking));
  line-height: inherit;
}
.mdc-data-table__row:last-child > .mat-mdc-cell {
  border-bottom: none;
}

.mat-mdc-footer-cell {
  letter-spacing: var(--mat-table-row-item-label-text-tracking, var(--mat-sys-body-medium-tracking));
}

mat-row.mat-mdc-row,
mat-header-row.mat-mdc-header-row,
mat-footer-row.mat-mdc-footer-row {
  border-bottom: none;
}

.mat-mdc-table tbody,
.mat-mdc-table tfoot,
.mat-mdc-table thead,
.mat-mdc-cell,
.mat-mdc-footer-cell,
.mat-mdc-header-row,
.mat-mdc-row,
.mat-mdc-footer-row,
.mat-mdc-table .mat-mdc-header-cell {
  background: inherit;
}

.mat-mdc-table mat-header-row.mat-mdc-header-row,
.mat-mdc-table mat-row.mat-mdc-row,
.mat-mdc-table mat-footer-row.mat-mdc-footer-cell {
  height: unset;
}

mat-header-cell.mat-mdc-header-cell,
mat-cell.mat-mdc-cell,
mat-footer-cell.mat-mdc-footer-cell {
  align-self: stretch;
}
`],encapsulation:2})}return n})(),P5=(()=>{class n extends nl{static \u0275fac=(()=>{let e;return function(r){return(e||(e=pe(n)))(r||n)}})();static \u0275dir=x({type:n,selectors:[["","matCellDef",""]],features:[Z([{provide:nl,useExisting:n}]),$]})}return n})(),N5=(()=>{class n extends il{static \u0275fac=(()=>{let e;return function(r){return(e||(e=pe(n)))(r||n)}})();static \u0275dir=x({type:n,selectors:[["","matHeaderCellDef",""]],features:[Z([{provide:il,useExisting:n}]),$]})}return n})();var L5=(()=>{class n extends Xr{get name(){return this._name}set name(e){this._setNameInput(e)}_updateColumnCssClassName(){super._updateColumnCssClassName(),this._columnCssClassName.push(`mat-column-${this.cssClassFriendlyName}`)}static \u0275fac=(()=>{let e;return function(r){return(e||(e=pe(n)))(r||n)}})();static \u0275dir=x({type:n,selectors:[["","matColumnDef",""]],inputs:{name:[0,"matColumnDef","name"]},features:[Z([{provide:Xr,useExisting:n}]),$]})}return n})(),V5=(()=>{class n extends i_{static \u0275fac=(()=>{let e;return function(r){return(e||(e=pe(n)))(r||n)}})();static \u0275dir=x({type:n,selectors:[["mat-header-cell"],["th","mat-header-cell",""]],hostAttrs:["role","columnheader",1,"mat-mdc-header-cell","mdc-data-table__header-cell"],features:[$]})}return n})();var B5=(()=>{class n extends r_{static \u0275fac=(()=>{let e;return function(r){return(e||(e=pe(n)))(r||n)}})();static \u0275dir=x({type:n,selectors:[["mat-cell"],["td","mat-cell",""]],hostAttrs:[1,"mat-mdc-cell","mdc-data-table__cell"],features:[$]})}return n})();var j5=(()=>{class n extends da{static \u0275fac=(()=>{let e;return function(r){return(e||(e=pe(n)))(r||n)}})();static \u0275dir=x({type:n,selectors:[["","matHeaderRowDef",""]],inputs:{columns:[0,"matHeaderRowDef","columns"],sticky:[2,"matHeaderRowDefSticky","sticky",M]},features:[Z([{provide:da,useExisting:n}]),$]})}return n})();var z5=(()=>{class n extends rl{static \u0275fac=(()=>{let e;return function(r){return(e||(e=pe(n)))(r||n)}})();static \u0275dir=x({type:n,selectors:[["","matRowDef",""]],inputs:{columns:[0,"matRowDefColumns","columns"],when:[0,"matRowDefWhen","when"]},features:[Z([{provide:rl,useExisting:n}]),$]})}return n})(),H5=(()=>{class n extends Jd{static \u0275fac=(()=>{let e;return function(r){return(e||(e=pe(n)))(r||n)}})();static \u0275cmp=j({type:n,selectors:[["mat-header-row"],["tr","mat-header-row",""]],hostAttrs:["role","row",1,"mat-mdc-header-row","mdc-data-table__header-row"],exportAs:["matHeaderRow"],features:[Z([{provide:Jd,useExisting:n}]),$],decls:1,vars:0,consts:[["cdkCellOutlet",""]],template:function(t,r){t&1&&dt(0,0)},dependencies:[ir],encapsulation:2})}return n})();var U5=(()=>{class n extends em{static \u0275fac=(()=>{let e;return function(r){return(e||(e=pe(n)))(r||n)}})();static \u0275cmp=j({type:n,selectors:[["mat-row"],["tr","mat-row",""]],hostAttrs:["role","row",1,"mat-mdc-row","mdc-data-table__row"],exportAs:["matRow"],features:[Z([{provide:em,useExisting:n}]),$],decls:1,vars:0,consts:[["cdkCellOutlet",""]],template:function(t,r){t&1&&dt(0,0)},dependencies:[ir],encapsulation:2})}return n})();var s_=(()=>{class n{static \u0275fac=function(t){return new(t||n)};static \u0275mod=L({type:n});static \u0275inj=N({imports:[a_,J]})}return n})();var bq=(()=>{class n{static{this.\u0275fac=function(t){return new(t||n)}}static{this.\u0275mod=L({type:n})}static{this.\u0275inj=N({imports:[mf,Em,df,Ng,tf,Sf,qg,Ug,Jf,Gg,$g,tr,Kg,ag,dg,Yg,ug,pg,Zg,Jg,s_,Rg,Xg,_g,bp,Im,Um]})}}return n})();export{zi as a,Oc as b,Ja as c,yh as d,xh as e,Pa as f,Cr as g,gl as h,l_ as i,S_ as j,ak as k,sk as l,Ao as m,Ar as n,WF as o,He as p,Ht as q,Nv as r,Qh as s,Nn as t,gi as u,Pn as v,l1 as w,c1 as x,fs as y,mp as z,ly as A,m1 as B,dy as C,hy as D,fy as E,Wi as F,hp as G,u1 as H,h1 as I,wy as J,ky as K,p1 as L,Ho as M,Dy as N,Qi as O,me as P,Dt as Q,Ve as R,bi as S,qo as T,ld as U,Re as V,Bn as W,ye as X,qp as Y,Oe as Z,J as _,wi as $,St as aa,Hr as ba,Hn as ca,Un as da,dn as ea,Gr as fa,un as ga,xe as ha,cn as ia,At as ja,Xy as ka,xi as la,ML as ma,nf as na,OL as oa,FL as pa,PL as qa,NL as ra,LL as sa,VL as ta,BL as ua,jL as va,zL as wa,HL as xa,UL as ya,cf as za,df as Aa,p0 as Ba,tV as Ca,$r as Da,xd as Ea,B0 as Fa,wd as Ga,z0 as Ha,Df as Ia,wU as Ja,ww as Ka,NV as La,LV as Ma,VV as Na,BV as Oa,jV as Pa,zV as Qa,HV as Ra,nr as Sa,YU as Ta,XU as Ua,Bd as Va,jw as Wa,zw as Xa,ZU as Ya,JU as Za,Wg as _a,$w as $a,oa as ab,ux as bb,Ad as cb,B2 as db,j2 as eb,z2 as fb,H2 as gb,Jf as hb,xW as ib,qW as jb,rg as kb,gj as lb,ag as mb,Zj as nb,Qd as ob,Js as pb,b3 as qb,cz as rb,xz as sb,zx as tb,X3 as ub,F5 as vb,P5 as wb,N5 as xb,L5 as yb,V5 as zb,B5 as Ab,j5 as Bb,z5 as Cb,H5 as Db,U5 as Eb,nw as Fb,rw as Gb,ow as Hb,wH as Ib,cw as Jb,dw as Kb,CH as Lb,bq as Mb};
