(function(){window.WD=window.WD||{days:{}};
var F='Thornfield_Adv_Email_Review',HD=["EMAIL_ID","SUBJECT","WORDS","ASK_IN_FIRST_LINES","DEADLINE_STATED","OWNER_NAMED"],AL=['l','l','r','l','l','l'],FB=[{id:'bt-flt',label:'Filter'},{id:'bt-clr',label:'Clear'}];
var day={screens:{
 p0:{kind:'web:notes',app:'Excel: sheet STANDARD',when:F+'.xlsx',heading:'The four checks for a work email',static:[['Length','120 words or fewer'],['Ask','The request is in the first lines'],['Deadline','A date is stated'],['Owner','One named person is asked to act'],['Note','An email passes only if it meets all four. Soft skills are learned by doing. Use the model answers to check yourself, then practise with a real person when you can.']]},
 a1:{kind:'xl:sheet',file:F,tab:'Home',btns:[],cols:HD,rows:[["EM01","Subject 1","110","Y","Y","N"],["EM02","Subject 2","220","Y","Y","Y"],["EM03","Subject 3","70","Y","N","N"],["EM04","Subject 4","130","Y","Y","N"],["EM05","Subject 5","160","Y","Y","Y"],["EM06","Subject 6","130","Y","Y","N"],["EM07","Subject 7","130","Y","Y","Y"],["EM08","Subject 8","130","Y","Y","N"],["EM09","Subject 9","160","Y","Y","Y"],["EM10","Subject 10","220","N","Y","Y"],["EM11","Subject 11","110","Y","N","Y"],["EM12","Subject 12","130","Y","N","N"]],align:AL,sheet:'EMAILS',stat:'Ready',active:'A1'},
 a2:{kind:'xl:sheet',file:F,tab:'Home',btns:[],cols:HD,rows:[["EM01","Subject 1","110","Y","Y","N"],["EM02","Subject 2","220","Y","Y","Y"],["EM03","Subject 3","70","Y","N","N"],["EM04","Subject 4","130","Y","Y","N"],["EM05","Subject 5","160","Y","Y","Y"],["EM06","Subject 6","130","Y","Y","N"],["EM07","Subject 7","130","Y","Y","Y"],["EM08","Subject 8","130","Y","Y","N"],["EM09","Subject 9","160","Y","Y","Y"],["EM10","Subject 10","220","N","Y","Y"],["EM11","Subject 11","110","Y","N","Y"],["EM12","Subject 12","130","Y","N","N"]],align:AL,sheet:'EMAILS',stat:'Count: 31',active:'A1'},
 b1:{kind:'xl:sheet',file:F,tab:'Data',btns:FB,cols:HD,rows:[["EM01","Subject 1","110","Y","Y","N"],["EM02","Subject 2","220","Y","Y","Y"],["EM03","Subject 3","70","Y","N","N"],["EM04","Subject 4","130","Y","Y","N"],["EM05","Subject 5","160","Y","Y","Y"],["EM06","Subject 6","130","Y","Y","N"],["EM07","Subject 7","130","Y","Y","Y"],["EM08","Subject 8","130","Y","Y","N"],["EM09","Subject 9","160","Y","Y","Y"],["EM10","Subject 10","220","N","Y","Y"],["EM11","Subject 11","110","Y","N","Y"],["EM12","Subject 12","130","Y","N","N"]],align:AL,sheet:'EMAILS',stat:'Ready',active:'C1'},
 b2:{kind:'xl:sheet',file:F,tab:'Data',btns:FB,cols:HD,rows:[["EM02","Subject 2","220","Y","Y","Y"],["EM04","Subject 4","130","Y","Y","N"],["EM05","Subject 5","160","Y","Y","Y"],["EM06","Subject 6","130","Y","Y","N"],["EM07","Subject 7","130","Y","Y","Y"],["EM08","Subject 8","130","Y","Y","N"],["EM09","Subject 9","160","Y","Y","Y"],["EM10","Subject 10","220","N","Y","Y"],["EM12","Subject 12","130","Y","N","N"],["EM13","Subject 13","130","N","Y","Y"],["EM14","Subject 14","220","N","N","Y"],["EM15","Subject 15","300","Y","Y","Y"],["EM16","Subject 16","130","Y","Y","Y"]],rn:[3,5,6,7,8,9,10,11,13,14,15,16,17],align:AL,sheet:'EMAILS',stat:'22 of 30 records found',active:'C1'},
 c2:{kind:'xl:sheet',file:F,tab:'Data',btns:FB,cols:HD,rows:[["EM10","Subject 10","220","N","Y","Y"],["EM13","Subject 13","130","N","Y","Y"],["EM14","Subject 14","220","N","N","Y"],["EM17","Subject 17","300","N","N","N"],["EM18","Subject 18","300","N","N","Y"],["EM21","Subject 21","220","N","Y","Y"],["EM26","Subject 26","160","N","Y","Y"]],rn:[11,14,15,18,19,22,27],align:AL,sheet:'EMAILS',stat:'7 of 30 records found',active:'D1'},
 w1:{kind:'web:notes',app:'Workpaper',when:'Your notes',heading:'Review of 30 emails against the standard',static:[['Population','30 emails'],['Too long','22 are over 120 words']],areas:[{id:'n1',label:'The ask is not in the first lines',h:70}]}
},
pops:{
 p1:{title:'Filter: WORDS',lines:['Number Filters: Greater Than','Show rows where WORDS is greater than 120'],buttons:[{id:'ok',label:'OK'},{id:'cn',label:'Cancel'}]},
 p2:{title:'Filter: ASK_IN_FIRST_LINES',lines:['WORDS filter cleared first','N: ticked','Y: cleared'],buttons:[{id:'ok2',label:'OK'},{id:'cn2',label:'Cancel'}]}
},
steps:[
{title:'Read the standard and count the emails',do:'Open your copy of <b>'+F+'.xlsx</b>. Read the STANDARD sheet, then count the emails reviewed. (Task 1)',why:'People answer short, clear emails and leave long ones for later. Four simple checks tell you which kind you are writing.',acts:[
 {go:'p0',say:'Unit D four. Open the Thornfield email review file, and read the standard sheet first. It has four checks.'},
 {hl:['s0'],say:'Length. One hundred and twenty words or fewer.'},
 {hl:['s1'],say:'The ask. What you want is in the first lines, not at the bottom.'},
 {hl:['s2','s3'],say:'A deadline is stated as a date. And one named person is asked to act.'},
 {hl:['s4'],say:'An email passes only if it meets all four.'},
 {go:'a1',hl:['col-C','col-D','col-E','col-F'],say:'The emails sheet reviews thirty emails that you or your team sent. It gives the word count, and yes or no for the other three checks.'},
 {go:'a2',hl:['col-A'],cur:'col-A',say:'The count of column A is thirty one, so thirty emails are reviewed. That is the answer to task one.'}]},
{title:'Find the emails that are too long',do:'Filter <b>WORDS</b> to greater than 120 and read the count. (Task 2)',why:'Length is the easiest check to measure and the one most often failed. If the reader has to scroll, the ask gets lost.',acts:[
 {go:'b1',hl:['rib-Data'],cur:'rib-Data',say:'Go to the Data tab and turn on the filter.'},
 {click:'C1',then:{popup:'p1'},say:'On the words column, choose number filters, greater than one hundred and twenty.'},
 {click:'ok',then:{go:'b2'},say:'Press O K.'},
 {hl:['stat'],say:'Twenty two of the thirty emails are too long. That is the answer to task two.'},
 {hl:['col-C'],say:'That is nearly three in every four. Some are two hundred words or more. Length is the first habit to fix.'}]},
{title:'Find the emails that hide the ask',do:'Clear the filter. Filter <b>ASK_IN_FIRST_LINES</b> to N and read the count. (Task 3)',why:'A busy reader decides in the first two lines whether to act. If the request is not there, most people never reach it.',acts:[
 {go:'b2',click:'D1',then:{popup:'p2'},say:'Clear the words filter. Then filter ask in first lines to N.'},
 {click:'ok2',then:{go:'c2'},say:'Press O K.'},
 {hl:['stat'],say:'Seven of the thirty emails do not put the ask in the first lines. That is the answer to task three.'},
 {hl:['col-C'],say:'Look at the word counts on these seven. A long email that also hides its ask is the least likely of all to get an answer.'},
 {hl:['col-E','col-F'],say:'The other two checks are in the next columns: a stated deadline, and a named owner. You count those in the tasks that follow.'},
 {go:'w1',type:{f:'n1',s:'7 of 30 emails do not put the ask in the first lines. Rewrite rule: first line says what I need, from whom, by when.'},say:'Write the count, and one rule for yourself. The first line says what you need, from whom, and by when.'}]}
]};
day.n=39;day.shown=3;day.title="Writing short, clear emails";window.WD.days[39]=day;if(window.SIM)window.SIM.add(day);})();
