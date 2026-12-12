var e=[`tight`,`open`,`cadence`,`episode`];function t(e,t){return e===`trace`?!0:e===`diagnostics`?t.type===`error`||t.type===`warning`:!1}var n={includeComments:!0,includeWhitespace:!0,maxErrors:10,debug:!1,eventPolicy:`diagnostics`,lexProfile:void 0,contextMode:`low`,autoDialect:!0,dialect:void 0,path:void 0};function r(e){return e.type!==`WHITESPACE`&&e.type!==`COMMENT`&&e.type!==`EOF`}function i(e){return e.match(/\r\n|\r|\n/g)?.length??0}function a(e){if(e.length===0)return`tight`;let t=e.split(/\r\n|\r|\n/);return t.length===1?`open`:t.slice(1,-1).some(e=>e.trim()===``)?`episode`:`cadence`}function o(e,t){let n=t.map((e,t)=>({token:e,tokenIndex:t})).filter(({token:e})=>r(e)),o=[];for(let r=0;r<n.length-1;r++){let s=n[r],c=n[r+1],l=s.token.span.end.offset,u=c.token.span.start.offset,d=e.slice(l,u),f=[];for(let e=s.tokenIndex+1;e<c.tokenIndex;e++){let n=t[e];(n?.type===`WHITESPACE`||n?.type===`COMMENT`)&&f.push(e)}o.push({index:r,class:a(d),raw:d,span:{start:s.token.span.end,end:c.token.span.start},leftTokenIndex:s.tokenIndex,rightTokenIndex:c.tokenIndex,triviaTokenIndices:f,lineBreaks:i(d)})}return o}function s(e,t){let n=[];for(let e of t)r(e)&&n.push(e);if(n.length!==0){n[0].leftGap=`start`;for(let t=0;t<n.length-1;t++){let r=n[t],i=n[t+1],o=a(e.slice(r.span.end.offset,i.span.start.offset));r.rightGap=o,i.leftGap=o}n[n.length-1].rightGap=`end`}}function c(e){return{input:e,offset:0,line:1,column:1,nrangeDepth:0,streamDepth:0,trace:!0}}function l(e){return{offset:e.offset,line:e.line,column:e.column}}function u(e,t=1){for(let n=0;n<t&&e.offset<e.input.length;n++)e.input[e.offset]===`
`?(e.line++,e.column=1):e.column++,e.offset++}function d(e,t=0){return e.input[e.offset+t]??``}function f(e,t){return e.input.slice(e.offset,e.offset+t)}function p(e){return e.offset>=e.input.length}function m(e,t,n){return{type:`token`,rule:e,position:t.span.start,data:{token:t},timestamp:performance.now(),depth:n}}function h(e,t,n,r){return{type:`error`,rule:e,position:t,data:n,timestamp:performance.now(),depth:r}}function*g(e,t){let n=l(e),r=``;for(;!p(e)&&/\s/.test(d(e));)r+=d(e),u(e);if(r.length===0)return null;let i={type:`WHITESPACE`,value:r,span:{start:n,end:l(e)}};return e.trace!==!1&&(yield m(`whitespace`,i,t)),i}function*_(e,t){if(f(e,2)!==`//`)return null;let n=l(e),r=`//`;for(u(e,2);!p(e)&&d(e)!==`
`;)r+=d(e),u(e);let i={type:`COMMENT`,value:r,span:{start:n,end:l(e)},kind:`line`};return e.trace!==!1&&(yield m(`lineComment`,i,t)),i}function*v(e,t){if(d(e)!==`#`)return null;let n=d(e,1);if(n!==void 0&&n!==` `&&n!==`	`&&n!==`
`&&n!==`\r`)return null;let r=l(e),i=`#`;for(u(e);!p(e)&&d(e)!==`
`;)i+=d(e),u(e);let a={type:`COMMENT`,value:i,span:{start:r,end:l(e)},kind:`hash-prose`};return e.trace!==!1&&(yield m(`hashLineProse`,a,t)),a}function y(e){let t=e.indexOf(`(`);if(t<0)return{name:null,body:``};let n=e.slice(2,t),r=e.slice(t+1,e.lastIndexOf(`)`));return{name:n.length>0?n:null,body:r}}function*b(e,t){if(d(e)!==`~`||d(e,1)!==`#`)return null;let n=2;for(;/[a-zA-Z0-9_-]/.test(d(e,n));)n++;if(d(e,n)!==`(`)return null;let r=l(e),i=``;for(let t=0;t<n;t++)i+=d(e),u(e);let a=0,o=!1;for(;!p(e);){let t=d(e);if(t===`
`)break;if(i+=t,u(e),t===`(`)a++;else if(t===`)`&&(a--,a===0)){o=!0;break}}o||(yield h(`apposition`,r,{message:`Unterminated apposition`,expected:[`)`],found:p(e)?`end of input`:`newline`,recoverable:!0},t));let s={type:`APPOSITION`,value:i,span:{start:r,end:l(e)},kind:y(i).name?`named`:`anonymous`};return e.trace!==!1&&(yield m(`apposition`,s,t)),s}var x=/* @__PURE__ */ new Set([`>`,`:`,`!`]);function*S(e,t){if(d(e)!==`#`)return null;let n=d(e,1);if(!x.has(n)||!/[a-zA-Z_]/.test(d(e,2)??``))return null;let r=l(e),i=`#${n}`;for(u(e,2);!p(e)&&/[a-zA-Z0-9_-]/.test(d(e))&&(d(e)!==`-`||d(e,1)!==`>`);)i+=d(e),u(e);let a={type:`PARTICLE`,value:i,span:{start:r,end:l(e)},kind:n};return e.trace!==!1&&(yield m(`particle`,a,t)),a}var C={"!":`!`,"^":`^`,"~":`~`,"?":`?`,"*":`*`,"=":`=`,"@":`@`,"#":`#`,".":`.`,"&":`&`,$:`$`,"%":`%`,"<>":`<>`},w={"..":`..`,"->":`->`,"~>":`~>`,"||":`||`,"|":`|`,"/":`/`,";":`;`},T={id:`default`,name:`Default`,operators:C,connectors:w,extraConnectors:[`+`],stringQuotes:[`"`,`'`]},E={id:`prose`,name:`Prose`,operators:C,connectors:w,unknownAsText:!0,stringQuotes:[`"`]},D=/* @__PURE__ */ new Map([[T.id,T],[E.id,E]]);function O(e){return e?typeof e==`string`?D.get(e)??T:e:T}function ee(e){let t=O(e),n={...C,...t.operators??{}};for(let e of t.extraOperators??[])n[e]=e;for(let e of t.disabledOperators??[])delete n[e];return n}function te(e){let t=O(e),n={...w,...t.connectors??{}};for(let e of t.extraConnectors??[])n[e]=e;for(let e of t.disabledConnectors??[])delete n[e];return n}function k(e=C){let t=Object.keys(e).sort((e,t)=>t.length-e.length);return function*(n,r){let i=l(n),a=d(n);if(a===`~`&&(d(n,1)===`#`||d(n,1)===`>`)||a===`.`&&d(n,1)===`.`)return null;if(a===`.`&&d(n,1)===`{`){u(n);let t={type:`OPERATOR`,value:`.`,span:{start:i,end:l(n)},kind:e[`.`]};return n.trace!==!1&&(yield m(`operator`,t,r)),t}for(let o of t){if(o.length===1){if(a!==o)continue}else if(f(n,o.length)!==o)continue;if(o===`=`&&d(n,1)===`=`||o===`!`&&d(n,1)===`=`)return null;u(n,o.length);let t={type:`OPERATOR`,value:o,span:{start:i,end:l(n)},kind:e[o]};return n.trace!==!1&&(yield m(`operator`,t,r)),t}return null}}k();function ne(e=w){let t=Object.keys(e).sort((e,t)=>t.length-e.length);return function*(n,r){let i=l(n);for(let a of t){if(a.length===1){if(d(n)!==a)continue}else if(f(n,a.length)!==a)continue;u(n,a.length);let t={type:`CONNECTOR`,value:a,span:{start:i,end:l(n)},kind:e[a]};return n.trace!==!1&&(yield m(`connector`,t,r)),t}return null}}ne();var A={"(":`(`,"[":`[`,"{":`{`},j={")":`)`,"]":`]`,"}":`}`};function*re(e,t){let n=l(e),r=f(e,2),i=d(e);if(r===`<<`){u(e,2),e.streamDepth=(e.streamDepth??0)+1;let r={type:`STREAM_OPEN`,value:`<<`,span:{start:n,end:l(e)},kind:`<<`};return e.trace!==!1&&(yield m(`streamOpen`,r,t)),r}if(r===`>>`&&(e.streamDepth??0)>0){u(e,2),e.streamDepth=(e.streamDepth??0)-1;let r={type:`STREAM_CLOSE`,value:`>>`,span:{start:n,end:l(e)},kind:`>>`};return e.trace!==!1&&(yield m(`streamClose`,r,t)),r}if(r===`((`){u(e,2),e.nrangeDepth=(e.nrangeDepth??0)+1;let r={type:`NRANGE_OPEN`,value:`((`,span:{start:n,end:l(e)},kind:`((`};return e.trace!==!1&&(yield m(`nrangeOpen`,r,t)),r}if(r===`))`&&(e.nrangeDepth??0)>0){u(e,2),e.nrangeDepth=(e.nrangeDepth??0)-1;let r={type:`NRANGE_CLOSE`,value:`))`,span:{start:n,end:l(e)},kind:`))`};return e.trace!==!1&&(yield m(`nrangeClose`,r,t)),r}if(i===`<`){u(e);let r={type:`CAPSULE_OPEN`,value:`<`,span:{start:n,end:l(e)},kind:`<`};return e.trace!==!1&&(yield m(`capsuleOpen`,r,t)),r}if(i===`>`){u(e);let r={type:`CAPSULE_CLOSE`,value:`>`,span:{start:n,end:l(e)},kind:`>`};return e.trace!==!1&&(yield m(`capsuleClose`,r,t)),r}if(i in A){u(e);let r={type:`CONTAINER_OPEN`,value:i,span:{start:n,end:l(e)},kind:A[i]};return e.trace!==!1&&(yield m(`container`,r,t)),r}if(i in j){u(e);let r={type:`CONTAINER_CLOSE`,value:i,span:{start:n,end:l(e)},kind:j[i]};return e.trace!==!1&&(yield m(`container`,r,t)),r}return null}function*M(e,t){let n=[`bone`,`boon`,`bane`,`bonk`,`honk`],r=l(e);for(let i of n)if(f(e,i.length)===i){let n=d(e,i.length);if(n&&/[a-zA-Z0-9_]/.test(n))continue;let a=n===`-`?d(e,i.length+1):void 0;if(a&&/[a-zA-Z0-9_]/.test(a))continue;u(e,i.length);let o={type:`MODIFIER`,value:i,span:{start:r,end:l(e)},kind:i};return e.trace!==!1&&(yield m(`modifier`,o,t)),o}return null}function ie(e=[`"`,`'`]){let t=new Set(e);return function*(e,n){let r=d(e);if(!t.has(r))return null;let i=l(e),a=r;u(e);let o=!1;for(;!p(e);){let t=d(e);if(t===`\\`&&!p(e)){a+=t,u(e),p(e)||(a+=d(e),u(e));continue}if(t===r){a+=t,u(e),o=!0;break}if(t===`
`)break;a+=t,u(e)}o||(yield h(`string`,i,{message:`Unterminated string literal`,expected:[r],found:p(e)?`end of input`:`newline`,recoverable:!0},n));let s={type:`STRING`,value:a,span:{start:i,end:l(e)},kind:r};return e.trace!==!1&&(yield m(`string`,s,n)),s}}ie();function*ae(e,t){let n=l(e),r=d(e),i=``;if(r===`-`){let t=e.offset>0?e.input[e.offset-1]:``;if(!/[0-9]/.test(d(e,1))||t&&/[A-Za-z0-9_)\]>}]/.test(t))return null;i+=`-`,u(e)}else if(!/[0-9]/.test(r))return null;let a=``;for(;!p(e)&&/[0-9]/.test(d(e));)a+=d(e),u(e);if(i+=a,d(e)===`.`&&/[0-9]/.test(d(e,1)))for(i+=d(e),u(e);!p(e)&&/[0-9]/.test(d(e));)i+=d(e),u(e);if(d(e)===`e`||d(e)===`E`){let t=+(d(e,1)===`+`||d(e,1)===`-`),n=0;for(;/[0-9]/.test(d(e,1+t+n));)n++;let r=d(e,1+t+n);n>0&&(!r||!/[A-Za-z0-9_.-]/.test(r))&&(i+=f(e,1+t+n),u(e,1+t+n))}let o;if(/[A-Za-z]/.test(d(e))){let t=0;for(;/[A-Za-z]/.test(d(e,t));)t++;let n=d(e,t),r=f(e,t),s=a.length>=6&&/^[a-f]+$/i.test(r);t>0&&t<=8&&!s&&(!n||!/[0-9_.-]/.test(n))&&(o=r,i+=r,u(e,t))}let s={type:`NUMBER`,value:i,span:{start:n,end:l(e)},...o?{unit:o}:{}};return e.trace!==!1&&(yield m(`number`,s,t)),s}function*oe(e,t){let n=l(e);for(let r of[`true`,`false`])if(f(e,r.length)===r){let i=d(e,r.length);if(i&&/[a-zA-Z0-9_]/.test(i))continue;let a=i===`-`?d(e,r.length+1):void 0;if(a&&/[a-zA-Z0-9_]/.test(a))continue;u(e,r.length);let o={type:`BOOLEAN`,value:r,span:{start:n,end:l(e)}};return e.trace!==!1&&(yield m(`boolean`,o,t)),o}return null}function*se(e,t){let n=l(e),r=d(e);if(!/[a-zA-Z_]/.test(r))return null;if(r===`_`&&!/[a-zA-Z0-9_]/.test(d(e,1)??``)){u(e);let r={type:`HOLE`,value:`_`,span:{start:n,end:l(e)}};return e.trace!==!1&&(yield m(`hole`,r,t)),r}let i=r;for(u(e);!p(e);){let t=d(e);if(t===`-`&&d(e,1)===`>`)break;if(/[a-zA-Z0-9_-]/.test(t)){i+=t,u(e);continue}if(t===`.`&&/[a-zA-Z_]/.test(d(e,1)??``)){i+=t,u(e);continue}break}let a=i.split(`.`),o={type:`IDENTIFIER`,value:i,span:{start:n,end:l(e)},identifier:{segments:a,qualified:a.length>1}};return e.trace!==!1&&(yield m(`identifier`,o,t)),o}function*ce(e,t){if(d(e)!==`~`||d(e,1)!==`#`)return null;let n=l(e),r=`~#`;if(u(e,2),!/[a-zA-Z_]/.test(d(e))){yield h(`annotation`,n,{message:`Expected identifier after ~#`,expected:[`identifier`],found:d(e)||`EOF`,recoverable:!0},t);let i={type:`ANNOTATION`,value:r,span:{start:n,end:l(e)}};return e.trace!==!1&&(yield m(`annotation`,i,t)),i}for(;!p(e)&&/[a-zA-Z0-9_-]/.test(d(e))&&(d(e)!==`-`||d(e,1)!==`>`);)r+=d(e),u(e);let i={type:`ANNOTATION`,value:r,span:{start:n,end:l(e)}};return e.trace!==!1&&(yield m(`annotation`,i,t)),i}function*le(e,t){if(d(e)!=="`")return null;let n=l(e);u(e);let r="`";for(;!p(e);){let t=d(e);if(t===`\\`&&d(e,1)==="`"){r+="\\`",u(e,2);continue}if(t==="`"){r+="`",u(e);break}r+=t,u(e)}let i={type:`PHRASE`,value:r,span:{start:n,end:l(e)}};return e.trace!==!1&&(yield m(`phrase`,i,t)),i}function*ue(e,t){if(d(e)===`.`&&d(e,1)===`.`&&d(e,2)===`.`&&d(e,3)!==`.`){let n=l(e);u(e,3);let r={type:`SPREAD`,value:`...`,span:{start:n,end:l(e)}};return e.trace!==!1&&(yield m(`spread`,r,t)),r}return null}function*de(e,t){if(d(e)===`=`&&d(e,1)===`>`){let n=l(e);u(e,2);let r={type:`ARROW`,value:`=>`,span:{start:n,end:l(e)}};return e.trace!==!1&&(yield m(`arrow`,r,t)),r}return null}function*fe(e,t){return null}function*pe(e,t){if(d(e)!==`:`||d(e,1)===`:`)return null;let n=l(e);u(e);let r={type:`COLON`,value:`:`,span:{start:n,end:l(e)}};return e.trace!==!1&&(yield m(`colon`,r,t)),r}function*me(e,t){if(d(e)!==`,`)return null;let n=l(e);u(e);let r={type:`COMMA`,value:`,`,span:{start:n,end:l(e)}};return e.trace!==!1&&(yield m(`comma`,r,t)),r}var he=/* @__PURE__ */ new Set([`==`,`!=`,`<=`,`>=`]);function*ge(e,t){let n=l(e),r=f(e,2);if(he.has(r)){u(e,2);let i={type:`COMPARISON`,value:r,span:{start:n,end:l(e)},kind:r};return e.trace!==!1&&(yield m(`comparison`,i,t)),i}return null}function _e(e,t){if(t>0||!e.input.startsWith(`>>[`,e.offset))return null;let n=e.input.lastIndexOf(`
`,e.offset-1)+1;if(!/^[\t ]*$/.test(e.input.slice(n,e.offset)))return null;let r=l(e);return u(e,2),{type:`STREAM_CLOSE`,kind:`>>`,value:`>>`,span:{start:r,end:l(e)}}}function ve(e,t){let n=t;for(;n<e.length&&e[n]!==`
`&&e[n]!==`\r`;)n++;return n}var ye=`~?.%=&!#*^$@`,be=/[\s(\[{"'`,;]/,xe=/[A-Za-z_]/,Se=/[A-Za-z0-9_-]/,Ce=/[A-Za-z0-9_\-.:,=~#!?$%&*^ ]/,we={"[":`]`,"(":`)`,"{":`}`};function Te(e,t,n,r){let i=e[t];if(!ye.includes(i)||t>n&&!be.test(e[t-1]))return null;let a=t+1;if(i===`~`&&e[a]===`"`)return Oe(e,a,r);if(i===`#`&&(e[a]===`>`||e[a]===`:`||e[a]===`!`))return xe.test(e[a+1]??``)?Ee(e,a+1,r):null;if(i===`~`&&e[a]===`#`&&a++,i===`$`&&e[a]===`{`)return De(e,a,r);let o=i!==`.`&&xe.test(e[a]??``);if(o&&(a=Ee(e,a,r)),o&&i===`@`)for(;e[a]===`/`&&Se.test(e[a+1]??``);)a=Ee(e,a+1,r);let s=a;for(;s<r&&we[e[s]];){let t=De(e,s,r);if(t===null)return null;s=t}return o||s>a?s:null}function Ee(e,t,n){for(;t<n;)if(Se.test(e[t]))t++;else if(e[t]===`.`&&Se.test(e[t+1]??``))t++;else break;return t}function De(e,t,n){let r=e[t],i=we[r],a=0;for(let o=t;o<n;o++){let t=e[o];if(t===r)a++;else if(t===i){if(a--,a===0)return o+1}else if(!Ce.test(t))return null}return null}function Oe(e,t,n){for(let r=t+1;r<n;r++)if(e[r]===`\\`)r++;else if(e[r]===`"`)return r+1;return null}var ke={git_sha1:{pattern:`[0-9a-f]{7,40}`,identity:`content`},git_sha256:{pattern:`[0-9a-f]{7,64}`,identity:`content`},jj_change:{pattern:`[k-z]{8,32}`,identity:`change`}},Ae=[`git_sha1`],je=/* @__PURE__ */ new Map;function Me(e){let t=e.join(`,`),n=je.get(t);return n||(n=RegExp(`^(?:${e.map(e=>ke[e].pattern).join(`|`)})(?=\\))`),je.set(t,n)),n}function Ne(e,t=Ae){if(e.input[e.offset-1]!==`(`)return null;let n=Me(t).exec(e.input.slice(e.offset,e.offset+65));if(!n)return null;let r=l(e);return u(e,n[0].length),{type:`IDENTIFIER`,kind:`commit_ref`,value:n[0],span:{start:r,end:l(e)},identifier:{segments:[n[0]],qualified:!1}}}function*Pe(e,t=0,n={}){let r=c(e),i=[],a=O(n.profile),o=k(ee(a)),d=ne(te(a)),f=ie(a.stringQuotes),y=(n.eventPolicy??`trace`)===`trace`;r.trace=y;let x=[g,_,v,ue,d,ge,de,S,o,re,M,oe,b,ce,f,ae,le,se,fe,pe,me];yield{type:`enter`,rule:`tokenize`,position:l(r),data:{input:e.slice(0,50)+(e.length>50?`...`:``)},timestamp:y?performance.now():0,depth:t};function*C(e,n){i.push(e),y&&(yield m(n,e,t))}function*w(){let e=n.planStream?Ne(r,n.commitRefForms):null;if(e){yield*C(e,`commitRef`);return}for(let e of x){let n=e(r,t+1),a=n.next();for(;!a.done;)yield a.value,a=n.next();if(a.value!==null){i.push(a.value);return}}if(p(r))return;let o=l(r),s=r.input[r.offset];a.unknownAsText?(u(r),yield*C({type:`TEXT`,value:s,span:{start:o,end:l(r)}},`text`)):(yield h(`tokenize`,o,{message:`Unexpected character: ${s}`,found:s,recoverable:!0},t),u(r))}function*T(){let e=ve(r.input,r.offset),t=r.offset,n=l(r),i=function*(){r.offset!==n.offset&&(yield*C({type:`TEXT`,value:r.input.slice(n.offset,r.offset),span:{start:n,end:l(r)}},`streamEntry`))};for(;r.offset<e;){let a=Te(r.input,r.offset,t,e);if(a===null){u(r);continue}for(yield*i();r.offset<a;)yield*w();n=l(r)}yield*i()}for(;!p(r);){let e=_e(r,r.streamDepth??0);if(e){yield*C(e,`streamEntry`),yield*T();continue}yield*w()}let E={type:`EOF`,value:``,span:{start:l(r),end:l(r)}};return i.push(E),s(e,i),y&&(yield m(`eof`,E,t)),yield{type:`exit`,rule:`tokenize`,position:l(r),data:{success:!0,consumed:r.offset,result:i},timestamp:y?performance.now():0,depth:t},i}function Fe(e,t=`low`,n=!0){return{tokens:e,position:0,marks:[],contextMode:t,streamDepth:0,furthest:0,proseGround:!1,keepRuleTrace:n}}function N(e){return e.tokens[e.position]??e.tokens[e.tokens.length-1]}function P(e,t=0){return e.tokens[e.position+t]}function F(e){let t=N(e);return e.position<e.tokens.length-1&&(e.position++,e.position>e.furthest&&(e.furthest=e.position)),t}function Ie(e){return N(e).type===`EOF`}function Le(e){e.marks.push(e.position)}function Re(e){e.marks.pop()}function ze(e){let t=e.marks.pop();t!==void 0&&(e.position=t)}function I(e){return N(e).span.start}var Be=/* @__PURE__ */ new Set([`CONTAINER_OPEN`,`CAPSULE_OPEN`,`STREAM_OPEN`,`NRANGE_OPEN`]),Ve=/* @__PURE__ */ new Set([`CONTAINER_CLOSE`,`CAPSULE_CLOSE`,`STREAM_CLOSE`,`NRANGE_CLOSE`]),He={"}":`{`,"]":`[`,")":`(`,">":`<`,">>":`<<`,"))":`((`};function Ue(e){let t=[];for(let n of e)Be.has(n.type)?t.push(n):Ve.has(n.type)&&t.at(-1)?.value===He[n.value]&&t.pop();return t.at(-1)}function We(e,t){let n=e.furthest;for(;e.tokens[n]?.type===`WHITESPACE`||e.tokens[n]?.type===`COMMENT`;)n++;let r=e.tokens[n]??t,i=r.type===`EOF`?Ue(e.tokens):void 0;return{position:r.span.start,found:r.type,value:r.value,opener:{position:t.span.start,found:t.type,value:t.value},...i?{unclosed:{position:i.span.start,value:i.value}}:{}}}function Ge(e,t){if(e.unclosed){let{position:n,value:r}=e.unclosed;return`${t} reached the end of the surface with ${JSON.stringify(r)} from line ${n.line}, column ${n.column} still open; surface degraded to prose.`}return`${t} stopped at ${e.found} ${JSON.stringify(e.value)} (line ${e.position.line}, column ${e.position.column}); surface degraded to prose.`}function L(e,t){return function*(n,r){let i=I(n),a=N(n),o=n.keepRuleTrace;return o&&(yield{type:`enter`,rule:`token(${e}${t?`:`+t:``})`,position:i,data:{input:a.value},timestamp:performance.now(),depth:r}),a.type===e&&(!t||a.kind===t)?(F(n),o&&(yield{type:`match`,rule:`token(${e})`,position:i,data:{matched:a.value,expected:e},timestamp:performance.now(),depth:r}),o&&(yield{type:`exit`,rule:`token(${e})`,position:I(n),data:{success:!0,consumed:1,result:a},timestamp:performance.now(),depth:r}),{success:!0,value:a,consumed:1}):(o&&(yield{type:`exit`,rule:`token(${e})`,position:i,data:{success:!1,consumed:0,result:void 0},timestamp:performance.now(),depth:r}),{success:!1,consumed:0,error:{message:`Expected ${e}${t?`:`+t:``}, found ${a.type}:${a.value}`,expected:t?[`${e}:${t}`]:[e],found:a.value,recoverable:!0}})}}function Ke(e){return function*(t,n){let r=I(t),i=N(t),a=t.keepRuleTrace;return a&&(yield{type:`enter`,rule:`literal("${e}")`,position:r,data:{input:i.value},timestamp:performance.now(),depth:n}),i.value===e?(F(t),a&&(yield{type:`match`,rule:`literal`,position:r,data:{matched:e},timestamp:performance.now(),depth:n}),a&&(yield{type:`exit`,rule:`literal`,position:I(t),data:{success:!0,consumed:1,result:i},timestamp:performance.now(),depth:n}),{success:!0,value:i,consumed:1}):(a&&(yield{type:`exit`,rule:`literal`,position:r,data:{success:!1,consumed:0},timestamp:performance.now(),depth:n}),{success:!1,consumed:0,error:{message:`Expected "${e}", found "${i.value}"`,expected:[e],found:i.value,recoverable:!0}})}}function R(...e){return function*(t,n){let r=t.keepRuleTrace,i=I(t),a=[];r&&(yield{type:`enter`,rule:`choice`,position:i,data:{input:N(t).value},timestamp:performance.now(),depth:n});for(let o=0;o<e.length;o++){Le(t);let s=e[o],c=s(t,n+1),l=c.next();for(;!l.done;)yield l.value,l=c.next();let u=l.value;if(u.success)return Re(t),r&&(yield{type:`exit`,rule:`choice`,position:I(t),data:{success:!0,consumed:u.consumed,result:u.value},timestamp:performance.now(),depth:n}),u;ze(t),u.error&&a.push(u.error),r&&(yield{type:`backtrack`,rule:`choice`,position:i,data:{reason:`Alternative ${o} failed`,alternatives:e.map((e,t)=>`alt${t}`),tried:o+1},timestamp:performance.now(),depth:n})}return r&&(yield{type:`exit`,rule:`choice`,position:i,data:{success:!1,consumed:0},timestamp:performance.now(),depth:n}),{success:!1,consumed:0,error:{message:`No alternative matched`,expected:a.flatMap(e=>e.expected??[]),found:N(t).value,recoverable:!0}}}}function qe(e,t){return function*(n,r){let i=I(n),a=e(n,r),o=a.next();for(;!o.done;)yield o.value,o=a.next();if(o.value.success){let e={start:i,end:I(n)};return{success:!0,value:t(o.value.value,e),consumed:o.value.consumed}}return{success:!1,consumed:0,error:o.value.error}}}function Je(e,t){return function*(n,r){let i=n.keepRuleTrace,a=I(n);i&&(yield{type:`enter`,rule:`sepBy`,position:a,data:{input:N(n).value},timestamp:performance.now(),depth:r}),Le(n);let o=e(n,r+1),s=o.next();for(;!s.done;)yield s.value,s=o.next();if(!s.value.success)return ze(n),i&&(yield{type:`exit`,rule:`sepBy`,position:a,data:{success:!0,consumed:0,result:[]},timestamp:performance.now(),depth:r}),{success:!0,value:[],consumed:0};Re(n);let c=[s.value.value],l=s.value.consumed;for(;!Ie(n);){Le(n);let i=t(n,r+1),a=i.next();for(;!a.done;)yield a.value,a=i.next();if(!a.value.success){ze(n);break}l+=a.value.consumed;let o=e(n,r+1),s=o.next();for(;!s.done;)yield s.value,s=o.next();if(!s.value.success){ze(n);break}Re(n),c.push(s.value.value),l+=s.value.consumed}return i&&(yield{type:`exit`,rule:`sepBy`,position:I(n),data:{success:!0,consumed:l,result:c},timestamp:performance.now(),depth:r}),{success:!0,value:c,consumed:l}}}function Ye(e,t){return function*(n,r){let i=n.keepRuleTrace,a=I(n);i&&(yield{type:`enter`,rule:`sepByOptional`,position:a,data:{input:N(n).value},timestamp:performance.now(),depth:r});let o=[],s=[],c=0;for(;!Ie(n);){Le(n);let i=e(n,r+1),a=i.next();for(;!a.done;)yield a.value,a=i.next();if(!a.value.success||a.value.consumed===0){ze(n);break}Re(n),o.push(a.value.value),c+=a.value.consumed,Le(n);let l=t(n,r+1),u=l.next();for(;!u.done;)yield u.value,u=l.next();u.value.success?(Re(n),c+=u.value.consumed,s.push(u.value.value)):(ze(n),s.push(void 0))}return i&&(yield{type:`exit`,rule:`sepByOptional`,position:I(n),data:{success:!0,consumed:c,result:o},timestamp:performance.now(),depth:r}),{success:!0,value:{items:o,separators:s},consumed:c}}}function Xe(e){return function*(t,n){let r=e()(t,n),i=r.next();for(;!i.done;)yield i.value,i=r.next();return i.value}}function z(e,t){return function*(n,r){if(!n.keepRuleTrace)return yield*t(n,r+1);yield{type:`enter`,rule:e,position:I(n),data:{input:N(n).value},timestamp:performance.now(),depth:r};let i=t(n,r+1),a=i.next();for(;!a.done;)yield a.value,a=i.next();return yield{type:`exit`,rule:e,position:I(n),data:{success:a.value.success,consumed:a.value.consumed,result:a.value.value},timestamp:performance.now(),depth:r},a.value}}function B(e){let t=0;for(;N(e).type===`WHITESPACE`||N(e).type===`COMMENT`;)F(e),t++;return t}function V(e){return function*(t,n){B(t);let r=e(t,n),i=r.next();for(;!i.done;)yield i.value,i=r.next();return i.value}}var Ze=V(L(`OPERATOR`)),Qe=V(L(`MODIFIER`)),$e=V(L(`CONNECTOR`)),et=V(L(`SPREAD`)),tt=V(L(`ARROW`)),H=V(L(`IDENTIFIER`)),nt=V(L(`STRING`)),rt=V(L(`NUMBER`)),it=V(L(`BOOLEAN`)),at=V(L(`PHRASE`)),ot=V(L(`ANNOTATION`)),st=V(L(`PARTICLE`)),ct=V(L(`APPOSITION`)),lt=V(L(`COLON`)),ut=V(L(`COMMA`)),dt=V(L(`STREAM_OPEN`)),ft=V(L(`STREAM_CLOSE`)),pt=V(L(`NRANGE_OPEN`)),mt=V(L(`NRANGE_CLOSE`)),ht=V(L(`CAPSULE_OPEN`)),gt=V(L(`CAPSULE_CLOSE`)),_t=V(L(`CONTAINER_OPEN`,`(`)),vt=V(L(`CONTAINER_CLOSE`,`)`)),yt=V(L(`CONTAINER_OPEN`,`[`)),bt=V(L(`CONTAINER_CLOSE`,`]`)),xt=V(L(`CONTAINER_OPEN`,`{`)),St=V(L(`CONTAINER_CLOSE`,`}`)),U=z(`literal`,qe(R(nt,rt,it,at),(e,t)=>({type:`Literal`,span:t,token:e}))),Ct=z(`identifier`,qe(H,(e,t)=>({type:`Identifier`,span:t,token:e})));function wt(e){return e.type===`IDENTIFIER`||e.type===`TEXT`||e.type===`NUMBER`||e.type===`DOT`||e.type===`CONNECTOR`&&(e.value===`/`||e.value===`..`)||e.type===`OPERATOR`&&e.value===`.`}function Tt(e){if(e.length===0)return null;let t=e.map(e=>e.value).join(``);return t?{raw:t,parts:t.includes(`/`)?t.split(`/`).filter(Boolean):t.split(`.`).filter(Boolean),span:{start:e[0].span.start,end:e[e.length-1].span.end}}:null}function Et(e){return e.type===`OPERATOR`&&e.value===`.`||e.type===`CONNECTOR`&&(e.value===`..`||e.value===`/`)}function Dt(e){return e.type===`IDENTIFIER`||e.type===`NUMBER`||e.type===`CONNECTOR`&&(e.value===`/`||e.value===`..`)||e.type===`OPERATOR`&&(e.value===`.`||e.value===`*`)}function Ot(e){return e?!!(e.startsWith(`./`)||e.startsWith(`../`)||e.startsWith(`/`)||e.includes(`/`)||/\.[A-Za-z][\w-]{0,7}$/.test(e)):!1}function kt(e,t){return e.span.end.offset===t.span.start.offset}function At(e){let t=[],n=e.position,r;for(;n<e.tokens.length;){let i=e.tokens[n];if(!i)break;if(i.type===`CAPSULE_CLOSE`)return t.length>0?t:[];if(!Dt(i)||r&&!kt(r,i))break;t.push(i),r=i,n+=1}return[]}function jt(e){let t=e.tokens[e.position];if(!t||!Et(t))return[];let n=[],r=e.position,i;for(;r<e.tokens.length;){let t=e.tokens[r];if(!t||!Dt(t)||i&&!kt(i,t))break;n.push(t),i=t,r+=1}if(n.length===0)return[];let a=n.map(e=>e.value).join(``);return a.startsWith(`./`)||a.startsWith(`../`)||a.startsWith(`/`)?n:[]}function Mt(e,t){for(let n=0;n<t;n+=1)F(e)}function Nt(e){return`"${e.replace(/\\/g,`\\\\`).replace(/"/g,`\\"`)}"`}function Pt(e){return{type:`STRING`,value:Nt(e.map(e=>e.value).join(``)),span:{start:e[0].span.start,end:e[e.length-1].span.end},kind:`"`}}function Ft(e,t,n){return{type:`warning`,rule:`pathRef.sugar`,position:I(e),data:{message:n,expected:[`string`],found:N(e).type,recoverable:!0},timestamp:performance.now(),depth:t}}var W=z(`reference`,function*(e,t){let n=I(e),r=L(`OPERATOR`,`@`)(e,t+1),i=r.next();for(;!i.done;)yield i.value,i=r.next();if(!i.value.success)return{success:!1,consumed:0,error:i.value.error};let a=i.value.consumed;B(e);let o=[],s=!1;for(;;){let t=N(e);if(!wt(t))break;if(t.type===`CONNECTOR`&&t.value===`..`){let t=o[o.length-1]?.type===`CONNECTOR`&&o[o.length-1]?.value===`/`,n=P(e,1),r=n?.type===`CONNECTOR`&&n.value===`/`;if(!s&&!t&&!r)break}o.push(t),t.type===`CONNECTOR`&&t.value===`/`&&(s=!0),F(e),a+=1}let c=Tt(o);if(!c)return{success:!1,consumed:0,error:{message:`Expected reference path after @`,expected:[`identifier`],found:N(e).type,recoverable:!0}};let l=c.parts.map(e=>({type:`IDENTIFIER`,value:e,span:c.span}));return{success:!0,value:{type:`Reference`,span:{start:n,end:I(e)},path:l,raw:c.raw},consumed:a}}),It=z(`pathRef`,function*(e,t){let n=I(e),r=L(`OPERATOR`,`~`)(e,t+1),i=r.next();for(;!i.done;)yield i.value,i=r.next();if(!i.value.success)return{success:!1,consumed:0,error:i.value.error};let a=i.value.consumed,o=i.value.value;B(e);let s;if(N(e).type===`CAPSULE_OPEN`){let r=ht(e,t+1),i=r.next();for(;!i.done;)yield i.value,i=r.next();if(!i.value.success)return{success:!1,consumed:0,error:i.value.error};a+=i.value.consumed,B(e);let c=At(e);if(c.length>0){if(Ot(c.map(e=>e.value).join(``))){let r=Pt(c);Mt(e,c.length),a+=c.length,B(e);let i=gt(e,t+1),s=i.next();for(;!s.done;)yield s.value,s=i.next();return s.value.success?(a+=s.value.consumed,{success:!0,value:{type:`PathRef`,span:{start:n,end:I(e)},operator:o,path:{type:`Literal`,span:r.span,token:r}},consumed:a}):{success:!1,consumed:0,error:s.value.error}}return{success:!1,consumed:0,error:{message:`Bounded ~<…> PathRef requires a path-shaped interior (./ ../ / or file extension). Use ~"…" for paths; ~<name> is membrane potential.`,expected:[`path-shaped interior`,`string path after tag`],found:N(e).type,recoverable:!0}}}let l=H(e,t+1),u=l.next();for(;!u.done;)yield u.value,u=l.next();if(!u.value.success)return{success:!1,consumed:0,error:u.value.error??{message:`Expected tag identifier inside <...>`,expected:[`identifier`],found:N(e).type,recoverable:!1}};s=u.value.value,a+=u.value.consumed,B(e);let d=gt(e,t+1),f=d.next();for(;!f.done;)yield f.value,f=d.next();if(!f.value.success)return{success:!1,consumed:0,error:f.value.error};if(a+=f.value.consumed,B(e),N(e).type!==`STRING`&&jt(e).length===0)return{success:!1,consumed:0,error:{message:`Labeled path form is ~<tag>"path". Bare ~<name> is membrane potential, not PathRef.`,expected:[`string path`],found:N(e).type,recoverable:!0}}}B(e);let c=nt(e,t+1),l=c.next();for(;!l.done;)yield l.value,l=c.next();let u;if(!l.value.success){let n=jt(e);if(n.length>0){if(e.contextMode===`low`)return{success:!1,consumed:0,error:{message:`Unquoted local path references are high-context sugar. Use ~"..." or parse with contextMode: "high".`,expected:[`string`],found:N(e).type,recoverable:!1}};u=Pt(n),Mt(e,n.length),a+=n.length,yield Ft(e,t,`Desugared bare local path to canonical quoted path reference.`)}else return{success:!1,consumed:0,error:l.value.error??{message:`Expected string literal path after ~`,expected:[`string`],found:N(e).type,recoverable:!1}}}return u||(u=l.value.value,a+=l.value.consumed),{success:!0,value:{type:`PathRef`,span:{start:n,end:I(e)},operator:o,tag:s,path:{type:`Literal`,span:{start:u.span.start,end:u.span.end},token:u}},consumed:a}}),Lt=/* @__PURE__ */ new Set([`~`,`$`,`=`,`@`,`?`,`^`,`!`,`&`,`*`,`%`]),Rt=z(`particle`,function*(e,t){let n=N(e),r=P(e,1),i,a=0;n.type===`OPERATOR`&&Lt.has(n.value)&&r?.type===`PARTICLE`&&n.span.end.offset===r.span.start.offset&&(i=n,F(e),a+=1);let o=st(e,t+1),s=o.next();for(;!s.done;)yield s.value,s=o.next();if(!s.value.success)return{success:!1,consumed:0,error:s.value.error};a+=s.value.consumed;let c=s.value.value,l=c.value.charAt(1),u={type:`IDENTIFIER`,value:c.value.slice(2),span:c.span},d=i?{start:i.span.start,end:c.span.end}:c.span;return{success:!0,consumed:a,value:{type:`Particle`,...i?{stance:i}:{},token:c,aim:l,name:u,span:d}}}),zt=z(`apposition`,function*(e,t){let n=I(e),r=ct(e,t+1),i=r.next();for(;!i.done;)yield i.value,i=r.next();if(!i.value.success)return{success:!1,consumed:0,error:i.value.error};let a=i.value.value,o=y(a.value);return{success:!0,value:{type:`Annotation`,span:{start:n,end:I(e)},name:{type:`IDENTIFIER`,value:o.name??``,span:a.span},apposition:{body:o.body,anonymous:o.name===null}},consumed:i.value.consumed}}),Bt=z(`annotation`,function*(e,t){let n=I(e),r=ot(e,t+1),i=r.next();for(;!i.done;)yield i.value,i=r.next();if(!i.value.success)return{success:!1,consumed:0,error:i.value.error};let a=i.value.consumed,o=i.value.value,s={type:`IDENTIFIER`,value:o.value.startsWith(`~#`)?o.value.slice(2):o.value.slice(1),span:o.span},c;if(B(e),N(e).type===`COLON`){let n=lt(e,t+1),r=n.next();for(;!r.done;)yield r.value,r=n.next();if(r.value.success){a+=r.value.consumed;let n=R(It,W,U)(e,t+1),i=n.next();for(;!i.done;)yield i.value,i=n.next();if(i.value.success)a+=i.value.consumed,c=i.value.value;else{let n=jt(e);if(n.length>0){if(e.contextMode===`low`)return{success:!1,consumed:0,error:{message:`Unquoted annotation path payload is high-context sugar. Use ~#tag "./path" or parse with contextMode: "high".`,expected:[`string`],found:N(e).type,recoverable:!1}};let r=Pt(n);Mt(e,n.length),a+=n.length,c={type:`Literal`,span:{start:r.span.start,end:r.span.end},token:r},yield Ft(e,t,`Desugared unquoted annotation path payload to canonical quoted string.`)}}}}else{B(e);let n=R(It,W,U)(e,t+1),r=n.next();for(;!r.done;)yield r.value,r=n.next();if(r.value.success)a+=r.value.consumed,c=r.value.value;else{let n=jt(e);if(n.length>0){if(e.contextMode===`low`)return{success:!1,consumed:0,error:{message:`Unquoted annotation path payload is high-context sugar. Use ~#tag "./path" or parse with contextMode: "high".`,expected:[`string`],found:N(e).type,recoverable:!1}};let r=Pt(n);Mt(e,n.length),a+=n.length,c={type:`Literal`,span:{start:r.span.start,end:r.span.end},token:r},yield Ft(e,t,`Desugared unquoted annotation path payload to canonical quoted string.`)}}}return{success:!0,value:{type:`Annotation`,span:{start:n,end:I(e)},name:s,value:c},consumed:a}}),Vt=z(`modifierChain`,function*(e,t){let n=I(e),r=Qe(e,t+1),i=r.next();for(;!i.done;)yield i.value,i=r.next();if(!i.value.success)return{success:!1,consumed:0,error:i.value.error};let a=[i.value.value],o=i.value.consumed;if(B(e),N(e).value===`.`){let n=e.position,r=Ke(`.`)(e,t+1),i=r.next();for(;!i.done;)yield i.value,i=r.next();if(i.value.success){o+=i.value.consumed;let r=Qe(e,t+1),s=r.next();for(;!s.done;)yield s.value,s=r.next();s.value.success?(a.push(s.value.value),o+=s.value.consumed):e.position=n}}return{success:!0,value:{type:`ModifierChain`,span:{start:n,end:I(e)},modifiers:a},consumed:o}}),Ht=z(`match`,function*(e,t){let n=I(e),r=N(e);if(r.type!==`OPERATOR`||r.value!==`?`)return{success:!1,consumed:0};let i=P(e,1);if(i?.type!==`IDENTIFIER`||i.value!==`match`)return{success:!1,consumed:0};F(e),F(e);let a=2;if(B(e),N(e).type!==`CONTAINER_OPEN`||N(e).value!==`[`)return{success:!1,consumed:0};F(e),a+=1,B(e);let o=G(e,t+1),s=o.next();for(;!s.done;)yield s.value,s=o.next();if(!s.value.success)return{success:!1,consumed:0};a+=s.value.consumed;let c=s.value.value;if(B(e),N(e).type!==`CONTAINER_CLOSE`||N(e).value!==`]`||(F(e),a+=1,B(e),N(e).type!==`CONTAINER_OPEN`||N(e).value!==`{`))return{success:!1,consumed:0};F(e),a+=1;let l=[];for(;;){if(B(e),N(e).type===`CONTAINER_CLOSE`&&N(e).value===`}`){F(e),a+=1;break}if(N(e).type===`EOF`)return{success:!1,consumed:0};let n=Vn(e,t+1),r=n.next();for(;!r.done;)yield r.value,r=n.next();if(!r.value.success)return{success:!1,consumed:0,error:r.value.error??{message:`Invalid match arm`,expected:[`pattern => handler`],found:N(e).type,recoverable:!1}};l.push(r.value.value),a+=r.value.consumed,B(e),N(e).type===`COMMA`&&(F(e),a+=1)}return{success:!0,value:{type:`Match`,span:{start:n,end:I(e)},input:c,arms:l},consumed:a}});function Ut(e,t){let n=t.span.start.line,r=[],i=0;for(;;){let t=N(e);if(t.type===`EOF`||t.span.start.line!==n||t.type===`COMMENT`)break;r.push(t),F(e),i+=1}let a=0;for(;a<r.length&&r[a].type===`WHITESPACE`;)a++;let o=r.length-1;for(;o>=a&&r[o].type===`WHITESPACE`;)o--;let s=a<=o?r.slice(a,o+1).map(e=>e.value).join(``):``;return{chunk:{type:`ProseChunk`,span:a<=o?{start:r[a].span.start,end:r[o].span.end}:{start:t.span.end,end:t.span.end},text:s},consumed:i}}var Wt=z(`streamEntry`,function*(e,t){if(e.streamDepth>0||N(e).type!==`STREAM_CLOSE`)return{success:!1,consumed:0};let n=I(e),r=N(e);F(e);let i=1,{chunk:a,consumed:o}=Ut(e,r);return i+=o,yield*[],{success:!0,value:{type:`Bullet`,span:{start:n,end:I(e)},marker:r,item:a},consumed:i}}),Gt=z(`bullet`,function*(e,t){let n=I(e),r=L(`CONNECTOR`,`..`)(e,t+1),i=r.next();for(;!i.done;)yield i.value,i=r.next();if(!i.value.success)return{success:!1,consumed:0,error:i.value.error};let a=i.value.consumed,o=i.value.value;B(e);let s=N(e);if(s.type===`OPERATOR`||s.type===`CAPSULE_OPEN`||s.type===`STREAM_OPEN`||s.type===`NRANGE_OPEN`||s.type===`CONTAINER_OPEN`){let r=G(e,t+1),i=r.next();for(;!i.done;)yield i.value,i=r.next();return i.value.success?(a+=i.value.consumed,{success:!0,value:{type:`Bullet`,span:{start:n,end:I(e)},marker:o,item:i.value.value},consumed:a}):{success:!1,consumed:0,error:i.value.error}}let{chunk:c,consumed:l}=Ut(e,o);return a+=l,{success:!0,value:{type:`Bullet`,span:{start:n,end:I(e)},marker:o,item:c},consumed:a}});function Kt(e){return e.type===`WHITESPACE`}function qt(e,t){let n=e[t].span.start.line,r=e[t].span.start.column;for(let i=t-1;i>=0;i--){let t=e[i];if(t.span.end.line<n)break;t.span.start.line===n&&!Kt(t)&&t.type!==`COMMENT`&&(r=Math.min(r,t.span.start.column))}return r}function Jt(e,t){for(let n=t;n<e.length;n++){let t=e[n];if(!Kt(t))return t}}function Yt(e){let t=e.replace(/\r\n/g,`
`).split(`
`);for(;t.length>0&&t[0].trim()===``;)t.shift();for(;t.length>0&&t[t.length-1].trim()===``;)t.pop();let n=t.filter(e=>e.trim().length>0).map(e=>e.match(/^[ \t]*/)?.[0].length??0),r=n.length>0?Math.min(...n):0;return t.map(e=>e.slice(Math.min(r,e.length))).join(`
`)}var Xt=z(`blockScalar`,function*(e,t){yield*[];let n=e.position,r=N(e);if(r.type!==`CONNECTOR`||r.value!==`|`)return{success:!1,consumed:0,error:{message:`Expected an indentation-bounded block scalar`,expected:[`| followed by an indented line`],found:r.type,recoverable:!0}};let i=Jt(e.tokens,n+1);if(i&&i.span.start.line===r.span.start.line)return{success:!1,consumed:0,error:{message:`Inline | remains a connector`,expected:[`newline after |`],found:i.type,recoverable:!0}};let a=qt(e.tokens,n),o=[],s=1;for(F(e);;){let t=N(e);if(t.type===`EOF`)break;let n=Kt(t)?Jt(e.tokens,e.position+1):t;if(!n||n.type===`EOF`||n.span.start.line>r.span.start.line&&n.span.start.column<=a)break;o.push(t),F(e),s++}let c=o[o.length-1]??r;return{success:!0,consumed:s,value:{type:`ProseChunk`,span:{start:r.span.start,end:c.span.end},text:Yt(o.map(e=>e.value).join(``))}}});function Zt(e){return e.type===`OPERATOR`||e.type===`PARTICLE`||e.type===`CAPSULE_OPEN`||e.type===`STREAM_OPEN`||e.type===`NRANGE_OPEN`||e.type===`CONTAINER_OPEN`}function Qt(e){let t=N(e),n=t.span.start,r=t.span.end,i=t.value,a=0;for(;!Ie(e);){let t=N(e);if(t.type===`EOF`||a>0&&Zt(t))break;i+=t.value,r=t.span.end,F(e),a++}return{node:{type:`ProseChunk`,span:{start:n,end:r},text:i},consumed:a}}var $t=/^['\u2018\u2019\u201C\u201D\u00B7\u2013\u2014\u2026\p{L}\p{M}]$/u;function en(e){return e.type===`TEXT`&&$t.test(e.value)}function tn(e){let t=e.tokens[e.position-1],n=e.tokens[e.position-2];return t?.type===`IDENTIFIER`&&n?.type===`OPERATOR`&&t.span.end.offset===N(e).span.start.offset&&n.span.end.offset===t.span.start.offset}var nn=z(`proseTextRun`,function*(e,t){yield*[];let n=N(e);if(!e.proseGround||!en(n)||tn(e))return{success:!1,consumed:0,error:{message:`No prose text`,recoverable:!0,expected:[`Text`],found:n.type}};let r=``,i=n.span.end,a=0;for(;!Ie(e);){let t=N(e),n=t.span.start.offset===i.offset&&(t.type===`IDENTIFIER`||t.type===`NUMBER`);if(!en(t)&&!(a>0&&n))break;r+=t.value,i=t.span.end,F(e),a++}return{success:!0,value:{type:`ProseChunk`,span:{start:n.span.start,end:i},text:r},consumed:a}}),rn=z(`proseText`,function*(e,t){yield*[];let n=I(e),r=``,i=0;for(;!Ie(e);){let t=N(e);if(t.type===`EOF`||Zt(t))break;r+=t.value,F(e),i++}let a=I(e);return i===0?{success:!1,consumed:0,error:{message:`No text content`,recoverable:!0,expected:[`Text`],found:Ie(e)?`EOF`:N(e).type}}:{success:!0,value:{type:`ProseChunk`,span:{start:n,end:a},text:r},consumed:i}}),an=z(`prose`,function*(e,t){let n=I(e),r=[],i=0;for(;!Ie(e);){let n=N(e);if(n.type===`EOF`)break;if(Zt(n)){let n=G(e,t+1),a=[],o=n.next();for(;!o.done;)a.push(o.value),o=n.next();if(o.value.success){for(let e of a)yield e;r.push(o.value.value),i+=o.value.consumed}else{let t=Qt(e);r.push(t.node),i+=t.consumed}}else{let n=rn(e,t+1),a=n.next();for(;!a.done;)yield a.value,a=n.next();a.value.success?(r.push(a.value.value),i+=a.value.consumed):(F(e),i++)}}return{success:!0,value:{type:`Prose`,span:{start:n,end:I(e)},chunks:r},consumed:i}}),on=/* @__PURE__ */ new Set([`#`,`?`]),sn=/* @__PURE__ */ new Set([`.`,`#`,`?`,`!`]),cn=/* @__PURE__ */ new Set([`~`,`^`,`&`,`@`]),ln=/* @__PURE__ */ new Set([`MODIFIER`,`SPREAD`,`CONTAINER_OPEN`,`STREAM_OPEN`,`NRANGE_OPEN`,`CAPSULE_OPEN`,`IDENTIFIER`,`PHRASE`,`HOLE`,`STRING`,`NUMBER`,`BOOLEAN`,`REFERENCE`,`ANNOTATION`,`APPOSITION`,`PARTICLE`]);function un(e){return e.type!==`Operation`||!!(e.position===`postfix`||e.subject||e.operatorLabel||e.modifiers||e.frame||e.body||e.linePayload)}function dn(e,t,n){if(!un(t))return 0;let r=e.position-1;for(;r>=n&&(e.tokens[r]?.type===`WHITESPACE`||e.tokens[r]?.type===`COMMENT`);)r--;let i=r>=n?e.tokens[r]:void 0;if(!i)return 0;let a=0,o=i.span.end.offset;for(;;){let t=P(e,a);if(!t||t.type!==`OPERATOR`||t.span.start.offset!==o||t.value===`<>`)break;o=t.span.end.offset,a++}if(a===0)return 0;let s=P(e,a);if(s&&s.span.start.offset===o&&ln.has(s.type)){let t=P(e,a-1);return cn.has(t.value)?a-1:0}return a}var fn=`Unquoted local path references are high-context sugar. Use ~"..." or parse with contextMode: "high".`;function pn(e,t){let n=N(e);if(n.span.start.offset!==t.span.end.offset)return!1;let r=n,i=0;if(n.type===`CAPSULE_OPEN`){let t=0;for(;;i++){let a=P(e,i);if(!a||a.type===`EOF`||a.span.start.line!==n.span.start.line)return!1;if(a.type===`CAPSULE_OPEN`&&t++,a.type===`CAPSULE_CLOSE`&&--t===0){r=a;break}}}else if(n.type!==`STRING`)return!1;let a=P(e,i+1);return a?.type===`CONTAINER_OPEN`&&(a.value===`[`||a.value===`{`)&&a.span.start.offset===r.span.end.offset}function mn(e){return e.type===`OPERATOR`&&e.value===`.`||e.type===`CONNECTOR`&&(e.value===`..`||e.value===`/`)}function hn(e){for(let t=e.position-1;t>=0;t--){let n=e.tokens[t];if(n.type!==`WHITESPACE`&&n.type!==`COMMENT`)return n.span.end.line}}function gn(e,t){for(let n=t-1;n>=0;n--){let t=e.tokens[n];if(t.type!==`WHITESPACE`)return!1;if(t.value.includes(`
`))return!0}return!0}function _n(e,t,n=0,r=!1){if(e.type===`CONTAINER_CLOSE`&&n===0)return!0;if(r)return!1;if(e.type===`COMMENT`||e.type===`CONNECTOR`||e.type===`CAPSULE_OPEN`||e.type===`CAPSULE_CLOSE`||e.type===`STREAM_OPEN`||e.type===`STREAM_CLOSE`||e.type===`NRANGE_OPEN`||e.type===`NRANGE_CLOSE`||(e.type===`COMMA`||e.type===`ARROW`)&&n===0||e.type===`WHITESPACE`&&e.value.includes(`
`))return!0;if(e.type===`OPERATOR`){let n=!t||t.type===`WHITESPACE`,r=sn.has(e.value);return n||!r}return!1}function vn(e,t,n=!1){let r=t.span.start.line,i=[],a=0,o,s=0;for(;;){let t=N(e);if(t.type===`EOF`||t.span.start.line!==r||_n(t,o,s,n))break;t.type===`CONTAINER_OPEN`?s++:t.type===`CONTAINER_CLOSE`&&s--,i.push(t),o=t,F(e),a++}let c=0;for(;c<i.length&&i[c].type===`WHITESPACE`;)c++;let l=i.length-1;for(;l>=c&&i[l].type===`WHITESPACE`;)l--;if(c>l)return{consumed:a};let u=i.slice(c,l+1).map(e=>e.value).join(``);return{node:{type:`ProseChunk`,span:{start:i[c].span.start,end:i[l].span.end},text:u},consumed:a}}var G=Xe(()=>Tn),yn=Xe(()=>jn),bn=z(`operation`,function*(e,t){let n=I(e),r=0,i,a;if(B(e),N(e).type===`MODIFIER`){let n=Vt(e,t+1),a=n.next();for(;!a.done;)yield a.value,a=n.next();a.value.success&&(i=a.value.value,r+=a.value.consumed)}B(e);let o=e.position,s=Ze(e,t+1),c=s.next();for(;!c.done;)yield c.value,c=s.next();if(!c.value.success)return{success:!1,consumed:0,error:c.value.error};let l=c.value.value;if(r+=c.value.consumed,B(e),l.value===`~`&&e.contextMode===`low`&&mn(N(e)))return{success:!1,consumed:0,error:{message:fn,expected:[`string`],found:N(e).type,recoverable:!1}};if((l.span.end.offset===N(e).span.start.offset||l.span.end.line===N(e).span.start.line&&l.span.end.column===N(e).span.start.column)&&N(e).type===`IDENTIFIER`){let n=H(e,t+1),i=n.next();for(;!i.done;)yield i.value,i=n.next();i.value.success&&(a=i.value.value,r+=i.value.consumed)}if(B(e),!i&&N(e).type===`MODIFIER`&&N(e).span.start.line===l.span.end.line){let n=Vt(e,t+1),a=n.next();for(;!a.done;)yield a.value,a=n.next();a.value.success&&(i=a.value.value,r+=a.value.consumed)}if(B(e),!i&&N(e).type===`IDENTIFIER`&&!N(e).value.startsWith(`_`)&&N(e).span.start.line===l.span.end.line){let a=H(e,t+1),o=a.next();for(;!o.done;)yield o.value,o=a.next();if(o.value.success){let a=[{type:`MODIFIER`,value:o.value.value.value,span:o.value.value.span,kind:o.value.value.value}];if(r+=o.value.consumed,B(e),N(e).value===`.`){let n=e.position,i=Ke(`.`)(e,t+1),o=i.next();for(;!o.done;)yield o.value,o=i.next();if(o.value.success){let i=H(e,t+1),s=i.next();for(;!s.done;)yield s.value,s=i.next();s.value.success?(a.push({type:`MODIFIER`,value:s.value.value.value,span:s.value.value.span,kind:s.value.value.value}),r+=o.value.consumed+s.value.consumed):e.position=n}}i={type:`ModifierChain`,span:{start:n,end:I(e)},modifiers:a}}}let u;if(l.value===`^`){if(B(e),N(e).type===`STRING`||N(e).type===`IDENTIFIER`||N(e).type===`OPERATOR`||N(e).type===`CAPSULE_OPEN`){let n=R(It,W,Ct,U,Rn,Fn,Hn,Un)(e,t+1),i=n.next();for(;!i.done;)yield i.value,i=n.next();i.value.success&&(u=i.value.value,r+=i.value.consumed)}}else if(l.value===`=`){if(B(e),N(e).type===`OPERATOR`){let n=R(It,W)(e,t+1),i=n.next();for(;!i.done;)yield i.value,i=n.next();i.value.success&&(u=i.value.value,r+=i.value.consumed)}}else if(l.value===`?`){if(B(e),N(e).type===`CONTAINER_OPEN`&&N(e).value===`(`){let n=Fn(e,t+1),i=n.next();for(;!i.done;)yield i.value,i=n.next();i.value.success&&(u=i.value.value,r+=i.value.consumed)}}else if(l.value===`~`){if(B(e),N(e).type===`CAPSULE_OPEN`){let n=Rn(e,t+1),i=n.next();for(;!i.done;)yield i.value,i=n.next();i.value.success&&(u=i.value.value,r+=i.value.consumed)}}else if(l.value===`@`){if(B(e),N(e).type===`STRING`){let n=U(e,t+1),i=n.next();for(;!i.done;)yield i.value,i=n.next();i.value.success&&(u=i.value.value,r+=i.value.consumed)}else if(N(e).type===`OPERATOR`&&N(e).value===`~`){let n=It(e,t+1),i=n.next();for(;!i.done;)yield i.value,i=n.next();i.value.success&&(u=i.value.value,r+=i.value.consumed)}}else if(l.value===`$`&&!a&&!i&&l.span.end.offset===N(e).span.start.offset&&(N(e).type===`OPERATOR`||N(e).type===`ANNOTATION`||N(e).type===`APPOSITION`||N(e).type===`CAPSULE_OPEN`)){let n=R(zt,Bt,It,W,Rn,bn)(e,t+1),i=n.next();for(;!i.done;)yield i.value,i=n.next();i.value.success&&(u=i.value.value,r+=i.value.consumed)}let d={position:e.position,consumed:r},f=!1;if(on.has(l.value)&&!u&&(N(e).type!==`CAPSULE_OPEN`||gn(e,o))&&pn(e,l)){let n=R(U,Rn)(e,t+1),i=n.next();for(;!i.done;)yield i.value,i=n.next();i.value.success&&(u=i.value.value,r+=i.value.consumed,f=!0)}let p=()=>{e.position=d.position,r=d.consumed,u=void 0,f=!1},m;if(B(e),N(e).value===`[`){let n=Nn(e,t+1),i=n.next();for(;!i.done;)yield i.value,i=n.next();if(i.value.success)m=i.value.value,r+=i.value.consumed;else if(f)p();else return{success:!1,consumed:0,error:i.value.error}}let h;if(B(e),N(e).value===`{`){let n=e.proseGround;e.proseGround=u?.type===`Capsule`;let i=Pn(e,t+1),a=i.next();for(;!a.done;)yield a.value,a=i.next();if(e.proseGround=n,a.value.success)h=a.value.value,r+=a.value.consumed;else if(f)p(),m=void 0;else return{success:!1,consumed:0,error:a.value.error}}let g;if(!m&&!h&&!u&&!(l.value===`?`&&a)&&!a?.value.startsWith(`_`)&&on.has(l.value)&&N(e).type!==`COLON`){B(e);let t=vn(e,l,l.value===`#`&&gn(e,o));t.node&&(g=t.node),r+=t.consumed}let _=I(e),v=a?a.value.startsWith(`_`)?`intrinsic`:`referential`:void 0;return{success:!0,value:{type:`Operation`,span:{start:n,end:_},...v?{coupling:v}:{},modifiers:i,operator:l,operatorLabel:a,frame:m,body:h,subject:u,linePayload:g},consumed:r}}),xn=Xe(()=>z(`term`,function*(e,t){let n=N(e),r=P(e,1);if(n.type===`OPERATOR`&&n.value===`?`&&r?.type===`IDENTIFIER`&&r.value===`match`){let n=Ht(e,t+1),r=n.next();for(;!r.done;)yield r.value,r=n.next();return r.value.success?{success:!0,value:r.value.value,consumed:r.value.consumed}:{success:!1,consumed:0,error:r.value.error??{message:`Invalid match expression`,expected:[`?match[expression]{ pattern => handler }`],found:N(e).type,recoverable:!1}}}if(n.type===`OPERATOR`&&r?.type===`IDENTIFIER`&&r.value.startsWith(`_`)&&n.span.end.offset===r.span.start.offset){let n=bn(e,t+1),r=n.next();for(;!r.done;)yield r.value,r=n.next();return r.value.success?{success:!0,value:r.value.value,consumed:r.value.consumed}:{success:!1,consumed:0,error:r.value.error??{message:`Invalid intrinsic operator coupling`,expected:[`<op>_label`],found:N(e).type,recoverable:!1}}}let i=R(Xt,Wt,Gt,zt,Bt,Rt,It,W,bn,Ct,Hn,Un,Fn,U,Rn,Nn,Ln,In,Pn,nn)(e,t+1),a=i.next();for(;!a.done;)yield a.value,a=i.next();return a.value}));function Sn(e){return e.value===`[`||e.value===`{`||e.value===`(`&&e.type===`CONTAINER_OPEN`}function Cn(e,t){return e.span.start.line!==t||e.type===`EOF`||e.type===`CONTAINER_CLOSE`||e.type===`CAPSULE_CLOSE`||e.type===`STREAM_CLOSE`||e.type===`NRANGE_CLOSE`||e.type===`COMMA`||e.type===`ARROW`||e.type===`COLON`||On(e)}function wn(e){let t=e.modifiers.map(e=>e.value);return{type:`Identifier`,span:e.span,token:{type:`IDENTIFIER`,value:t.join(`.`),span:e.span,identifier:{segments:t,qualified:t.length>1}}}}var Tn=z(`expression`,function*(e,t){let n=I(e);B(e);let r=e.position,i,a=0,o;if(N(e).type===`MODIFIER`){let n=Vt(e,t+1),s=n.next();for(;!s.done;)yield s.value,s=n.next();if(s.value.success){B(e);let t=N(e),n=t.type===`CONNECTOR`&&t.value===`..`,c=s.value.value;t.type===`OPERATOR`||n?e.position=r:t.type===`COLON`&&t.span.start.line===c.span.end.line?(o=wn(c),a=s.value.consumed):(i=c,a=s.value.consumed)}else e.position=r}let s=i?.span.end.line,c=i!==void 0&&s!==void 0&&N(e).span.start.line===s&&Sn(N(e)),l=i!==void 0&&s!==void 0&&!c&&Cn(N(e),s),u=o,d=a,f=o?r:e.position;if(!u&&!c&&!l){let n=xn(e,t+1),a=n.next();for(;!a.done;)yield a.value,a=n.next();if(a.value.success)u=a.value.value,d+=a.value.consumed;else{let t=N(e);if(!(i&&s!==void 0&&Cn(t,s)))return e.position=r,{success:!1,consumed:0,error:a.value.error}}}if(!u&&!i)return e.position=r,{success:!1,consumed:0,error:{message:`Expected an expression`,expected:[`Expression`],found:N(e).type,recoverable:!0}};let p,m,h,g,_=[],v=u?.span.end.line??s;for(;;){let n=e.position,r=d;B(e);let i=N(e);if(i.span.start.line!==v){e.position=n;break}if(!p&&i.value===`[`){let n=Nn(e,t+1),r=n.next();for(;!r.done;)yield r.value,r=n.next();if(!r.value.success)return{success:!1,consumed:0,error:r.value.error};p=r.value.value,_.push(`frame`),d+=r.value.consumed;continue}if(!m&&i.value===`{`){let n=Pn(e,t+1),r=n.next();for(;!r.done;)yield r.value,r=n.next();if(!r.value.success)return{success:!1,consumed:0,error:r.value.error};m=r.value.value,_.push(`body`),d+=r.value.consumed;continue}if(!h&&i.value===`(`&&i.type===`CONTAINER_OPEN`){let n=Fn(e,t+1),r=n.next();for(;!r.done;)yield r.value,r=n.next();if(!r.value.success)return{success:!1,consumed:0,error:r.value.error};h=r.value.value,_.push(`scope`),d+=r.value.consumed;continue}if(!g&&i.type===`CAPSULE_OPEN`){let i=Rn(e,t+1),a=i.next();for(;!a.done;)yield a.value,a=i.next();if(!a.value.success){e.position=n,d=r;break}let o=!(u?.type!==`Operation`||!u.frame&&!u.body),s=e.position;B(e);let c=N(e),l=!!(u&&un(u))&&c.span.start.line===v&&Sn(c);if(e.position=s,p||m||h||o||l){g=a.value.value,_.push(`capsule`),d+=a.value.consumed;continue}e.position=n,d=r;break}e.position=n;break}for(;u&&!(p||m||h||g);){let n=e.position;if(B(e),N(e).type!==`CAPSULE_OPEN`||N(e).span.start.line!==v){e.position=n;break}let r=Rn(e,t+1),i=r.next();for(;!i.done;)yield i.value,i=r.next();if(!i.value.success){e.position=n;break}let a=i.value.value,o,s=e.position;B(e);let c=N(e);if(c.span.start.line===a.span.end.line&&c.type!==`EOF`&&c.type!==`CONNECTOR`&&c.type!==`COLON`&&c.type!==`CONTAINER_CLOSE`&&c.type!==`CAPSULE_CLOSE`&&c.type!==`STREAM_CLOSE`&&c.type!==`NRANGE_CLOSE`&&(c.type!==`OPERATOR`||c.value!==`<>`)){let n=xn(e,t+1),r=n.next();for(;!r.done;)yield r.value,r=n.next();r.value.success&&r.value.consumed>0?(o=r.value.value,d+=r.value.consumed):e.position=s}else e.position=s;d+=i.value.consumed;let l=I(e);u={...a,type:`Capsule`,span:{start:u.span.start,end:o?.span.end??a.span.end??l},left:u,right:o,placement:`medial`}}if(u){let n=dn(e,u,f),r=!!(p||m||h||g);for(let i=0;i<n;i++){let n=Ze(e,t+1),a=n.next();for(;!a.done;)yield a.value,a=n.next();if(!a.value.success||!a.value.value)break;d+=a.value.consumed;let o=a.value.value,s=i===0&&r;u={type:`Operation`,position:`postfix`,span:{start:u.span.start,end:o.span.end},operator:o,subject:u,...s?{frame:p,body:m,scope:h,capsule:g,..._.length?{slotOrder:[..._]}:{}}:{}},s&&(p=void 0,m=void 0,h=void 0,g=void 0,_.length=0)}}let y=u?[u]:[],b=[];if(B(e),u&&N(e).type===`COLON`){let r=lt(e,t+1),a=r.next();for(;!a.done;)yield a.value,a=r.next();if(!a.value.success)return{success:!1,consumed:0,error:a.value.error};d+=a.value.consumed,B(e);let o=G(e,t+1),s=o.next();for(;!s.done;)yield s.value,s=o.next();if(!s.value.success)return{success:!1,consumed:0,error:s.value.error};d+=s.value.consumed;let c=I(e),l={type:`Binding`,span:{start:n,end:c},key:u,value:s.value.value};return{success:!0,value:{type:`Expression`,span:{start:n,end:c},terms:[l],connectors:[],...i?{modifiers:i}:{},frame:p,body:m,scope:h,capsule:g,..._.length?{slotOrder:_}:{}},consumed:d}}for(;u;){B(e);let n=N(e);if(n.type!==`CONNECTOR`||On(n)||n.span.start.line!==hn(e))break;let r=$e(e,t+1),i=r.next();for(;!i.done;)yield i.value,i=r.next();if(!i.value.success||(b.push(i.value.value),d+=i.value.consumed,B(e),N(e).span.start.line!==n.span.start.line))break;let a=xn(e,t+1),o=a.next();for(;!o.done;)yield o.value,o=a.next();if(!o.value.success)break;y.push(o.value.value),d+=o.value.consumed}return{success:!0,value:{type:`Expression`,span:{start:n,end:I(e)},terms:y,connectors:b,...i?{modifiers:i}:{},frame:p,body:m,scope:h,capsule:g,..._.length?{slotOrder:_}:{}},consumed:d}}),En=/* @__PURE__ */ new Set([`COMMA`,`ARROW`]),Dn=/* @__PURE__ */ new Set([`;`,`||`]);function On(e){return e.type===`CONNECTOR`&&Dn.has(e.value)}function kn(e){return En.has(e.type)||On(e)}var An=z(`scheduleSeparator`,function*(e,t){let n=N(e);return On(n)?yield*$e(e,t+1):{success:!1,consumed:0,error:{message:`Expected ; or ||, found ${n.type}:${n.value}`,expected:[`;`,`||`],found:n.value,recoverable:!0}}}),jn=z(`sequence`,function*(e,t){let n=I(e),r=[],i=[],a=0;for(;;){B(e);let n=N(e);if(n.type===`EOF`||n.type===`CONTAINER_CLOSE`||n.type===`STREAM_CLOSE`&&e.streamDepth>0||n.type===`NRANGE_CLOSE`||n.type===`CAPSULE_CLOSE`)break;let o=G(e,t+1),s=o.next();for(;!s.done;)yield s.value,s=o.next();if(!s.value.success||s.value.consumed===0)break;r.push(s.value.value),a+=s.value.consumed,B(e);let c=N(e);kn(c)?(F(e),a+=1,i.push(c)):i.push(void 0)}let o=i[r.length-1];return i.length=Math.max(0,r.length-1),{success:!0,value:{type:`Sequence`,span:{start:n,end:I(e)},expressions:r,separators:i,...o?{trailing:o}:{}},consumed:a}}),Mn=z(`frameContent`,Ye(R(z(`parameter`,function*(e,t){let n=I(e),r=0,i;if(B(e),N(e).type===`IDENTIFIER`||N(e).type===`STRING`){let n=e.position,a=(N(e).type===`STRING`?nt:H)(e,t+1),o=a.next();for(;!o.done;)yield o.value,o=a.next();if(o.value.success){if(B(e),N(e).type===`COLON`){i=o.value.value,r+=o.value.consumed;let n=lt(e,t+1),a=n.next();for(;!a.done;)yield a.value,a=n.next();a.value.success&&(r+=a.value.consumed)}else e.position=n}}let a=G(e,t+1),o=a.next();for(;!o.done;)yield o.value,o=a.next();if(!o.value.success)return{success:!1,consumed:0,error:o.value.error};r+=o.value.consumed;let s=o.value.value;if(s.type===`Expression`&&s.connectors.length==0&&s.terms.length==1){let e=s.terms[0];(e.type===`Literal`||e.type===`Reference`)&&(s=e)}return{success:!0,value:{type:`Parameter`,span:{start:n,end:I(e)},name:i,value:s},consumed:r}}),W,U,bn),R(ut,An))),Nn=z(`frame`,function*(e,t){let n=I(e),r=yt(e,t+1),i=r.next();for(;!i.done;)yield i.value,i=r.next();if(!i.value.success)return{success:!1,consumed:0,error:i.value.error};let a=i.value.consumed;B(e);let o=e.proseGround;e.proseGround=!1;let s=Mn(e,t+1),c=s.next();for(;!c.done;)yield c.value,c=s.next();e.proseGround=o;let l=c.value.success?c.value.value:{items:[],separators:[]},u=l.items,d=l.separators[u.length-1],f=l.separators.slice(0,Math.max(0,u.length-1));a+=c.value.consumed,B(e);let p=bt(e,t+1),m=p.next();for(;!m.done;)yield m.value,m=p.next();return m.value.success?(a+=m.value.consumed,{success:!0,value:{type:`Frame`,span:{start:n,end:I(e)},content:u,separators:f,...d?{trailing:d}:{}},consumed:a}):{success:!1,consumed:0,error:m.value.error}}),Pn=z(`body`,function*(e,t){let n=I(e),r=xt(e,t+1),i=r.next();for(;!i.done;)yield i.value,i=r.next();if(!i.value.success)return{success:!1,consumed:0,error:i.value.error};let a=i.value.consumed;B(e);let o=yn(e,t+1),s=o.next();for(;!s.done;)yield s.value,s=o.next();let c=s.value.success?s.value.value:{type:`Sequence`,span:{start:n,end:n},expressions:[]};a+=s.value.consumed,B(e);let l=St(e,t+1),u=l.next();for(;!u.done;)yield u.value,u=l.next();return u.value.success?(a+=u.value.consumed,{success:!0,value:{type:`Body`,span:{start:n,end:I(e)},sequence:c},consumed:a}):{success:!1,consumed:0,error:u.value.error}}),Fn=z(`scope`,function*(e,t){let n=I(e),r=_t(e,t+1),i=r.next();for(;!i.done;)yield i.value,i=r.next();if(!i.value.success)return{success:!1,consumed:0,error:i.value.error};let a=i.value.consumed,o;if(B(e),N(e).type===`IDENTIFIER`){let n=e.position,r=H(e,t+1),i=r.next();for(;!i.done;)yield i.value,i=r.next();if(i.value.success){if(B(e),N(e).type===`COLON`){o=i.value.value,a+=i.value.consumed;let n=lt(e,t+1),r=n.next();for(;!r.done;)yield r.value,r=n.next();a+=r.value.consumed}else e.position=n}}B(e);let s=yn(e,t+1),c=s.next();for(;!c.done;)yield c.value,c=s.next();let l=c.value.success?c.value.value:{type:`Sequence`,span:{start:n,end:n},expressions:[]};a+=c.value.consumed,B(e);let u=vt(e,t+1),d=u.next();for(;!d.done;)yield d.value,d=u.next();return d.value.success?(a+=d.value.consumed,{success:!0,value:{type:`Scope`,span:{start:n,end:I(e)},name:o,sequence:l},consumed:a}):{success:!1,consumed:0,error:d.value.error}}),In=z(`nrange`,function*(e,t){let n=I(e),r=pt(e,t+1),i=r.next();for(;!i.done;)yield i.value,i=r.next();if(!i.value.success)return{success:!1,consumed:0,error:i.value.error};let a=i.value.consumed,o;if(B(e),N(e).type!==`NRANGE_CLOSE`){let n=G(e,t+1),r=n.next();for(;!r.done;)yield r.value,r=n.next();r.value.success&&(o=r.value.value,a+=r.value.consumed)}B(e);let s=mt(e,t+1),c=s.next();for(;!c.done;)yield c.value,c=s.next();return c.value.success?(a+=c.value.consumed,{success:!0,value:{type:`NRange`,span:{start:n,end:I(e)},...o?{expression:o}:{},open:i.value.value,close:c.value.value},consumed:a}):{success:!1,consumed:0,error:c.value.error}}),Ln=z(`stream`,function*(e,t){let n=I(e),r=dt(e,t+1),i=r.next();for(;!i.done;)yield i.value,i=r.next();if(!i.value.success)return{success:!1,consumed:0,error:i.value.error};let a=i.value.consumed;B(e),e.streamDepth+=1;let o=yn(e,t+1),s=o.next();for(;!s.done;)yield s.value,s=o.next();if(--e.streamDepth,!s.value.success)return{success:!1,consumed:0,error:s.value.error};a+=s.value.consumed,B(e);let c=ft(e,t+1),l=c.next();for(;!l.done;)yield l.value,l=c.next();if(!l.value.success)return{success:!1,consumed:0,error:l.value.error};a+=l.value.consumed,B(e);let u;if(N(e).type===`OPERATOR`&&N(e).value===`@`){let n=W(e,t+1),r=n.next();for(;!r.done;)yield r.value,r=n.next();r.value.success&&(u=r.value.value,a+=r.value.consumed)}return{success:!0,value:{type:`Stream`,span:{start:n,end:I(e)},open:i.value.value,sequence:s.value.value,close:l.value.value,sink:u},consumed:a}}),Rn=z(`capsule`,function*(e,t){let n=I(e),r=ht(e,t+1),i=r.next();for(;!i.done;)yield i.value,i=r.next();if(!i.value.success)return{success:!1,consumed:0,error:i.value.error};let a=i.value.consumed,o=e.position,s=a;B(e);let c,l,u=N(e);if(u.type===`IDENTIFIER`){let n=H(e,t+1),r=n.next();for(;!r.done;)yield r.value,r=n.next();r.value.success&&(c=r.value.value,s+=r.value.consumed,l={type:`Identifier`,span:c.span,token:c})}else if(u.type===`NUMBER`||u.type===`STRING`||u.type===`BOOLEAN`){let n=U(e,t+1),r=n.next();for(;!r.done;)yield r.value,r=n.next();r.value.success&&(l=r.value.value,s+=r.value.consumed)}let d;if(B(e),N(e).value===`[`){let n=Nn(e,t+1),r=n.next();for(;!r.done;)yield r.value,r=n.next();r.value.success&&(d=r.value.value,s+=r.value.consumed)}let f;if(B(e),N(e).value===`{`){let n=Pn(e,t+1),r=n.next();for(;!r.done;)yield r.value,r=n.next();r.value.success&&(f=r.value.value,s+=r.value.consumed)}B(e);let p=gt(e,t+1),m=p.next();for(;!m.done;)yield m.value,m=p.next();let h;if(!m.value.success){e.position=o,s=a,c=void 0,l=void 0,d=void 0,f=void 0,B(e);let n=yn(e,t+1),r=n.next();for(;!r.done;)yield r.value,r=n.next();if(!r.value.success)return{success:!1,consumed:0,error:r.value.error};for(s+=r.value.consumed,B(e),p=gt(e,t+1),m=p.next();!m.done;)yield m.value,m=p.next();if(!m.value.success)return{success:!1,consumed:0,error:m.value.error};let i=r.value.value;if(i.expressions.length===0)return{success:!1,consumed:0};h=i}return s+=m.value.consumed,{success:!0,value:{type:`Capsule`,span:{start:n,end:I(e)},open:i.value.value,close:m.value.value,tag:c,channel:l,interior:h,frame:d,body:f,placement:`shell`},consumed:s}}),zn=z(`patternFrame`,function*(e,t){let n=I(e),r=yt(e,t+1),i=r.next();for(;!i.done;)yield i.value,i=r.next();if(!i.value.success)return{success:!1,consumed:0,error:i.value.error};let a=i.value.consumed;B(e);let o=Je(Bn,ut)(e,t+1),s=o.next();for(;!s.done;)yield s.value,s=o.next();let c=s.value.success?s.value.value:[];a+=s.value.consumed,B(e);let l=bt(e,t+1),u=l.next();for(;!u.done;)yield u.value,u=l.next();return u.value.success?(a+=u.value.consumed,{success:!0,value:{type:`Frame`,span:{start:n,end:I(e)},content:c},consumed:a}):{success:!1,consumed:0,error:u.value.error}}),Bn=Xe(()=>z(`pattern`,R(Hn,Un,W,U,zn,Fn,bn))),Vn=z(`matchArm`,function*(e,t){let n=I(e),r=Bn(e,t+1),i=r.next();for(;!i.done;)yield i.value,i=r.next();if(!i.value.success)return{success:!1,consumed:0};let a=i.value.consumed;B(e);let o=tt(e,t+1),s=o.next();for(;!s.done;)yield s.value,s=o.next();if(!s.value.success)return{success:!1,consumed:0};a+=s.value.consumed,B(e);let c=R(Pn,G)(e,t+1),l=c.next();for(;!l.done;)yield l.value,l=c.next();return l.value.success?(a+=l.value.consumed,{success:!0,value:{type:`MatchArm`,span:{start:n,end:I(e)},pattern:i.value.value,handler:l.value.value},consumed:a}):{success:!1,consumed:0}}),Hn=z(`wildcard`,function*(e,t){yield*[];let n=N(e);return(n.type===`IDENTIFIER`||n.type===`HOLE`)&&n.value===`_`?(F(e),{success:!0,value:{type:`Wildcard`,span:n.span},consumed:1}):{success:!1,consumed:0}}),Un=z(`spread`,function*(e,t){let n=I(e),r=et(e,t+1),i=r.next();for(;!i.done;)yield i.value,i=r.next();if(!i.value.success)return{success:!1,consumed:0,error:i.value.error};let a=i.value.consumed,o;if(N(e).type===`OPERATOR`&&N(e).value===`@`){let n=W(e,t+1),r=n.next();for(;!r.done;)yield r.value,r=n.next();r.value.success&&(o=r.value.value,a+=r.value.consumed)}return{success:!0,value:{type:`Spread`,span:{start:n,end:I(e)},capture:o},consumed:a}}),Wn=z(`seed`,function*(e,t){let n=I(e),r=[],i=0;for(;;){B(e);let n=N(e).type;if(n!==`ANNOTATION`&&n!==`APPOSITION`)break;let a=n===`APPOSITION`?zt(e,t+1):Bt(e,t+1),o=a.next();for(;!o.done;)yield o.value,o=a.next();let s=o.value;if(!s.success)break;r.push(s.value),i+=s.consumed}let a;{let n=e.position,r=yn(e,t+1),i=r.next();for(;!i.done;)yield i.value,i=r.next();a=i.value,B(e);let o=N(e).type===`EOF`,s=N(e);if(o||(e.position=n),!o||!(a.success&&a.consumed>0)){let n=We(e,s);e.stop=n,yield{type:`warning`,rule:`seed`,position:n.position,data:{message:o&&!n.unclosed?`Structured parse consumed nothing; surface degraded to prose.`:Ge(n,`Structured parse`),code:`prose-degradation`,found:n.found,stop:n},timestamp:performance.now(),depth:t};let r=an(e,t+1),i=r.next();for(;!i.done;)yield i.value,i=r.next();if(a=i.value,!a.success)return{success:!1,consumed:0,error:a.error}}}return i+=a.consumed,{success:!0,value:{type:`Seed`,span:{start:n,end:I(e)},annotations:r,expression:a.value},consumed:i}});function Gn(e,t){return e?t===`Seed`?e.type===`Seed`:e.type===`Expression`||e.type===`Sequence`:!1}function Kn(e){let t=e.tokens[0],n=e.tokens[e.tokens.length-1],r=t?.span.start??{offset:0,line:1,column:1},i=n?.span.end??r,a=e.remainingToken&&e.remainingToken.type!==`EOF`?e.remainingToken.span.start:i,o=e.proseFallback===!0;return{complete:a.offset>=e.source.length&&Gn(e.actualRoot,e.expectedRootKind)&&!o,consumed:{start:r,end:a},remaining:{span:{start:a,end:i},text:e.source.slice(a.offset)},expectedRootKind:e.expectedRootKind,actualRootKind:e.actualRoot?.type,proseFallback:o,...e.stop?{stop:e.stop}:{}}}var qn=`Spw.b`,Jn=[`Spw.b`,`Spw.l`,`Spw.m`,`Spw.x`,`Spw.q`,`Spw.f`,`Spw.p`,`Spw.t`],Yn=/@profile\s*:\s*(Spw\.[blmxqfpt])\b/i,Xn=/^@dialect\s*:\s*(Spw\.[blmxqfpt])\b/im,Zn=/^#:\s*dialect\b[^\n]*?(Spw\.[blmxqfpt])\b/im,Qn=/^@profile\s*:\s*(Spw\.[blmxqfpt])\b/im,$n=/^\s*\^seed\[[^\]]{0,400}\]/m,er=new Set(Jn.map(e=>e.toLowerCase()));function tr(e){let t=e.trim();return Jn.find(e=>e.toLowerCase()===t.toLowerCase())}function nr(e){let t=e.slice(0,Math.min(e.length,4096)),n=Xn.exec(t);if(n?.[1]){let e=tr(n[1]);if(e)return{id:e,source:`pragma`,raw:n[0],spanHint:{start:n.index,end:n.index+n[0].length}}}let r=Zn.exec(t);if(r?.[1]){let e=tr(r[1]);if(e)return{id:e,source:`pragma`,raw:r[0],spanHint:{start:r.index,end:r.index+r[0].length}}}let i=$n.exec(t),a=i?i[0]:t,o=i?i.index:0,s=Yn.exec(a);if(s?.[1]){let e=tr(s[1]);if(e){let t=o+s.index;return{id:e,source:`header`,raw:s[0],spanHint:{start:t,end:t+s[0].length}}}}let c=Qn.exec(t);if(c?.[1]){let e=tr(c[1]);if(e)return{id:e,source:`header`,raw:c[0],spanHint:{start:c.index,end:c.index+c[0].length}}}return{id:qn,source:`default`}}function rr(e){return er.has(e.toLowerCase())}function ir(e,t,n){if(!n||t!==`Spw.l`&&t!==`Spw.q`)return e;let r=``,i=``,a=!1,o=!0;for(let t=0;t<e.length;t++){let n=e[t];if(i){r+=n,n===`\\`&&t+1<e.length?r+=e[++t]:n===i&&(i=``);continue}if(/[ \t\r\n]/.test(n)){a=!0,(n===`\r`||n===`
`)&&(o=!0);continue}let s=e[t+1]??``;if(n===`#`&&(!s||/\s/.test(s)||o&&/[=─━═-]/.test(s))||n===`/`&&s===`/`){for(;t+1<e.length&&!/[\r\n]/.test(e[t+1]);)t++;continue}a&&r&&(r+=` `),a=!1,o=!1,(n===`"`||n==="`"||n===`'`&&!/\w/.test(e[t-1]??``))&&(i=n),r+=n}return r+`
`}var K=[`content`,`dialect`,`contextMode`],ar={"Spw.b":{id:`Spw.b`,geometry:`block`,boundary:`newline`,contextMode:`low`,proseGround:`capsule`,defaultDepth:`structure`,defaultEventPolicy:`diagnostics`,cacheKeyAxes:K},"Spw.l":{id:`Spw.l`,geometry:`line`,boundary:`space`,contextMode:`high`,proseGround:`capsule`,defaultDepth:`structure`,defaultEventPolicy:`diagnostics`,cacheKeyAxes:K},"Spw.m":{id:`Spw.m`,geometry:`machine`,boundary:`newline`,contextMode:`low`,proseGround:`strict`,defaultDepth:`structure`,defaultEventPolicy:`none`,cacheKeyAxes:K},"Spw.x":{id:`Spw.x`,geometry:`executable`,boundary:`newline`,contextMode:`low`,proseGround:`strict`,defaultDepth:`structure`,defaultEventPolicy:`none`,cacheKeyAxes:K},"Spw.q":{id:`Spw.q`,geometry:`query`,boundary:`space`,contextMode:`high`,proseGround:`strict`,defaultDepth:`structure`,defaultEventPolicy:`none`,cacheKeyAxes:K},"Spw.f":{id:`Spw.f`,geometry:`flow`,boundary:`schedule`,contextMode:`low`,proseGround:`capsule`,defaultDepth:`structure`,defaultEventPolicy:`diagnostics`,cacheKeyAxes:K},"Spw.p":{id:`Spw.p`,geometry:`plan`,boundary:`stream`,contextMode:`low`,proseGround:`stream`,defaultDepth:`structure`,defaultEventPolicy:`diagnostics`,cacheKeyAxes:K},"Spw.t":{id:`Spw.t`,geometry:`template`,boundary:`newline`,contextMode:`high`,proseGround:`capsule`,defaultDepth:`structure`,defaultEventPolicy:`diagnostics`,cacheKeyAxes:K}},or={"Spw.b":{lex:`default`,contextMode:`low`,mutation:`none`,domain:`general`,format:`pretty`,reading:`author`,metasyntax:{newlineAsSpace:!1,unknownAsText:!1,highContext:!1,machineLint:!1,flowGlyphs:!1,planStream:!1}},"Spw.l":{lex:`default`,contextMode:`high`,mutation:`none`,domain:`query`,format:`canonical`,reading:`author`,metasyntax:{newlineAsSpace:!0,unknownAsText:!1,highContext:!0,machineLint:!1,flowGlyphs:!1,planStream:!1}},"Spw.m":{lex:`default`,contextMode:`low`,mutation:`hygiene`,domain:`general`,format:`layout`,reading:`author`,metasyntax:{newlineAsSpace:!1,unknownAsText:!1,highContext:!1,machineLint:!0,flowGlyphs:!1,planStream:!1}},"Spw.x":{lex:`default`,contextMode:`low`,mutation:`measure`,domain:`canon`,format:`pretty`,reading:`research`,metasyntax:{newlineAsSpace:!1,unknownAsText:!1,highContext:!1,machineLint:!0,flowGlyphs:!1,planStream:!1}},"Spw.q":{lex:`default`,contextMode:`high`,mutation:`none`,domain:`query`,format:`canonical`,reading:`author`,metasyntax:{newlineAsSpace:!0,unknownAsText:!1,highContext:!0,machineLint:!1,flowGlyphs:!1,planStream:!1}},"Spw.f":{lex:`default`,contextMode:`low`,mutation:`explore`,domain:`flow`,format:`pretty`,reading:`research`,metasyntax:{newlineAsSpace:!1,unknownAsText:!1,highContext:!1,machineLint:!1,flowGlyphs:!0,planStream:!1}},"Spw.p":{lex:`default`,contextMode:`low`,mutation:`none`,domain:`plan`,format:`pretty`,reading:`prompt`,metasyntax:{newlineAsSpace:!1,unknownAsText:!1,highContext:!1,machineLint:!1,flowGlyphs:!1,planStream:!0}},"Spw.t":{lex:`default`,contextMode:`high`,mutation:`none`,domain:`general`,format:`pretty`,reading:`prompt`,metasyntax:{newlineAsSpace:!1,unknownAsText:!1,highContext:!0,machineLint:!1,flowGlyphs:!1,planStream:!1}}};function sr(e){let t=e.replace(/\\/g,`/`);return t.includes(`/_archive/`)||t.startsWith(`docs/archive/`)||t.startsWith(`lib/spw-v0.1.0-alpha/`)||t.startsWith(`lib/spw-v0.2.0-alpha/`)?`historical`:t.startsWith(`.agents/plans/`)||t.includes(`/.agents/plans/`)?`plan_surface`:t.startsWith(`.agents/`)?`agent_surface`:t.endsWith(`.state.spw`)||t.startsWith(`.agents/state/`)||t.startsWith(`.spw/state/`)?`runtime_state`:t.includes(`mutation-flow`)||t.includes(`/flow/`)||t.endsWith(`mutation-flow-automata.spw`)?`flow_surface`:t.includes(`/query/`)||t.includes(`selector`)||t.endsWith(`.q.spw`)?`query_surface`:t===`index.spw`||t===`.spw`||t.startsWith(`.spw/`)?`canon_surface`:t.startsWith(`docs/`)||t.startsWith(`lib/`)||t.includes(`/docs/`)||t.startsWith(`prompts/`)?`narrative_surface`:`strict_surface`}function cr(e){let t=e.replace(/\\/g,`/`),n=sr(t);if(n===`plan_surface`||n===`agent_surface`)return`Spw.p`;if(n===`flow_surface`)return`Spw.f`;if(n===`query_surface`)return`Spw.q`;if(n===`strict_surface`&&t.startsWith(`packages/`))return`Spw.m`;if(n===`canon_surface`||n===`narrative_surface`||n===`historical`)return`Spw.b`}function lr(e){switch(e){case`strict_surface`:return`layout`;case`historical`:return`canonical`;case`narrative_surface`:return`prose`;case`query_surface`:return`canonical`;default:return`pretty`}}function ur(e,t={}){let n=(t.path??``).replace(/\\/g,`/`),r,i;if(t.dialect)r=t.dialect,i=`option`;else{let t=nr(e);if(t.source!=="default")r=t.id,i=t.source;else{let e=n?cr(n):void 0;e?(r=e,i=`path`):(r=qn,i=`default`)}}let a=or[r],o=t.review??(n?sr(n):`canon_surface`),s=t.format??lr(o);return{dialect:r,dialectSource:i,review:o,format:s,lex:a.lex,mutation:t.mutation??a.mutation,reading:t.reading??a.reading,domain:t.domain??a.domain,contextMode:a.contextMode,metasyntax:{...a.metasyntax},envelope:ar[r]}}function dr(e){let t=[];return/^\s*\^"/m.test(e)&&t.push(`Spw.m: quoted frame ^"…" is discouraged; prefer ^["id"]`),/@domain\s*:/.test(e)&&t.push(`Spw.m: @domain: is historical meta; prefer #:layer / structured facets`),(e.match(/~#/g)??[]).length>24&&t.push(`Spw.m: high ~# trait density; consider explicit .{} facets for machine surfaces`),t}function fr(e,t,n,r){let i=e,a,o,s=!1,c=!1;if(t.autoDialect!==!1||t.dialect||t.path){let l=ur(e,{dialect:t.dialect&&rr(t.dialect)?t.dialect:void 0,path:t.path});if(a=l.dialect,o=l.dialectSource,c=l.metasyntax.planStream,(!t.contextMode||!n)&&(t.contextMode=l.contextMode),t.lexProfile||=l.lex===`prose`||l.metasyntax.unknownAsText?`prose`:l.lex,l.metasyntax.newlineAsSpace){let t=ir(e,l.dialect,!0);t!==e&&(i=t,s=!0)}if(r&&l.metasyntax.machineLint)for(let t of dr(e))r({type:`warning`,rule:`dialect.machine_lint`,position:{offset:0,line:1,column:1},data:{message:t},timestamp:performance.now(),depth:0})}return{preparedSource:i,dialect:a,dialectSource:o,dialectPreprocessed:s,planStream:c}}function pr(e,t){return t.includeWhitespace&&t.includeComments?[...e]:e.filter(e=>!(!t.includeWhitespace&&e.type===`WHITESPACE`||!t.includeComments&&e.type===`COMMENT`))}function mr(e,t,n){let r={message:`Unexpected trailing tokens starting at ${t.type} (${JSON.stringify(t.value)})`,expected:[`EOF`],found:t.type,recoverable:!1};return{error:r,event:{type:`error`,rule:n,position:I(e),data:{...r},timestamp:performance.now(),depth:0}}}var hr=new Map([{id:`dialect.stack`,status:`partial`,docs:`packages/spw-seed/src/dialect/syntax-stack.ts`,runtimeHook:`parse`,summary:`Multi-axis SurfaceProfileStack (dialect × review × format × …)`},{id:`dialect.detect`,status:`implemented`,docs:`packages/spw-seed/src/dialect/detect.ts`,runtimeHook:`parse`,summary:`Header/pragma/path dialect detection for Spw.b/l/m/x/q/f/p/t`},{id:`dialect.preprocess.newline`,status:`implemented`,dialect:`Spw.l`,docs:`packages/spw-seed/src/dialect/detect.ts`,runtimeHook:`parse`,summary:`Newline-as-space preprocess for Spw.l / Spw.q`},{id:`dialect.machine_lint`,status:`partial`,dialect:`Spw.m`,docs:`packages/spw-seed/src/dialect/syntax-stack.ts`,runtimeHook:`lint`,summary:`Soft warnings for quoted frames / @domain on machine dialect`},{id:`flow.sigma_chain`,status:`proposed`,dialect:`Spw.f`,docs:`docs/theory/spw/mutation-flow-automata.spw`,runtimeHook:`lower`,summary:`Intermediate σ pipeline << ~ ; ? ; % ; ! ; * ; ^ >>`},{id:`flow.phi`,status:`proposed`,dialect:`Spw.f`,docs:`docs/theory/spw/mutation-flow-automata.spw`,runtimeHook:`lower`,summary:`Mutation profile φ as cellular rule table`},{id:`flow.cell`,status:`proposed`,dialect:`Spw.f`,docs:`docs/theory/spw/mutation-flow-automata.spw`,runtimeHook:`none`,summary:`CA cell (locus, σ, ∂) and neighborhood N(c)`},{id:`flow.schedule_par`,status:`proposed`,dialect:`Spw.f`,docs:`docs/theory/spw/mutation-flow-automata.spw`,runtimeHook:`lower`,summary:`Parallel schedule || vs sequential ; in pulse pipelines`},{id:`refactor.plan_v1`,status:`proposed`,docs:`.agents/plans/refactor-experiment-lifecycle/PLAN.md`,runtimeHook:`lower`,summary:`spw.refactor.plan/1 select→plan→check→apply lifecycle`},{id:`refactor.worktree_l1`,status:`proposed`,docs:`.agents/plans/refactor-experiment-lifecycle/PLAN.md`,runtimeHook:`none`,summary:`Multi-file apply in git worktree (effect.l1.worktree)`},{id:`measure.eval_scheme`,status:`partial`,docs:`packages/spw-seed/src/canonical/measure-protocol.ts`,runtimeHook:`lower`,summary:`EvalScheme exact|band|tol|ratio|profile|prior — general measure, not mass-only`},{id:`measure.context_kernel`,status:`partial`,docs:`.spw/registries/measure-context.spw`,runtimeHook:`parse`,summary:`Spw-defined families/algorithms; %mass is thrift specialization of measure kernel`},{id:`measure.attention_scope_walk`,status:`proposed`,docs:`docs/theory/spw/measure-context-kernel.spw`,runtimeHook:`none`,summary:`Algorithm: process SelectionIR across perceptive planes into MeasureIR`},{id:`measure.lsp_diag`,status:`proposed`,docs:`.agents/plans/measure-invariant-generalization/PLAN.md`,runtimeHook:`lint`,summary:`LSP diagnostics for mass/authority drift`},{id:`form.material_packet`,status:`partial`,docs:`.agents/plans/form-geometry-editor/PLAN.md`,runtimeHook:`lint`,summary:`Brace coupling occupancy/payload hover packet`},{id:`form.formContext`,status:`proposed`,docs:`.agents/plans/form-geometry-editor/PLAN.md`,runtimeHook:`lower`,summary:`spw/formContext revision-addressed geometry probe`},{id:`curiosity.visit_set`,status:`proposed`,dialect:`Spw.f`,docs:`.agents/plans/curiosity-mutation-ergonomics/PLAN.md`,runtimeHook:`none`,summary:`Combinator cell visit/invite/stabilize memory`},{id:`lsp.stack_hover`,status:`partial`,docs:`.agents/plans/shape-syntax-ecology/PLAN.md`,runtimeHook:`lint`,summary:`Hover shows dialect stack + experimental refs`},{id:`cli.profile_show`,status:`proposed`,docs:`.agents/plans/syntax-profile-stack/PLAN.md`,runtimeHook:`none`,summary:`spw profile --show <file> stack dump`},{id:`editor.gestalt_tokens`,status:`partial`,docs:`.agents/plans/vscode-cognitive-surface/PLAN.md`,runtimeHook:`parse`,summary:`Semantic tokens emphasize operator/brace gestalt for shape literacy`},{id:`cognitive.dual_read_policy`,status:`proposed`,docs:`.agents/plans/vscode-cognitive-surface/PLAN.md`,runtimeHook:`lint`,summary:`Screenshot/LLM play requires AST dual-read before edit trust`},{id:`brace.capture_vs_shield`,status:`proposed`,docs:`docs/theory/spw/brace-charge-crawl.spw`,runtimeHook:`none`,summary:`Paired bounds as capture (charge in) vs shield (channel/membrane wall)`},{id:`brace.pair_labels`,status:`partial`,docs:`.agents/plans/pair-label-reading/PLAN.md`,runtimeHook:`none`,summary:`A label on a brace pair, {_A … }_A or mirrored {_A … A_}: desugar writes it, an opt-in scan reads it from either end and lets pairs overlap, and the parser still reads the labels as members`},{id:`charge.portable_triple`,status:`partial`,docs:`docs/theory/spw/brace-charge-crawl.spw`,runtimeHook:`none`,summary:`Portable charge carriers: value · subject · substrate + provenance`},{id:`crawl.verb_set`,status:`partial`,docs:`docs/theory/spw/brace-charge-crawl.spw`,runtimeHook:`none`,summary:`Crawl verbs: potentiate accumulate distribute confluence collate discharge`},{id:`channel.stability`,status:`partial`,docs:`packages/spw-runtime/src/session/channels.ts`,runtimeHook:`none`,summary:`Stability channels orthogonal to dialect; cache key includes channel`},{id:`fixity.prefix_postfix_dual`,status:`partial`,docs:`docs/theory/spw/fixity-brace-phrases.spw`,runtimeHook:`parse`,summary:`Act fixity dual: prefix (primary) vs postfix (L→R); ONF frames.fixity`},{id:`phrase.brace_family`,status:`proposed`,docs:`docs/theory/spw/fixity-brace-phrases.spw`,runtimeHook:`lint`,summary:`Named brace phrases (Act×Bound silhouettes) as emergent grammar units`},{id:`phrase.opt_cache`,status:`proposed`,dialect:`Spw.x`,docs:`docs/theory/spw/fixity-brace-phrases.spw`,runtimeHook:`lower`,summary:`Phrase rewrite optimization under fixity laws + OptCacheIR key`},{id:`phrase.line_item`,status:`proposed`,docs:`docs/theory/spw/line-items.spw`,runtimeHook:`parse`,summary:`Line item: a line-start .. or >> marker, an optional [mode], and a body that runs to the newline`},{id:`phrase.mixed_reading`,status:`proposed`,docs:`docs/theory/spw/line-items.spw`,runtimeHook:`parse`,summary:`A body read as prose and expressions; the marker chooses the ground (>> prose-first, .. expression-first)`},{id:`regional.ocean_o`,status:`proposed`,dialect:`Spw.o`,docs:`.spw/biome/ocean/experiments/syntax.spw`,runtimeHook:`none`,summary:`Ocean regional dense dialect Spw.o — channel=ocean|experimental only`},{id:`flow.protocol_module`,status:`partial`,docs:`packages/spw-seed/src/canonical/flow-protocol.ts`,runtimeHook:`parse`,summary:`Sigil×brace×adjacency roles: flow/routine/strategy/procedure/bias/probe`},{id:`resonance.geometric`,status:`partial`,docs:`packages/spw-seed/src/canonical/geometric-resonance.ts`,runtimeHook:`parse`,summary:`Form-geometry and schedule adjacency resonances (not only substrate events)`},{id:`probe.measure_substrate`,status:`partial`,docs:`packages/spw-runtime/src/session/probe-measure.ts`,runtimeHook:`none`,summary:`Wonder/probe/metric census + substrate write vibration`}].map(e=>[e.id,e]));function gr(e){return hr.get(e)}var _r=/=\s*exp\s*\[\s*id\s*:\s*([a-zA-Z][a-zA-Z0-9_.]*)/g,vr=/@(?:dialect|profile)\s*:\s*(Spw\.[blmxqfpt])\b|#:\s*dialect\b[^\n]*(Spw\.[blmxqfpt])\b/gi;function yr(e){let t=[],n=/* @__PURE__ */ new Set,r=[];_r.lastIndex=0;let i;for(;(i=_r.exec(e))!==null;){let e=i[1];n.add(e);let r=i.index+i[0].lastIndexOf(e);t.push({id:e,offset:r,length:e.length,entry:gr(e)})}for(vr.lastIndex=0;(i=vr.exec(e))!==null;){let e=(i[1]??i[2]??``).replace(/^spw\./i,`Spw.`);e&&r.push(e.startsWith(`Spw.`)?e:`Spw.${e}`)}return{expRefs:t,ids:[...n],dialectMarks:[...new Set(r)]}}new TextEncoder,new Uint32Array([1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298]),Object.freeze({"{":`}`,"[":`]`,"(":`)`});var q=Object.freeze({mode:{open:`[`,close:`]`,bound:`frame`},body:{open:`{`,close:`}`,bound:`body`},scene:{open:`(`,close:`)`,bound:`scope`},concept:{open:`<`,close:`>`,bound:`capsule`}});Object.freeze({frame:`mode`,body:`body`,scope:`scene`,capsule:`concept`});var br=Object.freeze({word:{pair:null,reader:`word`,site:`subject`},mode:{pair:`[]`,reader:`mode`,site:`mode`},body:{pair:`{}`,reader:`definition`,site:`body`},scene:{pair:`()`,reader:`scene`,site:`scope`},concept:{pair:`< >`,reader:`concept`,site:`projection`}}),xr=[`~`,`^`,`&`,`@`],Sr=Object.freeze({"~":`potential`,"^":`ascension`,"&":`subject`,"@":`perspective`}),Cr=[`;`,`,`,`~>`,`.`],wr=[`bone`,`boon`,`bane`,`bonk`,`honk`];RegExp(`^((?:${wr.join(`|`)})(?:\\.(?:${wr.join(`|`)}))*)(?:\\s+|(?=\\[))`);var Tr=Object.freeze({"~":`potential`,"#":`vibration`,".":`ground`,"?":`wonder`,"!":`action`,"*":`value`,"&":`subject`,"@":`perspective`,"^":`ascension`,$:`substrate`,"%":`measure`,"=":`configuration`,"<>":`coupling`,"#>":`anchor`,"#:":`lens`,"#!":`focus`}),Er=Object.freeze({";":`sequence`,",":`list`,"~>":`movement`,".":`tight`,"":`beside`}),Dr=e=>Object.freeze({mode:br.mode[e],body:br.body[e],scene:br.scene[e],concept:br.concept[e]}),Or=Object.freeze({marks:Tr,slots:Dr(`reader`),joins:Er,bonds:Sr,end:`end`,labeled:`labeled`,key:`key`,unread:`unread`,charge:`charge`});Object.freeze({...Or,slots:Dr(`site`)}),Object.freeze({marks:Or.marks,walls:Object.freeze(Object.fromEntries(Object.keys(q).map(e=>[e,br[e].reader]))),bonds:Sr,sides:Object.freeze({before:`before`,after:`after`})}),Object.freeze({click:.99,music:.98,speech:.95}),Object.freeze({"{":Object.freeze({name:`bar`,ratios:Object.freeze([1,2.756,5.404,8.933]),strengths:Object.freeze([.35,1,.8,.4]),damping:.25}),"[":Object.freeze({name:`string`,ratios:Object.freeze([1,2,3,4,5,6]),strengths:Object.freeze([.4,.9,.9,.7,.55,.4]),damping:.4}),"(":Object.freeze({name:`membrane`,ratios:Object.freeze([1,1.594,2.136,2.296,2.653,2.918]),strengths:Object.freeze([1,.8,.65,.5,.45,.35]),damping:1.4})}),Object.freeze([0,2,4,7,9,12,14,16,19,21]),Object.freeze({tight:.5,open:1,cadence:2,episode:4}),Object.freeze({"{":Object.freeze({name:`bar`,ratios:Object.freeze([1,2.756,5.404,8.933]),strengths:Object.freeze([.35,1,.75,.35]),damping:.3,excitation:`mallet`,excitationSeconds:.0028,excitationMix:.42,excitationCutoff:2400}),"[":Object.freeze({name:`string`,ratios:Object.freeze([1,2,3,4,5,6]),strengths:Object.freeze([.45,.95,.9,.7,.5,.35]),damping:.45,excitation:`pluck`,excitationSeconds:.0018,excitationMix:.38,excitationCutoff:4800}),"(":Object.freeze({name:`membrane`,ratios:Object.freeze([1,1.594,2.136,2.296,2.653,2.918]),strengths:Object.freeze([1,.85,.65,.5,.4,.3]),damping:1.5,excitation:`thump`,excitationSeconds:.004,excitationMix:.5,excitationCutoff:1100}),"<":Object.freeze({name:`glass`,ratios:Object.freeze([1,2,2.99,4.16,5.43]),strengths:Object.freeze([.3,.9,1,.7,.45]),damping:.18,excitation:`ping`,excitationSeconds:.0014,excitationMix:.32,excitationCutoff:6200})}),Object.freeze([0,2,4,5,7,9,11,12,14,16,17,19,21,23,24]),Object.freeze({pitch:Object.freeze({"{":392,"[":523.25,"(":659.25}),stepPerDepth:2,deepest:6,seconds:.045,decay:5,gain:.6,rough:Math.SQRT2,phrase:Object.freeze([523.25,659.25,783.99])});var kr=String.raw`(?:\d+(?:\.\d+)?|\.\d+)`,Ar=String.raw`[+\-]?${kr}(?:[eE][+\-]?\d+)?`;new RegExp(String.raw`^([+\-]?)(${kr})/(${kr})([A-Za-z]+)?$`),new RegExp(String.raw`^(${Ar})\.\.(${Ar})(%|[A-Za-z]+)?$`),Object.freeze({px:{dimension:`length`,base:1},cm:{dimension:`length`,base:96/2.54},mm:{dimension:`length`,base:96/25.4},in:{dimension:`length`,base:96},pt:{dimension:`length`,base:96/72},pc:{dimension:`length`,base:16},rem:{dimension:`length`},em:{dimension:`length`},ch:{dimension:`length`},ex:{dimension:`length`},lh:{dimension:`length`},vw:{dimension:`length`},vh:{dimension:`length`},vmin:{dimension:`length`},vmax:{dimension:`length`},"%":{dimension:`length`},ms:{dimension:`time`,base:1},s:{dimension:`time`,base:1e3},deg:{dimension:`angle`,base:1},rad:{dimension:`angle`,base:180/Math.PI},grad:{dimension:`angle`,base:.9},turn:{dimension:`angle`,base:360},hz:{dimension:`frequency`,base:1},khz:{dimension:`frequency`,base:1e3},st:{dimension:`interval`,base:1},cents:{dimension:`interval`,base:.01}});var jr=Object.freeze({hz:1,Hz:1,khz:1e3,kHz:1e3});Object.freeze({body:{range:[40,4e3],says:`pitch of { } at depth zero, in hertz`,units:jr},frame:{range:[40,4e3],says:`pitch of [ ] at depth zero, in hertz`,units:jr},scene:{range:[40,4e3],says:`pitch of ( ) at depth zero, in hertz`,units:jr},step:{range:[0,12],says:`semitones one depth lowers a pitch`,units:{st:1}},deepest:{range:[0,16],says:`the deepest depth that still lowers it`},ms:{range:[5,500],says:`how long a click lasts, in milliseconds`,units:{ms:1,s:1e3}},decay:{range:[.5,20],says:`how fast a click dies away; larger is shorter`},gain:{range:[0,1],says:`the loudest a click may be`},rough:{range:[1.01,4],says:`the rough tone of an edge with no partner, as a ratio of its pitch; off for none`},phrase:{range:[40,4e3],says:`the start phrase, up to six notes in hertz; the stop phrase is the same notes backward`,units:jr},voice:{range:[0,0],says:`which voice renders a click: click (the first), modal (struck objects), or wayfind (material, rising/falling contour, depth medium, whole-label phrase)`},labels:{range:[0,0],says:`label melodies in the modal and wayfind voices: melody or off`},rests:{range:[0,0],says:`how clicks are set apart: even (one gap) or gaps (a rest per the source spacing crossed: tight half, open one, cadence two, episode four)`},level:{range:[-40,-6],says:`the modal/wayfind voice's level, RMS in dB of full scale`},echo:{range:[0,1],says:`span echo strength (0 to 1) for multi-line opens in the wayfind voice`},low:{range:[20,2e3],says:`listener usable low frequency edge in hertz`,units:jr},high:{range:[500,2e4],says:`listener usable high frequency edge in hertz`,units:jr}});var Mr=Object.freeze({tight:``,open:` `,cadence:`
`,episode:`

`}),Nr=e=>Sr[e];function Pr(){let t=[],n=(e,n,r,i,a)=>{t.some(t=>t.glyph===e&&t.class===n&&t.position===r)||t.push(a?{glyph:e,class:n,position:r,name:a,from:i}:{glyph:e,class:n,position:r,from:i})};n(`_`,`matter`,`alone`,`lexer.hole`,`hole`);for(let e of T.stringQuotes??[])n(e,`matter`,`pair`,`lexer.quotes`,`text`);for(let t of e)n(Mr[t],`vacuum`,`gap`,`lexer.gaps`,t);for(let e of Object.keys(C))e.length===1?n(e,`act`,`before`,`lexer.operators`,Or.marks[e]):n(e,`join`,`between`,`lexer.operators`,e===`<>`?`couple`:void 0);for(let e of Cr)n(e,`join`,`between`,`line.separators`,Or.joins[e]);for(let e of Object.keys(w))n(e,`join`,`between`,`lexer.connectors`,Or.joins[e]);for(let e of T.extraConnectors??[])n(e,`join`,`between`,`lexer.extra_connectors`);n(`=>`,`join`,`between`,`lexer.arrow`);for(let e of xr)n(e,`join`,`between`,`line.bonds`,Nr(e));for(let e of Object.keys(q)){let{open:t,close:r}=q[e];n(t,`bound`,`pair`,`line.pairs`,br[e].reader),n(r,`bound`,`pair`,`line.pairs`,br[e].reader)}for(let e of x)n(`#${e}`,`particle`,`before`,`lexer.particles`,Or.marks[`#${e}`]);return n(`~#`,`particle`,`before`,`lexer.stance`,`field`),t}Object.freeze({"...":`the spread: a run of grounds continued (glyph physics reads .. as a span), with no class named for it yet`}),Object.freeze(Pr()),Object.freeze({"{":`body`,"[":`frame`,"(":`scene`});var Fr=Object.freeze({found:{suffix:``,phase:`lex`},opened:{suffix:`{`,phase:`parse`},body:{suffix:`.${q.body.close}`,phase:`semantic`},mode:{suffix:`.${q.mode.close}`,phase:`semantic`},scene:{suffix:`.${q.scene.close}`,phase:`pragmatic`},concept:{suffix:`.${q.concept.close}`,phase:`pragmatic`}});Object.keys(Fr).sort((e,t)=>Fr[t].suffix.length-Fr[e].suffix.length),Object.freeze(Object.fromEntries(Object.keys(q).map(e=>[q[e].open,e])));var Ir=`spw.progressive-product/1`;function Lr(e){let t=e.omitted??[],n=e.included.length+t.length,r=n===0?1:e.included.length/n;return{surface:Ir,product:e.product,revision:e.revision,ir:e.ir,sequence:{...e.sequence},stage:e.stage,status:t.length===0?`complete`:`partial`,completeness:{basis:`requested-fields`,value:r,included:[...e.included],omitted:[...t]},deferred:[...e.deferred??[]],elapsedMs:e.elapsedMs,data:e.data}}var Rr={tokens:`source.tokens/1`,structure:`source.structure/1`,trace:`source.trace/1`},zr={tokens:1,structure:2,trace:3};function Br(e,t={}){return Vr(e,t,{through:`structure`,collect:!1}).output}function Vr(e,r,i){let a=performance.now(),s={...n,...r};i.through===`trace`&&(s.eventPolicy=`trace`);let c=[],l=[],u=[],d=[],f=0,p=e=>{i.collect&&c.push(e),i.observe?.(e)},m=e=>{f++,e.type===`error`&&u.push(e),e.type===`warning`&&d.push(e),t(s.eventPolicy,e)&&l.push(e)},{preparedSource:h,dialect:g,dialectSource:_,dialectPreprocessed:v,planStream:y}=fr(e,s,r.contextMode!==void 0,m),b=O(s.lexProfile),x=Pe(h,0,{profile:b,planStream:y,eventPolicy:s.eventPolicy}),S=x.next();for(;!S.done;)m(S.value),S=x.next();let C=S.value,w=o(h,C),T={uri:r.uri??r.path??`<memory>`,sourceLength:e.length},E={dialect:g,dialectSource:_,lexProfile:b.id,dialectPreprocessed:v},D=()=>({policy:s.eventPolicy,generated:f,retained:l.length}),ee=()=>({errors:[...u],warnings:[...d]}),te=zr[i.through];if((i.collect||i.observe)&&p(Lr({product:Rr.tokens,revision:1,ir:`lex`,sequence:{index:1,total:te},stage:`lex`,included:[`source`,`profile`,`tokens`,`gaps`,`diagnostics`,`eventCounts`],deferred:[`ast`,`trace`,`index`,`semantic`],elapsedMs:performance.now()-a,data:{source:T,profile:E,tokens:C,gaps:w,diagnostics:ee(),events:D()}})),i.through===`tokens`)return{through:i.through,request:i.through,products:c,preparedSource:h};let k=Fe(pr(C,s),s.contextMode,s.eventPolicy===`trace`),ne=Wn(k,0),A=ne.next();for(;!A.done;)m(A.value),A=ne.next();let j=A.value,re=j.success,M=j.success?void 0:j.error;if(re&&(B(k),N(k).type!==`EOF`)){re=!1;let e=mr(k,N(k),`parse`);M=e.error,m(e.event)}let ie=yr(e).ids,ae=performance.now()-a,oe=Kn({source:h,tokens:C,expectedRootKind:`Seed`,actualRoot:j.value,remainingToken:N(k),proseFallback:j.value?.expression.type===`Prose`,stop:k.stop}),se={success:re,completeness:oe,ast:j.value,tokens:C,gaps:w,events:l,eventPolicy:s.eventPolicy,eventCounts:{generated:f,retained:l.length},errors:u,warnings:d,error:M,duration:ae,lexProfile:b.id,dialect:g,dialectSource:_,dialectPreprocessed:v,experimentalRefs:ie.length>0?ie:void 0};if(i.collect||i.observe){let e=Lr({product:Rr.structure,revision:1,ir:`parse`,sequence:{index:2,total:te},stage:`parse`,included:j.value?[`source`,`profile`,`ast`,`diagnostics`,`eventCounts`]:[`source`,`profile`,`diagnostics`,`eventCounts`],omitted:j.value?[]:[`ast`],deferred:[`trace`,`index`,`semantic`],elapsedMs:ae,data:{source:T,profile:E,success:re,ast:j.value,error:se.error,diagnostics:ee(),events:D(),experimentalRefs:se.experimentalRefs}});p({...e,completeness:{...e.completeness,...se.completeness}})}return i.through===`trace`&&(i.collect||i.observe)&&p(Lr({product:Rr.trace,revision:1,ir:`parse`,sequence:{index:3,total:te},stage:`trace`,included:[`events`,`eventCounts`],deferred:[`index`,`semantic`],elapsedMs:performance.now()-a,data:{source:T,profile:E,events:[...l],counts:{generated:f,retained:l.length}}})),{through:i.through,request:i.through,products:c,preparedSource:h,output:se}}function Hr(e,t={}){return Br(e,t)}Object.freeze({">":`anchor`,":":`lens`,"!":`focus`});var J={Module:2,Property:7,Event:24,Boolean:17,Key:20,Enum:10,Interface:11,Variable:13,Struct:23,Folder:19,File:1};J.Module,J.Struct,J.Variable,J.Event,J.Boolean,J.Property,J.Interface,J.Enum,J.Key,J.Key,J.Key,J.Key,Object.freeze({package:`spw-workbench`,version:`0.3.0`,commit:`320515e052fc`,source:`packages/spw-lsp/src/reader.ts`});const Ur=e=>Hr(e,{eventPolicy:`none`});Object.freeze({none:`none`,ident:`ident`,list:`list`,common:`common`,ordinal:`ordinal`,project:`project`,crawl:`crawl`});const Wr=`bone|boon|bane|bonk|honk`;RegExp(`^(?:((?:${Wr})(?:\\.(?:${Wr}))*)(?:\\s+|(?=\\[)))?(?:\\(([^)]*)\\))?([^[{<(]*)`);const Gr=Object.freeze({"[":`mode`,"{":`body`,"(":`scope`,"<":`projection`}),Kr=Object.freeze({"[":`]`,"{":`}`,"(":`)`,"<":`>`}),qr=/* @__PURE__ */ new Set([`"`,`'`,"`"]);function Jr(e=``,t=0,n=`{`,r=`}`){let i=0,a=``;for(let o=t;o<e.length;o+=1){let t=e[o];if(a){if(t===`\\`){o+=1;continue}t===a&&(a=``);continue}if(qr.has(t)){a=t;continue}if(t===n)i+=1;else if(t===r&&(--i,i===0))return o}return-1}function Yr(e=``,{balanced:t=!1}={}){let n={},r=[],i=0;for(;;){for(;i<e.length&&/\s/.test(e[i]);)i+=1;let a=e[i],o=Gr[a];if(!o||o in n)break;if(t){let t=Jr(e,i,a,Kr[a]);if(t<0)break;n[o]=e.slice(i+1,t),r.push(o),i=t+1;continue}let s=e.indexOf(Kr[a],i+1);if(s<0)break;let c=e.slice(i+1,s);if(c.includes(a))break;n[o]=c,r.push(o),i=s+1}return{found:n,order:r,end:i}}Object.freeze({tap:`preview`,hold:`sustained`,swipe:`charging`}),Object.freeze([`subject`,`mode`,`part`,`scope`,`charge`,`projection`]),Object.freeze({"~":`induct`,"&":`subject`,"^":`project`,"@":`perspective`}),Object.freeze({motion:`motion`,cauldron:`cauldron`,material:`material`}),Object.freeze({"neutral-paper":Object.freeze([`paper`,`neutral`,`default`,`reading`,`hearth`,`clear`]),"oxide-ledger":Object.freeze([`ledger`,`oxide`,`records`,`archive`,`editorial`,`memory`,`audit`,`folio`]),"electric-studio":Object.freeze([`studio`,`electric`,`weave`,`art`,`craft`,`canvas`,`visual`,`making`,`loom`]),"ritual-vellum":Object.freeze([`ritual`,`vellum`,`season`,`myth`,`play`,`table`,`lore`,`costume`]),"copper-brace":Object.freeze([`copper`,`brace`,`craft`,`grammar`,`syntax`,`material`,`design`]),"glass-console":Object.freeze([`console`,`glass`,`workshop`,`runtime`,`systems`,`syntax`,`inspect`,`workbench`,`parser`]),"banked-ember":Object.freeze([`ember`,`dark`,`charge`,`mood`,`night`,`contrast`,`depth`,`fire`])}),Object.freeze({reading:Object.freeze([`read`,`reading`,`editorial`,`narrative`,`prose`,`story`,`essay`,`person`]),systems:Object.freeze([`systems`,`system`,`syntax`,`runtime`,`kernel`,`structure`,`build`,`software`,`workbench`,`parser`,`lattice`,`machine`]),play:Object.freeze([`play`,`table`,`lore`,`game`,`boonhonk`,`magic`,`card`,`quest`,`world`,`rpg`]),studio:Object.freeze([`studio`,`art`,`craft`,`design`,`folio`,`material`,`texture`,`canvas`,`visual`,`making`]),syntax:Object.freeze([`syntax`,`grammar`,`parser`,`operator`,`operators`,`brace`,`token`,`ast`]),inspect:Object.freeze([`inspect`,`audit`,`diagnostics`,`probe`,`parse`,`structure`,`measure`,`receipt`]),workbench:Object.freeze([`workbench`,`parser`,`cli`,`lsp`,`seed`,`runtime`,`kernel`]),memory:Object.freeze([`memory`,`archive`,`folio`,`history`,`lineage`,`session`,`record`,`return`]),making:Object.freeze([`making`,`craft`,`build`,`workshop`,`practice`,`tool`]),reuse:Object.freeze([`reuse`,`portable`,`bundle`,`library`,`compose`,`token`])});const Y=e=>String(e).replaceAll(`&`,`&amp;`).replaceAll(`<`,`&lt;`).replaceAll(`>`,`&gt;`).replaceAll(`"`,`&quot;`);function Xr({frame:e=`DENY`,referrer:t=`no-referrer`,corp:n,csp:r}={}){return{"X-Content-Type-Options":`nosniff`,...e?{"X-Frame-Options":e}:{},"Referrer-Policy":t,"Permissions-Policy":`camera=(), microphone=(), geolocation=(), payment=(), usb=()`,...n?{"Cross-Origin-Resource-Policy":n}:{},...r?{"Content-Security-Policy":r}:{}}}const Zr=Xr({csp:`default-src 'none'; style-src 'unsafe-inline'; script-src 'unsafe-inline'; base-uri 'none'; form-action 'self'; frame-ancestors 'none'; upgrade-insecure-requests`}),X=e=>Object.freeze(e.map(([e,t])=>Object.freeze({form:e,role:t}))),Z=Object.freeze([Object.freeze({sigil:`~`,name:`potential`,axis:`Field ↔ Vantage`,partner:`perspective`,valence:`latent wave`,strategy:`lazy`,plain:`held open`,cue:`Hold an open path without taking it yet.`,forms:X([[`~word`,`deferred stance`],[`a ~ b`,`induct join`],[`a ~> b`,`relay path`],[`~"./f.spw"`,`citation`],[`~#expect`,`aspect`]]),reads:`Keeps a possibility, draft, or distant file within reach without collapsing it into action; pairs with @ perspective, which names who is looking down that thread.`,line:`~draft(studio){rough ~> paced ~> locked}<reel>`,does:`Returns a deferred wrapper around its first argument so downstream evaluation can inspect or force it later.`}),Object.freeze({sigil:`?`,name:`wonder`,axis:`Aperture ↔ Impulse`,partner:`action`,valence:`open aperture`,strategy:`interactive`,plain:`asked`,cue:`Open a testable question or gate.`,forms:X([[`?word`,`open inquiry`],[`?["…"]{ !probe{…} }`,`wonder + probe`],[`?[mode]{…}`,`questioned frame`]]),reads:`Opens an explicit unknown, hypothesis, or conditional gate you can return to and test; balances ! action, which crosses from inquiry into an observable move.`,line:`?pacing[scene_3]{watch_muted; check_beat}<cut>`,does:`Evaluates as a conditional gate, returning the contingent branch (or true) when the first argument holds.`}),Object.freeze({sigil:`!`,name:`action`,axis:`Aperture ↔ Impulse`,partner:`wonder`,valence:`kinetic impulse`,strategy:`eager`,plain:`done`,cue:`Commit a move so its consequence shows.`,forms:X([[`!word`,`committed move`],[`!probe{…}`,`falsifiable check`],[`![change]{…}`,`episode turn`],[`#!intent`,`active mood`]]),reads:`Commits a concrete turn, dispatch, or probe so its consequence becomes checkable; completes ? wonder by turning open tension into evidence.`,line:`!render(final)[4k]{picture, mix ~> master}<delivery>`,does:`Evaluates eagerly and commits the first argument directly as an actualized operation result.`}),Object.freeze({sigil:`*`,name:`value`,axis:`Worth ↔ Carrier`,partner:`substrate`,valence:`precipitated mass`,strategy:`resolving`,plain:`worth`,cue:`Mark what carries concrete worth here.`,forms:X([[`*word`,`salient invariant`],[`*[verify]{…}`,`episode proof`],[`*key = "…"`,`distilled claim`]]),reads:`Highlights the settled outcome, proof, or non-negotiable invariant carrying weight in a line; pairs with $ substrate, which names the cost or medium underneath.`,line:`*proof(print)[laminated]{front, back, colophon}<folio>`,does:`Collapses its first argument to concrete value, writes the register, and returns the resolved result.`}),Object.freeze({sigil:`.`,name:`ground`,axis:`Resonance ↔ Ground`,partner:`vibration`,valence:`noble baseline`,strategy:`structural`,plain:`grounded`,cue:`Settle to the local baseline or path.`,forms:X([[`.word`,`local default`],[`a.b.c`,`tight single name`],[`.{ k = v }`,`property facet`],[`part.}`,`slot selector`]]),reads:`Returns attention to the quiet local baseline, structural facet, or qualified dot-path; anchors # vibration, which projects a resonant name outward.`,line:`.palette(neutral_paper)[daylight]{ink, ground, edge}<surface>`,does:`Traverses a framed property path or dereferences the base value from the local register.`}),Object.freeze({sigil:`^`,name:`ascension`,axis:`Lift ↔ Confluence`,partner:`subject`,valence:`vertical synthesis`,strategy:`integrative`,plain:`lifted whole`,cue:`Lift parts into one inspectable whole.`,forms:X([[`^word`,`lifted register`],[`a ^ b`,`project join`],[`^"title"{…}`,`named section`],[`^seed[Schema]{…}`,`portable card`]]),reads:`Elevates separate elements onto a higher structural register so the whole arc can be inspected at once; complements & subject's lateral confluence.`,line:`^sequence(episode_04){cold_open; turn; close}<arc>`,does:`Wraps its arguments into an integrated compound value that preserves their grouped structure.`}),Object.freeze({sigil:`#`,name:`vibration`,axis:`Resonance ↔ Ground`,partner:`ground`,valence:`harmonic address`,strategy:`categorical`,plain:`named`,cue:`Address or tag a structure across files.`,forms:X([[`#>name`,`frame address`],[`#:layer`,`role / case`],[`#!intent`,`active stance`],[`#[a, b]`,`unordered set`]]),reads:`Strikes a stable symbol (#>, #:, #!, #[…]) that editors, outlines, and cross-file links can locate by name; balances . ground's unnamed local floor.`,line:`#>scene_beat[audio]{room_tone, dialogue}`,does:`Reduces its arguments and resonates a named entry inside the symbol and register table.`}),Object.freeze({sigil:`@`,name:`perspective`,axis:`Field ↔ Vantage`,partner:`potential`,valence:`observer origin`,strategy:`perspectival`,plain:`seen by someone`,cue:`Situate who is looking and from where.`,forms:X([[`viewer@subject`,`situated reading`],[`@word`,`vantage lead`],[`@(scope)`,`observer frame`],[`@alias: ~"…"`,`file handle`]]),reads:`Names the observer, role, or coordinate origin reading the subject — making viewpoint explicit instead of pretending a note has a view from nowhere.`,line:`editor@timeline[rough]{pacing, breath}(late_night)<cut>`,does:`Observes and evaluates its first argument relative to a named observer register.`}),Object.freeze({sigil:`&`,name:`subject`,axis:`Lift ↔ Confluence`,partner:`ascension`,valence:`covalent bond`,strategy:`confluent`,plain:`bound together`,cue:`Bind parallel streams onto one focus.`,forms:X([[`&word`,`shared focus`],[`a & b`,`subject join`],[`<&>`,`base subject cell`]]),reads:`Holds concurrent concerns, participants, or constraints together on a single shared subject without flattening their differences; pairs laterally with ^ ascension.`,line:`&production{sound, lighting, schedule}<shoot>`,does:`Merges multiple arguments into a shared register through associative confluence.`}),Object.freeze({sigil:`=`,name:`configuration`,axis:`Pin ↔ Scale`,partner:`measure`,valence:`fixed coordinate`,strategy:`binding`,plain:`set`,cue:`Pin a named parameter or invariant.`,forms:X([[`key = value`,`field binding`],[`=word[mode]{…}`,`pinned spec`],[`[reg=facet]`,`mode attribute`]]),reads:`Binds a constant, clock, or local rule under an explicit name so downstream lines share one fixed coordinate; sets the reference that % measure compares against.`,line:`=clock(local)[24fps]{timecode, frame_rate}<spec>`,does:`Writes the evaluated first argument into a named register entry for downstream reads.`}),Object.freeze({sigil:`%`,name:`measure`,axis:`Pin ↔ Scale`,partner:`configuration`,valence:`scalar gradient`,strategy:`measuring`,plain:`measured`,cue:`Measure, weight, or compare across a scale.`,forms:X([[`%word`,`metric read`],[`$%[a, b]`,`measure list`],[`%word{before ~> after}`,`delta check`]]),reads:`Reads proportion, cadence, latency, or before-and-after shift along a shared scale; turns = configuration's fixed pin into a comparable gradient.`,line:`%contrast(phone)[low_light]{before ~> after}<check>`,does:`Measures a named or focused register, returning scalar ratio, count, or normalized weight.`}),Object.freeze({sigil:`$`,name:`substrate`,axis:`Worth ↔ Carrier`,partner:`value`,valence:`carrier medium`,strategy:`substrate`,plain:`cost`,cue:`Expose the medium: time, cost, memory, care.`,forms:X([[`$word`,`resource carrier`],[`$%[a, b]`,`substrate metrics`]]),reads:`Surfaces the real-world or computational medium paying for the line — hours, budget, memory, attention, or hardware; grounds * value in what carries it.`,line:`$budget(sprint)[3_days]{render_time, storage, crew}<runway>`,does:`Materializes register metadata so underlying capacity, cost, and carrier state become inspectable.`})]),Qr=new Map(Z.map(e=>[e.sigil,e]));new Map(Z.map(e=>[e.name,e]));const $r=Object.freeze([Object.freeze({open:`<`,close:`>`,name:`concept`,axis:`Domain / channel`,question:`What kind, or where toward?`,cue:`Name the domain boundary, kind, or outward channel.`,reads:`Names the kind of thing, outward channel, or conceptual coupling — can wrap a concept on its own or project outward beside other containers.`,line:`seminar[stokes]{interior ~> boundary}<duality>`}),Object.freeze({open:`(`,close:`)`,name:`scene`,axis:`Space-time witness`,question:`Where or when does it stand?`,cue:`Stage the room, moment, or condition around a line.`,reads:`Stages where or when the line happens — before a word, after a body, or alone as an observable midprocess moment.`,line:`(night_shift)handoff[icu]{vitals, vent, plan}<day_team>`}),Object.freeze({open:`[`,close:`]`,name:`mode`,axis:`Lens / schema key`,question:`Through what lens or key?`,cue:`Select a stance, variant, or schema template.`,reads:`Selects a stance, lens, or schema coordinate ([rough], [Session], [reg=facet]) while keeping sibling variants imaginable.`,line:`reply[warm]{own_it, next_day, no_excuse}<friend>`}),Object.freeze({open:`{`,close:`}`,name:`definition`,axis:`Interior topology`,question:`What lives inside, and how held?`,cue:`Bound the parts inside and the join between them.`,reads:`Bounds what lives inside (opening { leans objective, closing } leans subjective): dots fuse one name, commas hold company, semicolons keep order, and ~> relays a path.`,line:`practice{left_hand; voicings ~> tempo}`})]),ei=Object.freeze({">":`A frame address: names a destination or block another file can cite.`,":":`A role or layer tag: classifies what kind of record or tier this is.`,"!":`An intent mark: declares the active stance or operational focus.`});Object.freeze([Object.freeze({id:`set`,glyph:`#[a, b]`,label:`set`,says:`# vibration + [ ] mode enumerates an unordered category or member set.`}),Object.freeze({id:`facet`,glyph:`.{k = v}`,label:`facet`,says:`. ground + { } definition groups named properties as one local record.`}),Object.freeze({id:`observer`,glyph:`viewer@subject`,label:`vantage`,says:`@ perspective binds an observer directly to the line or @(scope) they read.`}),Object.freeze({id:`wonder`,glyph:`?["why?"]{ !probe{…} }`,label:`wonder`,says:`? wonder + !probe pairs an open question with the check that settles it.`}),Object.freeze({id:`particles`,glyph:`#>name #:layer #!aim ~#expect`,label:`particles`,says:`Two-char sigil compounds point (#>), classify (#:), aim (#!), or hold expectation (~#).`}),Object.freeze({id:`relay`,glyph:`{a ~> b}`,label:`relay`,says:`~> inside or between forms carries state from one stage to the next without fusing them.`}),Object.freeze({id:`selectors`,glyph:`part{ .} .] .) .>`,label:`selectors`,says:`Ground plus a close reads one slot: body (.}), mode (.]), scene (.)), or refs (.>).`}),Object.freeze({id:`address`,glyph:`#>porch ~"./notes.spw#porch"`,label:`address`,says:`#> gives a line an address, and ~ before a quoted path cites it from another file.`}),Object.freeze({id:`episode`,glyph:`#[episode]{ ~[scene] ![change] *[verify] }`,label:`episode`,says:`A change record: the scene it held, the change made, and *[verify], where it shows its check.`}),Object.freeze({id:`worth`,glyph:`oak{ *shade, $water }`,label:`worth and cost`,says:`* and $ in one body: what a part is worth, and what it costs.`}),Object.freeze({id:`tuning`,glyph:`groove{ =tempo, %swing }`,label:`set and measured`,says:`= pins what is set, and % what is measured against it.`}),Object.freeze({id:`loop`,glyph:`?(cue) ~> ![act] ~> %measure ~> *(receipt) ~> .return`,label:`loop`,says:`An inquiry as stations: asked, done, measured, kept, grounded.`}),Object.freeze({id:`settled`,glyph:`attention{selection, ?location}`,label:`settled and open`,says:`? before one part keeps it open while the parts beside it stand agreed.`})]),Object.freeze([`Bench`,`Study`,`Board`,`Stage`,`Snippets`,`Team`,`Practice`,`Holiday`]);const ti=Object.freeze([{id:`notebook`,group:`Bench`,tab:`Lab notebook`,file:`lab-notebook.spw`,says:`A dated work log tagged by what happened: catalog something noticed, try an alternative, measure what changed, and land the fix.`,try:`Add a line inside the braces: >>[2026-11-07 10:00] catalog — the card, in two dialects: lifted and flat`,script:`#>lab_notebook
#:log #!components #!themes
@chip: ~"./chip.spw"
@matte: ~"./themes.spw#matte"

^"stream"{
 >>[2026-11-06 09:10] catalog — the chip, in three dialects on one screen: pill, ring, plain
 >>[2026-11-06 11:40] try — the matte theme on the chip: the ring holds its edge, the pill loses it
 >>[2026-11-06 14:05] measure — --shape-panel read 22 times in 11 files, with three fallbacks
 >>[2026-11-06 17:30] land — one inset for every panel on a phone
}`},{id:`record`,group:`Bench`,tab:`Catalog record`,file:`chip.spw`,says:`A compact library card for one UI component: canonical name, aliases across teams, searchable subjects, and links to related specs.`,try:`Add a see-also inside the braces: related_card = ~"./card.spw"`,script:'#>component_chip\n#:record #!component\n@broader: ~"./control.spw"\n@related: ~"./sigil.spw"\n@tried: ~"./experiment.spw"\n\n^"record"{\n  title = `chip`\n  also_called = #[`pill`, `ring`, `plain`][reg=set]\n  subjects = #[`handle`, `operator`, `touch target`][reg=set]\n  provenance = `cataloged 2026-11-06 from three screens`\n}[reg=facet]'},{id:`vocabulary`,group:`Bench`,tab:`Theme vocabulary`,file:`themes.spw`,says:`A shared glossary so designers and engineers use one canonical term instead of drifting between synonyms.`,try:'Add a metamaterial term: ^"vellum"{ broader = `metamaterial` }[reg=facet]',script:'#>theme_vocabulary\n#:vocabulary #!themes\n\n^"matte"{\n  use_for = #[`flat`, `chalk`][reg=set]\n  scope = `a surface that takes no light; text sits on it at full contrast`\n  broader = `metamaterial`\n}[reg=facet]\n\n^"glass"{\n  use_for = #[`frosted`, `liquid`][reg=set]\n  scope = `a surface that lets what lies beneath show through, refracted`\n  broader = `metamaterial`\n}[reg=facet]'},{id:`question`,group:`Bench`,tab:`Experiment`,file:`experiment.spw`,says:`A testable UI question before opening a PR: state the hypothesis, predict the failing edge case, and name the screenshot or check that settles it.`,try:`Delete the !probe line to observe the cognitive check report an ungrounded inquiry.`,script:`#>wonder_ring_on_glass
@chip: ~"./chip.spw"
@glass: ~"./themes.spw#glass"
?["Does the ring chip read on the glass theme at a phone's width?"]{
  ~#hypothesis: \`a ring keeps its edge where a pill's fill washes out\`
  ~#expect: \`the ring holds 3:1 against the busiest panel; the pill does not\`
  !probe{ "screenshot the chip row on glass at 390px and measure each edge's contrast" }
  $%[ring.reads, pill.reads, neither]
}`},{id:`script`,group:`Bench`,tab:`Session script`,file:`session.spw`,says:`A short repeatable checklist in execution order, linking to the record it operates on.`,try:`Add a step: after !shelve, write ;?review`,script:`#>catalog_session
#:script #!session
@record: ~"./chip.spw#record"

steps = path{~gather; *describe; ^classify; !shelve}
gather = shelf[ui]{chip.card}<record>`},{id:`revision`,group:`Bench`,tab:`Change record`,file:`change.spw`,says:`A three-part changelog or commit contract: what was broken in context, what changed, and how you verified it.`,try:`Delete the *[verify] line, and the check beside it changes.`,script:`#[episode]{
  ~[scene]{ a panel body drew a second wall on a phone, and its text sat on the line }
  ![change]{ a body slot keeps no wall of its own below 45rem }
  *[verify]{ heading, body and first line share one edge on fourteen frames }
}`},{id:`persona`,group:`Bench`,tab:`Persona`,file:`archivist.spw`,says:`A working persona card for an assistant or teammate: tone, vantage point, core promise, and daily habit.`,try:"Add a line inside the braces: still_learning = `when a record should stay open`",script:`#>archivist_persona
#:persona #!library

^"persona"{
  voice = \`plain, exact, fond of see-also\`
  regards = \`the component shelf from the reading room\`
  affirms = \`a record is a promise that a thing can be found again\`
  stayed = \`the habit of naming where each thing came from\`
}[reg=facet]`},{id:`calibration`,group:`Study`,tab:`Calibration`,file:`calibration.spw`,says:`A confidence check before and after studying or shipping: capture prediction errors early so estimates improve next round.`,try:`Change the confidence after to 0.8, and the change between the two facets shows beside it.`,script:`#>calibration
#:study #!metacognition

^"before"{
  predict = \`I can say why recalling beats rereading\`
  confidence = 0.7
}[reg=facet]

^"after"{
  recalled = \`two of the three reasons\`
  confidence = 0.5
  next = \`reread chapter 2 with a question written first\`
}[reg=facet]

%confidence{before ~> after}`},{id:`perspectives`,group:`Study`,tab:`Perspectives`,file:`perspectives.spw`,says:`Four viewpoints on the same material — self, peer, future self, tutor — showing where each reader sees something different.`,try:`Add a reading: kin = parent@ch2[curious]{why}<dinner>`,script:`#>four_readings
#:reflection #!metacognition
@measured: ~"./calibration.spw"

me = student@ch2[sure]{recall}<quiz>
peer = peer@ch2[unsure]{spacing}<ask>
later = later@ch2[review]{kept}<exam>
tutor = tutor@ch2[watch]{gap}<lesson>

&ch2{recall, spacing, kept, gap}`},{id:`definition`,group:`Study`,tab:`Definition across papers`,file:`attention.spw`,says:`Four papers define one word in the same slots, the year in each scene. Selection holds in all four; where they part becomes the question.`,try:`Add egly@[objects]{selection, objects}(1994)<attention> and see which part still parts them.`,script:`#>attention_readings
#:literature #!definition
@crux: ~"./debate.spw"

james@[clarity]{selection, focus}(1890)<attention>
posner@[orienting]{selection, location}(1980)<attention>
treisman@[binding]{selection, location}(1980)<attention>
duncan@[objects]{selection, objects}(1984)<attention>

settled = attention{selection, ?location}

?["Does attention select a place, or a thing?"]{
  ~#expect: "a cue speeds the far end of its own bar"
  !probe{ "cue one end of a bar; time its far end against another bar" }
}`},{id:`theorem`,group:`Study`,tab:`Math & duality`,file:`stokes.spw`,says:`Academic seminar notes pairing open container dualities with plain geometric intuition: exterior derivative on an interior balanced against the form on its boundary.`,try:`Change [ket] ~> [bra] to [state_0] ~> [state_1], or swap manifold for disk.`,script:`#>stokes_and_states
#:study #!mathematics #!physics
@numbers: ~"./numbers.spw"
@calibration: ~"./calibration.spw"

duality = {d_omega} ~ <boundary>{omega}
hilbert = <hilbert>(unitary){ [ket] ~> [bra] }
protocol = {prepare} ~> {evolve[t]} ~> {measure}
chart = (manifold)integral[smooth]{d_omega}<boundary>

?["When does a volume integral reduce to its boundary alone?"]{
  ~#expect: \`when the integrand is an exact differential d_omega on an orientable manifold\`
  !probe{ "check Stokes on an upper hemisphere and compare against the equator circle" }
  $%[reduces.to_boundary, boundary.empty, orientation.flips]
}`},{id:`aporia`,group:`Study`,tab:`Philosophical aporia`,file:`theseus.spw`,says:`Philosophical inquiry into identity across replacement and non-commuting order: whether doubt before action lands in the same place as action before doubt.`,try:`Add a fourth criterion inside criteria, or swap planks and crew.`,script:`#>ship_of_theseus
#:philosophy #!identity
@perspectives: ~"./perspectives.spw"
@rain: ~"./rain.spw"

criteria = {matter, form, history}
harbor = ship[rebuilt]{new_planks, old_blueprint}(harbor)<theseus>
warehouse = ship[stored]{old_planks, reassembled}(drydock)<theseus>
order_matters = ?[commute]{ doubt; act } ~ ?[commute]{ act; doubt }
witness = sailor@harbor{crew & wake}

?["Which criterion breaks first when the old planks are reassembled beside the sailing ship?"]{
  ~#expect: \`material continuity parts ways with continuous crew practice\`
  !probe{ "ask which vessel owes the harbor slip fee and which belongs in the museum" }
  $%[form.continuous, matter.reassembled, practice.decides]
}`},{id:`fluency`,group:`Study`,tab:`Skill arc`,file:`piano-arc.spw`,says:`Developmental progression across learning an instrument or craft: how attention moves from counting fingers to shaping voice and diagnosing tension.`,try:`Change 72bpm to 96bpm, or add a mentor rung after fluent.`,script:`#>deliberate_practice_arc
#:study #!development #!music
@calibration: ~"./calibration.spw"
@levels: ~"./levels.spw"

novice = .count(hands_apart)[54bpm]{fingering, downbeat}<notes>
apprentice = ~connect(pedal)[72bpm]{left_shell ~> right_melody}<phrase>
fluent = ^shape(rubato)[92bpm]{voicing, breath, release}<room>
teacher = @listen(student)[calm]{wrist_tension, inner_voice}<transfer>

^"sessions"{
  >>[2026-11-28 08:15] isolate — looped bars 9 to 12 left-hand shells until thumb stayed soft
  >>[2026-12-01 08:20] join — sang the alto line aloud while playing only bass and soprano
}

?["Does singing the inner voice remove the rush into bar 13?"]{
  ~#expect: \`breathing before the cadence steadies the left hand without a metronome\`
  !probe{ "record four bars cold tomorrow morning before warming up" }
}`},{id:`loops`,group:`Board`,tab:`Persona loops`,file:`loops.spw`,says:`Parallel team tracks that meet at explicit handoffs: spot the single dependency blocking another collaborator before work stalls.`,try:`Add a loop inside the braces: , conservator@scan{handling}`,script:`#>persona_loops
#:board #!loops #!production
@archivist: ~"./archivist.spw"

reference = ~"./folios/release.spw"
ahead = #[\`the holds\`, \`the scans\`][reg=set]
loops = {
  archivist@scan{provenance},
  designer@scan{placement},
  editor@scan{caption}
}
each = path{~read; *note; ?ask; !hand_back}
handoff = path{^gather; ?check; !release}
relay = {archivist.provenance ~> editor.caption}

?["What must one loop hand another before it can start?"]{
  ~#expect: \`only the caption waits, on provenance\`
  !probe{ "list what each loop reads; what another loop writes goes in the handoff" }
}`},{id:`gradient`,group:`Board`,tab:`Gradient space`,file:`gradient.spw`,says:`A spectrum of concrete middle-ground options between two extremes, helping teams locate where they actually stand.`,try:"Add a position: `0.55 keep the slices, ask the reader`",script:`#>gradient_space
#:board #!gradient

reference = ~"./plans/index.spw"
from = archivist@plans{keep}
to = designer@plans{reshape}
gradient = #[
  \`0.10 keep every line as written\`,
  \`0.40 keep the dates, rewrite the slices\`,
  \`0.70 keep the wonders, redraw the order\`,
  \`0.90 rebuild around the reader\`
][reg=set]

?["Where on this gradient does each plan sit today?"]{
  ~#expect: \`most sit near 0.40\`
  !probe{ "read each plan's head line and name its place" }
}`},{id:`debate`,group:`Board`,tab:`Debate & repair`,file:`debate.spw`,says:`Three collaborators heard one word — cut — and walked away with three different plans. Putting every reading into the same slots exposes which constraint parted them, names quiet assumptions beside the lines, and logs each round toward repair.`,try:`Change priya@[story]'s scene from (tuesday) to (friday), or add an alex@[...] reading.`,asks:`Before debating who is wrong, which slot did the speakers read differently?`,script:`#>resolve_misunderstanding
#:dialogue #!mediation
@critique: ~"./review.spw#stance"

topic = term[shared]{"hold the cut on Friday"}

maya@[picture]{pacing, sound_lock}(friday)<cut>
devon@[budget]{overtime, gear_return}(friday)<cut>
priya@[story]{opening_scene, title_card}(tuesday)<cut>

^"assumptions"{
  ~#maya_expects(friday locks picture; mix runs next week)
  ~#devon_expects(friday ends stage rental and overtime)
  ~#priya_expects(tuesday trims narrative before sound mixes)
}

^"rounds"{
  >>[2026-11-12 10:00] crux — Maya heard timing, Devon heard spend, Priya heard deletion
  >>[2026-11-12 10:15] reframe — separate priya@<trim> on Tuesday from maya@<lock> and devon@<wrap> on Friday
  >>[2026-11-12 10:30] settle — three named milestones replace the single overloaded word
}

?["Can Tuesday narrative trim clear before Friday sound and wrap without overtime?"]{
  ~#expect: \`naming trim and wrap separately turns one impasse into an ordered sequence\`
  !probe{ "trace Tuesday trim ~> Thursday mix ~> Friday wrap and ask each speaker which blocker remains" }
}`},{id:`handoff`,group:`Board`,tab:`Shift handoff`,file:`ward-handoff.spw`,says:`A structured SBAR night-to-day professional handoff: stable facts, open watchpoints, and an explicit escalation threshold so the incoming lead never guesses.`,try:`Tighten potassium recheck from 09:00 to 07:30, or add a pharmacy consult.`,script:`#>night_to_day_handoff
#:board #!clinical #!operations
@loops: ~"./loops.spw"
@incident: ~"./incident.spw"

situation = =room_412[post_op]{stable_airway, mild_fever}(06:45)<handoff>
vitals = %chart{ %temp[38.1C] %hr[88bpm] %spo2[97%] }
roles = {
  outgoing@night[summary]{fluid_balance, culture_drawn}<charted>,
  incoming@day[watch]{lab_recheck[09:00], ambulation}<rounds>,
  attending@call[threshold]{temp_over_38_5C ~> page_immediately}<escalate>
}

?["Which single result changes the morning plan before rounds?"]{
  ~#expect: \`the blood culture gram stain and 09:00 metabolic panel\`
  !probe{ "confirm lab callback number on the whiteboard before night nurse signs out" }
}`},{id:`syntax`,group:`Stage`,tab:`Syntax`,file:`syntax.spw`,says:`Joins in pairs worth comparing: company and order (no order, then an order), reach and chain (~> goes toward, -> chains into), regard and subject (@ from where, & about what); a nest; and one line beside itself with one slot turned. In the current reader, glued arrows (draft->page, #>entry->page) keep particle, arrow, and target distinct.`,try:`Change regard to tutor@indexing, or remove the spaces around -> in chain.`,script:`#>syntax_stage
#:showcase #!syntax
@company: ~"./headings.spw#headings"

company = {student, classmate, later}
order = path{~read; *note; ?ask}
reach = home ~> topics
chain = draft -> page
regard = student@indexing
subject = &indexing{student, classmate}
nest = shelf{chip{ring, pill}, card{lifted}}
line = home[hook]{software.art}(atlas)<record>
turned = home[live]{software.art}(atlas)<record>`},{id:`headings`,group:`Stage`,tab:`Headings`,file:`headings.spw`,says:`Candidate taxonomy terms held together before committing one label across docs, navigation, or search.`,try:`Add kin inside the brace, or change @indexing to @aboutness. The field lists the company and the subject.`,script:`#>subject_headings
#:showcase #!indexing #!library

speaker = I
wondered = indexing
headings = {student, classmate, later}@indexing

?["Which heading would a catalog keep, and which stay in company?"]{
  ~#expect: \`the three stay; the catalog's one term is a later choice\`
  !probe{ "read the three names in the brace and say which one a shelf would authorize" }
}`},{id:`perform`,group:`Stage`,tab:`Performs`,file:`perform.spw`,says:"A live style directive: changing `theme` between glass, matte, and paper switches this workspace card's material on the spot.",try:`Change theme from glass to matte and watch the field lose its shadow.`,script:`#>pattern_performance
#:showcase #!pattern #!theme
@line: ~"./syntax.spw#line"

pattern = pivot
performs = one.slot
theme = glass
line = home[hook]{software.art}<atlas>

?["When the pivot performs, which theme should the page take?"]{
  ~#expect: \`glass, while one slot moves and the rest stays\`
  !probe{ "change theme to matte and watch the field lose its shadow" }
}`},{id:`numbers`,group:`Stage`,tab:`Numbers`,file:`numbers.spw`,says:`A number written whole inside a measure's brackets, the way the workbench's number reader takes it: 400ms, 0.1%, 4/3, 1e6, a range 3.8..4.6%, and an uncertainty in its last digits, 412(18)ms. The body says what was measured and the scene when; a cost class rides in the concept; math Spw would misread stays in backticks. A percent's % still counts as a measure mark on this page.`,try:`Change 412(18)ms to 412(6)ms. Its low end is now 406ms, over the budget.`,script:`#>numbers
#:showcase #!notation
@metric: ~"./records.spw#metric"
@cost: ~"./algorithms.spw#merge_sort"

budget = ^checkout{ %p95[400ms] %errors[0.1%] =retries[3] }
latency = %p95[412(18)ms]{checkout}(week)
change = %p95{612ms ~> 412ms}(checkout)
conversion = %rate[3.8..4.6%]{signup}(week)
scale = %step[4/3]{type}
rows = %count[1e6]{orders}
cost = sort[merge]{runs}<O(n log n)>
growth = \`1 < log n < n < n log n < n^2 < 2^n\`

?["Is checkout over its budget this week?"]{
  ~#expect: \`not surely: 412(18)ms reaches down to 394ms, under 400ms\`
  !probe{ "measure more requests until the uncertainty is under 12ms" }
}`},{id:`concurrency`,group:`Stage`,tab:`Distributed state`,file:`crdt-lease.spw`,says:`Computational state across replicas: contrasting commutative set merges (,) against ordered log replay (;), leased mutexes, and backpressure streams (~>).`,try:`Swap the comma in crdt_set for ; and compare what replica order now changes.`,script:`#>distributed_replicas
#:showcase #!computing #!systems
@algorithms: ~"./algorithms.spw"
@adr: ~"./adr-014.spw"

crdt_set = =merge[commutative]{replica_a, replica_b}<converge>
wal_log = !append[ordered]{prepare; fsync; ack}<durable>
lease = #mutex[30s]{holder, fencing_token}(epoch)<exclusive>
stream = {ingest} ~> {batch[64]} ~> {compact}

?["Why does a leased mutex still need a monotonic fencing token?"]{
  ~#expect: \`a paused holder waking after 30s must be rejected by storage on its stale token\`
  !probe{ "pause replica_a for 35s mid-write and verify storage rejects its lower epoch" }
}`},{id:`garden-walk`,group:`Stage`,tab:`Garden walk`,file:`garden-walk.spw`,says:`The garden line in a two-line document. The orchard adds a body inside a body.`,try:`Compare garden and orchard in the document map, then open orchard and frame the canopy.`,asks:`Start on the whole canvas. Find the two lines, then open one to see its parts in detail.`,script:`#>garden_walk
#:study #!navigation
garden[care]{seed, water}
orchard[care]{soil, canopy{shade, rain}}`},{id:`outline`,canvasSnippet:`term{unit{week{read{chapter, margin}}}}`,group:`Snippets`,tab:`Outline`,file:`outline.spw`,says:`A course four levels deep: terms hold units, units hold weeks, weeks hold what is read and done.`,try:`Add a part inside the deepest braces: margin, recall, retell`,asks:`Frame the chapter, then step out to the week without zooming. Which parts and actions become available at each depth?`,script:`#>course_outline
#:outline #!curriculum
@session: ~"./session.spw"

course = term{
  unit{
    week{read{chapter, margin}, do{drill, recall}},
    week{read{essay}, do{studio}}
  },
  unit{
    week{read{review}, do{retry}}
  }
}`},{id:`recurrence`,canvasSnippet:`rain[light]{gutter, rain}(rain)<rain>`,group:`Snippets`,tab:`Recurrence`,file:`rain.spw`,says:`One word in four slots: rain as the subject, a part, a scene, and where a line goes.`,try:`Change the scene on song from rain to dusk, and the word appears once less.`,asks:`Use Select repeated words on rain. Which copies share a spelling, and which still have different jobs?`,script:`#>rain_ledger
#:study #!identity
@headings: ~"./headings.spw"

morning = rain[light]{gutter, path}
field = soil[wet]{rain, roots}
song = chorus{verse, bridge}(rain)
barrel = !water{roof ~> barrel}<rain>`},{id:`laws`,canvasSnippet:`kitchen{^bread{flour, water}, ~soup{beans, salt}, =spice{cumin, clove}, ?stock{bones, time}}`,group:`Snippets`,tab:`Local laws`,file:`kitchen.spw`,says:`Four neighbors under four laws: what lifts, what drifts, what stays, and what will not close.`,try:`Change only ~soup to =soup. Compare the two readings with the same camera and size.`,asks:`Change only the soup mark. Compare its color, its place, and how fast a nearby part moves after the same drag.`,script:`#>kitchen_laws
#:showcase #!physics
@perform: ~"./perform.spw"

kitchen = {
  ^bread{flour, water},
  ~soup{beans, salt},
  =spice{cumin, clove},
  ?stock{bones, time}
}`},{id:`pantry`,canvasSnippet:`shelf{rice, oats, lentils, salt, yeast, honey, oil, cumin, bay, thyme, sage, dill}`,group:`Snippets`,tab:`Wide body`,file:`pantry.spw`,says:`A census of one shelf: sixteen things in company, read as a list and as a set of places.`,try:`Add a seventeenth part after dill.`,asks:`On a phone, frame the shelf and see how many parts you can read.`,script:`#>pantry_census
#:record #!inventory

pantry = shelf[full]{
  oats, rice, lentils, barley,
  salt, sugar, yeast, honey,
  vinegar, oil, cumin, clove,
  bay, thyme, sage, dill
}`},{id:`garden-line`,canvasSnippet:`garden[care]{seed, water}`,group:`Snippets`,tab:`Garden line`,file:`garden.spw`,says:`Keep a reference, then change one part and compare it with the original.`,try:`Add mulch after water. Open that draft on the canvas and compare it with the original line in the thread.`,asks:`In the thread, compare this line with the draft that adds mulch. Stop comparing, reload, and see which line was kept.`,script:`#>garden_line
#:study #!physics
garden[care]{seed, water}`},{id:`contours`,canvasSnippet:`^contour[summary]{~signal{rain}, @inference{rain}, ?reading{signal, inference}}<resonance>`,group:`Snippets`,tab:`Semantic contours`,file:`contours.spw`,says:`Operational particles (#>, #!, #:, ~#), partial-compile selectors (concept{, .}, .], .), .>), and cross-references for expansion and reduction.`,try:`Rename ~#claim to ~#settled or add @chip inside inference to extend its references.`,asks:`Fold signal, then expand it again. Use Select repeated words to find rain through inference.`,script:`#>contour_field
#:lens #!focus
@chip: ~"./chip.spw#record"

^concept[summary]{
  ~#claim: "one node unfolds into parts and folds back cleanly"
  evidence: ~"#signals"
  target: @inference
}

signals{
  ~#weight: "direct"
  drift: 0.2
  echo: @concept
}

?inference[open]{
  premise: ~"#concept"
  cue: @signals
  !check{ "compare expanded parts against the reduced summary hash" }
}

selectors = [ "concept", "concept{", "concept.}", "concept.]", "concept.)", "concept.>" ]`},{id:`memory`,canvasSnippet:`^memory[part]{lex ~> parse ~> semantic ~> pragmatic}<bank>`,group:`Snippets`,tab:`Part memory`,file:`part-memory.spw`,says:`A reader can reuse work from an earlier phase. The exact source stays available when a derived reading needs to be rebuilt.`,try:`Change the phase order in the short line, then compare the two readings without changing the source note below.`,asks:`Follow the phase path, then fold its body. Which parts are hidden by the view, and which are still present in the held line?`,script:`#>part_memory
#:architecture #!memory
@contours: ~"./contours.spw#contour_field"

^envelope[monotonic]{
  ~#status: "false-positive"
  phases = path{lex ~> parse ~> semantic ~> pragmatic}
  evictable = true
  lens = "part"
}

^policy[budget]{
  keep = #[focus, default, history, marks][reg=set]
  strip_first = envelope[lex, parse]
  link = @envelope
}

^check[staleness]{
  route = #>part_memory -> policy
  selectors = [ "envelope{", "envelope.}", "envelope.]", "envelope.>" ]
  !probe{ "compare remembered part hashes with PartTable.hashOf before re-parsing" }
}`},{id:`kept-encounters`,canvasSnippet:`garden[care]{seed, water}(after_rain)<review>`,group:`Snippets`,tab:`Two encounters`,file:`kept-encounters.spw`,says:`Two encounters can carry identical words. This example gives each one an address, so correcting the second leaves the first intact.`,try:`Change the source in the second encounter. Keep both encounter names and check which line the correction points to.`,asks:`Compare this with Garden line. The words recur, but the after_rain scene changes what you know about where they came from.`,script:`#>two_encounters
#:study #!memory
@garden: ~"./garden.spw#garden_line"
@reading: ~"./part-memory.spw#part_memory"

garden[care]{seed, water}(after_rain)<review>

^encounter_one[kept]{
  source = \`garden[care]{seed, water}\`
  from = morning_walk
}

^encounter_two[kept]{
  source = \`garden[care]{seed, water}\`
  from = after_rain
}

^correction[example]{
  target = @encounter_two
  source = \`garden[care]{seed, rain}\`
}`},{id:`pipeline`,group:`Team`,tab:`Data pipeline`,file:`pipeline.spw`,says:`The common data-processing pass, in order: ground the units, fix the schema, keep valid rows, compute, join, group, sum, rank, index, show, and page on. Each step wears the mark that names its job.`,try:`Add a step after &join{customers}: ; ?keep[active]{customer}`,script:`#>order_pipeline
#:pipeline #!data
@records: ~"./records.spw#schema"
@review: ~"./review.spw"

source = $orders[csv]{id, customer, qty, price}
steps = path{
  .ground{utc, usd};
  =schema{qty, price};
  ?keep[valid]{qty, price};
  !map{total};
  &join{customers};
  ^group[by]{customer};
  %sum{total};
  *rank[desc]{total};
  #index{customer};
  @show[top]{ten};
  ~next{page}
}
run = {source ~> steps ~> report}

?["Which step must run before the sum?"]{
  ~#expect: \`the keep, so a bad row never reaches %sum\`
  !probe{ "move ?keep below %sum and read what the total now counts" }
}`},{id:`review`,group:`Team`,tab:`Review voice`,file:`review.spw`,says:`One review point said three ways: by valence, from warm to blocking; by stance, from a question to a requirement, with a confidence; and by register, for a junior, a mid-level or a senior engineer.`,try:`Change confidence to 0.5, and add a boon line of your own.`,script:`#>review_voice
#:nuance #!review
@pipeline: ~"./pipeline.spw#steps"

point = keep{before ~> sum}

^"valence"{
  boon = \`Good catch: no bad row reaches the sum.\`
  bone = \`The keep runs before the sum.\`
  bane = \`A bad row can still reach the sum.\`
  bonk = \`The total doubled after this merge.\`
  honk = \`This blocks the release.\`
}[reg=facet]

^"stance"{
  ask = ?point<curious>
  offer = ~point<suggestion>
  need = !point<blocking>
  credit = *point<kept>
  confidence = 0.8
}[reg=facet]

^"register"{
  junior = explain[step]{why, how, try}
  mid = weigh[trade]{cost, option}
  senior = flag[risk]{scope, owner}
}[reg=facet]`},{id:`records`,group:`Team`,tab:`Engineering records`,file:`records.spw`,says:`The records a software team passes around, each in a line: a schema, a config, an API contract, a dependency graph, a test run, a metric, a diff, a ticket, a trace, and a dated log.`,try:`Add a line: owner = team[payments]{checkout, refunds}`,script:`#>engineering_records
#:record #!engineering
@pipeline: ~"./pipeline.spw"

schema = order{id, customer, qty, price}
config = checkout[prod]{timeout, retries}
contract = post[orders]{order ~> receipt}<api>
deps = service{web ~> api, api ~> db}
tests = suite[checkout]{pass, fail, skip}
metric = latency[p95]{checkout}<week>
diff = change[timeout]{ten ~> thirty}
ticket = bug[open]{checkout, timeout}<t812>
trace = request{web ~> api ~> db}<span>

^"log"{
 >>[2026-11-14 09:12] error — checkout timed out at 10s
 >>[2026-11-14 09:40] change — timeout raised to 30s
 >>[2026-11-14 10:05] measure — p95 back under 400ms
}`},{id:`surfaces`,group:`Team`,tab:`Publishing surfaces`,file:`surfaces.spw`,says:`The interactive surfaces of print and of the screen as two censuses, the hand each one asks for, and the print surface each screen surface grew from.`,try:`Add a print surface after insert: , bookmark`,script:`#>publishing_surfaces
#:census #!publishing
@records: ~"./records.spw"

print = book{
  cover, spine, endpaper, contents,
  spread, margin, footnote, caption,
  pull_quote, index, fold_out, insert
}
screen = page{
  link, button, menu, search,
  form, field, dialog, tab,
  scroll, carousel, comment, share,
  player, map, toast, tooltip
}
hands = {
  turn{spread, fold_out, insert},
  scan{contents, index, caption},
  tap{link, button, tab, share},
  type{search, field, comment},
  drag{scroll, carousel, map}
}
lineage = {
  contents ~> menu, index ~> search,
  footnote ~> tooltip, spread ~> scroll,
  margin ~> comment, insert ~> dialog
}`},{id:`primitives`,group:`Team`,tab:`Primitives`,file:`primitives.spw`,says:`The values and structures most code is built from, each with what it does quickly and what that costs in O(): scalars, then lists, maps and sets, stacks and queues, heaps, trees and graphs.`,try:`Add a structure: trie = tree[prefix]{insert, lookup}<O(k)>`,script:`#>primitives
#:census #!computing
@algorithms: ~"./algorithms.spw#dedupe"

scalars = {number, text, flag, none, time}
array = list[indexed]{read, append}<O(1)>
map = table[hashed]{put, get, has}<O(1)>
set = table[unique]{add, has}<O(1)>
stack = list[last_in]{push, pop}<O(1)>
queue = list[first_in]{enqueue, dequeue}<O(1)>
heap = tree[ordered]{push, pop_min}<O(log n)>
tree = node[balanced]{value, children}<O(log n)>
graph = node{value, edges}<O(V + E)>

?["Which structure would you reach for to dedupe a stream?"]{
  ~#expect: \`a set, since has is O(1) where a list's is O(n)\`
  !probe{ "count lookups per row with a list, then with a set" }
}`},{id:`algorithms`,group:`Team`,tab:`Algorithms`,file:`algorithms.spw`,says:`Common algorithms as paths of marked steps, each with its cost class in the concept: search two ways, a sort beside its recurrence, three graph walks that differ only in what holds the frontier (a queue, a stack, a heap), an order of dependencies, a dedupe, a window, and a memo.`,try:`Add one: two_pointers = path{=left{start}; =right{end}; ~step{inward}; ?meet}<O(n)>`,script:`#>algorithms
#:study #!computing
@primitives: ~"./primitives.spw"
@pipeline: ~"./pipeline.spw#steps"

linear_search = path{~scan{each}; ?compare{target}}<O(n)>
binary_search = path{
  =range{low, high};
  ~halve{mid};
  ?compare{target};
  @return{index}
}<O(log n)>
merge_sort = path{~split{half}; *sort{each}; ^merge{runs}}<O(n log n)>
recurrence = \`T(n) = 2T(n/2) + n\`
bfs = path{=queue{start}; ~visit{edges}; #seen{node}}<O(V + E)>
dfs = path{=stack{start}; ~visit{edges}; #seen{node}}<O(V + E)>
dijkstra = path{=heap{start}; ~relax{edges}; #seen{node}}<O(E log V)>
topo_sort = path{=queue{no_incoming}; ~remove{edges}; @emit{order}}<O(V + E)>
dedupe = path{=set{seen}; ?has{row}; !add{row}}<O(n)>
window = path{=edges{left, right}; ~slide; %sum{inside}}<O(n)>
memo = path{?seen{subproblem}; !solve; #keep{answer}}<O(states)>

?["Which two lines differ in one word, and what does it change?"]{
  ~#expect: \`bfs and dfs: a queue walks out by distance, a stack down by depth\`
  !probe{ "walk the site's links from Home both ways and list the first five pages each reaches" }
}`},{id:`role`,group:`Team`,tab:`Role card`,file:`role.spw`,says:`One member's skills applied to a role: what they bring, the snippets they kept and where each came from, and what they will build first. A team can read every card and build from the snippets the cards point to.`,try:`Add a kept snippet: ~"./records.spw#trace"`,script:`#>role_card
#:role #!team
@pipeline: ~"./pipeline.spw"
@records: ~"./records.spw"
@surfaces: ~"./surfaces.spw"

role = frontend[mid]{pages, forms, speed}<team>
brings = skill{a11y, testing, design_handoff}
kept = #[
  ~"./surfaces.spw#lineage",
  ~"./records.spw#metric",
  ~"./pipeline.spw#steps"
][reg=set]
first = !build[form]{checkout ~> receipt}
measure = %latency[p95]{before ~> after}

?["Which kept snippet does the first build lean on?"]{
  ~#expect: \`the lineage, since a form grew from a printed one\`
  !probe{ "build the form, then say which snippet you reread twice" }
}`},{id:`levels`,group:`Team`,tab:`Levels`,file:`levels.spw`,says:`One ticket at four levels. The act and the problem stay the same on every line; what a junior, a mid-level, a senior and a staff engineer touch, where it lives, and how far ahead they plan each move one rung.`,try:`Add a rung: principal = !fix[timeout]{strategy, hiring}(company)<years>`,script:`#>levels
#:compare #!engineering
@ticket: ~"./records.spw#ticket"
@onboarding: ~"./onboarding.spw"

task = bug[open]{checkout, timeout}<t812>
junior = !fix[timeout]{checkout}(function)<day>
mid = !fix[timeout]{checkout, retries}(service)<week>
senior = !fix[timeout]{retries, alert, budget}(system)<quarter>
staff = !fix[timeout]{budget, owner, policy}(teams)<year>

?["What moves from one level to the next, and what stays?"]{
  ~#expect: \`the act and the problem stay; the parts, the place and the horizon move\`
  !probe{ "hold junior on the canvas, compare it with staff, and name each slot that moved" }
}`},{id:`onboarding`,group:`Team`,tab:`Onboarding path`,file:`onboarding.spw`,says:`Four paths through the team's files: what a junior, a mid-level, a senior and a staff engineer read first, change, and teach in their first week.`,try:`Add a step to the junior path, after ?ask{review}: ; ~read{levels}`,script:`#>team_onboarding
#:plan #!onboarding
@pipeline: ~"./pipeline.spw"
@review: ~"./review.spw#register"
@records: ~"./records.spw"
@surfaces: ~"./surfaces.spw"
@levels: ~"./levels.spw"

junior = path{~read{pipeline}; !change{one_step}; ?ask{review}}
mid = path{^own{pipeline}; ~read{records}; !review{peer}}
senior = path{*shape{surfaces}; =set{contract}; !teach{review}}
staff = path{^align{teams}; *shape{records}; !write{levels}}
week = {junior, mid, senior, staff} ~> demo

?["What can each of them change by Friday?"]{
  ~#expect: \`a junior one step, a mid one record, a senior one contract, a staff one plan two teams share\`
  !probe{ "each says in one line what they changed and where it shows" }
}`},{id:`cinema`,group:`Team`,tab:`Film career`,file:`film-stages.spw`,says:`A film student across four career stages: first-year coverage, junior sound and assembly cut, senior thesis lock, and festival release. Keeping every stage in the same slots shows what shifts from shoot to mix to release.`,try:`Change cut_two to picture_lock in senior, or add an alum line.`,asks:`As the crew and stakes change from freshman exercises to festival distribution, which slot carries the shift first?`,script:`#>film_career
#:curriculum #!film
@notes: ~"./notebook.spw"
@feedback: ~"./review.spw#valence"

year_1 = !shoot[coverage]{framing, eyeline, room_tone}(hallway)<assembly>
junior = !cut[rough_cut]{rhythm, dialogue, temp_mix}(edit_bay)<screening>
senior = !lock[cut_two]{color, foley, title_cards}(thesis_suite)<master>
fest = !ship[premiere]{dcp_check, press_kit, q_and_a}(festival)<release>

^"dailies"{
  >>[2026-11-10 18:40] take_04 — corridor walk holds focus past the doorway turn
  >>[2026-11-11 09:15] mix — drop temp score under the kitchen line so the mug lands
}

?["Does the corridor cut carry the beat without the temp score?"]{
  ~#expect: \`the eyeline turn holds attention when the music drops out\`
  !probe{ "mute the score track from slate 04 to the doorway cut and screen with cold ears" }
}`},{id:`checkin`,group:`Practice`,tab:`Room check-in`,file:`studio-sync.spw`,says:`Short (6 lines). A lightweight weekly household or shared-studio reset: what is covered, what needs restocking, and one open ask before errands.`,try:`Swap @sam's part from trash to compost, or add a third item to $pot.`,script:`#>studio_weekly_sync
#:social #!routine

@alex[kitchen]{dishes, counters}(sunday)<clear>
@sam[floor]{trash, recycling}(sunday)<curb>
$pot[shared]{%balance[42usd]; need{filter, tape, soap}}
?["Who can grab oat milk before Tuesday morning?"]{
  ~#expect: \`whoever passes the corner market on Monday evening\`
  !probe{ "reply in the kitchen chat with an emoji if picked up" }
}`},{id:`texting`,group:`Practice`,tab:`Hard text`,file:`hard-text.spw`,says:`Short (9 lines). Modern conversational drafting when canceling late or repairing friction: separate the raw defensive draft from the clear, warm message you actually send.`,try:`Change [warm] to [direct] or swap thursday_dinner for saturday_coffee.`,script:`#>repair_message
#:social #!conversation
@debate: ~"./debate.spw"
@valence: ~"./review.spw#valence"

impulse = bane draft[defensive]{long_excuse, traffic_story}(late)<guilt>
sent = boon !text[warm]{own_cancel; name_thursday_dinner; no_pressure}(tonight)<friend>
?["Does the message make declining or rescheduling easy for them?"]{
  ~#expect: \`naming one concrete day with zero guilt leaves the door open\`
  !probe{ "read sent aloud once; cut any clause that asks them to comfort you" }
}`},{id:`decision`,group:`Practice`,tab:`Compact ADR`,file:`adr-014.spw`,says:`Short (9 lines). A scannable one-screen architecture decision record naming options weighed, chosen boundary, cost, and reversal condition.`,try:`Move sse out of considered into chosen, or tighten revisit from 90d to 30d.`,script:`#>adr_014_live_updates
#:decision #!architecture
@records: ~"./records.spw"

=revisit[90d]{metrics}
considered = #[polling, sse, websocket][reg=set]
!choose[sse]{one_way, standard_http}(browser)<stream>
?["When does two-way editing force a move to websockets?"]{
  ~#expect: \`when presence cursors exceed 15fps per room\`
  !probe{ "measure outbound frames per minute once collaborative cursors ship" }
}`},{id:`gathering`,group:`Practice`,tab:`Potluck & access`,file:`potluck.spw`,says:`Medium (19 lines). Social event organizing with allergy labels, transit/wheelchair access, shift handoffs, and backup seating capacity.`,try:`Add a label to dishes, or change cap from 24 to 30 and check what tightens.`,script:`#>autumn_potluck
#:social #!event
@debate: ~"./debate.spw"

cap = %guests[24]{main_room}
access = =venue{step_free, quiet_alcove, unscented_soap}
hosts = {
  nina@[welcome]{badges, pronoun_pins, coat_rack}(door)<greeting>,
  omar@[table]{ingredient_cards, vegan_tray, nut_free_zone}(kitchen)<safety>,
  lin@[cleanup]{compost_bins, leftovers_jars, dish_wash}(sink)<reset>
}
flow = path{~arrive[18:00]; *eat[18:45]; ^skill_share[19:45]; !pack[21:15]}

^"notes"{
  >>[2026-11-15 12:00] check — radiator bleed finished; side window latches cleanly
  >>[2026-11-16 09:30] restock — added compostable containers for unclaimed leftovers
}

?["Can every guest eat two mains safely without cross-contact?"]{
  ~#expect: \`two labeled nut-free vegan trays sit on a separate counter\`
  !probe{ "walk the serving table with Omar at 18:15 and verify spoon tags" }
}`},{id:`incident`,group:`Practice`,tab:`Incident review`,file:`incident.spw`,says:`Medium (23 lines). Blameless production P1 postmortem mixing exact SLA numbers, a dated timeline, root cause episode, and concrete follow-ups.`,try:`Lower %errors[4.8 ~> 0.04%] target, or add a follow-up item inside corrective.`,script:`#>inc_2026_11_12_checkout
#:postmortem #!sre
@pipeline: ~"./pipeline.spw"
@records: ~"./records.spw#ticket"

impact = ^checkout{ %p95[412ms ~> 1840ms] %errors[0.1 ~> 4.8%] $window[19m] }
responders = {
  @oncall[triage]{rollback, feature_flag}<mitigate>,
  @db_lead[diagnostics]{connection_pool, lock_wait}<root_cause>,
  @comms[status_page]{customer_notice, merchant_eta}<trust>
}

#[episode]{
  ~[scene]{ a catalog sync deployed without jitter drained checkout read replicas }
  ![change]{ cap sync workers at 4 with exponential backoff and pool isolation }
  *[verify]{ soak test at 3x Tuesday peak holds p95 below 380ms }
}

^"timeline"{
  >>[2026-11-12 14:02] alert — checkout p95 crossed 1200ms threshold in us-east
  >>[2026-11-12 14:11] isolate — paused catalog sync workers; connection wait dropped
  >>[2026-11-12 14:21] resolve — error rate returned to 0.08% across all shards
}`},{id:`critique`,group:`Practice`,tab:`Reading circle`,file:`reading-circle.spw`,says:`Medium (16 lines). A structured peer critique or seminar format holding generous timeboxes, concrete text citations, and unanswered questions.`,try:`Add a fourth reader stance after @skeptic, or adjust turn length.`,script:`#>thursday_reading_circle
#:social #!study
@perspectives: ~"./perspectives.spw"
@headings: ~"./headings.spw"

protocol = =session[60m]{
  silent_read[10m],
  descriptive_echo[15m],
  open_questions[20m],
  maker_response[15m]
}
stances = {
  @first_reader[surface]{pacing, opening_hook}<clarity>,
  @craft_peer[structure]{transitions, evidence_links}<form>,
  @skeptic[assumption]{edge_cases, missing_voices}<rigor>
}

?["Did the group name what the draft actually does before advising fixes?"]{
  ~#expect: \`fifteen minutes of descriptive echo keeps early advice from flattening intent\`
  !probe{ "ask the maker which observation in phase two surprised them most" }
}`},{id:`negotiation`,group:`Practice`,tab:`SLA redlines`,file:`vendor-sla.spw`,says:`Long & detailed (36 lines). Multi-team SaaS procurement and contract negotiation reconciling security, legal, and product constraints into concrete redlines.`,try:`Tighten rto from 4h to 1h, or log a new round in ^"rounds".`,script:`#>vendor_sla_negotiation
#:contract #!procurement
@incident: ~"./incident.spw"
@gradient: ~"./gradient.spw"

targets = ^sla{ %uptime[99.95%] %rto[4h] %rpo[15m] %p99_webhook[250ms] }
non_negotiable = =security{
  soc2_type2,
  eu_residency,
  breach_notice[24h],
  key_rotation[90d]
}

stances = {
  @security[compliance]{audit_logs, subprocessor_notice}(pre_sign)<gate>,
  @legal[liability]{indemnity_cap, termination_notice}(msa)<redline>,
  @product[timeline]{sandbox_access, webhook_replay}(q4_launch)<value>
}

redlines = path{
  ~request[48h_breach_window ~> 24h_breach_window];
  =anchor[cap_2x_annual ~> cap_12m_fees];
  ^bundle[sso_saml, scim_provisioning]{included_at_tier}
}

^"rounds"{
  >>[2026-11-04 11:00] draft — vendor standard MSA omitted subprocessor 30d objection right
  >>[2026-11-08 15:20] revise — vendor accepted 24h breach notice and EU cluster pinning
  >>[2026-11-13 10:15] counter — legal swapped unlimited cap for 2x fees plus data escrow
}

#[episode]{
  ~[scene]{ launch slipped two weeks while security and vendor legal argued indemnity wording }
  ![change]{ separate operational security controls from liability cap using escrow trigger }
  *[verify]{ countersigned DPA plus passing sandbox webhook replay test before cutoff }
}`},{id:`charter`,group:`Practice`,tab:`Co-op charter`,file:`coop-charter.spw`,says:`Long & detailed (39 lines). Community tool-library and shared press co-op governance: sliding-scale dues, tool checkout safety, conflict repair, and audit ledger.`,try:`Adjust dues sliding range or add a seasonal maintenance task inside care.`,script:`#>eastside_tool_coop
#:civic #!commons
@gathering: ~"./potluck.spw"
@debate: ~"./debate.spw"

stewardship = ^membership{
  $dues[15..45usd]{sliding_scale, work_trade_option}
  ?badge[certified]{bandsaw, risograph, kiln}(orientation)<safety>
  =access{keycard[7..22h], buddy_rule[power_tools]}
}

roles = {
  @librarian[catalog]{barcodes, overdue_nudges, waitlist}(desk)<circulation>,
  @mechanic[shop]{blade_tension, belt_check, calibration}(bench)<safety>,
  @treasurer[ledger]{grants, rent_split, fee_waivers}(books)<solvency>,
  @mediator[care]{conflict_notes, repair_circle, boundary}(room)<trust>
}

borrow_cycle = path{
  ~reserve[7d];
  ?verify_badge;
  !checkout[log_condition];
  *use[safe_hours];
  %inspect[clean, sharp];
  !return
}

^"audit"{
  >>[2026-10-18 14:00] inspect — replaced frayed cord on orbital sander before Sunday hours
  >>[2026-11-02 19:15] policy — waived late fees during transit strike week for all members
  >>[2026-11-14 16:40] workshop — certified 9 new risograph stewards with two-color run
}

?["Do sliding-scale dues and two annual grants cover shop rent plus blades?"]{
  ~#expect: \`38 active members at 26usd median plus grant headroom keeps 3 months reserve\`
  !probe{ "reconcile October bank statements against tool replacement invoices at open meeting" }
}`},{id:`synthesis`,group:`Practice`,tab:`Field research`,file:`field-study.spw`,says:`Long & detailed (38 lines). Research synthesis turning 14 recorded sessions into uncertainty bounds, opposing mental models, and an actionable product bet.`,try:`Adjust %completion[0.64(0.12)] sample stats or add a bet inside ^"bets".`,script:`#>checkout_accessibility_study
#:research #!ux
@calibration: ~"./calibration.spw"
@incident: ~"./incident.spw"

sample = ^cohort{
  %sessions[14]{screen_reader[5], low_vision[4], keyboard_only[3], voice[2]}
  %completion[0.64(0.12)]{coupon_flow}(mobile)
  %time_on_task[148(31)s ~> 62(14)s]{after_focus_fix}
}

mental_models = {
  @newcomer[visual]{expects_inline_error_by_button}(card_form)<feedback>,
  @screen_reader[sequential]{loses_focus_when_promo_drawer_remounts}(dom)<trap>,
  @keyboard_user[rapid]{needs_skip_to_pay_above_shipping_upsells}(tab_order)<speed>
}

tensions = &friction{
  speed_upsell ~ accessibility,
  animation ~ focus_stability,
  compact_summary ^ full_line_item_clarity
}

^"bets"{
  *bet_one[inline_live_region]{announce coupon delta in aria_live instead of modal}<week>
  *bet_two[preserve_focus]{keep focus on toggle button across drawer open and close}<week>
  ~bet_three[one_page_summary]{collapse itemized taxes behind explicit disclosure}<quarter>
}

^"sessions"{
  >>[2026-11-05 10:30] observe — VoiceOver jumped to footer when discount field cleared DOM
  >>[2026-11-09 14:15] prototype — stable DOM container cut promo abandonment in 4 of 5 trials
}

?["Does fixing focus restoration raise VoiceOver completion past 0.85 without slowing sighted users?"]{
  ~#expect: \`keeping one live node lifts screen-reader pass rate and trims median checkout by 18s\`
  !probe{ "re-run the 5-task scripted benchmark with 8 assistive-tech testers on staging build" }
}`},{id:`table`,group:`Holiday`,tab:`Thanksgiving table`,file:`table.spw`,says:`Short. A Thanksgiving table: who cooks, what is labeled, and whether every guest can take a full plate.`,try:`Add a guest inside kitchen, or change seats from 8 to 10.`,script:`#>thanksgiving_table
#:social #!meal
@potluck: ~"./potluck.spw"

seats = %places[8]{table}
kitchen = {
  @ada[stove]{turkey, gravy, greens}(thursday)<heat>,
  @nio[sides]{rolls, cranberry, pie}(counter)<share>,
  @ren[labels]{gluten_free, nut_free}(board)<safety>
}
thanks = path{~arrive[15:00]; *toast[16:00]; !plates[16:20]}

?["Can every guest take a full plate from a labeled tray?"]{
  ~#expect: \`three labeled mains sit apart before the toast\`
  !probe{ "walk the board with Ren at 15:40 and read each card" }
}`},{id:`lights`,group:`Holiday`,tab:`Eight nights`,file:`lights.spw`,says:`Short. Eight nights: who lights the shamash, what is fried, and which song is new.`,try:`Change 1..8 to the night you are on, or add a fourth part inside house.`,script:`#>eight_nights
#:social #!ritual

nights = %candles[1..8]{menorah}
house = {
  @mira[window]{shamash, matches, foil}(sill)<light>,
  @joel[table]{latkes, applesauce}(kitchen)<fry>,
  @lea[songs]{maoz_tzur, one_new}(room)<voice>
}

?["Is the shamash lit before any guest adds a candle?"]{
  ~#expect: \`the helper candle burns before the first blessing\`
  !probe{ "count the flames at the window at sundown" }
}`},{id:`hearth`,group:`Holiday`,tab:`Winter hearth`,file:`hearth.spw`,says:`Short. The longest night: light, a pot, and what is offered, with a path you can still read.`,try:`Move citrus into the offer, or name the night you are keeping.`,script:`#>winter_hearth
#:social #!gathering
@table: ~"./table.spw"

night = %longest[solstice]{hearth}
room = {
  @sol[light]{candles, low_lamps}(sill)<dark>,
  @wren[food]{soup, bread, citrus}(pot)<warm>,
  @ash[gifts]{made, shared, none}(tree)<offer>
}

?["Does the room stay readable by candle once the lamps go down?"]{
  ~#expect: \`a path from door to seat stays lit, and the soup is labeled\`
  !probe{ "walk the path at dusk and read one label without a lamp" }
}`},{id:`year`,group:`Holiday`,tab:`Year turning`,file:`year.spw`,says:`Short. Two dated lines at the year: one practice to close, and one make, visit, and rest to open.`,try:`Add a third dated line inside kept, or change january to the month you mean.`,script:`#>year_threshold
#:social #!keeping

kept = ^"kept"{
  >>[2026-12-31 21:10] close — one practice this year taught the hands
  >>[2027-01-01 09:00] open — one make, one visit, one rest
}
next = ~open[january]{rest, one_make, one_visit}<year>

?["Does the kept list name one thing to carry and one to leave?"]{
  ~#expect: \`two dated lines, one close and one open\`
  !probe{ "read both lines on the first morning and keep what you can say" }
}`}]);Object.freeze({"Content-Type":`text/plain; charset=UTF-8`,"Cache-Control":`public, max-age=300`,"Access-Control-Allow-Origin":`*`,"Cross-Origin-Resource-Policy":`cross-origin`});const ni=Object.freeze([{sigil:`#>`,type:`frame`,color:`--op-frame-color`},{sigil:`#:`,type:`layer`,color:`--op-layer-color`},{sigil:`#!`,type:`action`,color:`--op-action-color`},{sigil:`#`,type:`vibration`,color:`--op-vibration-color`},{sigil:`.`,type:`ground`,color:`--op-ground-color`},{sigil:`^`,type:`integration`,color:`--op-integration-color`},{sigil:`~`,type:`potential`,color:`--op-potential-color`},{sigil:`?`,type:`wonder`,color:`--op-wonder-color`},{sigil:`@`,type:`perspective`,color:`--op-perspective-color`},{sigil:`*`,type:`value`,color:`--op-value-color`},{sigil:`&`,type:`subject`,color:`--op-subject-color`},{sigil:`=`,type:`binding`,color:`--op-binding-color`},{sigil:`$`,type:`substrate`,color:`--op-substrate-color`},{sigil:`%`,type:`normalize`,color:`--op-normalize-color`},{sigil:`!`,type:`action`,color:`--op-action-color`},{sigil:`>`,type:`concept-edge`,color:`--op-concept-edge-color`},{sigil:`<`,type:`concept`,color:`--op-concept-color`},{sigil:`(`,type:`scene`,color:`--op-scene-color`},{sigil:`[`,type:`mode`,color:`--op-mode-color`},{sigil:`{`,type:`direction`,color:`--op-direction-color`}]),ri=Object.freeze([{open:`<`,type:`concept`,color:`--op-concept-color`},{open:`(`,type:`scene`,color:`--op-scene-color`},{open:`[`,type:`mode`,color:`--op-mode-color`},{open:`{`,type:`direction`,color:`--op-direction-color`}]);Object.freeze({holdMs:420,swipeMinPx:48,swipeDominance:1.45,scrubStepPx:28,scrubDeadZonePx:6,tapSwallowMs:360}),Object.freeze({enter:1.35,keep:1.16,near:.82,up:.65,wheel:200,textStepLog2:.12}),Object.freeze([`live`,`on-lift`,`prime-then-keep`]);const ii=Object.freeze([{family:`Newsreader`,style:`normal`,weight:`200 800`,display:`swap`,unicodeRange:`U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`,file:`newsreader-latin.01817351be.woff2`,bytes:131848,sha256:`01817351be3edfc1714fe6d60ddea6a22a169a5ebd033b50c7f9495e5d9c386a`,source:`public/fonts/newsreader-latin.woff2`},{family:`JetBrains Mono`,style:`normal`,weight:`400 700`,display:`swap`,unicodeRange:`U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`,file:`jetbrains-mono-latin.2c32b9b3ee.woff2`,bytes:31340,sha256:`2c32b9b3ee358c119e210f6f5195f9bd34894d78a785ff2e95d60e718e400af4`,source:`public/fonts/jetbrains-mono-latin.woff2`}]),ai=Object.freeze([{name:`pinch-text-scale`,file:`pinch-text-scale.1c2ad61442.js`,bytes:3758,sha256:`1c2ad61442f279a1e38a54b09773f18e3f3b3487043cb1078c52ec2be0bccca6`,source:`public/js/kernel/pinch-text-scale.js`}]);function oi({dark:e=`system`}={}){let t=`:root {\n  color-scheme: ${e===`system`?`light dark`:`light`};\n  --font-family-sans: Inter, "Segoe UI", system-ui, sans-serif;
  --font-family-mono: "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  --font-family-manuscript: Charter, "Iowan Old Style", "Palatino Linotype", Palatino, Georgia, serif;
  --site-editorial-font: "Newsreader", var(--font-family-manuscript), Georgia, serif;
  --charcoal-rgb: 14, 18, 20;
  --bg: hsl(42 32% 90%);
  --bg-deep: hsl(42 26% 82%);
  --bg-field: hsl(44 34% 95%);
  --surface-matte: rgba(250, 248, 243, 0.96);
  --surface-matte-strong: rgba(255, 253, 248, 0.99);
  --ink-strong: rgba(var(--charcoal-rgb), 0.96);
  --ink: rgba(var(--charcoal-rgb), 0.92);
  --ink-soft: rgba(var(--charcoal-rgb), 0.8);
  --ink-mid: rgba(var(--charcoal-rgb), 0.68);
  --ink-muted: rgba(var(--charcoal-rgb), 0.58);
  --ink-faint: rgba(var(--charcoal-rgb), 0.42);
  --line: rgba(var(--charcoal-rgb), 0.14);
  --line-strong: rgba(0, 128, 128, 0.34);
  --line-matte: rgba(var(--charcoal-rgb), 0.09);
  --teal: hsl(180 72% 30%);
  --teal-deep: hsl(180 70% 18%);
  --op-frame-color: hsl(180 74% 28%);
  --op-layer-color: var(--ink-soft);
  --op-vibration-color: var(--op-frame-color);
  --op-probe-color: hsl(268 54% 44%);
  --op-wonder-color: var(--op-probe-color);
  --op-ref-color: hsl(214 66% 40%);
  --op-potential-color: var(--op-ref-color);
  --op-object-color: hsl(36 82% 38%);
  --op-integration-color: var(--op-object-color);
  --op-merge-color: hsl(188 42% 34%);
  --op-subject-color: var(--op-merge-color);
  --op-binding-color: hsl(24 48% 34%);
  --op-action-color: hsl(176 74% 24%);
  --op-perspective-color: var(--op-action-color);
  --op-topic-color: hsl(168 62% 30%);
  --op-concept-color: var(--op-topic-color);
  --op-surface-color: hsl(180 52% 30%);
  --op-concept-edge-color: var(--op-surface-color);
  --op-scene-color: var(--op-surface-color);
  --op-mode-color: var(--op-probe-color);
  --op-direction-color: var(--op-frame-color);
  --op-meta-color: hsl(220 34% 36%);
  --op-substrate-color: var(--op-meta-color);
  --op-stream-color: hsl(160 44% 32%);
  --op-value-color: var(--op-stream-color);
  --op-baseline-color: hsl(42 18% 30%);
  --op-ground-color: var(--op-baseline-color);
  --op-normalize-color: hsl(95 28% 34%);\n  --fg: var(--ink);
  --muted: var(--ink-mid);
  --edge: var(--ink-faint);
  --surface: var(--surface-matte);
  --field: var(--surface-matte-strong);
  --accent: color-mix(in oklab, var(--teal) 68%, var(--ink) 32%);
  --accent-soft: color-mix(in srgb, var(--accent) 9%, transparent);
  --warn: var(--op-binding-color);
  --font: var(--font-family-sans);
  --mono: var(--font-family-mono);
  --manuscript: var(--site-editorial-font);\n}`;return e===`system`?`${t}\n@media (prefers-color-scheme: dark) {\n:root {\n  --bg: hsl(218 20% 8.5%);
  --bg-deep: hsl(220 24% 6%);
  --bg-field: hsl(216 16% 12%);
  --surface-matte: rgba(26, 33, 39, 0.97);
  --surface-matte-strong: rgba(33, 41, 48, 0.99);
  --ink-strong: rgba(236, 241, 238, 0.96);
  --ink: rgba(228, 235, 232, 0.92);
  --ink-soft: rgba(214, 224, 220, 0.90);
  --ink-mid: rgba(214, 224, 220, 0.80);
  --ink-muted: rgba(202, 214, 210, 0.72);
  --ink-faint: rgba(202, 214, 210, 0.62);
  --line: rgba(228, 235, 232, 0.14);
  --line-strong: rgba(96, 210, 210, 0.34);
  --line-matte: rgba(228, 235, 232, 0.09);
  --teal: hsl(180 58% 58%);
  --teal-deep: hsl(180 52% 42%);
  --op-frame-color: hsl(180 62% 62%);
  --op-layer-color: var(--ink-soft);
  --op-probe-color: hsl(268 48% 72%);
  --op-ref-color: hsl(214 58% 68%);
  --op-object-color: hsl(36 70% 64%);
  --op-merge-color: hsl(188 42% 64%);
  --op-binding-color: hsl(24 48% 66%);
  --op-action-color: hsl(176 58% 58%);
  --op-topic-color: hsl(168 52% 62%);
  --op-surface-color: hsl(180 48% 62%);
  --op-meta-color: hsl(220 38% 72%);
  --op-stream-color: hsl(160 42% 62%);
  --op-baseline-color: hsl(42 24% 68%);
  --op-normalize-color: hsl(95 30% 66%);\n}\n}`:t}function si(e=`/fonts/`){return ii.map(t=>`@font-face { font-family: "${t.family}"; font-style: ${t.style}; font-weight: ${t.weight}; font-display: ${t.display}; src: url("${e}${t.file}") format("woff2"); unicode-range: ${t.unicodeRange}; }`).join(`
`)}function ci(e=`/fonts/`){return ii.map(t=>`<link rel="preload" href="${e}${t.file}" as="font" type="font/woff2" crossorigin>`).join(`
  `)}const li=`/fonts/`;new Set(ii.map(e=>e.file)),new Set(ai.map(e=>e.file));const ui=Object.freeze({size:Object.freeze([`70`,`80`,`90`,`100`,`110`,`120`]),wrap:Object.freeze([`on`,`off`]),colors:Object.freeze([`marks`,`plain`]),spacing:Object.freeze([`compact`,`regular`,`roomy`])}),di=Object.freeze({size:`100`,wrap:`on`,colors:`marks`,spacing:`regular`});function fi(e,t,n){try{let r=JSON.parse(localStorage.getItem(e)||`{}`)||{};for(let[e,i]of Object.entries(t)){let t=r[e];i.includes(t)&&t!==n[e]&&document.documentElement.setAttribute(`data-display-${e}`,t)}}catch{}}const pi=`<script>(${fi.toString()})(${JSON.stringify(`spw.quest.display/1`)}, ${JSON.stringify(ui)}, ${JSON.stringify(di)});<\/script>`;function mi(){let e=(e,t,n)=>`<button type="button" data-display-set="${e}" data-value="${t}" aria-pressed="${di[e]===t}">${n}</button>`;return{toggle:`<button type="button" data-display-toggle aria-expanded="false" aria-controls="display-menu" hidden>Display</button>`,panel:`<div class="display-menu" id="display-menu" data-display-menu role="group" aria-label="Display" hidden>
        <div class="display-row"><span class="display-label">Text</span><button type="button" data-display-step="-1" aria-label="Smaller text">A−</button><output data-display-size>100%</output><button type="button" data-display-step="1" aria-label="Larger text">A+</button></div>
        <div class="display-row"><span class="display-label">Lines</span>${e(`wrap`,`on`,`Wrap`)}${e(`wrap`,`off`,`Scroll`)}</div>
        <div class="display-row"><span class="display-label">Marks</span>${e(`colors`,`marks`,`In color`)}${e(`colors`,`plain`,`Plain`)}</div>
        <div class="display-row"><span class="display-label">Spacing</span>${e(`spacing`,`compact`,`Compact`)}${e(`spacing`,`regular`,`Regular`)}${e(`spacing`,`roomy`,`Roomy`)}</div>
        <p class="display-hint" data-display-pinch hidden>Pinch to resize the text.</p>
      </div>`}}const hi=`${ui.size.filter(e=>e!==di.size).map(e=>`html[data-display-size="${e}"] { font-size: ${e}%; }`).join(`
    `)}
    html[data-display-wrap="off"] .editor { overflow-x: auto; grid-template-columns: minmax(max-content, 1fr); }
    html[data-display-wrap="off"] .editor > :is(.paint, textarea) { width: auto; min-width: 100%; white-space: pre; overflow-wrap: normal; }
    html[data-display-colors="plain"] .editor .paint [data-t] { color: inherit; }
    html[data-display-spacing="compact"] .editor > :is(.paint, textarea) { line-height: 1.4; }
    html[data-display-spacing="roomy"] .editor > :is(.paint, textarea) { line-height: 1.95; }
    .display-handle { cursor: pointer; }
    .display-menu { display: grid; gap: .35rem; padding: .6rem 1rem .7rem; border-bottom: 1px solid var(--line); background: var(--surface); font-size: .88rem; }
    .display-row { display: flex; flex-wrap: wrap; align-items: center; gap: .25rem; }
    .display-label { min-width: 4.6rem; color: var(--muted); font: 600 .72rem/1.2 var(--font); letter-spacing: .06em; text-transform: uppercase; }
    .display-row button { min-height: 36px; margin: 0; padding: .15rem .65rem; border: 1px solid var(--line); border-radius: var(--pill); background: var(--field); color: var(--fg); font: 500 .85rem/1 var(--font); cursor: pointer; }
    .display-row button[aria-pressed="true"] { border-color: var(--accent); color: var(--accent); box-shadow: inset 0 0 0 1px var(--accent); }
    .display-row button:disabled { opacity: .45; cursor: default; }
    .display-row output { min-width: 3.4rem; color: var(--fg); font: 600 .85rem/1 var(--mono); font-variant-numeric: tabular-nums; text-align: center; }
    @media (pointer: coarse) { .display-row button { min-height: 44px; } }
    .display-hint { margin: .1rem 0 0; color: var(--muted); font-size: .82rem; }
    .display-badge { position: fixed; inset-block-end: max(1rem, env(safe-area-inset-bottom)); inset-inline-start: 50%; z-index: 10; margin: 0; padding: .35rem .8rem; border: 1px solid var(--line); border-radius: var(--pill); background: var(--field); box-shadow: var(--shadow); color: var(--fg); font: 600 .85rem/1.2 var(--mono); transform: translateX(-50%); pointer-events: none; }`,gi=Object.freeze({background:`#eee9dd`,text:`#202324`,accent:`#1b5c5d`}),_i=ci(li),vi=[...new Map([...ni,...ri.map(({type:e,color:t})=>({type:`b-${e}`,color:t}))].map(({type:e,color:t})=>[e,t])).entries()].map(([e,t])=>`[data-t="${e}"] { color: var(${t}); }`).join(`
    `),yi=`${si(li)}
    ${oi()}
    :root { --shadow: 0 1px 2px rgba(0, 0, 0, .04), 0 8px 24px -12px rgba(0, 0, 0, .12); --radius: .5rem; --pill: 999px; --storm: hsl(342 48% 46%); }
    @media (prefers-color-scheme: dark) { :root { --shadow: 0 1px 2px rgba(0, 0, 0, .3), 0 10px 28px -12px rgba(0, 0, 0, .5); --storm: hsl(342 48% 68%); } }
    body { background: var(--bg) linear-gradient(180deg, var(--bg-field), var(--bg) 46rem) no-repeat; color: var(--fg); font-family: var(--font); line-height: 1.6; }
    h1, h2, h3 { font-family: var(--manuscript); font-weight: 600; letter-spacing: -.012em; text-wrap: balance; }
    h1 { font-size: clamp(2rem, 6.4vw, 3rem); line-height: 1.06; }
    h2 { font-size: clamp(1.35rem, 3.4vw, 1.7rem); line-height: 1.15; margin: 0 0 .5rem; }
    h3 { font-size: 1.12rem; line-height: 1.25; margin: 0 0 .3rem; }
    p, li, dd { text-wrap: pretty; }
    a { color: var(--accent); text-decoration-thickness: 1px; text-underline-offset: .18em; }
    a:hover { text-decoration-thickness: 2px; }
    code, kbd, pre, .codeblock pre, .codeblock figcaption { font-family: var(--mono); }
    .chip { color: var(--accent); background: var(--field); border-color: var(--edge); }
    .codeblock, article, .panel { background: var(--field); box-shadow: var(--shadow); }
    textarea.prompt, textarea.note, select, input:not(.hp):not([type="radio"]):not([type="checkbox"]) { border-color: var(--edge); background: var(--field); }
    .tablist [role="tab"][aria-selected="true"] { background: var(--surface); }
    .skip { background: var(--surface); }
    ${vi}
    [data-t="s"] { color: var(--ink-mid); }
    [data-t="a"], [data-t="stream"] { color: var(--op-stream-color); }
    [data-t="c"] { color: var(--ink-faint); font-style: italic; }`;Object.freeze({"/icons/quest-180.png":180,"/icons/quest-192.png":192,"/icons/quest-512.png":512,"/icons/quest-mask-512.png":512}),Object.freeze({id:`/`,name:`spw.quest`,short_name:`spw.quest`,description:`Spw as a tool in your pocket: write a line and see what it reads as, keep a note, and get your walk through the guide back as Spw. Lines go to factshift.center to be laid out.`,start_url:`/`,scope:`/`,display:`standalone`,launch_handler:{client_mode:[`navigate-existing`,`auto`]},categories:[`education`,`productivity`,`utilities`],background_color:gi.background,theme_color:gi.accent,lang:`en`,icons:[{src:`/icons/quest-192.png`,sizes:`192x192`,type:`image/png`,purpose:`any`},{src:`/icons/quest-512.png`,sizes:`512x512`,type:`image/png`,purpose:`any`},{src:`/icons/quest-mask-512.png`,sizes:`512x512`,type:`image/png`,purpose:`maskable`}],shortcuts:[{name:`Your walk, in Spw`,short_name:`Walk`,url:`/#walk`,description:`The guide's rooms you have opened, written as Spw.`},{name:`Build a line`,short_name:`Build`,url:`/build`,description:`Write one line and take it apart, slot by slot.`},{name:`Learn a mark at a time`,short_name:`Learn`,url:`/learn`,description:`Seven panels, one line each.`},{name:`The shelf of lines`,short_name:`Shelf`,url:`/specimens`,description:`Lines from spwashi.com, found by slot.`}]}),Object.freeze([[`learn`,`/learn`],[`build`,`/build`],[`forms`,`/forms/`],[`parser`,`/parser/`],[`install`,`/install`]]);function bi(e){let t=new URL(e,`https://spw.quest`),n=t.pathname,r={"/":[`guide`,`example`,`about`],"/learn":[`learn`],"/read":[`learn`,`step`,`scene`],"/build":[`build`,`word`,`made`],"/specimens":[`shelf`,`q`,`asked`],"/pivot":[`pivot`,`line`,`made`],"/physics":[`physics`,`line`,`made`],"/constructs":[`constructs`],"/forms/":[`forms`],"/install":[`install`]}[n];if(!r&&n.startsWith(`/shelf/`)&&(r=[`shelf`]),!r&&n.startsWith(`/parser/`)&&(r=[`parser`]),!r)return null;let i=r[1]?t.searchParams.get(r[1]):``;!i&&n===`/build`&&(i=t.searchParams.get(`script`));let a=(String(i||``).toLowerCase().match(/[a-z][a-z0-9_]*/)||[``])[0].slice(0,24);return a?{room:r[0],detail:a,kind:r[2]}:{room:r[0]}}function xi(e,t,n){try{let r=n(location.href);if(!r)return;let i=JSON.parse(localStorage.getItem(e)||`[]`),a=Array.isArray(i)?i:[],o=a[a.length-1];if(o&&o.room===r.room&&(o.detail||``)===(r.detail||``))return;a.push({...r,day:(/* @__PURE__ */ new Date()).toISOString().slice(0,10)}),localStorage.setItem(e,JSON.stringify(a.slice(-t)))}catch{}}const Si=`<script>(${xi.toString()})(${JSON.stringify(`spw.quest.walk/1`)}, 40, ${bi.toString()});<\/script>`;Object.freeze({marks:Object.fromEntries(ni.filter(({sigil:e})=>e.length<=2&&e!==`>`&&e!==`<`).map(({sigil:e,type:t})=>[e,t])),braces:Object.fromEntries(ri.flatMap(({open:e,type:t})=>[[e,`b-${t}`],[{"<":`>`,"(":`)`,"[":`]`,"{":`}`}[e],`b-${t}`]]))}),Object.freeze({frame:`<code>#&gt;</code> names it, so it can be found again.`,perspective:`<code>@</code> sets a perspective: the context before it, the subject after it. Here, you, at the guide.`,path:`<code>^</code> lifts the rooms you passed through into one path; <code>~&gt;</code> carries each on to the next.`,weight:`<code>*</code> marks what carries weight: the room you came back to most.`,asked:`<code>?</code> opens a question you can close again: what you asked the shelf.`,made:`<code>!</code> commits a move: a line you made.`,open:`<code>~</code> keeps a path open without taking it: rooms not opened yet.`});function Ci(e,t,n){let r=[];try{if(n){let n=JSON.parse(localStorage.getItem(e)||`[]`);Array.isArray(n)&&(r=n.filter(e=>t.includes(e)))}}catch{}let i=[new URLSearchParams(location.search).get(`flags`),new URLSearchParams(location.hash.slice(1)).get(`flags`)].filter(Boolean).join(`,`).split(`,`).map(e=>e.trim()).filter(Boolean);for(let e of i)e===`none`?r=[]:e[0]===`-`?r=r.filter(t=>t!==e.slice(1)):t.includes(e)&&!r.includes(e)&&r.push(e);if(n&&i.length)try{localStorage.setItem(e,JSON.stringify(r))}catch{}r.length?document.documentElement.dataset.flags=r.join(` `):delete document.documentElement.dataset.flags}function wi(e,t,{persist:n=!0}={}){return`<script>(${Ci.toString()})(${JSON.stringify(e)}, ${JSON.stringify(t.map(e=>e.id))}, ${n});<\/script>`}function Ti(e){return e.map(e=>`html:not([data-flags~="${e.id}"]) [data-flag~="${e.id}"] { display: none !important; }`).join(`
    `)}const Ei=`spw.quest.flags/1`,Di=Object.freeze([Object.freeze({id:`hear`,name:`Hear`,says:`Under a line, the reader's spoken reading of it (potential launch, scene soft, mode beta, …): the line as a tool says it aloud.`,where:`the guide's starter lines, and the card other pages frame (a host adds #flags=hear to its address)`,since:`2026-11-28`})]),Oi=wi(Ei,Di);wi(Ei,Di,{persist:!1});const ki=Ti(Di);`${_i}${pi}${Si}${Oi}`,`${Zr[`Content-Security-Policy`].replace(`style-src 'unsafe-inline';`,`style-src 'self' 'unsafe-inline'; font-src 'self'; img-src 'self'; manifest-src 'self'; worker-src 'self';`).replace(`script-src 'unsafe-inline'`,`script-src 'self' 'unsafe-inline'`)}`;function Ai(){if(!(`serviceWorker`in navigator))return;let e=!1;navigator.serviceWorker.addEventListener(`controllerchange`,()=>{e&&location.reload()});let t=(e,t)=>{let n=document.getElementById(`shell-line`);if(n||(n=document.createElement(`p`),n.id=`shell-line`,n.className=`shell-line`,n.setAttribute(`role`,`status`),document.body.append(n)),n.textContent=e,t){let e=document.createElement(`button`);e.type=`button`,e.className=`quiet-button`,e.textContent=t.label,e.addEventListener(`click`,t.run),n.append(` `,e)}};navigator.serviceWorker.addEventListener(`message`,e=>{e.data&&e.data.type===`pin-mismatch`&&t(`The file at this address does not match the shell's pin.`)}),window.addEventListener(`offline`,()=>{t(`You are reading offline. Pages you have opened and your walk are still here.`)}),window.addEventListener(`online`,()=>{let e=document.getElementById(`shell-line`);e&&e.textContent.includes(`offline`)&&e.remove()});let n=()=>navigator.serviceWorker.register(`/sw.js`,{updateViaCache:`none`}).then(n=>{n.update().catch(()=>{});let r=()=>{n.waiting&&navigator.serviceWorker.controller&&t(`A new shell is saved.`,{label:`Reload to use it`,run:()=>{e=!0,n.waiting?.postMessage({type:`skip-waiting`})}})},i=e=>e?.addEventListener(`statechange`,()=>{e.state===`installed`&&r()});i(n.installing),n.addEventListener(`updatefound`,()=>i(n.installing)),r()}).catch(()=>{});document.readyState===`complete`?n():addEventListener(`load`,n,{once:!0})}`${Ai.toString()}`,Object.freeze([[`/specimens`,`Specimens`],[`/pivot`,`Pivot`],[`/forms/`,`Forms`],[`/physics`,`Physics`],[`/constructs`,`Constructs`]]),Object.freeze([[`/arcs/`,`Arcs`],[`/bench/`,`Bench`]]);function ji(e){return`@media (max-width: 40rem) {
      ${e} { flex-wrap: nowrap; overflow-x: auto; overscroll-behavior-x: contain; scrollbar-width: none; padding-block: 2px; padding-inline-end: 1.75rem; -webkit-mask-image: linear-gradient(to right, #000 calc(100% - 1.75rem), transparent); mask-image: linear-gradient(to right, #000 calc(100% - 1.75rem), transparent); }
      ${e.split(`,`).map(e=>`${e.trim()}::-webkit-scrollbar`).join(`, `)} { display: none; }
      ${e.split(`,`).map(e=>`${e.trim()} > *`).join(`, `)} { flex: none; }
    }`}`${(e=>{let t=2166136261;for(let n=0;n<e.length;n+=1)t^=e.charCodeAt(n),t=Math.imul(t,16777619);return(t>>>0).toString(16).padStart(8,`0`)})(`
    :root { color-scheme: dark; --bg:#0a1012; --fg:#e8eef1; --muted:#8aa0a8; --line:rgba(94,234,212,.2); --accent:#5eead4; --warn:#e7c27a; --storm:#ff8a7a; --surface:#10181b; --field:#0d1416; --radius:1rem; --pill:999px; --font:ui-sans-serif, system-ui, sans-serif; }
    * { box-sizing: border-box; }
    html { -webkit-text-size-adjust: 100%; }
    body {
      margin: 0; background: var(--bg); color: var(--fg);
      font: 1rem/1.5 var(--font);
      padding: env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left);
    }
    main { width: min(40rem, calc(100% - 1.5rem)); margin: 0 auto; padding: 1.4rem 0 3rem; }
    body.embed { background: transparent; }
    body.embed main { width: 100%; max-width: none; padding: .75rem .85rem 1rem; }
    body.embed h1 { font-size: 1.15rem; margin: 0 0 .3rem; }
    body.embed article { margin: .3rem 0; padding: .8rem; }
    body.embed footer, body.embed .kicker { display: none; }
    h1 { font-size: clamp(1.7rem, 5vw, 2.5rem); letter-spacing: -.04em; line-height: 1.05; margin: .15rem 0 .7rem; }
    h2 { font-size: 1.05rem; margin: 0 0 .6rem; }
    a { color: var(--accent); }
    .kicker, footer, .note { color: var(--muted); font-size: .9rem; }
    .weather { font-size: clamp(2.4rem, 8vw, 4rem); letter-spacing: -.05em; line-height: .95; margin: .2rem 0 .4rem; }
    .weather[data-weather="haze"] { color: var(--warn); }
    .weather[data-weather="storm"] { color: var(--storm); }
    .score { list-style: none; padding: 0; margin: 1rem 0 0; }
    .score li { display: flex; justify-content: space-between; gap: 1rem; border-top: 1px solid var(--line); padding: .55rem 0; font-variant-numeric: tabular-nums; }
    .chip { display: inline-block; margin: .15rem .35rem .15rem 0; padding: .35rem .7rem; border: 1px solid var(--line); border-radius: 999px; text-decoration: none; min-height: 44px; line-height: 1.7; }
    article { border: 1px solid var(--line); border-radius: var(--radius); padding: 1.1rem 1.15rem; background: var(--surface); margin: 1.2rem 0; }
    code { font-family: ui-monospace, SFMono-Regular, monospace; font-size: .86em; overflow-wrap: anywhere; }
    label { display: block; color: var(--muted); font-size: .88rem; margin: 0 0 .35rem; }
    textarea.prompt, textarea.note, select, input:not(.hp):not([type="radio"]):not([type="checkbox"]) {
      width: 100%;
      max-width: 100%;
      min-height: 44px;
      padding: .75rem .8rem;
      border: 1px solid var(--line);
      border-radius: calc(var(--radius) * .8);
      background: var(--field);
      color: var(--fg);
      font: 1rem/1.45 var(--font);
    }
    fieldset { border: 1px solid var(--line); border-radius: 1rem; margin: 0 0 1rem; padding: .8rem 1rem 1rem; }
    fieldset legend { color: var(--muted); padding: 0 .3rem; }
    fieldset label { display: flex; align-items: center; gap: .6rem; min-height: 44px; margin: 0; color: var(--fg); }
    .codeblock { margin: 1rem 0 1.2rem; border: 1px solid var(--line); border-radius: calc(var(--radius) * .9); background: var(--field); overflow: hidden; }
    .actions { display: flex; flex-wrap: wrap; gap: .5rem; }
    .actions button { flex: 1 1 9rem; margin-top: .6rem; }
    .codeblock figcaption { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: .6rem; min-height: 44px; padding: .25rem .4rem .25rem .85rem; border-bottom: 1px solid var(--line); color: var(--muted); font: .82rem/1.3 ui-monospace, SFMono-Regular, monospace; }
    .codeblock figcaption a { color: var(--muted); }
    .codeblock pre { margin: 0; padding: .85rem 1rem 1rem; overflow-x: auto; white-space: pre; font: .84rem/1.6 ui-monospace, SFMono-Regular, monospace; }
    .codeblock button { margin: 0; min-height: 44px; padding: .35rem .85rem; }
    textarea.prompt {
      min-height: 14rem;
      font: .82rem/1.45 ui-monospace, SFMono-Regular, monospace;
      resize: vertical;
    }
    textarea.note { min-height: 8rem; resize: vertical; }
    .hp { position: absolute; left: -9999px; }
    button {
      appearance: none; margin-top: 1rem; min-height: 44px; padding: .55rem 1.1rem;
      border-radius: var(--pill); border: 1px solid var(--accent); background: transparent; color: var(--accent);
      font: inherit; cursor: pointer;
    }
    .command { display: flex; flex-wrap: wrap; align-items: center; gap: .6rem; margin: 0; }
    .command code { font-size: 1rem; padding: .65rem .8rem; border: 1px solid var(--line); border-radius: .8rem; background: var(--field); }
    button.quiet { margin-top: 0; }
    ol { padding-left: 1.2rem; }
    ol li { margin: .35rem 0; }
    button:focus-visible, a:focus-visible, summary:focus-visible, input:focus-visible, textarea:focus-visible, select:focus-visible, [tabindex="-1"]:focus-visible { outline: 2px solid var(--accent); outline-offset: 3px; }
    [hidden] { display: none !important; }
    .sr-only { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; border: 0; }
    .skip { position: absolute; left: .75rem; top: -4rem; z-index: 2; padding: .6rem 1rem; border-radius: var(--pill); background: var(--bg); border: 1px solid var(--accent); }
    .skip:focus { top: calc(.75rem + env(safe-area-inset-top)); }
    main:focus { outline: none; }
    .js .no-js-only { display: none; }
    .panel { margin: 1.2rem 0; padding: 1rem 1.1rem 1.1rem; border: 1px solid var(--line); border-radius: var(--radius); background: var(--surface); }
    .panel > label:not(:first-child), .panel > .hint + label { margin-top: 1rem; }
    .hint { margin: -.15rem 0 .5rem; color: var(--muted); font-size: .88rem; }
    .error { margin: 0 0 .5rem; color: var(--storm); font-size: .92rem; font-weight: 600; }
    [aria-invalid="true"] { border-color: var(--storm) !important; }
    .error-summary { margin: 1rem 0; padding: .8rem 1rem; border: 2px solid var(--storm); border-radius: var(--radius); }
    .error-summary p { margin: 0 0 .3rem; font-weight: 600; }
    .error-summary ul { margin: 0; padding-left: 1.2rem; }
    .error-summary a { color: var(--fg); }
    .count { margin: .35rem 0 0; color: var(--muted); font-size: .85rem; font-variant-numeric: tabular-nums; }
    .count[data-state="short"], .count[data-state="long"] { color: var(--warn); }
    .choices, fieldset:has(> .choice) { display: grid; gap: .5rem; grid-template-columns: repeat(auto-fit, minmax(min(100%, 15rem), 1fr)); }
    fieldset:has(> .choice) legend { grid-column: 1 / -1; }
    fieldset label.choice { display: grid; grid-template-columns: auto 1fr; align-items: start; gap: .6rem; min-height: 44px; margin: 0; padding: .6rem .75rem; border: 1px solid var(--line); border-radius: calc(var(--radius) * .8); background: var(--field); cursor: pointer; }
    label.choice input { margin: .2rem 0 0; width: 1.1rem; height: 1.1rem; accent-color: var(--accent); }
    label.choice > span { display: grid; gap: .1rem; }
    label.choice strong { color: var(--fg); font-weight: 600; }
    label.choice span span { color: var(--muted); font-size: .86rem; line-height: 1.35; }
    label.choice:has(input:checked) { border-color: var(--accent); box-shadow: inset 0 0 0 1px var(--accent); }
    label.choice:has(input:focus-visible) { outline: 2px solid var(--accent); outline-offset: 2px; }
    label.choice.compact span span { display: none; }
    button.secondary { border-color: var(--line); color: var(--fg); }
    button[aria-busy="true"] { opacity: .7; cursor: progress; }
    .preview { padding: 1rem; border: 1px dashed var(--line); border-radius: var(--radius); }
    .preview iframe { display: block; }
    .problems { margin: .5rem 0 0; padding-left: 1.2rem; color: var(--warn); }
    .card-from { color: var(--muted); margin: -.4rem 0 1rem; }
    .tabs { margin: 1.2rem 0; }
    .tablist { display: none; }
    .tabs-ready .tablist { display: flex; flex-wrap: wrap; gap: .25rem; border-bottom: 1px solid var(--line); }
    .tablist [role="tab"] { margin: 0 0 -1px; min-height: 44px; padding: .5rem 1rem; border: 1px solid transparent; border-bottom: 0; border-radius: calc(var(--radius) * .7) calc(var(--radius) * .7) 0 0; background: transparent; color: var(--muted); }
    .tablist [role="tab"]:hover { color: var(--fg); }
    .tablist [role="tab"][aria-selected="true"] { border-color: var(--line); background: var(--bg); color: var(--fg); font-weight: 600; box-shadow: inset 0 2px 0 var(--accent); }
    .tabpanel { padding: .9rem 0 0; }
    .tabpanel + .tabpanel { margin-top: 1.4rem; }
    .tabs-ready .tabpanel + .tabpanel { margin-top: 0; }
    .tabpanel:focus-visible { outline: 2px solid var(--accent); outline-offset: 4px; }
    .tabpanel .note { margin: 0 0 .6rem; }
    label.check { display: flex; align-items: center; gap: .55rem; min-height: 44px; margin: 0; color: var(--fg); font-size: .95rem; cursor: pointer; }
    label.check input { width: 1.1rem; height: 1.1rem; accent-color: var(--accent); }
    .send-to { margin: 1.6rem 0 1rem; padding-top: 1rem; border-top: 1px solid var(--line); }
    .send-to h2 { margin: 0 0 .4rem; }
    .send-to .actions .door { margin-top: .6rem; }
    details { margin: .8rem 0; }
    summary { min-height: 44px; display: flex; align-items: center; cursor: pointer; color: var(--accent); }
    .fields { display: grid; grid-template-columns: minmax(7rem, max-content) 1fr; gap: .5rem 1rem; margin: .6rem 0 0; }
    .fields dt { margin: 0; }
    .fields dd { margin: 0; color: var(--muted); }
    @media (max-width: 40rem) { .fields { grid-template-columns: 1fr; } .fields dd { margin-bottom: .4rem; } }
    .lede { font-size: 1.12rem; line-height: 1.45; margin: 0 0 1rem; }
    .visit { margin: .15rem 0 .8rem; }
    .visit a { display: inline-flex; align-items: center; min-height: 44px; }
    .steps { list-style: none; counter-reset: step; padding: 0; margin: 1.4rem 0 .8rem; display: grid; gap: .7rem; }
    .steps li { counter-increment: step; display: grid; grid-template-columns: 2rem 1fr; gap: .2rem .6rem; margin: 0; }
    .steps li::before { content: counter(step); grid-row: span 2; display: grid; place-items: center; width: 2rem; height: 2rem; border: 1px solid var(--line); border-radius: 50%; color: var(--accent); font-variant-numeric: tabular-nums; }
    .steps strong { display: block; }
    .doors { list-style: none; padding: 0; margin: .8rem 0 0; display: grid; gap: .5rem; grid-template-columns: repeat(auto-fit, minmax(min(100%, 15rem), 1fr)); }
    .doors li { margin: 0; }
    .door { display: flex; flex-direction: column; justify-content: center; gap: .1rem; min-height: 44px; height: 100%; padding: .6rem .9rem; border: 1px solid var(--line); border-radius: .9rem; text-decoration: none; color: var(--fg); background: var(--field); }
    .door strong { color: var(--accent); font-weight: 600; }
    .door span { color: var(--muted); font-size: .9rem; }
    .door:hover { border-color: var(--accent); }
    .door[aria-current="page"] { border-color: var(--accent); background: rgba(94,234,212,.08); }
    .actions .door { flex: 1 1 9rem; margin-top: .6rem; }
    .card { position: relative; margin: 1.2rem 0; padding: 1.6rem 1.5rem 1.3rem; border: 1px solid var(--accent); border-radius: calc(var(--radius) * 1.2); background: radial-gradient(circle at 90% 5%, color-mix(in srgb, var(--accent) 15%, transparent), transparent 48%), linear-gradient(160deg, var(--surface), var(--field) 60%); box-shadow: 0 16px 45px color-mix(in srgb, var(--accent) 12%, transparent); overflow: hidden; }
    .card.sample { transform: rotate(-1deg); }
    @media (prefers-reduced-motion: reduce) { .card.sample { transform: none; } }
    .card header { display: grid; gap: .45rem; padding-right: 7rem; }
    .card footer { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: baseline; gap: .4rem 1rem; }
    .card-kind { color: var(--accent); text-transform: uppercase; letter-spacing: .12em; font-size: .78rem; }
    .card-site { font-size: clamp(1.3rem, 4.5vw, 1.8rem); font-weight: 650; letter-spacing: -.03em; overflow-wrap: anywhere; }
    .card-count { margin: 1rem 0 1.1rem; color: var(--fg); line-height: 1.45; }
    .card-prompt { color: var(--muted); font-style: italic; margin: .5rem 0 0; }
    .card-note { margin: 1rem 0 1.1rem; padding: 0 0 0 1rem; border-left: 2px solid var(--accent); font-size: 1.12rem; line-height: 1.5; white-space: pre-wrap; overflow-wrap: anywhere; }
    .card footer { padding-top: .8rem; border-top: 1px solid var(--line); color: var(--muted); font: .82rem/1.3 ui-monospace, SFMono-Regular, monospace; }
    .card-address { color: var(--fg); }
    .card-expression { color: var(--muted); font: .78rem/1.3 ui-monospace, SFMono-Regular, monospace; overflow-wrap: anywhere; }
    .card-expression:empty, .card-expression[hidden] { display: none; }
    .card-stamp:empty { display: none; }
    /* The write form: the type first. Choosing it reveals what will be kept. */
    fieldset.chips { border: 0; margin: 1rem 0 0; padding: 0; }
    fieldset.chips legend { padding: 0; margin: 0 0 .4rem; font-size: .88rem; }
    .chips .row { display: flex; flex-wrap: wrap; gap: .45rem; }
    label.chip { position: relative; display: inline-flex; align-items: center; min-height: 44px; margin: 0; padding: .4rem 1rem; border: 1px solid var(--line); border-radius: 999px; background: var(--field); color: var(--fg); font-size: .95rem; cursor: pointer; }
    label.chip input { position: absolute; opacity: 0; width: 1px; height: 1px; margin: 0; }
    label.chip:has(input:checked) { border-color: var(--accent); color: var(--accent); box-shadow: inset 0 0 0 1px var(--accent); }
    label.chip:has(input:focus-visible) { outline: 2px solid var(--accent); outline-offset: 2px; }
    .page { margin: 1rem 0 0; }
    .page summary, .page-known { color: var(--muted); font-size: .9rem; }
    .page-known { margin: 0; }
    .page-known strong { color: var(--fg); font-weight: 600; }
    .page details { margin: 0; }
    .page fieldset { margin-top: .6rem; }
    .write .threads, .write .asks, .write .stance { display: none; }
    /* "What is it": one group, captioned rows. */
    fieldset.what { margin: 0; }
    .write .what-row { margin: 0 0 .9rem; }
    .write .row-caption { margin: 0 0 .4rem; color: var(--muted); font-size: .88rem; }
    .write .clear-row { margin: -.3rem 0 0; }
    .write .clear-what { min-height: 36px; margin: 0; padding: .2rem .7rem; border-color: transparent; color: var(--muted); font-size: .86rem; }
    .write .clear-what:hover { color: var(--fg); border-color: var(--line); }
    .write fieldset.chips legend .hint, .write label .hint, .write summary .hint { margin: 0 0 0 .4rem; font-size: .82rem; }
    /* The form is the card: the question above it, the note written on it, the header following the choices. */
    .write .question { display: block; margin: 1.3rem 0 .4rem; color: var(--fg); font-size: 1.05rem; font-weight: 600; }
    .card.live { margin: 0 0 .4rem; border-style: dashed; box-shadow: none; transition: border-color 180ms ease, box-shadow 220ms ease, transform 220ms ease; }
    .card.live[data-filled="true"],
    .write:has(input[name="what"]:checked) .card.live,
    .card.live:has(.card-write:not(:placeholder-shown)) { border-style: solid; box-shadow: 0 14px 34px color-mix(in srgb, var(--accent) 14%, transparent); }
    .card.live:focus-within { box-shadow: 0 0 0 2px var(--accent), 0 14px 34px color-mix(in srgb, var(--accent) 14%, transparent); }
    .card.live header { padding-right: 0; }
    .card.live [data-live][data-settle] { animation: af-settle 240ms ease-out; }
    @keyframes af-settle { from { opacity: .35; transform: translateY(-3px); } to { opacity: 1; transform: none; } }
    .write .card.live textarea.card-write { display: block; width: 100%; min-height: 5.5rem; margin: 1rem 0 .9rem; padding: .1rem 0 .1rem 1rem; border: 0; border-left: 2px solid var(--accent); border-radius: 0; background: transparent; color: var(--fg); font: 1.12rem/1.5 var(--font); resize: vertical; }
    .write .card.live textarea.card-write:focus { outline: none; }
    .write .card.live textarea.card-write::placeholder { color: color-mix(in srgb, var(--muted) 80%, transparent); font-style: italic; }
    .write .card-from-line { margin: -.3rem 0 .9rem; color: var(--muted); }
    .write .card-from-line input[type="text"] { width: min(100%, 16rem); min-height: 40px; padding: .2rem .15rem; border: 0; border-bottom: 1px dashed var(--line); border-radius: 0; background: transparent; color: var(--fg); font: inherit; }
    .write .card-from-line input[type="text"]:focus { outline: none; border-bottom: 1px solid var(--accent); }
    .write .send { display: flex; flex-wrap: wrap; align-items: center; gap: .6rem 1rem; margin: 1.3rem 0 0; }
    .write .send button { margin: 0; min-width: 12rem; background: var(--accent); color: var(--bg); font-weight: 650; }
    .write .courtesy { color: var(--muted); font-size: .88rem; }
    .write .send button.secondary { margin: 0; }
    /* Send is always within reach: the row rides the bottom of the screen while the form scrolls. */
    body.quiet .write .send { position: sticky; bottom: 0; z-index: 3; margin: 1.3rem -.75rem 0; padding: .7rem .75rem calc(.7rem + env(safe-area-inset-bottom)); border-top: 1px solid color-mix(in srgb, var(--line) 70%, transparent); background: color-mix(in srgb, var(--bg) 84%, transparent); -webkit-backdrop-filter: blur(10px); backdrop-filter: blur(10px); }
    /* The write page's top gets out of the way: a smaller title, the site link on the kicker line, the subject on one line. */
    body.quiet .write-title { font-size: clamp(1.45rem, 4.2vw, 2rem); margin-bottom: .4rem; }
    .write .about-line { display: flex; flex-wrap: wrap; align-items: baseline; gap: .1rem .5rem; }
    .write .about-line details[open] { flex-basis: 100%; }
    .write .about-line summary { display: inline-flex; min-height: 36px; }

    /* ─── autonomous.feedback finish: a quiet room with one lit object in it ─── */
    body.quiet { background:
      radial-gradient(52rem 34rem at 88% -12%, color-mix(in srgb, var(--accent) 13%, transparent), transparent 62%),
      radial-gradient(44rem 30rem at -12% 108%, color-mix(in srgb, var(--accent) 8%, transparent), transparent 62%),
      var(--bg); background-attachment: fixed; }
    body.quiet::before { content: ""; position: fixed; inset: 0; z-index: -1; pointer-events: none; opacity: .045;
      background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E"); }
    /* Inside someone's page the frame stays transparent: their room, not ours. */
    body.quiet.embed { background: transparent; }
    body.quiet.embed::before { display: none; }
    body.quiet h1 { letter-spacing: -.045em; }
    /* The card as an object: paper with depth, a kind worn as a small seal, a sheet stack once it has something to say. */
    body.quiet .card { background:
      radial-gradient(28rem 18rem at var(--mx, 85%) var(--my, 0%), color-mix(in srgb, #fff 7%, transparent), transparent 60%),
      linear-gradient(165deg, color-mix(in srgb, var(--surface) 92%, #fff 8%), var(--field) 70%);
      box-shadow: inset 0 1px 0 color-mix(in srgb, #fff 10%, transparent), 0 24px 48px -28px color-mix(in srgb, var(--accent) 45%, transparent); }
    body.quiet .card-kind { justify-self: start; padding: .18rem .6rem; border: 1px solid color-mix(in srgb, var(--accent) 45%, transparent); border-radius: 999px; background: color-mix(in srgb, var(--accent) 9%, transparent); font-size: .72rem; }
    /* Tilt only while the pointer is on it, so text at rest stays crisp (a standing 3D layer softens it). */
    body.quiet .card.live { transition: border-color 180ms ease, box-shadow 220ms ease, transform 260ms cubic-bezier(.2, .8, .3, 1); }
    body.quiet .card.live[data-tilt] { transform: perspective(1100px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg)); }
    body.quiet .card.live[data-filled="true"],
    body.quiet .write:has(input[name="what"]:checked) .card.live,
    body.quiet .card.live:has(.card-write:not(:placeholder-shown)) {
      box-shadow: inset 0 1px 0 color-mix(in srgb, #fff 10%, transparent),
        7px 7px 0 -1px var(--bg), 7px 7px 0 0 color-mix(in srgb, var(--accent) 30%, transparent),
        14px 14px 0 -1px var(--bg), 14px 14px 0 0 color-mix(in srgb, var(--accent) 16%, transparent),
        0 30px 60px -30px color-mix(in srgb, var(--accent) 55%, transparent); }
    body.quiet .card.live:focus-within { box-shadow: 0 0 0 2px var(--accent), 0 30px 60px -30px color-mix(in srgb, var(--accent) 55%, transparent); }
    /* Chips press like keys. */
    body.quiet label.chip { transition: border-color 140ms ease, background-color 140ms ease, color 140ms ease, transform 120ms ease; }
    body.quiet label.chip:hover { border-color: color-mix(in srgb, var(--accent) 55%, var(--line)); transform: translateY(-1px); }
    body.quiet label.chip:active { transform: translateY(0) scale(.97); }
    body.quiet label.chip:has(input:checked) { background: color-mix(in srgb, var(--accent) 14%, var(--field)); }
    body.quiet label.chip:has(input:checked) span::before { content: "✓ " / ""; }
    /* One lit action. */
    body.quiet .write .send button { position: relative; overflow: hidden; padding-inline: 1.4rem; border: 0;
      background: linear-gradient(135deg, var(--accent), color-mix(in srgb, var(--accent) 70%, var(--fg))); box-shadow: 0 10px 24px -12px var(--accent);
      transition: transform 140ms ease, box-shadow 200ms ease; }
    body.quiet .write .send button::after { content: " →"; }
    body.quiet .write .send button.secondary { border: 1px solid var(--line); background: transparent; color: var(--fg); font-weight: 500; box-shadow: none; }
    body.quiet .write .send button.secondary::after { content: none; }
    .write #subjects { margin-bottom: .9rem; }
    body.quiet .write .send button:hover { transform: translateY(-1px); box-shadow: 0 14px 30px -12px var(--accent); }
    body.quiet .write .send button:active { transform: translateY(0) scale(.98); }
    /* A stance reads as a reply. */
    body.quiet .write .stance { position: relative; margin-top: .9rem; border-left: 0; border-radius: calc(var(--radius) * .7); background: color-mix(in srgb, var(--accent) 8%, var(--field)); }
    body.quiet .write .stance::before { content: ""; position: absolute; top: -7px; left: 1.4rem; width: 14px; height: 14px; background: inherit; transform: rotate(45deg); }
    /* For owners: the whole setup is one line. */
    .snippet-line { margin: .8rem 0; }
    .snippet-line pre { white-space: pre-wrap; overflow-wrap: anywhere; }
    @media (prefers-reduced-motion: reduce) {
      body.quiet .card.live { transform: none; }
      body.quiet label.chip, body.quiet .write .send button { transition: none; }
    }
    /* The homepage's first card: type the site right where its name goes. */
    .begin .card.live header { gap: .3rem; }
    .write .card-site-input { width: 100%; min-height: 48px; margin: 0; padding: 0; border: 0; border-bottom: 1px dashed var(--line); border-radius: 0; background: transparent; color: var(--fg); font-size: clamp(1.3rem, 4.5vw, 1.8rem); font-weight: 650; letter-spacing: -.03em; }
    .write input.card-site-input:not(.hp) { padding: 0; border: 0; border-bottom: 1px dashed var(--line); border-radius: 0; background: transparent; font-size: clamp(1.3rem, 4.5vw, 1.8rem); }
    .write input.card-site-input:focus { outline: none; border-bottom-color: var(--accent); }
    .card-body-hint { margin: 1rem 0 1.1rem; padding-left: 1rem; border-left: 2px solid var(--accent); color: var(--muted); font-size: 1.12rem; font-style: italic; }
    .try { margin: .8rem 0 2.2rem; color: var(--muted); }
    .owners { margin-top: 2rem; padding-top: 1.2rem; border-top: 1px solid var(--line); }
    @media (prefers-reduced-motion: reduce) { .card.live, .card.live [data-live][data-settle] { transition: none; animation: none; } }
    .about-line { margin: 0 0 1rem; }
    .about-line p { margin: 0; color: var(--muted); }
    .about-line p strong { color: var(--fg); font-weight: 600; }
    .about-line details { margin: 0; }
    .about-line summary { min-height: 36px; font-size: .9rem; }
    .write .stance { margin: .6rem 0 0; padding: .7rem .9rem; border-left: 2px solid var(--accent); background: var(--field); border-radius: 0 calc(var(--radius) * .6) calc(var(--radius) * .6) 0; font-size: .95rem; }
    .write .stance .hint { margin: .3rem 0 0; }
    .write details.asks { margin: 1rem 0 0; }
    .write details.asks summary { color: var(--accent); }
    .write details.asks label { margin-top: .7rem; }
    .write textarea.ask { min-height: 4.5rem; }
    .card-subject { color: var(--muted); font-size: .92rem; }
    .card-asks { margin: -.4rem 0 1rem; padding-left: 1rem; border-left: 2px solid var(--line); }
    .card-asks dt { color: var(--muted); font-size: .88rem; margin-top: .6rem; }
    .card-asks dd { margin: .15rem 0 0; white-space: pre-wrap; }
    .owner-thanks { margin: .2rem 0 .8rem; padding: .7rem .9rem; border-left: 2px solid var(--accent); background: var(--surface); border-radius: 0 calc(var(--radius) * .6) calc(var(--radius) * .6) 0; }
    .stance-reply { margin: 1.2rem 0; padding: 1rem 1.1rem; border: 1px solid var(--line); border-radius: var(--radius); background: var(--surface); }
    .stance-reply blockquote { margin: .6rem 0; padding-left: 1rem; border-left: 2px solid var(--accent); }
    .inbox { list-style: none; margin: 0; padding: 0; }
    .inbox .fresh-mark { margin: 0 0 -.6rem; color: var(--accent); font-size: .8rem; letter-spacing: .08em; text-transform: uppercase; }
    .digest { list-style: none; margin: .4rem 0 .8rem; padding: 0; }
    .digest li { display: flex; flex-wrap: wrap; align-items: baseline; gap: .15rem .5rem; padding: .45rem 0; border-bottom: 1px solid var(--line); }
    .digest .n { margin-left: auto; font-variant-numeric: tabular-nums; font-weight: 600; }
    .digest .hint { flex-basis: 100%; margin: 0; }
    .map-hint { margin: .3rem 0; }
    .panel.due { border-color: var(--warn); }
    .inbox > li { margin: 0 0 1.4rem; }
    .inbox .card { margin-bottom: .5rem; }
    .inbox .card.sample { transform: none; }
    .inbox .hint { margin: 0 0 .3rem; }
    .table-scroll { overflow-x: auto; margin: .6rem 0 1.2rem; }
    .tally { width: 100%; border-collapse: collapse; font-size: .92rem; }
    .tally th, .tally td { padding: .45rem .6rem; border-bottom: 1px solid var(--line); text-align: left; }
    .tally th { color: var(--muted); font-weight: 600; }
    .tally .num { text-align: right; font-variant-numeric: tabular-nums; }
    .card-stamp { position: absolute; top: 1rem; right: 1rem; margin: 0; padding: .2rem .6rem; border: 2px solid var(--warn); border-radius: .4rem; color: var(--warn); font: 700 .78rem/1.3 ui-monospace, SFMono-Regular, monospace; letter-spacing: .08em; text-transform: uppercase; transform: rotate(-7deg); opacity: 0; }
    .card[data-sent="true"] .card-stamp { opacity: 1; }
    /* A note that reached its inbox lands stamped. */
    .card[data-kept="true"] .card-stamp { opacity: 1; border-color: var(--accent); color: var(--accent); }
    @media (prefers-reduced-motion: no-preference) {
      .card[data-kept="true"] .card-stamp { animation: af-stamp 420ms cubic-bezier(.2, .9, .3, 1.25) 260ms both; }
      @keyframes af-stamp { from { opacity: 0; transform: rotate(-7deg) scale(1.9); } to { opacity: 1; transform: rotate(-7deg) scale(1); } }
    }
    .door strong { overflow-wrap: anywhere; }
    @media (prefers-reduced-motion: no-preference) { .card-stamp { transition: opacity .25s ease-out; } }
    .share { align-items: stretch; }
    .share .door, .actions .door { height: auto; }
    button.door { flex: 1 1 9rem; align-items: flex-start; margin-top: .6rem; font: inherit; text-align: left; cursor: pointer; }
    footer { margin-top: 2.5rem; padding-top: 1rem; border-top: 1px solid var(--line); }
    @media (max-width: 40rem) {
      main { padding-inline: max(.85rem, env(safe-area-inset-left)); padding-right: max(.85rem, env(safe-area-inset-right)); }
      h1 { font-size: 1.55rem; }
      .weather { font-size: 2.2rem; }
      .codeblock pre { font-size: .78rem; }
      fieldset { padding: .6rem .7rem .7rem; }
      .actions { display: grid; grid-template-columns: 1fr; }
      .actions > *, .actions button, .actions a { width: 100%; min-height: 44px; }
      .score li { flex-wrap: wrap; }
    }
    @media (pointer: coarse) {
      button, .door, summary, input[type="submit"] { min-height: 44px; }
    }
    @media (min-width: 60rem) {
      main { padding-top: 2.4rem; }
    }

    ${yi}
    ${`main { width: min(72rem, calc(100% - 2rem)); padding-top: 1rem; }
    .masthead { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: .4rem 1.2rem; margin: 0 0 1.6rem; padding: 0 0 .7rem; border-bottom: 1px solid var(--line); }
    .masthead .brand { color: var(--fg); font: 600 1.05rem/1 var(--mono); letter-spacing: -.01em; text-decoration: none; }
    .masthead .top { display: flex; flex-wrap: wrap; gap: .1rem; margin-right: -.6rem; }
    .masthead .top a { display: inline-flex; align-items: center; min-height: 44px; padding: 0 .6rem; color: var(--muted); font-size: .95rem; text-decoration: none; }
    .masthead a:hover, .masthead a:focus-visible, .masthead a[aria-current="page"] { color: var(--accent); }
    .masthead .top a[aria-current="page"] { box-shadow: inset 0 -2px 0 var(--accent); }
    .masthead .shelf-rooms .workshop { display: contents; }
    .masthead .shelf-rooms .workshop a:first-child { margin-left: .8rem; border-left: 1px solid var(--line); }
    .masthead .shelf-rooms .workshop a { opacity: .75; }
    .masthead .shelf-rooms { display: flex; flex-wrap: wrap; flex-basis: 100%; gap: .1rem; margin: 0 0 0 -.6rem; }
    .masthead .shelf-rooms a { display: inline-flex; align-items: center; min-height: 44px; padding: 0 .6rem; color: var(--muted); font-size: .88rem; text-decoration: none; }
    .masthead .shelf-rooms a[aria-current="page"] { color: var(--fg); font-weight: 600; }
    ${ji(`.masthead .shelf-rooms`)}
    .measure { max-width: 46rem; }
    .file-actions a { display: inline-flex; align-items: center; text-decoration: none; }
    .quiet-button, .file-actions button, .file-actions a { min-height: 36px; margin: 0; padding: .2rem .75rem; border: 1px solid transparent; border-radius: var(--pill); background: transparent; color: var(--accent); font: 500 .88rem/1 var(--font); cursor: pointer; }
    .quiet-button:hover, .file-actions button:hover, .file-actions a:hover, .quiet-button:focus-visible, .file-actions button:focus-visible, .file-actions a:focus-visible { border-color: var(--line); background: var(--accent-soft); }
    @media (pointer: coarse) { .quiet-button, .file-actions button, .file-actions a { min-height: 44px; } }
    .shell-line { position: fixed; inset-inline: 1rem; bottom: calc(1rem + env(safe-area-inset-bottom)); z-index: 5; margin: 0; padding: .55rem .9rem; border: 1px solid var(--edge, var(--line)); border-radius: var(--radius); background: var(--surface); box-shadow: var(--shadow); color: var(--fg); font-size: .92rem; }
    html:not(.js) [data-tool="copy"] { display: none; }
    .also { margin: 2.5rem 0 0; color: var(--muted); font-size: .9rem; }
    ${ki}
    footer { margin-top: 2rem; }
    ${hi}`}
`)}`;const Mi=65536,Ni=Object.freeze({operators:Z.map(({sigil:e,name:t})=>({sigil:e,name:t})),types:Object.fromEntries(ni.map(({sigil:e,type:t})=>[e,t])),braces:Object.fromEntries(ri.map(({open:e,type:t})=>[e,t])),pairs:Object.fromEntries($r.map(({open:e,close:t,name:n})=>[e,{close:t,name:n}])),cues:Object.fromEntries([...Z.map(({name:e,cue:t})=>[e,t]),...$r.map(({name:e,cue:t})=>[e,t])])});function Pi(e){let t=new Map(e.operators.map(e=>[e.sigil,e.name])),n={">":`<`,")":`(`,"]":`[`,"}":`{`},r=e=>String(e).replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`),i=e=>String(e||``).replace(/^["'`]|["'`]$/g,``),a=e=>String(e||``).replace(/\s+/g,` `).trim(),o=e=>typeof e.type==`string`&&e.type[0]===e.type[0].toUpperCase()&&e.type!==e.type.toUpperCase(),s=e=>{let t=[],n=e=>{if(e&&typeof e==`object`){if(Array.isArray(e)){e.forEach(n);return}o(e)&&t.push(e);for(let t of Object.keys(e))t!==`span`&&n(e[t])}};return n(e),t},c=(e,t)=>t&&t.span&&t.span.start&&t.span.end?e.slice(t.span.start.offset,t.span.end.offset):``,l=e=>a(String(e).replace(/^\s*\{|\}\s*$/g,``)),u=/^\[(\d{4}-\d{2}-\d{2})(?:[ T](\d{2}:\d{2}))?\]\s*(?:([A-Za-z][\w-]*)\s*(?:—|–|--|-)\s*)?(.*)$/,d=(e,t)=>{let n=e[t];if(!n||n.value!==`{`)return``;let r=0,i=[];for(let n=t;n<e.length;n++){let t=e[n];if(t.value===`{`){if(r+=1,r>1)return``}else if(t.value===`}`){if(--r,r===0){let t=e[n+1],r=e[n+2];return t&&t.value===`@`&&r&&r.type===`IDENTIFIER`&&i.length?`${i.join(`, `)} @ ${r.value}`:``}}else r===1&&t.type===`IDENTIFIER`&&i.push(t.value)}return``};function f(n,r){let o=String(r??``),f={text:o,ok:!1,prose:!1,theme:``,tokens:[],names:[],tags:[],blocks:[],marked:[],links:[],entries:[],questions:[],frames:[],fields:[],notes:[],marks:[],checks:[]};if(!o.trim())return f.checks.push({state:`empty`,says:`Write something, and Spw reads it here.`}),f;let p;try{p=n(o)}catch{return f.checks.push({state:`fail`,says:`The parser stopped on this file.`}),f}f.tokens=(p.tokens||[]).filter(e=>e.type!==`EOF`),f.ok=p.success===!0,f.prose=!!(p.completeness&&p.completeness.proseFallback);let m=s(p.ast),h=f.tokens,g=new Map(h.map((e,t)=>[e,t])),_=(e,t)=>e&&e.span&&e.span[t]?e.span[t].offset:-1,v=[],y=h.filter(e=>e.type!==`WHITESPACE`&&e.type!==`NEWLINE`&&e.type!==`COMMENT`),b=0;y.forEach((e,t)=>{e.type===`CONTAINER_OPEN`&&e.value===`[`&&(b+=1),e.type===`CONTAINER_CLOSE`&&e.value===`]`&&(b=Math.max(0,b-1));let n=y[t+1],r=y[t+2];if(!b&&e.type===`IDENTIFIER`&&n&&n.type===`OPERATOR`&&n.value===`=`&&r){let s=[`PHRASE`,`STRING`,`IDENTIFIER`,`NUMBER`].includes(r.type),c=s?``:d(y,t+2),l=g.get(r),u=0,p=l;for(;p<h.length;p+=1){let e=h[p];if(e.type===`CONTAINER_OPEN`||e.type===`CAPSULE_OPEN`)u+=1;else if(e.type===`CONTAINER_CLOSE`||e.type===`CAPSULE_CLOSE`){if(!u)break;--u}else if(!u&&(e.type===`WHITESPACE`||e.type===`NEWLINE`)&&/[\r\n]/.test(o.slice(_(e,`start`),_(e,`end`))))break}let m=_(r,`start`),b=p<h.length?_(h[p],`start`):_(h[p-1],`end`);v.push([_(n,`start`),b]);let x=[],S=0,C=0,w=0;for(let e=l;e<p;e+=1){let t=h[e];t.type===`CONTAINER_OPEN`&&t.value===`{`?(S+=1,S===2&&(C=_(t,`end`))):t.type===`CONTAINER_CLOSE`&&t.value===`}`?(S===2&&o.slice(C,_(t,`start`)).trim()&&x.push([C,_(t,`start`),`…`]),--S):t.type===`COMMENT`&&S<2&&x.push([_(t,`start`),_(t,`end`),``]),t.type!==`WHITESPACE`&&t.type!==`NEWLINE`&&t.type!==`COMMENT`&&(w+=1)}let T=``,E=m;for(let[e,t,n]of x)T+=o.slice(E,e)+n,E=t;T=a(T+o.slice(E,b)),T.length>96&&(T=`${T.slice(0,95).trimEnd()}…`);let D=s?i(r.value):c||`…`;f.fields.push({key:e.value,value:D,shape:s&&w===1?D:T})}});let x=/* @__PURE__ */ new Set;for(let e of m){if(e.type===`Particle`&&e.name)e.aim===`>`?f.names.push(e.name.value):f.tags.push(e.token?e.token.value:`#${e.aim}${e.name.value}`);else if(e.type===`Binding`&&e.key&&e.key.type===`Reference`){let t=s(e.value).find(e=>e.type===`PathRef`);t&&t.path&&t.path.token&&f.links.push({name:e.key.raw||``,path:i(t.path.token.value)})}else if(e.type===`Bullet`&&e.marker&&e.marker.kind===`>>`&&e.item){let t=a(e.item.text||c(o,e.item)),n=t.match(u);f.entries.push(n?{date:n[1],time:n[2]||``,kind:(n[3]||``).toLowerCase(),text:n[4]}:{date:``,time:``,kind:``,text:t}),e.span?.start?.line&&x.add(e.span.start.line)}else e.type===`Annotation`&&e.name&&f.notes.push({name:e.name.value,value:i(e.value&&e.value.token?e.value.token.value:c(o,e.value))});if(e.type===`Operation`&&e.operator&&e.operator.value!==`=`&&e.operatorLabel&&e.operatorLabel.type===`IDENTIFIER`&&f.marked.push({sigil:e.operator.value,word:e.operatorLabel.value}),e.type===`Operation`&&e.operator&&e.operator.value===`^`&&e.subject&&e.subject.token&&e.body)f.blocks.push(i(e.subject.token.value));else if(e.type===`Operation`&&e.operator&&e.frame&&e.frame.type===`Frame`){let t=(e.frame.content||[]).find(e=>e&&e.type===`Parameter`);if(!t||!t.value)continue;let n=e.operator.value;if(n===`?`&&t.value.type===`Literal`){let n=e.body?s(e.body).find(e=>e.type===`Operation`&&e.operator&&e.operator.value===`!`&&e.operatorLabel&&e.operatorLabel.value===`probe`):null;f.questions.push({text:i(t.value.token.value),probe:n?i(l(c(o,n.body))):``})}else{let r=_(e,`start`);if(v.some(([e,t])=>r>=e&&r<t))continue;let i=s(t.value).find(e=>e.type===`Identifier`),a=e.body&&s(e.body).some(e=>e.type===`Operation`&&e.frame);i&&i.token&&f.frames.push({sigil:n,word:i.token.value,text:e.body&&!a?l(c(o,e.body)):``})}}}if(p.errors?.length)for(let e of m.filter(e=>e.type===`ProseChunk`&&e.span?.start&&e.span?.end)){let t=c(o,e);for(let n of t.matchAll(/(^|\n)[ \t]*>>(.*)/g)){let t=e.span.start.offset+n.index+n[1].length,r=o.slice(0,t).split(`
`).length;if(x.has(r))continue;let i=a(n[2]),s=i.match(u);f.entries.push(s?{date:s[1],time:s[2]||``,kind:(s[3]||``).toLowerCase(),text:s[4]}:{date:``,time:``,kind:``,text:i}),x.add(r)}}let S=/* @__PURE__ */ new Map;for(let e of f.tokens){let n=e.type===`OPERATOR`?e.value:e.type===`PARTICLE`?e.value.slice(0,1):``;n&&t.has(n)&&S.set(n,(S.get(n)||0)+1)}f.marks=[...S].map(([n,r])=>({sigil:n,name:t.get(n),type:e.types[n]||``,count:r}));let C=f.checks;if(C.push(f.ok&&!f.prose?{state:`pass`,says:`Spw read the whole file.`}:{state:`fail`,says:`Part of this file did not close, so Spw kept it as plain words.`}),f.entries.length){let e=f.entries.filter(e=>!e.date||!e.kind).length;C.push(e?{state:`fail`,says:`${e} of ${f.entries.length} entries ${e===1?`has`:`have`} no [date] and kind yet.`}:{state:`pass`,says:`Every entry has a date and a kind.`})}if(f.questions.length){let e=f.questions.filter(e=>!e.probe).length;C.push(e?{state:`fail`,says:`${e===1?`A question has`:`${e} questions have`} no !probe yet: nothing says what would answer it.`}:{state:`pass`,says:`Every question carries a probe that would answer it.`})}if(f.frames.some(e=>e.word===`episode`)){let e=new Set(f.frames.map(e=>e.word)),t=[`scene`,`change`,`verify`].filter(t=>!e.has(t));C.push(t.length?{state:`fail`,says:`No ${t.map(e=>`[${e}]`).join(` or `)} yet${t.includes(`verify`)?`: it does not say how the change was checked`:``}.`}:{state:`pass`,says:`Says what happened, what changed, and how it was checked.`})}f.links.length&&C.push({state:`info`,says:`${f.links.length} ${f.links.length===1?`path`:`paths`} to follow. In a repository, spw resolve checks that each one exists.`});let w=f.fields.find(e=>e.key===`status`);w&&C.push({state:`info`,says:`Status: ${w.value}.`});let T=/* @__PURE__ */ new Set([`paper`,`glass`,`matte`,`vellum`,`humus`,`ink`,`wort`]),E=/* @__PURE__ */ new Set([`pivot`,`residue`,`template`,`departs`,`ground-edge`,`strata`,`ferment`,`intaglio`]),D=f.fields.find(e=>e.key===`pattern`),O=f.fields.find(e=>e.key===`theme`);if(D&&E.has(D.value)&&O&&T.has(O.value)){f.theme=O.value;let e=f.fields.find(e=>e.key===`performs`);C.push({state:`pass`,says:`The ${D.value} pattern performs${e?` ${e.value}`:``}. The theme consequence is ${O.value}.`})}else(D||O)&&C.push({state:`info`,says:`Name a pattern and a theme of paper, glass, or matte (or vellum, humus, ink, wort) to change this field.`});return f}function p(t,i){let a=String(t??``),o=0,s=``,c=(i||[]).filter(e=>e.span&&e.span.start&&e.span.end).sort((e,t)=>e.span.start.offset-t.span.start.offset);for(let t=0;t<c.length;t+=1){let i=c[t],l=i.span.start.offset,u=i.span.end.offset;if(l<o||u<=l)continue;s+=r(a.slice(o,l));let d=r(a.slice(l,u)),f=``;if(i.type===`OPERATOR`)f=e.types[i.value]||`op`;else if(i.type===`PARTICLE`)f=e.types[i.value.slice(0,2)]||e.types[i.value.slice(0,1)]||e.types[`#`]||`op`;else if(i.type===`CONTAINER_OPEN`||i.type===`CAPSULE_OPEN`)f=`b-${e.braces[i.value]||`x`}`;else if(i.type===`CONTAINER_CLOSE`||i.type===`CAPSULE_CLOSE`)f=`b-${e.braces[n[i.value]]||`x`}`;else if(i.type===`IDENTIFIER`){let n=c[t+1];n&&n.type===`OPERATOR`&&n.value===`@`&&n.span&&n.span.start.offset===u&&(f=e.types[`@`]||`op`)}else i.type===`STRING`||i.type===`PHRASE`?f=`s`:i.type===`ANNOTATION`?f=`a`:i.type===`STREAM_CLOSE`||i.type===`STREAM_OPEN`?f=`stream`:i.type===`COMMENT`&&(f=`c`);s+=f?`<span data-t="${f}">${d}</span>`:d,o=u}return s+r(a.slice(o))}let m=(e,t)=>`<code class="sig" data-t="${r(t)}">${r(e)}</code>`,h=(e,t)=>`<div><dt>${e}</dt><dd>${t}</dd></div>`;function g(n,i){let a=i&&i.docs?i.docs:[],o=i&&i.self?i.self:``,s=(e,t,n)=>`<a data-example="${r(e.id)}"${t?` data-at="${r(t)}"`:``} href="${r(`/?example=${encodeURIComponent(e.id)}${t?`&at=${encodeURIComponent(t)}`:``}#try`)}">${n}</a>`,c=[];(n.names.length||n.tags.length)&&c.push(h(`Answers to`,[...n.names.map(e=>`<code>#&gt;${r(e)}</code>`),...n.tags.map(e=>`<code class="tag">${r(e)}</code>`)].join(` `)));let l=n.marked.filter(e=>!(e.sigil===`!`&&e.word===`probe`&&n.questions.length));if(l.length&&c.push(h(`Marked words`,`<ul class="pairs">${l.map(n=>`<li>${m(n.sigil,e.types[n.sigil]||``)}<span><span class="key">${r(n.word)}</span> ${r(t.get(n.sigil)||``)}</span></li>`).join(``)}</ul>`)),n.blocks.length&&c.push(h(`Holds`,n.blocks.map(e=>`<code>^"${r(e)}"</code>`).join(` `))),n.entries.length){let e=/* @__PURE__ */ new Map;for(let t of n.entries)t.kind&&e.set(t.kind,(e.get(t.kind)||0)+1);let t=n.entries.map(e=>e.date).filter(Boolean).sort(),i=t.length?t[0]===t.at(-1)?t[0]:`${t[0]} to ${t.at(-1)}`:``;c.push(h(`Entries <span class="count">${n.entries.length}</span>`,`${i?`<p class="span">${r(i)}</p>`:``}${e.size?`<p class="kinds">${[...e].map(([e,t])=>`<span class="kind">${r(e)} <span class="count">${t}</span></span>`).join(``)}</p>`:``}<ol class="entries">${n.entries.map(e=>`<li><span class="when">${r(e.date||`no date`)}</span><span class="kind">${r(e.kind||`—`)}</span><span class="what">${r(e.text)}</span></li>`).join(``)}</ol>`))}n.questions.length&&c.push(h(`Asks`,n.questions.map(t=>`<p class="q">${r(t.text)}</p>${t.probe?`<p class="probe">${m(`!`,e.types[`!`]||`action`)} probe: ${r(t.probe)}</p>`:``}`).join(``))),n.notes.length&&c.push(h(`Notes`,n.notes.map(e=>`<p><span class="key">${r(e.name)}</span> ${r(e.value)}</p>`).join(``))),n.frames.length&&c.push(h(`Frames`,`<ul class="frames">${n.frames.map(t=>`<li>${m(t.sigil,e.types[t.sigil]||``)}<span class="key">[${r(t.word)}]</span><span>${r(t.text)}</span></li>`).join(``)}</ul>`)),n.fields.length&&c.push(h(`Fields`,`<ul class="pairs">${n.fields.map(e=>`<li><span class="key">${r(e.key)}</span><span>${r(e.shape||e.value)}</span></li>`).join(``)}</ul>`)),n.links.length&&c.push(h(`Points to`,`<ul class="links">${n.links.map(e=>{let t=x(e.path),n=a.find(e=>e.file===t.file&&e.file!==o),i=`<code>${r(e.path)}</code>`;return`<li><span class="key">@${r(e.name)}</span>${n?s(n,t.at,i):i}</li>`}).join(``)}</ul>`));let u=o?a.filter(e=>e.file!==o&&(e.links||[]).some(e=>e.file===o)):[];u.length&&c.push(h(`Pointed to by`,`<ul class="links">${u.map(e=>{let t=e.links.find(e=>e.file===o);return`<li><span class="key">@${r(t.name)}</span>${s(e,t.name,`<code>${r(e.file)}</code>`)}</li>`}).join(``)}</ul>`));let d=`<ul class="checks" aria-label="Checks">${n.checks.map(e=>`<li data-state="${r(e.state)}">${r(e.says)}</li>`).join(``)}</ul>`,f=n.marks.length?`<p class="marks"><span class="label">Marks</span> ${n.marks.map(e=>`<a href="/#op-${r(e.name)}" title="${r(e.name)}">${m(e.sigil,e.type)}<span class="sr-only"> ${r(e.name)},</span><span class="count">${e.count}</span></a>`).join(` `)}</p>`:``;return`${d}${c.length?`<dl class="facts">${c.join(``)}</dl>`:``}${f}`}let _=e.pairs||{},v={",":`company`,";":`order`,"~>":`path`},y=/* @__PURE__ */ new Set([`CONTAINER_OPEN`,`CAPSULE_OPEN`]),b=/* @__PURE__ */ new Set([`CONTAINER_CLOSE`,`CAPSULE_CLOSE`]),x=e=>{let[t,n=``]=String(e||``).split(`#`);return{file:t.split(`/`).pop(),at:n}},S=(e,t)=>{let n=String(e).startsWith(`brace:`)?e.slice(6):``;return n&&_[n]?`${n}${t}${_[n].close}`:t};function C(e){if(e.rows)return e.rows;let t=e.text,n=[];for(let e=0;;){let r=t.indexOf(`
`,e);if(n.push({from:e,to:r<0?t.length:r,tokens:[]}),r<0)break;e=r+1}let r=e.tokens.filter(e=>e.span&&e.span.start&&e.span.end).sort((e,t)=>e.span.start.offset-t.span.start.offset),i=0;for(let e of r){for(;i<n.length-1&&e.span.start.offset>=n[i+1].from;)i+=1;e.span.end.offset<=n[i].to&&n[i].tokens.push(e)}return e.rows=n,n}function w(n,r,i,a,o){let s=[],c=0,l=null;for(let o of C(n)[r].tokens){let n=o.span.start.offset,r=o.span.end.offset;if(!(n<i||r>a)){if(y.has(o.type))c||(l={kind:`brace`,says:_[o.value]?_[o.value].name:`brace`,t:`b-${e.braces[o.value]||`x`}`,from:n,a:r,key:`brace:${o.value}`}),c+=1;else if(b.has(o.type)){if(!c)continue;--c,!c&&l&&(s.push({...l,b:n,to:r}),l=null)}else if(c)continue;else if(o.type===`OPERATOR`)s.push({kind:`mark`,says:t.get(o.value)||`mark`,t:e.types[o.value]||`op`,from:n,to:r,a:n,b:r,key:`mark`});else if(o.type===`PARTICLE`){let t=/^#[>:!]/.test(o.value)?2:1,i=e.types[o.value.slice(0,t)]||e.types[`#`]||`op`;s.push({kind:`name`,says:i,t:i,from:n,to:r,a:n+t,b:r,key:`name:${o.value.slice(0,t)}`})}else if(o.type===`CONNECTOR`||o.type===`COMMA`)s.push({kind:`join`,value:o.value,says:v[o.value]||`join`,from:n,to:r});else if(o.type===`IDENTIFIER`||o.type===`NUMBER`)s.push({kind:`word`,says:`word`,t:``,from:n,to:r,a:n,b:r,key:`word`});else if(o.type===`STRING`||o.type===`PHRASE`){let e=/^["'`]/.test(o.value)&&o.value.length>1?1:0;s.push({kind:`phrase`,says:`phrase`,t:`s`,from:n,to:r,a:n+e,b:r-e,key:`phrase`})}else o.type===`TEXT`?s.push({kind:`phrase`,says:`entry`,t:``,from:n,to:r,a:n,b:r,key:`entry`}):(o.type===`STREAM_CLOSE`||o.type===`STREAM_OPEN`)&&s.push({kind:`mark`,says:`stream`,t:`stream`,from:n,to:r,a:n,b:r,key:`stream`})}}if(!o)return s[0]&&s[0].kind===`mark`&&s[0].key===`mark`&&(s[0].key=`mark:front`),s;if(!s.some(e=>e.kind===`join`))return s;let u=[],d=[],f=()=>{d.length===1?u.push(d[0]):d.length&&u.push({kind:`item`,says:`part`,t:``,from:d[0].from,to:d[d.length-1].to,a:d[0].from,b:d[d.length-1].to,key:`item`}),d=[]};for(let e of s)e.kind===`join`?(f(),u.push(e)):d.push(e);return f(),u}function T(e,t,n){return n.kind!==`brace`&&n.kind!==`item`?!1:w(e,t,n.a,n.b,!0).some(e=>e.kind!==`word`&&e.kind!==`phrase`)}function E(e,t){let n=String(t||``).trim();if(!n)return-1;let r=String(e||``).split(`
`),i=[e=>e.trim().split(/\s/)[0]===`#>${n}`,e=>e.includes(`^"${n}"`),e=>e.trim().startsWith(`@${n}:`),e=>e.trim().split(/\s*=/)[0]===n,e=>e.includes(n)];for(let e of i){let t=r.findIndex(e);if(t>=0)return t}return-1}function D(e,t){let n=[];return C(e).forEach((r,i)=>{for(let o of w(e,i,r.from,r.to,!1)){if(o.key!==t)continue;let r=a(e.text.slice(o.a,o.b));if(!r)continue;let s=n.find(e=>e.value===r);s?s.lines.push(i):n.push({value:r,lines:[i]})}}),n}function O(e,t){let n=C(e)[t],r=w(e,t,n.from,n.to,!1),i=r.find(e=>e.kind===`word`||e.kind===`name`);if(!i)return`line ${t+1}`;let a=r[0].kind===`mark`&&r[0].to===i.from?r[0].from:i.from;return e.text.slice(a,i.to)}function ee(e,n,r){let i=[];e.ok&&!e.prose&&(!n.ok||n.prose)&&i.push(`Part of the file would no longer close.`),e.theme!==n.theme&&i.push(`The field's theme: ${e.theme||`none`} → ${n.theme||`none`}.`);let a=new Set(e.checks.map(e=>e.says));for(let e of n.checks)!a.has(e.says)&&e.state!==`fail`&&i.push(e.says);for(let e of n.checks)!a.has(e.says)&&e.state===`fail`&&n.ok&&!n.prose&&i.push(e.says);e.fields.length===n.fields.length&&e.fields.forEach((e,t)=>{let r=n.fields[t],a=e.shape||e.value,o=r.shape||r.value;r.key===e.key&&a!==o&&i.push(`${e.key}: ${a} → ${o}`)});let o=(e=>new Set(e.marked.map(e=>`${e.sigil}${e.word}`)))(e);for(let e of n.marked)o.has(`${e.sigil}${e.word}`)||i.push(`${e.word} reads as ${t.get(e.sigil)||e.sigil} now.`);let s=(e,t)=>(D(e,r.key).find(e=>e.value===t)||{lines:[]}).lines.filter(e=>e!==r.n),c=(e,t)=>`${t.slice(0,3).map(t=>O(e,t)).join(`, `)}${t.length>3?` and ${t.length-3} more`:``}`,l=s(n,r.now),u=s(e,r.was);return i.push(l.length?`Joins ${c(n,l)} at ${S(r.key,r.now)}.`:`No other line holds ${S(r.key,r.now)}.`),u.length&&i.push(`Leaves ${c(e,u)} at ${S(r.key,r.was)}.`),i.slice(0,6)}function te(t,n,i,o){let s=o||{},c=n.text,l=C(n),u=e=>!c.slice(l[e].from,l[e].to).trim(),d=Math.min(Math.max(i.line,0),l.length-1);i.line<0&&(d=Math.max(0,l.findIndex((e,t)=>!u(t))));let m=-1;for(let e=d-1;e>=0&&m<0;--e)u(e)||(m=e);let h=-1;for(let e=d+1;e<l.length&&h<0;e+=1)u(e)||(h=e);let g=w(n,d,l[d].from,l[d].to,!1),v=[];for(let e of i.path||[]){let t=g[e];if(!t||!T(n,d,t))break;v.push(t),g=w(n,d,t.a,t.b,!0)}let y=i.held>=0&&g[i.held]&&g[i.held].kind!==`join`?i.held:-1,b=y>=0?g[y]:null,x=b?a(c.slice(b.a,b.b)):``,E=b&&!v.length&&(b.kind===`brace`||b.key===`mark:front`)?D(n,b.key).filter(e=>e.value!==x&&e.value.length<=32).slice(0,6):[],O=null;if(b&&i.primed!=null&&E.some(e=>e.value===i.primed)){let e=c.slice(0,b.a)+i.primed+c.slice(b.b),r=f(t,e),a=C(r)[d],o=e.slice(a.from,a.to);O={paint:p(o,f(t,o).tokens),means:ee(n,r,{key:b.key,was:x,now:i.primed,n:d})}}let te=e=>{let t=a(e);return t.length>28?`${t.slice(0,27)}…`:t},k=e=>`<code${e.t?` data-t="${r(e.t)}"`:``}>${r(te(c.slice(e.from,e.to)))}</code><span class="says">${r(e.says)}</span>`,ne=(e,t)=>e.kind===`brace`&&_[e.key.slice(6)]?`#pivot-${e.says}`:e.key===`mark:front`?`#pivot-mark`:e.kind===`word`&&g.findIndex(e=>e.kind===`word`)===t?`#pivot-word`:``,A=g.map((e,t)=>e.kind===`join`?`<li class="sep" aria-hidden="true"><code>${r(e.value)}</code></li>`:s.anchors?ne(e,t)?`<li><a href="${ne(e,t)}">${k(e)}</a></li>`:`<li><span class="chip">${k(e)}</span></li>`:`<li><button type="button" data-k="part:${t}" data-hand-part="${t}" aria-pressed="${t===y}">${k(e)}</button></li>`),j=v.length&&!s.anchors?`<li><button type="button" data-k="out" data-hand-out><code aria-hidden="true">←</code><span class="says">out</span><span class="sr-only"> of ${r(v[v.length-1].says)}</span></button></li>`:``,re=(e,t,n)=>`<button type="button" data-k="go:${e}" data-hand-go="${e}" aria-label="${n}"${t<0?` disabled`:``}>${e<0?`↑`:`↓`}</button>`,M=[`<p class="hand-where"><span class="label">In hand</span> <span class="n">line ${d+1} of ${l.length}</span>${v.map(e=>`<span class="n"> › ${r(e.says)}</span>`).join(``)}${s.anchors?``:`<span class="hand-step">${re(-1,m,`The line above`)}${re(1,h,`The line below`)}</span>`}</p>`];if(M.push(g.length?`<ul class="hand-parts" aria-label="Its parts">${j}${A.join(``)}</ul>`:`<p class="hand-parts says">${j?`<button type="button" data-k="out" data-hand-out>← out</button> `:``}Nothing on this line yet.</p>`),b){let t=i.receipt?`<span class="hand-receipt">${r(S(b.key,i.receipt.was))} → ${r(S(b.key,i.receipt.now))}. <button type="button" class="quiet-button" data-k="undo" data-hand-undo>Put it back</button></span>`:``,a=e.cues&&e.cues[b.says]?` — ${r(e.cues[b.says])}`:`.`;M.push(`<p class="hand-held"><span class="says">${r(b.says)} in hand${a} Tap it again to type over it.</span>${T(n,d,b)?` <button type="button" class="quiet-button" data-k="open" data-hand-open>Open it</button>`:``}${t}</p>`),E.length&&M.push(`<p class="hand-turns"><span class="says">${b.kind===`brace`?`Other lines hold`:`Other lines lead with`}</span> ${E.map((e,t)=>`<button type="button" data-k="turn:${t}" data-hand-turn="${t}" aria-pressed="${e.value===i.primed}"><code${b.t?` data-t="${r(b.t)}"`:``}>${r(te(S(b.key,e.value)))}</code></button>`).join(` `)}</p>`),O&&M.push(`<div class="hand-primed"><p class="says">It would read</p><p class="primed-line"><code>${O.paint}</code></p><ul class="hand-means">${O.means.map(e=>`<li>${r(e)}</li>`).join(``)}</ul><p class="hand-acts"><button type="button" data-k="write" data-hand-write>Write it</button> <button type="button" class="quiet-button" data-k="drop" data-hand-drop>Let it go</button></p></div>`)}else{let e=c.slice(l[d].from,l[d].to).trim(),t=[];if(e&&e.length<=200)for(let[n,i]of s.ways||[])t.push(`<a href="${r(`${n}${encodeURIComponent(e)}`)}">${r(i)}</a>`);e&&e.length<=400&&t.push(`<a href="/canvas?line=${encodeURIComponent(e)}" target="_blank" rel="noopener">Open it on the canvas ↗</a>`),t.length&&M.push(`<p class="hand-ways">${t.join(`<span aria-hidden="true"> · </span>`)}</p>`)}return{html:M.join(`
          `),n:d,from:l[d].from,to:l[d].to,up:m,down:h,parts:g,held:y,heldPart:b,choices:E,depth:v.length,primed:!!O}}return{read:f,paint:p,outline:g,hand:te,lineOf:E,fileOf:x}}const Fi=Pi(Ni),Ii=/* @__PURE__ */ new Map;function Li(e){for(let t of e){let e=String(t??``).slice(0,Mi);Ii.has(e)||Ii.set(e,null)}}function Ri(e){let t=String(e??``).slice(0,Mi),n=Ii.get(t);return n||(n=Fi.read(Ur,t),Ii.has(t)&&Ii.set(t,n)),n}const zi=e=>Fi.paint(e.text,e.tokens),Bi=(e,t)=>Fi.outline(e,t);function Vi(e,{line:t=-1,anchors:n=!1,ways:r=[]}={}){let i=Fi.hand(Ur,Ri(e),{line:t,path:[],held:-1,primed:null,receipt:null},{anchors:n,ways:r});return`<div class="hand" data-hand role="group" aria-label="The line in hand"${n?` data-anchors`:``}${r.length?` data-ways="${Y(JSON.stringify(r))}"`:``}>
        <input type="hidden" name="at" value="${i.n+1}">
        <div data-hand-body>
          ${i.html}
        </div>
        <p class="sr-only" role="status" data-hand-said></p>
      </div>`}function Hi({id:e,name:t=`script`,value:n,label:r,limit:i=Mi,describedBy:a=``}){let o=Ri(n);return`<div class="editor">
        <pre class="paint" aria-hidden="true"><code>${zi(o)}\n</code></pre>
        <label class="sr-only" for="${e}">${r}</label>
        <textarea id="${e}" name="${t}" maxlength="${i}" spellcheck="false" autocomplete="off" autocapitalize="none" wrap="soft"${a?` aria-describedby="${a}"`:``}>${Y(n)}</textarea>
      </div>`}`${JSON.stringify(`quest-shelf`)}`,`${ji(`.examples-files`)}${ji(`.file-actions`)}`;const Ui=65536,Wi=new Set(Z.map(e=>e.sigil)),Q=Object.fromEntries($r.map(e=>[e.name,e])),Gi={mark:`what the word is doing`,word:`the thing named`,concept:`what this is about`,scene:`where it happens`,mode:`which lens`,definition:`what belongs inside`},Ki=Object.freeze([{name:`mark`,alts:[``,`~`,`?`,`!`,`@`,`*`]},{name:`word`,alts:[`draft`,`read`,`revise`]},{name:`concept`,alts:[``,`chapter`,`essay`]},{name:`scene`,alts:[``,`study`,`seminar`]},{name:`mode`,alts:[``,`second_pass`,`aloud`]},{name:`definition`,alts:[``,`voice, scene, turn`,`voice.scene.turn`,`turn`]}]),qi=Object.freeze([{kind:`song`,label:`Song`,file:`porch_light.spw`,say:`a song being arranged: its sections, tempo, and who hears it`,script:`~porch_light<song>(november)[draft]{verse; chorus; verse; bridge; chorus}
.verse<memory>(kitchen)[low]{her coat on the chair, the kettle, two in the morning}
^chorus<hook>(car)[lift]{say it plain, say it twice}
?bridge<turn>(highway)[minor]{the long drive ~> the porch light}
%tempo<pulse>(room)[steady]{84 bpm, D minor, brushes on the snare}
@listener<home>(headphones)[close]{one voice, one guitar, the room left in}
!ending<release>(porch)[open]{stop on the one}`},{kind:`image`,label:`Image`,file:`gardener.spw`,say:`a picture brief: figure, ground, light and frame`,script:`*gardener<cover>(dawn)[papergami]{figure; ground; light; frame}
.ground<landscape>(field)[folded]{kraft hills, a tea stain, a seam of rust}
figure<care>(rows)[quiet]{sleeves rolled, a trowel, back to the sun}
^light<warmth>(east)[low]{long shadows from the left}
%frame<print>(shelf)[portrait]{four by five, the figure off center, room for a title}
@viewer<invitation>(reach)[near]{eye level, the trowel within reach}
?title<cover>(top)[open]{a title, or none}`},{kind:`scene`,label:`Scene`,file:`morning_after.spw`,say:`two people, one kitchen, the morning after`,script:`!morning_after<repair>(kitchen)[scene]{arrive; argue; stay}
@sam<worry>(doorway)[guarded]{coffee, the unanswered text}
@rae<fatigue>(sink)[dry]{dishes, a joke that lands wrong}
.arrive<threshold>(hall)[quiet]{the door, keys, the kettle}
~argue<rupture>(table)[rising]{the text ~> the joke ~> silence}
?stay<repair>(window)[open]{one of them sits down}`}]);Li(qi.map(e=>e.script));const Ji=Object.freeze({mark:`!`,word:`draft`,concept:`chapter`,scene:`study`,mode:`second_pass`,definition:`voice, scene, turn`});function Yi(e,t=Ji){let n={...t};for(let{name:t}of Ki){if(!e.has(t))continue;let r=String(e.get(t)||``).slice(0,60);n[t]=t===`mark`?Wi.has(r)?r:``:r.replace(/[<>()[\]{}]/g,``).replace(/\s+/g,` `).trim()}return n}const $=e=>e.replace(/\s+/g,`_`),Xi=Object.freeze([`concept`,`scene`,`mode`,`definition`]),Zi=Object.freeze([`mode`,`definition`,`scene`,`concept`]),Qi=Object.freeze({concept:[`<`,`>`],scene:[`(`,`)`],mode:[`[`,`]`],definition:[`{`,`}`]}),$i=Object.freeze({projection:`concept`,scope:`scene`,mode:`mode`,body:`definition`}),ea=(e,t)=>{let n=0;for(let r of t)r===e[n]&&(n+=1);return n===e.length};function ta(e=[]){return ea(e,Xi)?Xi:ea(e,Zi)?Zi:[...e,...Xi.filter(t=>!e.includes(t))]}function na(e,t=[]){let n=ta(t).map(t=>e[t]?`${Qi[t][0]}${e[t]}${Qi[t][1]}`:``).join(``);return`${e.mark}${$(e.word)}${n}`}const ra=/^([~?!@*^#&=%$.]?)([A-Za-z_][\w.-]*)/;function ia(e){let t=String(e||``).match(ra);if(!t)return null;let n=e.slice(t[0].length),{found:r,order:i,end:a}=Yr(n);if(n.slice(a).trim())return null;let o={mark:Wi.has(t[1])?t[1]:``,word:t[2],concept:``,scene:``,mode:``,definition:``};for(let[e,t]of Object.entries(r)){let n=$i[e];if(t.includes(Qi[n][0])||t.includes(Qi[n][1]))return null;o[n]=t}return{slots:o,written:i.map(e=>$i[e])}}function aa(e){return String(e||``).split(`
`).flatMap((e,t)=>ia(e.trim())?[t]:[])}function oa(e,t=0){let n=aa(e)[t];return n===void 0?null:ia(String(e).split(`
`)[n].trim()).slots}function sa(e,t=0){return aa(e)[t]??-1}function ca(e,t,n=0){let r=String(e??``);if(!r.trim())return na(t);let i=r.split(`
`),a=sa(r,n);if(a<0)return`${na(t)}\n\n${r}`;let o=na(t,ia(i[a].trim()).written);return i[a]=`${(i[a].match(/^[ \t]*/)||[``])[0]}${o}`,i.join(`
`)}function la(e){let t=new TextEncoder().encode(String(e??``)),n=``;for(let e of t)n+=String.fromCharCode(e);return btoa(n).replace(/\+/g,`-`).replace(/\//g,`_`).replace(/=+$/,``)}const ua=e=>`https://factshift.center/#spw64=${la(e)}`;function da(e){let t=Ki.some(({name:t})=>e.has(t)),n=e.has(`script`)?String(e.get(`script`)||``).slice(0,Ui):null,r=qi.find(t=>t.kind===e.get(`kind`))||(n==null&&!t?qi[0]:null),i=n??r?.script??null,a=i==null?0:aa(i).length,o=Number.parseInt(e.get(`line`)||`1`,10),s=a&&o>=1&&o<=a?o-1:0,c=i!=null&&oa(i,s)||{...Ji},l=t?Yi(e,c):c;return{slots:l,script:i==null?na(l):t?ca(i,l,s):i,filename:ma(e.get(`filename`)||n==null&&r?.file||`${$(l.word)||`line`}.spw`),base:c,kind:n==null?r?.kind??null:null,nth:s}}const fa=(e,t=`build`,n=0)=>{let r=String(e??``);return r.length<=1800?`/build?script=${encodeURIComponent(r)}${n?`&line=${n+1}`:``}#${t}`:null},pa=Object.freeze([...ti.map(({tab:e,file:t,script:n})=>({label:e,file:t,script:n})),{label:`One word, three marks`,file:`draft.spw`,script:`~draft
?draft
!draft`}]);function ma(e){let t=String(e||``).split(/[/\\]/).pop().replace(/[^A-Za-z0-9._-]/g,``).replace(/^\.+/,``).slice(0,80);return t?t.endsWith(`.spw`)?t:`${t}.spw`:`line.spw`}function ha(e){if(!e)return``;if(e.includes(`,`)){let t=e.split(`,`).map(e=>e.trim()).filter(Boolean).length;return`${t} part${t===1?``:`s`}`}return e.includes(`.`)?`1 name. Dots join the words.`:`1 part`}const ga=(e,t)=>e?t.type===`COMMENT`||e.type===`COMMENT`?` `:t.type===`COMMA`?``:e.type===`COMMA`?` `:t.type===`CONTAINER_CLOSE`||t.type===`CAPSULE_CLOSE`||e.type===`CONTAINER_OPEN`||e.type===`CAPSULE_OPEN`||(e.type===`CONTAINER_CLOSE`||e.type===`CAPSULE_CLOSE`)&&(t.type===`CONTAINER_OPEN`||t.type===`CAPSULE_OPEN`)||(e.type===`IDENTIFIER`||e.type===`STRING`||e.type===`PHRASE`)&&(t.type===`CONTAINER_OPEN`||t.type===`CAPSULE_OPEN`)?``:e.type===`PARTICLE`?` `:e.type===`OPERATOR`&&e.value!==`=`||t.type===`COLON`?``:(e.type===`COLON`||t.value===`=`||e.value,` `):``,_a=e=>e.map((t,n)=>ga(e[n-1],t)+t.value).join(``),va=e=>{let t=String(e).replace(/\r\n/g,`
`).split(`
`).map(e=>e.replace(/[ \t]+$/g,``)),n=[];for(let e of t)(e.trim()||n.at(-1)?.trim())&&n.push(e);for(;n[0]===``;)n.shift();for(;n.at(-1)===``;)n.pop();return n.length?`${n.join(`
`)}\n`:``};function ya(e){let t=String(e??``).slice(0,Ui);if(!t.trim())return``;let n;try{n=Ur(t)}catch{return va(t)}if(!n?.success||n.completeness?.proseFallback||!n.tokens?.length)return va(t);let r=n.tokens.filter(e=>e.type!==`WHITESPACE`&&e.type!==`EOF`);if(!r.length)return va(t);let i=[];for(let e of r){let t=e.span?.start?.line||1,n=i.at(-1);!n||n.line!==t?i.push({line:t,tokens:[e]}):n.tokens.push(e)}let a=``,o=null;for(let e of i){o!=null&&(a+=e.line-o>1?`

`:`
`),o=e.line;let n=e.tokens[0].span?.start?.offset??0,r=t.lastIndexOf(`
`,n-1)+1,i=(t.slice(r,n).match(/^[ \t]*/)||[``])[0];a+=i+_a(e.tokens)}return a.endsWith(`
`)?a:`${a}\n`}function ba(e){let t;try{t=Ur(String(e).slice(0,Ui))}catch{return[]}let n=(t?.tokens||[]).filter(e=>e.type!==`WHITESPACE`&&e.type!==`COMMENT`&&e.type!==`EOF`),r=[],i=/* @__PURE__ */ new Set;for(let t of n)if(t.type===`OPERATOR`&&!i.has(t.value)){i.add(t.value);let e=Z.find(e=>e.sigil===t.value);e&&r.push({slot:`mark`,mark:e.sigil,name:e.name,reads:e.reads})}else if(t.type===`PARTICLE`){let e=t.value.slice(0,2);if(i.has(e))continue;i.add(e);let n=Z.find(t=>t.sigil===e[0]);r.push({slot:`mark`,mark:e,name:n?.name||``,reads:ei[t.kind]||n?.reads||``})}else if((t.type===`CONTAINER_OPEN`||t.type===`CAPSULE_OPEN`)&&Q&&!i.has(`b:${t.value}`)){let n=$r.find(e=>e.open===t.value);if(!n)continue;i.add(`b:${t.value}`);let a=n.name===`definition`?ha(e.match(/\{([^{}]*)\}/)?.[1]||``):``;r.push({slot:n.name,mark:`${n.open} ${n.close}`,name:n.name,reads:a?`${n.reads} ${a}`:n.reads})}return r}function xa(e,t=Ji){let n=(n,r)=>r?`<span data-slot="${n}"${e[n]===t[n]?``:` data-changed`}>${r}</span>`:``,r=(e,t)=>t?`${Q[e].open}${t}${Q[e].close}`:``;return n(`mark`,Y(e.mark))+n(`word`,Y($(e.word)))+n(`concept`,Y(r(`concept`,e.concept)))+n(`scene`,Y(r(`scene`,e.scene)))+n(`mode`,Y(r(`mode`,e.mode)))+n(`definition`,(e=>{if(!e)return``;let t=e.includes(`,`)&&!e.includes(`.`)?e.split(`,`).map(e=>`<span class="part">${Y(e.trim())}</span>`).join(`<span class="sep">, </span>`):`<span class="part${e.includes(`.`)?` name`:``}">${Y(e)}</span>`;return`${Q.definition.open}${t}${Q.definition.close}`})(e.definition))}const Sa=e=>Ki.map(({name:t})=>`${t}=${encodeURIComponent(e[t])}`).join(`&amp;`);function Ca(e,t,n){return e===`mark`?`<mark>${Y(t)}</mark>${Y($(n.word)||`word`)}`:e===`word`?Y($(t)):t?Y(`${Q[e].open}${t}${Q[e].close}`):`<span aria-hidden="true">—</span><span class="sr-only">without ${e}</span>`}function wa(e,t){let n=[];for(let r of String(e||``).split(`
`)){let e=ia(r.trim())?.slots[t];e&&!n.includes(e)&&n.push(e)}return n}function Ta(e,t,n,r){let i=wa(r,e).filter(t=>t!==n[e]);return i.length?[n[e],...i.slice(0,5),...e===`word`?[]:[``]]:t.includes(n[e])?t:[n[e],...t]}function Ea(e,t,n=0){return Ki.map(({name:r,alts:i})=>{let a=Ta(r,i,e,t).map(i=>{let a={...e,[r]:i},o=i===e[r]?` aria-current="true"`:``,s=fa(ca(t,a,n),`pivot-${r}`,n)||`/build?${Sa(a)}#pivot-${r}`,c=r===`mark`&&i?Qr.get(i):null,l=c?` title="${Y(`${c.sigil} ${c.name}: ${c.cue}`)}"`:``;return`<a href="${Y(s)}"${o}${l}>${Ca(r,i,e)}</a>`}).join(``),o=r===`mark`?`<label class="own" data-slot="mark"><span class="sr-only">mark</span><select name="mark">${[``,...Wi].map(t=>{let n=t?Qr.get(t):null,r=n?`${n.sigil} ${n.name}`:`— none`;return`<option value="${Y(t)}"${t===e.mark?` selected`:``}>${Y(r)}</option>`}).join(``)}</select></label>`:`<label class="own" data-slot="${r}"><span class="sr-only">${r}</span><input name="${r}" value="${Y(e[r])}" maxlength="60" spellcheck="false" autocomplete="off" autocapitalize="none"></label>`;return`<div class="pivot" id="pivot-${r}" data-slot="${r}"><div class="head"><span class="slot"><span class="role">${Y(r===`mark`||r===`word`?r:`${Q[r].open} ${Q[r].close} ${r}`)}</span> ${Y(Gi[r])}</span>${o}</div><span class="alts">${a}</span></div>`}).join(`
      `)}function Da(e,t,n=Ji){let r=ba(e).map(e=>{let r=e.slot===`mark`?t.mark!==n.mark&&e.mark===t.mark:t[e.slot]!==n[e.slot];return`<li data-slot="${Y(e.slot)}"${r?` data-changed`:``}><code class="mark">${Y(e.mark)}</code><span class="name">${Y(e.name)}</span><span>${Y(e.reads)}</span></li>`});return r.length?`<ul class="semantics" aria-label="What this script means">
      ${r.join(`
      `)}
    </ul>`:``}function Oa(){return`<p class="shelf-title" id="snippets-title">Open another file</p>
    <ul class="snippets" aria-labelledby="snippets-title">
      ${pa.map(({label:e,file:t,script:n})=>{let r=n.split(`
`)[0],i=fa(n),a=i?i.replace(`/build?`,`/build?filename=${encodeURIComponent(t)}&`):`/build#build`;return`<li><a href="${Y(a)}"><span class="label">${Y(e)}</span><code>${Y(r)}${n.includes(`
`)?` …`:``}</code></a></li>`}).join(`
      `)}
    </ul>`}function ka(e){let t=qi.find(t=>t.kind===e);return`<nav class="kinds" aria-label="Start from">
      ${qi.map(t=>`<a href="/build?kind=${t.kind}#build"${t.kind===e?` aria-current="true"`:``}><span class="label">${Y(t.label)}</span><span class="say">${Y(t.say)}</span></a>`).join(`
      `)}
    </nav>${t?`
    <p class="kinds-say">${Y(t.say)}</p>`:``}`}function Aa(e,t){let n=aa(e);if(n.length<2||String(e).length>1800)return``;let r=String(e).split(`
`);return`<nav class="apart-lines" aria-label="Take another line apart">${n.map((n,i)=>{let a=ia(r[n].trim()),o=`${a.slots.mark}${$(a.slots.word)}`;return`<a href="${Y(fa(e,`apart`,i))}"${i===t?` aria-current="true"`:``}><span class="n">${n+1}</span>${Y(o)}</a>`}).join(``)}</nav>`}function ja(e,t=na(e),n=`${e.word||`line`}.spw`,{base:r=Ji,kind:i=null,nth:a=0}={}){let o=na(e),s=String(t??``),c=fa(s),l=s.length<=1800?s:o,u=l===s?a:0,d=sa(l,u)>=0?l.split(`
`)[sa(l,u)].trim():o,f=$(e.word),p=mi();return`<div class="build">
    ${ka(i)}
    <div class="workspace">
      <form class="script" data-file method="post" action="/build#build">
        <div class="file-head">
          <label class="filename"><span class="sr-only">File name</span><input name="filename" value="${Y(ma(n))}" maxlength="80" spellcheck="false" autocomplete="off" autocapitalize="none"></label>
          <div class="file-actions">
            ${p.toggle}
            <button type="submit" name="tool" value="read" data-tool="read">Read</button>
            <button type="submit" name="tool" value="format">Format</button>
            <button type="button" data-tool="copy">Copy</button>
            <button type="submit" name="tool" value="download" formaction="/script.spw">Download</button>
          </div>
        </div>
        ${p.panel}
        ${Hi({id:`script`,value:s,label:`Script`,limit:Ui,describedBy:`script-keys`})}
        ${Vi(s,{line:sa(s,a),anchors:!0,ways:[[`/pivot?line=`,`Pivot this line`],[`/physics?line=`,`Feel it at rest`]]})}
        <p class="keys file-foot" id="script-keys"><span class="hint">Read takes the line in hand apart; <kbd>⌘</kbd>/<kbd>Ctrl</kbd> + <kbd>Enter</kbd> does too. Select words and type a brace to wrap them.</span>${c?` <a class="share" href="${Y(c)}" data-tool="share">Link to this file</a>`:``}${s.trim()?` <a class="share" href="${Y(ua(s))}" data-tool="factshift">Open on factshift.center</a>`:``}</p>
      </form>
      <aside class="reading-card" aria-labelledby="reading-title">
        <h2 id="reading-title">What a tool reads</h2>
        <div id="reading">${Bi(Ri(s))}</div>
      </aside>
    </div>
    <section class="apart" id="apart" aria-labelledby="apart-title">
      <h2 id="apart-title">${u?`The ${Y(f)} line, taken apart`:`The first line, taken apart`}</h2>
      ${Aa(l,u)}
      <p class="built-line"><code class="built" aria-label="${Y(o)}">${xa(e,r)||`&nbsp;`}</code></p>
      ${e.word?`<p class="line-ways"><a href="/pivot?line=${encodeURIComponent(o)}">Pivot this line</a> · <a href="/physics?line=${encodeURIComponent(o)}">Feel it at rest</a> · <a href="/specimens?q=${encodeURIComponent($(e.word))}#found">Find ${Y($(e.word))} on the shelf</a>${o.length<=400?` · <a href="https://factshift.center/?spw=${encodeURIComponent(o)}">Open on factshift.center</a>`:``}</p>`:``}
      ${Da(d,e,r)}
      <form class="slots" method="get" action="/build#build">
        <input type="hidden" name="script" value="${Y(l)}">
        <input type="hidden" name="filename" value="${Y(ma(n))}">${u?`
        <input type="hidden" name="line" value="${u+1}">`:``}
        <div class="pivots" aria-label="Change one slot, keep the rest">
          ${Ea(e,l,u)}
        </div>
        <button type="submit">Put together</button>
      </form>
    </section>
    ${Oa()}
    <p class="note parser-note">Read with the site's parser: <a href="/parser/">take a dated build</a> for your page, or <a href="/install">install the workbench</a> for a repository.</p>
  </div>`}const Ma=Ki.map(e=>e.name);`${Ma.map(e=>`.build:has(.pivot[data-slot="${e}"]:is(:hover, :focus-within)) .built [data-slot="${e}"], .build:has(label[data-slot="${e}"]:focus-within) .built [data-slot="${e}"]`).join(`,
    `)}${Ma.map(e=>`.build:has(.built [data-slot="${e}"]:hover) .pivot[data-slot="${e}"]`).join(`,
    `)}`;const Na=Object.freeze([{id:`write`,scene:`(morning)`,speaker:`@you`,bubble:`caption`,layer:`level_1`,try:`the same door, again this morning`,reads:`Plain words. Spw keeps them as words and asks nothing of you.`,notice:`Nothing is missing from a sentence. The file stays a note you could read on paper.`,check:`parses`,grow:`Anything you already write can move into .spw as it is.`},{id:`act`,scene:`(threshold)`,speaker:`@you`,bubble:`thought, then question, then burst`,layer:`level_4`,try:`~door`,then:[`?door`,`!door`],reads:`One mark in front of the word and the door is doing something. ~ keeps it as a maybe. ? asks about it. ! opens it.`,notice:`The door never changed. Only how you stand toward it did. Write the mark after the word, door~, and today Spw reads two things: a door, then a thought with nothing to hold. Whether it should bind is an open question.`,check:`operation_before_word`,grow:`Mark a word by what it is doing, without rewriting the sentence around it.`},{id:`hold`,scene:`(threshold)`,speaker:`@door`,bubble:`statement`,layer:`level_4`,try:`door[closed]{hinge, frame, key}`,reads:`Brackets say how you are seeing it: closed. Braces hold what belongs to it, one comma at a time.`,notice:`Write hinge.frame.key instead and it becomes one long name; the commas are what make three. Four ways to hold: < > what it is about, ( ) where it happens, [ ] how you see it, { } what belongs to it.`,check:`frame_and_body`,grow:`Group the parts of one thing so a tool reads them as one.`},{id:`name`,scene:`(desk)`,speaker:`@you`,bubble:`name plate`,layer:`level_2`,try:`#>my_notes`,then:["noticed = `the same door`"],reads:`#> gives the page a name other pages can call. = keeps what you noticed under a word of its own.`,notice:`A name is a handle: editors list it in the outline and find it from any other file.`,check:`frame_address_and_binding`,grow:`Each .spw file in a repository answers to one name; .spw/index.spw routes to them.`},{id:`point`,scene:`(kitchen)`,speaker:`@yesterday`,bubble:`thought`,layer:`level_4`,try:`@yesterday: ~"./yesterday.spw"`,reads:`@ says from where you are looking. ~ keeps yesterday's page within reach without opening it.`,notice:`A citation is a path the tools can follow, and they tell you when it breaks.`,check:`path_ref`,grow:`Link your pages; spw resolve reports every citation as file, route, directory or external.`},{id:`ask`,scene:`(kitchen)`,speaker:`@you`,bubble:`question, with a burst inside`,layer:`level_4`,try:`?["why the same door"]{ !probe{ "count the doors this week" } }`,reads:`? opens a question you can come back and close. Inside it, !probe names the small act that would answer it.`,notice:`A question with a probe is an experiment, not a loose end.`,check:`wonder_with_probe`,grow:`Questions across a repository can be gathered and run; plans keep the answers.`},{id:`grow`,scene:`(repository)`,speaker:`@tools`,bubble:`caption`,layer:`level_4`,try:`spw lint .spw && spw resolve --from .spw`,reads:`In a repository with the workbench mounted, the same moves become files the tools can check.`,notice:`Nothing here commits. Read the diff, then decide.`,check:`commands_pass`,grow:`Add one page, name it, cite it from .spw/index.spw, and ask one question in it.`}].map(e=>Object.freeze({...e,...e.then?{then:Object.freeze([...e.then])}:{}})));Object.freeze({scene:`a ( ) scene: where the panel happens`,speaker:`an @ perspective: whose bubble it is`,bubble:`the operator in front of the word picks the balloon: ~ thought, ? question, ! burst, . statement, #> name plate, no operator a caption`,layer:`how far the line has become structure, from the ladder in apposition.spw: level_1 words, level_2 a named datum, level_3 a reading pinned beside something, level_4 structure`}),Object.freeze({parses:`success is true`,operation_before_word:`an Operation node whose operator is one of ~ ? ! * . ^ # & = % $ applies to an Identifier (its operatorLabel); @ before a word parses as a Reference node, which also counts`,frame_and_body:`an Expression carries a Frame (with a Parameter) and a Body whose Sequence holds at least two parts; tight dots (hinge.frame.key) lex as one identifier, so they are one part`,frame_address_and_binding:`a #> Particle, and for the then line an Operation whose operator is =`,path_ref:`a Binding whose key is a Reference (@name) and whose value holds a PathRef`,wonder_with_probe:`an Operation on ? with a Frame and a Body, and inside the Body an Operation on ! named probe`,commands_pass:`both commands exit 0; terminal and agent hosts only`});const Pa=Object.freeze({"~":`thought`,"?":`question`,"!":`burst`,".":`statement`,"#>":`nameplate`}),Fa=Object.freeze({caption:`caption`,thought:`thought`,question:`question`,burst:`burst`,statement:`statement`,nameplate:`name plate`});Object.freeze({level_1:`words`,level_2:`a named datum`,level_3:`a reading pinned beside something`,level_4:`structure`});const Ia=e=>e.bubble.split(`,`)[0].trim().replace(/\s+/g,``),La=Object.freeze({steps:Na.map(e=>({id:e.id,check:e.check,balloon:Ia(e)})),operators:Z.map(({sigil:e,name:t,reads:n})=>({sigil:e,name:t,reads:n})),containers:$r.map(({open:e,close:t,name:n,reads:r})=>({open:e,close:t,name:n,reads:r})),particles:ei,balloons:Pa,balloonWords:Fa});function Ra(e){let t=new Map(e.operators.map(e=>[e.sigil,e])),n=new Map(e.containers.map(e=>[e.open,e])),r=new Map(e.steps.map(e=>[e.id,e])),i=/* @__PURE__ */ new Set([`~`,`?`,`!`,`*`,`.`,`^`,`#`,`&`,`=`,`%`,`$`]),a=e=>String(e).replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`),o=e=>typeof e.type==`string`&&e.type[0]===e.type[0].toUpperCase()&&e.type!==e.type.toUpperCase(),s=e=>{let t=[],n=e=>{if(e&&typeof e==`object`){if(Array.isArray(e)){e.forEach(n);return}o(e)&&t.push(e);for(let t of Object.keys(e))t!==`span`&&n(e[t])}};return n(e),t},c=(e,t)=>e.type===`Operation`&&!!e.operator&&e.operator.value===t,l=e=>e.operatorLabel&&e.operatorLabel.type===`IDENTIFIER`?e.operatorLabel.value:``,u=e=>e.body.sequence&&e.body.sequence.type===`Sequence`?e.body.sequence.expressions.length:0,d={parses:e=>e.success===!0?{pass:!0,says:`Spw read the line.`}:{pass:!1,says:`Spw could not read this line.`},operation_before_word:(e,t)=>{let n=t.find(e=>e.type===`Operation`&&e.operator&&i.has(e.operator.value)&&l(e));if(n)return{pass:!0,says:`${n.operator.value} is in front of ${l(n)}, and says what ${l(n)} is doing.`};let r=t.find(e=>e.type===`Reference`);return r?{pass:!0,says:`@ is in front of ${r.raw||`the word`}, and says from where you are looking.`}:{pass:!1,says:`No mark in front of a word yet. Put ~, ? or ! right before a word, with no space.`}},frame_and_body:(e,t)=>{let n=t.filter(e=>e.type===`Expression`&&e.frame&&e.frame.type===`Frame`&&(e.frame.content||[]).some(e=>e&&e.type===`Parameter`)&&e.body&&e.body.type===`Body`),r=n.find(e=>u(e)>=2);return r?{pass:!0,says:`A way of seeing in [ ], and ${u(r)} parts held in { }.`}:n.length?{pass:!1,says:`The braces hold one part. Words joined by dots read as one name; a comma keeps the parts apart.`}:{pass:!1,says:`No [ ] and { } after a word yet. Put [ ] and then { } right after it.`}},frame_address_and_binding:(e,t)=>{let n=t.find(e=>e.type===`Particle`&&e.aim===`>`&&e.token&&e.token.value.slice(0,2)===`#>`);return n?{pass:!0,says:`#> names this page${n.name?` ${n.name.value}`:``}, so other pages can call it.`}:t.some(e=>c(e,`=`))?{pass:!0,says:`= keeps a value under a word of its own.`}:{pass:!1,says:"No #> name and no = yet. Try #>a_name, or a_name = `a value`."}},path_ref:(e,t)=>{let n=t.find(e=>e.type===`Binding`&&e.key&&e.key.type===`Reference`&&s(e.value).some(e=>e.type===`PathRef`));if(!n)return{pass:!1,says:`No citation yet. Try @a_name: ~"./a-page.spw".`};let r=s(n.value).find(e=>e.type===`PathRef`),i=r.path&&r.path.token?r.path.token.value:`a path`;return{pass:!0,says:`@${n.key.raw||``} keeps ${i} within reach, as a path the tools can follow.`}},wonder_with_probe:(e,t)=>{let n=t.filter(e=>c(e,`?`)&&e.frame&&e.frame.type===`Frame`&&e.body&&e.body.type===`Body`);return n.some(e=>s(e.body).some(e=>c(e,`!`)&&l(e)===`probe`))?{pass:!0,says:`A question, and inside it a probe that would answer it.`}:n.length?{pass:!1,says:`A question with braces, but no !probe inside them yet.`}:{pass:!1,says:`No question with a probe yet. Try ?["a question"]{ !probe{ "what to try" } }.`}}};function f(i,a,o){let c=r.get(a),l=String(o??``),u={step:a,line:l,state:`empty`,says:``,balloon:c?c.balloon:`caption`,operators:[],containers:[],prose:!1};if(!c||!(c.check in d||c.check===`commands_pass`))return{...u,state:`fail`,says:`There is no panel by that name.`};if(c.check===`commands_pass`)return{...u,state:`terminal`,says:`In a repository with the workbench mounted, both commands should exit 0. They run in a terminal; this page does not run them.`};if(!l.trim())return{...u,says:`Write a line, and Spw reads it here.`};let f;try{f=i(l)}catch{return{...u,state:`fail`,says:`The parser stopped on this line.`}}let p=d[c.check](f,s(f.ast));u.state=p.pass?`pass`:`fail`,u.says=p.says,u.prose=!!(f.completeness&&f.completeness.proseFallback);let m=(f.tokens||[]).filter(e=>e.type!==`WHITESPACE`&&e.type!==`COMMENT`&&e.type!==`EOF`),h=m[0]?m[0].type===`PARTICLE`?m[0].value.slice(0,2):m[0].type===`OPERATOR`?m[0].value:``:``;e.balloons[h]&&(u.balloon=e.balloons[h]);let g=/* @__PURE__ */ new Set;for(let r of m)if(r.type===`OPERATOR`&&!g.has(r.value)){g.add(r.value);let e=t.get(r.value);u.operators.push(e?{sigil:e.sigil,name:e.name,reads:e.reads}:{sigil:r.value,name:``,reads:`An operator this guide does not name yet.`})}else if(r.type===`PARTICLE`&&!g.has(r.value.slice(0,2))){let n=r.value.slice(0,2),i=t.get(n[0]);g.add(n),u.operators.push({sigil:n,name:i?i.name:``,reads:e.particles[r.kind]||(i?i.reads:``)})}else if((r.type===`CONTAINER_OPEN`||r.type===`CAPSULE_OPEN`)&&n.has(r.value)&&!g.has(r.value)){g.add(r.value);let e=n.get(r.value);u.containers.push({pair:`${e.open} ${e.close}`,name:e.name,reads:e.reads})}let _=l.match(/\{([^{}]*)\}/),v=_&&u.containers.find(e=>e.name===`definition`);if(v){let e=_[1];if(e.includes(`,`)){let t=e.split(`,`).map(e=>e.trim()).filter(Boolean).length;v.count=`${t} part${t===1?``:`s`}`}else e.includes(`.`)?v.count=`1 name`:e.trim()&&(v.count=`1 part`)}return u}let p={pass:`Passes.`,fail:`Not yet.`,empty:`Empty.`,terminal:`Runs in a terminal.`};function m(e){let t=a(e.step),n=e.state===`pass`?``:` ${a(e.says)}`,r=`<p class="check" id="check-${t}" data-state="${e.state}"><strong>${p[e.state]}</strong>${n}</p>`;if(e.state===`terminal`)return`${r}<p class="note"><a href="/install">Install the workbench</a>, or give an agent <a href="/init">the recipe</a>; it ends with this panel.</p>`;if(e.state===`empty`)return r;let i=[...e.operators.map(e=>`<li><code class="mark">${a(e.sigil)}</code><span>${e.name?`<a href="/#op-${a(e.name)}">${a(e.name)}</a> `:``}${a(e.reads)}</span></li>`),...e.containers.map(e=>`<li><code class="mark">${a(e.pair)}</code><span><a href="/#brace-${a(e.name)}">${a(e.name)}</a> ${a(e.reads)}${e.count?` <span class="held">${a(e.count)}</span>`:``}</span></li>`)];return r+(i.length?`<ul class="parts" aria-label="What Spw reads in the line">${i.join(``)}</ul>`:`<p class="note">No marks and no braces: Spw keeps these as words.</p>`)+(e.prose?`<p class="note">Something in this line did not close, so Spw kept the line as plain words.</p>`:``)}return{read:f,render:m,balloonWord:t=>e.balloonWords[t]||t}}const za=Ra(La);function Ba(e,t){return za.read(Ur,e,String(t??``).slice(0,400))}const Va=e=>za.render(e);function Ha(e=11,t=12,n=4){let r=()=>`calc(100% - ${e}px)`,i=[];for(let n=0;n<=t;n+=1)i.push([`${(n/t*100).toFixed(2)}%`,n%2?`${e}px`:`0`]);for(let e=1;e<=n;e+=1)i.push([e%2?r():`100%`,`${(e/n*100).toFixed(2)}%`]);for(let e=1;e<=t;e+=1)i.push([`${((1-e/t)*100).toFixed(2)}%`,e%2?r():`100%`]);for(let t=1;t<n;t+=1)i.push([t%2?`${e}px`:`0`,`${((1-t/n)*100).toFixed(2)}%`]);return`polygon(${i.map(([e,t])=>`${e} ${t}`).join(`, `)})`}`${Ha()}`;function Ua(e){let t=(e,t)=>{let n=Na[e];if(!n)return``;let r=`<span class="n">${e+1}</span> ${Y(n.id)}`;return`<a href="#${Y(n.id)}" rel="${t}">${t===`prev`?`← ${r}`:`${r} →`}</a>`};return`
    <nav class="edges" aria-label="Panels">${t(e-1,`prev`)}${t(e+1,`next`)}</nav>`}function Wa(e,t){let n=[e.try,...e.then],r=Math.min(...n.map(e=>e.length)),i=0;for(;i<r&&n.every(e=>e[i]===n[0][i]);)i+=1;let a=0;for(;a<r-i&&n.every(e=>e[e.length-1-a]===n[0][n[0].length-1-a]);)a+=1;if(!i&&!a)return null;let o=n.map(n=>{let r=n.slice(i,n.length-a),o=r.length===n.length?Y(n):`${Y(n.slice(0,i))}<mark>${Y(r)}</mark>${Y(n.slice(n.length-a))}`,s=Ba(e.id,n),c=s.operators[0],l=c?`${c.name?`<a href="/#op-${Y(c.name)}">${Y(c.name)}</a> `:``}${Y(c.reads)}`:Y(s.says);return`<li${n===t?` aria-current="true"`:``}><a class="try" href="/read?step=${encodeURIComponent(e.id)}&amp;line=${encodeURIComponent(n)}" data-then="${Y(e.id)}"><code>${o}</code></a><span class="said">${l}</span></li>`});return`
    <ul class="nuance" aria-label="${Y(n.join(`, `))}">
      ${o.join(`
      `)}
    </ul>`}const Ga=e=>Math.min(5,Math.max(1,Math.ceil(String(e).length/26))),Ka=/* @__PURE__ */ new Set([`act`,`hold`]),qa=e=>/^[a-z][a-z0-9_]{0,23}$/.test(String(e||``).trim().toLowerCase())?String(e).trim().toLowerCase():``;function Ja(e,t){if(!t||t===`door`)return e;let n=e=>e.replace(/\bdoor\b/g,t);return{...e,try:n(e.try),...e.then?{then:e.then.map(n)}:{}}}function Ya(e,{index:t,line:n=e.try,heading:r=`h2`,word:i=``}){let a=r===`h1`?`/learn${i?`?word=${encodeURIComponent(i)}`:``}`:``,o=Y(e.id),s=i?`&amp;word=${encodeURIComponent(i)}`:``,c=e.check===`commands_pass`,l=Ba(e.id,n),u=e.then?Wa(e,n):null,d=u||!e.then?[]:e.then.map(t=>`<a href="/read?step=${encodeURIComponent(e.id)}&amp;line=${encodeURIComponent(t)}${s}" data-then="${o}">${Y(t)}</a>`);return`<section class="step" id="${o}" aria-labelledby="${o}-title">
    <div class="panel-head">
      <${r} id="${o}-title"><a class="n" href="${a}#${o}">${t+1}</a> ${o}</${r}>
      <p class="scene"><span class="sr-only">Scene: </span>${Y(e.scene)}</p>
    </div>
    <form class="line" id="form-${o}" method="get" action="/read">
      <input type="hidden" name="step" value="${o}">${i?`\n      <input type="hidden" name="word" value="${Y(i)}">`:``}
      <label class="speaker" for="line-${o}"><span class="who">${Y(e.speaker)}</span> <span class="kind">${Y(Fa[l.balloon]||l.balloon)}</span><span class="sr-only"> balloon, ${c?`the commands`:`your line`}</span></label>
      <div class="balloon" data-bubble="${Y(l.balloon)}">
        <textarea id="line-${o}" name="line" rows="${Ga(n)}" maxlength="400" spellcheck="false" autocomplete="off" autocapitalize="none" autocorrect="off" enterkeyhint="go" aria-describedby="check-${o}">${Y(n)}</textarea>
      </div>
      <div class="line-actions">
        <button type="submit">Read</button>${c?``:`${Ka.has(e.id)?`
        <button type="submit" class="quiet-button" formaction="/pivot">Pivot it</button>`:``}
        <a class="quiet-button" data-canvas href="/canvas?line=${encodeURIComponent(n)}" target="_blank" rel="noopener" title="Open this line on factshift.center's canvas">Canvas ↗</a>`}
        ${d.length?`<p class="then">Then try ${d.join(` and `)}.</p>`:``}
      </div>
    </form>
    <div class="reading" id="reading-${o}">${Va(l)}</div>${u||``}${a?``:Ua(t)}
  </section>`}export{Ji as BUILD_DEFAULTS,Na as STEPS,da as buildFrom,ja as buildSurface,qa as carriedWord,aa as focusLines,oa as focusSlots,ya as formatScript,ma as safeName,Ya as stepSurface,Ja as withWord};