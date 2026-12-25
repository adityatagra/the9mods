import { ACCESSORY_CATALOGUE, type Area, type Scope, type PlanItem } from './accessoryCatalogue';
export type BuildPreference = 'balanced' | 'sport' | 'stealth' | 'economy' | 'luxury' | 'practical';
export type PackageKind = 'signature' | 'value' | 'transformation';
export interface AlloyOption { id:string; name:string; modelPath:string|null; pricePerWheel:number; installationCost:number; defaultColor:string; thumbnailPath?:string|null; }
export interface TyreOption { id:string; name:string; modelPath:string|null; pricePerTyre:number; thumbnailPath?:string|null; }
export interface RecommendedBuild {
 alloy:AlloyOption; tyre:TyreOption; alloyCost:number; tyreCost:number; installation:number;
 plannedItems:PlanItem[]; plannedCost:number; total:number; remaining:number; score:number; upgrades:number; budget:number;
 kind:PackageKind; reserve:number; spendLimit:number; reasons:Record<string,string>;
}
export interface BuildRequest {
 budget:number; preference:BuildPreference; alloys:readonly AlloyOption[]; tyres:readonly TyreOption[]; alloySupported:boolean; tyreSupported:boolean; modelPath:string;
 scope?:Scope; areas?:Area[]; priority?:Area; excluded?:string[]; required?:string[]; includePlanning?:boolean; reservePercent?:number; factoryPaddles?:boolean; specialistPlanning?:boolean;
}
export const MAX_BUDGET=1000000;
export const AREAS:Area[]=['exterior','interior','audio','accessories'];
export const SPECIALIST=new Set(['headlights','tail-lights','drl-fog','spoiler','body-kit','grille','suspension','brakes','seats','steering','paddle-shifters','pedals','ambient-light','head-unit','speakers','tweeters','amplifier','subwoofer','damping','dashcam','reverse-camera']);
const ALLOY_STYLES:Record<string,[number,number]>={'gt-sport':[5,1],'shadow-x':[4,5],'track-pro':[5,4],'forged-gold':[3,0],'diamond-cut':[3,1],'turbine-rs':[4,3]};
const TYRE_STYLES:Record<string,number>={'comfort-touring':1,'sport-performance':5,'track-pro':5,'wet-grip':2,'eco-drive':1};
const major=new Set(['alloys','tyres','body-kit','spoiler','seats','head-unit','speakers','subwoofer','amplifier','suspension','damping','ambient-light','headlights','tail-lights']);
const practical=new Set(['mats','protection','charger','organizer','dashcam','reverse-camera','sunshade','phone-holder','coating','damping','headlight-restoration','armrest','boot-mat','microfiber','seat-gap','cable-clips']);
const luxury=new Set(['seats','interior-trim','ambient-light','steering','perfume','damping','speakers','armrest','coating','sill-trim','cup-insert']);
const validCost=(n:number)=>Number.isSafeInteger(n)&&n>=0;
const owns=(o:object,k:string)=>Object.prototype.hasOwnProperty.call(o,k);
type Choice={id:string;category:string;area:Area;cost:number;sport:number;stealth:number;premium:boolean;alloy?:AlloyOption;tyre?:TyreOption;item?:PlanItem};
type State={cost:number;score:number;choices:Choice[]};
export function eligibleChoices(r:BuildRequest):Choice[]{
 const areas=new Set(r.areas??(r.scope&&r.scope!=='complete'?[r.scope]:AREAS));
 const excluded=new Set(r.excluded??[]);const result:Choice[]=[];
 if(r.modelPath!=='/assets/models/volkswagen-virtus/volkswagen-virtus.glb')return result;
 if(areas.has('exterior')&&r.alloySupported&&!excluded.has('alloys'))for(const a of r.alloys){
  if(a.id==='factory'||!a.modelPath||!owns(ALLOY_STYLES,a.id)||!validCost(a.pricePerWheel)||!validCost(a.installationCost))continue;
  const cost=a.pricePerWheel*4+a.installationCost;if(!validCost(cost)||cost===0)continue;
  result.push({id:a.id,category:'alloys',area:'exterior',cost,sport:ALLOY_STYLES[a.id][0],stealth:ALLOY_STYLES[a.id][1],premium:false,alloy:a});
 }
 if(areas.has('exterior')&&r.tyreSupported&&!excluded.has('tyres'))for(const t of r.tyres){
  if(t.id==='factory'||!t.modelPath||!owns(TYRE_STYLES,t.id)||!validCost(t.pricePerTyre))continue;
  const cost=t.pricePerTyre*4;if(!validCost(cost)||cost===0)continue;
  result.push({id:t.id,category:'tyres',area:'exterior',cost,sport:TYRE_STYLES[t.id],stealth:1,premium:false,tyre:t});
 }
 if(r.includePlanning!==false)for(const item of ACCESSORY_CATALOGUE){
  if(!areas.has(item.area)||excluded.has(item.category)||(!r.specialistPlanning&&SPECIALIST.has(item.category))||(item.category==='paddle-shifters'&&!r.factoryPaddles))continue;
  // Do not treat an inspection/service as a performance upgrade. All items are allowances.
  const cost=item.parts+item.fitting;if(!validCost(item.parts)||!validCost(item.fitting)||!validCost(cost)||cost===0)continue;
  result.push({id:item.id,category:item.category,area:item.area,cost,sport:item.sport,stealth:item.stealth,premium:item.id.endsWith('-premium'),item});
 }
 return result;
}
function score(c:Choice,r:BuildRequest,kind:PackageKind){
 const isMajor=major.has(c.category)&&!c.item?.name.toLowerCase().includes('inspection');
 let style=0;
 switch(r.preference){case 'sport':style=c.sport*3;break;case 'stealth':style=c.stealth*3;break;case 'luxury':style=luxury.has(c.category)?14:2;break;case 'practical':style=practical.has(c.category)?15:2;break;case 'economy':style=practical.has(c.category)?8:2;break;default:style=5;}
 const focus=r.priority===c.area?28:0;
 const base=8+style+focus+(isMajor?9:0)+(c.premium?4:0);
 if(kind==='value')return Math.round((base+4)*1000/Math.sqrt(Math.max(500,c.cost)))+(practical.has(c.category)?30:0);
 if(kind==='transformation')return (isMajor?85:1)+style+focus+(c.premium?22:0)+(isMajor?Math.min(20,Math.floor(c.cost/1000)):0);
 return base;
}
const groupKey=(c:Choice)=>c.category==='tweeters'?'speakers':c.category==='trunk-organizer'?'organizer':c.category;
export function recommendBuilds(r:BuildRequest):RecommendedBuild[]{
 if(!validCost(r.budget)||r.budget>MAX_BUDGET||r.budget===0)return [];
 const factoryAlloy=r.alloys.find(a=>a.id==='factory'),factoryTyre=r.tyres.find(t=>t.id==='factory');if(!factoryAlloy||!factoryTyre)return [];
 const reservePercent=r.reservePercent??10;
 if(!Number.isFinite(reservePercent)||reservePercent<0||reservePercent>30)return [];
 const reserve=Math.ceil(r.budget*reservePercent/100),limit=r.budget-reserve;
 const choices=eligibleChoices(r);const required=new Set(r.required??[]);
 if([...required].some(k=>!choices.some(c=>c.category===k)))return [];
 const groups=new Map<string,Choice[]>();for(const c of choices){const k=groupKey(c);groups.set(k,[...(groups.get(k)??[]),c]);}
 const normalized=[...groups.values()].map(g=>{const must=g.filter(c=>required.has(c.category));if(new Set(must.map(c=>c.category)).size>1)return null;return {options:must.length?must:g,optional:must.length===0};});
 if(normalized.some(g=>g===null))return [];
 const minRequired=normalized.reduce((n,g)=>n+(g&&!g.optional?Math.min(...g.options.map(c=>c.cost)):0),0);
 if(minRequired>limit)return [];
 const results:RecommendedBuild[]=[];const seen=new Set<string>();
 for(const kind of ['signature','value','transformation'] as const){
  // Value targets 75% of the usable allowance, but never drops a must-have.
  const cap=kind==='value'?Math.max(minRequired,Math.floor(limit*.75)):limit;
  const maxItems=Math.max(required.size, Math.min(kind==='value'?8:12, limit<5000?5:limit<25000?8:12));
  let states:State[]=[{cost:0,score:0,choices:[]}];
  for(const g of normalized){if(!g)continue;const next=new Map<string,State>();
   for(const s of states){
    if(g.optional){const key=`${s.choices.length}:${s.cost}`;const prev=next.get(key);if(!prev||prev.score<s.score)next.set(key,s);}
    for(const c of g.options){const cost=s.cost+c.cost;if(cost>cap||s.choices.length>=maxItems)continue;const v=s.score+score(c,r,kind);const key=`${s.choices.length+1}:${cost}`;const prev=next.get(key);if(!prev||v>prev.score)next.set(key,{cost,score:v,choices:[...s.choices,c]});}
   }
   // Exact integer costs; remove dominated prefixes (lower cost, equal/higher score).
   const bestByCount=new Map<number,number>();states=[...next.values()].sort((a,b)=>a.cost-b.cost).filter(s=>{const count=s.choices.length;const best=bestByCount.get(count)??-Infinity;if(s.score<=best)return false;bestByCount.set(count,s.score);return true;});if(!states.length)break;
  }
  const s=states.filter(x=>x.cost>0).sort((a,b)=>b.score-a.score||a.cost-b.cost)[0];if(!s)continue;
  const fingerprint=s.choices.map(c=>c.category+':'+c.id).sort().join('|');if(seen.has(fingerprint))continue;seen.add(fingerprint);
  const alloy=s.choices.find(c=>c.alloy)?.alloy??factoryAlloy,tyre=s.choices.find(c=>c.tyre)?.tyre??factoryTyre;
  const plannedItems=s.choices.flatMap(c=>c.item?[c.item]:[]),plannedCost=plannedItems.reduce((n,i)=>n+i.parts+i.fitting,0);
  const reasons=Object.fromEntries(s.choices.map(c=>[`${c.category}:${c.id}`,required.has(c.category)?'Matches your must-have requirement.':r.priority===c.area?'Selected for your primary priority.':kind==='value'?'Cost-conscious option within the reduced spending target.':kind==='transformation'&&major.has(c.category)?'Substantial upgrade for your transformation package.':'Matches your selected areas and style within the budget.']));
  results.push({kind,reserve,spendLimit:cap,alloy,tyre,alloyCost:alloy.id==='factory'?0:alloy.pricePerWheel*4,tyreCost:tyre.id==='factory'?0:tyre.pricePerTyre*4,installation:alloy.id==='factory'?0:alloy.installationCost,plannedItems,plannedCost,total:s.cost,remaining:r.budget-s.cost,score:s.score,upgrades:s.choices.length,budget:r.budget,reasons});
 }
 return results;
}
