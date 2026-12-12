export type Person = {id:string; name:string; role:string; medication:boolean};
export type Shift = {id:string; day:string; start:string; end:string; task:string; capacity:number; assigned:string[]; description:string; cats:string[]; care?:string; safety?:string; medication?:string; trip?:{cat:string; departure:string; clinic:string; carrier:string}};
export const people:Person[] = [
{id:'C',name:'Coordinator',role:'coordinator',medication:false}, {id:'S',name:'Student volunteer',role:'volunteer',medication:true}, {id:'R',name:'Retired volunteer',role:'volunteer',medication:false}, {id:'D',name:'Volunteer driver',role:'driver',medication:false}, {id:'N',name:'New volunteer',role:'volunteer',medication:false}];
const make=(id:string,day:string,start:string,end:string,task:string,capacity:number,assigned:string[],extra:Partial<Shift>={}):Shift=>({id,day:`2026-12-${day}`,start,end,task,capacity,assigned,description:task,cats:[],...extra});
export const initialShifts=[
make('1','07','07:00','10:00','Morning feeding',2,[],{description:'Feed cats and clean their living areas.',cats:['Miro'],safety:'Miro bites when picked up. Ask experienced staff for help.'}),
make('2','08','07:00','10:00','Morning feeding',2,['R'],{description:'Feed cats and clean litter trays.'}),
make('3','09','17:00','19:00','Evening feeding',2,[],{description:'Prepare evening food and fresh water.'}),
make('4','09','18:00','19:00','Medication',1,[],{cats:['Pätkä'],medication:'Pätkä’s medicine at 18:00. Follow staff-approved instructions only.'}),
make('5','10','12:00','14:00','Vet trip',1,[],{cats:['Miro'],trip:{cat:'Miro',departure:'12:00',clinic:'Demo veterinary clinic, Example Street 1 (fictional)',carrier:'Carrier A (demo)'}}),
make('6','11','17:00','19:00','Evening feeding',1,['S']),make('7','12','10:00','12:00','Adoption visit',2,[],{description:'Welcome visitors and support supervised introductions.'})];
export const remaining=(s:Shift)=>s.capacity-s.assigned.length;
export const status=(s:Shift)=>remaining(s)===0?'Full':s.assigned.length===0?'Unfilled':'Partially Filled';
export const personal=(ss:Shift[],id:string)=>ss.filter(s=>s.assigned.includes(id));
export const overlaps=(a:Shift,b:Shift)=>a.day===b.day&&a.start<b.end&&b.start<a.end;
export function book(shifts:Shift[],id:string,p:Person){const s=shifts.find(x=>x.id===id);const fail=(error:string)=>({shifts,error});if(!s)return fail('Shift not found.');if(p.role==='coordinator')return fail('Coordinator is review only.');if(s.assigned.includes(p.id))return fail('You already booked this shift.');if(!remaining(s))return fail('This shift is full.');if(s.medication&&!p.medication)return fail('Medication authorization required.');if((p.role==='driver')!==Boolean(s.trip))return fail('Only the driver can book vet trips; drivers cannot book other tasks.');if(personal(shifts,p.id).some(x=>overlaps(x,s)))return fail('This shift overlaps another booking.');return {shifts:shifts.map(x=>x.id===id?{...x,assigned:[...x.assigned,p.id]}:x),error:null};}
export function cancel(shifts:Shift[],id:string,person:string){const s=shifts.find(x=>x.id===id);if(!s?.assigned.includes(person))return {shifts,error:'This is not your booking.'};return {shifts:shifts.map(x=>x.id===id?{...x,assigned:x.assigned.filter(p=>p!==person)}:x),error:null};}
