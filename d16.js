(function(){window.WD=window.WD||{days:{}};
var F='Thornfield_Adv_Tolerance_Config',HD=['GROUP','UPPER_LIMIT_DOC','UPPER_LIMIT_LINE'],HX=HD.concat(['BREACH']),AL=['l','r','r','l'];
var day={screens:{
 p0:{kind:'web:notes',app:'Excel: sheet POLICY',when:F+'.xlsx',heading:'The policy this configuration is tested against',static:[['Maximum document limit','10000'],['Unlimited limits allowed','No'],['Periods must be closed within (days of period end)','10'],['As-of date','2026-09-30']]},
 a1:{kind:'xl:sheet',file:F,tab:'Home',btns:[],cols:HD,rows:[["TG01","1000","200"],["TG02","5000","1000"],["TG03","10000","2000"],["TG04","50000","10000"],["TG05","100000",""],["TG06","",""],["TG07","10000","2500"]],align:AL,sheet:'TOLERANCE_GROUPS',stat:'Count: 8',active:'A1'},
 b1:{kind:'xl:sheet',file:F,tab:'Formulas',btns:[],cols:HX,rows:[["TG01","1000","200",""],["TG02","5000","1000",""],["TG03","10000","2000",""],["TG04","50000","10000",""],["TG05","100000","",""],["TG06","","",""],["TG07","10000","2500",""]],align:AL,sheet:'TOLERANCE_GROUPS',stat:'Ready',active:'D2'},
 b2:{kind:'xl:sheet',file:F,tab:'Formulas',btns:[],cols:HX,rows:[["TG01","1000","200","FALSE"],["TG02","5000","1000","FALSE"],["TG03","10000","2000","FALSE"],["TG04","50000","10000","TRUE"],["TG05","100000","","TRUE"],["TG06","","","TRUE"],["TG07","10000","2500","FALSE"]],align:AL,bad:['D5','D6','D7'],sheet:'TOLERANCE_GROUPS',stat:'Formula filled down to row 8',active:'D2'},
 w1:{kind:'web:notes',app:'Workpaper',when:'Your notes',heading:'Tolerance groups against policy',static:[['Policy','Document limit at most 10,000. Unlimited not allowed.'],['Groups','7 tolerance groups configured']],areas:[{id:'n1',label:'Groups that breach policy',h:70}]}
},
pops:{},
steps:[
{title:'Read the policy and count the groups',do:'Open your copy of <b>'+F+'.xlsx</b>. Read POLICY, then count the rows on TOLERANCE_GROUPS. (Task 1)',why:'A configuration control is a setting, not an action. You test it by reading the setting and comparing it with the policy that management approved.',acts:[
 {go:'p0',say:'Unit A three point four. Open the Thornfield tolerance configuration file, and read the policy sheet first.'},
 {hl:['s0'],say:'The maximum document limit is ten thousand. Nobody should be able to post a single document above that.'},
 {hl:['s1'],say:'And unlimited limits are not allowed.'},
 {hl:['s2'],say:'The third rule is about closing posting periods. You use it in the later tasks.'},
 {go:'a1',hl:['col-A','col-B'],say:'The tolerance groups sheet. Each group has a document limit. Users are assigned to a group, and the group decides how large a document they can post.'},
 {hl:['col-A'],cur:'col-A',say:'The count of column A is eight, so there are seven tolerance groups. That is the answer to task one.'}]},
{title:'Compare each group with the policy',do:'Add a column <b>=OR(B2="",B2>10000)</b> and fill it down. Count the TRUE rows. (Task 2)',why:'Write the policy as a formula. Then the test is the same for every group, and anyone can re-run it.',acts:[
 {go:'b1',hl:['D1'],cur:'D1',say:'Add a column called breach.'},
 {type:{f:'D2',s:'=OR(B2="",B2>10000)'},d:6,say:'In D two, type: equals OR, B two is blank, comma, B two greater than ten thousand. It is true if the limit is missing, or above the policy.'},
 {go:'b2',hl:['col-D'],say:'Fill it down the seven rows.'},
 {hl:['row-5','row-6','row-7'],say:'Three groups show true: T G zero four, zero five and zero six. Three groups breach the policy. That is the answer to task two.'},
 {hl:['B4','B8'],say:'Notice groups three and seven. Their limit is exactly ten thousand. That is at the maximum, not above it, so they pass. Be exact about the boundary.'}]},
{title:'Find the unlimited group',do:'Look for a blank in <b>UPPER_LIMIT_DOC</b>. (Task 3)',why:'A blank is not zero. In this configuration a blank limit means no limit at all, which is the most serious breach.',acts:[
 {go:'b2',hl:['B5','B6'],say:'Two of the three breaches have a number that is too high: fifty thousand, and one hundred thousand.'},
 {hl:['B7'],say:'The third is blank. In this file, blank means unlimited. A user in that group can post a document of any amount.'},
 {hl:['row-7'],say:'So one group is unlimited: T G zero six. That is the answer to task three.'},
 {hl:['col-A'],say:'A group only matters if somebody is in it. The next task counts the users assigned to these three groups.'},
 {go:'w1',type:{f:'n1',s:'3 of 7 groups breach policy: TG04 (50,000), TG05 (100,000) and TG06 (unlimited). Next: who is assigned to them.'},say:'Write the three groups and their limits on your workpaper.'}]}
]};
day.n=16;day.shown=3;day.title="Configuration controls: tolerances and posting periods";window.WD.days[16]=day;if(window.SIM)window.SIM.add(day);})();
