(function(){window.WD=window.WD||{days:{}};
var F='Thornfield_Adv_Completeness',HD=['ID','AMOUNT','DATE'],HX=HD.concat(['IN_REPORT']),AL=['l','r','r'],AX=['l','r','r','l'],FB=[{id:'bt-flt',label:'Filter'},{id:'bt-clr',label:'Clear'}];
var day={screens:{
 s1:{kind:'xl:sheet',file:F,tab:'Home',btns:[],cols:HD,rows:[["T0000","758.38","2026-09-28"],["T0001","4031.10","2026-09-03"],["T0002","1349.84","2026-09-16"],["T0003","3828.72","2026-09-16"],["T0004","3292.81","2026-09-26"],["T0005","1128.78","2026-09-16"],["T0006","238.90","2026-09-27"],["T0007","2010.06","2026-09-20"],["T0008","3835.17","2026-09-01"],["T0009","3509.58","2026-09-09"],["T0010","3635.55","2026-09-08"],["T0011","2996.65","2026-09-04"]],align:AL,sheet:'SYSTEM',stat:'Count: 151',active:'A1'},
 c1:{kind:'xl:sheet',file:F,tab:'Home',btns:[],cols:HD,rows:[["T0111","446.56","2026-09-03"],["T0040","3717.26","2026-09-03"],["T0016","4848.30","2026-09-24"],["T0017","242.30","2026-09-08"],["T0067","2476.13","2026-09-12"],["T0069","2738.55","2026-09-20"],["T0123","585.22","2026-09-19"],["T0083","3161.53","2026-09-12"],["T0007","2010.06","2026-09-20"],["T0094","3677.75","2026-09-07"],["T0051","3875.56","2026-09-18"],["T0136","1958.25","2026-09-18"]],align:AL,sheet:'CLIENT_REPORT',stat:'Count: 146',active:'A1'},
 w0:{kind:'web:notes',app:'Workpaper',when:'Your notes',heading:'Completeness: the two lists side by side',static:[['SYSTEM (my own extract from SAP)','150 records'],['CLIENT_REPORT (the list the client gave me)','145 records'],['Difference','5 records. Not yet explained.']]},
 k1:{kind:'xl:sheet',file:F,tab:'Formulas',btns:[],cols:HX,rows:[["T0000","758.38","2026-09-28",""],["T0001","4031.10","2026-09-03",""],["T0002","1349.84","2026-09-16",""],["T0003","3828.72","2026-09-16",""],["T0004","3292.81","2026-09-26",""],["T0005","1128.78","2026-09-16",""],["T0006","238.90","2026-09-27",""],["T0007","2010.06","2026-09-20",""],["T0008","3835.17","2026-09-01",""],["T0009","3509.58","2026-09-09",""],["T0010","3635.55","2026-09-08",""],["T0011","2996.65","2026-09-04",""]],align:AX,sheet:'SYSTEM',stat:'Ready',active:'D2'},
 k2:{kind:'xl:sheet',file:F,tab:'Data',btns:FB,cols:HX,rows:[["T0000","758.38","2026-09-28","1"],["T0001","4031.10","2026-09-03","1"],["T0002","1349.84","2026-09-16","1"],["T0003","3828.72","2026-09-16","1"],["T0004","3292.81","2026-09-26","1"],["T0005","1128.78","2026-09-16","1"],["T0006","238.90","2026-09-27","1"],["T0007","2010.06","2026-09-20","1"],["T0008","3835.17","2026-09-01","1"],["T0009","3509.58","2026-09-09","1"],["T0010","3635.55","2026-09-08","0"],["T0011","2996.65","2026-09-04","1"]],align:AX,sheet:'SYSTEM',stat:'Formula filled down to row 151',active:'D2'},
 k3:{kind:'xl:sheet',file:F,tab:'Data',btns:FB,cols:HX,rows:[["T0010","3635.55","2026-09-08","0"],["T0018","3842.13","2026-09-16","0"],["T0026","4313.74","2026-09-04","0"],["T0034","2027.43","2026-09-28","0"],["T0082","1416.34","2026-09-26","0"],["T0104","2309.14","2026-09-17","0"],["T0125","2997.91","2026-09-16","0"],["T0141","297.96","2026-09-05","0"],["T0148","4350.36","2026-09-20","0"]],rn:[12,20,28,36,84,106,127,143,150],align:AX,sheet:'SYSTEM',stat:'9 of 150 records found',active:'D1'},
 w1:{kind:'web:notes',app:'Workpaper',when:'Your notes',heading:'Completeness of the client report',static:[['Counts','SYSTEM 150. CLIENT_REPORT 145.'],['Test','Each SYSTEM ID looked up in CLIENT_REPORT']],areas:[{id:'n1',label:'Result',h:70}]}
},
pops:{
 p1:{title:'Filter: IN_REPORT',lines:['0: ticked','1: cleared'],buttons:[{id:'ok',label:'OK'},{id:'cn',label:'Cancel'}]}
},
steps:[
{title:'Count your own extract',do:'Open your copy of <b>'+F+'.xlsx</b>. On the SYSTEM sheet, count the records. (Task 1)',why:'Information produced by the entity, I P E, is any list the client gives you. Before you rely on it, you compare it with something you obtained yourself.',acts:[
 {go:'s1',say:'Unit A two point one. Open the Thornfield completeness file. It has two sheets.'},
 {hl:['row-1'],say:'The system sheet is the extract you took from S A P yourself. Each record has an I D, an amount and a date.'},
 {hl:['col-A'],cur:'col-A',say:'Click the heading of column A. The count is one hundred and fifty one, so the system extract has one hundred and fifty records. That is the answer to task one.'},
 {hl:['col-A'],say:'This is your reference. You trust it more than the client\'s list, because you saw where it came from.'}]},
{title:'Count the client report and compare',do:'On the CLIENT_REPORT sheet, count the records. Write both counts side by side. (Task 2)',why:'A different count tells you the lists disagree. It does not tell you which records, or how many. Counts alone can hide offsetting differences.',acts:[
 {go:'c1',hl:['row-1'],say:'Now the client report sheet. It has the same three columns, but notice the rows are in a different order.'},
 {hl:['col-A'],cur:'col-A',say:'The count is one hundred and forty six, so the client report has one hundred and forty five records. That is the answer to task two.'},
 {go:'w0',hl:['s0','s1'],say:'Put the two counts side by side. One hundred and fifty in the system. One hundred and forty five from the client.'},
 {hl:['s2'],say:'The difference is five. But do not stop at the count. You do not yet know which records, and a difference of five can hide more than five problems.'}]},
{title:'Find the system records missing from the report',do:'On SYSTEM add a column <b>=COUNTIF(CLIENT_REPORT!$A$2:$A$146,A2)</b>, fill down, and filter to 0. (Task 3)',why:'If you had tested only the client\'s list, these records would never have been tested. That is why completeness comes before every other test.',acts:[
 {go:'k1',hl:['D1'],cur:'D1',say:'Go back to the system sheet, and add a column called in report.'},
 {type:{f:'D2',s:'=COUNTIF(CLIENT_REPORT!$A$2:$A$146,A2)'},d:6,say:'In D two, type: equals count if, the I D column of the client report, comma, A two. It counts how many times this I D appears in the client\'s list.'},
 {go:'k2',hl:['col-D'],say:'Fill it down. One means the record is in the client report. Zero means it is missing. The order of the rows does not matter to this formula.'},
 {click:'D1',then:{popup:'p1'},say:'Filter the new column to zero.'},
 {click:'ok',then:{go:'k3'},say:'Press O K.'},
 {hl:['stat'],say:'Nine system records are missing from the client report. That is the answer to task three.'},
 {hl:['col-A'],say:'Nine are missing, but the counts differ by only five. So the client report must also hold records that are not in the system. You look for those in the next task.'},
 {go:'w1',type:{f:'n1',s:'9 SYSTEM records are not in CLIENT_REPORT. The report is not complete. Do not rely on it until the client explains the difference.'},say:'Write the result. Until the client explains these nine, you test from your own extract, not from their report.'}]}
]};
day.n=7;day.shown=3;day.title="Population completeness and information produced by the entity (IPE)";window.WD.days[7]=day;if(window.SIM)window.SIM.add(day);})();
