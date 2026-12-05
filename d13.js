(function(){window.WD=window.WD||{days:{}};
var F='Thornfield_Adv_Three_Way_Match',HD=["INV_ID","PO_NO","PO_QTY","PO_PRICE","GR_QTY","INV_QTY","INV_PRICE","STATUS"],AL=['l','l','r','r','r','r','r','l'],FB=[{id:'bt-flt',label:'Filter'},{id:'bt-clr',label:'Clear'}];
var day={screens:{
 p0:{kind:'web:notes',app:'Excel: sheet PARAMETERS',when:F+'.xlsx',heading:'The tolerances for this control',static:[['Price tolerance','0.05 (5 percent)'],['Quantity tolerance','0'],['What the control does','SAP compares the purchase order, the goods receipt and the invoice. If they disagree beyond the tolerance, the invoice is blocked for payment.']]},
 a1:{kind:'xl:sheet',file:F,tab:'Home',btns:[],cols:HD,rows:[["IV1000","PO06220","22","288.91","22","22","288.91","Paid"],["IV1001","PO07298","31","55.99","27","27","55.99","Blocked"],["IV1002","PO00151","39","363.55","39","39","390.66","Blocked"],["IV1003","PO09059","53","346.38","53","53","346.38","Paid"],["IV1004","PO09117","34","179.39","34","34","179.39","Paid"],["IV1005","PO08206","87","59","87","87","59","Blocked"],["IV1006","PO08279","59","258.78","59","59","258.78","Paid"],["IV1007","PO08992","55","298.61","16","16","298.61","Paid"],["IV1008","PO06071","94","390.16","94","94","428.97","Paid"],["IV1009","PO06449","67","369.06","67","67","369.06","Blocked"],["IV1010","PO03804","87","93.47","87","87","93.47","Blocked"],["IV1011","PO00094","56","261.75","56","56","268.67","Blocked"]],align:AL,sheet:'MATCH',stat:'Ready',active:'A1'},
 a2:{kind:'xl:sheet',file:F,tab:'Home',btns:[],cols:HD,rows:[["IV1000","PO06220","22","288.91","22","22","288.91","Paid"],["IV1001","PO07298","31","55.99","27","27","55.99","Blocked"],["IV1002","PO00151","39","363.55","39","39","390.66","Blocked"],["IV1003","PO09059","53","346.38","53","53","346.38","Paid"],["IV1004","PO09117","34","179.39","34","34","179.39","Paid"],["IV1005","PO08206","87","59","87","87","59","Blocked"],["IV1006","PO08279","59","258.78","59","59","258.78","Paid"],["IV1007","PO08992","55","298.61","16","16","298.61","Paid"],["IV1008","PO06071","94","390.16","94","94","428.97","Paid"],["IV1009","PO06449","67","369.06","67","67","369.06","Blocked"],["IV1010","PO03804","87","93.47","87","87","93.47","Blocked"],["IV1011","PO00094","56","261.75","56","56","268.67","Blocked"]],align:AL,sheet:'MATCH',stat:'Count: 201',active:'A1'},
 b1:{kind:'xl:sheet',file:F,tab:'Data',btns:FB,cols:HD,rows:[["IV1000","PO06220","22","288.91","22","22","288.91","Paid"],["IV1001","PO07298","31","55.99","27","27","55.99","Blocked"],["IV1002","PO00151","39","363.55","39","39","390.66","Blocked"],["IV1003","PO09059","53","346.38","53","53","346.38","Paid"],["IV1004","PO09117","34","179.39","34","34","179.39","Paid"],["IV1005","PO08206","87","59","87","87","59","Blocked"],["IV1006","PO08279","59","258.78","59","59","258.78","Paid"],["IV1007","PO08992","55","298.61","16","16","298.61","Paid"],["IV1008","PO06071","94","390.16","94","94","428.97","Paid"],["IV1009","PO06449","67","369.06","67","67","369.06","Blocked"],["IV1010","PO03804","87","93.47","87","87","93.47","Blocked"],["IV1011","PO00094","56","261.75","56","56","268.67","Blocked"]],align:AL,sheet:'MATCH',stat:'Ready',active:'E1'},
 b2:{kind:'xl:sheet',file:F,tab:'Data',btns:FB,cols:HD,rows:[["IV1046","PO07319","27","156.47","","27","161.69","Blocked"],["IV1060","PO04666","29","268.90","","29","273.69","Paid"],["IV1101","PO06842","57","179.24","","57","179.24","Paid"],["IV1138","PO09405","39","304.56","","39","309.90","Paid"]],rn:[48,62,103,140],align:AL,sheet:'MATCH',stat:'4 of 200 records found',active:'E1'},
 c2:{kind:'xl:sheet',file:F,tab:'Data',btns:FB,cols:HD,rows:[["IV1060","PO04666","29","268.90","","29","273.69","Paid"],["IV1101","PO06842","57","179.24","","57","179.24","Paid"],["IV1138","PO09405","39","304.56","","39","309.90","Paid"]],rn:[62,103,140],align:AL,bad:["E62","E103","E140","H62","H103","H140"],sheet:'MATCH',stat:'3 of 200 records found',active:'H1'},
 w1:{kind:'web:notes',app:'Workpaper',when:'Your notes',heading:'Three-way match: invoices with no goods receipt',static:[['Population','200 invoices in MATCH'],['No goods receipt','4 invoices have a blank GR_QTY']],areas:[{id:'n1',label:'Paid without a goods receipt',h:70}]}
},
pops:{
 p1:{title:'Filter: GR_QTY',lines:['(Select All): cleared','(Blanks): ticked'],buttons:[{id:'ok',label:'OK'},{id:'cn',label:'Cancel'}]},
 p2:{title:'Filter: STATUS',lines:['GR_QTY stays on (Blanks)','STATUS: Paid only'],buttons:[{id:'ok2',label:'OK'},{id:'cn2',label:'Cancel'}]}
},
steps:[
{title:'Read the tolerances and count the invoices',do:'Open your copy of <b>'+F+'.xlsx</b>. Read PARAMETERS, then the MATCH columns, and count the invoices. (Task 1)',why:'The three-way match is an automated control. You test it by checking whether its result, paid or blocked, agrees with the rule on every invoice.',acts:[
 {go:'p0',say:'Unit A three point one. Open the Thornfield three way match file, and read the parameters first.'},
 {hl:['s0','s1'],say:'The price tolerance is five percent. The quantity tolerance is zero, so quantities must agree exactly.'},
 {hl:['s2'],say:'The control compares three documents: the purchase order, the goods receipt and the invoice. If they disagree beyond the tolerance, the invoice should be blocked.'},
 {go:'a1',hl:['col-C','col-D'],say:'On the match sheet, each row is one invoice. First what was ordered: the P O quantity and price.'},
 {hl:['col-E'],say:'Then what was received: the goods receipt quantity.'},
 {hl:['col-F','col-G','col-H'],say:'Then what was billed, and the status: paid or blocked.'},
 {go:'a2',hl:['col-A'],cur:'col-A',say:'The count of column A is two hundred and one, so there are two hundred invoices. That is the answer to task one.'}]},
{title:'Find invoices with no goods receipt',do:'Filter <b>GR_QTY</b> to (Blanks) and read the count. (Task 2)',why:'A blank goods receipt means the company was billed for something it has no record of receiving.',acts:[
 {go:'b1',hl:['rib-Data'],cur:'rib-Data',say:'Go to the Data tab and turn on the filter.'},
 {click:'E1',then:{popup:'p1'},say:'Open the filter on the goods receipt quantity.'},
 {hl:['pl1'],cur:'pl1',say:'Clear Select All, and tick Blanks only.'},
 {click:'ok',then:{go:'b2'},say:'Press O K.'},
 {hl:['stat'],say:'Four of two hundred invoices have no goods receipt. That is the answer to task two.'},
 {hl:['col-H'],say:'Now read the status column on these four. With nothing received, the match cannot pass, so every one of them should be blocked.'}]},
{title:'Find the ones that were paid anyway',do:'Keep the GR_QTY filter. Filter <b>STATUS</b> to Paid. (Task 3)',why:'This is where an automated control is shown to have failed: the rule said block, and the system paid.',acts:[
 {go:'b2',click:'H1',then:{popup:'p2'},say:'Keep the blank filter, and filter status to paid.'},
 {click:'ok2',then:{go:'c2'},say:'Press O K.'},
 {hl:['stat'],say:'Three of the four were paid. That is the answer to task three.'},
 {hl:["E62","E103","E140","H62","H103","H140"],say:'No goods receipt, and status paid. The control should have blocked each of these.'},
 {hl:['col-A'],say:'For an automated control, three failures are not a sample result. They mean the configuration, or a manual release, let them through. Ask which.'},
 {go:'w1',type:{f:'n1',s:'3 invoices paid with no goods receipt: IV1060, IV1101, IV1138. Ask whether the block was released manually, and by whom.'},say:'Write the three invoice numbers down, and what you will ask.'}]}
]};
day.n=13;day.shown=3;day.title="Three-way match and tolerances";window.WD.days[13]=day;if(window.SIM)window.SIM.add(day);})();
