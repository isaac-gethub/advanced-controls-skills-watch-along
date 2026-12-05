(function(){window.WD=window.WD||{days:{}};
var F='Thornfield_Adv_Backup_Log',HD=['DATE','SYSTEM','STATUS','RERUN'],AL=['r','l','l','l'],FB=[{id:'bt-flt',label:'Filter'},{id:'bt-clr',label:'Clear'}];
var day={screens:{
 p0:{kind:'web:notes',app:'Excel: sheet PARAMETERS',when:F+'.xlsx',heading:'The rules for this test',static:[['Period','2026-07-01 to 2026-09-30 (92 days)'],['As-of date','2026-09-30'],['Restore test required every (days)','365'],['Expect','One backup record per system per day, for three systems: PRD, QAS and DEV']]},
 a1:{kind:'xl:sheet',file:F,tab:'Home',btns:[],cols:HD,rows:[["2026-07-01","PRD","Success",""],["2026-07-01","QAS","Success",""],["2026-07-01","DEV","Success",""],["2026-07-02","PRD","Success",""],["2026-07-02","QAS","Failed","Y"],["2026-07-02","DEV","Success",""],["2026-07-03","QAS","Success",""],["2026-07-03","DEV","Success",""],["2026-07-04","PRD","Failed","Y"],["2026-07-04","QAS","Failed","Y"],["2026-07-04","DEV","Success",""],["2026-07-05","PRD","Success",""]],align:AL,sheet:'BACKUPS',stat:'Count: 260',active:'A1'},
 r1:{kind:'xl:sheet',file:F,tab:'Home',btns:[],cols:['SYSTEM','LAST_RESTORE_TEST'],rows:[["PRD","2026-02-10"],["QAS","2025-06-04"],["DEV","2024-11-20"]],align:['l','r'],sheet:'RESTORE_TESTS',stat:'Ready',active:'A1'},
 b1:{kind:'xl:sheet',file:F,tab:'Data',btns:FB,cols:HD,rows:[["2026-07-01","PRD","Success",""],["2026-07-01","QAS","Success",""],["2026-07-01","DEV","Success",""],["2026-07-02","PRD","Success",""],["2026-07-02","QAS","Failed","Y"],["2026-07-02","DEV","Success",""],["2026-07-03","QAS","Success",""],["2026-07-03","DEV","Success",""],["2026-07-04","PRD","Failed","Y"],["2026-07-04","QAS","Failed","Y"],["2026-07-04","DEV","Success",""],["2026-07-05","PRD","Success",""]],align:AL,sheet:'BACKUPS',stat:'Ready',active:'C1'},
 b2:{kind:'xl:sheet',file:F,tab:'Data',btns:FB,cols:HD,rows:[["2026-07-02","QAS","Failed","Y"],["2026-07-04","PRD","Failed","Y"],["2026-07-04","QAS","Failed","Y"],["2026-07-18","DEV","Failed","N"],["2026-07-19","QAS","Failed","Y"],["2026-07-20","DEV","Failed","N"],["2026-07-29","QAS","Failed","Y"],["2026-07-31","PRD","Failed","Y"],["2026-08-09","QAS","Failed","Y"],["2026-08-12","QAS","Failed","Y"],["2026-08-23","DEV","Failed","Y"],["2026-08-30","QAS","Failed","N"],["2026-09-21","QAS","Failed","N"]],rn:[6,10,11,53,55,59,83,87,114,123,154,172,235],align:AL,sheet:'BACKUPS',stat:'13 of 259 records found',active:'C1'},
 c2:{kind:'xl:sheet',file:F,tab:'Data',btns:FB,cols:HD,rows:[["2026-07-04","PRD","Failed","Y"],["2026-07-31","PRD","Failed","Y"]],rn:[10,87],align:AL,sheet:'BACKUPS',stat:'2 of 259 records found',active:'B1'},
 w1:{kind:'web:notes',app:'Workpaper',when:'Your notes',heading:'Backups, 1 July to 30 September 2026',static:[['Population','259 backup records in BACKUPS'],['Failed','13 backups failed']],areas:[{id:'n1',label:'Failures on production',h:70}]}
},
pops:{
 p1:{title:'Filter: STATUS',lines:['Failed: ticked','Success: cleared'],buttons:[{id:'ok',label:'OK'},{id:'cn',label:'Cancel'}]},
 p2:{title:'Filter: SYSTEM',lines:['STATUS stays on Failed','SYSTEM: PRD only'],buttons:[{id:'ok2',label:'OK'},{id:'cn2',label:'Cancel'}]}
},
steps:[
{title:'Read the rules and count the records',do:'Open your copy of <b>'+F+'.xlsx</b>. Read PARAMETERS, then count the rows on BACKUPS. (Task 1)',why:'A backup control has two parts: the backups run every day, and a restore is tested to prove they can be used. Start with what should be there.',acts:[
 {go:'p0',say:'Unit A two point five. Open the Thornfield backup log file, and read the parameters first.'},
 {hl:['s0','s3'],say:'The period is ninety two days, and there are three systems. You expect one backup record per system per day.'},
 {hl:['s2'],say:'A restore test is required every three hundred and sixty five days. You use that in the later tasks.'},
 {go:'a1',hl:['row-1'],say:'The backups sheet has the date, the system, the status, and whether a failed backup was rerun.'},
 {hl:['col-A'],cur:'col-A',say:'The count of column A is two hundred and sixty, so there are two hundred and fifty nine backup records. That is the answer to task one.'},
 {hl:['col-B'],say:'Keep that number in mind. Three systems for ninety two days should give more than two hundred and fifty nine. The gap is one of the later tasks.'},
 {go:'r1',hl:['col-B'],say:'The restore tests sheet has one row per system, with the date of its last restore test.'}]},
{title:'Count the failed backups',do:'On BACKUPS, filter <b>STATUS</b> to Failed and read the count. (Task 2)',why:'A failed backup is a day with no protection for that system, unless it was rerun.',acts:[
 {go:'b1',hl:['rib-Data'],cur:'rib-Data',say:'Back on the backups sheet, go to the Data tab and turn on the filter.'},
 {click:'C1',then:{popup:'p1'},say:'Open the filter on status, and tick failed.'},
 {click:'ok',then:{go:'b2'},say:'Press O K.'},
 {hl:['stat'],say:'Thirteen of two hundred and fifty nine backups failed. That is the answer to task two.'},
 {hl:['col-D'],say:'The rerun column says whether each failure was run again. Yes means the gap was closed. No means it was left.'}]},
{title:'Find the failures on production',do:'Keep the STATUS filter. Filter <b>SYSTEM</b> to PRD. (Task 3)',why:'Not all systems matter equally. Production holds the financial data, so a failed production backup comes first.',acts:[
 {go:'b2',hl:['col-B'],say:'Look at the system column. Most of these failures are on the quality and development systems.'},
 {click:'B1',then:{popup:'p2'},say:'Keep the status filter, and filter system to P R D.'},
 {click:'ok2',then:{go:'c2'},say:'Press O K.'},
 {hl:['stat'],say:'Two of the thirteen failures were on production. That is the answer to task three.'},
 {hl:['col-A','col-D'],say:'Note the two dates, and check the rerun column for each.'},
 {go:'w1',type:{f:'n1',s:'2 failed backups on PRD: 2026-07-04 and 2026-07-31. Check whether each was rerun the same day.'},say:'Write the two dates on your workpaper. Then ask for evidence that each one was rerun.'}]}
]};
day.n=11;day.shown=3;day.title="Backup and recovery testing";window.WD.days[11]=day;if(window.SIM)window.SIM.add(day);})();
