import { mkdir, writeFile } from "node:fs/promises";
import { createHash } from "node:crypto";
const now=new Date(),day=now.toISOString().slice(0,10);
const segments=["Heavy Data","Low Credit","Inactive","Frequent Add-on Buyer","Balanced Usage"];
const plans=["Easi Prepaid","Easi Prepaid","Postpaid 30","Postpaid 50"];
const profiles=Array.from({length:100},(_,i)=>{
 const id="DEMO"+String(i+1).padStart(4,"0"),seed=createHash("sha256").update(day+id).digest(),n=k=>seed[k%seed.length],segment=segments[n(0)%segments.length];
 return {subscriber_id:id,segment,plan:plans[n(1)%plans.length],account_status:n(2)%12===0?"Suspended":"Active",balance_bnd:Number((.5+(n(3)%300)/10).toFixed(2)),last_activity_days:segment==="Inactive"?31+n(4)%35:n(5)%15,data_allowance_gb:[3,6,10,20][n(6)%4],data_used_gb:Number((.5+(n(7)%180)/10).toFixed(1)),voice_allowance_min:[50,100,200,500][n(8)%4],voice_used_min:n(9)%220,addon_purchases_90d:n(10)%6,marketing_opt_in:n(11)%8===0?"no":"yes",demo_only:true};
});
const eligible=profiles.filter(p=>p.marketing_opt_in==="yes"&&p.account_status==="Active");
const kinds=["email_queued","email_sent_simulated","email_opened","link_clicked","myextras_visit","offer_viewed","offer_selected","purchase_simulated"],offers=["WCNA 6GB Data Boost","Weekend Data Pack","Voice Saver","Everyday Combo"],events=[];
for(let i=0;i<Math.min(36,eligible.length);i++){const p=eligible[i],stages=i%4===0?8:i%4===1?5:i%4===2?3:2;for(let s=0;s<stages;s++){const at=new Date(now);at.setMinutes(at.getMinutes()-((i*7+s*3)%180));events.push({id:"DEMO-EVT-"+day.replaceAll("-","")+String(i+1).padStart(3,"0")+"-"+s,timestamp:at.toISOString(),subscriber_id:p.subscriber_id,campaign_id:"WCNA-DEMO-002",campaign:"WCNA · Easi Data Boost",channel:"Email (simulation)",type:kinds[s],offer:offers[(i+s)%offers.length],detail:kinds[s].replaceAll("_"," "),demo_only:true});}}
events.sort((a,b)=>b.timestamp.localeCompare(a.timestamp));
await mkdir("data",{recursive:true});
await writeFile("data/demo-data.json",JSON.stringify({generated_at:now.toISOString(),demo_date:day,timezone:"Asia/Brunei",mode:"SIMULATION ONLY",subscriber_count:profiles.length,targetable_count:eligible.length,subscribers:profiles,events},null,2)+"\n");
console.log("Generated "+profiles.length+" fictional profiles and "+events.length+" simulated events.");
