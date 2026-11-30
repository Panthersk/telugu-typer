var VIR='్';
var V={a:['అ',''],aa:['ఆ','ా'],A:['ఆ','ా'],i:['ఇ','ి'],ee:['ఈ','ీ'],ii:['ఈ','ీ'],I:['ఈ','ీ'],u:['ఉ','ు'],oo:['ఊ','ూ'],uu:['ఊ','ూ'],U:['ఊ','ూ'],
Ru:['ఋ','ృ'],e:['ఎ','ె'],E:['ఏ','ే'],ai:['ఐ','ై'],o:['ఒ','ొ'],O:['ఓ','ో'],au:['ఔ','ౌ']};
var C={k:'క',kh:'ఖ',g:'గ',gh:'ఘ','~N':'ఙ',c:'చ',ch:'చ',chh:'ఛ',Ch:'ఛ',j:'జ',jh:'ఝ','~n':'ఞ',T:'ట',Th:'ఠ',D:'డ',Dh:'ఢ',N:'ణ',
t:'త',th:'థ',d:'ద',dh:'ధ',n:'న',p:'ప',ph:'ఫ',f:'ఫ',b:'బ',bh:'భ',m:'మ',y:'య',r:'ర',l:'ల',L:'ళ',v:'వ',w:'వ',sh:'శ',S:'ష',Sh:'ష',s:'స',h:'హ',
ksh:'క్ష',jn:'జ్ఞ',z:'జ',q:'క'};
var SP={M:'ం',H:'ః'};
var MAP={};
Object.keys(V).forEach(function(k){MAP[k]={t:'V',v:V[k]};});
Object.keys(C).forEach(function(k){MAP[k]={t:'C',v:C[k]};});
Object.keys(SP).forEach(function(k){MAP[k]={t:'S',v:SP[k]};});

function tl(s,finalM){
  var out=[],prev=false,mIdx=-1,i=0;
  while(i<s.length){
    var hit=null,len=0,key='';
    for(var L=3;L>=1&&!hit;L--){var k=s.substr(i,L);if(MAP[k]){hit=MAP[k];len=L;key=k;}}
    if(!hit){if(prev){out.push(VIR);prev=false;}out.push(s[i]);i++;continue;}
    if(hit.t==='V'){out.push(prev?hit.v[1]:hit.v[0]);prev=false;}
    else if(hit.t==='C'){
      if(prev)out.push(VIR);
      else if(key==='m')mIdx=out.length;
      out.push(hit.v);prev=true;
    }else{out.push(hit.v);prev=false;}
    i+=len;
  }
  if(prev){
    if(finalM&&mIdx===out.length-1)out[mIdx]='ం';
    else out.push(VIR);
  }
  return out.join('');
}
if(typeof module!=='undefined')module.exports={tl:tl};
