(function(){window.WD=window.WD||{days:{}};
var F='Thornfield_Adv_Fiori_Apps',HD=['APP_ID','TILE_VISIBLE','ODATA_SERVICE_AUTH','BACKEND_AUTH'],HX=HD.concat(['WORKS']),FB=[{id:'bt-flt',label:'Filter'},{id:'bt-clr',label:'Clear'}];
var day={screens:{
 p0:{kind:'web:notes',app:'About this exercise',when:F+'.xlsx',heading:'The three layers of Fiori app access',static:[['Layer 1: the tile','Is the app visible on the user\'s launchpad?'],['Layer 2: the OData service','Is the user authorised to call the service the app uses?'],['Layer 3: the backend','Does the user hold the backend authorisation for the transaction behind it?'],['Note','Product names and screens change between releases. Check current SAP documentation for your system.']]},
 a1:{kind:'xl:sheet',file:F,tab:'Home',btns:[],cols:HD,rows:[["APP001","Y","N","Y"],["APP002","Y","Y","Y"],["APP003","Y","Y","N"],["APP004","Y","Y","Y"],["APP005","Y","Y","Y"],["APP006","Y","N","Y"],["APP007","N","Y","Y"],["APP008","N","Y","N"],["APP009","Y","Y","Y"],["APP010","Y","Y","N"],["APP011","N","Y","Y"],["APP012","N","Y","Y"]],sheet:'APPS',stat:'Ready',active:'A1'},
 a2:{kind:'xl:sheet',file:F,tab:'Home',btns:[],cols:HD,rows:[["APP001","Y","N","Y"],["APP002","Y","Y","Y"],["APP003","Y","Y","N"],["APP004","Y","Y","Y"],["APP005","Y","Y","Y"],["APP006","Y","N","Y"],["APP007","N","Y","Y"],["APP008","N","Y","N"],["APP009","Y","Y","Y"],["APP010","Y","Y","N"],["APP011","N","Y","Y"],["APP012","N","Y","Y"]],sheet:'APPS',stat:'Count: 121',active:'A1'},
 b1:{kind:'xl:sheet',file:F,tab:'Data',btns:FB,cols:HD,rows:[["APP001","Y","N","Y"],["APP002","Y","Y","Y"],["APP003","Y","Y","N"],["APP004","Y","Y","Y"],["APP005","Y","Y","Y"],["APP006","Y","N","Y"],["APP007","N","Y","Y"],["APP008","N","Y","N"],["APP009","Y","Y","Y"],["APP010","Y","Y","N"],["APP011","N","Y","Y"],["APP012","N","Y","Y"]],sheet:'APPS',stat:'Ready',active:'B1'},
 b2:{kind:'xl:sheet',file:F,tab:'Data',btns:FB,cols:HD,rows:[["APP001","Y","N","Y"],["APP002","Y","Y","Y"],["APP003","Y","Y","N"],["APP004","Y","Y","Y"],["APP005","Y","Y","Y"],["APP006","Y","N","Y"],["APP009","Y","Y","Y"],["APP010","Y","Y","N"],["APP014","Y","Y","Y"],["APP016","Y","N","Y"],["APP017","Y","Y","Y"],["APP018","Y","N","N"],["APP019","Y","Y","N"]],rn:[2,3,4,5,6,7,10,11,15,17,18,19,20],sheet:'APPS',stat:'76 of 120 records found',active:'B1'},
 c1:{kind:'xl:sheet',file:F,tab:'Formulas',btns:[],cols:HX,rows:[["APP001","Y","N","Y",""],["APP002","Y","Y","Y",""],["APP003","Y","Y","N",""],["APP004","Y","Y","Y",""],["APP005","Y","Y","Y",""],["APP006","Y","N","Y",""],["APP007","N","Y","Y",""],["APP008","N","Y","N",""],["APP009","Y","Y","Y",""],["APP010","Y","Y","N",""],["APP011","N","Y","Y",""],["APP012","N","Y","Y",""]],sheet:'APPS',stat:'Ready',active:'E2'},
 c2:{kind:'xl:sheet',file:F,tab:'Data',btns:FB,cols:HX,rows:[["APP001","Y","N","Y","FALSE"],["APP002","Y","Y","Y","TRUE"],["APP003","Y","Y","N","FALSE"],["APP004","Y","Y","Y","TRUE"],["APP005","Y","Y","Y","TRUE"],["APP006","Y","N","Y","FALSE"],["APP007","N","Y","Y","FALSE"],["APP008","N","Y","N","FALSE"],["APP009","Y","Y","Y","TRUE"],["APP010","Y","Y","N","FALSE"],["APP011","N","Y","Y","FALSE"],["APP012","N","Y","Y","FALSE"]],bad:['C2','D4'],sheet:'APPS',stat:'Formula filled down to row 121',active:'E2'},
 c3:{kind:'xl:sheet',file:F,tab:'Data',btns:FB,cols:HX,rows:[["APP002","Y","Y","Y","TRUE"],["APP004","Y","Y","Y","TRUE"],["APP005","Y","Y","Y","TRUE"],["APP009","Y","Y","Y","TRUE"],["APP014","Y","Y","Y","TRUE"],["APP017","Y","Y","Y","TRUE"],["APP035","Y","Y","Y","TRUE"],["APP039","Y","Y","Y","TRUE"],["APP047","Y","Y","Y","TRUE"],["APP050","Y","Y","Y","TRUE"],["APP051","Y","Y","Y","TRUE"],["APP059","Y","Y","Y","TRUE"],["APP060","Y","Y","Y","TRUE"]],rn:[3,5,6,10,15,18,36,40,48,51,52,60,61],sheet:'APPS',stat:'33 of 120 records found',active:'E1'},
 w1:{kind:'web:notes',app:'Workpaper',when:'Your notes',heading:'Fiori apps for the test user',static:[['Population','120 apps'],['Tile visible','76 apps appear on the launchpad']],areas:[{id:'n1',label:'Apps that work fully',h:70}]}
},
pops:{
 p1:{title:'Filter: TILE_VISIBLE',lines:['N: cleared','Y: ticked'],buttons:[{id:'ok',label:'OK'},{id:'cn',label:'Cancel'}]},
 p2:{title:'Filter: WORKS',lines:['FALSE: cleared','TRUE: ticked'],buttons:[{id:'ok2',label:'OK'},{id:'cn2',label:'Cancel'}]}
},
steps:[
{title:'Read the three layers and count the apps',do:'Open your copy of <b>'+F+'.xlsx</b>. Read the three access columns and count the apps. (Task 1)',why:'A Fiori app only works when three separate things line up: the tile, the service, and the backend authorisation. Testing one layer alone tells you very little.',acts:[
 {go:'p0',say:'Unit B three point two. Open the Thornfield Fiori apps file. It lists the apps for one test user.'},
 {hl:['s0'],say:'Layer one is the tile. Can the user see the app on the launchpad?'},
 {hl:['s1'],say:'Layer two is the O data service. Is the user allowed to call the service that the app uses?'},
 {hl:['s2'],say:'Layer three is the backend. Does the user hold the authorisation for what the app does in the system?'},
 {go:'a1',hl:['col-B','col-C','col-D'],say:'The apps sheet has one column for each layer, with yes or no.'},
 {go:'a2',hl:['col-A'],cur:'col-A',say:'The count of column A is one hundred and twenty one, so there are one hundred and twenty apps. That is the answer to task one.'}]},
{title:'Count the apps the user can see',do:'Filter <b>TILE_VISIBLE</b> to Y and read the count. (Task 2)',why:'What the user sees is where most access reviews stop. It is only the first layer.',acts:[
 {go:'b1',hl:['rib-Data'],cur:'rib-Data',say:'Go to the Data tab and turn on the filter.'},
 {click:'B1',then:{popup:'p1'},say:'Open the filter on tile visible, and tick Y.'},
 {click:'ok',then:{go:'b2'},say:'Press O K.'},
 {hl:['stat'],say:'Seventy six of the one hundred and twenty apps have a visible tile. That is the answer to task two.'},
 {hl:['col-C','col-D'],say:'But look across these rows. A visible tile does not mean the other two layers say yes.'}]},
{title:'Count the apps that work fully',do:'Clear the filter. Add a column <b>=AND(B2="Y",C2="Y",D2="Y")</b>, fill down, and filter to TRUE. (Task 3)',why:'An app works only when all three layers are yes. One AND formula applies that test to every app.',acts:[
 {go:'c1',hl:['E1'],cur:'E1',say:'Clear the filter, and add a column called works.'},
 {type:{f:'E2',s:'=AND(B2="Y",C2="Y",D2="Y")'},d:7,say:'In E two, type an AND with three conditions: tile visible is Y, service authorised is Y, and backend authorised is Y.'},
 {go:'c2',hl:['col-E'],say:'Fill it down to the last row.'},
 {hl:['row-2'],say:'Row two is false. The tile is visible and the backend is authorised, but the service is not. The user would open the app and get an error.'},
 {hl:['row-4'],say:'Row four is false for a different reason. The tile and the service are fine, but the backend authorisation is missing.'},
 {click:'E1',then:{popup:'p2'},say:'Filter the column to true.'},
 {click:'ok2',then:{go:'c3'},say:'Press O K.'},
 {hl:['stat'],say:'Thirty three of the one hundred and twenty apps work fully for this user. That is the answer to task three.'},
 {go:'w1',type:{f:'n1',s:'33 apps work fully (all three layers Y). 76 tiles are visible, so many visible apps will not work. Next: count the broken ones.'},say:'Write both numbers. Seventy six visible, but only thirty three working. The gap is the next task.'}]}
]};
day.n=32;day.shown=3;day.title="Fiori app access: tile, service and backend authorisation";window.WD.days[32]=day;if(window.SIM)window.SIM.add(day);})();
