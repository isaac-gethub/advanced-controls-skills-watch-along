(function(){window.WD=window.WD||{days:{}};
var F='Thornfield_Adv_Business_Roles',HD=["ROLE","CATALOG","APP_COUNT","USERS","INCLUDES_ADMIN_APPS"],AL=['l','l','r','r','l'],FB=[{id:'bt-flt',label:'Filter'},{id:'bt-clr',label:'Clear'}];
var day={screens:{
 p0:{kind:'web:notes',app:'About this exercise',when:F+'.xlsx',heading:'What the file shows, and one rule',static:[['The file','24 Thornfield business roles: the catalog each uses, how many apps it exposes, how many users hold it, and whether it includes administration apps'],['Rule for this exercise','Treat a role with more than 100 apps as broad'],['Note','Product names and screens change between releases. Check current SAP documentation for your system.']]},
 a1:{kind:'xl:sheet',file:F,tab:'Home',btns:[],cols:HD,rows:[["BR_01","CAT_02","15","40","N"],["BR_02","CAT_08","8","15","Y"],["BR_03","CAT_04","120","15","N"],["BR_04","CAT_07","35","0","Y"],["BR_05","CAT_12","60","0","Y"],["BR_06","CAT_04","22","90","N"],["BR_07","CAT_01","22","0","N"],["BR_08","CAT_01","120","40","Y"],["BR_09","CAT_07","120","3","N"],["BR_10","CAT_08","60","3","Y"],["BR_11","CAT_06","60","3","N"],["BR_12","CAT_08","120","3","N"]],align:AL,sheet:'BUSINESS_ROLES',stat:'Ready',active:'A1'},
 a2:{kind:'xl:sheet',file:F,tab:'Home',btns:[],cols:HD,rows:[["BR_01","CAT_02","15","40","N"],["BR_02","CAT_08","8","15","Y"],["BR_03","CAT_04","120","15","N"],["BR_04","CAT_07","35","0","Y"],["BR_05","CAT_12","60","0","Y"],["BR_06","CAT_04","22","90","N"],["BR_07","CAT_01","22","0","N"],["BR_08","CAT_01","120","40","Y"],["BR_09","CAT_07","120","3","N"],["BR_10","CAT_08","60","3","Y"],["BR_11","CAT_06","60","3","N"],["BR_12","CAT_08","120","3","N"]],align:AL,sheet:'BUSINESS_ROLES',stat:'Count: 25',active:'A1'},
 b1:{kind:'xl:sheet',file:F,tab:'Data',btns:FB,cols:HD,rows:[["BR_01","CAT_02","15","40","N"],["BR_02","CAT_08","8","15","Y"],["BR_03","CAT_04","120","15","N"],["BR_04","CAT_07","35","0","Y"],["BR_05","CAT_12","60","0","Y"],["BR_06","CAT_04","22","90","N"],["BR_07","CAT_01","22","0","N"],["BR_08","CAT_01","120","40","Y"],["BR_09","CAT_07","120","3","N"],["BR_10","CAT_08","60","3","Y"],["BR_11","CAT_06","60","3","N"],["BR_12","CAT_08","120","3","N"]],align:AL,sheet:'BUSINESS_ROLES',stat:'Ready',active:'C1'},
 b2:{kind:'xl:sheet',file:F,tab:'Data',btns:FB,cols:HD,rows:[["BR_03","CAT_04","120","15","N"],["BR_08","CAT_01","120","40","Y"],["BR_09","CAT_07","120","3","N"],["BR_12","CAT_08","120","3","N"],["BR_19","CAT_07","120","15","N"],["BR_22","CAT_09","250","3","Y"]],rn:[4,9,10,13,20,23],align:AL,sheet:'BUSINESS_ROLES',stat:'6 of 24 records found',active:'C1'},
 c2:{kind:'xl:sheet',file:F,tab:'Data',btns:FB,cols:HD,rows:[["BR_03","CAT_04","120","15","N"],["BR_08","CAT_01","120","40","Y"],["BR_09","CAT_07","120","3","N"],["BR_12","CAT_08","120","3","N"],["BR_19","CAT_07","120","15","N"],["BR_22","CAT_09","250","3","Y"]],rn:[4,9,10,13,20,23],align:AL,sheet:'BUSINESS_ROLES',stat:'6 of 24 records found      Count: 6      Sum: 79',active:'D1'},
 w1:{kind:'web:notes',app:'Workpaper',when:'Your notes',heading:'S/4HANA business roles: breadth of access',static:[['Population','24 business roles'],['Broad roles','6 roles expose more than 100 apps']],areas:[{id:'n1',label:'Users holding the broad roles',h:70}]}
},
pops:{
 p1:{title:'Filter: APP_COUNT',lines:['Number Filters: Greater Than','Show rows where APP_COUNT is greater than 100'],buttons:[{id:'ok',label:'OK'},{id:'cn',label:'Cancel'}]}
},
steps:[
{title:'Read the role list and count the roles',do:'Open your copy of <b>'+F+'.xlsx</b>. Read the columns and count the business roles. (Task 1)',why:'In S/4HANA a user works through Fiori apps. A business role bundles catalogs of apps, so the size of a role tells you how much one user can reach.',acts:[
 {go:'p0',say:'Unit B three point one. Open the Thornfield business roles file.'},
 {hl:['s1'],say:'One rule for this exercise: treat a role that exposes more than one hundred apps as broad.'},
 {hl:['s2'],say:'And one note. Product names and screens change between releases, so check the current S A P documentation for your own system.'},
 {go:'a1',hl:['col-A','col-B'],say:'Each row is one business role, and the catalog it uses. A catalog is a set of apps.'},
 {hl:['col-C','col-D'],say:'App count is how many apps the role exposes. Users is how many people hold the role.'},
 {hl:['col-E'],say:'The last column says whether the role includes administration apps.'},
 {go:'a2',hl:['col-A'],cur:'col-A',say:'The count of column A is twenty five, so there are twenty four business roles. That is the answer to task one.'}]},
{title:'Find the broad roles',do:'Filter <b>APP_COUNT</b> to greater than 100 and read the count. (Task 2)',why:'A role should match a job. A role with well over a hundred apps is hard to justify for any single job, and is a common source of excess access.',acts:[
 {go:'b1',hl:['rib-Data'],cur:'rib-Data',say:'Go to the Data tab and turn on the filter.'},
 {click:'C1',then:{popup:'p1'},say:'On the app count column, choose number filters, greater than one hundred.'},
 {click:'ok',then:{go:'b2'},say:'Press O K.'},
 {hl:['stat'],say:'Six of the twenty four roles expose more than one hundred apps. That is the answer to task two.'},
 {hl:['col-C'],say:'Five of them have one hundred and twenty apps. One has two hundred and fifty.'},
 {hl:['col-E'],say:'Check the last column on these six. A broad role that also includes administration apps is the most serious kind.'}]},
{title:'Count the users holding the broad roles',do:'With the filter on, click the heading of the <b>USERS</b> column and read the Sum in the status bar. (Task 3)',why:'A broad role nobody holds is a design problem. A broad role many people hold is an exposure. The user count tells you which you have.',acts:[
 {go:'b2',hl:['col-D'],say:'Now look at the users column for these six roles.'},
 {go:'c2',hl:['col-D'],cur:'col-D',say:'Click the heading of the users column, and read the status bar.'},
 {hl:['stat'],say:'The sum is seventy nine. Seventy nine users hold a broad role. That is the answer to task three.'},
 {hl:['col-D'],say:'They are not spread evenly. One role alone has forty of the seventy nine. That role is where to start.'},
 {go:'w1',type:{f:'n1',s:'79 users hold one of the 6 broad roles. BR_08 has 40 of them and also includes administration apps. Start there.'},say:'Write the count, and the role you would look at first.'}]}
]};
day.n=31;day.shown=3;day.title="S/4HANA security: Fiori launchpad, catalogs and business roles";window.WD.days[31]=day;if(window.SIM)window.SIM.add(day);})();
