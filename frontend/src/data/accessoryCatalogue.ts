// Editorial planning examples, NOT real SKUs, supplier quotes or verified fitment.
export type Scope = 'complete' | 'exterior' | 'interior' | 'audio' | 'accessories';
export type Area = Exclude<Scope, 'complete'>;
export interface PlanItem {
  id: string; category: string; area: Area; name: string;
  parts: number; fitting: number; sport: number; stealth: number;
  note: string;
}
// Two options per category where useful. All values are fictional planning allowances in INR.
const groups: [string,Area,string,number,number,string,number,number,number,number,string][] = [
 ['headlights','exterior','Headlight restoration',1800,700,'OEM-compatible headlight replacement allowance',12000,1500,4,2,'Confirm exact lamp, beam pattern and road legality.'],
 ['tail-lights','exterior','Tail light restoration',1200,500,'OEM-compatible tail light replacement allowance',8500,1000,4,2,'Confirm exact variant and legal light output.'],
 ['drl-fog','exterior','DRL / fog light service',2500,800,'OEM-compatible fog light package',6500,1200,3,2,'Electrical and road legality checks required.'],
 ['spoiler','exterior','Subtle lip spoiler',3500,1000,'Sport spoiler',8500,2000,5,4,'Measure mounting points and verify local rules.'],
 ['body-kit','exterior','Front splitter and side skirt concept',9000,3000,'Complete aero body kit concept',30000,8000,5,4,'One aero package only; confirm clearance and mounting.'],
 ['grille','exterior','Grille trim',1500,500,'Replacement grille concept',5500,1500,3,4,'Do not obstruct sensors or airflow.'],
 ['decals','exterior','Minimal decals',500,200,'Racing decal set',1800,500,4,3,'Keep windows, lamps and plates unobstructed.'],
 ['badges','exterior','Badge accent set',500,200,'Exterior trim accent kit',2500,600,2,5,'Confirm dimensions and attachment.'],
 ['protection','exterior','Door edge protection',600,200,'Partial paint protection allowance',15000,4000,1,3,'Confirm matte-finish compatible materials.'],
 ['coating','exterior','Matte-safe wash and protection',1000,500,'Matte-safe ceramic coating allowance',9000,3000,1,3,'Confirm suitability for actual finish.'],
 ['suspension','exterior','Suspension inspection allowance',1500,0,'Vehicle-specific suspension upgrade allowance',25000,5000,4,3,'Engineer and installer approval required; not a fitment claim.'],
 ['brakes','exterior','Brake inspection allowance',1000,0,'OEM-spec brake service allowance',6500,2000,3,2,'Safety-critical: use approved parts and professional fitting.'],
 ['valve-caps','accessories','Valve cap set',200,0,'Premium valve cap set',500,0,1,3,'Confirm material compatibility.'],
 ['seats','interior','Seat cover allowance',4000,800,'Premium upholstery allowance',18000,3500,2,4,'Side-airbag and seat sensor compatibility required.'],
 ['steering','interior','Steering wheel trim allowance',900,300,'Steering wheel retrim allowance',4500,1000,3,4,'Do not obstruct controls or airbags.'],
 ['paddle-shifters','interior','Paddle extension allowance',1600,400,'Metal paddle extension allowance',4000,600,5,4,'Only if factory paddles exist; verify controls and clearance.'],
 ['gear-trim','interior','Gear selector trim',800,200,'Premium selector trim',2200,500,3,4,'Confirm selector type and safe operation.'],
 ['pedals','interior','OEM-compatible pedal trim allowance',1000,400,'Premium pedal trim allowance',2500,600,4,3,'Verify secure attachment and pedal travel.'],
 ['mats','interior','Fitted floor mats',1500,0,'Premium fitted floor mats',4500,0,1,4,'Secure driver mat; no pedal obstruction.'],
 ['ambient-light','interior','Footwell lighting allowance',1000,600,'Interior ambient lighting allowance',4500,1500,3,4,'Non-distracting, fused wiring; confirm fitment.'],
 ['interior-trim','interior','Interior trim accents',800,300,'Carbon-look trim set',3500,1000,4,5,'Do not cover airbag deployment zones.'],
 ['armrest','interior','Armrest cushion',500,0,'Armrest organizer',1500,0,1,2,'Confirm console fit.'],
 ['head-unit','audio','Infotainment interface allowance',5000,1500,'CarPlay / Android Auto head unit allowance',18000,3500,2,3,'Confirm harness, steering controls and existing screen.'],
 ['speakers','audio','Speaker pair allowance',3000,800,'Component speaker set allowance',8500,2000,3,2,'Confirm sizes, impedance and power.'],
 ['tweeters','audio','Tweeter pair allowance',1500,500,'Premium tweeter pair allowance',3500,800,2,2,'Avoid duplicate tweeters in component set.'],
 ['amplifier','audio','Compact amplifier allowance',4500,1500,'Multi-channel amplifier allowance',11000,2500,3,2,'Confirm speaker load, wiring and power budget.'],
 ['subwoofer','audio','Compact powered subwoofer allowance',6500,1500,'Larger powered subwoofer allowance',13000,2500,3,2,'Verify electrical and cargo space requirements.'],
 ['damping','audio','Front-door damping allowance',2500,1500,'Cabin damping allowance',8500,4000,1,3,'Professional fitting, maintain drainage and wiring.'],
 ['perfume','accessories','Car fragrance',350,0,'Premium car fragrance',1000,0,1,2,'Secure away from controls and vision.'],
 ['ornament','accessories','Small secured ornament',300,0,'Premium secured ornament',900,0,1,2,'Never obstruct vision or airbag zones.'],
 ['phone-holder','accessories','Phone mount',500,0,'Premium phone mount',1400,0,1,2,'Mount legally without blocking visibility.'],
 ['charger','accessories','USB car charger',400,0,'Fast car charger',1100,0,1,2,'Confirm socket rating.'],
 ['organizer','accessories','Cabin organizer',450,0,'Boot organizer',1200,0,1,2,'Secure loose objects.'],
 ['key-cover','accessories','Key cover',250,0,'Premium key cover',700,0,1,3,'Confirm key shape.'],
 ['dashcam','accessories','Front dashcam allowance',3500,700,'Front and rear dashcam allowance',9500,1500,1,2,'Confirm wiring and mounting.'],
 ['reverse-camera','accessories','Reverse camera allowance',1500,800,'OEM-interface camera allowance',5500,1500,1,2,'Confirm existing equipment and display interface.'],
 ['sunshade','accessories','Parked-car sunshade',500,0,'Premium parked-car sunshade',1400,0,1,2,'Remove before driving.'],
 ['boot-mat','interior','Boot liner allowance',1200,0,'Premium boot liner allowance',3000,0,1,3,'Confirm boot dimensions and access to spare wheel.'],
 ['sill-trim','interior','Door sill trim',700,200,'Premium sill protectors',1800,400,2,4,'Keep door seals and latches clear.'],
 ['cup-insert','accessories','Cup holder inserts',200,0,'Premium cup holder inserts',600,0,1,3,'Confirm diameter and secure fit.'],
 ['microfiber','accessories','Microfiber cleaning kit',350,0,'Premium detailing kit',1200,0,1,2,'Use products suitable for the actual finish.'],
 ['seat-gap','accessories','Seat gap organizer',350,0,'Premium seat gap organizer',900,0,1,2,'Do not interfere with belt buckles or seat movement.'],
 ['cable-clips','accessories','Cable organizer kit',150,0,'Premium cable kit',500,0,1,2,'Keep cables away from pedals and controls.'],
 ['screen-protection','interior','Screen protector allowance',400,0,'Premium screen protector allowance',1000,200,1,3,'Confirm exact infotainment screen dimensions.'],
 ['door-handle','exterior','Door handle protector set',500,200,'Premium handle protector set',1500,400,1,3,'Confirm fit and matte finish compatibility.'],
 ['trunk-organizer','accessories','Foldable boot storage',650,0,'Premium boot storage',1800,0,1,2,'Secure cargo against movement.'],
 ['air-vent','interior','Vent trim accent allowance',400,200,'Premium vent trim allowance',1200,300,2,3,'Keep air flow and controls unobstructed.'],
];
export const ACCESSORY_CATALOGUE: PlanItem[] = groups.flatMap(([category,area,a,ap,af,b,bp,bf,sport,stealth,note]) => [
 {id:`${category}-basic`,category,area,name:a,parts:ap,fitting:af,sport:Math.max(1,sport-1),stealth,note},
 {id:`${category}-premium`,category,area,name:b,parts:bp,fitting:bf,sport,stealth,note},
]);
