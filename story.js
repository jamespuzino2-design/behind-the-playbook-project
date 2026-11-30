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
 vest:[
 'You walk into school, put on the GPS vest, and connect. You are thinking about practice instead of where the readings will go.',
 'Your practice location, speed, and distance become a movement record. That record is uploaded into the team’s software.',
 'The coach checks your speed and distance to plan training. A comparison with teammates can miss differences in your practice tasks.',
 'Strength and conditioning staff use the report to discuss your workload. You haven’t checked which staff can see it or keep a copy.',
 'The company behind the software handles the record too. Catapult, for example, says it can use information to develop its products and for some commercial purposes allowed by the team’s agreement.',
 'Catapult also names companies that help with online storage, backups, and analysis. Your information can go further than the team, and you might not see that whole path.'
 ],
 watch:[
 'You arrive at school and connect the watch for training. In this scenario, you accept workout and sleep sharing without checking who will receive it.',
 'Workouts and sleep estimates become records in a personal app and a connected team service. They are no longer only on your wrist.',
 'The coach sees a recovery summary when planning training. That estimate cannot explain your entire night or how you feel.',
 'Staff review the workout and recovery information. You haven’t checked who can see what happens outside practice too.',
 'The app company and the team’s software company may keep different records. You haven’t looked into what each agreement lets them do.',
 'The platform may use other companies to store or analyze information, or provide AI tools. From the athlete’s side, it can be hard to know where all of it ends up.'
 ],
 sensor:[
 'You arrive at school and connect the chest strap. You join practice without asking who receives your pulse readings or whether they are saved.',
 'The strap sends heart-rate readings to a connected device. In this scenario, team software keeps a session report after the live display closes.',
 'The coach uses the pulse summary to discuss exercise intensity. A number about your body does not explain your full experience.',
 'Training and care staff can have different reasons to use body readings. You haven’t asked who can see what or what each person is allowed to do with it.',
 'The company behind the team’s software handles the report too. Catapult’s policy, for example, includes heart-rate information and using data to develop products.',
 'Other companies may help store the records or run the service. You might know the team has your readings without knowing which other organizations have them too.'
 ]
};
for(const [id,sim] of Object.entries(simulations)){sim.steps.forEach((part,i)=>{part.text=narration[id][i];});sim.steps[0].title='You arrive at school and connect the '+(id==='vest'?'GPS vest':id==='watch'?'watch':'chest strap')+'.';}
for(const sim of Object.values(simulations)){sim.changes.push({before:'The team relies on stored records without explaining breach preparation.',athlete:'Ask who holds the records and whom to contact if they are exposed.',team:'Limit unnecessary records and access, protect accounts with multifactor sign-in, and explain the incident-response plan.'});}
function getSimulation(id){if(!Object.hasOwn(simulations,id))throw new RangeError('Choose a valid device.');return simulations[id];}
function getDataRoutes(id){
 getSimulation(id);
 const data={vest:'Practice location, speed, and distance',watch:'Workout readings and sleep estimates in this scenario',sensor:'Heart-rate readings from exercise'};
 const risk={vest:'A movement history can influence judgments about performance while access remains unclear.',watch:'Information about sleep brings private time into the team’s view.',sensor:'Body readings can influence training decisions while you may not know everyone who sees them.'};
 return [
 {data:data[id],recipient:'Team staff and the connected software service',risk:risk[id]},
 {data:'Your name, jersey number, and team videos',recipient:'The school and its video-platform company',risk:'Video can become statistics about you, separate from your own tracker.'},
 {data:'Records handled by the platform',recipient:'Companies providing storage or analysis, where used',risk:'You may not know which companies hold copies or whom to ask about removal.'}
 ];
}
const privacyRisks=[
 {title:'An unfair training judgment',text:'Running less distance doesn’t automatically mean you tried less. A recovery estimate doesn’t tell the whole story either. If staff rely on the number without talking to you, it could lead to an unfair training decision.',sources:['greene','ncaa']},
 {title:'What if a system is breached?',text:'If attackers get into a system holding your records, private information about your body or routine could get out. If names and contact details are there too, that could help someone target you with scams.',sources:['breach-context']},
 {title:'Uses beyond that day’s coaching',text:'Your information may help do more than plan practice. Catapult describes product development and commercial uses allowed by its agreements. Hudl says video and usage data may help train its AI.',sources:['catapult','hudl']}
];
const saleExplanation='You shared it to help with training. But who else gets a copy? How long do they keep it, and what are they allowed to do with it? You might not get a clear view of that whole path. That’s the privacy concern I want you to notice.';
const api={wearables,references,getSimulation,getDataRoutes,privacyRisks,saleExplanation};if(typeof module!=='undefined'&&module.exports)module.exports=api;root.AthleteStory=api;
})(typeof window!=='undefined'?window:globalThis);
