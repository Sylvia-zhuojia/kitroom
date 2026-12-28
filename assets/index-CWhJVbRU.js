import{StrictMode as e,useEffect as a,useId as p,useRef as v,useState as i}from"react";import{createRoot as t}from"react-dom/client";import{AlignCenter as o,AlignLeft as s,AlignRight as c,ArrowDown as l,ArrowUp as u,ArrowUpDown as d,ArrowUpRight as f,Bell as n,BellRing as m,Bold as h,BookOpen as g,Bookmark as _,CalendarDays as r,ChartNoAxesCombined as y,Check as b,ChevronDown as x,ChevronLeft as S,ChevronRight as C,Clipboard as w,Cloud as T,CloudUpload as E,CodeXml as ee,Copy as D,Download as te,Ellipsis as O,Eye as k,EyeOff as A,FileCheck2 as ne,FileDown as re,FilePlus2 as j,FileSpreadsheet as M,FileText as N,Files as ie,Flag as ae,FolderOpen as oe,GalleryHorizontal as se,Grip as ce,GripVertical as le,Heart as ue,Home as de,Images as et,Italic as tt,Layers as nt,LayoutGrid as rt,List as it,Lock as at,Maximize2 as ot,MessageSquareText as st,Minus as ct,Moon as lt,MousePointer2 as ut,Palette as dt,PanelsTopLeft as en,Pause as tn,Play as nn,Plus as rn,RectangleEllipsis as an,RotateCcw as on,Search as P,Settings as sn,Smile as cn,Sparkle as ln,Sparkles as un,Star as F,Sun as dn,Table2 as er,Terminal as tr,Trash2 as nr,TrendingUp as rr,TriangleAlert as ir,Underline as ar,UserRound as or,Users as sr,WifiOff as cr,X}from"lucide-react";import{Toaster as L,toast as R}from"sonner";import{DayPicker as z}from"react-day-picker";import{zhCN as lr}from"react-day-picker/locale";import{Fragment as B,jsx as V,jsxs as H}from"react/jsx-runtime";import ur from"embla-carousel-react";import{Accordion as U,Checkbox as dr,Collapsible as ei,Progress as ti,RadioGroup as W,ScrollArea as G,Slider as K,Switch as ni,Tabs as q,Toggle as ri,ToggleGroup as J}from"radix-ui";import Y from"@number-flow/react";import{columnVisibilityFeature as ii,createSortedRowModel as ai,rowSelectionFeature as oi,rowSortingFeature as si,sortFn_basic as ci,tableFeatures as li,useTable as ui}from"@tanstack/react-table";import{useDropzone as di}from"react-dropzone";import{Command as I}from"cmdk";import{OTPInput as ea,REGEXP_ONLY_DIGITS as ta,REGEXP_ONLY_DIGITS_AND_CHARS as na}from"input-otp";import{DragDropProvider as ra}from"@dnd-kit/react";import{isSortable as ia,useSortable as aa}from"@dnd-kit/react/sortable";import{autoUpdate as oa,flip as sa,offset as ca,safePolygon as la,shift as ua,useClick as da,useClientPoint as eo,useDismiss as to,useFloating as no,useFocus as ro,useHover as io,useInteractions as ao,useRole as oo}from"@floating-ui/react";var so=Object.defineProperty,Z=(e,t)=>{let n=Object.setPrototypeOf({},null);for(var r in e)so(n,r,{get:e[r],enumerable:!0});return t&1||so(n,Symbol.toStringTag,{value:`Module`}),t&2?n:Object.preventExtensions(n)},co=Z({Calendar:()=>lo});function lo({preset:e=`range`}){let t=new Date,n=e=>new Date(t.getFullYear(),t.getMonth(),e),[r,a]=i(e===`events`?n(12):e===`weekday`&&[0,6].includes(t.getDay())?n(t.getDate()+(t.getDay()===0?1:2)):t),[o,s]=i([n(6),n(12)]),[c,l]=i(e===`week`?void 0:{from:n(8),to:n(13)}),u={3:`周会`,12:`设计评审`,22:`版本发布`},d={locale:lr,showOutsideDays:!0,fixedWeeks:!0};return V(`div`,{className:`kr-calendar extra-date`,"data-view":e,children:e===`multi`?V(z,{...d,mode:`multiple`,max:3,selected:o,onSelect:e=>s(e||[])}):e===`range`||e===`week`?V(z,{...d,mode:`range`,min:1,selected:c,onSelect:(t,n)=>{if(e===`range`){l(c?.to?{from:n,to:void 0}:t);return}let r=new Date(n);r.setDate(n.getDate()-(n.getDay()+6)%7);let i=new Date(r);i.setDate(r.getDate()+6),l({from:r,to:i})}}):V(z,{...d,mode:`single`,required:!0,selected:r,onSelect:a,disabled:e===`weekday`?{dayOfWeek:[0,6]}:e===`future`?{before:t}:void 0,captionLayout:e===`month`?`dropdown`:`label`,startMonth:new Date(t.getFullYear()-10,0),endMonth:new Date(t.getFullYear()+10,11),modifiers:{event:t=>e===`events`&&!!u[t.getDate()]},modifiersClassNames:{event:`fx-event`},footer:e===`events`?r.toLocaleDateString()+` · `+(u[r.getDate()]||`当天空闲`):void 0})})}var uo=Z({Carousel:()=>ts}),es=[`暮色山巅`,`湖畔小屋`,`沙丘漫步`];function ts({preset:e=`thumbs`,images:t=[`./landscapes/peaks.jpg`,`./landscapes/lake.jpg`,`./landscapes/dunes.jpg`]}){let n=e===`film`,r=e===`story`,o=e===`vertical`,s=e===`quote`,[c,l]=ur({loop:!n&&!r,axis:o?`y`:`x`,dragFree:n}),[u,d]=i(0),[f,p]=i(!1),[m,h]=i(0),g=n?[...t,...t]:t;return a(()=>{if(!l)return;let e=()=>d(l.selectedScrollSnap()),t=()=>h(Math.min(1,Math.max(0,l.scrollProgress()))),r=()=>p(!1),i=f?setInterval(()=>l.scrollNext(),3e3):void 0;return l.on(`select`,e).on(`pointerDown`,r),n&&l.on(`scroll`,t),()=>{clearInterval(i),l.off(`select`,e).off(`pointerDown`,r).off(`scroll`,t)}},[l,f,n]),H(`div`,{className:`fx slides`,"data-view":e,children:[V(`div`,{ref:c,children:V(`div`,{children:g.map((t,n)=>V(`div`,{className:`slide`,children:r?H(B,{children:[H(`b`,{children:[`0`,n+1]}),V(`strong`,{children:[`创建项目`,`选择组件`,`分享成果`][n]}),V(`span`,{children:[`输入项目名称并选择模板`,`按功能挑选交互示例`,`复制提示词给你的 AI`][n]})]}):s?H(B,{children:[H(`strong`,{children:[`“`,[`找组件的时间少了一半。`,`键盘就能完成整个流程。`,`终于能直接预览动效了。`][n],`”`]}),H(`span`,{children:[V(`i`,{children:[`林`,`雨`,`夏`][n]}),[`小林 · 设计师`,`小雨 · 产品经理`,`小夏 · 工程师`][n]]})]}):H(B,{children:[V(`img`,{draggable:!1,src:t,alt:es[n%3]}),[`auto`,`caption`].includes(e)&&H(`b`,{children:[`0`,n+1,`　`,es[n]]})]})},n))})}),n?V(`progress`,{value:m,max:`1`}):r?H(`div`,{className:`row`,children:[V(`button`,{disabled:!u,onClick:()=>l?.scrollPrev(),children:`上一步`}),V(`button`,{className:`primary`,onClick:()=>u===2?l?.scrollTo(0):l?.scrollNext(),children:u===2?`重新开始`:`下一步`})]}):e===`thumbs`||s?V(`div`,{className:`thumbs`,children:t.map((e,t)=>V(`button`,{"aria-label":`跳到第`+(t+1)+`张`,"aria-pressed":u===t,onClick:()=>l?.scrollTo(t),children:!s&&V(`img`,{src:e,alt:``})},t))}):H(`div`,{className:`arrows`,children:[V(`button`,{"aria-label":`上一张`,onClick:()=>l?.scrollPrev(),children:V(S,{size:18})}),e===`auto`&&V(`button`,{"aria-label":f?`暂停`:`播放`,onClick:()=>p(!f),children:V(f?tn:nn,{size:16})}),V(`button`,{"aria-label":`下一张`,onClick:()=>l?.scrollNext(),children:V(C,{size:18})})]})]})}var ns=Z({Controls:()=>rs});function rs({preset:e=`volume`}){let t=e===`budget`,[n,r]=i(t?[120,360]:[65]),[l,u]=i([`完成原型`]),[d,f]=i(35),[p,m]=i(!1),[g,v]=i(e===`size`?`M`:`left`),[y,x]=i([`bold`]);a(()=>{if(e!==`meter`||!p)return;let t=setTimeout(()=>{f(d+1),d===99&&m(!1)},65);return()=>clearTimeout(t)},[p,d,e]);let S=e=>V(ti.Root,{className:`meter`,value:e,children:V(ti.Indicator,{style:{width:e+`%`}})}),C=e===`align`;return V(`div`,{className:`fx controls`,"data-view":e,children:t||e===`volume`?H(B,{children:[H(`div`,{className:`row`,children:[V(`b`,{children:t?`预算范围`:`音量`}),V(`em`,{children:t?`¥`+n.join(` – ¥`):n[0]+`%`})]}),H(K.Root,{className:`slider`,value:n,onValueChange:r,max:t?500:100,step:t?10:1,minStepsBetweenThumbs:1,children:[V(K.Track,{children:V(K.Range,{})}),n.map((e,n)=>V(K.Thumb,{"aria-label":t?n?`上限`:`下限`:`音量`},n))]})]}):e===`switches`?[`推送通知`,`电子邮件`,`短信提醒`].map((e,t)=>H(`label`,{className:`row`,children:[e,V(ni.Root,{className:`switcher`,defaultChecked:t!==1,children:V(ni.Thumb,{})})]},e)):e===`plan`?V(W.Root,{defaultValue:`专业版`,children:[`基础版`,`专业版`].map((e,t)=>H(`label`,{className:`row`,children:[V(`b`,{children:e}),` ¥`,t?39:9,` / 月`,` `,V(W.Item,{value:e,children:V(W.Indicator,{})})]},e))}):e===`tasks`?H(B,{children:[S(l.length/3*100),H(`small`,{children:[`已完成 `,l.length,` / 3`]}),[`完成原型`,`确认配色`,`发布更新`].map(e=>H(`label`,{children:[V(dr.Root,{checked:l.includes(e),onCheckedChange:t=>u(t?[...l,e]:l.filter(t=>t!==e)),children:V(dr.Indicator,{children:V(b,{size:13})})}),` `,e]},e))]}):e===`meter`?H(B,{children:[H(`div`,{className:`row`,children:[V(`b`,{children:`上传演示`}),d,`%`]}),S(d),V(`button`,{className:`primary`,onClick:()=>{d>=100&&f(0),m(!p)},children:p?`暂停`:d===100?`重播`:`开始`})]}):e===`favorite`?H(ri.Root,{className:`bookmark`,pressed:p,onPressedChange:m,children:[V(_,{size:19,fill:p?`currentColor`:`none`}),p?`已收藏`:`收藏`]}):e===`style`?H(B,{children:[V(J.Root,{className:`segments`,type:`multiple`,value:y,onValueChange:x,children:[h,tt,ar].map((e,t)=>V(J.Item,{"aria-label":[`粗体`,`斜体`,`下划线`][t],value:[`bold`,`italic`,`underline`][t],children:V(e,{size:17})},t))}),V(`span`,{style:{fontSize:18,fontWeight:y.includes(`bold`)?700:400,fontStyle:y.includes(`italic`)?`italic`:`normal`,textDecoration:y.includes(`underline`)?`underline`:`none`},children:`Kitroom Studio`})]}):H(B,{children:[V(J.Root,{className:`segments`,type:`single`,value:g,onValueChange:e=>e&&v(e),children:(C?[`left`,`center`,`right`]:[`S`,`M`,`L`,`XL`]).map((e,t)=>{let n=[s,o,c][t];return V(J.Item,{value:e,disabled:e===`XL`,"aria-label":C?[`左对齐`,`居中`,`右对齐`][t]:e,children:C?V(n,{size:17}):e},e)})}),C?H(`span`,{style:{textAlign:g},children:[`山间的风`,V(`br`,{}),`吹过清晨的湖面。`]}):H(`small`,{children:[`已选 `,g,` · XL 缺货`]})]})})}var is=Z({Counter:()=>os}),as={price:0,stepper:2,timer:65,percent:60,heart:999,balance:1874.25,temperature:24};function os({preset:e=`price`}){let[t,n]=i(as[e]),[r,o]=i(!1);a(()=>{if(e!==`timer`||!r||!t)return;let i=setTimeout(()=>{n(t-1),t===1&&o(!1)},1e3);return()=>clearTimeout(i)},[r,t,e]);let s={style:`currency`,currency:`CNY`},c={minimumIntegerDigits:2},l=e===`temperature`,u=e=>n(t+e),d=(e,t=``)=>V(Y,{value:e,suffix:t,locales:`en-US`});return e===`percent`?V(`button`,{className:`fx ring`,"aria-label":`推进进度`,onClick:()=>n((t+20)%120),style:{background:`conic-gradient(#7950ed `+t+`%,#fff 0)`},children:V(`b`,{children:d(t,`%`)})}):V(`div`,{className:`fx flow`,"data-view":e,children:e===`price`?H(B,{children:[V(`div`,{className:`segments`,children:[`月付`,`年付`].map((e,r)=>V(`button`,{"aria-pressed":t===r,onClick:()=>n(r),children:e},e))}),H(`b`,{children:[V(Y,{value:t?299:32,prefix:`¥`}),H(`small`,{children:[` / `,t?`年`:`月`]})]})]}):e===`timer`?H(B,{children:[H(`b`,{children:[V(Y,{value:Math.floor(t/60),format:c}),`:`,V(Y,{value:t%60,format:c})]}),H(`div`,{className:`row`,children:[V(`button`,{className:`primary`,onClick:()=>{t||n(65),o(!r)},children:r?`暂停`:t===65?`开始`:`继续`}),V(`button`,{"aria-label":`重置`,onClick:()=>{n(65),o(!1)},children:V(on,{size:17})})]})]}):e===`heart`?H(`button`,{className:`row`,"aria-label":`点赞`,"aria-pressed":r,onClick:()=>{u(r?-1:1),o(!r)},children:[V(ue,{size:32,fill:r?`#ee476d`:`none`,color:r?`#ee476d`:`#ada7b9`}),V(`b`,{children:d(t)})]}):e===`balance`?H(B,{children:[H(`div`,{className:`row`,children:[`钱包余额`,V(`button`,{"aria-label":`切换余额可见性`,onClick:()=>o(!r),children:V(r?A:k,{size:17})})]}),V(`b`,{children:r?`****`:V(Y,{locales:`zh-CN`,value:t,format:s})}),V(`button`,{onClick:()=>u(128.5),children:`模拟入账 +128.50`})]}):H(B,{children:[H(`div`,{className:`row`,children:[V(`button`,{"aria-label":`减少`,disabled:t<=(l?16:1),onClick:()=>u(-1),children:V(ct,{size:17})}),V(`b`,{children:l?d(r?+(t*1.8+32).toFixed(1):t,r?`°F`:`°C`):d(t)}),V(`button`,{"aria-label":`增加`,disabled:t>=(l?30:9),onClick:()=>u(1),children:V(rn,{size:17})})]}),l?H(`button`,{onClick:()=>o(!r),children:[`切换为 `,r?`摄氏`:`华氏`]}):H(`span`,{children:[`合计`,` `,V(Y,{value:t*29.9,locales:`zh-CN`,format:s})]})]})})}var ss=Z({DataTable:()=>ds}),cs=[`设计系统`,`产品文档`,`交互原型`,`品牌设计`,`视觉探索`,`需求文档`].map((e,t)=>({name:e,state:[`进行中`,`已完成`,`待开始`][t%3],percent:[72,100,0,36,100,0][t]})),ls=li({rowSelectionFeature:oi,columnVisibilityFeature:ii}),us=[{accessorKey:`name`,header:`项目`},{accessorKey:`state`,header:`状态`},{accessorKey:`percent`,header:`进度`}];function ds({preset:e=`search`}){let[t,n]=i(cs),[r,a]=i(``),[o,s]=i(0),[c,l]=i(``),u=e===`select`,d=e===`expand`,f=t.filter(t=>e===`filter`?t.state.includes(r):t.name.includes(r.trim())),p=ui({features:ls,columns:us,data:f.slice(o*3,o*3+3),getRowId:e=>e.name});return H(`div`,{className:`fx dataset`,children:[e===`search`&&V(`input`,{type:`search`,"aria-label":`搜索项目名`,placeholder:`搜索项目名…`,value:r,onChange:e=>a(e.target.value)}),e===`filter`&&V(`div`,{className:`segments`,children:[``,`进行中`,`已完成`,`待开始`].map(e=>V(`button`,{"aria-pressed":r===e,onClick:()=>a(e),children:e||`全部`},e))}),e===`columns`&&V(`div`,{className:`row`,children:[`state`,`percent`].map((e,t)=>H(`label`,{children:[V(`input`,{type:`checkbox`,checked:p.getColumn(e)?.getIsVisible(),onChange:()=>p.getColumn(e)?.toggleVisibility()}),`显示`,[`状态`,`进度`][t]]},e))}),H(`table`,{children:[V(`thead`,{children:H(`tr`,{children:[u&&V(`th`,{children:V(`input`,{type:`checkbox`,"aria-label":`全选`,checked:p.getIsAllRowsSelected(),onChange:()=>p.toggleAllRowsSelected()})}),p.getHeaderGroups()[0].headers.map(e=>V(`th`,{children:V(p.FlexRender,{header:e})},e.id))]})}),p.getRowModel().rows.map(r=>H(`tbody`,{children:[H(`tr`,{"data-selected":r.getIsSelected(),children:[u&&V(`td`,{children:V(`input`,{type:`checkbox`,"aria-label":`选择`+r.id,checked:r.getIsSelected(),onChange:()=>r.toggleSelected()})}),r.getVisibleCells().map(i=>V(`td`,{children:i.column.id===`name`&&d?H(`button`,{"aria-expanded":c===r.id,onClick:()=>l(c===r.id?``:r.id),children:[V(C,{size:13}),r.id]}):i.column.id===`percent`?e===`edit`?V(`input`,{type:`number`,"aria-label":r.id+`进度`,min:0,max:100,defaultValue:r.original.percent,onKeyDown:e=>{e.key===`Escape`&&(e.currentTarget.value=String(r.original.percent)),[`Enter`,`Escape`].includes(e.key)&&e.currentTarget.blur()},onBlur:e=>{let i=Math.max(0,Math.min(100,Math.round(+e.target.value)));e.target.value=String(i),n(t.map(e=>e.name===r.id?{...e,percent:i,state:i===100?`已完成`:i?`进行中`:`待开始`}:e))}}):r.original.percent+`%`:String(i.getValue())},i.id))]}),c===r.id&&V(`tr`,{children:H(`td`,{colSpan:3,children:[`剩余 `,100-r.original.percent,`% · `,r.original.name,` 小组`]})})]},r.id))]}),!f.length&&V(`small`,{children:`暂无匹配项目`}),u&&H(`small`,{children:[`已选`,` `,p.getRowModel().rows.filter(e=>e.getIsSelected()).length,` 项`]}),e===`page`&&H(`div`,{className:`row`,children:[V(`button`,{onClick:()=>s(0),disabled:!o,children:`上页`}),o+1,` / 2`,V(`button`,{disabled:!!o,onClick:()=>s(1),children:`下页`})]})]})}var ec=Z({DropArea:()=>rc}),tc={avatar:[or,`选择头像`,`PNG / JPG · 2 MB`],batch:[ie,`批量添加文件`,`最多 3 个 · 每个 10 MB`],pdf:[N,`拖入 PDF 文档`,`仅限 PDF · 10 MB`],paste:[w,`点击选择或粘贴截图`,`聚焦后按 ⌘ / Ctrl + V`],csv:[M,`导入表格`,`CSV 首行预览 · 1 MB`],gallery:[et,`添加图片`,`最多 3 张 · 每张 10 MB`],progress:[E,`模拟上传`,`仅限本地 · 10 MB`]};function nc({file:e}){let[t,n]=i(``);return a(()=>{let t=URL.createObjectURL(e);return n(t),()=>URL.revokeObjectURL(t)},[e]),V(`img`,{src:t||void 0,alt:e.name})}function rc({preset:e=`avatar`}){let[t,n,r]=tc[e],[o,s]=i([]),[c,l]=i(``),[u,d]=i(``),[f,p]=i(0),m=[`avatar`,`gallery`,`paste`].includes(e),h=e===`batch`||e===`gallery`,g=e===`avatar`?2:e===`csv`?1:10,{getInputProps:_,getRootProps:v,isDragActive:y}=di({multiple:h,maxFiles:h?3:1,maxSize:g*1024**2,accept:e===`pdf`?{"application/pdf":[`.pdf`]}:e===`csv`?{"text/csv":[`.csv`]}:e===`avatar`?{"image/jpeg":[`.jpg`,`.jpeg`],"image/png":[`.png`]}:m?{"image/*":[]}:void 0,onDrop:(e,t)=>{s(e),p(0),d(``);let n=t[0]?.errors[0]?.code;l(n===`file-too-large`?`超出 `+g+` MB 上限`:n===`too-many-files`?`最多选择 `+(h?3:1)+` 个`:n?`文件格式不支持`:``)}});return a(()=>{if(!o.length||e!==`csv`)return;let t=!0;return o[0].text().then(e=>{t&&d(e.split(/\r?\n/)[0]||`首行为空`)}).catch(()=>{t&&l(`读取失败`)}),()=>{t=!1}},[o,e]),a(()=>{if(!o.length||e!==`progress`||f===100)return;let t=setTimeout(()=>p(f+5),170);return()=>clearTimeout(t)},[o,e,f]),H(`div`,{className:`fx uploads`,"data-view":e,children:[H(`div`,{...v({role:`button`,"aria-label":n}),children:[V(`input`,{..._()}),e===`avatar`&&o.length?V(nc,{file:o[0]}):V(t,{size:23}),V(`b`,{children:y?`松开文件`:n}),V(`small`,{children:r})]}),c&&V(`small`,{role:`alert`,children:c}),V(`div`,{className:`file-list`,children:o.map((t,n)=>H(`div`,{children:[m&&e!==`avatar`?V(nc,{file:t}):H(`span`,{children:[t.name,` · `,(t.size/1024).toFixed(1),` KB`]}),V(`button`,{"aria-label":`移除 `+t.name,onClick:()=>{s(o.filter(e=>e!==t)),d(``)},children:V(X,{size:13})})]},n))}),u&&V(`code`,{children:u}),e===`progress`&&o.length>0&&H(`div`,{children:[V(`progress`,{max:`100`,value:f}),f===100?`模拟完成`:f+`% · 点叉号取消`]})]})}var ic=Z({Notice:()=>oc}),ac={undo:[nr,`项目草稿`,`删除`],retry:[cr,`网络连接失败`,`重新连接`],sync:[T,`云端同步`,`开始同步`],warning:[ir,`存储空间`,`清理`],queue:[re,`3 份文件`,`批量导出`],dark:[F,`阅读清单`,`添加书签`],invite:[sr,`设计工作区`,`发出邀请`]};function oc({preset:e=`undo`}){let t=p(),[n,r,a]=ac[e],[o,s]=i(``),c=o===`处理中…`,l={id:t,toasterId:t},u=e=>{s(e),R.success(e,l)};function d(){switch(e){case`undo`:s(`已移除`),R(`已删除草稿`,{...l,duration:5e3,action:{label:`撤销`,onClick:()=>u(`已恢复`)}});break;case`sync`:case`retry`:{let t=e===`retry`;s(`处理中…`),R.loading(t?`正在连接…`:`同步中…`,l),setTimeout(()=>u(t?`连接已恢复`:`已同步`),1500);break}case`warning`:u(`清理完成`);break;case`dark`:{let e=o?``:`已添加`;s(e),R(e||`已取消书签`,{...l,invert:!0,position:`bottom-center`});break}case`queue`:[`原型.pdf`,`图标.svg`,`规范.pdf`].forEach((e,n)=>setTimeout(()=>R.success(e+` 已导出`,{toasterId:t,id:t+n}),n*300));break;case`invite`:s(`等待回应`),R(`邀请你加入设计工作区`,{...l,duration:1/0,action:{label:`接受`,onClick:()=>s(`已接受`)},cancel:{label:`忽略`,onClick:()=>s(`已忽略`)},onDismiss:()=>s(`已关闭`)})}}let f=o===`已移除`;return H(`div`,{className:`fx toast-demo`,children:[V(L,{id:t,closeButton:!0,richColors:!0}),H(`div`,{className:`row`,children:[V(n,{color:e===`retry`&&!o?`#e15350`:e===`warning`?`#e9a12c`:`#7250e5`,fill:e===`dark`&&o?`#7250e5`:`none`,size:21}),V(`b`,{children:f?`暂无草稿`:e===`retry`&&o?`网络连接`:r}),V(`small`,{children:o})]}),e===`warning`&&V(`progress`,{max:100,value:o?36:94}),V(`button`,{className:`primary`,disabled:c,onClick:f?()=>s(``):d,children:f?`重置示例`:e===`dark`&&o?`取消书签`:e===`warning`?o?`已用 36%`:`已用 94% · 清理`:a}),e===`warning`&&V(`button`,{onClick:()=>{s(``),R.warning(`空间已用 94%`,{...l,action:{label:`清理`,onClick:d}})},children:`触发预警`}),e===`retry`&&V(`button`,{onClick:()=>{s(``),R.error(`连接失败`,{...l,action:{label:`重试`,onClick:d}})},children:`模拟失败`})]})}var sc=Z({Palette:()=>uc}),cc={pages:[`工作台 home /`,`文档 docs /docs`,`设置 settings /settings`],tags:[`设计`,`前端`,`研究`,`运营`],people:[`小林 设计师`,`小夏 工程师`,`小雨 产品经理`],theme:[`浅色`,`深色`,`紫色`],recent:[`移动端规范`,`原型设计`,`组件文档`],actions:[`剪切`,`粘贴`,`复制链接`,`邀请成员`],icons:[`星形 star`,`太阳 sun`,`月亮 moon`,`爱心 heart`,`云朵 cloud`,`主页 home`]},lc=[F,dn,lt,ue,T,de];function uc({preset:e=`pages`,onSelect:t}){let[n,r]=i(`__idle__`),[a,o]=i(``),[s,c]=i(cc[e]),[l,u]=i([]),d=l[0]||``,f=lc[s.indexOf(d)],p=n=>{let r=s.indexOf(n),i=lc[r],[a,d,f]=n.split(` `);return H(I.Item,{value:n,onSelect:()=>function(n){e===`recent`&&c([n,...s.filter(e=>e!==n)]),u(e===`tags`?l.includes(n)?l.filter(e=>e!==n):[...l,n]:[n]),o(``),t?.(n)}(n),children:[e===`icons`?V(i,{size:17}):e===`theme`?V(`i`,{style:{background:[`#ddd`,`#343140`,`#9064ed`][r]}}):e===`people`?V(`i`,{children:a.slice(-1)}):null,a,l.includes(n)?V(b,{size:13}):V(`small`,{children:f||d}),e===`recent`&&V(`button`,{"aria-label":`移除`+n,onClick:e=>{e.stopPropagation(),c(s.filter(e=>e!==n)),u([])},children:V(X,{size:14})})]},n)};return H(I,{value:n,onValueChange:r,onFocus:()=>{n===`__idle__`&&r(s[0]||``)},className:`fx command`,"data-view":e,"data-color":e===`theme`?d:``,loop:!0,label:`搜索面板`,children:[H(`div`,{className:`row`,children:[V(P,{size:15}),V(I.Input,{value:a,onValueChange:o,placeholder:e===`recent`?`最近访问`:e===`icons`?`搜索图标 / star`:`输入关键词…`})]}),l.length>0&&H(`div`,{className:`row`,children:[e===`icons`&&f&&V(f,{size:22}),e===`people`?`负责人`:`已选`,l.map(t=>V(`em`,{children:e===`pages`?t.split(` `).pop():t.split(` `)[0]},t))]}),H(I.List,{children:[V(I.Empty,{children:s.length?`未找到结果`:`暂无记录`}),e===`actions`?[`编辑`,`分享`].map((e,t)=>V(I.Group,{heading:e,children:s.slice(t*2,t*2+2).map(p)},e)):s.map(p)]})]})}var dc=Z({Panels:()=>el});function el({preset:e=`faq`}){let[t,n]=i(`#7653ed`),[r,a]=i(0),[o,s]=i(`网格`),[c,l]=i(`标准`),u=e===`faq`,d=e===`tabs`,f=e===`details`,p=u?[[`可以离线使用吗？`,`可以，双击离线文件即可。`],[`如何收藏？`,`点击卡片上的星标。`],[`怎么查看源码？`,`在详情中切换到 TSX。`]]:[[`消息设置`,`接收工作区内的新消息提醒。`],[`外观设置`,`可切换浅色或深色主题。`]],m=d?[`概览`,`进度`,`动态`]:[`月付`,`年付`],h=[`设计`,`研发`,`运营`,`市场`];return V(`div`,{className:`fx panels`,"data-view":e,children:u||e===`sections`?V(U.Root,{...u?{type:`single`,collapsible:!0,defaultValue:`0`}:{type:`multiple`,defaultValue:[`0`]},children:p.map(([e,t],n)=>H(U.Item,{value:String(n),children:[H(U.Trigger,{children:[e,V(x,{size:16})]}),V(U.Content,{children:t})]},n))}):d||e===`billing`?H(q.Root,{defaultValue:m[0],children:[V(q.List,{className:d?`tabs-line`:`segments`,children:m.map(e=>V(q.Trigger,{value:e,children:e},e))}),m.map((e,t)=>V(q.Content,{value:e,children:d?[`移动端改版 · 共 12 项任务`,`已完成 8 项，剩余 4 项`,`刚刚更新了配色方案`][t]:H(B,{children:[V(`strong`,{children:t?`¥288 / 年`:`¥30 / 月`}),V(`small`,{children:t?`年付享八折`:`按月支付`})]})},e))]}):f||e===`bio`?H(ei.Root,{children:[V(`b`,{children:f?`订单合计　¥ 128`:`山谷笔记`}),V(`p`,{children:f?`共 2 件商品`:`雾散开时，山谷里露出了一条小径。`}),V(ei.Content,{children:f?`商品 ¥140 + 配送 ¥8 − 优惠 ¥20`:`沿着石阶往下走，耳边只剩下风声。远处的湖面倒映着白色的山顶。`}),H(ei.Trigger,{children:[V(`span`,{children:f?`费用明细`:`展开全文`}),V(`span`,{children:`收起`}),V(x,{size:14})]})]}):e===`files`?H(G.Root,{type:`always`,children:[V(G.Viewport,{className:`scroll-box`,children:[`项目计划`,`需求文档`,`交互标注`,`发布说明`,`会议记录`,`问题清单`,`验收报告`,`后续迭代`].map((e,t)=>H(`button`,{"aria-pressed":t===r,onClick:()=>a(t),children:[V(N,{size:15}),e,`.pdf`]},e))}),V(G.Scrollbar,{orientation:`vertical`,className:`scroll-bar`,children:V(G.Thumb,{})})]}):e===`colors`?H(B,{children:[H(`div`,{className:`sample`,style:{background:t+`19`,color:t},children:[V(`b`,{children:`主题色`}),V(`span`,{style:{background:t},children:`预览`})]}),V(W.Root,{orientation:`horizontal`,className:`row`,value:t,onValueChange:n,children:[`#7653ed`,`#1678db`,`#108566`,`#cf4463`,`#94561f`].map((e,t)=>V(W.Item,{value:e,"aria-label":[`紫色`,`蓝色`,`绿色`,`红色`,`棕色`][t],style:{background:e},children:V(W.Indicator,{children:V(b,{size:15})})},e))})]}):e===`density`?H(B,{children:[V(J.Root,{type:`single`,className:`segments`,value:c,onValueChange:e=>e&&l(e),children:[`紧凑`,`标准`,`宽松`].map(e=>V(J.Item,{value:e,children:e},e))}),h.slice(0,3).map(e=>H(`div`,{className:`density`,style:{paddingBlock:c===`紧凑`?1:c===`标准`?5:8},children:[e,`工作区`]},e))]}):H(B,{children:[H(J.Root,{type:`single`,className:`segments`,value:o,onValueChange:e=>e&&s(e),children:[V(J.Item,{value:`网格`,"aria-label":`网格`,children:V(rt,{size:16})}),V(J.Item,{value:`列表`,"aria-label":`列表`,children:V(it,{size:16})})]}),V(`div`,{className:`views`,style:{gridTemplateColumns:o===`网格`?`1fr 1fr`:`1fr`},children:h.map((e,t)=>V(`button`,{"aria-pressed":r===t,onClick:()=>a(t),children:e},e))})]})})}var tl=Z({Passcode:()=>rl}),nl={pin:`39`,invite:`A7B`,line:`12`,check:``,paste:`J7QX`,resend:``,progress:`7381`};function rl({preset:e=`pin`,verify:t=e=>e===`2468`}){let[n,r]=i(nl[e]),[o,s]=i(0),[c,l]=i(!1);a(()=>{if(o){let e=setTimeout(()=>s(o-1),1e3);return()=>clearTimeout(e)}},[o]);let u=e===`paste`?8:[`pin`,`line`,`check`].includes(e)?4:6,d=e===`paste`||e===`invite`,f=n.length===u,p=f&&e===`check`?t(n)?`正确`:`错误`:``;return H(`div`,{className:`fx code-entry`,"data-view":e,"data-result":p,children:[H(`div`,{className:`row`,children:[V(`b`,{children:{pin:`安全 PIN`,invite:`邀请码`,line:`快速验证`,check:`模拟校验 · 2468`,paste:`兑换码`,resend:`短信验证码`,progress:`验证进度`}[e]}),e===`pin`?V(`button`,{"aria-label":c?`隐藏`:`显示`,onClick:()=>l(!c),children:V(c?A:k,{size:17})}):H(`small`,{children:[n.length,` / `,u]})]}),V(ea,{"aria-label":`模拟输入 `+e,value:n,autoComplete:`off`,inputMode:d?`text`:`numeric`,maxLength:u,pattern:d?na:ta,pasteTransformer:e=>e.replace(/[\s-]/g,``).toUpperCase(),onChange:e=>r(e.toUpperCase()),pushPasswordManagerStrategy:`none`,render:({slots:t})=>V(`div`,{className:`slots`,children:t.map(({isActive:t,char:r},i)=>V(`span`,{"data-active":t||i===n.length,children:e===`pin`&&!c&&r?`●`:r},i))})}),e===`progress`&&V(`progress`,{value:n.length,max:u}),H(`div`,{className:`row`,role:`status`,children:[p?`校验`+p:f?`已填满`:d?`支持粘贴`:`仅限模拟数字`,e===`resend`?V(`button`,{disabled:!!o,onClick:()=>{s(10),r(``)},children:o?o+` 秒`:`发送验证码`}):V(`button`,{onClick:()=>r(``),children:`重填`})]})]})}var il=Z({SortList:()=>ol});function al({id:e,index:t,mode:n,remove:r,src:a,active:o,select:s}){let{ref:c,handleRef:l}=aa({id:e,index:t}),[u,d]=i(e===1),f=[`设计稿`,`文档`,`原型`][e],p=[`grid`,`photos`,`tabs`].includes(n);return V(`div`,{ref:c,className:`sortable-row`,style:n===`grid`?{background:[`#ffffff`,`#fffae3`,`#eae8ff`][e%3]}:void 0,"data-active":o,children:p?V(`button`,{ref:l,onClick:s,children:n===`grid`?e+1:n===`tabs`?f:H(B,{children:[V(`img`,{src:a,alt:f,draggable:!1}),!t&&V(`em`,{children:`封面`})]})}):H(B,{children:[n===`ranking`&&V(`i`,{children:t+1}),n===`checklist`&&V(`input`,{type:`checkbox`,"aria-label":`完成`+f,checked:u,onChange:e=>d(e.target.checked)}),V(`span`,{style:{textDecoration:n===`checklist`&&u?`line-through`:``},children:n===`lock`?`方案 `+(e+1):f}),n===`ranking`&&H(`small`,{children:[[95,83,78][e],` 分`]}),V(`button`,{"aria-label":`移动`+f,ref:l,children:V(le,{size:16})}),n===`remove`&&V(`button`,{"aria-label":`移除`+f,onClick:r,children:V(X,{size:15})})]})})}function ol({preset:e=`grid`,images:t=[`./landscapes/peaks.jpg`,`./landscapes/lake.jpg`,`./landscapes/dunes.jpg`]}){let[n,r]=i(e===`grid`?[0,1,2,3,4,5,6,7,8]:[0,1,2]),[a,o]=i(0);return H(`div`,{className:`fx movable`,"data-view":e,children:[e===`lock`&&H(`b`,{children:[V(at,{size:13}),` 默认方案`]}),V(`div`,{className:`sortable-items`,children:V(ra,{onDragEnd:({operation:{source:e},canceled:t})=>{if(t||!ia(e)||e.index===e.initialIndex)return;let i=n.slice();i.splice(e.index,0,...i.splice(e.initialIndex,1)),r(i)},children:n.map((i,s)=>V(al,{id:i,index:s,mode:e,src:t[i],remove:()=>r(n.filter(e=>e!==i)),active:e===`tabs`&&a===i,select:()=>o(i)},i))})}),e===`tabs`&&V(`b`,{children:[`画板 · 12 个页面`,`文档 · 8 个章节`,`原型 · 3 条流程`][a]}),e===`remove`&&V(`button`,{onClick:()=>r([0,1,2]),children:`恢复全部`})]})}var sl=Z({Tooltip:()=>ll}),cl={menu:[O,`更多操作`],profile:[or,`小夏`],confirm:[nr,`删除草稿`],point:[ut,`移动鼠标`],emoji:[cn,`添加回应`],color:[dt,`选择颜色`],guide:[ae,`开始引导`]};function ll({preset:e=`menu`}){let[t,n]=i(!1),[r,a]=i(``),[o,s]=i(!1),c=e===`point`,l=e===`profile`,u=e===`guide`,{refs:d,floatingStyles:f,context:p}=no({open:t,onOpenChange:e=>{n(e),e||s(!1)},placement:e===`menu`?`bottom`:`top`,whileElementsMounted:oa,middleware:[ca(10),sa(),ua({padding:8})]}),{getReferenceProps:m,getFloatingProps:h}=ao([da(p,{enabled:!c&&!u&&!r.includes(`已删除`)}),io(p,{enabled:l||c,handleClose:l?la():void 0}),ro(p,{enabled:l}),to(p),eo(p,{enabled:c})]),g=cl[e][0],_=cl[e][1],v=e=>{a(e),n(!1),s(!1)};return H(`div`,{className:`fx float`,"data-view":e,children:[u?V(`div`,{className:`row`,children:[`新建`,`发布`].map((e,t)=>V(`button`,{ref:t===Number(o)?d.setReference:void 0,onClick:()=>{s(!!t),n(!0)},children:e},t))}):H(`button`,{ref:d.setReference,...m({onClick:()=>{r.includes(`已删除`)&&a(``)},onPointerMove:e=>{if(c){let t=e.currentTarget.getBoundingClientRect();a(`X `+Math.round(e.clientX-t.left)+` · Y `+Math.round(e.clientY-t.top))}}}),children:[V(g,{color:e===`color`&&r?r:`#7745e8`,size:18}),c?_:r||_]}),t&&V(`div`,{className:`fx-pop`,ref:d.setFloating,style:f,...h(),children:c?r:l?H(B,{children:[V(`i`,{children:`夏`}),`小夏 · 设计师 `,V(`em`,{children:`在线`})]}):u?H(B,{children:[o?`2/2 发布成果`:`1/2 新建项目`,V(`button`,{onClick:()=>o?v(``):s(!0),children:o?`完成`:`下一步`})]}):e===`confirm`?H(B,{children:[`确认删除？`,V(`button`,{onClick:()=>v(``),children:`取消`}),V(`button`,{style:{color:`#c33954`},onClick:()=>v(`已删除 · 恢复`),children:`删除`})]}):(e===`color`?[`#7151ed`,`#dd475d`,`#18ac88`,`#3583ff`,`#f3961d`]:e===`emoji`?[`👍`,`🎉`,`❤️`,`😎`,`👏`]:[`复制副本`,`归档`]).map(t=>V(`button`,{"aria-label":t,onClick:()=>v(t),style:e===`color`?{background:t,width:23,height:23}:{},children:e!==`color`&&t},t))})]})}function ul(){let e=p(),[t,n]=i(!0);function r(){n(!0),R.success(`保存成功`,{description:`你的更改已成功保存。`,toasterId:e})}return H(`div`,{className:`kr-notify`,children:[V(L,{id:e,position:`bottom-right`,richColors:!0,closeButton:!0}),t?H(`div`,{className:`kr-notice`,children:[H(`button`,{onClick:r,"aria-label":`触发保存成功通知`,children:[V(`i`,{children:V(b,{size:16,strokeWidth:3})}),H(`span`,{children:[V(`strong`,{children:`保存成功`}),`你的更改已成功保存。`]})]}),V(`button`,{"aria-label":`关闭示例通知`,onClick:()=>n(!1),children:V(X,{size:16})})]}):H(`button`,{className:`kr-trigger`,onClick:r,children:[V(m,{size:16}),`显示通知`]})]})}var dl=[{name:`新建文件`,icon:j,key:`N`},{name:`打开项目`,icon:oe,key:`O`},{name:`偏好设置`,icon:sn,key:`,`}];function eu({onSelect:e}){let[t,n]=i(`__idle__`),[r,a]=i(``),[o,s]=i(``);function c(t){a(``),s(t),e?.(t)}return H(I,{value:t,onValueChange:n,onFocus:()=>{t===`__idle__`&&n(dl[0].name||``)},className:`kr-palette`,label:`命令面板`,loop:!0,onKeyDown:e=>{e.key===`Escape`&&(a(``),s(``));let t=dl.find(t=>t.key===e.key.toUpperCase());t&&(e.ctrlKey||e.metaKey)&&(e.preventDefault(),c(t.name))},children:[H(`div`,{children:[V(P,{size:16}),V(I.Input,{value:r,onValueChange:e=>{a(e),s(``)},placeholder:`搜索命令或输入…`}),V(`kbd`,{children:`ESC`})]}),H(I.List,{children:[V(I.Empty,{children:`未找到命令`}),dl.map(({name:e,key:t,icon:n})=>H(I.Item,{value:e,onSelect:()=>c(e),children:[V(n,{size:15}),e,o===e?V(b,{size:15}):H(`span`,{children:[`⌘ `,t]})]},e))]})]})}function tu({initial:e=``,onComplete:t}){let[n,r]=i(e);return H(`div`,{className:`kr-otp`,children:[V(ea,{"aria-label":`六位数字验证码`,value:n,onChange:r,onComplete:t,maxLength:6,pattern:ta,inputMode:`numeric`,pushPasswordManagerStrategy:`none`,render:({slots:t,isFocused:r})=>V(`div`,{className:`kr-digits`,children:t.map(({char:t,isActive:i},a)=>V(`span`,{className:i||!r&&a===n.length&&e?`current`:``,children:t},a))})}),n.length===6&&V(`button`,{onClick:()=>r(``),children:`重新输入`})]})}function nu(){let[e,t]=i(0),n=p(),r=[12840,14126,15807,17852][e],a=[[0,9,6,16,11,19,12,15,28,21,25,18,24,34,31,42,36,44,41,52],[3,12,5,13,15,8,12,20,16,25,20,26,31,24,35,30,38,48,41,52],[5,2,8,16,9,13,18,16,23,32,28,34,24,26,39,32,44,38,50,52],[0,9,14,8,9,21,15,23,20,14,23,36,27,31,37,44,35,42,49,52]][e].map((e,t)=>t*10+`,`+(60-e)).join(` `);return H(`button`,{className:`kr-counter`,"aria-label":`更新数值和趋势`,onClick:()=>t((e+1)%4),children:[H(`span`,{children:[V(Y,{value:r,locales:`en-US`}),H(`small`,{children:[V(rr,{size:15}),`+`,((r/1e4-1)*100).toFixed(1),`%`]})]}),H(`svg`,{viewBox:`-4 0 198 75`,"aria-hidden":`true`,children:[V(`defs`,{children:H(`linearGradient`,{id:n,x2:`0`,y2:`1`,children:[V(`stop`,{stopColor:`currentColor`,stopOpacity:`.3`}),V(`stop`,{offset:`1`,stopColor:`currentColor`,stopOpacity:`0`})]})}),V(`polygon`,{points:`0,75 `+a+` 190,75`,fill:`url(#`+n+`)`}),V(`polyline`,{fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`,points:a}),V(`circle`,{cx:`190`,cy:`8`,r:`5`,opacity:`.18`,fill:`currentColor`}),V(`circle`,{cx:`190`,cy:`8`,r:`2.6`,fill:`currentColor`})]})]})}function ru({images:e=[`./landscapes/peaks.jpg`,`./landscapes/lake.jpg`,`./landscapes/dunes.jpg`]}){let[t,n]=ur({loop:!0}),[r,o]=i(0);return a(()=>{if(!n)return;let e=()=>o(n.selectedScrollSnap());return e(),n.on(`select`,e),()=>{n.off(`select`,e)}},[n]),H(`div`,{className:`kr-carousel`,role:`region`,"aria-label":`风景轮播`,children:[V(`div`,{ref:t,children:V(`div`,{className:`kr-track`,children:e.map((e,t)=>V(`div`,{children:V(`img`,{alt:`风景 `+(t+1),src:e})},e))})}),V(`button`,{"aria-label":`上一张`,onClick:()=>n?.scrollPrev(),children:V(S,{size:17})}),V(`button`,{"aria-label":`下一张`,onClick:()=>n?.scrollNext(),children:V(C,{size:17})}),V(`div`,{children:e.map((e,t)=>V(`button`,{"aria-label":`第 `+(t+1)+` 张`,"aria-pressed":r===t,onClick:()=>n?.scrollTo(t)},e))})]})}var iu=[{label:`需求文档`,Icon:N,color:`#527dff`},{label:`界面设计`,Icon:en,color:`#8953ef`},{label:`前端开发`,Icon:ee,color:`#ee9344`}];function au({id:e,index:t,raised:n}){let{ref:r,isDragging:i,handleRef:a}=aa({id:e,index:t}),{label:o,Icon:s,color:c}=iu[e];return V(`div`,{ref:r,style:{zIndex:i?3:+!!n},children:H(`button`,{ref:a,className:i||n?`raised`:``,children:[V(le,{size:16}),V(s,{size:16,color:c}),o]})})}function ou(){let[e,t]=i([0,1,2]),[n,r]=i(!1);return V(`div`,{className:`kr-sort`,children:V(ra,{onDragStart:()=>r(!0),onDragEnd:({operation:n,canceled:i})=>{r(!1);let{source:a}=n;if(i||!ia(a)||a.initialIndex===a.index)return;let o=e.slice(),[s]=o.splice(a.initialIndex,1);o.splice(a.index,0,s),t(o)},children:e.map((e,t)=>V(au,{id:e,index:t,raised:t===1&&!n},e))})})}function su(){let[e,t]=i(()=>new Date);return V(`div`,{className:`kr-calendar`,children:V(z,{locale:lr,mode:`single`,selected:e,onSelect:t,showOutsideDays:!0,fixedWeeks:!0})})}function cu({onFile:e}){let[t,n]=i(),[r,a]=i(``),{getRootProps:o,getInputProps:s,isDragActive:c}=di({multiple:!1,maxSize:10*1024**2,onDrop:([t])=>{n(t),a(t?``:`请选择单个 10 MB 以内的文件`),t&&e?.(t)}});return V(`div`,{className:`kr-drop`,children:t?H(`div`,{children:[V(ne,{}),V(`strong`,{children:t.name}),H(`small`,{children:[(t.size/1024).toFixed(1),` KB · 仅本地预览`]}),V(`button`,{"aria-label":`移除文件`,onClick:()=>n(void 0),children:V(X,{size:16})})]}):H(`div`,{...o({role:`button`,"aria-label":`选择本地文件`}),children:[V(`input`,{...s()}),V(E,{size:29}),V(`strong`,{children:c?`松开以选择文件`:`拖放文件或点击选择`}),V(`small`,{role:`status`,children:r||`仅限本地 · 最大 10 MB`})]})})}var lu=[{name:`设计系统`,state:`进行中`,progress:72},{name:`组件文档`,state:`已完成`,progress:100},{name:`交互原型`,state:`待开始`,progress:0}],uu=li({rowSortingFeature:si,sortedRowModel:ai(),sortFns:{basic:ci}}),du=[{accessorKey:`name`,header:`项目`,sortFn:`basic`},{accessorKey:`state`,header:`状态`,sortFn:`basic`,cell:({row:e})=>V(`span`,{"data-state":e.original.state,children:e.original.state})},{accessorKey:`progress`,header:`进度`,sortFn:`basic`,cell:({row:e})=>e.original.progress+`%`}];function ed(){let e=ui({features:uu,data:lu,columns:du});return H(`table`,{className:`kr-table`,children:[V(`thead`,{children:e.getHeaderGroups().map(t=>V(`tr`,{children:t.headers.map(t=>{let n=t.column.getIsSorted(),r=n===`asc`?u:n===`desc`?l:d;return V(`th`,{"aria-sort":n===`asc`?`ascending`:n===`desc`?`descending`:`none`,children:H(`button`,{onClick:t.column.getToggleSortingHandler(),children:[V(e.FlexRender,{header:t}),V(r,{size:12})]})},t.id)})},t.id))}),V(`tbody`,{children:e.getRowModel().rows.map(t=>V(`tr`,{children:t.getAllCells().map(t=>V(`td`,{children:V(e.FlexRender,{cell:t})},t.id))},t.id))})]})}function td(){let[e,t]=i(!1),{refs:n,floatingStyles:r,context:a,placement:o}=no({open:e,onOpenChange:t,placement:`top`,whileElementsMounted:oa,middleware:[ca(12),sa(),ua({padding:8})]}),{getReferenceProps:s,getFloatingProps:c}=ao([io(a,{mouseOnly:!0}),ro(a),to(a),oo(a,{role:`tooltip`})]);return H(`div`,{className:`kr-tip`,children:[H(`button`,{className:`kr-trigger`,ref:n.setReference,...s({onClick:()=>t(!0),onBlur:()=>t(!1)}),children:[V(ut,{size:16}),`悬停查看`]}),e&&V(`div`,{ref:n.setFloating,style:r,"data-side":o,...c(),children:`提示会跟随按钮定位`})]})}var nd=Z({Calendar:()=>su,Carousel:()=>ru,Counter:()=>nu,DataTable:()=>ed,DropArea:()=>cu,Notice:()=>ul,Palette:()=>eu,Passcode:()=>tu,SortList:()=>ou,Tooltip:()=>td}),rd={name:`kitroom-ui`,version:`1.0.0`,type:`module`,license:`MIT`,scripts:{predev:`node scripts/prepare.mjs`,dev:`vite`,build:`tsc --noEmit && node scripts/prepare.mjs && vite build && node scripts/offline.mjs`,preview:`vite preview`,format:`prettier --write src scripts vite.config.ts`,"check:deps":`node scripts/check-deps.mjs`,"build:pages":`tsc --noEmit && node scripts/prepare.mjs && vite build --mode pages && node scripts/pages.mjs`},dependencies:{"@dnd-kit/react":`0.5.4`,"@floating-ui/react":`0.27.20`,"@number-flow/react":`0.6.2`,"@tanstack/react-table":`9.3.8`,cmdk:`1.1.1`,"embla-carousel-react":`8.6.0`,"input-otp":`1.5.0`,"lucide-react":`1.96.0`,"radix-ui":`1.10.0`,react:`19.3.1`,"react-day-picker":`10.0.3`,"react-dom":`19.3.1`,"react-dropzone":`20.2.3`,sonner:`2.0.8`},devDependencies:{"@types/node":`^26.6.12`,"@types/react":`^19.3.4`,"@types/react-dom":`^19.3.0`,"@vitejs/plugin-react":`^6.4.0`,fflate:`^0.8.4`,prettier:`^3.10.3`,typescript:`^7.1.2`,vite:`^8.4.6`}},id=`/* Shared preview controls */
:where(
  .kr-notice,
  .kr-trigger,
  .kr-palette,
  .kr-otp,
  .kr-counter,
  .kr-carousel,
  .kr-sort,
  .kr-calendar,
  .kr-drop,
  .kr-table,
  .kr-tip
) {
  --ink: #20212d;
  --mute: #838493;
  --line: #00000012;
  --accent: #7651f5;
  --shadow: 0 9px 22px -7px #25214122, 0 2px 4px #251b510a, 0 0 0 1px #1e073708;
  font:
    14px/1.45 -apple-system,
    BlinkMacSystemFont,
    "Segoe UI",
    "PingFang SC",
    sans-serif;
  color: var(--ink);
  box-sizing: border-box;
  text-align: left;
}
:where([class^="kr-"]) * {
  box-sizing: border-box;
}
:is(.kr-notice, .kr-carousel, .kr-sort, .kr-otp, .kr-drop, .kr-table) button,
button.kr-trigger,
button.kr-counter {
  appearance: none;
  border: 0;
  font: inherit;
  color: inherit;
  cursor: pointer;
  padding: 0;
  background: transparent;
}
button.kr-trigger {
  display: flex;
  align-items: center;
  gap: 8px;
  border-radius: 10px;
  background: white;
  padding: 11px 18px;
  box-shadow: var(--shadow);
  font-weight: 500;
}

/* @component Notice */
.kr-notify {
  display: grid;
  place-items: center;
  isolation: isolate;
  width: 100%;
}
.kr-notify > section {
  position: absolute;
}
.kr-notice {
  position: relative;
  width: min(76%, 280px);
  display: flex;
  align-items: center;
  background: white;
  border-radius: 14px;
  box-shadow: var(--shadow);
  margin-bottom: 16px;
}
.kr-notice:before,
.kr-notice:after {
  content: "";
  position: absolute;
  inset: 14px 11px -10px;
  background: #ffffffbf;
  border-radius: 14px;
  box-shadow: 0 4px 10px #56478314;
  z-index: -1;
}
.kr-notice:after {
  inset: 18px 21px -19px;
  background: #ffffff82;
  z-index: -2;
}
.kr-notice button:first-child {
  display: flex;
  flex: 1;
  gap: 12px;
  align-items: center;
  text-align: left;
  padding: 18px 0 18px 18px;
  font-size: 12px;
  line-height: 1.6;
  color: #777780;
}
.kr-notice i {
  display: grid;
  place-items: center;
  background: #21bc80;
  border-radius: 50%;
  color: white;
  width: 25px;
  height: 25px;
}
.kr-notice strong {
  display: block;
  font-size: 14px;
  color: var(--ink);
  margin-bottom: 2px;
}
.kr-notice button + button {
  display: grid;
  place-items: center;
  width: 42px;
  height: 42px;
  color: #9696a3;
  align-self: flex-start;
  margin-top: 6px;
}
.kr-notice button + button:hover {
  color: black;
}

/* @component Palette */
.kr-palette {
  width: min(75%, 270px);
  background: white;
  border-radius: 13px;
  box-shadow: var(--shadow);
  font-size: 12px;
}
.kr-palette > div:not([cmdk-list]),
.kr-palette [cmdk-item] {
  display: flex;
  align-items: center;
  gap: 9px;
}
.kr-palette > div:not([cmdk-list]) {
  border-bottom: 1px solid var(--line);
  padding: 11px 13px;
  color: var(--mute);
}
.kr-palette input {
  appearance: none;
  font: inherit;
  background: none;
  flex: 1;
  border: none;
  outline: none;
  color: var(--ink);
  min-width: 0;
  padding: 0;
}
.kr-palette input::placeholder {
  color: #90929e;
}
.kr-palette kbd {
  border: 1px solid var(--line);
  padding: 1px 4px;
  font: 10px/1.4 sans-serif;
  border-radius: 4px;
  color: #9398a4;
}
.kr-palette [cmdk-list] {
  padding: 5px;
  min-height: 106px;
}
.kr-palette [cmdk-item] {
  border-radius: 6px;
  height: 32px;
  cursor: pointer;
  padding: 0 9px;
}
.kr-palette [cmdk-item] svg:first-child {
  color: #646a7b;
}
.kr-palette [cmdk-item] > :last-child {
  margin-left: auto;
  font-size: 11px;
  color: #9196a1;
}
.kr-palette:not(:has([data-selected="true"])) [cmdk-item]:first-child,
.kr-palette [cmdk-item][data-selected="true"] {
  background: #f1f3f8;
}
.kr-palette [cmdk-empty] {
  padding: 16px;
  text-align: center;
}

/* @component Passcode */
.kr-otp {
  position: relative;
  width: min(84%, 302px);
}
.kr-digits {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 2.25%;
}
.kr-digits span {
  background: white;
  flex: 1;
  aspect-ratio: 0.78;
  border-radius: 9px;
  display: grid;
  place-items: center;
  box-shadow:
    0 2px 5px #3815340c,
    0 0 0 1px #6b3e7314;
  font: 600 22px/1 system-ui;
}
.kr-digits span:nth-child(3) {
  margin-right: 7%;
  position: relative;
}
.kr-digits span:nth-child(3):after {
  content: "";
  position: absolute;
  left: calc(100% + 23%);
  width: 26%;
  height: 2px;
  border-radius: 2px;
  background: #b5a8b1;
}
.kr-digits span.current {
  box-shadow:
    0 0 0 2px var(--accent),
    0 0 0 5px #9060f521;
}
.kr-digits .current:empty:before {
  content: "";
  height: 45%;
  width: 2px;
  background: var(--accent);
}
.kr-otp button {
  position: absolute;
  top: calc(100% + 14px);
  left: 50%;
  transform: translateX(-50%);
  color: var(--accent);
  font-size: 12px;
}

/* @component Counter */
button.kr-counter {
  width: min(70%, 255px);
  text-align: left;
  font-variant-numeric: tabular-nums;
}
.kr-counter > span {
  display: flex;
  align-items: center;
  gap: 12px;
  justify-content: center;
}
.kr-counter number-flow-react {
  font:
    650 clamp(30px, 3.3vw, 44px)/1.2 -apple-system,
    BlinkMacSystemFont,
    system-ui;
  letter-spacing: -0.045em;
}
.kr-counter small {
  display: flex;
  align-items: center;
  gap: 4px;
  color: #058b61;
  font-size: 12px;
  font-weight: 600;
  background: #32c58921;
  border-radius: 20px;
  padding: 4px 8px;
}
.kr-counter > svg {
  display: block;
  color: #17b589;
  width: 100%;
  margin-top: 2px;
}

/* @component Carousel */
.kr-carousel {
  width: 100%;
  position: relative;
  overflow: hidden;
  max-width: 510px;
}
.kr-carousel > div:first-child {
  overflow: hidden;
}
.kr-track {
  display: flex;
  touch-action: pan-y pinch-zoom;
  cursor: grab;
}
.kr-track:active {
  cursor: grabbing;
}
.kr-track > div {
  flex: 0 0 69%;
  padding: 0 5px;
  min-width: 0;
}
.kr-track img {
  display: block;
  user-select: none;
  width: 100%;
  object-fit: cover;
  border-radius: 12px;
  height: clamp(124px, 12vw, 166px);
}
.kr-carousel > button {
  position: absolute;
  top: calc(50% - 12px);
  width: 28px;
  height: 28px;
  background: #fffffff2;
  color: #333;
  display: grid;
  place-items: center;
  transform: translateY(-50%);
  border-radius: 50%;
  box-shadow: 0 2px 6px #20182520;
  left: calc(15.5% - 9px);
}
.kr-carousel > button + button {
  left: auto;
  right: calc(15.5% - 9px);
}
.kr-carousel > div:last-child {
  height: 24px;
  display: flex;
  align-items: flex-end;
  justify-content: center;
}
.kr-carousel > div:last-child button {
  display: grid;
  place-items: center;
  width: 16px;
  height: 15px;
}
.kr-carousel > div:last-child button:after {
  content: "";
  width: 6px;
  height: 6px;
  border-radius: 6px;
  background: #c2c3d2;
}
.kr-carousel > div:last-child button[aria-pressed="true"]:after {
  background: var(--accent);
  width: 15px;
}
.kr-carousel > div:last-child button[aria-pressed="true"] {
  width: 21px;
}

/* @component SortList */
.kr-sort {
  width: min(66%, 248px);
  display: grid;
  gap: 8px;
  position: relative;
  right: 6px;
}
.kr-sort > div {
  position: relative;
}
.kr-sort button {
  touch-action: none;
  cursor: grab;
  display: flex;
  gap: 10px;
  border-radius: 10px;
  padding: 0 14px;
  align-items: center;
  background: white;
  box-shadow:
    0 2px 4px #64462109,
    0 0 0 1px #64462110;
  font-size: 13px;
  font-weight: 500;
  width: 100%;
  height: 44px;
}
.kr-sort button > svg:first-child {
  color: #a6a6af;
}
.kr-sort button:active {
  cursor: grabbing;
}
.kr-sort button.raised {
  transform: translateX(14px) rotate(-3deg);
  box-shadow:
    0 7px 14px #3925571c,
    0 0 0 1.5px #976ffa;
}

/* @component Calendar */
.kr-calendar {
  padding: 9px 17px;
  background: white;
  box-shadow: var(--shadow);
  border-radius: 11px;
}
.kr-calendar .rdp-root {
  --rdp-accent-color: #7854eb;
  --rdp-day-width: 31px;
  --rdp-day-height: 22px;
  --rdp-day_button-width: 28px;
  --rdp-day_button-height: 22px;
  --rdp-nav-height: 26px;
  --rdp-nav_button-width: 27px;
  --rdp-nav_button-height: 26px;
  --rdp-weekday-padding: 3px 0;
  --rdp-selected-border: none;
  font-size: 12px;
}
.kr-calendar .rdp-day_button {
  font-size: 11px;
}
.kr-calendar .rdp-selected .rdp-day_button {
  background: var(--rdp-accent-color);
  color: white;
  border-radius: 7px;
}
.kr-calendar svg {
  width: 16px;
}
.kr-calendar .rdp-caption_label {
  font-size: 13px;
}

/* @component DropArea */
.kr-drop {
  width: min(75%, 282px);
}
.kr-drop > div {
  display: grid;
  gap: 6px;
  justify-items: center;
  padding: 28px 14px;
  background: #ffffff91;
  color: #5478df;
  border: 1.5px dashed #87a8eb;
  border-radius: 13px;
  position: relative;
  cursor: pointer;
}
.kr-drop strong {
  color: #3c465f;
  font-size: 13px;
  max-width: 195px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.kr-drop small {
  color: #7e859f;
}
.kr-drop button {
  position: absolute;
  right: 10px;
  top: 10px;
}

/* @component DataTable */
.kr-table {
  border-spacing: 0;
  border-radius: 12px;
  overflow: hidden;
  background: white;
  box-shadow: var(--shadow);
  width: min(83%, 315px);
  font-size: 12px;
}
.kr-table th,
.kr-table td {
  padding: 10px 12px;
  white-space: nowrap;
}
.kr-table th {
  background: #f9f9fc;
  font-weight: 500;
  color: #707685;
}
.kr-table td {
  border-top: 1px solid #f0f1f6;
}
.kr-table button {
  display: flex;
  align-items: center;
  gap: 4px;
}
.kr-table span {
  font-size: 11px;
  padding: 3px 6px;
  border-radius: 5px;
  background: #f0f0f5;
  color: #707685;
}
.kr-table [data-state="进行中"] {
  color: #634ce4;
  background: #eeebff;
}
.kr-table [data-state="已完成"] {
  color: #138c61;
  background: #ddfaee;
}

/* @component Tooltip */
.kr-tip {
  margin-top: 26px;
}
.kr-tip > div {
  font-size: 12px;
  background: #242532;
  color: white;
  padding: 7px 12px;
  border-radius: 7px;
  z-index: 3;
  white-space: nowrap;
}
.kr-tip > div:after {
  content: "";
  width: 9px;
  height: 9px;
  background: inherit;
  transform: rotate(45deg);
  position: absolute;
  left: calc(50% - 4px);
  bottom: -4px;
}
.kr-tip [data-side="bottom"]:after {
  bottom: auto;
  top: -4px;
}
`,ad={Notice:`base|堆叠成功通知|点击消息触发通知，点叉号关闭示例。|保存成功时在右下角弹出白底圆角卡片，左侧绿色对勾，标题下方放一行说明。连续消息错层堆叠，支持关闭，数秒后自动消失。
undo|撤销删除|点删除，再在通知中撤销。|删除草稿后从列表移除该行，弹出带「撤销」的通知。点击撤销将原项恢复到原位，超时后收起通知。
retry|失败重试|点重新连接，模拟从错误到恢复。|网络连接失败时显示红色错误通知和重试入口，重试时锁定按钮并提示正在连接，成功后在同一位置更新为绿色成功反馈。
sync|异步同步|点击同步，观察加载、完成两种状态。|点击云同步，通知先显示旋转指示器，等异步任务结束原位更新为已同步或失败提示。处理期间禁止重复提交。
warning|容量预警|点击清理，观察已用空间变化。|存储空间接近上限时出现琥珀色警告，显示占用比例和清理入口。清理结束后同步更新容量条和通知。
queue|批量消息队列|点击批量导出，悬停展开三条通知。|批量导出三份文件，按完成顺序逐条显示文件名与成功状态。右下角最多叠三张，悬停展开，离开收起。
dark|深色快捷反馈|点击添加书签，再次点击移除。|书签按钮切换收藏状态，填充星标，底部居中显示深色轻提示。再次点击取消并更新同一条提示，避免重复堆叠。
invite|邀请操作通知|发出模拟邀请，选择接受或忽略。|新协作邀请使用常驻通知，显示工作区名称、接受和忽略两个按钮。选择后关闭通知并在邀请行回显处理结果。`,Palette:`base|快捷命令面板|输入关键词，用方向键和回车选择命令。|白色浮层顶部放搜索框和 Esc 键帽，下面按图标、命令名、快捷键排列。输入实时过滤，方向键循环高亮，回车执行并打勾，Esc 清空。
pages|页面跳转搜索|搜索并选择目标页，查看当前路径。|通过页面名或英文别名查找工作台、文档、设置。每行显示路径，选中后更新当前路径和选中标记，无结果给出提示。
tags|多选标签搜索|输入并选取多个标签，再次点击取消。|搜索框下放可多选的分类清单，顶部用彩色小标签回显选择。重复选择可取消，清空搜索不丢失已选项。
people|协作成员选择|按角色或名字搜索并指定负责人。|成员行有圆形首字头像、显示名与角色，支持按角色过滤。回车或点击单选，负责人栏立即更新并保留对勾。
theme|主题切换命令|切换浅色、深色或紫色主题。|命令面板列出三种主题色样，选择后立即在面板范围预览背景和文字配色。活动项带勾，键盘选择与鼠标一致。
recent|最近搜索记录|选择一条记录置顶，点击叉号删除。|空搜索显示最近访问，点击结果移至顶部并去重。支持逐条清除，列表为空时显示空状态。
actions|分组操作菜单|搜索编辑或分享操作，选择后回显。|用带小标题的分组区分编辑和分享命令，输入时过滤掉空组，方向键跨组移动。选中后将命令名交给回调并回显。
icons|图标搜索选择|尝试输入 star，选择图标。|提供中英文图标检索，结果排成紧凑的图标网格，当前选中项显示紫色底。点击图标回显名称和放大的图形。`,Passcode:`base|分组验证码|补全六位数字，或粘贴模拟验证码。|六位数字验证码按 3+3 分组，中间短横线。每位是独立白色圆角格，当前格紫色光标与焦点环，支持粘贴、退格和填满后重输。
pin|四位安全码|输入四位数字，点击眼睛切换明文。|四位 PIN 输入默认圆点遮挡，点击眼睛按钮切换可见性，不丢失已输入值。仅接受数字，移动端弹数字键盘。
invite|字母邀请码|输入数字与字母，自动转为大写。|邀请口令为六位英数字，自动转大写，过滤非英数字。方格下显示已输位数，满六位后允许重填。
line|下划线验证码|输入数字观察激活线移动。|四位验证码用独立下划线替代外框，当前格加粗紫线，已填格深色字。输入时指示线前移，回删时向前回退。
check|错误校验重试|试填四位模拟码，正确示例为 2468。|四格数字填满后触发校验。失败时红框和文字错误同时出现，编辑后清除错误，成功显示绿色确认。生产环境用服务端校验，不在前端保存正确码。
paste|粘贴兑换码|粘贴 AB12-CD34，自动去掉分隔符。|八位兑换码采用 4+4 分组，允许粘贴带空格或短横线的文本。去掉分隔符并统一大写，超过八位截断。
resend|重发倒计时|点击发送，等待十秒后重发。|六格短信验证码下方有发送按钮，触发后倒计时十秒并禁用，结束时显示重新发送，销毁组件时清理计时器。
progress|输入进度条|填入或删除数字查看完成度。|六位数字格下方放随输入长度连续变化的进度条，回删时进度回退，完成后显示已填满并提供重置按钮。`,Counter:`base|趋势数字动画|点击数值切换数据和趋势。|大号黑色千分位数字搭配绿色涨幅胶囊，下方是淡绿渐隐填充折线图。切换数据时逐位滚动数字，同步更新涨幅、曲线和终点。
price|月付年付切换|切换计费周期查看价格滚动。|分段控件切换月付和年付，人民币价格逐位滚动，单位同步切换为每月或每年，选中周期有高亮底色。
stepper|购物车步进器|增减数量，查看合计金额。|减号与加号夹着订单数量，下方显示人民币总价。数量和两位小数的合计同步滚动，达到 1 或 9 时禁用对应按钮。
timer|滚动倒计时|开始、暂停或重置计时。|以两位分和秒显示倒计时，冒号固定，数字逐秒滚动。支持开始、暂停、重置，到零自动停止，不出现负数。
percent|进度环计数|点击圆环推进任务，完成后重来。|圆形进度轨道中间显示滚动百分比，每次点击增加 20 个百分点，圆弧同步延伸；满 100% 后可重置。
heart|点赞计数|点击爱心点赞，再次点击取消。|心形按钮切换实心红与空心灰，点赞时计数加一并向上滚动，撤回时减一。演示跨千位的进位效果。
balance|余额显隐|点击眼睛隐藏余额，点入账增加金额。|深色钱包卡片使用人民币和两位小数，点击入账平滑滚动到新余额，隐藏时用星号替换，恢复时显示最新金额。
temperature|温度调节器|调节温度并切换摄氏或华氏。|圆角温控面板带加减按钮，摄氏温度限制在 16 至 30 度。切换华氏时换算数值并滚动显示，单位紧跟数值。`,Carousel:`base|居中循环轮播|拖动图片，或点击两侧箭头切换。|中间完整展示一张横向风景照，两侧露出相邻卡片，圆形箭头压在图片边缘。支持鼠标拖动、触摸滑动、无限循环与底部圆点跳转。
thumbs|缩略图画廊|点击缩略图或拖动主图。|上方为裁切居中的大图，下方三张缩略图。点击缩略图滚动至原图，拖动时同步更新缩略图描边。
vertical|纵向滑动画廊|上下拖动，或按上下箭头。|图片沿纵向逐张吸附滚动，右侧有上一张和下一张按钮。保留横向触摸手势，首尾循环。
auto|自动播放轮播|点击播放，每三秒切换，可暂停。|初始暂停，播放后每三秒切换一张。叠加标题、播放暂停按钮与页码，用户拖动时暂停，组件销毁时清理定时器。
story|步骤引导卡片|用上一步、下一步浏览引导流程。|居中展示三步新手引导，每页有序号、标题和简短说明。手势和按钮同步，不可从第一页后退，最后一步可重新开始。
film|胶片横向滚动|自由拖动照片带，松手后惯性滑动。|多张窄幅照片并排成连续胶片，保留小间距。允许自由拖动与惯性停留，底部细进度条随滚动位置变化。
quote|评价卡片轮播|拖动引语，点击圆点切换。|每页一条引用文字，配圆形首字头像、昵称和角色。底部圆点标记当前位置，支持触屏拖动和键盘点击选择。
caption|图片标题叠层|滑动图片或点击页码下方箭头。|全幅图片底部用黑色透明渐变衬托标题，叠加编号与切换箭头。拖动时标题跟随图片移动，保持文字清晰。`,SortList:`base|拖拽任务排序|拖动行，或按空格拾取，用方向键移动后再按空格。|三条白色任务行带六点拖动柄和分类图标，悬起行轻微倾斜并显示紫色描边。拖动时其他行自动让位，支持键盘排序和取消。
grid|九宫格排序|拖动数字块调整网格顺序。|将九个数字块排成三列，支持跨行拖动和键盘换位。每个块保留自己的编号与底色，放下后按新顺序排布。
tabs|标签页重排|左右拖动标签，点击切换当前页。|横向标签页允许左右拖动重新排序，当前项用紫色底高亮，下方回显当前内容。换位后保持原来的激活项。
ranking|动态排行榜|拖动项目，名次按当前位置刷新。|排行榜用固定名次和可移动的项目名、得分展示优先级，拖放后名次重新计算，得分与项目绑定，前三名用不同颜色。
checklist|待办清单排序|勾选待办，再拖动手柄换位。|行左侧是完成勾选框，右侧是独立拖动手柄。完成项增加删除线，拖动不触发勾选，换位后保留完成状态。
photos|相册封面排序|拖动照片，把喜欢的放在第一位。|三张照片横排，首张叠加封面标记。拖动重排后标记立即跟随新的第一张，照片保持固定比例裁切。
lock|固定首项排序|第一行锁定，只能移动下方内容。|顶部固定默认方案并标注锁图标，下方选项支持拖拽排序。锁定项不进入可排序区域，取消拖动应保持原顺序。
remove|可移除队列|点击叉号移除，拖动排序，可恢复全部。|下载队列将重排手柄和删除按钮分开，允许移除任意条目。队列清空时保留恢复入口，恢复后按初始顺序展示。`,Calendar:`base|单日选择器|切换月份，点击日期选择或取消。|显示中文月历，周一开头，今日用强调色。点击日期以紫色实底选中，再次点击取消，上下月日期弱化。
range|入住离店区间|先点入住日，再点离店日。|选择起止日期时两端用紫底白字，中间日期用淡紫色连成区间。至少间隔一晚，可跨月选择。
multi|多日期预约|点选最多三个日期，再点可取消。|月历允许选取最多三个不连续日期，选中状态独立显示。达到上限后保留已有选择，取消其中一个即可改选。
weekday|工作日预约|灰色周末不可选，点击工作日预约。|只开放周一至周五预约，周末文字置灰并禁用，键盘导航跳过禁用项，工作日支持单选。
future|未来日期限制|试选今天之前的日期。|以用户本地日期为准，今天以前的日期置灰禁用。默认选中今天，可跨月选择未来日期。
week|整周选择|点击任意日期，自动高亮整周。|点击任意一天选中该周周一至周日，区间跨月也要正确高亮。点击另一周整体切换。
events|日程标记日历|点击带圆点的日期查看日程。|每月有事件的日期下方显示小圆点，点击后在月历下方展示日程摘要。无安排时明确提示当天空闲。
month|年月快速跳转|使用顶部下拉框切换年份和月份。|用年、月两个下拉框替代静态标题，允许前后十年跳转。切换后保留原选择，支持键盘选日。`,DropArea:`base|拖放文件上传区|拖入或点击选择一个本地文件。|浅蓝色虚线框内放云上传图标、操作说明和 10 MB 上限。拖入时改变提示，选择后显示名称、大小和移除按钮。不自动上传。
avatar|圆形头像预览|选择 PNG 或 JPG 图片，查看圆形裁切。|圆形占位区域接受单个 PNG 或 JPEG，最大 2 MB。选择后居中裁切预览，允许替换、移除，释放旧预览地址。
batch|批量文件队列|拖入最多三份文件，逐个移除。|一次选择最多三个文件，每个不超过 10 MB。队列逐项显示名称和大小，允许单项移除，并提示超出限制的原因。
pdf|PDF 专用投放区|选择 PDF，其他文件会显示错误。|红色文件图标搭配 PDF 专用投放框。仅接受单个不超过 10 MB 的 PDF，格式或大小不符时给出清晰原因。
paste|粘贴截图预览|聚焦区域后粘贴截图，或选择图片。|输入区获得焦点后支持粘贴剪贴板图片，也能点击选择或拖入。以缩略图回显图片，重新选择时释放旧地址。
csv|表格文件导入|选择小于 1 MB 的 CSV，预览首行。|接受单份不超过 1 MB 的 CSV 文件，本地读取首行并以纯文本预览。空文件给出错误提示，不执行表格公式。
gallery|图片批量预览|一次选择最多三张图片，可分别移除。|图片投放区接受至多三个图片文件，单张上限 10 MB，选择后横排展示等宽缩略图，每张可单独删除。
progress|模拟上传进度|选取文件后观察进度，也可中途取消。|选择单个文件后在本地模拟进度，显示文件名、百分比与进度条。支持取消，完成后标注模拟完成，不能发起真实上传。`,DataTable:`base|多列排序表格|点击表头排序，Shift 点击可多列排序。|表格显示项目、彩色状态标签和进度。点击列头在升序、降序、原顺序间切换，箭头同步变化，支持 Shift 多列排序。
search|表格即时搜索|输入项目名实时过滤表格。|在表头上方加入搜索框，按项目名即时过滤，忽略首尾空格。无匹配时显示空状态，清空后恢复所有行。
page|表格分页浏览|使用上页、下页浏览记录。|紧凑表格每页三条，底部显示当前页和总页数。上一页、下一页按钮在边界禁用，保持表头稳定。
select|表格批量选择|勾选行或使用表头全选。|每行有选择框，表头提供全选与全不选，已选行高亮并显示数量。切换选择后不要改变行顺序。
filter|状态筛选表格|切换进行中、已完成等状态。|表格上方放互斥的状态筛选项，选中状态有底色，下方只显示匹配记录。点击全部恢复列表。
edit|行内进度编辑|点击进度数值编辑并确认。|项目行的进度值可就地改为数字输入，范围限制 0 到 100，失焦或回车确认修改，Esc 还原旧值。
columns|列显示控制|显隐状态或进度列。|上方开关控制状态和进度列是否可见，项目名始终保留，表头与单元格同步变化，列宽适配剩余空间。
expand|可展开明细行|点击行首箭头展开或收起。|每行左侧有折叠箭头，展开后在下方插入跨列项目详情。一次只展开一条，点击已打开项可收起，箭头同步旋转。`,Tooltip:`base|悬停工具提示|悬停、轻触或键盘聚焦按钮。|鼠标悬停或键盘聚焦时在按钮上方显示深色工具提示，带小箭头。空间不足时翻转并避开窗口边缘，Esc 可关闭。
menu|更多操作菜单|点击更多并选择一项操作。|点击省略号打开锚定于按钮下方的操作菜单，提供复制副本、归档选项。选择后回显操作并收起，点击外部关闭。
profile|成员资料浮卡|悬停或点击头像查看成员资料。|成员头像旁弹出白色名片，包含头像、角色和在线状态。鼠标经过触发器与浮卡之间的间隙时保持打开。
confirm|删除确认气泡|点击删除后选择取消或确认。|在危险操作旁显示二次确认气泡，提供取消和红色删除。确认后在原处给出恢复入口，取消时保留内容。
point|鼠标跟随提示|在坐标板上移动指针。|鼠标进入虚线坐标区域后显示跟随指针的黑色小浮层，实时更新局部 X、Y 像素值。离开时隐藏，不拦截指针。
emoji|表情快速回应|点击回应，选择一种表情。|按钮上方弹出横排表情选择条，点击后在按钮中回显表情并收起。重复打开可改选，支持 Esc。
color|浮动色板|展开色板并选择颜色。|点击颜色样本打开浮动色板，提供一组可键盘聚焦的色块。选中后更新样本与十六进制值，浮层自动收起。
guide|新手引导气泡|点击新建开始引导，再点下一步。|开始时显示锚定在第一个功能上的步骤气泡，下一步时切换锚点并重新定位，显示进度，完成或 Esc 后退出。`,Controls:`volume|音量滑杆|拖动滑块或使用方向键。|使用单滑块控制 0 到 100 的音量，紫色已填轨道配白色圆形拇指，数值实时跟随，支持方向键微调。
budget|价格区间滑杆|分别拖动起点与终点。|双滑块控制预算上下限，以人民币显示区间。两端不能交叉，中间轨道高亮，每次移动十元。
switches|通知开关组|独立切换每一种通知。|并排展示通知名称和胶囊开关，区分推送、邮件与短信。三项独立切换，滑块移动并改变背景，整行标签可点击。
plan|套餐单选卡|选择一种订阅计划。|两张套餐卡片显示名称与价格，单选时整体边框和右侧圆点一起高亮，键盘方向键切换，始终保留一个选择。
tasks|清单完成度|勾选任务，联动进度条。|三项待办使用方形勾选框和删除线，顶部进度条与完成计数按选中数量同步变化，取消勾选可逆。
meter|上传进度控制|开始、暂停或重播本地演示。|横向圆角进度条显示百分比，点击开始后匀速推进，支持暂停继续，到达 100% 后允许重新播放。
align|文本对齐选择|切换左中右对齐，查看下方文字。|三个图标按钮组成互斥的段落对齐工具栏，左对齐、居中、右对齐切换后，下方文字立即按对应方向排列。
style|文字格式工具栏|叠加粗体、斜体和下划线。|用紧凑的多选按钮组控制粗体、斜体、下划线。按钮可组合选中，下面的预览文字实时叠加对应格式。
size|规格选择器|选择不同尺寸，查看选中值。|用横排尺码按钮选择单一规格，选中项紫底白字，缺货项置灰不可点，旁边显示当前尺码。
favorite|收藏切换按钮|单击图标切换书签。|圆角按钮包含书签图标和文字，点击后从空心切换为实心并显示已收藏，再按一次恢复。使用可访问的按下状态。`,Panels:`faq|常见问题手风琴|展开任意一条问题。|常见问题按行排列，每次仅展开一个答案。活动问题右侧箭头旋转，再次按下可收起，支持上下键导航。
sections|多段折叠面板|可同时展开多段内容。|两个独立设置分区支持同时展开和收起，标题始终可见，展开后显示各自的说明，键盘可操作。
tabs|项目标签导航|点击或用方向键浏览不同页签。|项目概览、进度、动态三个标签共享同一内容区域，选中标签底部显示紫色短线。方向键移动时切换对应面板。
billing|账单周期卡片|按周期切换报价明细。|用胶囊页签切换月度和年度报价，切换时同步显示对应的价格、计费周期和折扣说明。
details|订单费用明细|点击合计展开费用构成。|默认展示订单总计，右侧按钮切换费用明细。展开后分行列出商品、配送与优惠金额，总计保持可见。
bio|长文折叠摘要|展开或收起正文。|文章摘要卡片默认显示首段与展开全文按钮。点击后显示后续正文并提供收起入口，标题保持固定。
files|可滚动文件列表|在文件列表内部滚动并选择文件。|文件列表限制高度，显示细窄的自定义竖向滚动条。每行有图标、文件名与选中反馈，滚动不改变选中文件。
colors|主题色选择器|使用色块切换预览主题。|横排圆形主题色，选中项有白色对勾，预览卡片的背景与按钮配色同步变化。色块提供可访问的颜色名称。
density|列表密度切换|按紧凑、标准、宽松改变行距。|分段选择器控制列表密度，在紧凑、标准、宽松三档间切换，列表内边距同步平滑调整，文字大小固定。
view|卡片列表切换|点击切换项目布局。|使用互斥图标按钮在网格卡片和纵向列表之间切换。两种模式共用相同数据，项目顺序和选中项不丢失。`},od=`.fx {
  --main: #7045de;
  --pale: #f0edff;
  --soft: #f5f6fa;
  --gray: #717589;
  --ink: #232439;
  --lift: 0 9px 25px -8px #1e1b4626, 0 1px 4px #38244711;
  position: relative;
  display: grid;
  align-content: center;
  gap: 12px;
  width: min(82%, 280px);
  background: white;
  color: var(--ink);
  border-radius: 14px;
  padding: 17px;
  box-shadow: var(--lift);
  font:
    13px/1.45 system-ui,
    sans-serif;
}
.fx,
.fx * {
  box-sizing: border-box;
}
.fx :where(button, input),
button.fx {
  font: inherit;
  color: inherit;
  cursor: pointer;
  border: none;
  padding: 0;
  background: none;
}
.fx :where(button) {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  min-height: 24px;
  border-radius: 7px;
  color: var(--main);
}
.fx button:disabled {
  opacity: 0.46;
  cursor: default;
}
.fx :where(button):hover {
  filter: brightness(0.93);
}
.fx :is([aria-pressed="true"], [data-state="on"]) {
  background: var(--pale);
  color: var(--main);
}
.fx .row,
.fx .sample {
  display: flex;
  align-items: center;
  gap: 8px;
  justify-content: space-between;
}
.fx .primary,
.fx .sample span {
  background: var(--main);
  color: white;
  border-radius: 8px;
  padding: 7px 12px;
  font-weight: 550;
}
.fx small {
  font: 12px/1.5 system-ui;
  color: var(--gray);
}
.fx em {
  font: 550 12px/1.5 system-ui;
  background: var(--pale);
  color: var(--main);
  padding: 2px 6px;
  border-radius: 5px;
}
.fx i {
  display: inline-grid;
  place-items: center;
  font: 600 12px/1 system-ui;
  background: #e5e3ff;
  color: var(--main);
  width: 20px;
  height: 20px;
  border-radius: 50%;
}
.fx progress {
  width: 100%;
  height: 8px;
  appearance: none;
  border: 0;
  overflow: hidden;
  border-radius: 9px;
  background: var(--soft);
}
.fx progress::-webkit-progress-bar {
  background: var(--soft);
}
.fx progress::-webkit-progress-value {
  background: var(--main);
  transition: width 0.15s;
}
.fx input[type="checkbox"] {
  width: 14px;
  height: 14px;
  appearance: auto;
  vertical-align: middle;
  accent-color: var(--main);
  margin-right: 5px;
}
.fx .segments {
  display: flex;
  border-radius: 9px;
  background: var(--soft);
  padding: 3px;
  gap: 2px;
}
.fx .segments button {
  flex: 1;
  color: #575871;
  padding: 4px;
  font-size: 12px;
}
.fx
  .segments
  :is([aria-pressed="true"], [data-state="on"], [data-state="active"]) {
  color: var(--main);
  background: white;
  box-shadow: 0 1px 4px #2c1d411a;
}
.fx [role="alert"] {
  color: #bd2550;
}
.fx[data-view="photos"],
.fx[data-view="grid"],
.fx[data-view="film"],
.fx[data-view="confirm"],
.fx[data-view="favorite"] {
  background: transparent;
  padding: 0;
  box-shadow: none;
}
.fx :focus-visible {
  outline: 2px solid #935ced;
  outline-offset: 2px;
}

/* @component Notice */
.toast-demo section {
  position: absolute;
}
.toast-demo .row b {
  margin-right: auto;
}

/* @component Palette */
.fx.command {
  padding: 11px;
  gap: 7px;
  font-size: 12px;
}
.command input {
  width: 0;
  flex: 1;
  outline: 0;
  cursor: text;
}
.command .row {
  justify-content: flex-start;
  min-height: 22px;
}
.command [cmdk-item],
.command [cmdk-empty] {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 3px 8px;
  border-radius: 6px;
  height: 29px;
  cursor: pointer;
}
.command [cmdk-item] > :last-child {
  margin-left: auto;
}
.command [cmdk-list] {
  max-height: 122px;
  overflow: auto;
}
.command [cmdk-group-heading] {
  color: #9094ae;
  font-size: 10px;
  padding-left: 6px;
}
.command [data-selected="true"] {
  background: #8873cc1c;
}
.command[data-color="深色"] {
  background: #2a2840;
  color: white;
}
.command[data-color="紫色"] {
  background: #764bdb;
  color: white;
}
.command[data-view="icons"] [cmdk-list-sizer] {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 4px;
}
.command[data-view="icons"] [cmdk-item] {
  flex-direction: column;
  justify-content: center;
  height: 49px;
  padding: 4px;
  gap: 3px;
  white-space: nowrap;
}
.command[data-view="icons"] [cmdk-item] > :last-child {
  display: none;
}

/* @component Passcode */
.code-entry .slots {
  display: flex;
  gap: 5px;
  width: 100%;
}
.slots span {
  flex: 1;
  display: grid;
  place-items: center;
  border: 1px solid #dddfe9;
  background: #fcfcfe;
  border-radius: 6px;
  height: 41px;
  font-size: 18px;
  font-weight: 600;
}
.slots span[data-active="true"] {
  border-color: var(--main);
  background: var(--pale);
}
.code-entry[data-view="line"] .slots span {
  border: none;
  border-radius: 0;
  border-bottom: 2px solid #ddd;
  background: none;
}
.code-entry[data-view="line"] .slots span[data-active="true"] {
  border-color: var(--main);
}
.code-entry[data-view="paste"] .slots span:nth-child(4) {
  margin-right: 6px;
}
.code-entry[data-result="错误"] {
  --main: #d23751;
  color: #d23751;
}
.code-entry[data-result="正确"] {
  --main: #148355;
  color: #148355;
}
.code-entry:not([data-result=""]) .slots span {
  border-color: var(--main);
}
.code-entry [role="status"] {
  font-size: 12px;
}

/* @component Counter */
.fx.flow {
  text-align: center;
  justify-content: stretch;
  font-variant-numeric: tabular-nums;
}
.flow b,
.ring b {
  font-size: 34px;
  font-weight: 650;
  letter-spacing: -1px;
  line-height: 1.15;
}
.flow b small {
  letter-spacing: 0;
}
.flow .row button {
  padding: 6px;
  background: var(--pale);
}
.flow .row button.primary {
  background: var(--main);
  flex: 1;
}
.flow[data-view="balance"] {
  background: #20183c;
  color: #fff;
}
.flow[data-view="balance"] > button {
  color: #cdbeff;
}
.flow[data-view="balance"] .row button {
  color: white;
  background: #ffffff24;
}
.flow[data-view="heart"] {
  width: auto;
}
.flow[data-view="heart"] button {
  background: white;
  color: #2a2039;
}
button.fx.ring {
  height: 148px;
  width: 148px;
  border-radius: 50%;
  display: grid;
  place-items: center;
}
.ring b {
  display: grid;
  place-items: center;
  background: white;
  width: 124px;
  height: 124px;
  border-radius: 50%;
  font-size: 30px;
}

/* @component Carousel */
.fx.slides {
  padding: 0;
  overflow: hidden;
  gap: 0;
  display: block;
}
.slides > div:first-child {
  overflow: hidden;
}
.slides > div:first-child > div {
  display: flex;
  touch-action: pan-y;
  cursor: grab;
}
.slides .slide {
  flex: 0 0 100%;
  height: 166px;
  position: relative;
}
.slides .slide img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.slide > b {
  position: absolute;
  inset: auto 0 0;
  padding: 38px 0 13px 11px;
  color: white;
  background: linear-gradient(transparent, #100529a8);
}
.slides .arrows {
  position: absolute;
  right: 9px;
  bottom: 10px;
  display: flex;
  gap: 4px;
}
.slides .arrows button {
  width: 26px;
  height: 26px;
  border-radius: 50%;
  background: white;
  color: var(--ink);
}
.slides[data-view="vertical"] > div:first-child > div {
  height: 174px;
  flex-direction: column;
  touch-action: pan-x;
}
.slides[data-view="vertical"] .arrows {
  flex-direction: column;
  top: 50%;
  transform: translateY(-50%);
  bottom: auto;
}
.slides[data-view="vertical"] button {
  transform: rotate(90deg);
}
.slides[data-view="film"] {
  width: 100%;
}
.slides[data-view="film"] .slide {
  flex-basis: 38%;
  padding: 0 3px;
  height: 136px;
}
.slides[data-view="film"] img {
  border-radius: 9px;
}
.slides[data-view="film"] progress {
  width: 60%;
  margin: 12px 20% 0;
  height: 4px;
}
.slides .thumbs {
  display: flex;
  gap: 6px;
  justify-content: center;
  padding: 8px;
}
.slides[data-view="thumbs"] .slide {
  height: 126px;
}
.slides .thumbs button {
  padding: 2px;
}
.slides .thumbs img {
  width: 44px;
  height: 30px;
  object-fit: cover;
  border-radius: 5px;
}
.slides .thumbs [aria-pressed="true"] {
  box-shadow: 0 0 0 2px var(--main);
}
.slides:is([data-view="story"], [data-view="quote"]) .slide {
  height: 125px;
  display: grid;
  align-content: center;
  justify-items: center;
  gap: 6px;
}
.slides[data-view="story"] .slide > b {
  position: static;
  background: none;
  color: var(--main);
  font-size: 27px;
  padding: 0;
}
.slides .row {
  padding: 0 16px 12px;
}
.slides[data-view="quote"] .thumbs button {
  background: #ddd;
  min-height: 7px;
  width: 7px;
  height: 7px;
}
.slides[data-view="quote"] .thumbs [aria-pressed="true"] {
  background: var(--main);
}
.slides[data-view="quote"] .slide {
  gap: 20px;
}
.slide i {
  margin-right: 7px;
}

/* @component SortList */
.fx.movable {
  background: none;
  box-shadow: none;
  padding: 0;
  gap: 7px;
}
.sortable-items {
  display: grid;
  gap: 6px;
}
.sortable-row {
  background: white;
  box-shadow: var(--lift);
  display: flex;
  align-items: center;
  padding: 6px 10px;
  gap: 9px;
  border-radius: 9px;
  position: relative;
}
.sortable-row span {
  flex: 1;
}
.sortable-row button {
  touch-action: none;
  cursor: grab;
}
.movable[data-view="grid"] {
  max-width: 184px;
}
.movable:is([data-view="grid"], [data-view="tabs"], [data-view="photos"])
  .sortable-items {
  grid-template-columns: repeat(3, 1fr);
}
.movable:is([data-view="grid"], [data-view="tabs"], [data-view="photos"])
  .sortable-row {
  padding: 0;
}
.movable .sortable-row[data-active="true"] {
  background: var(--main);
}
.movable .sortable-row[data-active="true"] button {
  color: white;
}
.movable:is([data-view="grid"], [data-view="tabs"], [data-view="photos"])
  button {
  width: 100%;
  min-height: 42px;
  font-weight: 600;
}
.movable[data-view="photos"] img {
  height: 120px;
  width: 100%;
  object-fit: cover;
  border-radius: 10px;
}
.movable em {
  position: absolute;
  bottom: 4px;
}
.movable b {
  padding: 8px;
  text-align: center;
  color: #555168;
}
.sortable-row:has([aria-grabbed="true"]) {
  outline: 2px solid #946ae7;
}
.movable[data-view="ranking"] .sortable-row:first-child i {
  background: #fff1b1;
  color: #8b6202;
}
.movable[data-view="ranking"] .sortable-row:nth-child(3) i {
  background: #fee4cc;
  color: #854716;
}

/* @component Calendar */
.extra-date .rdp-root {
  --rdp-day-height: 20px;
  --rdp-day_button-height: 20px;
  --rdp-range_middle-background-color: #ede7ff;
}
.extra-date .rdp-range_middle .rdp-day_button {
  background: #ede7ff;
  color: #6540ca;
  border-radius: 0;
}
.extra-date .fx-event button {
  position: relative;
}
.extra-date .fx-event button:after {
  content: "";
  position: absolute;
  bottom: 0;
  background: #fa7958;
  width: 4px;
  height: 4px;
  border-radius: 4px;
}
.extra-date .rdp-footer {
  font-size: 11px;
  text-align: center;
}
.extra-date .rdp-dropdown_root {
  font-size: 12px;
}
.extra-date .rdp-dropdown {
  appearance: auto;
}

/* @component DropArea */
.fx.uploads {
  gap: 6px;
  padding: 12px;
  grid-template-columns: minmax(0, 1fr);
}
.uploads > div:first-child {
  display: grid;
  justify-items: center;
  gap: 3px;
  padding: 10px;
  border: 1.5px dashed #9da9de;
  border-radius: 9px;
  background: #f6f8ff;
  cursor: pointer;
}
.uploads svg {
  color: #506ac3;
}
.uploads[data-view="pdf"] svg {
  color: #d74e63;
}
.uploads[data-view="csv"] svg {
  color: #229978;
}
.uploads[data-view="avatar"] > div:first-child {
  border-radius: 50%;
  width: 145px;
  height: 145px;
  place-content: center;
  justify-self: center;
}
.uploads[data-view="avatar"] {
  background: none;
  box-shadow: none;
  padding: 0;
}
.uploads img {
  width: 48px;
  height: 48px;
  object-fit: cover;
  border-radius: 7px;
}
.uploads[data-view="avatar"] img {
  border-radius: 50%;
}
.uploads .file-list > div {
  display: flex;
  gap: 3px;
  justify-content: space-between;
  align-items: center;
  font-size: 11px;
  min-width: 0;
}
.uploads .file-list span,
.uploads code {
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}
.uploads[data-view="gallery"] .file-list {
  display: flex;
  justify-content: space-evenly;
}
.uploads[data-view="gallery"] img {
  width: 38px;
}

/* @component DataTable */
.fx.dataset {
  width: min(92%, 320px);
  padding: 12px;
  gap: 6px;
  font-size: 12px;
  grid-template-columns: minmax(0, 1fr);
}
.dataset table {
  border-spacing: 0;
  text-align: left;
  white-space: nowrap;
  font-size: 12px;
}
.dataset :is(td, th) {
  padding: 6px 5px;
  border-bottom: 1px solid #eeeef5;
}
.dataset th {
  background: var(--soft);
  color: #63647a;
}
.dataset tr[data-selected="true"] {
  background: var(--pale);
}
.dataset input:not([type="checkbox"]) {
  padding: 5px;
  border: 1px solid #dddfea;
  border-radius: 6px;
  cursor: text;
}
.dataset input[type="number"] {
  width: 54px;
}
.dataset button[aria-expanded="true"] svg {
  transform: rotate(90deg);
}
.dataset td button {
  min-height: 18px;
}
.dataset .segments button {
  white-space: nowrap;
}
.dataset .row {
  justify-content: space-around;
}

/* @component Tooltip */
.fx.float {
  background: none;
  box-shadow: none;
  display: flex;
  justify-content: center;
  padding: 0;
  gap: 8px;
}
.float > button,
.float > .row button,
.float .fx-pop {
  border-radius: 10px;
  box-shadow: var(--lift);
  background: white;
  padding: 11px 16px;
  color: var(--ink);
}
.float .fx-pop {
  display: flex;
  align-items: center;
  gap: 8px;
  z-index: 3;
  padding: 9px 12px;
  white-space: nowrap;
}
.float[data-view="menu"] .fx-pop {
  flex-direction: column;
}
.float[data-view="emoji"] .fx-pop button {
  font-size: 19px;
}
.float[data-view="point"] > button {
  height: 128px;
  width: 100%;
  background: #ffffff88;
  border: 1px dashed #8d82ba;
}
.float[data-view="point"] .fx-pop {
  background: #292637;
  color: white;
  pointer-events: none;
}
.float[data-view="profile"] > button svg {
  background: var(--pale);
  border-radius: 50%;
}

/* @component Controls */
.controls .slider {
  display: flex;
  align-items: center;
  position: relative;
  height: 28px;
  touch-action: none;
}
.slider > span:first-child,
.meter {
  height: 7px;
  border-radius: 8px;
  background: #edeaf7;
  position: relative;
  flex: 1;
}
.slider > span:first-child > span,
.meter > div {
  position: absolute;
  height: 100%;
  border-radius: 8px;
  background: var(--main);
}
.slider [role="slider"] {
  display: block;
  width: 19px;
  height: 19px;
  background: white;
  border-radius: 50%;
  border: 2px solid var(--main);
  box-shadow: 0 2px 5px #38208738;
  cursor: grab;
}
.controls label {
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 8px;
}
.controls .switcher {
  background: #d9dbe6;
  border-radius: 18px;
  width: 42px;
  padding: 3px;
  justify-content: flex-start;
}
.controls .switcher span {
  background: white;
  height: 18px;
  width: 18px;
  border-radius: 50%;
  transition: transform 0.2s;
}
.controls .switcher[data-state="checked"] {
  background: var(--main);
}
.controls .switcher[data-state="checked"] span {
  transform: translateX(18px);
}
.controls[data-view="plan"] label {
  border-radius: 9px;
  border: 1px solid #ecebf3;
  padding: 9px;
}
.controls[data-view="plan"] label + label {
  margin-top: 9px;
}
.controls[data-view="plan"] label:has([aria-checked="true"]) {
  border-color: var(--main);
  background: var(--pale);
}
.controls[data-view="plan"] [role="radio"],
.controls [role="checkbox"] {
  border: 1px solid #cccddd;
  border-radius: 50%;
  width: 18px;
  min-height: 18px;
}
.controls[data-view="plan"] [role="radio"] span {
  border-radius: 50%;
  width: 10px;
  height: 10px;
  background: var(--main);
}
.controls [role="checkbox"] {
  border-radius: 5px;
}
.controls [role="checkbox"][aria-checked="true"] {
  color: white;
  background: var(--main);
}
.controls label:has([role="checkbox"][aria-checked="true"]) {
  text-decoration: line-through;
  color: var(--gray);
}
.controls .bookmark {
  background: white;
  box-shadow: var(--lift);
  padding: 13px 23px;
  border-radius: 12px;
}
.controls .bookmark[data-state="on"] {
  background: var(--main);
  color: white;
}
.controls[data-view="favorite"] {
  width: auto;
}
.controls .meter > div {
  transition: width 0.12s;
}

/* @component Panels */
.panels {
  padding: 14px;
  gap: 8px;
}
.panels [aria-expanded] {
  display: flex;
  width: 100%;
  justify-content: space-between;
  padding: 6px 2px;
  color: var(--ink);
}
.panels [aria-expanded="true"] svg {
  transform: rotate(180deg);
}
.panels
  :is(
    [data-state="closed"] > span + span,
    [data-state="open"] > span:first-child
  ) {
  display: none;
}
.panels [role="region"],
.panels p,
.panels [data-radix-collapsible-content] {
  color: var(--gray);
  font-size: 12px;
  line-height: 1.6;
  margin: 4px 0;
}
.panels .tabs-line {
  display: flex;
  justify-content: space-around;
  border-bottom: 1px solid #eee;
}
.panels .tabs-line button {
  padding: 5px;
  border-radius: 0;
  color: var(--gray);
}
.panels .tabs-line [data-state="active"] {
  color: var(--main);
  border-bottom: 2px solid;
}
.panels [role="tabpanel"] {
  padding: 20px 0 10px;
  text-align: center;
  display: grid;
  gap: 6px;
}
.panels [role="tabpanel"][hidden] {
  display: none;
}
.panels strong {
  font-size: 24px;
}
.panels .scroll-box {
  height: 145px;
}
.panels .scroll-box button {
  width: 95%;
  justify-content: flex-start;
  padding: 7px 9px;
}
.panels .scroll-bar {
  width: 6px;
  background: #eeeef7;
}
.panels .scroll-bar > div {
  background: #9f91d0;
  border-radius: 6px;
}
.panels .sample {
  padding: 12px;
  border-radius: 8px;
}
.panels[data-view="colors"] [role="radio"] {
  height: 26px;
  width: 26px;
  border-radius: 50%;
  color: white;
}
.panels .density {
  border-bottom: 1px solid #f3f3f7;
  transition: padding 0.2s;
}
.panels .views {
  display: grid;
  gap: 5px;
}
.panels .views button {
  border: 1px solid #e9e7f0;
}
`,sd=Object.assign({"../components/Calendar.tsx":`import { useState } from "react";
import { DayPicker } from "react-day-picker";
import { zhCN } from "react-day-picker/locale";
import "react-day-picker/style.css";

export function Calendar() {
  const [date, set] = useState<Date | undefined>(() => new Date());
  return (
    <div className="kr-calendar">
      <DayPicker
        locale={zhCN}
        mode="single"
        selected={date}
        onSelect={set}
        showOutsideDays
        fixedWeeks
      />
    </div>
  );
}
`,"../components/Carousel.tsx":`import { useState, useEffect } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export function Carousel({
  images = [
    "./landscapes/peaks.jpg",
    "./landscapes/lake.jpg",
    "./landscapes/dunes.jpg",
  ],
}: {
  images?: string[];
}) {
  const [ref, api] = useEmblaCarousel({ loop: true });
  const [index, set] = useState(0);
  useEffect(() => {
    if (!api) return;
    const sync = () => set(api.selectedScrollSnap());
    sync();
    api.on("select", sync);
    return () => {
      api.off("select", sync);
    };
  }, [api]);
  return (
    <div className="kr-carousel" role="region" aria-label="风景轮播">
      <div ref={ref}>
        <div className="kr-track">
          {images.map((src, i) => (
            <div key={src}>
              <img alt={"风景 " + (i + 1)} src={src} />
            </div>
          ))}
        </div>
      </div>
      <button aria-label="上一张" onClick={() => api?.scrollPrev()}>
        <ChevronLeft size={17} />
      </button>
      <button aria-label="下一张" onClick={() => api?.scrollNext()}>
        <ChevronRight size={17} />
      </button>
      <div>
        {images.map((src, i) => (
          <button
            key={src}
            aria-label={"第 " + (i + 1) + " 张"}
            aria-pressed={index === i}
            onClick={() => api?.scrollTo(i)}
          />
        ))}
      </div>
    </div>
  );
}
`,"../components/Counter.tsx":`import { useState, useId } from "react";
import NumberFlow from "@number-flow/react";
import { TrendingUp } from "lucide-react";

export function Counter() {
  const [step, update] = useState(0);
  const id = useId();
  const total = [12840, 14126, 15807, 17852][step];
  const points = [
    [
      0, 9, 6, 16, 11, 19, 12, 15, 28, 21, 25, 18, 24, 34, 31, 42, 36, 44, 41,
      52,
    ],
    [
      3, 12, 5, 13, 15, 8, 12, 20, 16, 25, 20, 26, 31, 24, 35, 30, 38, 48, 41,
      52,
    ],
    [
      5, 2, 8, 16, 9, 13, 18, 16, 23, 32, 28, 34, 24, 26, 39, 32, 44, 38, 50,
      52,
    ],
    [
      0, 9, 14, 8, 9, 21, 15, 23, 20, 14, 23, 36, 27, 31, 37, 44, 35, 42, 49,
      52,
    ],
  ][step];
  const line = points.map((y, x) => x * 10 + "," + (60 - y)).join(" ");
  return (
    <button
      className="kr-counter"
      aria-label="更新数值和趋势"
      onClick={() => update((step + 1) % 4)}
    >
      <span>
        <NumberFlow value={total} locales="en-US" />
        <small>
          <TrendingUp size={15} />+{((total / 10000 - 1) * 100).toFixed(1)}%
        </small>
      </span>
      <svg viewBox="-4 0 198 75" aria-hidden="true">
        <defs>
          <linearGradient id={id} x2="0" y2="1">
            <stop stopColor="currentColor" stopOpacity=".3" />
            <stop offset="1" stopColor="currentColor" stopOpacity="0" />
          </linearGradient>
        </defs>
        <polygon
          points={"0,75 " + line + " 190,75"}
          fill={"url(#" + id + ")"}
        />
        <polyline
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          points={line}
        />
        <circle cx="190" cy="8" r="5" opacity=".18" fill="currentColor" />
        <circle cx="190" cy="8" r="2.6" fill="currentColor" />
      </svg>
    </button>
  );
}
`,"../components/DataTable.tsx":`import {
  useTable,
  tableFeatures,
  type ColumnDef,
  rowSortingFeature,
  createSortedRowModel,
  sortFn_basic,
} from "@tanstack/react-table";
import { ArrowUpDown, ArrowUp, ArrowDown } from "lucide-react";

const rows = [
  { name: "设计系统", state: "进行中", progress: 72 },
  { name: "组件文档", state: "已完成", progress: 100 },
  { name: "交互原型", state: "待开始", progress: 0 },
];
const features = tableFeatures({
  rowSortingFeature,
  sortedRowModel: createSortedRowModel(),
  sortFns: { basic: sortFn_basic },
});
const columns: ColumnDef<typeof features, (typeof rows)[number]>[] = [
  { accessorKey: "name", header: "项目", sortFn: "basic" },
  {
    accessorKey: "state",
    header: "状态",
    sortFn: "basic",
    cell: ({ row }) => (
      <span data-state={row.original.state}>{row.original.state}</span>
    ),
  },
  {
    accessorKey: "progress",
    header: "进度",
    sortFn: "basic",
    cell: ({ row }) => row.original.progress + "%",
  },
];
export function DataTable() {
  const table = useTable({ features, data: rows, columns });
  return (
    <table className="kr-table">
      <thead>
        {table.getHeaderGroups().map((group) => (
          <tr key={group.id}>
            {group.headers.map((h) => {
              const direction = h.column.getIsSorted();
              const Sort =
                direction === "asc"
                  ? ArrowUp
                  : direction === "desc"
                    ? ArrowDown
                    : ArrowUpDown;
              return (
                <th
                  key={h.id}
                  aria-sort={
                    direction === "asc"
                      ? "ascending"
                      : direction === "desc"
                        ? "descending"
                        : "none"
                  }
                >
                  <button onClick={h.column.getToggleSortingHandler()}>
                    <table.FlexRender header={h} />
                    <Sort size={12} />
                  </button>
                </th>
              );
            })}
          </tr>
        ))}
      </thead>
      <tbody>
        {table.getRowModel().rows.map((row) => (
          <tr key={row.id}>
            {row.getAllCells().map((c) => (
              <td key={c.id}>
                <table.FlexRender cell={c} />
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
`,"../components/DropArea.tsx":`import { useState } from "react";
import { useDropzone } from "react-dropzone";
import { CloudUpload, FileCheck2, X } from "lucide-react";

export function DropArea({ onFile }: { onFile?: (file: File) => void }) {
  const [file, set] = useState<File>();
  const [error, message] = useState("");
  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    multiple: false,
    maxSize: 10 * 1024 ** 2,
    onDrop: ([selected]) => {
      set(selected);
      message(selected ? "" : "请选择单个 10 MB 以内的文件");
      if (selected) onFile?.(selected);
    },
  });
  return (
    <div className="kr-drop">
      {file ? (
        <div>
          <FileCheck2 />
          <strong>{file.name}</strong>
          <small>{(file.size / 1024).toFixed(1)} KB · 仅本地预览</small>
          <button aria-label="移除文件" onClick={() => set(undefined)}>
            <X size={16} />
          </button>
        </div>
      ) : (
        <div
          {...getRootProps({ role: "button", "aria-label": "选择本地文件" })}
        >
          <input {...getInputProps()} />
          <CloudUpload size={29} />
          <strong>
            {isDragActive ? "松开以选择文件" : "拖放文件或点击选择"}
          </strong>
          <small role="status">{error || "仅限本地 · 最大 10 MB"}</small>
        </div>
      )}
    </div>
  );
}
`,"../components/Notice.tsx":`import { useId, useState } from "react";
import { toast, Toaster } from "sonner";
import { Check, X, BellRing } from "lucide-react";

export function Notice() {
  const id = useId();
  const [visible, setVisible] = useState(true);
  function show() {
    setVisible(true);
    toast.success("保存成功", {
      description: "你的更改已成功保存。",
      toasterId: id,
    });
  }
  return (
    <div className="kr-notify">
      <Toaster id={id} position="bottom-right" richColors closeButton />
      {visible ? (
        <div className="kr-notice">
          <button onClick={show} aria-label="触发保存成功通知">
            <i>
              <Check size={16} strokeWidth={3} />
            </i>
            <span>
              <strong>保存成功</strong>你的更改已成功保存。
            </span>
          </button>
          <button aria-label="关闭示例通知" onClick={() => setVisible(false)}>
            <X size={16} />
          </button>
        </div>
      ) : (
        <button className="kr-trigger" onClick={show}>
          <BellRing size={16} />
          显示通知
        </button>
      )}
    </div>
  );
}
`,"../components/Palette.tsx":`import { useState } from "react";
import { Command } from "cmdk";
import { Search, FilePlus2, FolderOpen, Settings, Check } from "lucide-react";

const actions = [
  { name: "新建文件", icon: FilePlus2, key: "N" },
  { name: "打开项目", icon: FolderOpen, key: "O" },
  { name: "偏好设置", icon: Settings, key: "," },
];
export function Palette({ onSelect }: { onSelect?: (name: string) => void }) {
  // cmdk scrolls the selected option into view on mount. Wait for user focus in the gallery.
  const [highlight, highlightItem] = useState("__idle__");
  const [search, query] = useState("");
  const [chosen, choose] = useState("");
  function run(name: string) {
    query("");
    choose(name);
    onSelect?.(name);
  }
  return (
    <Command
      value={highlight}
      onValueChange={highlightItem}
      onFocus={() => {
        if (highlight === "__idle__") highlightItem(actions[0].name || "");
      }}
      className="kr-palette"
      label="命令面板"
      loop
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          query("");
          choose("");
        }
        const action = actions.find((a) => a.key === e.key.toUpperCase());
        if (action && (e.ctrlKey || e.metaKey)) {
          e.preventDefault();
          run(action.name);
        }
      }}
    >
      <div>
        <Search size={16} />
        <Command.Input
          value={search}
          onValueChange={(v) => {
            query(v);
            choose("");
          }}
          placeholder="搜索命令或输入…"
        />
        <kbd>ESC</kbd>
      </div>
      <Command.List>
        <Command.Empty>未找到命令</Command.Empty>
        {actions.map(({ name, key, icon: Icon }) => (
          <Command.Item key={name} value={name} onSelect={() => run(name)}>
            <Icon size={15} />
            {name}
            {chosen === name ? <Check size={15} /> : <span>⌘ {key}</span>}
          </Command.Item>
        ))}
      </Command.List>
    </Command>
  );
}
`,"../components/Passcode.tsx":`import { useState } from "react";
import { OTPInput, REGEXP_ONLY_DIGITS } from "input-otp";

export function Passcode({
  initial = "",
  onComplete,
}: {
  initial?: string;
  onComplete?: (code: string) => void;
}) {
  const [value, change] = useState(initial);
  return (
    <div className="kr-otp">
      <OTPInput
        aria-label="六位数字验证码"
        value={value}
        onChange={change}
        onComplete={onComplete}
        maxLength={6}
        pattern={REGEXP_ONLY_DIGITS}
        inputMode="numeric"
        pushPasswordManagerStrategy="none"
        render={({ slots, isFocused }) => (
          <div className="kr-digits">
            {slots.map(({ char, isActive }, i) => (
              <span
                key={i}
                className={
                  isActive || (!isFocused && i === value.length && !!initial)
                    ? "current"
                    : ""
                }
              >
                {char}
              </span>
            ))}
          </div>
        )}
      />
      {value.length === 6 && (
        <button onClick={() => change("")}>重新输入</button>
      )}
    </div>
  );
}
`,"../components/SortList.tsx":`import { useState } from "react";
import { DragDropProvider } from "@dnd-kit/react";
import { isSortable, useSortable } from "@dnd-kit/react/sortable";
import { GripVertical, FileText, PanelsTopLeft, CodeXml } from "lucide-react";

const entries = [
  { label: "需求文档", Icon: FileText, color: "#527dff" },
  { label: "界面设计", Icon: PanelsTopLeft, color: "#8953ef" },
  { label: "前端开发", Icon: CodeXml, color: "#ee9344" },
];

function Row({
  id,
  index,
  raised,
}: {
  id: number;
  index: number;
  raised: boolean;
}) {
  const { ref, isDragging, handleRef } = useSortable({ id, index });
  const { label, Icon, color } = entries[id];
  return (
    <div ref={ref} style={{ zIndex: isDragging ? 3 : raised ? 1 : 0 }}>
      <button ref={handleRef} className={isDragging || raised ? "raised" : ""}>
        <GripVertical size={16} />
        <Icon size={16} color={color} />
        {label}
      </button>
    </div>
  );
}
export function SortList() {
  const [items, set] = useState([0, 1, 2]);
  const [active, setActive] = useState(false);
  return (
    <div className="kr-sort">
      <DragDropProvider
        onDragStart={() => setActive(true)}
        onDragEnd={({ operation, canceled }) => {
          setActive(false);
          const { source } = operation;
          if (
            canceled ||
            !isSortable(source) ||
            source.initialIndex === source.index
          )
            return;
          const next = items.slice();
          const [moved] = next.splice(source.initialIndex, 1);
          next.splice(source.index, 0, moved);
          set(next);
        }}
      >
        {items.map((id, index) => (
          <Row key={id} id={id} index={index} raised={index === 1 && !active} />
        ))}
      </DragDropProvider>
    </div>
  );
}
`,"../components/Tooltip.tsx":`import { useState } from "react";
import {
  useFloating,
  useHover,
  useFocus,
  useDismiss,
  useRole,
  useInteractions,
  offset,
  flip,
  shift,
  autoUpdate,
} from "@floating-ui/react";
import { MousePointer2 } from "lucide-react";

export function Tooltip() {
  const [open, set] = useState(false);
  const { refs, floatingStyles, context, placement } = useFloating({
    open,
    onOpenChange: set,
    placement: "top",
    whileElementsMounted: autoUpdate,
    middleware: [offset(12), flip(), shift({ padding: 8 })],
  });
  const { getReferenceProps, getFloatingProps } = useInteractions([
    useHover(context, { mouseOnly: true }),
    useFocus(context),
    useDismiss(context),
    useRole(context, { role: "tooltip" }),
  ]);
  return (
    <div className="kr-tip">
      <button
        className="kr-trigger"
        ref={refs.setReference}
        {...getReferenceProps({
          onClick: () => set(true),
          onBlur: () => set(false),
        })}
      >
        <MousePointer2 size={16} />
        悬停查看
      </button>
      {open && (
        <div
          ref={refs.setFloating}
          style={floatingStyles}
          data-side={placement}
          {...getFloatingProps()}
        >
          提示会跟随按钮定位
        </div>
      )}
    </div>
  );
}
`}),cd=[`全部`,`反馈提示`,`输入选择`,`数据展示`,`交互操作`],ld=Object.assign({"../effects/Calendar.tsx":`import { useState } from "react";
import { DayPicker, type DateRange } from "react-day-picker";
import { zhCN } from "react-day-picker/locale";
import "react-day-picker/style.css";

export function Calendar({ preset = "range" }: { preset?: string }) {
  const today = new Date();
  const date = (day: number) =>
    new Date(today.getFullYear(), today.getMonth(), day);
  const [single, set] = useState(
    preset === "events"
      ? date(12)
      : preset === "weekday" && [0, 6].includes(today.getDay())
        ? date(today.getDate() + (today.getDay() === 0 ? 1 : 2))
        : today,
  );
  const [many, pick] = useState<Date[]>([date(6), date(12)]);
  const [range, change] = useState<DateRange | undefined>(
    preset === "week" ? undefined : { from: date(8), to: date(13) },
  );
  const events: Record<number, string> = {
    3: "周会",
    12: "设计评审",
    22: "版本发布",
  };
  const common = { locale: zhCN, showOutsideDays: true, fixedWeeks: true };
  return (
    <div className="kr-calendar extra-date" data-view={preset}>
      {preset === "multi" ? (
        <DayPicker
          {...common}
          mode="multiple"
          max={3}
          selected={many}
          onSelect={(d) => pick(d || [])}
        />
      ) : preset === "range" || preset === "week" ? (
        <DayPicker
          {...common}
          mode="range"
          min={1}
          selected={range}
          onSelect={(r, day) => {
            if (preset === "range") {
              change(range?.to ? { from: day, to: undefined } : r);
              return;
            }
            const start = new Date(day);
            start.setDate(day.getDate() - ((day.getDay() + 6) % 7));
            const end = new Date(start);
            end.setDate(start.getDate() + 6);
            change({ from: start, to: end });
          }}
        />
      ) : (
        <DayPicker
          {...common}
          mode="single"
          required
          selected={single}
          onSelect={set}
          disabled={
            preset === "weekday"
              ? { dayOfWeek: [0, 6] }
              : preset === "future"
                ? { before: today }
                : undefined
          }
          captionLayout={preset === "month" ? "dropdown" : "label"}
          startMonth={new Date(today.getFullYear() - 10, 0)}
          endMonth={new Date(today.getFullYear() + 10, 11)}
          modifiers={{
            event: (d) => preset === "events" && !!events[d.getDate()],
          }}
          modifiersClassNames={{ event: "fx-event" }}
          footer={
            preset === "events"
              ? single.toLocaleDateString() +
                " · " +
                (events[single.getDate()] || "当天空闲")
              : undefined
          }
        />
      )}
    </div>
  );
}
`,"../effects/Carousel.tsx":`import { useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
const labels = ["暮色山巅", "湖畔小屋", "沙丘漫步"];
export function Carousel({
  preset = "thumbs",
  images = [
    "./landscapes/peaks.jpg",
    "./landscapes/lake.jpg",
    "./landscapes/dunes.jpg",
  ],
}: {
  preset?: string;
  images?: string[];
}) {
  const film = preset === "film",
    story = preset === "story",
    vertical = preset === "vertical",
    quote = preset === "quote";
  const [ref, api] = useEmblaCarousel({
    loop: !film && !story,
    axis: vertical ? "y" : "x",
    dragFree: film,
  });
  const [i, set] = useState(0);
  const [playing, play] = useState(false);
  const [pos, move] = useState(0);
  const slides = film ? [...images, ...images] : images;
  useEffect(() => {
    if (!api) return;
    const sync = () => set(api.selectedScrollSnap());
    const track = () => move(Math.min(1, Math.max(0, api.scrollProgress())));
    const stop = () => play(false);
    const timer = playing
      ? setInterval(() => api.scrollNext(), 3000)
      : undefined;
    api.on("select", sync).on("pointerDown", stop);
    if (film) api.on("scroll", track);
    return () => {
      clearInterval(timer);
      api.off("select", sync).off("pointerDown", stop).off("scroll", track);
    };
  }, [api, playing, film]);
  return (
    <div className="fx slides" data-view={preset}>
      <div ref={ref}>
        <div>
          {slides.map((src, n) => (
            <div className="slide" key={n}>
              {story ? (
                <>
                  <b>0{n + 1}</b>
                  <strong>{["创建项目", "选择组件", "分享成果"][n]}</strong>
                  <span>
                    {
                      [
                        "输入项目名称并选择模板",
                        "按功能挑选交互示例",
                        "复制提示词给你的 AI",
                      ][n]
                    }
                  </span>
                </>
              ) : quote ? (
                <>
                  <strong>
                    “
                    {
                      [
                        "找组件的时间少了一半。",
                        "键盘就能完成整个流程。",
                        "终于能直接预览动效了。",
                      ][n]
                    }
                    ”
                  </strong>
                  <span>
                    <i>{["林", "雨", "夏"][n]}</i>
                    {["小林 · 设计师", "小雨 · 产品经理", "小夏 · 工程师"][n]}
                  </span>
                </>
              ) : (
                <>
                  <img draggable={false} src={src} alt={labels[n % 3]} />
                  {["auto", "caption"].includes(preset) && (
                    <b>
                      0{n + 1}　{labels[n]}
                    </b>
                  )}
                </>
              )}
            </div>
          ))}
        </div>
      </div>
      {film ? (
        <progress value={pos} max="1" />
      ) : story ? (
        <div className="row">
          <button disabled={!i} onClick={() => api?.scrollPrev()}>
            上一步
          </button>
          <button
            className="primary"
            onClick={() => (i === 2 ? api?.scrollTo(0) : api?.scrollNext())}
          >
            {i === 2 ? "重新开始" : "下一步"}
          </button>
        </div>
      ) : preset === "thumbs" || quote ? (
        <div className="thumbs">
          {images.map((src, n) => (
            <button
              key={n}
              aria-label={"跳到第" + (n + 1) + "张"}
              aria-pressed={i === n}
              onClick={() => api?.scrollTo(n)}
            >
              {!quote && <img src={src} alt="" />}
            </button>
          ))}
        </div>
      ) : (
        <div className="arrows">
          <button aria-label="上一张" onClick={() => api?.scrollPrev()}>
            <ChevronLeft size={18} />
          </button>
          {preset === "auto" && (
            <button
              aria-label={playing ? "暂停" : "播放"}
              onClick={() => play(!playing)}
            >
              {playing ? <Pause size={16} /> : <Play size={16} />}
            </button>
          )}
          <button aria-label="下一张" onClick={() => api?.scrollNext()}>
            <ChevronRight size={18} />
          </button>
        </div>
      )}
    </div>
  );
}
`,"../effects/Controls.tsx":`import { useEffect, useState } from "react";
import {
  Slider,
  Switch,
  RadioGroup,
  Checkbox,
  Progress,
  ToggleGroup,
  Toggle,
} from "radix-ui";
import {
  Check,
  Bookmark,
  AlignLeft,
  AlignCenter,
  AlignRight,
  Bold,
  Italic,
  Underline,
} from "lucide-react";
export function Controls({ preset = "volume" }: { preset?: string }) {
  const budget = preset === "budget";
  const [values, set] = useState(budget ? [120, 360] : [65]);
  const [list, update] = useState(["完成原型"]);
  const [percent, move] = useState(35);
  const [flag, toggle] = useState(false);
  const [option, pick] = useState(preset === "size" ? "M" : "left");
  const [format, style] = useState(["bold"]);
  useEffect(() => {
    if (preset !== "meter" || !flag) return;
    const timer = setTimeout(() => {
      move(percent + 1);
      if (percent === 99) toggle(false);
    }, 65);
    return () => clearTimeout(timer);
  }, [flag, percent, preset]);
  const bar = (n: number) => (
    <Progress.Root className="meter" value={n}>
      <Progress.Indicator style={{ width: n + "%" }} />
    </Progress.Root>
  );
  const align = preset === "align";
  return (
    <div className="fx controls" data-view={preset}>
      {budget || preset === "volume" ? (
        <>
          <div className="row">
            <b>{budget ? "预算范围" : "音量"}</b>
            <em>{budget ? "¥" + values.join(" – ¥") : values[0] + "%"}</em>
          </div>
          <Slider.Root
            className="slider"
            value={values}
            onValueChange={set}
            max={budget ? 500 : 100}
            step={budget ? 10 : 1}
            minStepsBetweenThumbs={1}
          >
            <Slider.Track>
              <Slider.Range />
            </Slider.Track>
            {values.map((_, i) => (
              <Slider.Thumb
                key={i}
                aria-label={budget ? (i ? "上限" : "下限") : "音量"}
              />
            ))}
          </Slider.Root>
        </>
      ) : preset === "switches" ? (
        ["推送通知", "电子邮件", "短信提醒"].map((s, i) => (
          <label key={s} className="row">
            {s}
            <Switch.Root className="switcher" defaultChecked={i !== 1}>
              <Switch.Thumb />
            </Switch.Root>
          </label>
        ))
      ) : preset === "plan" ? (
        <RadioGroup.Root defaultValue="专业版">
          {["基础版", "专业版"].map((s, i) => (
            <label key={s} className="row">
              <b>{s}</b> ¥{i ? 39 : 9} / 月{" "}
              <RadioGroup.Item value={s}>
                <RadioGroup.Indicator />
              </RadioGroup.Item>
            </label>
          ))}
        </RadioGroup.Root>
      ) : preset === "tasks" ? (
        <>
          {bar((list.length / 3) * 100)}
          <small>已完成 {list.length} / 3</small>
          {["完成原型", "确认配色", "发布更新"].map((s) => (
            <label key={s}>
              <Checkbox.Root
                checked={list.includes(s)}
                onCheckedChange={(v) =>
                  update(v ? [...list, s] : list.filter((x) => x !== s))
                }
              >
                <Checkbox.Indicator>
                  <Check size={13} />
                </Checkbox.Indicator>
              </Checkbox.Root>{" "}
              {s}
            </label>
          ))}
        </>
      ) : preset === "meter" ? (
        <>
          <div className="row">
            <b>上传演示</b>
            {percent}%
          </div>
          {bar(percent)}
          <button
            className="primary"
            onClick={() => {
              if (percent >= 100) move(0);
              toggle(!flag);
            }}
          >
            {flag ? "暂停" : percent === 100 ? "重播" : "开始"}
          </button>
        </>
      ) : preset === "favorite" ? (
        <Toggle.Root
          className="bookmark"
          pressed={flag}
          onPressedChange={toggle}
        >
          <Bookmark size={19} fill={flag ? "currentColor" : "none"} />
          {flag ? "已收藏" : "收藏"}
        </Toggle.Root>
      ) : preset === "style" ? (
        <>
          <ToggleGroup.Root
            className="segments"
            type="multiple"
            value={format}
            onValueChange={style}
          >
            {[Bold, Italic, Underline].map((Icon, i) => (
              <ToggleGroup.Item
                key={i}
                aria-label={["粗体", "斜体", "下划线"][i]}
                value={["bold", "italic", "underline"][i]}
              >
                <Icon size={17} />
              </ToggleGroup.Item>
            ))}
          </ToggleGroup.Root>
          <span
            style={{
              fontSize: 18,
              fontWeight: format.includes("bold") ? 700 : 400,
              fontStyle: format.includes("italic") ? "italic" : "normal",
              textDecoration: format.includes("underline")
                ? "underline"
                : "none",
            }}
          >
            Kitroom Studio
          </span>
        </>
      ) : (
        <>
          <ToggleGroup.Root
            className="segments"
            type="single"
            value={option}
            onValueChange={(s) => s && pick(s)}
          >
            {(align ? ["left", "center", "right"] : ["S", "M", "L", "XL"]).map(
              (s, i) => {
                const Icon = [AlignLeft, AlignCenter, AlignRight][i];
                return (
                  <ToggleGroup.Item
                    key={s}
                    value={s}
                    disabled={s === "XL"}
                    aria-label={align ? ["左对齐", "居中", "右对齐"][i] : s}
                  >
                    {align ? <Icon size={17} /> : s}
                  </ToggleGroup.Item>
                );
              },
            )}
          </ToggleGroup.Root>
          {align ? (
            <span style={{ textAlign: option as "left" | "center" | "right" }}>
              山间的风
              <br />
              吹过清晨的湖面。
            </span>
          ) : (
            <small>已选 {option} · XL 缺货</small>
          )}
        </>
      )}
    </div>
  );
}
`,"../effects/Counter.tsx":`import { useState, useEffect } from "react";
import NumberFlow from "@number-flow/react";
import { Heart, Minus, Plus, EyeOff, Eye, RotateCcw } from "lucide-react";
const defaults = {
  price: 0,
  stepper: 2,
  timer: 65,
  percent: 60,
  heart: 999,
  balance: 1874.25,
  temperature: 24,
};
export function Counter({
  preset = "price",
}: {
  preset?: keyof typeof defaults;
}) {
  const [v, set] = useState(defaults[preset]);
  const [active, toggle] = useState(false);
  useEffect(() => {
    if (preset !== "timer" || !active || !v) return;
    const timer = setTimeout(() => {
      set(v - 1);
      if (v === 1) toggle(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, [active, v, preset]);
  const money = { style: "currency", currency: "CNY" } as const;
  const pad = { minimumIntegerDigits: 2 };
  const temp = preset === "temperature";
  const add = (x: number) => set(v + x);
  const number = (value: number, suffix = "") => (
    <NumberFlow value={value} suffix={suffix} locales="en-US" />
  );
  if (preset === "percent")
    return (
      <button
        className="fx ring"
        aria-label="推进进度"
        onClick={() => set((v + 20) % 120)}
        style={{ background: "conic-gradient(#7950ed " + v + "%,#fff 0)" }}
      >
        <b>{number(v, "%")}</b>
      </button>
    );
  return (
    <div className="fx flow" data-view={preset}>
      {preset === "price" ? (
        <>
          <div className="segments">
            {["月付", "年付"].map((s, i) => (
              <button key={s} aria-pressed={v === i} onClick={() => set(i)}>
                {s}
              </button>
            ))}
          </div>
          <b>
            <NumberFlow value={v ? 299 : 32} prefix="¥" />
            <small> / {v ? "年" : "月"}</small>
          </b>
        </>
      ) : preset === "timer" ? (
        <>
          <b>
            <NumberFlow value={Math.floor(v / 60)} format={pad} />:
            <NumberFlow value={v % 60} format={pad} />
          </b>
          <div className="row">
            <button
              className="primary"
              onClick={() => {
                if (!v) set(65);
                toggle(!active);
              }}
            >
              {active ? "暂停" : v === 65 ? "开始" : "继续"}
            </button>
            <button
              aria-label="重置"
              onClick={() => {
                set(65);
                toggle(false);
              }}
            >
              <RotateCcw size={17} />
            </button>
          </div>
        </>
      ) : preset === "heart" ? (
        <button
          className="row"
          aria-label="点赞"
          aria-pressed={active}
          onClick={() => {
            add(active ? -1 : 1);
            toggle(!active);
          }}
        >
          <Heart
            size={32}
            fill={active ? "#ee476d" : "none"}
            color={active ? "#ee476d" : "#ada7b9"}
          />
          <b>{number(v)}</b>
        </button>
      ) : preset === "balance" ? (
        <>
          <div className="row">
            钱包余额
            <button aria-label="切换余额可见性" onClick={() => toggle(!active)}>
              {active ? <EyeOff size={17} /> : <Eye size={17} />}
            </button>
          </div>
          <b>
            {active ? (
              "****"
            ) : (
              <NumberFlow locales="zh-CN" value={v} format={money} />
            )}
          </b>
          <button onClick={() => add(128.5)}>模拟入账 +128.50</button>
        </>
      ) : (
        <>
          <div className="row">
            <button
              aria-label="减少"
              disabled={v <= (temp ? 16 : 1)}
              onClick={() => add(-1)}
            >
              <Minus size={17} />
            </button>
            <b>
              {temp
                ? number(
                    active ? +(v * 1.8 + 32).toFixed(1) : v,
                    active ? "°F" : "°C",
                  )
                : number(v)}
            </b>
            <button
              aria-label="增加"
              disabled={v >= (temp ? 30 : 9)}
              onClick={() => add(1)}
            >
              <Plus size={17} />
            </button>
          </div>
          {temp ? (
            <button onClick={() => toggle(!active)}>
              切换为 {active ? "摄氏" : "华氏"}
            </button>
          ) : (
            <span>
              合计{" "}
              <NumberFlow value={v * 29.9} locales="zh-CN" format={money} />
            </span>
          )}
        </>
      )}
    </div>
  );
}
`,"../effects/DataTable.tsx":`import { useState } from "react";
import {
  useTable,
  tableFeatures,
  type ColumnDef,
  rowSelectionFeature,
  columnVisibilityFeature,
} from "@tanstack/react-table";
import { ChevronRight } from "lucide-react";
const entries = [
  "设计系统",
  "产品文档",
  "交互原型",
  "品牌设计",
  "视觉探索",
  "需求文档",
].map((name, i) => ({
  name,
  state: ["进行中", "已完成", "待开始"][i % 3],
  percent: [72, 100, 0, 36, 100, 0][i],
}));
const features = tableFeatures({
  rowSelectionFeature,
  columnVisibilityFeature,
});
const cols: ColumnDef<typeof features, (typeof entries)[number]>[] = [
  { accessorKey: "name", header: "项目" },
  { accessorKey: "state", header: "状态" },
  { accessorKey: "percent", header: "进度" },
];
export function DataTable({ preset = "search" }: { preset?: string }) {
  const [data, set] = useState(entries);
  const [filter, search] = useState("");
  const [page, jump] = useState(0);
  const [expanded, expand] = useState("");
  const select = preset === "select",
    detail = preset === "expand";
  const rows = data.filter((r) =>
    preset === "filter"
      ? r.state.includes(filter)
      : r.name.includes(filter.trim()),
  );
  const table = useTable({
    features,
    columns: cols,
    data: rows.slice(page * 3, page * 3 + 3),
    getRowId: (r) => r.name,
  });
  return (
    <div className="fx dataset">
      {preset === "search" && (
        <input
          type="search"
          aria-label="搜索项目名"
          placeholder="搜索项目名…"
          value={filter}
          onChange={(e) => search(e.target.value)}
        />
      )}
      {preset === "filter" && (
        <div className="segments">
          {["", "进行中", "已完成", "待开始"].map((s) => (
            <button
              key={s}
              aria-pressed={filter === s}
              onClick={() => search(s)}
            >
              {s || "全部"}
            </button>
          ))}
        </div>
      )}
      {preset === "columns" && (
        <div className="row">
          {["state", "percent"].map((s, i) => (
            <label key={s}>
              <input
                type="checkbox"
                checked={table.getColumn(s)?.getIsVisible()}
                onChange={() => table.getColumn(s)?.toggleVisibility()}
              />
              显示{["状态", "进度"][i]}
            </label>
          ))}
        </div>
      )}
      <table>
        <thead>
          <tr>
            {select && (
              <th>
                <input
                  type="checkbox"
                  aria-label="全选"
                  checked={table.getIsAllRowsSelected()}
                  onChange={() => table.toggleAllRowsSelected()}
                />
              </th>
            )}
            {table.getHeaderGroups()[0].headers.map((h) => (
              <th key={h.id}>
                <table.FlexRender header={h} />
              </th>
            ))}
          </tr>
        </thead>
        {table.getRowModel().rows.map((r) => (
          <tbody key={r.id}>
            <tr data-selected={r.getIsSelected()}>
              {select && (
                <td>
                  <input
                    type="checkbox"
                    aria-label={"选择" + r.id}
                    checked={r.getIsSelected()}
                    onChange={() => r.toggleSelected()}
                  />
                </td>
              )}
              {r.getVisibleCells().map((c) => (
                <td key={c.id}>
                  {c.column.id === "name" && detail ? (
                    <button
                      aria-expanded={expanded === r.id}
                      onClick={() => expand(expanded === r.id ? "" : r.id)}
                    >
                      <ChevronRight size={13} />
                      {r.id}
                    </button>
                  ) : c.column.id === "percent" ? (
                    preset === "edit" ? (
                      <input
                        type="number"
                        aria-label={r.id + "进度"}
                        min={0}
                        max={100}
                        defaultValue={r.original.percent}
                        onKeyDown={(e) => {
                          if (e.key === "Escape")
                            e.currentTarget.value = String(r.original.percent);
                          if (["Enter", "Escape"].includes(e.key))
                            e.currentTarget.blur();
                        }}
                        onBlur={(e) => {
                          const percent = Math.max(
                            0,
                            Math.min(100, Math.round(+e.target.value)),
                          );
                          e.target.value = String(percent);
                          set(
                            data.map((x) =>
                              x.name === r.id
                                ? {
                                    ...x,
                                    percent,
                                    state:
                                      percent === 100
                                        ? "已完成"
                                        : percent
                                          ? "进行中"
                                          : "待开始",
                                  }
                                : x,
                            ),
                          );
                        }}
                      />
                    ) : (
                      r.original.percent + "%"
                    )
                  ) : (
                    String(c.getValue())
                  )}
                </td>
              ))}
            </tr>
            {expanded === r.id && (
              <tr>
                <td colSpan={3}>
                  剩余 {100 - r.original.percent}% · {r.original.name} 小组
                </td>
              </tr>
            )}
          </tbody>
        ))}
      </table>
      {!rows.length && <small>暂无匹配项目</small>}
      {select && (
        <small>
          已选{" "}
          {table.getRowModel().rows.filter((r) => r.getIsSelected()).length} 项
        </small>
      )}
      {preset === "page" && (
        <div className="row">
          <button onClick={() => jump(0)} disabled={!page}>
            上页
          </button>
          {page + 1} / 2
          <button disabled={!!page} onClick={() => jump(1)}>
            下页
          </button>
        </div>
      )}
    </div>
  );
}
`,"../effects/DropArea.tsx":`import { useState, useEffect } from "react";
import { useDropzone } from "react-dropzone";
import {
  CloudUpload,
  Images,
  FileText,
  Clipboard,
  FileSpreadsheet,
  UserRound,
  Files,
  X,
} from "lucide-react";
const modes = {
  avatar: [UserRound, "选择头像", "PNG / JPG · 2 MB"],
  batch: [Files, "批量添加文件", "最多 3 个 · 每个 10 MB"],
  pdf: [FileText, "拖入 PDF 文档", "仅限 PDF · 10 MB"],
  paste: [Clipboard, "点击选择或粘贴截图", "聚焦后按 ⌘ / Ctrl + V"],
  csv: [FileSpreadsheet, "导入表格", "CSV 首行预览 · 1 MB"],
  gallery: [Images, "添加图片", "最多 3 张 · 每张 10 MB"],
  progress: [CloudUpload, "模拟上传", "仅限本地 · 10 MB"],
} as const;
function ImagePreview({ file }: { file: File }) {
  const [url, set] = useState("");
  useEffect(() => {
    const path = URL.createObjectURL(file);
    set(path);
    return () => URL.revokeObjectURL(path);
  }, [file]);
  return <img src={url || undefined} alt={file.name} />;
}
export function DropArea({
  preset = "avatar",
}: {
  preset?: keyof typeof modes;
}) {
  const [Icon, label, limit] = modes[preset];
  const [files, set] = useState<File[]>([]);
  const [error, warn] = useState("");
  const [header, read] = useState("");
  const [pct, update] = useState(0);
  const image = ["avatar", "gallery", "paste"].includes(preset);
  const multiple = preset === "batch" || preset === "gallery";
  const size = preset === "avatar" ? 2 : preset === "csv" ? 1 : 10;
  const { getInputProps, getRootProps, isDragActive } = useDropzone({
    multiple,
    maxFiles: multiple ? 3 : 1,
    maxSize: size * 1024 ** 2,
    accept:
      preset === "pdf"
        ? { "application/pdf": [".pdf"] }
        : preset === "csv"
          ? { "text/csv": [".csv"] }
          : preset === "avatar"
            ? { "image/jpeg": [".jpg", ".jpeg"], "image/png": [".png"] }
            : image
              ? { "image/*": [] }
              : undefined,
    onDrop: (ok, bad) => {
      set(ok);
      update(0);
      read("");
      const code = bad[0]?.errors[0]?.code;
      warn(
        code === "file-too-large"
          ? "超出 " + size + " MB 上限"
          : code === "too-many-files"
            ? "最多选择 " + (multiple ? 3 : 1) + " 个"
            : code
              ? "文件格式不支持"
              : "",
      );
    },
  });
  useEffect(() => {
    if (!files.length || preset !== "csv") return;
    let live = true;
    files[0]
      .text()
      .then((text) => {
        if (live) read(text.split(/\\r?\\n/)[0] || "首行为空");
      })
      .catch(() => {
        if (live) warn("读取失败");
      });
    return () => {
      live = false;
    };
  }, [files, preset]);
  useEffect(() => {
    if (!files.length || preset !== "progress" || pct === 100) return;
    const id = setTimeout(() => update(pct + 5), 170);
    return () => clearTimeout(id);
  }, [files, preset, pct]);
  return (
    <div className="fx uploads" data-view={preset}>
      <div {...getRootProps({ role: "button", "aria-label": label })}>
        <input {...getInputProps()} />
        {preset === "avatar" && files.length ? (
          <ImagePreview file={files[0]} />
        ) : (
          <Icon size={23} />
        )}
        <b>{isDragActive ? "松开文件" : label}</b>
        <small>{limit}</small>
      </div>
      {error && <small role="alert">{error}</small>}
      <div className="file-list">
        {files.map((file, i) => (
          <div key={i}>
            {image && preset !== "avatar" ? (
              <ImagePreview file={file} />
            ) : (
              <span>
                {file.name} · {(file.size / 1024).toFixed(1)} KB
              </span>
            )}
            <button
              aria-label={"移除 " + file.name}
              onClick={() => {
                set(files.filter((f) => f !== file));
                read("");
              }}
            >
              <X size={13} />
            </button>
          </div>
        ))}
      </div>
      {header && <code>{header}</code>}
      {preset === "progress" && files.length > 0 && (
        <div>
          <progress max="100" value={pct} />
          {pct === 100 ? "模拟完成" : pct + "% · 点叉号取消"}
        </div>
      )}
    </div>
  );
}
`,"../effects/Notice.tsx":`import { useId, useState } from "react";
import { toast, Toaster } from "sonner";
import {
  Star,
  Cloud,
  TriangleAlert,
  FileDown,
  Trash2,
  Users,
  WifiOff,
} from "lucide-react";
const actions = {
  undo: [Trash2, "项目草稿", "删除"],
  retry: [WifiOff, "网络连接失败", "重新连接"],
  sync: [Cloud, "云端同步", "开始同步"],
  warning: [TriangleAlert, "存储空间", "清理"],
  queue: [FileDown, "3 份文件", "批量导出"],
  dark: [Star, "阅读清单", "添加书签"],
  invite: [Users, "设计工作区", "发出邀请"],
} as const;
export function Notice({ preset = "undo" }: { preset?: keyof typeof actions }) {
  const uid = useId();
  const [Icon, name, action] = actions[preset];
  const [status, set] = useState("");
  const busy = status === "处理中…";
  const opts = { id: uid, toasterId: uid };
  const done = (s: string) => {
    set(s);
    toast.success(s, opts);
  };
  function run() {
    switch (preset) {
      case "undo":
        set("已移除");
        toast("已删除草稿", {
          ...opts,
          duration: 5000,
          action: { label: "撤销", onClick: () => done("已恢复") },
        });
        break;
      case "sync":
      case "retry": {
        const retry = preset === "retry";
        set("处理中…");
        toast.loading(retry ? "正在连接…" : "同步中…", opts);
        setTimeout(() => done(retry ? "连接已恢复" : "已同步"), 1500);
        break;
      }
      case "warning":
        done("清理完成");
        break;
      case "dark": {
        const next = status ? "" : "已添加";
        set(next);
        toast(next || "已取消书签", {
          ...opts,
          invert: true,
          position: "bottom-center",
        });
        break;
      }
      case "queue":
        ["原型.pdf", "图标.svg", "规范.pdf"].forEach((file, i) =>
          setTimeout(
            () =>
              toast.success(file + " 已导出", { toasterId: uid, id: uid + i }),
            i * 300,
          ),
        );
        break;
      case "invite":
        set("等待回应");
        toast("邀请你加入设计工作区", {
          ...opts,
          duration: Infinity,
          action: { label: "接受", onClick: () => set("已接受") },
          cancel: { label: "忽略", onClick: () => set("已忽略") },
          onDismiss: () => set("已关闭"),
        });
        break;
    }
  }
  const removed = status === "已移除";
  return (
    <div className="fx toast-demo">
      <Toaster id={uid} closeButton richColors />
      <div className="row">
        <Icon
          color={
            preset === "retry" && !status
              ? "#e15350"
              : preset === "warning"
                ? "#e9a12c"
                : "#7250e5"
          }
          fill={preset === "dark" && status ? "#7250e5" : "none"}
          size={21}
        />
        <b>
          {removed
            ? "暂无草稿"
            : preset === "retry" && status
              ? "网络连接"
              : name}
        </b>
        <small>{status}</small>
      </div>
      {preset === "warning" && <progress max={100} value={status ? 36 : 94} />}
      <button
        className="primary"
        disabled={busy}
        onClick={removed ? () => set("") : run}
      >
        {removed
          ? "重置示例"
          : preset === "dark" && status
            ? "取消书签"
            : preset === "warning"
              ? status
                ? "已用 36%"
                : "已用 94% · 清理"
              : action}
      </button>
      {preset === "warning" && (
        <button
          onClick={() => {
            set("");
            toast.warning("空间已用 94%", {
              ...opts,
              action: { label: "清理", onClick: run },
            });
          }}
        >
          触发预警
        </button>
      )}
      {preset === "retry" && (
        <button
          onClick={() => {
            set("");
            toast.error("连接失败", {
              ...opts,
              action: { label: "重试", onClick: run },
            });
          }}
        >
          模拟失败
        </button>
      )}
    </div>
  );
}
`,"../effects/Palette.tsx":`import { useState } from "react";
import { Command } from "cmdk";
import {
  Search,
  Check,
  X,
  Star,
  Sun,
  Moon,
  Heart,
  Cloud,
  Home,
} from "lucide-react";
const sets = {
  pages: ["工作台 home /", "文档 docs /docs", "设置 settings /settings"],
  tags: ["设计", "前端", "研究", "运营"],
  people: ["小林 设计师", "小夏 工程师", "小雨 产品经理"],
  theme: ["浅色", "深色", "紫色"],
  recent: ["移动端规范", "原型设计", "组件文档"],
  actions: ["剪切", "粘贴", "复制链接", "邀请成员"],
  icons: [
    "星形 star",
    "太阳 sun",
    "月亮 moon",
    "爱心 heart",
    "云朵 cloud",
    "主页 home",
  ],
};
const icons = [Star, Sun, Moon, Heart, Cloud, Home];
export function Palette({
  preset = "pages",
  onSelect,
}: {
  preset?: keyof typeof sets;
  onSelect?: (name: string) => void;
}) {
  // cmdk scrolls the selected option into view on mount. Wait for user focus in the gallery.
  const [highlight, highlightItem] = useState("__idle__");
  const [query, set] = useState("");
  const [items, update] = useState(sets[preset]);
  const [picked, choose] = useState<string[]>([]);
  const selected = picked[0] || "";
  const Icon = icons[items.indexOf(selected)];
  function select(name: string) {
    if (preset === "recent") update([name, ...items.filter((x) => x !== name)]);
    choose(
      preset === "tags"
        ? picked.includes(name)
          ? picked.filter((x) => x !== name)
          : [...picked, name]
        : [name],
    );
    set("");
    onSelect?.(name);
  }
  const item = (name: string) => {
    const i = items.indexOf(name),
      Glyph = icons[i],
      [label, sub, path] = name.split(" ");
    return (
      <Command.Item key={name} value={name} onSelect={() => select(name)}>
        {preset === "icons" ? (
          <Glyph size={17} />
        ) : preset === "theme" ? (
          <i style={{ background: ["#ddd", "#343140", "#9064ed"][i] }} />
        ) : preset === "people" ? (
          <i>{label.slice(-1)}</i>
        ) : null}
        {label}
        {picked.includes(name) ? (
          <Check size={13} />
        ) : (
          <small>{path || sub}</small>
        )}
        {preset === "recent" && (
          <button
            aria-label={"移除" + name}
            onClick={(e) => {
              e.stopPropagation();
              update(items.filter((x) => x !== name));
              choose([]);
            }}
          >
            <X size={14} />
          </button>
        )}
      </Command.Item>
    );
  };
  return (
    <Command
      value={highlight}
      onValueChange={highlightItem}
      onFocus={() => {
        if (highlight === "__idle__") highlightItem(items[0] || "");
      }}
      className="fx command"
      data-view={preset}
      data-color={preset === "theme" ? selected : ""}
      loop
      label="搜索面板"
    >
      <div className="row">
        <Search size={15} />
        <Command.Input
          value={query}
          onValueChange={set}
          placeholder={
            preset === "recent"
              ? "最近访问"
              : preset === "icons"
                ? "搜索图标 / star"
                : "输入关键词…"
          }
        />
      </div>
      {picked.length > 0 && (
        <div className="row">
          {preset === "icons" && Icon && <Icon size={22} />}
          {preset === "people" ? "负责人" : "已选"}
          {picked.map((x) => (
            <em key={x}>
              {preset === "pages" ? x.split(" ").pop() : x.split(" ")[0]}
            </em>
          ))}
        </div>
      )}
      <Command.List>
        <Command.Empty>
          {items.length ? "未找到结果" : "暂无记录"}
        </Command.Empty>
        {preset === "actions"
          ? ["编辑", "分享"].map((g, i) => (
              <Command.Group key={g} heading={g}>
                {items.slice(i * 2, i * 2 + 2).map(item)}
              </Command.Group>
            ))
          : items.map(item)}
      </Command.List>
    </Command>
  );
}
`,"../effects/Panels.tsx":`import { useState } from "react";
import {
  Accordion,
  Collapsible,
  Tabs,
  ScrollArea,
  RadioGroup,
  ToggleGroup,
} from "radix-ui";
import { ChevronDown, FileText, Check, LayoutGrid, List } from "lucide-react";
export function Panels({ preset = "faq" }: { preset?: string }) {
  const [color, pick] = useState("#7653ed");
  const [current, choose] = useState(0);
  const [view, change] = useState("网格");
  const [density, adjust] = useState("标准");
  const faq = preset === "faq",
    tabs = preset === "tabs",
    bill = preset === "details";
  const questions = faq
    ? [
        ["可以离线使用吗？", "可以，双击离线文件即可。"],
        ["如何收藏？", "点击卡片上的星标。"],
        ["怎么查看源码？", "在详情中切换到 TSX。"],
      ]
    : [
        ["消息设置", "接收工作区内的新消息提醒。"],
        ["外观设置", "可切换浅色或深色主题。"],
      ];
  const options = tabs ? ["概览", "进度", "动态"] : ["月付", "年付"];
  const names = ["设计", "研发", "运营", "市场"];
  return (
    <div className="fx panels" data-view={preset}>
      {faq || preset === "sections" ? (
        <Accordion.Root
          {...(faq
            ? { type: "single" as const, collapsible: true, defaultValue: "0" }
            : { type: "multiple" as const, defaultValue: ["0"] })}
        >
          {questions.map(([title, text], i) => (
            <Accordion.Item key={i} value={String(i)}>
              <Accordion.Trigger>
                {title}
                <ChevronDown size={16} />
              </Accordion.Trigger>
              <Accordion.Content>{text}</Accordion.Content>
            </Accordion.Item>
          ))}
        </Accordion.Root>
      ) : tabs || preset === "billing" ? (
        <Tabs.Root defaultValue={options[0]}>
          <Tabs.List className={tabs ? "tabs-line" : "segments"}>
            {options.map((s) => (
              <Tabs.Trigger key={s} value={s}>
                {s}
              </Tabs.Trigger>
            ))}
          </Tabs.List>
          {options.map((s, i) => (
            <Tabs.Content key={s} value={s}>
              {tabs ? (
                [
                  "移动端改版 · 共 12 项任务",
                  "已完成 8 项，剩余 4 项",
                  "刚刚更新了配色方案",
                ][i]
              ) : (
                <>
                  <strong>{i ? "¥288 / 年" : "¥30 / 月"}</strong>
                  <small>{i ? "年付享八折" : "按月支付"}</small>
                </>
              )}
            </Tabs.Content>
          ))}
        </Tabs.Root>
      ) : bill || preset === "bio" ? (
        <Collapsible.Root>
          <b>{bill ? "订单合计　¥ 128" : "山谷笔记"}</b>
          <p>{bill ? "共 2 件商品" : "雾散开时，山谷里露出了一条小径。"}</p>
          <Collapsible.Content>
            {bill
              ? "商品 ¥140 + 配送 ¥8 − 优惠 ¥20"
              : "沿着石阶往下走，耳边只剩下风声。远处的湖面倒映着白色的山顶。"}
          </Collapsible.Content>
          <Collapsible.Trigger>
            <span>{bill ? "费用明细" : "展开全文"}</span>
            <span>收起</span>
            <ChevronDown size={14} />
          </Collapsible.Trigger>
        </Collapsible.Root>
      ) : preset === "files" ? (
        <ScrollArea.Root type="always">
          <ScrollArea.Viewport className="scroll-box">
            {[
              "项目计划",
              "需求文档",
              "交互标注",
              "发布说明",
              "会议记录",
              "问题清单",
              "验收报告",
              "后续迭代",
            ].map((s, i) => (
              <button
                key={s}
                aria-pressed={i === current}
                onClick={() => choose(i)}
              >
                <FileText size={15} />
                {s}.pdf
              </button>
            ))}
          </ScrollArea.Viewport>
          <ScrollArea.Scrollbar orientation="vertical" className="scroll-bar">
            <ScrollArea.Thumb />
          </ScrollArea.Scrollbar>
        </ScrollArea.Root>
      ) : preset === "colors" ? (
        <>
          <div className="sample" style={{ background: color + "19", color }}>
            <b>主题色</b>
            <span style={{ background: color }}>预览</span>
          </div>
          <RadioGroup.Root
            orientation="horizontal"
            className="row"
            value={color}
            onValueChange={pick}
          >
            {["#7653ed", "#1678db", "#108566", "#cf4463", "#94561f"].map(
              (s, i) => (
                <RadioGroup.Item
                  key={s}
                  value={s}
                  aria-label={["紫色", "蓝色", "绿色", "红色", "棕色"][i]}
                  style={{ background: s }}
                >
                  <RadioGroup.Indicator>
                    <Check size={15} />
                  </RadioGroup.Indicator>
                </RadioGroup.Item>
              ),
            )}
          </RadioGroup.Root>
        </>
      ) : preset === "density" ? (
        <>
          <ToggleGroup.Root
            type="single"
            className="segments"
            value={density}
            onValueChange={(v) => v && adjust(v)}
          >
            {["紧凑", "标准", "宽松"].map((s) => (
              <ToggleGroup.Item key={s} value={s}>
                {s}
              </ToggleGroup.Item>
            ))}
          </ToggleGroup.Root>
          {names.slice(0, 3).map((s) => (
            <div
              className="density"
              key={s}
              style={{
                paddingBlock:
                  density === "紧凑" ? 1 : density === "标准" ? 5 : 8,
              }}
            >
              {s}工作区
            </div>
          ))}
        </>
      ) : (
        <>
          <ToggleGroup.Root
            type="single"
            className="segments"
            value={view}
            onValueChange={(s) => s && change(s)}
          >
            <ToggleGroup.Item value="网格" aria-label="网格">
              <LayoutGrid size={16} />
            </ToggleGroup.Item>
            <ToggleGroup.Item value="列表" aria-label="列表">
              <List size={16} />
            </ToggleGroup.Item>
          </ToggleGroup.Root>
          <div
            className="views"
            style={{ gridTemplateColumns: view === "网格" ? "1fr 1fr" : "1fr" }}
          >
            {names.map((s, i) => (
              <button
                key={s}
                aria-pressed={current === i}
                onClick={() => choose(i)}
              >
                {s}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
`,"../effects/Passcode.tsx":`import { useEffect, useState } from "react";
import {
  OTPInput,
  REGEXP_ONLY_DIGITS,
  REGEXP_ONLY_DIGITS_AND_CHARS,
} from "input-otp";
import { Eye, EyeOff } from "lucide-react";
const samples = {
  pin: "39",
  invite: "A7B",
  line: "12",
  check: "",
  paste: "J7QX",
  resend: "",
  progress: "7381",
};
export function Passcode({
  preset = "pin",
  verify = (code: string) => code === "2468",
}: {
  preset?: keyof typeof samples;
  verify?: (code: string) => boolean;
}) {
  const [value, set] = useState(samples[preset]);
  const [seconds, tick] = useState(0);
  const [show, toggle] = useState(false);
  useEffect(() => {
    if (seconds) {
      const t = setTimeout(() => tick(seconds - 1), 1000);
      return () => clearTimeout(t);
    }
  }, [seconds]);
  const len =
    preset === "paste" ? 8 : ["pin", "line", "check"].includes(preset) ? 4 : 6;
  const alpha = preset === "paste" || preset === "invite";
  const full = value.length === len;
  const result =
    full && preset === "check" ? (verify(value) ? "正确" : "错误") : "";
  return (
    <div className="fx code-entry" data-view={preset} data-result={result}>
      <div className="row">
        <b>
          {
            {
              pin: "安全 PIN",
              invite: "邀请码",
              line: "快速验证",
              check: "模拟校验 · 2468",
              paste: "兑换码",
              resend: "短信验证码",
              progress: "验证进度",
            }[preset]
          }
        </b>
        {preset === "pin" ? (
          <button
            aria-label={show ? "隐藏" : "显示"}
            onClick={() => toggle(!show)}
          >
            {show ? <EyeOff size={17} /> : <Eye size={17} />}
          </button>
        ) : (
          <small>
            {value.length} / {len}
          </small>
        )}
      </div>
      <OTPInput
        aria-label={"模拟输入 " + preset}
        value={value}
        autoComplete="off"
        inputMode={alpha ? "text" : "numeric"}
        maxLength={len}
        pattern={alpha ? REGEXP_ONLY_DIGITS_AND_CHARS : REGEXP_ONLY_DIGITS}
        pasteTransformer={(s) => s.replace(/[\\s-]/g, "").toUpperCase()}
        onChange={(s) => set(s.toUpperCase())}
        pushPasswordManagerStrategy="none"
        render={({ slots }) => (
          <div className="slots">
            {slots.map(({ isActive, char }, i) => (
              <span key={i} data-active={isActive || i === value.length}>
                {preset === "pin" && !show && char ? "●" : char}
              </span>
            ))}
          </div>
        )}
      />
      {preset === "progress" && <progress value={value.length} max={len} />}
      <div className="row" role="status">
        {result
          ? "校验" + result
          : full
            ? "已填满"
            : alpha
              ? "支持粘贴"
              : "仅限模拟数字"}
        {preset === "resend" ? (
          <button
            disabled={!!seconds}
            onClick={() => {
              tick(10);
              set("");
            }}
          >
            {seconds ? seconds + " 秒" : "发送验证码"}
          </button>
        ) : (
          <button onClick={() => set("")}>重填</button>
        )}
      </div>
    </div>
  );
}
`,"../effects/SortList.tsx":`import { useState } from "react";
import { DragDropProvider } from "@dnd-kit/react";
import { useSortable, isSortable } from "@dnd-kit/react/sortable";
import { GripVertical, X, Lock } from "lucide-react";

function Item({
  id,
  index,
  mode,
  remove,
  src,
  active,
  select,
}: {
  id: number;
  index: number;
  mode: string;
  remove: () => void;
  src: string;
  active: boolean;
  select: () => void;
}) {
  const { ref, handleRef } = useSortable({ id, index });
  const [done, check] = useState(id === 1);
  const name = ["设计稿", "文档", "原型"][id];
  const inline = ["grid", "photos", "tabs"].includes(mode);
  return (
    <div
      ref={ref}
      className="sortable-row"
      style={
        mode === "grid"
          ? { background: ["#ffffff", "#fffae3", "#eae8ff"][id % 3] }
          : undefined
      }
      data-active={active}
    >
      {inline ? (
        <button ref={handleRef} onClick={select}>
          {mode === "grid" ? (
            id + 1
          ) : mode === "tabs" ? (
            name
          ) : (
            <>
              <img src={src} alt={name} draggable={false} />
              {!index && <em>封面</em>}
            </>
          )}
        </button>
      ) : (
        <>
          {mode === "ranking" && <i>{index + 1}</i>}
          {mode === "checklist" && (
            <input
              type="checkbox"
              aria-label={"完成" + name}
              checked={done}
              onChange={(e) => check(e.target.checked)}
            />
          )}
          <span
            style={{
              textDecoration:
                mode === "checklist" && done ? "line-through" : "",
            }}
          >
            {mode === "lock" ? "方案 " + (id + 1) : name}
          </span>
          {mode === "ranking" && <small>{[95, 83, 78][id]} 分</small>}
          <button aria-label={"移动" + name} ref={handleRef}>
            <GripVertical size={16} />
          </button>
          {mode === "remove" && (
            <button aria-label={"移除" + name} onClick={remove}>
              <X size={15} />
            </button>
          )}
        </>
      )}
    </div>
  );
}
export function SortList({
  preset = "grid",
  images = [
    "./landscapes/peaks.jpg",
    "./landscapes/lake.jpg",
    "./landscapes/dunes.jpg",
  ],
}: {
  preset?: string;
  images?: string[];
}) {
  const [ids, set] = useState(
    preset === "grid" ? [0, 1, 2, 3, 4, 5, 6, 7, 8] : [0, 1, 2],
  );
  const [active, select] = useState(0);
  return (
    <div className="fx movable" data-view={preset}>
      {preset === "lock" && (
        <b>
          <Lock size={13} /> 默认方案
        </b>
      )}
      <div className="sortable-items">
        <DragDropProvider
          onDragEnd={({ operation: { source }, canceled }) => {
            if (
              canceled ||
              !isSortable(source) ||
              source.index === source.initialIndex
            )
              return;
            const next = ids.slice();
            next.splice(
              source.index,
              0,
              ...next.splice(source.initialIndex, 1),
            );
            set(next);
          }}
        >
          {ids.map((id, index) => (
            <Item
              key={id}
              id={id}
              index={index}
              mode={preset}
              src={images[id]}
              remove={() => set(ids.filter((x) => x !== id))}
              active={preset === "tabs" && active === id}
              select={() => select(id)}
            />
          ))}
        </DragDropProvider>
      </div>
      {preset === "tabs" && (
        <b>
          {["画板 · 12 个页面", "文档 · 8 个章节", "原型 · 3 条流程"][active]}
        </b>
      )}
      {preset === "remove" && (
        <button onClick={() => set([0, 1, 2])}>恢复全部</button>
      )}
    </div>
  );
}
`,"../effects/Tooltip.tsx":`import { useState } from "react";
import {
  useFloating,
  useClick,
  useHover,
  useFocus,
  useDismiss,
  useInteractions,
  useClientPoint,
  autoUpdate,
  safePolygon,
  offset,
  shift,
  flip,
} from "@floating-ui/react";
import {
  Ellipsis,
  Trash2,
  Smile,
  Palette,
  MousePointer2,
  UserRound,
  Flag,
} from "lucide-react";
const examples = {
  menu: [Ellipsis, "更多操作"],
  profile: [UserRound, "小夏"],
  confirm: [Trash2, "删除草稿"],
  point: [MousePointer2, "移动鼠标"],
  emoji: [Smile, "添加回应"],
  color: [Palette, "选择颜色"],
  guide: [Flag, "开始引导"],
} as const;
export function Tooltip({
  preset = "menu",
}: {
  preset?: keyof typeof examples;
}) {
  const [open, set] = useState(false);
  const [val, change] = useState("");
  const [step, next] = useState(false);
  const point = preset === "point",
    profile = preset === "profile",
    guide = preset === "guide";
  const { refs, floatingStyles, context } = useFloating({
    open,
    onOpenChange: (v) => {
      set(v);
      if (!v) next(false);
    },
    placement: preset === "menu" ? "bottom" : "top",
    whileElementsMounted: autoUpdate,
    middleware: [offset(10), flip(), shift({ padding: 8 })],
  });
  const { getReferenceProps, getFloatingProps } = useInteractions([
    useClick(context, { enabled: !point && !guide && !val.includes("已删除") }),
    useHover(context, {
      enabled: profile || point,
      handleClose: profile ? safePolygon() : undefined,
    }),
    useFocus(context, { enabled: profile }),
    useDismiss(context),
    useClientPoint(context, { enabled: point }),
  ]);
  const Icon = examples[preset][0],
    label = examples[preset][1];
  const finish = (s: string) => {
    change(s);
    set(false);
    next(false);
  };
  return (
    <div className="fx float" data-view={preset}>
      {guide ? (
        <div className="row">
          {["新建", "发布"].map((s, i) => (
            <button
              key={i}
              ref={i === Number(step) ? refs.setReference : undefined}
              onClick={() => {
                next(!!i);
                set(true);
              }}
            >
              {s}
            </button>
          ))}
        </div>
      ) : (
        <button
          ref={refs.setReference}
          {...getReferenceProps({
            onClick: () => {
              if (val.includes("已删除")) change("");
            },
            onPointerMove: (e: React.PointerEvent) => {
              if (point) {
                const r = e.currentTarget.getBoundingClientRect();
                change(
                  "X " +
                    Math.round(e.clientX - r.left) +
                    " · Y " +
                    Math.round(e.clientY - r.top),
                );
              }
            },
          })}
        >
          <Icon color={preset === "color" && val ? val : "#7745e8"} size={18} />
          {point ? label : val || label}
        </button>
      )}
      {open && (
        <div
          className="fx-pop"
          ref={refs.setFloating}
          style={floatingStyles}
          {...getFloatingProps()}
        >
          {point ? (
            val
          ) : profile ? (
            <>
              <i>夏</i>小夏 · 设计师 <em>在线</em>
            </>
          ) : guide ? (
            <>
              {step ? "2/2 发布成果" : "1/2 新建项目"}
              <button onClick={() => (step ? finish("") : next(true))}>
                {step ? "完成" : "下一步"}
              </button>
            </>
          ) : preset === "confirm" ? (
            <>
              确认删除？<button onClick={() => finish("")}>取消</button>
              <button
                style={{ color: "#c33954" }}
                onClick={() => finish("已删除 · 恢复")}
              >
                删除
              </button>
            </>
          ) : (
            (preset === "color"
              ? ["#7151ed", "#dd475d", "#18ac88", "#3583ff", "#f3961d"]
              : preset === "emoji"
                ? ["👍", "🎉", "❤️", "😎", "👏"]
                : ["复制副本", "归档"]
            ).map((s) => (
              <button
                key={s}
                aria-label={s}
                onClick={() => finish(s)}
                style={
                  preset === "color"
                    ? { background: s, width: 23, height: 23 }
                    : {}
                }
              >
                {preset !== "color" && s}
              </button>
            ))
          )}
        </div>
      )}
    </div>
  );
}
`}),ud=Object.assign({"../effects/Calendar.tsx":co,"../effects/Carousel.tsx":uo,"../effects/Controls.tsx":ns,"../effects/Counter.tsx":is,"../effects/DataTable.tsx":ss,"../effects/DropArea.tsx":ec,"../effects/Notice.tsx":ic,"../effects/Palette.tsx":sc,"../effects/Panels.tsx":dc,"../effects/Passcode.tsx":tl,"../effects/SortList.tsx":il,"../effects/Tooltip.tsx":sl}),dd=[[`Notice`,`消息通知`,`Sonner`,1,`sonner`,n],[`Palette`,`搜索命令面板`,`cmdk`,4,`cmdk`,P],[`Passcode`,`验证码输入`,`Input OTP`,2,`input-otp`,an],[`Counter`,`数字动画`,`Number Flow`,3,`@number-flow/react`,y],[`Carousel`,`轮播图`,`Embla Carousel`,3,`embla-carousel-react`,se],[`SortList`,`拖拽排序`,`dnd kit`,4,`@dnd-kit/react`,ce],[`Calendar`,`日期选择器`,`React DayPicker`,2,`react-day-picker`,r],[`DropArea`,`拖放文件上传`,`React Dropzone`,2,`react-dropzone`,E],[`DataTable`,`数据表格`,`TanStack Table`,3,`@tanstack/react-table`,er],[`Tooltip`,`浮动提示`,`Floating UI`,1,`@floating-ui/react`,st],[`Controls`,`表单控件`,`Radix UI`,2,`radix-ui`,an],[`Panels`,`导航布局`,`Radix UI`,4,`radix-ui`,nt]],ef=Array.from(new Set(dd.map(e=>e[2]))),tf={Counter:`Vue 用 @number-flow/vue，Svelte 用 @number-flow/svelte。`,Carousel:`Vue 用 embla-carousel-vue，Svelte 用 embla-carousel-svelte。`,SortList:`新架构提供 @dnd-kit/vue 和 @dnd-kit/svelte。`,DataTable:`Vue 用 @tanstack/vue-table，Svelte 用 @tanstack/svelte-table。`,Tooltip:`Vue 用 @floating-ui/vue，其他框架可用 @floating-ui/dom 处理定位。`},nf={Notice:`sonner`,Palette:`command`,Passcode:`input-otp`,Carousel:`carousel`,Calendar:`calendar`,DataTable:`table`};function rf(e,t){let[n,...r]=e.split(/\/\* @component /),i=r.find(e=>e.startsWith(t+` `));if(!i)throw Error(`Missing styles for `+t);return n+`/* @component `+i}var af={volume:`slider`,budget:`slider`,switches:`switch`,plan:`radio-group`,tasks:`checkbox progress`,meter:`progress`,align:`toggle-group`,style:`toggle-group`,size:`toggle-group`,favorite:`toggle`,faq:`accordion`,sections:`accordion`,tabs:`tabs`,billing:`tabs`,details:`collapsible`,bio:`collapsible`,files:`scroll-area`,colors:`radio-group`,density:`toggle-group`,view:`toggle-group`},of=dd.map(([e,t,n,r,i,a])=>ad[e].split(`
`).map(o=>{let[s,c,l,u]=o.split(`|`),d=s===`base`,f=function(e,t){return t===`base`?e:e+`-`+t}(e,s),p=`../effects/`+e+`.tsx`,m=d?sd[`../components/`+e+`.tsx`]:ld[p].replace(/preset\s*=\s*"[^"]+"/,`preset = "`+s+`"`),h=d?nd[e]:ud[p][e],g=tf[e]??`此包仅支持 React。`,_=nf[e]??af[s],v=_?`npx shadcn@latest add `+_:``,y=`npm install `+[i,...m.includes(`lucide-react`)?[`lucide-react`]:[]].map(e=>e+`@`+rd.dependencies[e]).join(` `),b=(d||e===`Calendar`?rf(id,e):``)+(d?``:rf(od,e)),x=rd.dependencies[i],S=e===`DropArea`?`文件只在本地处理，未经确认不要发送到服务器。`:e===`Passcode`?`使用虚构输入测试，不记录真实验证码。`:e===`Notice`?`没有业务接口时用明确标注的本地模拟操作演示。`:``;return{key:f,family:e,category:t,preset:s,title:c,lib:n,group:r,deps:i,hint:l,effect:u,Icon:a,code:m,install:y,css:b,Demo:h,adapter:g,shadcn:v,version:x,prompt:[`请在当前项目中实现「`+c+`」。`+u+S,`沿用项目的字体、配色和圆角，兼容手机和桌面，支持键盘操作及减少动态效果偏好。`,`先确认技术栈，优先复用成熟组件。React 项目优先用 `+i+`。`+(_?`React 项目已用 shadcn/ui 时先复用现有组件，缺少时可执行 `+v+`。`:``)+(tf[e]??`其他框架请用对应的原生适配库。`),`写代码前查询 npm 最新稳定版，核对本地安装版本，阅读实际 .d.ts 声明。直接完成接入并验证上述交互。`].join(`
`)}})),sf=Array.from({length:Math.max(...of.map(e=>e.length))},(e,t)=>of.flatMap(e=>e.slice(t,t+1))).flat(),cf=JSON.parse(document.getElementById(`embedded`)?.textContent||`{}`),Q=e=>cf[e]??`./`+e,lf=[`peaks`,`lake`,`dunes`].map(e=>Q(`landscapes/`+e+`.jpg`)),uf=cf.notices?URL.createObjectURL(new Blob([cf.notices],{type:`text/plain;charset=utf-8`})):Q(`THIRD_PARTY_NOTICES.txt`);function df(e,t){let[n,r]=i(()=>{try{return JSON.parse(localStorage.getItem(`kr:`+e)??`null`)??t}catch{return t}});return a(()=>{try{localStorage.setItem(`kr:`+e,JSON.stringify(n))}catch{}},[e,n]),[n,r]}function ep({item:e}){let{family:t,Demo:n,preset:r}=e;return V(`div`,{className:`canvas `+t,children:V(n,{...r===`base`?{}:{preset:r},...t===`Passcode`&&r===`base`?{initial:`428`}:{},...t===`Carousel`||t===`SortList`?{images:lf}:{}})})}function tp({item:e,autoplay:t,suspended:n,open:r,list:o}){let s=v(null),c=v(null),[l,u]=i(!1),[d,f]=i(!1),[p,m]=i(t),[h,g]=i(!1),_=`clips/`+e.key,y=d&&!n&&p;return a(()=>m(t),[t]),a(()=>{let e=new IntersectionObserver(([e])=>u(e.isIntersecting),{rootMargin:`400px 0px`}),t=new IntersectionObserver(([e])=>f(e.isIntersecting));return e.observe(s.current),t.observe(s.current),()=>{e.disconnect(),t.disconnect()}},[]),a(()=>{let e=c.current;if(!e||!y)return;let t=!0;return e.play().catch(e=>{t&&e.name!==`AbortError`&&m(!1)}),()=>{t=!1,e.pause()}},[y,l,h]),H(`div`,{ref:s,className:`demo `+e.family,children:[H(`button`,{className:`watch`,onClick:r,"aria-label":`试用`+e.title,children:[l&&(h?V(`img`,{alt:``,src:Q(_+`.webp`)}):V(`video`,{ref:c,"aria-hidden":`true`,poster:Q(_+`.webp`),src:Q(_+`.mp4`),muted:!0,loop:!0,playsInline:!0,autoPlay:y,preload:`none`,onError:()=>g(!0)})),!o&&H(`span`,{className:`expand`,children:[V(ot,{}),` 试用`]})]}),!h&&V(`button`,{className:`clip-toggle icon`,"data-paused":!p,"aria-label":(p?`暂停视频 · `:`播放视频 · `)+e.title,onClick:()=>m(!p),children:V(p?tn:nn,{})})]})}function np({title:e,close:t,children:n}){let r=v(null);return a(()=>{let e=r.current;return e.showModal(),()=>e.close()},[]),V(`dialog`,{ref:r,"aria-label":e,onCancel:t,onClick:e=>{e.target===e.currentTarget&&t()},children:H(`div`,{className:`modal`,children:[H(`header`,{children:[V(`h2`,{children:e}),V(`button`,{"aria-label":`关闭窗口`,className:`icon`,onClick:t,children:V(X,{})})]}),n]})})}function $({value:e,label:t=`复制`,name:n=``}){let[r,o]=i(!1);a(()=>o(!1),[e]);let s=v(null),c=!!n;return a(()=>{if(r){let e=setTimeout(()=>o(!1),1800);return()=>clearTimeout(e)}},[r]),H(B,{children:[H(`button`,{disabled:!e.trim(),className:`action`+(c?` prompt-copy`:``),"aria-label":c?`复制提示词 · `+n:t,"data-copied":r,onClick:async function(){try{await navigator.clipboard.writeText(e)}catch{let t=document.createElement(`textarea`);t.value=e,t.style.cssText=`position:fixed;left:-9999px;top:0`;let n=document.activeElement;(document.querySelector(`dialog[open]`)??document.body).append(t),t.select();let r=!1;try{r=document.execCommand(`copy`)}catch{r=!1}if(t.remove(),n instanceof HTMLElement&&n.focus({preventScroll:!0}),!r){s.current?.showModal(),s.current?.querySelector(`textarea`)?.select();return}}o(!0)},children:[V(r?b:c?un:D,{}),V(`span`,{"aria-live":`polite`,children:r?`已复制`:c?`复制提示词`:t})]}),V(`dialog`,{ref:s,className:`manual`,children:H(`form`,{method:`dialog`,className:`modal`,children:[V(`p`,{children:`浏览器未允许自动复制，请手动复制下方内容。`}),V(`textarea`,{readOnly:!0,value:e}),V(`button`,{className:`action`,children:`关闭`})]})})]})}function rp({item:e,initial:t,close:n}){let[r,a]=i(e.prompt),[o,s]=i(t),[c,l]=i(0),u=o===`TSX`?e.code:e.css;return H(np,{close:n,title:e.title+` · `+e.lib,children:[H(`div`,{className:`tabs`,role:`group`,"aria-label":`组件详情`,children:[[`预览`,`TSX`,`CSS`,`接入`].map(e=>V(`button`,{"aria-pressed":o===e,onClick:()=>s(e),children:e},e)),o===`接入`?null:o===`预览`?H(`button`,{className:`action`,onClick:()=>l(c+1),children:[V(on,{}),`重置`]}):V($,{label:`复制代码`,value:u},o)]}),o===`接入`?H(`div`,{className:`guide`,children:[H(`h3`,{children:[`React · `,e.deps,` `,e.version]}),H(`p`,{children:[`工作台示例使用 React 19 和 TypeScript。`,e.adapter]}),e.shadcn&&H(B,{children:[V(`h3`,{children:`已使用 shadcn/ui`}),V(`p`,{children:`优先复用项目已有组件。缺少时，在项目根目录运行以下命令。`}),H(`div`,{className:`install`,children:[V(`code`,{children:e.shadcn}),V($,{value:e.shadcn})]}),e.family===`DataTable`&&V(`p`,{children:`CLI 添加的是基础 Table。完整 Data Table 还需要下方的 TanStack Table 依赖、列定义和排序逻辑。`})]}),V(`h3`,{children:`直接使用工作台示例`}),V(`p`,{children:`复制下方命令安装依赖，再保存 TSX 和 CSS。接入前请核对 npm 最新版本和项目已安装的类型声明。`})]}):o===`预览`?H(B,{children:[V(ep,{item:e},c),V(`p`,{className:`hint`,children:e.hint}),H(`div`,{className:`prompt-label`,children:[H(`b`,{children:[V(un,{size:16}),` AI 提示词`]}),r!==e.prompt&&V(`button`,{onClick:()=>a(e.prompt),children:`恢复原文`}),V($,{value:r,name:e.title})]}),V(`textarea`,{"aria-label":`编辑 AI 提示词`,spellCheck:!1,value:r,onChange:e=>a(e.target.value)})]}):H(B,{children:[V(`pre`,{tabIndex:0,children:V(`code`,{children:u})}),H(`p`,{children:[`保存为 `,o===`TSX`?e.family+`.tsx`:`kit.css`,`，在入口导入 kit.css。`,e.family===`Carousel`||e.preset===`photos`?`通过 images 传入图片地址。`:``]})]}),o!==`预览`&&H(`div`,{className:`install`,children:[V(tr,{size:17}),V(`code`,{children:e.install}),V($,{value:e.install})]})]})}function ip({close:e}){return V(np,{title:`使用指南`,close:e,children:H(`div`,{className:`guide`,children:[V(`h3`,{children:`把效果交给 AI`}),V(`p`,{children:`点击卡片上的「复制提示词」，粘贴给 Codex 等编程助手。点击效果名称或预览背景可以先编辑提示词，补充你的业务场景。编辑仅保留到关闭详情，复制不会发送任何数据。顶部导出按钮会把当前筛选结果中的原始提示词保存成 Markdown 文件。`}),V(`h3`,{children:`试用组件`}),V(`p`,{children:`卡片静音循环播放操作演示。点击视频或名称即可试用真实组件。用「暂停全部」统一暂停，或点视频左上角单独控制。系统开启减少动态效果时默认暂停。按 ⌘ K 或 Ctrl K 搜索组件，点击星标收藏到当前浏览器。`}),V(`h3`,{children:`选择框架`}),V(`p`,{children:`本工作台使用 React 19。Sonner、cmdk、input-otp、react-day-picker 和 react-dropzone 这五个包仅适用于 React。其他框架的适配包可在各组件的「接入」页查看。`}),V(`h3`,{children:`已有 shadcn/ui 的项目`}),V(`p`,{children:`在「接入」页复制对应 CLI 命令，按需添加 Command、Sonner、Calendar、Carousel 和 Input OTP。Data Table 先添加 Table，再接入 TanStack Table。`}),V(`h3`,{children:`在 React 项目中使用`}),V(`p`,{children:`点击代码图标，复制下方的安装命令并在项目中运行。分别保存 TSX 和 CSS 文件，在入口引入样式。以数字动画为例，两个文件放在同一目录。`}),V(`pre`,{children:`import './kit.css'
import { Counter } from './Counter'

export default function App() {
  return <Counter />
}`}),V(`h3`,{children:`启动完整工作台`}),V(`p`,{children:`下载源码并解压，在项目目录中使用 Node.js 22.12 或更高版本运行以下命令。`}),H(`div`,{className:`install`,children:[V(`code`,{children:`npm ci && npm run dev`}),V($,{value:`npm ci && npm run dev`})]}),V(`p`,{children:`工作台代码使用 MIT 许可。兔不乖的角色形象、头像和插画不在代码许可范围内。第三方库和图片按各自许可使用。`}),H(`a`,{href:uf,target:`_blank`,rel:`noreferrer`,children:[`第三方许可声明 `,V(f,{size:15})]})]})})}t(document.getElementById(`root`)).render(V(e,{children:V(function(){let[e,t]=i(()=>!window.matchMedia(`(prefers-reduced-motion: reduce)`).matches),[n,r]=i(document.hidden);a(()=>{let e=()=>r(document.hidden);return document.addEventListener(`visibilitychange`,e),()=>document.removeEventListener(`visibilitychange`,e)},[]);let[o,s]=df(`dark`,!1),[c,l]=df(`list`,!1),[d,p]=df(`stars`,[]),[m,h]=i(!1),[_,y]=i(``),[b,S]=i(!1);a(()=>{let e=()=>S(window.scrollY>700);return window.addEventListener(`scroll`,e),()=>window.removeEventListener(`scroll`,e)},[]);let[w,T]=i(0),[E,D]=i(``),[O,k]=i(),[A,ne]=i(!1),j=v(null);function M(e){h(e),T(0),y(``),D(``),window.scrollTo({top:0})}a(()=>{let e=e=>{(e.metaKey||e.ctrlKey)&&e.key.toLowerCase()===`k`&&(e.preventDefault(),document.querySelector(`dialog[open]`)||j.current?.select())};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[]);let N=sf.filter(e=>(!_||e.lib===_)&&(!w||e.group===w)&&(!m||d.includes(e.key))&&[e.title,e.lib,e.deps,e.key,e.hint,e.category,e.effect,cd[e.group],e.family===`Notice`?`toast 通知`:``].join(` `).toLowerCase().includes(E.trim().toLowerCase())),ie=o?dn:lt;return H(`div`,{className:`workspace`+(o?` dark`:``),children:[V(L,{theme:o?`dark`:`light`,position:`bottom-center`}),V(`div`,{className:`top`,children:H(`div`,{className:`shell`,children:[H(`button`,{"aria-label":`兔不乖的组件工作台`,className:`brand`,onClick:()=>M(!1),children:[V(`img`,{src:Q(`rabbit-profile-avatar.webp`),width:49,height:49,alt:``}),`兔不乖`]}),H(`nav`,{"aria-label":`主导航`,children:[H(`button`,{"aria-pressed":!m,onClick:()=>M(!1),children:[V(nt,{}),`组件库`]}),H(`button`,{"aria-pressed":m,onClick:()=>M(!0),children:[V(F,{}),`我的收藏`,d.length>0&&V(`small`,{children:d.length})]}),H(`button`,{onClick:()=>ne(!0),children:[V(g,{}),`使用指南`]})]}),V(`button`,{className:`icon theme`,"aria-label":o?`切换浅色模式`:`切换深色模式`,onClick:()=>s(!o),children:V(ie,{})}),H(`button`,{className:`export`,disabled:!N.length,onClick:()=>function(e){let t=[`# 兔不乖的组件工作台 · `+e.length+` 个交互效果`,...e.map(({title:e,lib:t,prompt:n})=>`## `+e+` · `+t+`

`+n)].join(`

`),n=URL.createObjectURL(new Blob([t],{type:`text/markdown;charset=utf-8`})),r=document.createElement(`a`);r.download=`兔不乖的组件工作台-提示词-`+e.length+`.md`,r.href=n,r.click(),setTimeout(()=>URL.revokeObjectURL(n),3e4)}(N),title:`导出当前 `+N.length+` 条提示词`,"aria-label":`导出当前提示词`,children:[V(re,{size:17}),V(`span`,{children:`导出提示词`})]}),H(`a`,{className:`download`,download:`kitroom.zip`,href:Q(`kitroom.zip`),children:[V(te,{}),`下载源码`]})]})}),H(`main`,{className:`shell`,children:[H(`section`,{className:`heading`,children:[H(`div`,{className:`rabbit-scene`,children:[V(`span`,{className:`keycap`,"aria-hidden":`true`,children:V(ee,{})}),V(`span`,{className:`keycap`,"aria-hidden":`true`,children:V(ue,{})}),V(ln,{"aria-hidden":`true`}),V(ln,{"aria-hidden":`true`}),V(`img`,{className:`mascot`,src:Q(`rabbit-profile.webp`),alt:`兔不乖面朝左侧蹲坐，长耳向后舒展，露出粉色小翅膀和爱心尾巴`,width:640,height:760,fetchPriority:`high`})]}),V(`h1`,{children:m?`我的收藏`:H(B,{children:[V(`em`,{children:`兔不乖`}),`的组件工作台`]})}),V(`p`,{children:m?`收藏的效果保存在当前浏览器，随时回来试用。`:H(B,{children:[ef.length,` 个开源库，`,sf.length,` 种效果。`,V(`span`,{children:`点开试用，复制提示词给 AI。`})]})}),H(`label`,{className:`search`,children:[V(P,{size:18}),V(`input`,{ref:j,type:`text`,placeholder:`搜组件、效果或库名，比如「数字动画」`,"aria-label":`搜索组件`,value:E,onChange:e=>D(e.target.value),onKeyDown:e=>{e.key===`Escape`&&(D(``),e.currentTarget.blur())}}),E?V(`button`,{"aria-label":`清空搜索`,onClick:()=>D(``),children:V(X,{size:16})}):H(`kbd`,{children:[/Mac|iPhone|iPad/.test(navigator.platform)?`⌘`:`Ctrl`,` K`]})]})]}),H(`section`,{className:`bar`,children:[V(`div`,{className:`filters`,role:`group`,"aria-label":`按效果分类`,children:cd.map((e,t)=>H(`button`,{"aria-pressed":w===t,onClick:()=>T(t),children:[e,t===w&&V(`small`,{"aria-live":`polite`,children:N.length})]},e))}),H(`label`,{className:`lib-select`,children:[H(`select`,{"aria-label":`按组件库筛选`,value:_,onChange:e=>{y(e.target.value),T(0)},children:[V(`option`,{value:``,children:`全部组件库`}),ef.map(e=>V(`option`,{value:e,children:e},e))]}),V(x,{size:15})]}),H(`button`,{className:`playback action`,onClick:()=>t(!e),"aria-label":e?`暂停全部视频`:`播放全部视频`,title:e?`暂停全部视频`:`播放全部视频`,children:[V(e?tn:nn,{}),V(`span`,{children:e?`暂停全部`:`播放全部`})]}),H(`div`,{className:`switch`,children:[V(`button`,{"aria-label":`网格视图`,"aria-pressed":!c,onClick:()=>l(!1),children:V(rt,{})}),V(`button`,{"aria-label":`列表视图`,"aria-pressed":c,onClick:()=>l(!0),children:V(it,{})})]})]}),V(`div`,{className:c?`list`:`grid`,children:N.map(t=>{let{key:r,title:i,lib:a}=t,o=d.includes(r),s=()=>k({item:t,initial:`预览`});return H(`article`,{children:[V(tp,{item:t,list:c,open:s,autoplay:e,suspended:n||!!O||A}),H(`div`,{className:`meta`,children:[H(`button`,{className:`title`,onClick:s,children:[V(`strong`,{children:i}),V(`span`,{children:a})]}),c&&V(`span`,{className:`category`,children:cd[t.group]}),V(`button`,{className:`icon star`,title:o?`取消收藏`:`收藏`,"aria-label":(o?`取消收藏`:`收藏`)+i,"aria-pressed":o,onClick:function(){p(o?d.filter(e=>e!==r):[...d,r]),R(o?`已取消收藏`:`已添加到我的收藏`,{id:`favorite`,duration:1400})},children:V(F,{})}),V(`button`,{"aria-label":i+`代码`,className:`icon source`,title:`查看代码`,onClick:()=>k({item:t,initial:`TSX`}),children:V(ee,{})}),V($,{name:i,value:t.prompt}),c&&V(`button`,{"aria-label":`查看`+i,className:`icon`,onClick:s,children:V(C,{})})]})]},r)})}),!N.length&&H(`div`,{className:`empty`,children:[m&&!d.length?V(F,{}):V(P,{}),V(`h2`,{children:m&&!d.length?`还没有收藏组件`:`没有找到匹配的组件`}),V(`button`,{className:`action`,onClick:()=>M(!1),children:`查看全部组件`})]}),H(`footer`,{children:[H(`span`,{children:[`兔不乖的组件工作台 · `,sf.length,` 个效果 · `,ef.length,` `,`个组件库`]}),H(`a`,{href:uf,target:`_blank`,rel:`noreferrer`,children:[`开源许可 `,V(f,{size:14})]})]})]}),O&&V(rp,{...O,close:()=>k(void 0)}),b&&V(`button`,{className:`back-top icon`,"aria-label":`返回顶部`,onClick:()=>window.scrollTo({top:0}),children:V(u,{})}),A&&V(ip,{close:()=>ne(!1)})]})},{})}));