import{a as Wt}from"./chunk-R3UBDLR4.js";import"./chunk-4ZWOASEC.js";import"./chunk-BVUBDXBI.js";import{a as ut,b as _t}from"./chunk-JZYD3WYY.js";import{a as mt}from"./chunk-EBWDYH7A.js";import"./chunk-WQZ5CCCS.js";import{a as jt}from"./chunk-5BUZ4PTD.js";import{a as Kt,b as Zt}from"./chunk-QONQAZWU.js";import{b as Ut}from"./chunk-KDLWH5PN.js";import{a as $t}from"./chunk-FA4ISY6V.js";import{B as xt,Ba as Nt,C as yt,D as Ct,E as St,Ea as At,F as kt,Ga as Lt,Ia as Gt,K as It,Mb as Qt,N as wt,O as Mt,P as Et,Q as be,R as fe,S as Dt,Sa as Ce,V as Tt,W as Ot,X as pe,Z as zt,_ as re,_a as Bt,aa as Rt,ca as Pt,da as Ft,ha as ge,ia as ve,ja as xe,k as pt,la as ye,lb as Se,ma as Vt,mb as Ht,nb as qt,q as ht,s as bt,u as ze,v as ft,w as gt,x as vt,y as Re,z as V}from"./chunk-BHPH5QHV.js";import{c as Te,p as Oe,z as ct}from"./chunk-WWZSYGCD.js";import{$b as M,Ab as z,Ac as K,Ba as N,Bb as ee,Bc as s,Ca as ue,Cb as R,Cc as p,Dc as y,Fa as C,Fb as le,Gb as $,Hb as et,Ja as Ye,Ka as Ee,Ma as G,Na as se,Nc as he,Pc as de,Qb as A,Rb as f,Rc as O,Tb as g,Tc as ot,Vb as te,Wb as ie,Xb as ne,Yb as u,Yc as De,Zb as r,_b as o,aa as Q,ad as Z,ba as Ue,ca as L,cd as st,dc as tt,e as k,ec as it,f as Qe,fc as P,fd as lt,gd as dt,ha as Ke,hc as T,ia as Ze,j as me,ja as J,jd as W,la as oe,lb as a,lc as b,md as E,na as m,nc as c,nd as ce,oc as j,pc as U,qb as Je,qc as B,rb as X,rc as ae,sc as I,t as $e,ta as v,tb as _e,tc as w,ua as x,vc as nt,wb as Xe,wc as at,xa as We,xc as H,y as D,yc as rt,z as je,zc as F}from"./chunk-Z6PCVPSW.js";var oi=["input"],si=["formField"],li=["*"],ke=class{source;value;constructor(d,e){this.source=d,this.value=e}},di={provide:ht,useExisting:Ke(()=>Fe),multi:!0},Yt=new oe("MatRadioGroup"),ci=new oe("mat-radio-default-options",{providedIn:"root",factory:()=>({color:"accent",disabledInteractive:!1})}),Fe=(()=>{class i{_changeDetector=m(W);_value=null;_name=m(pe).getId("mat-radio-group-");_selected=null;_isInitialized=!1;_labelPosition="after";_disabled=!1;_required=!1;_buttonChanges;_controlValueAccessorChangeFn=()=>{};onTouched=()=>{};change=new N;_radios;color;get name(){return this._name}set name(e){this._name=e,this._updateRadioButtonNames()}get labelPosition(){return this._labelPosition}set labelPosition(e){this._labelPosition=e==="before"?"before":"after",this._markRadiosForCheck()}get value(){return this._value}set value(e){this._value!==e&&(this._value=e,this._updateSelectedRadioFromValue(),this._checkSelectedRadioButton())}_checkSelectedRadioButton(){this._selected&&!this._selected.checked&&(this._selected.checked=!0)}get selected(){return this._selected}set selected(e){this._selected=e,this.value=e?e.value:null,this._checkSelectedRadioButton()}get disabled(){return this._disabled}set disabled(e){this._disabled=e,this._markRadiosForCheck()}get required(){return this._required}set required(e){this._required=e,this._markRadiosForCheck()}get disabledInteractive(){return this._disabledInteractive}set disabledInteractive(e){this._disabledInteractive=e,this._markRadiosForCheck()}_disabledInteractive=!1;constructor(){}ngAfterContentInit(){this._isInitialized=!0,this._buttonChanges=this._radios.changes.subscribe(()=>{this.selected&&!this._radios.find(e=>e===this.selected)&&(this._selected=null)})}ngOnDestroy(){this._buttonChanges?.unsubscribe()}_touch(){this.onTouched&&this.onTouched()}_updateRadioButtonNames(){this._radios&&this._radios.forEach(e=>{e.name=this.name,e._markForCheck()})}_updateSelectedRadioFromValue(){let e=this._selected!==null&&this._selected.value===this._value;this._radios&&!e&&(this._selected=null,this._radios.forEach(t=>{t.checked=this.value===t.value,t.checked&&(this._selected=t)}))}_emitChangeEvent(){this._isInitialized&&this.change.emit(new ke(this._selected,this._value))}_markRadiosForCheck(){this._radios&&this._radios.forEach(e=>e._markForCheck())}writeValue(e){this.value=e,this._changeDetector.markForCheck()}registerOnChange(e){this._controlValueAccessorChangeFn=e}registerOnTouched(e){this.onTouched=e}setDisabledState(e){this.disabled=e,this._changeDetector.markForCheck()}static \u0275fac=function(t){return new(t||i)};static \u0275dir=R({type:i,selectors:[["mat-radio-group"]],contentQueries:function(t,n,l){if(t&1&&B(l,Ie,5),t&2){let _;I(_=w())&&(n._radios=_)}},hostAttrs:["role","radiogroup",1,"mat-mdc-radio-group"],inputs:{color:"color",name:"name",labelPosition:"labelPosition",value:"value",selected:"selected",disabled:[2,"disabled","disabled",E],required:[2,"required","required",E],disabledInteractive:[2,"disabledInteractive","disabledInteractive",E]},outputs:{change:"change"},exportAs:["matRadioGroup"],features:[de([di,{provide:Yt,useExisting:i}])]})}return i})(),Ie=(()=>{class i{_elementRef=m(G);_changeDetector=m(W);_focusMonitor=m(be);_radioDispatcher=m(wt);_defaultOptions=m(ci,{optional:!0});_ngZone=m(ue);_renderer=m(_e);_uniqueId=m(pe).getId("mat-radio-");_cleanupClick;id=this._uniqueId;name;ariaLabel;ariaLabelledby;ariaDescribedby;disableRipple=!1;tabIndex=0;get checked(){return this._checked}set checked(e){this._checked!==e&&(this._checked=e,e&&this.radioGroup&&this.radioGroup.value!==this.value?this.radioGroup.selected=this:!e&&this.radioGroup&&this.radioGroup.value===this.value&&(this.radioGroup.selected=null),e&&this._radioDispatcher.notify(this.id,this.name),this._changeDetector.markForCheck())}get value(){return this._value}set value(e){this._value!==e&&(this._value=e,this.radioGroup!==null&&(this.checked||(this.checked=this.radioGroup.value===e),this.checked&&(this.radioGroup.selected=this)))}get labelPosition(){return this._labelPosition||this.radioGroup&&this.radioGroup.labelPosition||"after"}set labelPosition(e){this._labelPosition=e}_labelPosition;get disabled(){return this._disabled||this.radioGroup!==null&&this.radioGroup.disabled}set disabled(e){this._setDisabled(e)}get required(){return this._required||this.radioGroup&&this.radioGroup.required}set required(e){e!==this._required&&this._changeDetector.markForCheck(),this._required=e}get color(){return this._color||this.radioGroup&&this.radioGroup.color||this._defaultOptions&&this._defaultOptions.color||"accent"}set color(e){this._color=e}_color;get disabledInteractive(){return this._disabledInteractive||this.radioGroup!==null&&this.radioGroup.disabledInteractive}set disabledInteractive(e){this._disabledInteractive=e}_disabledInteractive;change=new N;radioGroup;get inputId(){return`${this.id||this._uniqueId}-input`}_checked=!1;_disabled=!1;_required=!1;_value=null;_removeUniqueSelectionListener=()=>{};_previousTabIndex;_inputElement;_rippleTrigger;_noopAnimations=ge();_injector=m(We);constructor(){m(fe).load(xe);let e=m(Yt,{optional:!0}),t=m(new st("tabindex"),{optional:!0});this.radioGroup=e,this._disabledInteractive=this._defaultOptions?.disabledInteractive??!1,t&&(this.tabIndex=ce(t,0))}focus(e,t){t?this._focusMonitor.focusVia(this._inputElement,t,e):this._inputElement.nativeElement.focus(e)}_markForCheck(){this._changeDetector.markForCheck()}ngOnInit(){this.radioGroup&&(this.checked=this.radioGroup.value===this._value,this.checked&&(this.radioGroup.selected=this),this.name=this.radioGroup.name),this._removeUniqueSelectionListener=this._radioDispatcher.listen((e,t)=>{e!==this.id&&t===this.name&&(this.checked=!1)})}ngDoCheck(){this._updateTabIndex()}ngAfterViewInit(){this._updateTabIndex(),this._focusMonitor.monitor(this._elementRef,!0).subscribe(e=>{!e&&this.radioGroup&&this.radioGroup._touch()}),this._ngZone.runOutsideAngular(()=>{this._cleanupClick=this._renderer.listen(this._inputElement.nativeElement,"click",this._onInputClick)})}ngOnDestroy(){this._cleanupClick?.(),this._focusMonitor.stopMonitoring(this._elementRef),this._removeUniqueSelectionListener()}_emitChangeEvent(){this.change.emit(new ke(this,this._value))}_isRippleDisabled(){return this.disableRipple||this.disabled}_onInputInteraction(e){if(e.stopPropagation(),!this.checked&&!this.disabled){let t=this.radioGroup&&this.value!==this.radioGroup.value;this.checked=!0,this._emitChangeEvent(),this.radioGroup&&(this.radioGroup._controlValueAccessorChangeFn(this.value),t&&this.radioGroup._emitChangeEvent())}}_onTouchTargetClick(e){this._onInputInteraction(e),(!this.disabled||this.disabledInteractive)&&this._inputElement?.nativeElement.focus()}_setDisabled(e){this._disabled!==e&&(this._disabled=e,this._changeDetector.markForCheck())}_onInputClick=e=>{this.disabled&&this.disabledInteractive&&e.preventDefault()};_updateTabIndex(){let e=this.radioGroup,t;if(!e||!e.selected||this.disabled?t=this.tabIndex:t=e.selected===this?this.tabIndex:-1,t!==this._previousTabIndex){let n=this._inputElement?.nativeElement;n&&(n.setAttribute("tabindex",t+""),this._previousTabIndex=t,Je(()=>{queueMicrotask(()=>{e&&e.selected&&e.selected!==this&&document.activeElement===n&&(e.selected?._inputElement.nativeElement.focus(),document.activeElement===n&&this._inputElement.nativeElement.blur())})},{injector:this._injector}))}}static \u0275fac=function(t){return new(t||i)};static \u0275cmp=z({type:i,selectors:[["mat-radio-button"]],viewQuery:function(t,n){if(t&1&&ae(oi,5)(si,7,G),t&2){let l;I(l=w())&&(n._inputElement=l.first),I(l=w())&&(n._rippleTrigger=l.first)}},hostAttrs:[1,"mat-mdc-radio-button"],hostVars:19,hostBindings:function(t,n){t&1&&b("focus",function(){return n._inputElement.nativeElement.focus()}),t&2&&(A("id",n.id)("tabindex",null)("aria-label",null)("aria-labelledby",null)("aria-describedby",null),F("mat-primary",n.color==="primary")("mat-accent",n.color==="accent")("mat-warn",n.color==="warn")("mat-mdc-radio-checked",n.checked)("mat-mdc-radio-disabled",n.disabled)("mat-mdc-radio-disabled-interactive",n.disabledInteractive)("_mat-animation-noopable",n._noopAnimations))},inputs:{id:"id",name:"name",ariaLabel:[0,"aria-label","ariaLabel"],ariaLabelledby:[0,"aria-labelledby","ariaLabelledby"],ariaDescribedby:[0,"aria-describedby","ariaDescribedby"],disableRipple:[2,"disableRipple","disableRipple",E],tabIndex:[2,"tabIndex","tabIndex",e=>e==null?0:ce(e)],checked:[2,"checked","checked",E],value:"value",labelPosition:"labelPosition",disabled:[2,"disabled","disabled",E],required:[2,"required","required",E],color:"color",disabledInteractive:[2,"disabledInteractive","disabledInteractive",E]},outputs:{change:"change"},exportAs:["matRadioButton"],ngContentSelectors:li,decls:13,vars:17,consts:[["formField",""],["input",""],["mat-internal-form-field","",3,"labelPosition"],[1,"mdc-radio"],["aria-hidden","true",1,"mat-mdc-radio-touch-target",3,"click"],["type","radio","aria-invalid","false",1,"mdc-radio__native-control",3,"change","id","checked","disabled","required"],["aria-hidden","true",1,"mdc-radio__background"],[1,"mdc-radio__outer-circle"],[1,"mdc-radio__inner-circle"],["mat-ripple","","aria-hidden","true",1,"mat-radio-ripple","mat-focus-indicator",3,"matRippleTrigger","matRippleDisabled","matRippleCentered"],[1,"mat-ripple-element","mat-radio-persistent-ripple"],[1,"mdc-label",3,"for"]],template:function(t,n){t&1&&(j(),r(0,"div",2,0)(2,"div",3)(3,"div",4),b("click",function(_){return n._onTouchTargetClick(_)}),o(),r(4,"input",5,1),b("change",function(_){return n._onInputInteraction(_)}),o(),r(6,"div",6),M(7,"div",7)(8,"div",8),o(),r(9,"div",9),M(10,"div",10),o()(),r(11,"label",11),U(12),o()()),t&2&&(u("labelPosition",n.labelPosition),a(2),F("mdc-radio--disabled",n.disabled),a(2),u("id",n.inputId)("checked",n.checked)("disabled",n.disabled&&!n.disabledInteractive)("required",n.required),A("name",n.name)("value",n.value)("aria-label",n.ariaLabel)("aria-labelledby",n.ariaLabelledby)("aria-describedby",n.ariaDescribedby)("aria-disabled",n.disabled&&n.disabledInteractive?"true":null),a(5),u("matRippleTrigger",n._rippleTrigger.nativeElement)("matRippleDisabled",n._isRippleDisabled())("matRippleCentered",!0),a(2),u("for",n.inputId))},dependencies:[ve,Bt],styles:[`.mat-mdc-radio-button {
  -webkit-tap-highlight-color: transparent;
}
.mat-mdc-radio-button .mdc-radio {
  display: inline-block;
  position: relative;
  flex: 0 0 auto;
  box-sizing: content-box;
  width: 20px;
  height: 20px;
  cursor: pointer;
  will-change: opacity, transform, border-color, color;
  padding: calc((var(--mat-radio-state-layer-size, 40px) - 20px) / 2);
}
.mat-mdc-radio-button .mdc-radio:hover > .mdc-radio__native-control:not([disabled]):not(:focus) ~ .mdc-radio__background::before {
  opacity: 0.04;
  transform: scale(1);
}
.mat-mdc-radio-button .mdc-radio:hover > .mdc-radio__native-control:not([disabled]) ~ .mdc-radio__background > .mdc-radio__outer-circle {
  border-color: var(--mat-radio-unselected-hover-icon-color, var(--mat-sys-on-surface));
}
.mat-mdc-radio-button .mdc-radio:hover > .mdc-radio__native-control:enabled:checked + .mdc-radio__background > .mdc-radio__outer-circle {
  border-color: var(--mat-radio-selected-hover-icon-color, var(--mat-sys-primary));
}
.mat-mdc-radio-button .mdc-radio:hover > .mdc-radio__native-control:enabled:checked + .mdc-radio__background > .mdc-radio__inner-circle {
  background-color: var(--mat-radio-selected-hover-icon-color, var(--mat-sys-primary, currentColor));
}
.mat-mdc-radio-button .mdc-radio:active > .mdc-radio__native-control:enabled:not(:checked) + .mdc-radio__background > .mdc-radio__outer-circle {
  border-color: var(--mat-radio-unselected-pressed-icon-color, var(--mat-sys-on-surface));
}
.mat-mdc-radio-button .mdc-radio:active > .mdc-radio__native-control:enabled:checked + .mdc-radio__background > .mdc-radio__outer-circle {
  border-color: var(--mat-radio-selected-pressed-icon-color, var(--mat-sys-primary));
}
.mat-mdc-radio-button .mdc-radio:active > .mdc-radio__native-control:enabled:checked + .mdc-radio__background > .mdc-radio__inner-circle {
  background-color: var(--mat-radio-selected-pressed-icon-color, var(--mat-sys-primary, currentColor));
}
.mat-mdc-radio-button .mdc-radio__background {
  display: inline-block;
  position: relative;
  box-sizing: border-box;
  width: 20px;
  height: 20px;
}
.mat-mdc-radio-button .mdc-radio__background::before {
  position: absolute;
  transform: scale(0, 0);
  border-radius: 50%;
  opacity: 0;
  pointer-events: none;
  content: "";
  transition: opacity 90ms cubic-bezier(0.4, 0, 0.6, 1), transform 90ms cubic-bezier(0.4, 0, 0.6, 1);
  width: var(--mat-radio-state-layer-size, 40px);
  height: var(--mat-radio-state-layer-size, 40px);
  top: calc(-1 * (var(--mat-radio-state-layer-size, 40px) - 20px) / 2);
  left: calc(-1 * (var(--mat-radio-state-layer-size, 40px) - 20px) / 2);
}
.mat-mdc-radio-button .mdc-radio__outer-circle {
  position: absolute;
  top: 0;
  left: 0;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  border-width: 2px;
  border-style: solid;
  border-radius: 50%;
  transition: border-color 90ms cubic-bezier(0.4, 0, 0.6, 1);
}
.mat-mdc-radio-button .mdc-radio__inner-circle {
  position: absolute;
  top: 0;
  left: 0;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  transform: scale(0);
  border-radius: 50%;
  transition: transform 90ms cubic-bezier(0.4, 0, 0.6, 1), background-color 90ms cubic-bezier(0.4, 0, 0.6, 1);
}
@media (forced-colors: active) {
  .mat-mdc-radio-button .mdc-radio__inner-circle {
    background-color: CanvasText !important;
  }
}
.mat-mdc-radio-button .mdc-radio__native-control {
  position: absolute;
  margin: 0;
  padding: 0;
  opacity: 0;
  top: 0;
  right: 0;
  left: 0;
  cursor: inherit;
  z-index: 1;
  width: var(--mat-radio-state-layer-size, 40px);
  height: var(--mat-radio-state-layer-size, 40px);
}
.mat-mdc-radio-button .mdc-radio__native-control:checked + .mdc-radio__background, .mat-mdc-radio-button .mdc-radio__native-control:disabled + .mdc-radio__background {
  transition: opacity 90ms cubic-bezier(0, 0, 0.2, 1), transform 90ms cubic-bezier(0, 0, 0.2, 1);
}
.mat-mdc-radio-button .mdc-radio__native-control:checked + .mdc-radio__background > .mdc-radio__outer-circle, .mat-mdc-radio-button .mdc-radio__native-control:disabled + .mdc-radio__background > .mdc-radio__outer-circle {
  transition: border-color 90ms cubic-bezier(0, 0, 0.2, 1);
}
.mat-mdc-radio-button .mdc-radio__native-control:checked + .mdc-radio__background > .mdc-radio__inner-circle, .mat-mdc-radio-button .mdc-radio__native-control:disabled + .mdc-radio__background > .mdc-radio__inner-circle {
  transition: transform 90ms cubic-bezier(0, 0, 0.2, 1), background-color 90ms cubic-bezier(0, 0, 0.2, 1);
}
.mat-mdc-radio-button .mdc-radio__native-control:focus + .mdc-radio__background::before {
  transform: scale(1);
  opacity: 0.12;
  transition: opacity 90ms cubic-bezier(0, 0, 0.2, 1), transform 90ms cubic-bezier(0, 0, 0.2, 1);
}
.mat-mdc-radio-button .mdc-radio__native-control:disabled:not(:checked) + .mdc-radio__background > .mdc-radio__outer-circle {
  border-color: var(--mat-radio-disabled-unselected-icon-color, var(--mat-sys-on-surface));
  opacity: var(--mat-radio-disabled-unselected-icon-opacity, 0.38);
}
.mat-mdc-radio-button .mdc-radio__native-control:disabled + .mdc-radio__background {
  cursor: default;
}
.mat-mdc-radio-button .mdc-radio__native-control:disabled + .mdc-radio__background > .mdc-radio__outer-circle {
  border-color: var(--mat-radio-disabled-selected-icon-color, var(--mat-sys-on-surface));
  opacity: var(--mat-radio-disabled-selected-icon-opacity, 0.38);
}
.mat-mdc-radio-button .mdc-radio__native-control:disabled + .mdc-radio__background > .mdc-radio__inner-circle {
  background-color: var(--mat-radio-disabled-selected-icon-color, var(--mat-sys-on-surface, currentColor));
  opacity: var(--mat-radio-disabled-selected-icon-opacity, 0.38);
}
.mat-mdc-radio-button .mdc-radio__native-control:enabled:not(:checked) + .mdc-radio__background > .mdc-radio__outer-circle {
  border-color: var(--mat-radio-unselected-icon-color, var(--mat-sys-on-surface-variant));
}
.mat-mdc-radio-button .mdc-radio__native-control:enabled:checked + .mdc-radio__background > .mdc-radio__outer-circle {
  border-color: var(--mat-radio-selected-icon-color, var(--mat-sys-primary));
}
.mat-mdc-radio-button .mdc-radio__native-control:enabled:checked + .mdc-radio__background > .mdc-radio__inner-circle {
  background-color: var(--mat-radio-selected-icon-color, var(--mat-sys-primary, currentColor));
}
.mat-mdc-radio-button .mdc-radio__native-control:enabled:focus:checked + .mdc-radio__background > .mdc-radio__outer-circle {
  border-color: var(--mat-radio-selected-focus-icon-color, var(--mat-sys-primary));
}
.mat-mdc-radio-button .mdc-radio__native-control:enabled:focus:checked + .mdc-radio__background > .mdc-radio__inner-circle {
  background-color: var(--mat-radio-selected-focus-icon-color, var(--mat-sys-primary, currentColor));
}
.mat-mdc-radio-button .mdc-radio__native-control:checked + .mdc-radio__background > .mdc-radio__inner-circle {
  transform: scale(0.5);
  transition: transform 90ms cubic-bezier(0, 0, 0.2, 1), background-color 90ms cubic-bezier(0, 0, 0.2, 1);
}
.mat-mdc-radio-button.mat-mdc-radio-disabled-interactive .mdc-radio--disabled {
  pointer-events: auto;
}
.mat-mdc-radio-button.mat-mdc-radio-disabled-interactive .mdc-radio--disabled .mdc-radio__native-control:not(:checked) + .mdc-radio__background > .mdc-radio__outer-circle {
  border-color: var(--mat-radio-disabled-unselected-icon-color, var(--mat-sys-on-surface));
  opacity: var(--mat-radio-disabled-unselected-icon-opacity, 0.38);
}
.mat-mdc-radio-button.mat-mdc-radio-disabled-interactive .mdc-radio--disabled:hover .mdc-radio__native-control:checked + .mdc-radio__background > .mdc-radio__outer-circle,
.mat-mdc-radio-button.mat-mdc-radio-disabled-interactive .mdc-radio--disabled .mdc-radio__native-control:checked:focus + .mdc-radio__background > .mdc-radio__outer-circle,
.mat-mdc-radio-button.mat-mdc-radio-disabled-interactive .mdc-radio--disabled .mdc-radio__native-control + .mdc-radio__background > .mdc-radio__outer-circle {
  border-color: var(--mat-radio-disabled-selected-icon-color, var(--mat-sys-on-surface));
  opacity: var(--mat-radio-disabled-selected-icon-opacity, 0.38);
}
.mat-mdc-radio-button.mat-mdc-radio-disabled-interactive .mdc-radio--disabled:hover .mdc-radio__native-control:checked + .mdc-radio__background > .mdc-radio__inner-circle,
.mat-mdc-radio-button.mat-mdc-radio-disabled-interactive .mdc-radio--disabled .mdc-radio__native-control:checked:focus + .mdc-radio__background > .mdc-radio__inner-circle,
.mat-mdc-radio-button.mat-mdc-radio-disabled-interactive .mdc-radio--disabled .mdc-radio__native-control + .mdc-radio__background > .mdc-radio__inner-circle {
  background-color: var(--mat-radio-disabled-selected-icon-color, var(--mat-sys-on-surface, currentColor));
  opacity: var(--mat-radio-disabled-selected-icon-opacity, 0.38);
}
.mat-mdc-radio-button._mat-animation-noopable .mdc-radio__background::before,
.mat-mdc-radio-button._mat-animation-noopable .mdc-radio__outer-circle,
.mat-mdc-radio-button._mat-animation-noopable .mdc-radio__inner-circle {
  transition: none !important;
}
.mat-mdc-radio-button label {
  cursor: pointer;
}
.mat-mdc-radio-button label:empty {
  display: none;
}
.mat-mdc-radio-button .mdc-radio__background::before {
  background-color: var(--mat-radio-ripple-color, var(--mat-sys-on-surface));
}
.mat-mdc-radio-button.mat-mdc-radio-checked .mat-ripple-element,
.mat-mdc-radio-button.mat-mdc-radio-checked .mdc-radio__background::before {
  background-color: var(--mat-radio-checked-ripple-color, var(--mat-sys-primary));
}
.mat-mdc-radio-button.mat-mdc-radio-disabled-interactive .mdc-radio--disabled .mat-ripple-element,
.mat-mdc-radio-button.mat-mdc-radio-disabled-interactive .mdc-radio--disabled .mdc-radio__background::before {
  background-color: var(--mat-radio-ripple-color, var(--mat-sys-on-surface));
}
.mat-mdc-radio-button .mat-internal-form-field {
  color: var(--mat-radio-label-text-color, var(--mat-sys-on-surface));
  font-family: var(--mat-radio-label-text-font, var(--mat-sys-body-medium-font));
  line-height: var(--mat-radio-label-text-line-height, var(--mat-sys-body-medium-line-height));
  font-size: var(--mat-radio-label-text-size, var(--mat-sys-body-medium-size));
  letter-spacing: var(--mat-radio-label-text-tracking, var(--mat-sys-body-medium-tracking));
  font-weight: var(--mat-radio-label-text-weight, var(--mat-sys-body-medium-weight));
}
.mat-mdc-radio-button .mdc-radio--disabled + label {
  color: var(--mat-radio-disabled-label-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}
.mat-mdc-radio-button .mat-radio-ripple {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
  border-radius: 50%;
}
.mat-mdc-radio-button .mat-radio-ripple > .mat-ripple-element {
  opacity: 0.14;
}
.mat-mdc-radio-button .mat-radio-ripple::before {
  border-radius: 50%;
}
.mat-mdc-radio-button .mdc-radio > .mdc-radio__native-control:focus:enabled:not(:checked) ~ .mdc-radio__background > .mdc-radio__outer-circle {
  border-color: var(--mat-radio-unselected-focus-icon-color, var(--mat-sys-on-surface));
}
.mat-mdc-radio-button.cdk-focused .mat-focus-indicator::before {
  content: "";
}

.mat-mdc-radio-disabled {
  cursor: default;
  pointer-events: none;
}
.mat-mdc-radio-disabled.mat-mdc-radio-disabled-interactive {
  pointer-events: auto;
}

.mat-mdc-radio-touch-target {
  position: absolute;
  top: 50%;
  left: 50%;
  height: var(--mat-radio-touch-target-size, 48px);
  width: var(--mat-radio-touch-target-size, 48px);
  transform: translate(-50%, -50%);
  display: var(--mat-radio-touch-target-display, block);
}
[dir=rtl] .mat-mdc-radio-touch-target {
  left: auto;
  right: 50%;
  transform: translate(50%, -50%);
}
`],encapsulation:2,changeDetection:0})}return i})(),Jt=(()=>{class i{static \u0275fac=function(t){return new(t||i)};static \u0275mod=ee({type:i});static \u0275inj=J({imports:[ye,Ie,re]})}return i})();var ui=["*"];function _i(i,d){i&1&&U(0)}var Ve=(()=>{class i{_elementRef=m(G);constructor(){}focus(){this._elementRef.nativeElement.focus()}static \u0275fac=function(t){return new(t||i)};static \u0275dir=R({type:i,selectors:[["","cdkStepHeader",""]],hostAttrs:["role","tab"]})}return i})(),Ne=(()=>{class i{template=m(X);constructor(){}static \u0275fac=function(t){return new(t||i)};static \u0275dir=R({type:i,selectors:[["","cdkStepLabel",""]]})}return i})();var Y={NUMBER:"number",EDIT:"edit",DONE:"done",ERROR:"error"},hi=new oe("STEPPER_GLOBAL_OPTIONS"),we=(()=>{class i{_stepperOptions;_stepper=m(Me);_displayDefaultIndicatorType;stepLabel;_childForms;content;stepControl;get interacted(){return this._interacted()}set interacted(e){this._interacted.set(e)}_interacted=C(!1);interactedStream=new N;label;errorMessage;ariaLabel;ariaLabelledby;get state(){return this._state()}set state(e){this._state.set(e)}_state=C(void 0);get editable(){return this._editable()}set editable(e){this._editable.set(e)}_editable=C(!0);optional=!1;get completed(){let e=this._completedOverride(),t=this._interacted();return e??(t&&(!this.stepControl||this.stepControl.valid))}set completed(e){this._completedOverride.set(e)}_completedOverride=C(null);index=C(-1);isSelected=Z(()=>this._stepper.selectedIndex===this.index());indicatorType=Z(()=>{let e=this.isSelected(),t=this.completed,n=this._state()??Y.NUMBER,l=this._editable();return this._showError()&&this.hasError&&!e?Y.ERROR:this._displayDefaultIndicatorType?!t||e?Y.NUMBER:l?Y.EDIT:Y.DONE:t&&!e?Y.DONE:t&&e?n:l&&e?Y.EDIT:n});isNavigable=Z(()=>{let e=this.isSelected();return this.completed||e||!this._stepper.linear});get hasError(){let e=this._customError();return e??this._getDefaultError()}set hasError(e){this._customError.set(e)}_customError=C(null);_getDefaultError(){return this.interacted&&!!this.stepControl?.invalid}constructor(){let e=m(hi,{optional:!0});this._stepperOptions=e||{},this._displayDefaultIndicatorType=this._stepperOptions.displayDefaultIndicatorType!==!1}select(){this._stepper.selected=this}reset(){this._interacted.set(!1),this._completedOverride()!=null&&this._completedOverride.set(!1),this._customError()!=null&&this._customError.set(!1),this.stepControl&&(this._childForms?.forEach(e=>e.resetForm?.()),this.stepControl.reset())}ngOnChanges(){this._stepper._stateChanged()}_markAsInteracted(){this._interacted()||(this._interacted.set(!0),this.interactedStream.emit(this))}_showError(){return this._stepperOptions.showError??this._customError()!=null}static \u0275fac=function(t){return new(t||i)};static \u0275cmp=z({type:i,selectors:[["cdk-step"]],contentQueries:function(t,n,l){if(t&1&&B(l,Ne,5)(l,ft,5),t&2){let _;I(_=w())&&(n.stepLabel=_.first),I(_=w())&&(n._childForms=_)}},viewQuery:function(t,n){if(t&1&&ae(X,7),t&2){let l;I(l=w())&&(n.content=l.first)}},inputs:{stepControl:"stepControl",label:"label",errorMessage:"errorMessage",ariaLabel:[0,"aria-label","ariaLabel"],ariaLabelledby:[0,"aria-labelledby","ariaLabelledby"],state:"state",editable:[2,"editable","editable",E],optional:[2,"optional","optional",E],completed:[2,"completed","completed",E],hasError:[2,"hasError","hasError",E]},outputs:{interactedStream:"interacted"},exportAs:["cdkStep"],features:[Ye],ngContentSelectors:ui,decls:1,vars:0,template:function(t,n){t&1&&(j(),et(0,_i,1,0,"ng-template"))},encapsulation:2,changeDetection:0})}return i})(),Me=(()=>{class i{_dir=m(zt,{optional:!0});_changeDetectorRef=m(W);_elementRef=m(G);_destroyed=new me;_keyManager;_steps;steps=new se;_stepHeader;_sortedHeaders=new se;get linear(){return this._linear()}set linear(e){this._linear.set(e)}_linear=C(!1);get selectedIndex(){return this._selectedIndex()}set selectedIndex(e){this._steps?(this._isValidIndex(e),this.selectedIndex!==e&&(this.selected?._markAsInteracted(),!this._anyControlsInvalidOrPending(e)&&(e>=this.selectedIndex||this.steps.toArray()[e].editable)&&this._updateSelectedItemIndex(e))):this._selectedIndex.set(e)}_selectedIndex=C(0);get selected(){return this.steps?this.steps.toArray()[this.selectedIndex]:void 0}set selected(e){this.selectedIndex=e&&this.steps?this.steps.toArray().indexOf(e):-1}selectionChange=new N;selectedIndexChange=new N;_groupId=m(pe).getId("cdk-stepper-");get orientation(){return this._orientation}set orientation(e){this._orientation=e,this._keyManager&&this._keyManager.withVerticalOrientation(e==="vertical")}_orientation="horizontal";constructor(){}ngAfterContentInit(){this._steps.changes.pipe(Q(this._steps),L(this._destroyed)).subscribe(e=>{this.steps.reset(e.filter(t=>t._stepper===this)),this.steps.forEach((t,n)=>t.index.set(n)),this.steps.notifyOnChanges()})}ngAfterViewInit(){if(this._stepHeader.changes.pipe(Q(this._stepHeader),L(this._destroyed)).subscribe(e=>{this._sortedHeaders.reset(e.toArray().sort((t,n)=>t._elementRef.nativeElement.compareDocumentPosition(n._elementRef.nativeElement)&Node.DOCUMENT_POSITION_FOLLOWING?-1:1)),this._sortedHeaders.notifyOnChanges()}),this._keyManager=new Ot(this._sortedHeaders).withWrap().withHomeAndEnd().withVerticalOrientation(this._orientation==="vertical"),this._keyManager.updateActiveItem(this.selectedIndex),(this._dir?this._dir.change:$e()).pipe(Q(this._layoutDirection()),L(this._destroyed)).subscribe(e=>this._keyManager?.withHorizontalOrientation(e)),this._keyManager.updateActiveItem(this.selectedIndex),this.steps.changes.subscribe(()=>{this.selected||this._selectedIndex.set(Math.max(this.selectedIndex-1,0))}),this._isValidIndex(this.selectedIndex)||this._selectedIndex.set(0),this.linear&&this.selectedIndex>0){let e=this.steps.toArray().slice(0,this._selectedIndex());for(let t of e)t._markAsInteracted()}}ngOnDestroy(){this._keyManager?.destroy(),this.steps.destroy(),this._sortedHeaders.destroy(),this._destroyed.next(),this._destroyed.complete()}next(){this.selectedIndex=Math.min(this._selectedIndex()+1,this.steps.length-1)}previous(){this.selectedIndex=Math.max(this._selectedIndex()-1,0)}reset(){this._updateSelectedItemIndex(0),this.steps.forEach(e=>e.reset()),this._stateChanged()}_getStepLabelId(e){return`${this._groupId}-label-${e}`}_getStepContentId(e){return`${this._groupId}-content-${e}`}_stateChanged(){this._changeDetectorRef.markForCheck()}_getAnimationDirection(e){let t=e-this._selectedIndex();return t<0?this._layoutDirection()==="rtl"?"next":"previous":t>0?this._layoutDirection()==="rtl"?"previous":"next":"current"}_getFocusIndex(){return this._keyManager?this._keyManager.activeItemIndex:this._selectedIndex()}_updateSelectedItemIndex(e){let t=this.steps.toArray(),n=this._selectedIndex();this.selectionChange.emit({selectedIndex:e,previouslySelectedIndex:n,selectedStep:t[e],previouslySelectedStep:t[n]}),this._keyManager&&(this._containsFocus()?this._keyManager.setActiveItem(e):this._keyManager.updateActiveItem(e)),this._selectedIndex.set(e),this.selectedIndexChange.emit(e),this._stateChanged()}_onKeydown(e){let t=Tt(e),n=e.keyCode,l=this._keyManager;l?.activeItemIndex!=null&&!t&&(n===32||n===13)?(this.selectedIndex=l.activeItemIndex,e.preventDefault()):l?.setFocusOrigin("keyboard").onKeydown(e)}_anyControlsInvalidOrPending(e){return this.linear&&e>=0?this.steps.toArray().slice(0,e).some(t=>{let n=t.stepControl;return(n?n.invalid||n.pending||!t.interacted:!t.completed)&&!t.optional&&!t._completedOverride()}):!1}_layoutDirection(){return this._dir&&this._dir.value==="rtl"?"rtl":"ltr"}_containsFocus(){let e=this._elementRef.nativeElement,t=Mt();return e===t||e.contains(t)}_isValidIndex(e){return e>-1&&(!this.steps||e<this.steps.length)}static \u0275fac=function(t){return new(t||i)};static \u0275dir=R({type:i,selectors:[["","cdkStepper",""]],contentQueries:function(t,n,l){if(t&1&&B(l,we,5)(l,Ve,5),t&2){let _;I(_=w())&&(n._steps=_),I(_=w())&&(n._stepHeader=_)}},inputs:{linear:[2,"linear","linear",E],selectedIndex:[2,"selectedIndex","selectedIndex",ce],selected:"selected",orientation:"orientation"},outputs:{selectionChange:"selectionChange",selectedIndexChange:"selectedIndexChange"},exportAs:["cdkStepper"]})}return i})();var Xt=(()=>{class i{static \u0275fac=function(t){return new(t||i)};static \u0275mod=ee({type:i});static \u0275inj=J({imports:[re]})}return i})();var bi=(i,d,e)=>({index:i,active:d,optional:e});function fi(i,d){if(i&1&&P(0,2),i&2){let e=c();u("ngTemplateOutlet",e.iconOverrides[e.state])("ngTemplateOutletContext",ot(2,bi,e.index,e.active,e.optional))}}function gi(i,d){if(i&1&&(r(0,"span",7),s(1),o()),i&2){let e=c(2);a(),p(e._getDefaultTextForState(e.state))}}function vi(i,d){if(i&1&&(r(0,"span",8),s(1),o()),i&2){let e=c(3);a(),p(e._intl.completedLabel)}}function xi(i,d){if(i&1&&(r(0,"span",8),s(1),o()),i&2){let e=c(3);a(),p(e._intl.editableLabel)}}function yi(i,d){if(i&1&&(f(0,vi,2,1,"span",8)(1,xi,2,1,"span",8),r(2,"mat-icon",7),s(3),o()),i&2){let e=c(2);g(e.state==="done"?0:e.state==="edit"?1:-1),a(3),p(e._getDefaultTextForState(e.state))}}function Ci(i,d){if(i&1&&f(0,gi,2,1,"span",7)(1,yi,4,2),i&2){let e,t=c();g((e=t.state)==="number"?0:1)}}function Si(i,d){i&1&&(r(0,"div",4),P(1,9),o()),i&2&&(a(),u("ngTemplateOutlet",d.template))}function ki(i,d){if(i&1&&(r(0,"div",4),s(1),o()),i&2){let e=c();a(),p(e.label)}}function Ii(i,d){if(i&1&&(r(0,"div",5),s(1),o()),i&2){let e=c();a(),p(e._intl.optionalLabel)}}function wi(i,d){if(i&1&&(r(0,"div",6),s(1),o()),i&2){let e=c();a(),p(e.errorMessage)}}var ei=["*"];function Mi(i,d){}function Ei(i,d){if(i&1&&(U(0),$(1,Mi,0,0,"ng-template",0)),i&2){let e=c();a(),u("cdkPortalOutlet",e._portal)}}var Di=["animatedContainer"],ti=i=>({steps:i}),ii=i=>({step:i});function Ti(i,d){i&1&&U(0)}function Oi(i,d){if(i&1&&(r(0,"div",5),P(1,9)(2,6),o()),i&2){let e=c(2),t=H(6);a(),u("ngTemplateOutlet",e.headerPrefix()),a(),u("ngTemplateOutlet",t)("ngTemplateOutletContext",O(3,ti,e.steps))}}function zi(i,d){if(i&1&&P(0,6),i&2){let e=c(2),t=H(6);u("ngTemplateOutlet",t)("ngTemplateOutletContext",O(2,ti,e.steps))}}function Ri(i,d){if(i&1&&(r(0,"div",10,2),P(2,9),o()),i&2){let e=d.$implicit,t=d.$index,n=c(2);K("mat-horizontal-stepper-content-"+n._getAnimationDirection(t)),u("id",n._getStepContentId(t)),A("aria-labelledby",n._getStepLabelId(t))("inert",n.selectedIndex===t?null:""),a(2),u("ngTemplateOutlet",e.content)}}function Pi(i,d){if(i&1&&(r(0,"div",3),f(1,Oi,3,5,"div",5)(2,zi,1,4,"ng-container",6),r(3,"div",7),ie(4,Ri,3,6,"div",8,te),o()()),i&2){let e=c();a(),g(e.headerPrefix()?1:2),a(3),ne(e.steps)}}function Fi(i,d){if(i&1&&P(0,9),i&2){let e=c(2);u("ngTemplateOutlet",e.headerPrefix())}}function Vi(i,d){if(i&1&&(r(0,"div",11),P(1,6),r(2,"div",12,2)(4,"div",13)(5,"div",14),P(6,9),o()()()()),i&2){let e=d.$implicit,t=d.$index,n=d.$index,l=d.$count,_=c(2),q=H(4);a(),u("ngTemplateOutlet",q)("ngTemplateOutletContext",O(11,ii,e)),a(),F("mat-stepper-vertical-line",n!==l-1)("mat-vertical-content-container-active",_.selectedIndex===t),A("inert",_.selectedIndex===t?null:"")("aria-label",_.ariaLabel),a(2),u("id",_._getStepContentId(t)),A("aria-labelledby",_._getStepLabelId(t)),a(2),u("ngTemplateOutlet",e.content)}}function Ni(i,d){if(i&1&&(r(0,"div",4),f(1,Fi,1,1,"ng-container",9),ie(2,Vi,7,13,"div",11,te),o()),i&2){let e=c();a(),g(e.headerPrefix()?1:-1),a(),ne(e.steps)}}function Ai(i,d){if(i&1){let e=T();r(0,"mat-step-header",15),b("click",function(){let n=v(e).step;return x(n.select())})("keydown",function(n){v(e);let l=c();return x(l._onKeydown(n))}),o()}if(i&2){let e=d.step,t=c();F("mat-horizontal-stepper-header",t.orientation==="horizontal")("mat-vertical-stepper-header",t.orientation==="vertical"),u("tabIndex",t._getFocusIndex()===e.index()?0:-1)("id",t._getStepLabelId(e.index()))("index",e.index())("state",e.indicatorType())("label",e.stepLabel||e.label)("selected",e.isSelected())("active",e.isNavigable())("optional",e.optional)("errorMessage",e.errorMessage)("iconOverrides",t._iconOverrides)("disableRipple",t.disableRipple||!e.isNavigable())("color",e.color||t.color),A("role",t.orientation==="horizontal"?"tab":"button")("aria-posinset",t.orientation==="horizontal"?e.index()+1:null)("aria-setsize",t.orientation==="horizontal"?t.steps.length:null)("aria-selected",t.orientation==="horizontal"?e.isSelected():null)("aria-current",t.orientation==="vertical"&&e.isSelected()?"step":null)("aria-disabled",t.orientation==="vertical"&&e.isSelected()?"true":null)("aria-expanded",t.orientation==="vertical"?e.isSelected():null)("aria-controls",t._getStepContentId(e.index()))("aria-label",e.ariaLabel||null)("aria-labelledby",!e.ariaLabel&&e.ariaLabelledby?e.ariaLabelledby:null)("aria-disabled",e.isNavigable()?null:!0)}}function Li(i,d){i&1&&M(0,"div",17)}function Gi(i,d){if(i&1&&(P(0,6),f(1,Li,1,0,"div",17)),i&2){let e=d.$implicit,t=d.$index,n=d.$count;c(2);let l=H(4);u("ngTemplateOutlet",l)("ngTemplateOutletContext",O(3,ii,e)),a(),g(t!==n-1?1:-1)}}function Bi(i,d){if(i&1&&(r(0,"div",16),ie(1,Gi,2,5,null,null,te),o()),i&2){let e=d.steps,t=c();A("aria-label",t.ariaLabel),a(),ne(e)}}var Ae=(()=>{class i extends Ne{static \u0275fac=(()=>{let e;return function(n){return(e||(e=Ee(i)))(n||i)}})();static \u0275dir=R({type:i,selectors:[["","matStepLabel",""]],features:[le]})}return i})(),Hi=(()=>{class i{changes=new me;optionalLabel="Optional";completedLabel="Completed";editableLabel="Editable";static \u0275fac=function(t){return new(t||i)};static \u0275prov=Ze({token:i,factory:i.\u0275fac,providedIn:"root"})}return i})(),Le=(()=>{class i extends Ve{_intl=m(Hi);_focusMonitor=m(be);_intlSubscription;state;label;errorMessage;iconOverrides;index;selected=!1;active=!1;optional=!1;disableRipple=!1;color;constructor(){super();let e=m(fe);e.load(xe),e.load(Dt);let t=m(W);this._intlSubscription=this._intl.changes.subscribe(()=>t.markForCheck())}ngAfterViewInit(){this._focusMonitor.monitor(this._elementRef,!0)}ngOnDestroy(){this._intlSubscription.unsubscribe(),this._focusMonitor.stopMonitoring(this._elementRef)}focus(e,t){e?this._focusMonitor.focusVia(this._elementRef,e,t):this._elementRef.nativeElement.focus(t)}_stringLabel(){return this.label instanceof Ae?null:this.label}_templateLabel(){return this.label instanceof Ae?this.label:null}_getHostElement(){return this._elementRef.nativeElement}_getDefaultTextForState(e){return e=="number"?`${this.index+1}`:e=="edit"?"create":e=="error"?"warning":e}_hasEmptyLabel(){return!this._stringLabel()&&!this._templateLabel()&&!this._hasOptionalLabel()&&!this._hasErrorLabel()}_hasOptionalLabel(){return this.optional&&this.state!=="error"}_hasErrorLabel(){return this.state==="error"}static \u0275fac=function(t){return new(t||i)};static \u0275cmp=z({type:i,selectors:[["mat-step-header"]],hostAttrs:["role","",1,"mat-step-header"],hostVars:4,hostBindings:function(t,n){t&2&&(K("mat-"+(n.color||"primary")),F("mat-step-header-empty-label",n._hasEmptyLabel()))},inputs:{state:"state",label:"label",errorMessage:"errorMessage",iconOverrides:"iconOverrides",index:"index",selected:"selected",active:"active",optional:"optional",disableRipple:"disableRipple",color:"color"},features:[le],decls:10,vars:17,consts:[["matRipple","",1,"mat-step-header-ripple","mat-focus-indicator",3,"matRippleTrigger","matRippleDisabled"],[1,"mat-step-icon-content"],[3,"ngTemplateOutlet","ngTemplateOutletContext"],[1,"mat-step-label"],[1,"mat-step-text-label"],[1,"mat-step-optional"],[1,"mat-step-sub-label-error"],["aria-hidden","true"],[1,"cdk-visually-hidden"],[3,"ngTemplateOutlet"]],template:function(t,n){if(t&1&&(M(0,"div",0),r(1,"div")(2,"div",1),f(3,fi,1,6,"ng-container",2)(4,Ci,2,1),o()(),r(5,"div",3),f(6,Si,2,1,"div",4)(7,ki,2,1,"div",4),f(8,Ii,2,1,"div",5),f(9,wi,2,1,"div",6),o()),t&2){let l;u("matRippleTrigger",n._getHostElement())("matRippleDisabled",n.disableRipple),a(),K(he("mat-step-icon-state-",n.state," mat-step-icon")),F("mat-step-icon-selected",n.selected),a(2),g(n.iconOverrides&&n.iconOverrides[n.state]?3:4),a(2),F("mat-step-label-active",n.active)("mat-step-label-selected",n.selected)("mat-step-label-error",n.state=="error"),a(),g((l=n._templateLabel())?6:n._stringLabel()?7:-1,l),a(2),g(n._hasOptionalLabel()?8:-1),a(),g(n._hasErrorLabel()?9:-1)}},dependencies:[ve,Te,Se],styles:[`.mat-step-header {
  overflow: hidden;
  outline: none;
  cursor: pointer;
  position: relative;
  box-sizing: content-box;
  -webkit-tap-highlight-color: transparent;
}
.mat-step-header:focus-visible .mat-focus-indicator::before {
  content: "";
}
.mat-step-header:hover[aria-disabled=true] {
  cursor: default;
}
.mat-step-header:hover:not([aria-disabled]), .mat-step-header:hover[aria-disabled=false] {
  background-color: var(--mat-stepper-header-hover-state-layer-color, color-mix(in srgb, var(--mat-sys-on-surface) calc(var(--mat-sys-hover-state-layer-opacity) * 100%), transparent));
  border-radius: var(--mat-stepper-header-hover-state-layer-shape, var(--mat-sys-corner-medium));
}
.mat-step-header.cdk-keyboard-focused, .mat-step-header.cdk-program-focused {
  background-color: var(--mat-stepper-header-focus-state-layer-color, color-mix(in srgb, var(--mat-sys-on-surface) calc(var(--mat-sys-focus-state-layer-opacity) * 100%), transparent));
  border-radius: var(--mat-stepper-header-focus-state-layer-shape, var(--mat-sys-corner-medium));
}
@media (hover: none) {
  .mat-step-header:hover {
    background: none;
  }
}
@media (forced-colors: active) {
  .mat-step-header {
    outline: solid 1px;
  }
  .mat-step-header[aria-selected=true] .mat-step-label {
    text-decoration: underline;
  }
  .mat-step-header[aria-disabled=true] {
    outline-color: GrayText;
  }
  .mat-step-header[aria-disabled=true] .mat-step-label,
  .mat-step-header[aria-disabled=true] .mat-step-icon,
  .mat-step-header[aria-disabled=true] .mat-step-optional {
    color: GrayText;
  }
}

.mat-step-optional {
  font-size: 12px;
  color: var(--mat-stepper-header-optional-label-text-color, var(--mat-sys-on-surface-variant));
}

.mat-step-sub-label-error {
  font-size: 12px;
  font-weight: normal;
}

.mat-step-icon {
  border-radius: 50%;
  height: 24px;
  width: 24px;
  flex-shrink: 0;
  position: relative;
  color: var(--mat-stepper-header-icon-foreground-color, var(--mat-sys-surface));
  background-color: var(--mat-stepper-header-icon-background-color, var(--mat-sys-on-surface-variant));
}

.mat-step-icon-content {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  display: flex;
}

.mat-step-icon .mat-icon {
  font-size: 16px;
  height: 16px;
  width: 16px;
}

.mat-step-icon-state-error {
  background-color: var(--mat-stepper-header-error-state-icon-background-color, transparent);
  color: var(--mat-stepper-header-error-state-icon-foreground-color, var(--mat-sys-error));
}
.mat-step-icon-state-error .mat-icon {
  font-size: 24px;
  height: 24px;
  width: 24px;
}

.mat-step-label {
  display: inline-block;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  min-width: 50px;
  vertical-align: middle;
  font-family: var(--mat-stepper-header-label-text-font, var(--mat-sys-title-small-font));
  font-size: var(--mat-stepper-header-label-text-size, var(--mat-sys-title-small-size));
  font-weight: var(--mat-stepper-header-label-text-weight, var(--mat-sys-title-small-weight));
  color: var(--mat-stepper-header-label-text-color, var(--mat-sys-on-surface-variant));
}
.mat-step-label.mat-step-label-active {
  color: var(--mat-stepper-header-selected-state-label-text-color, var(--mat-sys-on-surface-variant));
}
.mat-step-label.mat-step-label-error {
  color: var(--mat-stepper-header-error-state-label-text-color, var(--mat-sys-error));
  font-size: var(--mat-stepper-header-error-state-label-text-size, var(--mat-sys-title-small-size));
}
.mat-step-label.mat-step-label-selected {
  font-size: var(--mat-stepper-header-selected-state-label-text-size, var(--mat-sys-title-small-size));
  font-weight: var(--mat-stepper-header-selected-state-label-text-weight, var(--mat-sys-title-small-weight));
}
.mat-step-header-empty-label .mat-step-label {
  min-width: 0;
}

.mat-step-text-label {
  text-overflow: ellipsis;
  overflow: hidden;
}

.mat-step-header .mat-step-header-ripple {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
}

.mat-step-icon-selected {
  background-color: var(--mat-stepper-header-selected-state-icon-background-color, var(--mat-sys-primary));
  color: var(--mat-stepper-header-selected-state-icon-foreground-color, var(--mat-sys-on-primary));
}

.mat-step-icon-state-done {
  background-color: var(--mat-stepper-header-done-state-icon-background-color, var(--mat-sys-primary));
  color: var(--mat-stepper-header-done-state-icon-foreground-color, var(--mat-sys-on-primary));
}

.mat-step-icon-state-edit {
  background-color: var(--mat-stepper-header-edit-state-icon-background-color, var(--mat-sys-primary));
  color: var(--mat-stepper-header-edit-state-icon-foreground-color, var(--mat-sys-on-primary));
}
`],encapsulation:2,changeDetection:0})}return i})(),qi=(()=>{class i{templateRef=m(X);name;constructor(){}static \u0275fac=function(t){return new(t||i)};static \u0275dir=R({type:i,selectors:[["ng-template","matStepperIcon",""]],inputs:{name:[0,"matStepperIcon","name"]}})}return i})(),Ge=(()=>{class i{_template=m(X);constructor(){}static \u0275fac=function(t){return new(t||i)};static \u0275dir=R({type:i,selectors:[["ng-template","matStepContent",""]]})}return i})(),Be=(()=>{class i extends we{_errorStateMatcher=m(Ce,{skipSelf:!0});_viewContainerRef=m(Xe);_isSelected=Qe.EMPTY;stepLabel=void 0;color;_lazyContent;_portal;ngAfterContentInit(){this._isSelected=this._stepper.steps.changes.pipe(Ue(()=>this._stepper.selectionChange.pipe(je(e=>e.selectedStep===this),Q(this._stepper.selected===this)))).subscribe(e=>{e&&this._lazyContent&&!this._portal&&(this._portal=new Rt(this._lazyContent._template,this._viewContainerRef))})}ngOnDestroy(){this._isSelected.unsubscribe()}isErrorState(e,t){let n=this._errorStateMatcher.isErrorState(e,t),l=!!(e&&e.invalid&&this.interacted);return n||l}static \u0275fac=(()=>{let e;return function(n){return(e||(e=Ee(i)))(n||i)}})();static \u0275cmp=z({type:i,selectors:[["mat-step"]],contentQueries:function(t,n,l){if(t&1&&B(l,Ae,5)(l,Ge,5),t&2){let _;I(_=w())&&(n.stepLabel=_.first),I(_=w())&&(n._lazyContent=_.first)}},hostAttrs:["hidden",""],inputs:{color:"color"},exportAs:["matStep"],features:[de([{provide:Ce,useExisting:i},{provide:we,useExisting:i}]),le],ngContentSelectors:ei,decls:1,vars:0,consts:[[3,"cdkPortalOutlet"]],template:function(t,n){t&1&&(j(),$(0,Ei,2,1,"ng-template"))},dependencies:[Pt],encapsulation:2,changeDetection:0})}return i})(),He=(()=>{class i extends Me{_ngZone=m(ue);_renderer=m(_e);_animationsDisabled=ge();_cleanupTransition;_isAnimating=C(!1);_stepHeader=void 0;_animatedContainers;_steps=void 0;steps=new se;_icons;animationDone=new N;disableRipple=!1;color;labelPosition="end";headerPosition="top";ariaLabel=null;headerPrefix=lt(null);_iconOverrides={};get animationDuration(){return this._animationDuration}set animationDuration(e){this._animationDuration=/^\d+$/.test(e)?e+"ms":e}_animationDuration="";_isServer=!m(Et).isBrowser;constructor(){super();let t=m(G).nativeElement.nodeName.toLowerCase();this.orientation=t==="mat-vertical-stepper"?"vertical":"horizontal"}ngAfterContentInit(){super.ngAfterContentInit(),this._icons.forEach(({name:e,templateRef:t})=>this._iconOverrides[e]=t),this.steps.changes.pipe(L(this._destroyed)).subscribe(()=>this._stateChanged()),this.selectedIndexChange.pipe(L(this._destroyed)).subscribe(()=>{let e=this._getAnimationDuration();e==="0ms"||e==="0s"?this._onAnimationDone():this._isAnimating.set(!0)}),this._ngZone.runOutsideAngular(()=>{this._animationsDisabled||setTimeout(()=>{this._elementRef.nativeElement.classList.add("mat-stepper-animations-enabled"),this._cleanupTransition=this._renderer.listen(this._elementRef.nativeElement,"transitionend",this._handleTransitionend)},200)})}ngAfterViewInit(){if(super.ngAfterViewInit(),typeof queueMicrotask=="function"){let e=!1;this._animatedContainers.changes.pipe(Q(null),L(this._destroyed)).subscribe(()=>queueMicrotask(()=>{e||(e=!0,this.animationDone.emit()),this._stateChanged()}))}}ngOnDestroy(){super.ngOnDestroy(),this._cleanupTransition?.()}_getAnimationDuration(){return this._animationsDisabled?"0ms":this.animationDuration?this.animationDuration:this.orientation==="horizontal"?"500ms":"225ms"}_handleTransitionend=e=>{let t=e.target;if(!t)return;let n=this.orientation==="horizontal"&&e.propertyName==="transform"&&t.classList.contains("mat-horizontal-stepper-content-current"),l=this.orientation==="vertical"&&e.propertyName==="grid-template-rows"&&t.classList.contains("mat-vertical-content-container-active");(n||l)&&this._animatedContainers.find(q=>q.nativeElement===t)&&this._onAnimationDone()};_onAnimationDone(){this._isAnimating.set(!1),this.animationDone.emit()}static \u0275fac=function(t){return new(t||i)};static \u0275cmp=z({type:i,selectors:[["mat-stepper"],["mat-vertical-stepper"],["mat-horizontal-stepper"],["","matStepper",""]],contentQueries:function(t,n,l){if(t&1&&B(l,Be,5)(l,qi,5),t&2){let _;I(_=w())&&(n._steps=_),I(_=w())&&(n._icons=_)}},viewQuery:function(t,n){if(t&1&&ae(Le,5)(Di,5),t&2){let l;I(l=w())&&(n._stepHeader=l),I(l=w())&&(n._animatedContainers=l)}},hostVars:14,hostBindings:function(t,n){t&2&&(rt("--mat-stepper-animation-duration",n._getAnimationDuration()),F("mat-stepper-horizontal",n.orientation==="horizontal")("mat-stepper-vertical",n.orientation==="vertical")("mat-stepper-label-position-end",n.orientation==="horizontal"&&n.labelPosition=="end")("mat-stepper-label-position-bottom",n.orientation==="horizontal"&&n.labelPosition=="bottom")("mat-stepper-header-position-bottom",n.headerPosition==="bottom")("mat-stepper-animating",n._isAnimating()))},inputs:{disableRipple:"disableRipple",color:"color",labelPosition:"labelPosition",headerPosition:"headerPosition",ariaLabel:[0,"aria-label","ariaLabel"],headerPrefix:[1,"headerPrefix"],animationDuration:"animationDuration"},outputs:{animationDone:"animationDone"},exportAs:["matStepper","matVerticalStepper","matHorizontalStepper"],features:[de([{provide:Me,useExisting:i}]),le],ngContentSelectors:ei,decls:7,vars:2,consts:[["stepTemplate",""],["horizontalStepsTemplate",""],["animatedContainer",""],[1,"mat-horizontal-stepper-wrapper"],[1,"mat-vertical-stepper-wrapper"],[1,"mat-horizontal-stepper-header-wrapper"],[3,"ngTemplateOutlet","ngTemplateOutletContext"],[1,"mat-horizontal-content-container"],["role","tabpanel",1,"mat-horizontal-stepper-content",3,"id","class"],[3,"ngTemplateOutlet"],["role","tabpanel",1,"mat-horizontal-stepper-content",3,"id"],[1,"mat-step"],[1,"mat-vertical-content-container"],["role","region",1,"mat-vertical-stepper-content",3,"id"],[1,"mat-vertical-content"],[3,"click","keydown","tabIndex","id","index","state","label","selected","active","optional","errorMessage","iconOverrides","disableRipple","color"],["aria-orientation","horizontal","role","tablist",1,"mat-horizontal-stepper-header-container"],[1,"mat-stepper-horizontal-line"]],template:function(t,n){if(t&1&&(j(),f(0,Ti,1,0),f(1,Pi,6,1,"div",3)(2,Ni,4,1,"div",4),$(3,Ai,1,27,"ng-template",null,0,De)(5,Bi,3,1,"ng-template",null,1,De)),t&2){let l;g(n._isServer?0:-1),a(),g((l=n.orientation)==="horizontal"?1:l==="vertical"?2:-1)}},dependencies:[Te,Le],styles:[`.mat-stepper-vertical,
.mat-stepper-horizontal {
  display: block;
  font-family: var(--mat-stepper-container-text-font, var(--mat-sys-body-medium-font));
  background: var(--mat-stepper-container-color, var(--mat-sys-surface));
}

.mat-horizontal-stepper-header-wrapper {
  align-items: center;
  display: flex;
}

.mat-horizontal-stepper-header-container {
  white-space: nowrap;
  display: flex;
  align-items: center;
  flex-grow: 1;
}
.mat-stepper-label-position-bottom .mat-horizontal-stepper-header-container {
  align-items: flex-start;
}
.mat-stepper-header-position-bottom .mat-horizontal-stepper-header-container {
  order: 1;
}

.mat-stepper-horizontal-line {
  border-top-width: 1px;
  border-top-style: solid;
  flex: auto;
  height: 0;
  margin: 0 -16px;
  min-width: 32px;
  border-top-color: var(--mat-stepper-line-color, var(--mat-sys-outline));
}
.mat-stepper-label-position-bottom .mat-stepper-horizontal-line {
  margin: 0;
  min-width: 0;
  position: relative;
  top: calc(calc((var(--mat-stepper-header-height, 72px) - 24px) / 2) + 12px);
}

.mat-stepper-label-position-bottom .mat-horizontal-stepper-header:not(:first-child)::before, [dir=rtl] .mat-stepper-label-position-bottom .mat-horizontal-stepper-header:not(:last-child)::before, .mat-stepper-label-position-bottom .mat-horizontal-stepper-header:not(:last-child)::after, [dir=rtl] .mat-stepper-label-position-bottom .mat-horizontal-stepper-header:not(:first-child)::after {
  border-top-width: 1px;
  border-top-style: solid;
  content: "";
  display: inline-block;
  height: 0;
  position: absolute;
  width: calc(50% - 20px);
}

.mat-horizontal-stepper-header {
  display: flex;
  overflow: hidden;
  align-items: center;
  padding: 0 24px;
  height: var(--mat-stepper-header-height, 72px);
}
.mat-horizontal-stepper-header .mat-step-icon {
  margin-right: 8px;
  flex: none;
}
[dir=rtl] .mat-horizontal-stepper-header .mat-step-icon {
  margin-right: 0;
  margin-left: 8px;
}
.mat-horizontal-stepper-header.mat-step-header-empty-label .mat-step-icon {
  margin: 0;
}
.mat-horizontal-stepper-header::before, .mat-horizontal-stepper-header::after {
  border-top-color: var(--mat-stepper-line-color, var(--mat-sys-outline));
}
.mat-stepper-label-position-bottom .mat-horizontal-stepper-header {
  padding: calc((var(--mat-stepper-header-height, 72px) - 24px) / 2) 24px;
}
.mat-stepper-label-position-bottom .mat-horizontal-stepper-header::before, .mat-stepper-label-position-bottom .mat-horizontal-stepper-header::after {
  top: calc(calc((var(--mat-stepper-header-height, 72px) - 24px) / 2) + 12px);
}
.mat-stepper-label-position-bottom .mat-horizontal-stepper-header {
  box-sizing: border-box;
  flex-direction: column;
  height: auto;
}
.mat-stepper-label-position-bottom .mat-horizontal-stepper-header:not(:last-child)::after, [dir=rtl] .mat-stepper-label-position-bottom .mat-horizontal-stepper-header:not(:first-child)::after {
  right: 0;
}
.mat-stepper-label-position-bottom .mat-horizontal-stepper-header:not(:first-child)::before, [dir=rtl] .mat-stepper-label-position-bottom .mat-horizontal-stepper-header:not(:last-child)::before {
  left: 0;
}
[dir=rtl] .mat-stepper-label-position-bottom .mat-horizontal-stepper-header:last-child::before, [dir=rtl] .mat-stepper-label-position-bottom .mat-horizontal-stepper-header:first-child::after {
  display: none;
}
.mat-stepper-label-position-bottom .mat-horizontal-stepper-header .mat-step-icon {
  margin-right: 0;
  margin-left: 0;
}
.mat-stepper-label-position-bottom .mat-horizontal-stepper-header .mat-step-label {
  padding: 16px 0 0 0;
  text-align: center;
  width: 100%;
}

.mat-vertical-stepper-header {
  display: flex;
  align-items: center;
  height: 24px;
  padding: calc((var(--mat-stepper-header-height, 72px) - 24px) / 2) 24px;
}
.mat-vertical-stepper-header .mat-step-icon {
  margin-right: 12px;
}
[dir=rtl] .mat-vertical-stepper-header .mat-step-icon {
  margin-right: 0;
  margin-left: 12px;
}

.mat-horizontal-stepper-wrapper {
  display: flex;
  flex-direction: column;
}

.mat-horizontal-stepper-content {
  visibility: hidden;
  overflow: hidden;
  outline: 0;
  height: 0;
}
.mat-stepper-animations-enabled .mat-horizontal-stepper-content {
  transition: transform var(--mat-stepper-animation-duration, 0) cubic-bezier(0.35, 0, 0.25, 1);
}
.mat-horizontal-stepper-content.mat-horizontal-stepper-content-previous {
  transform: translate3d(-100%, 0, 0);
}
.mat-horizontal-stepper-content.mat-horizontal-stepper-content-next {
  transform: translate3d(100%, 0, 0);
}
.mat-horizontal-stepper-content.mat-horizontal-stepper-content-current {
  visibility: visible;
  transform: none;
  height: auto;
}
.mat-stepper-horizontal:not(.mat-stepper-animating) .mat-horizontal-stepper-content.mat-horizontal-stepper-content-current {
  overflow: visible;
}

.mat-horizontal-content-container {
  overflow: hidden;
  padding: 0 24px 24px 24px;
}
@media (forced-colors: active) {
  .mat-horizontal-content-container {
    outline: solid 1px;
  }
}
.mat-stepper-header-position-bottom .mat-horizontal-content-container {
  padding: 24px 24px 0 24px;
}

.mat-vertical-content-container {
  display: grid;
  grid-template-rows: 0fr;
  grid-template-columns: 100%;
  margin-left: 36px;
  border: 0;
  position: relative;
}
.mat-stepper-animations-enabled .mat-vertical-content-container {
  transition: grid-template-rows var(--mat-stepper-animation-duration, 0) cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-vertical-content-container.mat-vertical-content-container-active {
  grid-template-rows: 1fr;
}
.mat-step:last-child .mat-vertical-content-container {
  border: none;
}
@media (forced-colors: active) {
  .mat-vertical-content-container {
    outline: solid 1px;
  }
}
[dir=rtl] .mat-vertical-content-container {
  margin-left: 0;
  margin-right: 36px;
}
@supports not (grid-template-rows: 0fr) {
  .mat-vertical-content-container {
    height: 0;
  }
  .mat-vertical-content-container.mat-vertical-content-container-active {
    height: auto;
  }
}

.mat-stepper-vertical-line::before {
  content: "";
  position: absolute;
  left: 0;
  border-left-width: 1px;
  border-left-style: solid;
  border-left-color: var(--mat-stepper-line-color, var(--mat-sys-outline));
  top: calc(8px - calc((var(--mat-stepper-header-height, 72px) - 24px) / 2));
  bottom: calc(8px - calc((var(--mat-stepper-header-height, 72px) - 24px) / 2));
}
[dir=rtl] .mat-stepper-vertical-line::before {
  left: auto;
  right: 0;
}

.mat-vertical-stepper-content {
  overflow: hidden;
  outline: 0;
  visibility: hidden;
}
.mat-stepper-animations-enabled .mat-vertical-stepper-content {
  transition: visibility var(--mat-stepper-animation-duration, 0) linear;
}
.mat-vertical-content-container-active > .mat-vertical-stepper-content {
  visibility: visible;
}

.mat-vertical-content {
  padding: 0 24px 24px 24px;
}
`],encapsulation:2,changeDetection:0})}return i})();var ni=(()=>{class i{static \u0275fac=function(t){return new(t||i)};static \u0275mod=ee({type:i});static \u0275inj=J({providers:[Ce],imports:[Ft,Xt,Ht,ye,He,Le,re]})}return i})();var $i=["stepper"],ji=i=>[i],ai=i=>({name:i}),Ui=i=>({message:i}),Ki=i=>({keys:i});function Zi(i,d){i&1&&(r(0,"p",5),s(1),o()),i&2&&(a(),p(d))}function Wi(i,d){if(i&1){let e=T();r(0,"p",32)(1,"mat-icon",33),s(2,"check_circle"),o(),s(3),o(),r(4,"div",14)(5,"button",34),b("click",function(){v(e);let n=c(2);return x(n.saveLogin())}),s(6),o()()}if(i&2){let e=c().$implicit;a(3),y(" ",e("setup.password.already")," "),a(3),y(" ",e("setup.next")," ")}}function Yi(i,d){if(i&1&&(r(0,"p",38),s(1),o()),i&2){let e=c(2).$implicit;a(),p(e("settings.security.mismatch"))}}function Ji(i,d){if(i&1){let e=T();r(0,"p"),s(1),o(),r(2,"form",18),b("ngSubmit",function(){v(e);let n=c(2);return x(n.saveLogin())}),r(3,"mat-form-field",11)(4,"mat-label"),s(5),o(),M(6,"input",35),o(),r(7,"mat-form-field",11)(8,"mat-label"),s(9),o(),M(10,"input",36),r(11,"mat-hint"),s(12),o()(),r(13,"mat-form-field",11)(14,"mat-label"),s(15),o(),M(16,"input",37),o(),f(17,Yi,2,1,"p",38),r(18,"mat-slide-toggle",39),s(19),o(),r(20,"p",8),s(21),o(),r(22,"div",14)(23,"button",24),s(24),o(),r(25,"button",40),b("click",function(){v(e);let n=c(2);return x(n.skip("password"))}),s(26),o()(),r(27,"p",17),s(28),o()()}if(i&2){let e=c().$implicit,t=c();a(),p(e("setup.password.intro")),a(),u("formGroup",t.loginForm),a(3),p(e("auth.login.username")),a(4),p(e("settings.security.new")),a(3),p(e("settings.security.min_length")),a(3),p(e("settings.security.confirm")),a(2),g(t.loginForm.hasError("mismatch")&&t.loginForm.controls.confirm.dirty?17:-1),a(2),p(e("settings.fields.auth__local_network_bypass")),a(2),p(e("setup.password.bypass_hint")),a(2),u("disabled",t.loginForm.invalid||t.busy()),a(),y(" ",e("setup.password.save")," "),a(2),y(" ",e("setup.skip")," "),a(2),p(e("setup.password.skip_warning"))}}function Xi(i,d){if(i&1&&(r(0,"p"),s(1),o()),i&2){let e=d,t=c().$implicit;K(e.ok?"ok":"error"),a(),y(" ",e.ok?t("setup.tmdb.valid"):e.error??t("setup.tmdb.invalid")," ")}}function en(i,d){if(i&1){let e=T();r(0,"button",31),b("click",function(){v(e);let n=c(2);return x(n.saveTmdb())}),s(1),o()}if(i&2){let e=c().$implicit,t=c();u("disabled",t.busy()),a(),y(" ",e("setup.save_continue")," ")}}function tn(i,d){if(i&1){let e=T();r(0,"button",31),b("click",function(){v(e);let n=c(2);return x(n.testTmdb())}),s(1),o()}if(i&2){let e=c().$implicit,t=c();u("disabled",!t.tmdbKey.value||t.busy()),a(),y(" ",e("setup.tmdb.test")," ")}}function nn(i,d){if(i&1&&(r(0,"mat-form-field",11)(1,"mat-label"),s(2),o(),M(3,"input",41),o(),r(4,"p",8),s(5),o()),i&2){let e=c().$implicit;a(2),p(e("setup.mode.days")),a(3),p(e("setup.mode.and_logic"))}}function an(i,d){if(i&1){let e=T();r(0,"p"),s(1),o(),r(2,"div",42),M(3,"app-prowlarr"),o(),r(4,"div",14)(5,"button",34),b("click",function(){v(e),c();let n=H(6);return x(n.next())}),s(6),o(),r(7,"button",16),b("click",function(){v(e);let n=c(2);return x(n.skip("prowlarr"))}),s(8),o()()}if(i&2){let e=c().$implicit;a(),p(e("setup.prowlarr.intro")),a(5),y(" ",e("setup.next")," "),a(2),y(" ",e("setup.skip")," ")}}function rn(i,d){if(i&1&&(r(0,"p",8),s(1),o()),i&2){let e=c(2).$implicit;a(),p(e("setup.arr.paused"))}}function on(i,d){if(i&1&&(r(0,"p",32)(1,"mat-icon",33),s(2,"check_circle"),o(),s(3),o(),f(4,rn,2,1,"p",8),r(5,"p",8),s(6),o()),i&2){let e=d,t=c().$implicit;a(3),y(" ",e.updated?t("setup.arr.updated",O(3,ai,e.name)):t("setup.arr.added",O(5,ai,e.name))," "),a(),g(e.paused?4:-1),a(2),p(t("setup.arr.sync_note"))}}function sn(i,d){if(i&1&&(r(0,"p",5),s(1),o()),i&2){let e=d,t=c().$implicit;a(),y(" ",t("setup.arr.errors."+e.code,O(1,Ui,e.message))," ")}}function ln(i,d){if(i&1){let e=T();r(0,"button",34),b("click",function(){v(e),c();let n=H(6);return x(n.next())}),s(1),o()}if(i&2){let e=c().$implicit;a(),y(" ",e("setup.next")," ")}}function dn(i,d){if(i&1){let e=T();r(0,"button",31),b("click",function(){v(e);let n=c(2);return x(n.register())}),s(1),o(),r(2,"button",16),b("click",function(){v(e);let n=c(2);return x(n.skip("arr"))}),s(3),o()}if(i&2){let e=c().$implicit,t=c();u("disabled",t.busy()),a(),y(" ",e("setup.arr.add")," "),a(2),y(" ",e("setup.skip")," ")}}function cn(i,d){if(i&1&&(r(0,"li")(1,"mat-icon"),s(2),o(),r(3,"span"),s(4),o(),r(5,"span",8),s(6),o()()),i&2){let e,t=d.$implicit,n=c().$implicit,l=((e=c().setup.status())==null||e.steps==null?null:e.steps[t])??"todo";K(he("state-",l)),a(2),p(l==="done"?"check_circle":l==="skipped"?"remove_circle_outline":"radio_button_unchecked"),a(2),p(n("setup.steps."+t)),a(2),p(n("setup.state."+l))}}function pn(i,d){if(i&1&&(r(0,"p",8),s(1),o()),i&2){let e=c().$implicit,t=c();a(),y(" ",e("setup.mode.env_skipped",O(1,Ki,t.modeSaved().skipped.join(", ")))," ")}}function mn(i,d){if(i&1){let e=T();tt(0),M(1,"app-document-title",2),r(2,"div",3),M(3,"app-page-header",4),f(4,Zi,2,1,"p",5),r(5,"mat-stepper",6,0),b("selectionChange",function(n){v(e);let l=c();return l.error.set(null),x(n.selectedIndex===5&&l.refreshChecklist())}),r(7,"mat-step",7),f(8,Wi,7,2)(9,Ji,29,13),o(),r(10,"mat-step",7)(11,"p"),s(12),o(),r(13,"p",8)(14,"a",9),s(15),o()(),r(16,"div",10)(17,"mat-form-field",11)(18,"mat-label"),s(19),o(),r(20,"input",12),b("input",function(){v(e);let n=c();return x(n.tmdbTest.set(null))}),o()(),f(21,Xi,2,3,"p",13),r(22,"div",14),f(23,en,2,2,"button",15)(24,tn,2,2,"button",15),r(25,"button",16),b("click",function(){v(e);let n=c();return x(n.skip("tmdb"))}),s(26),o()(),r(27,"p",17),s(28),o()()(),r(29,"mat-step",7)(30,"form",18),b("ngSubmit",function(){v(e);let n=c();return x(n.saveMode())}),r(31,"mat-radio-group",19)(32,"mat-radio-button",20)(33,"strong"),s(34),o(),r(35,"span",21),s(36),o()(),r(37,"mat-radio-button",22)(38,"strong"),s(39),o(),r(40,"span",21),s(41),o()()(),f(42,nn,6,2),r(43,"mat-form-field",11)(44,"mat-label"),s(45),o(),M(46,"input",23),r(47,"mat-hint"),s(48),o()(),r(49,"div",14)(50,"button",24),s(51),o()()()(),r(52,"mat-step",7),$(53,an,9,3,"ng-template",25),o(),r(54,"mat-step",7)(55,"p"),s(56),o(),r(57,"div",10)(58,"mat-form-field",26)(59,"mat-label"),s(60),o(),M(61,"input",27),r(62,"mat-hint"),s(63),o()(),f(64,on,7,7),f(65,sn,2,3,"p",5),r(66,"div",14),f(67,ln,2,1,"button",28)(68,dn,4,3),o(),r(69,"details",29)(70,"summary"),s(71),o(),r(72,"p",8),s(73),o(),r(74,"dl")(75,"dt"),s(76),o(),r(77,"dd")(78,"code"),s(79),o(),r(80,"button",16),b("click",function(){v(e);let n=c();return x(n.copy("url"))}),s(81),o()(),r(82,"dt"),s(83),o(),r(84,"dd")(85,"code"),s(86,"/api"),o()(),r(87,"dt"),s(88),o(),r(89,"dd")(90,"code"),s(91),o(),r(92,"button",16),b("click",function(){v(e);let n=c();return x(n.loadKey())}),s(93),o(),r(94,"button",16),b("click",function(){v(e);let n=c();return x(n.copy("key"))}),s(95),o()()()()()(),r(96,"mat-step",7)(97,"ul",30),ie(98,cn,7,6,"li",13,te),o(),f(100,pn,2,3,"p",8),r(101,"p",8),s(102),o(),r(103,"div",14)(104,"button",31),b("click",function(){v(e);let n=c();return x(n.finish())}),s(105),o()()()()(),it()}if(i&2){let e,t,n,l,_,q,h=d.$implicit,S=c();a(),u("parts",O(51,ji,h("setup.title"))),a(2),u("title",h("setup.title"))("subtitle",h("setup.lead")),a(),g((e=S.error())?4:-1,e),a(),u("linear",!1),a(2),u("label",h("setup.steps.password")),a(),g(S.passwordSet()?8:9),a(2),u("label",h("setup.steps.tmdb")),a(2),p(h("setup.tmdb.intro")),a(3),p(h("setup.tmdb.get_key")),a(4),p(h("settings.fields.tmdb__api_key")),a(),u("formControl",S.tmdbKey),a(),g((t=S.tmdbTest())?21:-1,t),a(2),g((n=S.tmdbTest())!=null&&n.ok?23:24),a(3),y(" ",h("setup.skip")," "),a(2),p(h("setup.tmdb.skip_warning")),a(),u("label",h("setup.steps.mode")),a(),u("formGroup",S.modeForm),a(4),p(h("setup.mode.recent")),a(2),p(h("setup.mode.recent_desc")),a(3),p(h("setup.mode.keep")),a(2),p(h("setup.mode.keep_desc")),a(),g(S.modeForm.controls.mode.value==="recent"?42:-1),a(3),p(h("settings.fields.storage_guard__max_database_size")),a(3),p(h("setup.mode.size_hint")),a(2),u("disabled",S.busy()),a(),y(" ",h("setup.save_continue")," "),a(),u("label",h("setup.steps.prowlarr")),a(2),u("label",h("setup.steps.arr")),a(2),p(h("setup.arr.intro")),a(4),p(h("setup.arr.url")),a(),u("formControl",S.bitmagnetUrl),a(2),p(h("setup.arr.url_hint")),a(),g((l=S.registered())?64:-1,l),a(),g((_=S.registerError())?65:-1,_),a(2),g(S.registered()?67:68),a(4),p(h("setup.arr.manual_title")),a(2),p(h("setup.arr.manual_body")),a(3),p(h("setup.arr.torznab_url")),a(3),p(S.torznabUrl()),a(2),y(" ",S.copied()==="url"?h("settings.security.copied"):h("settings.security.copy")," "),a(2),p(h("setup.arr.api_path")),a(5),p(h("settings.security.api_key")),a(3),p(S.apiKey()??"\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022"),a(2),y(" ",h("settings.security.show")," "),a(2),y(" ",S.copied()==="key"?h("settings.security.copied"):h("settings.security.copy")," "),a(),u("label",h("setup.steps.done")),a(2),ne(S.steps),a(2),g(!((q=S.modeSaved())==null||q.skipped==null)&&q.skipped.length?100:-1),a(2),p(h("setup.done.restart_note")),a(2),u("disabled",S.busy()),a(),y(" ",h("setup.done.finish")," ")}}var qe=i=>ze.required(i),un=i=>i.get("password")?.value===i.get("confirm")?.value?null:{mismatch:!0};function ri(i){return i instanceof Oe?i.error?.error??i.message:String(i)}var rr=(()=>{class i{constructor(){this.setup=m(_t),this.auth=m(mt),this.settings=m(Ut),this.router=m(ct),this.clipboard=m(Nt),this.stepper=dt("stepper"),this.steps=ut,this.busy=C(!1),this.error=C(null),this.loginForm=new Re({username:new V("admin",{nonNullable:!0,validators:[qe]}),password:new V("",{nonNullable:!0,validators:[qe,ze.minLength(8)]}),confirm:new V("",{nonNullable:!0,validators:[qe]}),lanBypass:new V(!1,{nonNullable:!0})},{validators:[un]}),this.passwordSet=Z(()=>!!this.auth.status()?.passwordSet),this.tmdbKey=new V("",{nonNullable:!0}),this.tmdbTest=C(null),this.tmdbSaved=C(!1),this.modeForm=new Re({mode:new V("recent",{nonNullable:!0}),maxDatabaseSize:new V("100GB",{nonNullable:!0}),dhtDays:new V(90,{nonNullable:!0})}),this.modeSaved=C(null),this.bitmagnetUrl=new V(location.origin,{nonNullable:!0}),this.registered=C(null),this.registerError=C(null),this.apiKey=C(null),this.copied=C(null),this.torznabUrl=Z(()=>location.origin+"/torznab")}ngOnInit(){this.setup.load().subscribe({error:()=>{}}),this.auth.refresh().subscribe({error:()=>{}})}next(){this.error.set(null),this.stepper()?.next()}skip(e){return k(this,null,function*(){try{yield D(this.setup.skip(e))}catch(t){}this.next()})}run(e){return k(this,null,function*(){this.busy.set(!0),this.error.set(null);try{yield e()}catch(t){this.error.set(ri(t))}finally{this.busy.set(!1)}})}saveLogin(){return k(this,null,function*(){if(this.passwordSet()){this.next();return}if(this.loginForm.invalid)return;let e=this.loginForm.getRawValue();yield this.run(()=>k(this,null,function*(){yield D(this.auth.setPassword({username:e.username.trim(),newPassword:e.password})),e.lanBypass&&(yield D(this.settings.apply({set:{"auth.local_network_bypass":!0}}))),yield D(this.auth.refresh()),this.loginForm.controls.password.reset(""),this.loginForm.controls.confirm.reset(""),this.next()}))})}testTmdb(){return k(this,null,function*(){yield this.run(()=>k(this,null,function*(){this.tmdbTest.set(yield D(this.setup.testTmdb(this.tmdbKey.value)))}))})}saveTmdb(){return k(this,null,function*(){yield this.run(()=>k(this,null,function*(){yield D(this.settings.apply({set:{"tmdb.api_key":this.tmdbKey.value}})),this.tmdbSaved.set(!0),this.next()}))})}saveMode(){return k(this,null,function*(){let e=this.modeForm.getRawValue(),t={mode:e.mode,maxDatabaseSize:e.maxDatabaseSize,dhtDays:Number(e.dhtDays)};yield this.run(()=>k(this,null,function*(){this.modeSaved.set(yield D(this.setup.applyMode(t))),this.next()}))})}register(){return k(this,null,function*(){this.registerError.set(null),yield this.run(()=>k(this,null,function*(){try{this.registered.set(yield D(this.setup.register(this.bitmagnetUrl.value)))}catch(e){let t=e instanceof Oe?e.error:null;this.registerError.set({code:t?.errorCode??"error",message:t?.error??ri(e)})}}))})}loadKey(){return k(this,null,function*(){if(!this.apiKey())try{this.apiKey.set((yield D(this.auth.apiKey())).apiKey)}catch(e){}})}copy(e){return k(this,null,function*(){e==="key"&&(yield this.loadKey());let t=e==="url"?this.torznabUrl():this.apiKey()??"";this.clipboard.copy(t)&&(this.copied.set(e),setTimeout(()=>this.copied.set(null),2e3))})}refreshChecklist(){return k(this,null,function*(){yield D(this.setup.load()).catch(()=>{})})}finish(){return k(this,null,function*(){yield this.run(()=>k(this,null,function*(){yield D(this.setup.complete()),yield this.router.navigate(["/overview"]),window.scrollTo({top:0})}))})}static{this.\u0275fac=function(t){return new(t||i)}}static{this.\u0275cmp=z({type:i,selectors:[["app-setup"]],viewQuery:function(t,n){t&1&&nt(n.stepper,$i,5),t&2&&at()},decls:1,vars:0,consts:[["stepper",""],[4,"transloco"],[3,"parts"],[1,"page"],[3,"title","subtitle"],["role","alert",1,"error"],["orientation","vertical",3,"selectionChange","linear"],[3,"label"],[1,"hint"],["href","https://www.themoviedb.org/settings/api","target","_blank","rel","noopener"],[1,"form"],["appearance","outline","subscriptSizing","dynamic"],["matInput","","type","password","autocomplete","off",3,"input","formControl"],[3,"class"],[1,"actions"],["mat-flat-button","",3,"disabled"],["mat-button","",3,"click"],[1,"hint","warn"],[1,"form",3,"ngSubmit","formGroup"],["formControlName","mode",1,"modes"],["value","recent"],[1,"hint","block"],["value","keep"],["matInput","","formControlName","maxDatabaseSize"],["mat-flat-button","","type","submit",3,"disabled"],["matStepContent",""],["appearance","outline","subscriptSizing","dynamic",1,"wide"],["matInput","","spellcheck","false",3,"formControl"],["mat-flat-button",""],[1,"manual"],[1,"checklist"],["mat-flat-button","",3,"click","disabled"],[1,"ok"],["inline",""],["mat-flat-button","",3,"click"],["matInput","","formControlName","username","autocomplete","username"],["matInput","","type","password","formControlName","password","autocomplete","new-password"],["matInput","","type","password","formControlName","confirm","autocomplete","new-password"],[1,"error"],["formControlName","lanBypass"],["mat-button","","type","button",3,"click"],["matInput","","type","number","min","1","formControlName","dhtDays"],[1,"embedded"]],template:function(t,n){t&1&&$(0,mn,106,53,"ng-container",1)},dependencies:[Qt,Vt,Gt,At,Lt,Se,qt,xt,bt,yt,gt,vt,It,Ct,kt,St,pt,jt,ni,Be,He,Ge,Jt,Fe,Ie,Zt,Kt,$t,Wt],styles:["[_nghost-%COMP%]{display:block}.page[_ngcontent-%COMP%]{width:100%;max-width:1320px;padding:var(--space-6) var(--space-6) var(--space-8);box-sizing:border-box}@media(max-width:900px){.page[_ngcontent-%COMP%]{padding:var(--space-4) var(--space-3) var(--space-6)}}.page-title[_ngcontent-%COMP%]{margin:0 0 var(--space-5);font-size:var(--fs-2xl);font-weight:600;letter-spacing:-.025em;line-height:1.15}.section-title[_ngcontent-%COMP%]{display:flex;align-items:center;gap:var(--space-2);margin:var(--space-8) 0 var(--space-3);font-size:var(--fs-lg);font-weight:600;letter-spacing:-.01em}.section-title[_ngcontent-%COMP%]:first-of-type{margin-top:var(--space-2)}.muted[_ngcontent-%COMP%]{color:var(--text-muted)}.lead[_ngcontent-%COMP%]{margin:-8px 0 16px;opacity:.8;max-width:720px}mat-stepper[_ngcontent-%COMP%]{background:transparent}.form[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:12px;max-width:420px}.form[_ngcontent-%COMP%]   .wide[_ngcontent-%COMP%]{max-width:560px}.modes[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:12px}.modes[_ngcontent-%COMP%]   mat-radio-button[_ngcontent-%COMP%]{align-items:flex-start}.actions[_ngcontent-%COMP%]{display:flex;gap:8px;margin-top:12px}.hint[_ngcontent-%COMP%]{font-size:13px;opacity:.75;margin:0}.hint.block[_ngcontent-%COMP%]{display:block;margin-top:2px}.hint.warn[_ngcontent-%COMP%]{color:var(--warn-fg);opacity:1}.ok[_ngcontent-%COMP%]{color:var(--accent)}.error[_ngcontent-%COMP%]{color:var(--danger-fg)}.embedded[_ngcontent-%COMP%]{border:1px solid var(--mat-sys-outline-variant);border-radius:12px;padding:0 12px;max-height:70vh;overflow:auto}.manual[_ngcontent-%COMP%]{margin-top:16px}.manual[_ngcontent-%COMP%]   summary[_ngcontent-%COMP%]{cursor:pointer;font-weight:500}.manual[_ngcontent-%COMP%]   dl[_ngcontent-%COMP%]{display:grid;grid-template-columns:auto 1fr;gap:6px 12px;align-items:center}.manual[_ngcontent-%COMP%]   dd[_ngcontent-%COMP%]{margin:0;display:flex;align-items:center;flex-wrap:wrap;gap:4px}.manual[_ngcontent-%COMP%]   code[_ngcontent-%COMP%]{word-break:break-all}.checklist[_ngcontent-%COMP%]{list-style:none;padding:0;margin:0 0 12px}.checklist[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]{display:flex;align-items:center;gap:10px;padding:4px 0}.checklist[_ngcontent-%COMP%]   .state-done[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%]{color:var(--accent)}.checklist[_ngcontent-%COMP%]   .state-skipped[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%], .checklist[_ngcontent-%COMP%]   .state-todo[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%]{opacity:.6}"],changeDetection:0})}}return i})();export{rr as SetupComponent};
