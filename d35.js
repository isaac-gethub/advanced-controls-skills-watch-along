(function(){window.WD=window.WD||{days:{}};
var F='Thornfield_Adv_Role_Migration',HD=["ROLE","TCODES_ASSIGNED","TCODES_USED_12M","FIORI_EQUIVALENT","USERS"],AL=['l','r','r','l','r'],FB=[{id:'bt-flt',label:'Filter'},{id:'bt-clr',label:'Clear'}];
var day={screens:{
 p0:{kind:'web:notes',app:'About this exercise',when:F+'.xlsx',heading:'Cleaning up roles before a migration',static:[['The idea','A move from ECC to S/4HANA is the moment to stop carrying old access forward. Roles nobody uses should be retired, not rebuilt.'],['The file','40 ECC roles: transactions assigned, transactions used in the last 12 months, whether a Fiori equivalent exists, and the number of users'],['Note','Product names and screens change between releases. Check current SAP documentation for your system.']]},
 a1:{kind:'xl:sheet',file:F,tab:'Home',btns:[],cols:HD,rows:[["Z_ROLE_01","24","0","Y","10"],["Z_ROLE_02","53","15","Partial","60"],["Z_ROLE_03","64","51","Y","60"],["Z_ROLE_04","50","25","N","60"],["Z_ROLE_05","105","84","N","60"],["Z_ROLE_06","78","0","Y","10"],["Z_ROLE_07","129","38","N","25"],["Z_ROLE_08","144","14","Y","2"],["Z_ROLE_09","69","0","Y","10"],["Z_ROLE_10","54","5","Partial","60"],["Z_ROLE_11","56","28","N","60"],["Z_ROLE_12","103","82","Partial","10"]],align:AL,sheet:'ROLES',stat:'Ready',active:'A1'},
 a2:{kind:'xl:sheet',file:F,tab:'Home',btns:[],cols:HD,rows:[["Z_ROLE_01","24","0","Y","10"],["Z_ROLE_02","53","15","Partial","60"],["Z_ROLE_03","64","51","Y","60"],["Z_ROLE_04","50","25","N","60"],["Z_ROLE_05","105","84","N","60"],["Z_ROLE_06","78","0","Y","10"],["Z_ROLE_07","129","38","N","25"],["Z_ROLE_08","144","14","Y","2"],["Z_ROLE_09","69","0","Y","10"],["Z_ROLE_10","54","5","Partial","60"],["Z_ROLE_11","56","28","N","60"],["Z_ROLE_12","103","82","Partial","10"]],align:AL,sheet:'ROLES',stat:'Count: 41',active:'A1'},
 b1:{kind:'xl:sheet',file:F,tab:'Data',btns:FB,cols:HD,rows:[["Z_ROLE_01","24","0","Y","10"],["Z_ROLE_02","53","15","Partial","60"],["Z_ROLE_03","64","51","Y","60"],["Z_ROLE_04","50","25","N","60"],["Z_ROLE_05","105","84","N","60"],["Z_ROLE_06","78","0","Y","10"],["Z_ROLE_07","129","38","N","25"],["Z_ROLE_08","144","14","Y","2"],["Z_ROLE_09","69","0","Y","10"],["Z_ROLE_10","54","5","Partial","60"],["Z_ROLE_11","56","28","N","60"],["Z_ROLE_12","103","82","Partial","10"]],align:AL,sheet:'ROLES',stat:'Ready',active:'C1'},
 b2:{kind:'xl:sheet',file:F,tab:'Data',btns:FB,cols:HD,rows:[["Z_ROLE_01","24","0","Y","10"],["Z_ROLE_06","78","0","Y","10"],["Z_ROLE_09","69","0","Y","10"],["Z_ROLE_22","37","0","Y","10"],["Z_ROLE_23","68","0","Y","10"],["Z_ROLE_25","18","0","Partial","10"],["Z_ROLE_27","39","0","Y","0"],["Z_ROLE_35","67","0","Partial","0"],["Z_ROLE_39","117","0","Y","0"],["Z_ROLE_40","74","0","Y","2"]],rn:[2,7,10,23,24,26,28,36,40,41],align:AL,sheet:'ROLES',stat:'10 of 40 records found',active:'C1'},
 c2:{kind:'xl:sheet',file:F,tab:'Data',btns:FB,cols:HD,rows:[["Z_ROLE_26","54","5","Y","0"],["Z_ROLE_27","39","0","Y","0"],["Z_ROLE_30","21","2","Y","0"],["Z_ROLE_35","67","0","Partial","0"],["Z_ROLE_39","117","0","Y","0"]],rn:[27,28,31,36,40],align:AL,sheet:'ROLES',stat:'5 of 40 records found',active:'E1'},
 w1:{kind:'web:notes',app:'Workpaper',when:'Your notes',heading:'ECC roles: candidates to retire',static:[['Population','40 ECC roles'],['No usage','10 roles had no transaction used in 12 months']],areas:[{id:'n1',label:'No users',h:70}]}
},
pops:{
 p1:{title:'Filter: TCODES_USED_12M',lines:['Number Filters: Equals','Show rows where TCODES_USED_12M equals 0'],buttons:[{id:'ok',label:'OK'},{id:'cn',label:'Cancel'}]},
 p2:{title:'Filter: USERS',lines:['TCODES_USED_12M filter cleared first','Show rows where USERS equals 0'],buttons:[{id:'ok2',label:'OK'},{id:'cn2',label:'Cancel'}]}
},
steps:[
{title:'Read the role list and count the roles',do:'Open your copy of <b>'+F+'.xlsx</b>. Read the columns and count the roles. (Task 1)',why:'A migration is the cheapest moment to clean up access. Every unused role you retire is one less role to redesign, test and review afterwards.',acts:[
 {go:'p0',say:'Unit B three point five. Open the Thornfield role migration file.'},
 {hl:['s0'],say:'The idea is simple. When you move from E C C to S four hana, do not carry old access forward. Retire what nobody uses.'},
 {go:'a1',hl:['col-B','col-C'],say:'Each row is one E C C role. T codes assigned is how many transactions the role gives. T codes used is how many of those were actually run in the last twelve months.'},
 {hl:['col-D'],say:'Fiori equivalent says whether the same work can be done in a Fiori app: yes, partial, or no.'},
 {hl:['col-E'],say:'And users is how many people hold the role.'},
 {go:'a2',hl:['col-A'],cur:'col-A',say:'The count of column A is forty one, so there are forty roles. That is the answer to task one.'}]},
{title:'Find the roles nobody uses',do:'Filter <b>TCODES_USED_12M</b> to equals 0 and read the count. (Task 2)',why:'Usage data is the strongest evidence in a role redesign. If no transaction in the role was run for a year, the role is doing nothing except carrying risk.',acts:[
 {go:'b1',hl:['rib-Data'],cur:'rib-Data',say:'Go to the Data tab and turn on the filter.'},
 {click:'C1',then:{popup:'p1'},say:'On the T codes used column, choose number filters, equals zero.'},
 {click:'ok',then:{go:'b2'},say:'Press O K.'},
 {hl:['stat'],say:'Ten of the forty roles had no transaction used in twelve months. That is the answer to task two.'},
 {hl:['col-B','col-E'],say:'Look at the other columns on these rows. Some of these roles give dozens of transactions, and still have users assigned. Access that is held but never used.'}]},
{title:'Find the roles nobody holds',do:'Clear the filter. Filter <b>USERS</b> to equals 0 and read the count. (Task 3)',why:'A role with no users is not in use at all. It is the easiest decision in the whole migration.',acts:[
 {go:'b2',click:'E1',then:{popup:'p2'},say:'Clear the first filter. On the users column, choose equals zero.'},
 {click:'ok2',then:{go:'c2'},say:'Press O K.'},
 {hl:['stat'],say:'Five of the forty roles have no users. That is the answer to task three.'},
 {hl:['col-C'],say:'Look at the usage column on these five. Some show zero as well, so they appeared in the last list too.'},
 {hl:['col-A'],say:'That matters for the next task. When you count the roles that can be retired, a role on both lists must be counted once, not twice.'},
 {go:'w1',type:{f:'n1',s:'5 roles have no users. 10 roles have no usage. Some roles are on both lists: count each once when totalling the retire candidates.'},say:'Write both counts, with that warning beside them.'}]}
]};
day.n=35;day.shown=3;day.title="Security design for an ECC to S/4HANA migration";window.WD.days[35]=day;if(window.SIM)window.SIM.add(day);})();
