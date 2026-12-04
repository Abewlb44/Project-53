// PROJECT 53: experienced 55-year-old woman; 4 lifting days, 2 optional cardio days.
// RPE 7-8 corresponds to roughly 2-3 repetitions in reserve. Every load is user-entered.
const titles=['Lower A · Quads & glutes','Upper A · Push & pull','Cardio & mobility','Lower B · Posterior chain','Upper B · Back & shoulders','Walk / cardio','Recovery'];
const DAYS=[
[['Leg press',3,10,12],['Competition squat',3,8,12],['Bulgarian split squat',2,10,12],['Leg extension',3,12,15],['Barbell hip thrust',3,10,12]],
[['Incline dumbbell press',3,10,12],['Lat pulldown',3,10,12],['Seated cable row',3,10,12],['Overhead press',2,10,12],['Cable lateral raises',2,12,15],['Cable triceps pushdown',2,12,15],['EZ-bar curls',2,12,15]],
[],
[['Paused deadlift',3,8,12],['Seated hamstring curl',3,10,15],['Barbell hip thrust',3,10,12],['Bulgarian split squat',2,10,12],['Lying hamstring curl',2,12,15],['Leg press',2,12,15]],
[['Incline dumbbell press',3,10,12],['Chest-supported row',3,10,12],['Lat pulldown',3,10,12],['Dumbbell lateral raises',3,12,15],['Face pulls',2,12,15],['Hammer curls',2,12,15],['Overhead triceps extension',2,12,15]],
[],[]];
function phase(w){return w===11?'Assessment':[3,7].includes(w)?'Deload':w<3?'Accumulation':w<7?'Progression':'Muscle retention'}
function targetRPE(w){return [3,7].includes(w)?6: w===11?7: w<3?7.5:8}
function workout(w,d){const factor=[3,7].includes(w)?0.55:w===11?0.7:1;
return (DAYS[d]||[]).map(([name,n,low,high])=>({name,main:false,rpe:targetRPE(w),repRange:[low,high],sets:Array.from({length:Math.max(1,Math.round(n*factor))},()=>({kg:'',reps:low}))}));}
const cardioNotes={
2:'Optional 30–40 minutes moderate cycling, elliptical or brisk walking, plus 10 minutes mobility. Keep an easy conversational pace.',
5:'Optional 30–45 minutes of walking, cycling or swimming. Adjust to energy levels and existing daily steps.',
6:'Recovery day. Light stretching or walking is fine; no prescribed gym workout.'
};
