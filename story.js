/* Three fixed hypothetical scenarios grounded in the linked college-athlete research and policies. */
(function(root){
'use strict';
const wearables=[
 {id:'vest',name:'GPS vest',tag:'Where and how you move',description:'A small tracker worn in a vest measures movement during practice, such as speed and distance.',short:'movement record',limited:['Practice movement'],full:['Location during practice','Speed and distance','Movement-based estimates'],scoreStory:'A coach sees a summary of your speed and distance from practice. Numbers can help plan exercise, but they do not explain everything about how you felt or what happened.',source:'vanderbilt'},
 {id:'watch',name:'Smartwatch',tag:'Exercise and daily routines',description:'A wrist device can measure exercise and heart rate. Some settings also estimate sleep and track location.',short:'activity record',limited:['Exercise readings'],full:['Exercise readings','Heart-rate estimates','Sleep or location, if enabled'],scoreStory:'A coach looks at a sleep or recovery estimate from your watch. An estimate is the app’s best guess, not a complete picture of your health or readiness.',source:'corr'},
 {id:'sensor',name:'Heart-rate sensor',tag:'How fast your heart beats',description:'In this path, a chest strap measures your pulse during exercise and sends readings to a connected device.',short:'heart-rate record',limited:['Exercise heart-rate readings'],full:['Heart-rate readings','Exercise times','Calculated training summaries'],scoreStory:'Staff look at your heart-rate summary to discuss how hard practice was. A reading needs context: a number alone does not explain your health or experience.',source:'catapult'}
];
const deviceDetails={
 vest:{how:'A small unit sits in the vest. Outdoors, its GPS receiver uses satellite signals to work out position. Movement sensors add information about how the body moves.',route:'The unit records readings that staff can use in team software. Taking off the vest does not delete an uploaded file.',use:'A coach can compare speed, distance, and movement during drills to plan exercise.',privacy:'The record shows movement over time. You need to ask when collection starts and stops, who receives the files, and how comparisons are used.',limit:'GPS distance does not directly measure effort, motivation, or skill. A vest is not automatically an all-day location tracker; collection depends on the setup.',sources:['tracking-tech','vanderbilt','catapult']},
 watch:{how:'This path represents a wrist watch with a light-based pulse sensor. It estimates heart rate from changes in reflected light. Supported models and settings may also record activity, GPS location, or estimates of sleep.',route:'Readings may stay on the watch, move to a personal app, or be shared with a team service when connected. Those views can have different rules.',use:'Staff may discuss workouts or recovery using information the setup makes available.',privacy:'A watch can be worn away from practice. Exercise sharing and information about sleep or daily routines need separate explanation.',limit:'Not every watch records or shares every metric. Sleep and recovery scores are estimates, not a complete picture of your health.',sources:['pulse-tech','corr','childs']},
 sensor:{how:'For this path, the heart-rate sensor is a chest strap. It detects electrical signals from the beating heart. A connected receiver or app turns them into heart-rate readings.',route:'The strap sends readings to a connected device. In this scenario, team software can also hold a session summary; disconnecting the strap does not confirm that summary was deleted.',use:'Staff may use changes in pulse to discuss exercise intensity.',privacy:'This creates a record about your body. You need to ask who can see live readings, who keeps reports, and what they may be used for.',limit:'The strap in this path is not a GPS tracker. A pulse reading alone does not establish a diagnosis or explain everything about how exercise felt.',sources:['pulse-tech','catapult','ncaa']}
};
for(const d of wearables)d.details=deviceDetails[d.id];
const references={'subprocessors':'Catapult: named outside service providers','breach-context':'Michigan Attorney General: university breach example','tracking-tech':'Catapult: how movement tracking works','pulse-tech':'Polar: how optical sensors and chest straps work',rush:'Rush & Osborne: college-athlete data concerns',corr:'Corr et al.: NCAA athletes on monitoring',arnold:'Arnold & Sade: consent in college sports',ncaa:'NCAA: responsible use recommendations',childs:'Childs et al.: 15 college-athlete interviews',greene:'Greene et al.: athlete access and control',hudl:'Hudl: school-account privacy statement',catapult:'Catapult: sports-tracking privacy policy',vanderbilt:'Vanderbilt: GPS use at football practice'};
const simulations={
 vest:{title:'Follow a GPS record',intro:'From the vest, to the coach, to the companies behind the software.',steps:[
 {tag:'Connect',owner:'You',title:'You connect it and think about practice.',text:'The team gives you a GPS vest. You accept the setup and get on with training, without stopping to ask where the readings will go. This is the starting point of the scenario. Athletes may approach these decisions differently.',sources:['greene','vanderbilt']},
 {tag:'Collected',owner:'GPS vest',title:'Your movement becomes a record.',text:'The tracker records practice location, speed, and distance. The readings are uploaded into team software. What felt like wearing equipment has created a file about how you move.',sources:['tracking-tech','catapult']},
 {tag:'Coach',owner:'Coach',title:'The coach opens your movement report.',text:'The coach checks distance and speed to help plan training and compare sessions. In this scenario, your distance is compared with a teammate’s without first discussing your different drills.',sources:['vanderbilt','ncaa','greene']},
 {tag:'Staff',owner:'Team staff',title:'Staff use the same record to plan your workload.',text:'Strength and conditioning staff review the readings to discuss how much exercise you should do. You have not checked which staff can open the report, keep it, or use it in later decisions.',sources:['vanderbilt','ncaa']},
 {tag:'Company',owner:'Tracking-software company',title:'The software company handles the record too.',text:'The dashboard depends on a company processing the data. As a documented example, Catapult’s policy permits team-service processing and product development; some further commercial uses depend on the team’s contract.',sources:['catapult']},
 {tag:'Other providers',owner:'Outside service providers',title:'The company may use other companies.',text:'For example, Catapult lists Amazon Web Services for cloud infrastructure, Backblaze for backup, and MongoDB for aggregated performance data. These connections can make the full path difficult for an athlete to see.',sources:['subprocessors']}
 ],changes:[
 {before:'You start practice without checking recording times.',athlete:'Ask when the vest records and when it is switched off.',team:'Explain recording periods and available limits before use.'},
 {before:'Distance is compared without discussing the drills.',athlete:'Explain the different tasks and ask how the numbers will be interpreted.',team:'Use training context rather than treating distance as effort or motivation.'},
 {before:'You return the tracker without asking about its files.',athlete:'Ask who holds the movement records and what can be deleted.',team:'Explain storage rules and confirm the result of any deletion request.'}
 ],sources:['tracking-tech','vanderbilt','catapult','greene','ncaa','hudl','subprocessors','breach-context']},
watch:{title:'Follow a watch record',intro:'From the wrist, to the coach, to the services behind the app.',steps:[
 {tag:'Connect',owner:'You',title:'You tap Connect and move on.',text:'In this scenario, you accept a watch setup that shares workouts and sleep estimates with the team. You think about better recovery, without checking who will see information collected outside practice.',sources:['corr','childs']},
 {tag:'Collected',owner:'Smartwatch',title:'Workouts and sleep become records.',text:'The watch records exercise and estimates sleep with supported settings. Those records move to a personal app and a connected team service in this scenario. They no longer exist only on your wrist.',sources:['pulse-tech','childs']},
 {tag:'Coach',owner:'Coach',title:'The coach sees your recovery summary.',text:'The coach uses the sleep or recovery estimate to discuss your next training session. You feel ready, but the app’s summary does not explain your whole night or how you feel.',sources:['corr','ncaa']},
 {tag:'Staff',owner:'Team staff',title:'Staff review the summary when planning training.',text:'In this scenario, staff with access consider the workout and recovery record when discussing your exercise. You have not checked who receives which readings, or whether private-time information is separated from practice data.',sources:['childs','corr','ncaa']},
 {tag:'Company',owner:'App and team-service companies',title:'The services behind the screens hold records.',text:'A personal app and a team platform may have different records and rules. You have not checked their agreements. A record shared for training can also be processed for other purposes where the relevant policy and agreement allow it.',sources:['childs','catapult']},
 {tag:'Other providers',owner:'Outside service providers',title:'The platform can involve outside providers.',text:'A school-platform example is Hudl: its statement lists cloud storage, analytics, and AI service providers. That illustrates how handling can extend beyond a team. It does not establish the recipients of every smartwatch’s data.',sources:['hudl']}
 ],changes:[
 {before:'Workout and overnight sharing are accepted together.',athlete:'Ask whether workouts can be shared without sleep or other private-time readings.',team:'Explain each data type and which limits the setup actually supports.'},
 {before:'A recovery score is used without your account of the night.',athlete:'Explain how you feel and ask what the estimate can really show.',team:'Discuss context and use qualified interpretation rather than relying on one score.'},
 {before:'Taking off the watch is treated as deleting its history.',athlete:'Ask what remains in the personal app and the team service.',team:'Explain who holds each record and respond clearly to removal requests.'}
 ],sources:['pulse-tech','corr','childs','catapult','ncaa','hudl','breach-context']},
sensor:{title:'Follow a pulse record',intro:'From a chest strap, to team staff, to the services holding the report.',steps:[
 {tag:'Connect',owner:'You',title:'You connect the strap without checking the next step.',text:'You put on the chest strap and connect it for exercise. The team says pulse readings help discuss training intensity. You start practice without asking who receives the readings or whether they are saved.',sources:['pulse-tech','greene']},
 {tag:'Collected',owner:'Heart-rate chest strap',title:'Your heartbeat becomes a saved session.',text:'The strap sends heart-rate readings to a connected device. In this scenario, team software also saves a session summary. Closing the live display does not tell you whether that report remains.',sources:['pulse-tech','catapult']},
 {tag:'Coach',owner:'Coach',title:'The coach sees an exercise-intensity summary.',text:'The coach considers the pulse report when discussing how hard you trained. The number can be useful, but it does not explain your full experience or establish a medical diagnosis.',sources:['ncaa','greene']},
 {tag:'Staff',owner:'Training and care staff',title:'Staff can use body readings for different purposes.',text:'Training staff may discuss exercise intensity; qualified medical staff may consider information relevant to care. In this scenario, you have not checked who can open the report or how coaching access differs from medical use.',sources:['ncaa']},
 {tag:'Company',owner:'Team-software company',title:'The body record is also processed by a provider.',text:'A company operates the team’s software. For example, Catapult’s policy includes heart-rate processing, product development, and some contract-dependent commercial uses. Your coach is not the only organization involved in that arrangement.',sources:['catapult']},
 {tag:'Other providers',owner:'Outside service providers',title:'Storage and support can involve more organizations.',text:'Catapult’s published list includes outside providers for cloud infrastructure, backup, and other functions. Their access depends on the service and agreement. You may not know the full list of organizations that can handle the record.',sources:['subprocessors']}
 ],changes:[
 {before:'You connect without checking who sees body readings.',athlete:'Ask who receives the live pulse and who can open saved reports.',team:'Explain access and separate the purposes of coaching and medical use.'},
 {before:'A pulse summary is considered without your context.',athlete:'Ask qualified staff to explain what the reading does and does not tell them.',team:'Include the athlete’s experience and the right expertise when using the report.'},
 {before:'Disconnecting the strap is treated as the end of the record.',athlete:'Ask what summaries remain and request confirmation of any removal.',team:'Explain storage and respond to requests about existing reports and copies.'}
 ],sources:['pulse-tech','catapult','ncaa','greene','hudl','subprocessors','breach-context']}
};
const narration={
 "vest": [
  "You arrive at school and a staff member asks you to wear a GPS vest so the team can track practice. You accept the setup and head onto the field without asking when recording stops or who can open the results. It feels like another piece of team equipment, so you assume the information stays with your coaches. That assumption leaves the rest of the data path unexplained.",
  "The vest records your position during practice and uses that information to calculate speed and distance. Staff upload the session into team software, where it becomes a record linked to you. You return the vest and move on, but the uploaded history remains available under the team’s storage rules. Giving back the equipment does not take back the information.",
  "The coach opens your report and compares your distance with a teammate’s. You are asked why your total is lower, and you accept extra running without mentioning that you spent part of practice on different drills. In this scenario, the coach treats the difference as a sign you worked less. A record collected to help training is now shaping a judgment about you without the context that could change it.",
  "Strength and conditioning staff review the report to plan your next workload. You agree to keep sharing future sessions, but do not ask which staff accounts can open your history or download reports. More people may now have access than the coach you pictured at setup. If a report is copied, changing access to the original may not remove that copy.",
  "The dashboard also depends on a software company that processes the team’s records. You did not choose that company or review the school’s agreement when you put on the vest. Catapult’s published policy, for example, allows product improvement and some additional commercial uses under the team’s contract. Information you thought was just for practice can therefore support purposes you never discussed with your coach.",
  "The software company may rely on other companies to run storage, backups, or parts of the service. Catapult names providers including Amazon Web Services and Backblaze. You never receive a simple explanation of which providers handle your team’s records or how long copies stay. That makes it harder to follow up about access, deletion, or an exposure after the information leaves school."
 ],
 "watch": [
  "At school, staff ask you to connect your smartwatch to help track workouts and recovery. In this scenario, the setup includes both workout records and sleep estimates. You accept both because sharing more seems helpful, without checking whether you can share practice information separately. The team now receives information from outside practice too.",
  "The watch measures exercise and estimates sleep using the features enabled in this setup. Records sync to your personal app and then to a connected team service. You leave overnight sharing enabled after the first workout, so sharing continues without another decision each night. Taking off the watch later would stop new readings while it is off, but would not erase information already synced.",
  "The coach sees a low recovery estimate and asks about your readiness for practice. You say you feel ready, but the coach gives the app’s score more weight and changes your session. The estimate cannot explain an uncomfortable watch fit, an interrupted night, or how you actually feel. In this scenario, information shared to support you becomes a judgment you have little chance to question.",
  "Staff review the shared recovery history alongside your workouts. You keep the connection active without asking which roles can see sleep information or whether they need it. A pattern of late or interrupted nights can reveal parts of your routine, even without explaining why they happened. That gives people at school a view into private time you may only have intended to share for recovery advice.",
  "Your personal app and the team’s platform can each keep records under different agreements. You do not check what each company keeps when the accounts are connected or later disconnected. Depending on those agreements, processing may include improving the service as well as showing your team a report. You now have more than one place to contact about access or removal.",
  "The team platform may use outside companies for hosting, storage, or analysis. Hudl’s school-athlete statement is one real example of a sports platform naming outside service providers. You have not asked the school for the provider list for your own setup. From your side, one connection can look simple even though several organizations may handle the information."
 ],
 "sensor": [
  "You arrive at school and staff ask you to connect a chest strap so they can follow your heart rate during exercise. You agree because it sounds useful for training. You do not ask whether the readings are only shown live or also saved, and you assume only the person watching practice will see them. The difference matters once a session report is created.",
  "The strap detects electrical signals from your heartbeat and sends heart-rate readings to a connected device. In this scenario, team software saves a report linked to your session. You close the display after practice and assume the process is finished. The saved report can still be opened later even though the strap is no longer connected.",
  "The coach reviews your pulse summary and asks whether you worked hard enough. You accept that the number tells the full story instead of describing how the session felt. Heart rate varies between people and with conditions, so a lower number alone cannot prove lower effort. Here, a body reading is being used to judge your work without enough context.",
  "Training staff want the report for workload planning, while qualified care staff may have reasons to review readings for care. You agree to the team setup without asking whether those roles have different access. You may be comfortable discussing body information with a clinician while wanting tighter limits on who else sees it. Without those boundaries, a record can reach people beyond the care conversation you expected.",
  "The team’s software company processes the saved report as part of running the service. You have not asked what the school’s agreement permits beyond displaying the session. Catapult’s policy, for example, includes heart-rate information and product improvement. A reading about your body can therefore remain useful to a company after your own workout has ended.",
  "Outside companies may help store reports, maintain backups, or operate the software. Catapult publishes a list of providers used for those functions. You disconnect the strap without checking which organizations still hold records or who answers questions about them. The device has stopped sending, but the information already shared can remain in those systems."
 ]
};
for(const [id,sim] of Object.entries(simulations)){sim.steps.forEach((part,i)=>{part.text=narration[id][i];});sim.steps[0].title='You arrive at school and connect the '+(id==='vest'?'GPS vest':id==='watch'?'watch':'chest strap')+'.';}
const changes={
 "vest": [
  {
   "before": "You accepted setup without checking what would be recorded.",
   "athlete": "Before connecting, ask when the vest records, what it measures, and whether any collection is optional. Ask staff to show you the setup rather than assuming the device only works during drills. Keep a copy of the explanation so you can check it later.",
   "team": "Give athletes a short explanation before collection starts, and collect only what the training task needs. Explain what happens if someone questions a setting or asks for an alternative, so speaking up feels possible."
  },
  {
   "before": "A distance comparison became a judgment about your effort.",
   "athlete": "Ask to see the report and how it affected your workload. Explain differences in drills, position, or time on the field, and ask staff to review the decision with that context. If the record or interpretation is wrong, ask for the correction to be included wherever the report is used.",
   "team": "Compare sessions fairly and discuss results with the athlete before acting on them. A distance total should support a conversation, with a clear way to question a decision that seems wrong."
  },
  {
   "before": "You assumed the report stayed with your coach.",
   "athlete": "Ask which staff roles, software companies, and outside providers handle your records. Ask who can download them and whether they are used beyond coaching. Request a written summary of the school’s agreement and limits on optional sharing.",
   "team": "Restrict access to people who need it and explain company uses in plain language. Review who can download reports and remove access when staff leave or their role changes."
  },
  {
   "before": "You returned the vest without checking what happened to the files.",
   "athlete": "Ask how long session records and downloaded copies stay, and what can be removed when you leave the team. Send a removal request to the named school contact and ask what was deleted or must remain. Protect your own account with a unique password and multifactor sign-in where available.",
   "team": "Set a storage schedule, track copies and backups, and explain how removal requests are handled. Protect staff accounts and give athletes a clear contact and next steps if records are exposed."
  }
 ],
 "watch": [
  {
   "before": "You accepted workout and overnight sharing together.",
   "athlete": "Open the connected app settings with a staff member and ask which data types the team receives. Turn off optional sleep, location, or other private-time sharing you do not want, where the setup allows it. Ask what training-only option is available before accepting a wider connection.",
   "team": "Explain each type of information separately and show athletes the controls. Ask only for information with a clear purpose, and explain how an athlete can raise concerns about optional collection."
  },
  {
   "before": "A recovery estimate outweighed your account of how you felt.",
   "athlete": "Ask which score changed your session and what staff think it means. Explain anything the watch missed, including poor fit or an interrupted night, and ask to review the decision together. Request a correction if the record is inaccurate.",
   "team": "Treat sleep and recovery estimates as one input alongside the athlete’s experience. Explain the reason for a training change and provide a way to challenge an interpretation without being dismissed."
  },
  {
   "before": "You left a connection active without checking who could see private-time records.",
   "athlete": "Review connected accounts and ask who can open your sleep history. Limit optional sharing and remove connections you no longer use. Ask separately what the personal app and the team platform may do with records, because changing one account may not change the other.",
   "team": "Limit which staff roles can see private-time information and review access regularly. Explain the companies involved and any uses beyond team reports before asking athletes to connect."
  },
  {
   "before": "You assumed removing the watch would remove its history.",
   "athlete": "Ask both the personal app and the school about saved records, exports, and backups. Disconnect unused services and request removal of information you no longer want shared, then check what the response actually covers. Use a unique password and multifactor sign-in where available.",
   "team": "Explain how to stop future sharing and how to request removal of existing records. Set storage limits and provide a contact who can coordinate with the platform if data is exposed."
  }
 ],
 "sensor": [
  {
   "before": "You connected without asking whether readings would be saved.",
   "athlete": "Ask whether staff see a live pulse, a saved report, or both. Have them explain which information is necessary and what options exist before the first session. Ask to see a sample report so you understand what the strap will leave behind.",
   "team": "Explain collection and storage before athletes connect. Use only the readings needed for the session’s purpose, and make it easy to ask questions without feeling like a difficult teammate."
  },
  {
   "before": "A pulse number was treated as proof of your effort.",
   "athlete": "Ask how the reading is being interpreted and describe how the exercise felt. If a number seems unusual, ask qualified staff to check the measurement and context before it changes your training. Ask for an inaccurate report or interpretation to be corrected.",
   "team": "Avoid using one pulse value to label an athlete’s effort or health. Explain any training decision, include the athlete’s experience, and involve the right expertise when a reading raises a concern."
  },
  {
   "before": "You did not ask where coaching access ended and care access began.",
   "athlete": "Ask who can see live readings, saved reports, and any care-related notes. Say if you expected information shared for care to stay within that setting, and ask for clear access boundaries. Also ask what the software company and its providers may do with the report.",
   "team": "Give each role only the access its work needs and explain the boundary between coaching and care. Review company agreements and staff permissions instead of making every body reading widely available."
  },
  {
   "before": "You disconnected the strap without checking stored copies.",
   "athlete": "Ask what remains on the receiver, in team software, and in any exported reports. Request removal where available and ask for a clear response about what remains and why. Protect your account with a unique password and multifactor sign-in where available.",
   "team": "Set a schedule for removing unnecessary reports and explain how backups are handled. Secure staff accounts and tell athletes whom to contact, what was exposed, and what steps to take if there is a breach."
  }
 ]
};
for(const [id,sim] of Object.entries(simulations))sim.changes=changes[id];
function getSimulation(id){if(!Object.hasOwn(simulations,id))throw new RangeError('Choose a valid device.');return simulations[id];}
function getDataRoutes(id){
 getSimulation(id);
 const data={vest:'Practice location, speed, and distance',watch:'Workout readings and sleep estimates in this scenario',sensor:'Heart-rate readings from exercise'};
 const risk={
 vest:'Linked to your name, speed and distance can become a lasting judgment about your effort. If staff ignore differences in drills or playing time, the report could lead to extra workload or a misleading performance assessment that others can revisit.',
 watch:'Sleep estimates can expose patterns in your private routine to team staff. If those estimates are treated as proof that you were not taking recovery seriously, an incomplete record could affect your training and how staff view you.',
 sensor:'A saved pulse report reveals information about your body to everyone given access. Staff could mistake a low heart rate for low effort, or read too much into an unusual value, and change your workload without hearing your explanation.'
 };
 return [
 {data:data[id],recipient:'Coaches, authorized team staff, and the connected software company',risk:risk[id]},
 {data:'Your name, jersey number, and team videos, when the team uses a video platform',recipient:'The school and its video-platform company, such as Hudl',risk:'Video can be matched to your player profile and turned into movement statistics. Hudl also describes using videos to train its AI. You may expect a coach to review a play without realizing that footage can support further analysis and product improvement.'},
 {data:'Saved reports, account details, and copies held for storage or analysis, depending on the service',recipient:'Outside companies that help the platform run, such as cloud-storage and backup providers',risk:'A record can remain in a backup or downloaded copy after you disconnect. If an account or system holding identifiable records is breached, someone outside the team could obtain them. Without a clear list of holders, you may not know whom to ask to remove or protect those copies.'}
 ];
}
const privacyRisks=[
 {title:'An unfair training judgment',text:'Imagine being given extra running because your GPS total was lower, even though your drill involved less running. A watch could also suggest poor recovery when it missed part of your night, or a pulse number could be mistaken for proof of low effort. If staff act on that incomplete picture, you could receive the wrong workload or be seen as less committed. The privacy concern is that a personal record becomes a label others can use, while you may have little say in the interpretation or who sees it.',sources:['greene','corr','ncaa']},
 {title:'What if a system is breached?',text:'If attackers get into a system holding identifiable reports, they could obtain details about an athlete’s routine or body that were never meant to be public. Names and contact details could make a convincing scam easier, such as a fake team message asking you to sign in. Stolen records could also be circulated or sold by an attacker. The harm depends on what the breached system actually holds, which is why collecting and keeping less information matters.',sources:['breach-context']},
 {title:'Uses beyond that day’s coaching',text:'You may agree to tracking because you want help with training, while the agreement also allows the company to improve or develop products. Hudl describes using videos and usage data to train its AI, for example. The issue is losing a clear say over how information about you is reused after the original reason for sharing it. Ask whether a wider use is optional, who benefits from it, and what happens if you want it to stop.',sources:['catapult','hudl']}
];
const saleExplanation='You might know the coach has your report without knowing who else gets a copy. If nobody explains the full path, you cannot easily check access, correct a misleading record, or ask every holder about removal. Even careful account settings leave some processing with the school and its providers. That is why change has to include their rules and security, alongside the choices an athlete makes.';

const api={wearables,references,getSimulation,getDataRoutes,privacyRisks,saleExplanation};if(typeof module!=='undefined'&&module.exports)module.exports=api;root.AthleteStory=api;
})(typeof window!=='undefined'?window:globalThis);
