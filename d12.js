(function(){window.WD=window.WD||{days:{}};
var F='Thornfield_Adv_Test_Results',HD=['CONTROL','FREQUENCY','SAMPLE_SIZE','EXCEPTIONS'],AL=['l','l','r','r'];
var day={screens:{
 r0:{kind:'web:notes',app:'Excel: sheet RULES',when:F+'.xlsx',heading:'The conclusion rules used in this exercise',static:[['0 exceptions','Effective'],['1 exception','Extend the sample (test more items)'],['2 or more exceptions','Deficient'],['Any exception on a control with sample size 1 or 2','Deficient']]},
 a1:{kind:'xl:sheet',file:F,tab:'Home',btns:[],cols:HD,rows:[["C01","Annual","1","0"],["C02","Annual","1","0"],["C03","Quarterly","2","0"],["C04","Monthly","5","0"],["C05","Daily","25","0"],["C06","Quarterly","2","1"],["C07","Weekly","15","1"],["C08","Daily","25","3"],["C09","Daily","25","2"],["C10","Daily","25","0"],["C11","Annual","1","0"],["C12","Monthly","5","0"],["C13","Monthly","5","2"],["C14","Weekly","15","2"],["C15","Daily","25","0"],["C16","Quarterly","2","0"],["C17","Quarterly","2","0"],["C18","Quarterly","2","0"]],align:AL,sheet:'RESULTS',stat:'Count: 19',active:'A1'},
 b1:{kind:'xl:sheet',file:F,tab:'Formulas',btns:[],cols:HD,rows:[["C01","Annual","1","0"],["C02","Annual","1","0"],["C03","Quarterly","2","0"],["C04","Monthly","5","0"],["C05","Daily","25","0"],["C06","Quarterly","2","1"],["C07","Weekly","15","1"],["C08","Daily","25","3"],["C09","Daily","25","2"],["C10","Daily","25","0"],["C11","Annual","1","0"],["C12","Monthly","5","0"],["C13","Monthly","5","2"],["C14","Weekly","15","2"],["C15","Daily","25","0"],["C16","Quarterly","2","0"],["C17","Quarterly","2","0"],["C18","Quarterly","2","0"],["TOTAL","","",""]],align:AL,sheet:'RESULTS',stat:'Ready',active:'C20'},
 b2:{kind:'xl:sheet',file:F,tab:'Formulas',btns:[],cols:HD,rows:[["C01","Annual","1","0"],["C02","Annual","1","0"],["C03","Quarterly","2","0"],["C04","Monthly","5","0"],["C05","Daily","25","0"],["C06","Quarterly","2","1"],["C07","Weekly","15","1"],["C08","Daily","25","3"],["C09","Daily","25","2"],["C10","Daily","25","0"],["C11","Annual","1","0"],["C12","Monthly","5","0"],["C13","Monthly","5","2"],["C14","Weekly","15","2"],["C15","Daily","25","0"],["C16","Quarterly","2","0"],["C17","Quarterly","2","0"],["C18","Quarterly","2","0"],["TOTAL","","183",""]],align:AL,sheet:'RESULTS',stat:'Ready',active:'C20'},
 c2:{kind:'xl:sheet',file:F,tab:'Formulas',btns:[],cols:HD,rows:[["C01","Annual","1","0"],["C02","Annual","1","0"],["C03","Quarterly","2","0"],["C04","Monthly","5","0"],["C05","Daily","25","0"],["C06","Quarterly","2","1"],["C07","Weekly","15","1"],["C08","Daily","25","3"],["C09","Daily","25","2"],["C10","Daily","25","0"],["C11","Annual","1","0"],["C12","Monthly","5","0"],["C13","Monthly","5","2"],["C14","Weekly","15","2"],["C15","Daily","25","0"],["C16","Quarterly","2","0"],["C17","Quarterly","2","0"],["C18","Quarterly","2","0"],["TOTAL","","183","11"]],align:AL,bad:["D7","D8","D9","D10","D14","D15"],sheet:'RESULTS',stat:'Ready',active:'D20'},
 w1:{kind:'web:notes',app:'Workpaper',when:'Your notes',heading:'Test results: the totals',static:[['Controls tested','18'],['Items tested','183']],areas:[{id:'n1',label:'Exceptions',h:70}]}
},
pops:{},
steps:[
{title:'Read the rules, then count the controls',do:'Open your copy of <b>'+F+'.xlsx</b>. Read the RULES sheet, then count the controls on RESULTS. (Task 1)',why:'A conclusion is only as good as the rule behind it. Agree the rule before you look at the results, so the results cannot bend it.',acts:[
 {go:'r0',say:'Unit A two point six. Open the Thornfield test results file, and read the rules sheet first.'},
 {hl:['s0'],say:'No exceptions: the control is effective.'},
 {hl:['s1'],say:'One exception: extend the sample, which means test more items before you conclude.'},
 {hl:['s2'],say:'Two or more exceptions: the control is deficient.'},
 {hl:['s3'],say:'And one special rule. If the sample was only one or two items, any exception makes the control deficient, because there is nothing left to extend.'},
 {go:'a1',hl:['col-A'],cur:'col-A',say:'Now the results sheet. One row per control. The count of column A is nineteen, so eighteen controls were tested. That is the answer to task one.'},
 {hl:['col-B','col-C'],say:'Notice that the sample size follows the frequency. An annual control has a sample of one. A daily control has twenty five.'}]},
{title:'Total the items tested',do:'Below the data, type <b>=SUM(C2:C19)</b>. (Task 2)',why:'The total tells you how much testing stands behind the conclusions. It is the first number a reviewer asks for.',acts:[
 {go:'b1',hl:['A20'],cur:'A20',say:'Go to the first empty row below the data, row twenty.'},
 {type:{f:'C20',s:'=SUM(C2:C19)'},say:'In C twenty, type: equals sum, C two to C nineteen.'},
 {go:'b2',hl:['C20'],say:'One hundred and eighty three. In total, one hundred and eighty three items were tested. That is the answer to task two.'},
 {hl:['col-C'],say:'Check the range covers every control, from row two to row nineteen. A total that misses a row is a common mistake.'}]},
{title:'Total the exceptions',do:'Next to it, type <b>=SUM(D2:D19)</b>. Then look at which controls the exceptions sit in. (Task 3)',why:'The total is not the conclusion. Eleven exceptions spread thinly mean something different from eleven in two controls. You conclude control by control.',acts:[
 {go:'b2',type:{f:'D20',s:'=SUM(D2:D19)'},say:'In D twenty, type: equals sum, D two to D nineteen.'},
 {go:'c2',hl:['D20'],say:'Eleven. Eleven exceptions were found in total. That is the answer to task three.'},
 {hl:["D7","D8","D9","D10","D14","D15"],say:'Now look at where they are. The exceptions are not spread evenly. A few controls hold all of them.'},
 {hl:['row-7'],say:'Look at control six. One exception, on a sample of two. Under the special rule, that one is deficient, not extend.'},
 {go:'w1',type:{f:'n1',s:'11 exceptions in total across 183 items. Conclude on each control separately, using the rules.'},say:'Write the total, and then apply the rules to each control in the tasks that follow.'}]}
]};
day.n=12;day.shown=3;day.title="Sampling results and concluding on the control";window.WD.days[12]=day;if(window.SIM)window.SIM.add(day);})();
