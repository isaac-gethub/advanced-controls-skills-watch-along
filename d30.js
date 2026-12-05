(function(){window.WD=window.WD||{days:{}};
var F='Thornfield_Adv_SOC2_Criteria',HD=['ITEM_ID','REQUIREMENT','CATEGORY','REQUIRED'],SH=['CATEGORY','IN_SCOPE_OF_SOC2_REPORT','','IN_SCOPE'],FB=[{id:'bt-flt',label:'Filter'},{id:'bt-clr',label:'Clear'}];
var day={screens:{
 a1:{kind:'xl:sheet',file:F,tab:'Home',btns:[],cols:HD,rows:[["DD01","Requirement 1","Availability","N"],["DD02","Requirement 2","Security","Y"],["DD03","Requirement 3","Security","Y"],["DD04","Requirement 4","Confidentiality","Y"],["DD05","Requirement 5","Confidentiality","Y"],["DD06","Requirement 6","Security","Y"],["DD07","Requirement 7","Security","Y"],["DD08","Requirement 8","Confidentiality","N"],["DD09","Requirement 9","Security","N"],["DD10","Requirement 10","Confidentiality","Y"],["DD11","Requirement 11","Availability","N"],["DD12","Requirement 12","Security","Y"]],sheet:'DUE_DILIGENCE',stat:'Ready',active:'A1'},
 a2:{kind:'xl:sheet',file:F,tab:'Home',btns:[],cols:HD,rows:[["DD01","Requirement 1","Availability","N"],["DD02","Requirement 2","Security","Y"],["DD03","Requirement 3","Security","Y"],["DD04","Requirement 4","Confidentiality","Y"],["DD05","Requirement 5","Confidentiality","Y"],["DD06","Requirement 6","Security","Y"],["DD07","Requirement 7","Security","Y"],["DD08","Requirement 8","Confidentiality","N"],["DD09","Requirement 9","Security","N"],["DD10","Requirement 10","Confidentiality","Y"],["DD11","Requirement 11","Availability","N"],["DD12","Requirement 12","Security","Y"]],sheet:'DUE_DILIGENCE',stat:'Count: 31',active:'A1'},
 b1:{kind:'xl:sheet',file:F,tab:'Data',btns:FB,cols:HD,rows:[["DD01","Requirement 1","Availability","N"],["DD02","Requirement 2","Security","Y"],["DD03","Requirement 3","Security","Y"],["DD04","Requirement 4","Confidentiality","Y"],["DD05","Requirement 5","Confidentiality","Y"],["DD06","Requirement 6","Security","Y"],["DD07","Requirement 7","Security","Y"],["DD08","Requirement 8","Confidentiality","N"],["DD09","Requirement 9","Security","N"],["DD10","Requirement 10","Confidentiality","Y"],["DD11","Requirement 11","Availability","N"],["DD12","Requirement 12","Security","Y"]],sheet:'DUE_DILIGENCE',stat:'Ready',active:'D1'},
 b2:{kind:'xl:sheet',file:F,tab:'Data',btns:FB,cols:HD,rows:[["DD02","Requirement 2","Security","Y"],["DD03","Requirement 3","Security","Y"],["DD04","Requirement 4","Confidentiality","Y"],["DD05","Requirement 5","Confidentiality","Y"],["DD06","Requirement 6","Security","Y"],["DD07","Requirement 7","Security","Y"],["DD10","Requirement 10","Confidentiality","Y"],["DD12","Requirement 12","Security","Y"],["DD13","Requirement 13","Security","Y"],["DD15","Requirement 15","Privacy","Y"],["DD17","Requirement 17","Availability","Y"],["DD19","Requirement 19","Availability","Y"],["DD21","Requirement 21","Availability","Y"]],rn:[3,4,5,6,7,8,11,13,14,16,18,20,22],sheet:'DUE_DILIGENCE',stat:'18 of 30 records found',active:'D1'},
 c1:{kind:'xl:sheet',file:F,tab:'Formulas',btns:[],cols:SH,rows:[["Security","Y","",""],["Availability","Y","",""],["Processing integrity","N","",""],["Confidentiality","N","",""],["Privacy","N","",""]],sheet:'REPORT_SCOPE',stat:'Ready',active:'D2'},
 c2:{kind:'xl:sheet',file:F,tab:'Formulas',btns:[],cols:SH,rows:[["Security","Y","","2"],["Availability","Y","",""],["Processing integrity","N","",""],["Confidentiality","N","",""],["Privacy","N","",""]],bad:['B4','B5','B6'],sheet:'REPORT_SCOPE',stat:'Ready',active:'D2'},
 w1:{kind:'web:notes',app:'Workpaper',when:'Your notes',heading:'SOC 2 report: does it cover what we need?',static:[['Our requirements','30 listed, of which 18 are required'],['The five categories','Security, Availability, Processing integrity, Confidentiality, Privacy']],areas:[{id:'n1',label:'What the report covers',h:70}]}
},
pops:{
 p1:{title:'Filter: REQUIRED',lines:['N: cleared','Y: ticked'],buttons:[{id:'ok',label:'OK'},{id:'cn',label:'Cancel'}]}
},
steps:[
{title:'Read the requirements and count them',do:'Open your copy of <b>'+F+'.xlsx</b>. Read the DUE_DILIGENCE columns and count the requirements. (Task 1)',why:'A SOC 2 report is written against up to five trust services categories. A vendor chooses which ones to include, so you must check the report covers what you actually need.',acts:[
 {go:'a1',say:'Unit B two point four. Open the Thornfield S O C two criteria file, and start on the due diligence sheet.'},
 {hl:['col-B'],say:'Each row is something Thornfield needs from this cloud vendor.'},
 {hl:['col-C'],say:'Each requirement is mapped to one of the five categories: security, availability, processing integrity, confidentiality or privacy.'},
 {hl:['col-D'],say:'And the last column says whether the requirement is required, or only nice to have.'},
 {go:'a2',hl:['col-A'],cur:'col-A',say:'The count of column A is thirty one, so there are thirty requirements. That is the answer to task one.'}]},
{title:'Find the ones that are required',do:'Filter <b>REQUIRED</b> to Y and read the count. (Task 2)',why:'Only the required items matter for coverage. Do not spend effort on gaps in things you do not need.',acts:[
 {go:'b1',hl:['rib-Data'],cur:'rib-Data',say:'Go to the Data tab and turn on the filter.'},
 {click:'D1',then:{popup:'p1'},say:'Open the filter on required, and tick Y.'},
 {click:'ok',then:{go:'b2'},say:'Press O K.'},
 {hl:['stat'],say:'Eighteen of the thirty requirements are required. That is the answer to task two.'},
 {hl:['col-C'],say:'Read down the category column. The required items are spread across several categories, not only security.'}]},
{title:'See which categories the report covers',do:'On REPORT_SCOPE, read the scope column. To count, type <b>=COUNTIF(B2:B6,"Y")</b>. (Task 3)',why:'Security is always in a SOC 2 report. The other four are optional. A report that leaves out a category gives you no assurance at all for it.',acts:[
 {go:'c1',hl:['col-A'],say:'Now the report scope sheet. It lists the five categories, and whether each one is in this vendor\'s S O C two report.'},
 {type:{f:'D2',s:'=COUNTIF(B2:B6,"Y")'},say:'To count the ones in scope, type: equals count if, B two to B six, comma, Y in quotes.'},
 {go:'c2',hl:['D2'],say:'Two. Only two of the five categories are in scope of the report. That is the answer to task three.'},
 {hl:['row-2','row-3'],say:'They are security and availability.'},
 {hl:['B4','B5','B6'],say:'Processing integrity, confidentiality and privacy are not covered. Any required item in those three categories gets no assurance from this report.'},
 {go:'w1',type:{f:'n1',s:'Report covers 2 of 5 categories: Security and Availability. Next: how many of the 18 required items fall in those two.'},say:'Write the two categories down. The next task matches each required item to the scope, to find the gaps.'}]}
]};
day.n=30;day.shown=3;day.title="SOC 2 and the Trust Services Criteria in cloud assurance";window.WD.days[30]=day;if(window.SIM)window.SIM.add(day);})();
