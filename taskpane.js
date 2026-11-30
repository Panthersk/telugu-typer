var ed=document.getElementById('ed'),modeBtn=document.getElementById('mode'),insBtn=document.getElementById('ins'),
    auto=document.getElementById('auto'),fm=document.getElementById('finalM'),fontChk=document.getElementById('font'),
    statusEl=document.getElementById('status');
var te=true,buf='',start=0,inWord=false,queue=Promise.resolve();
var DEFAULT_MSG='Ctrl+Space switches between తెలుగు and English.';

function say(m,keep){statusEl.textContent=m;if(!keep)setTimeout(function(){statusEl.textContent=DEFAULT_MSG;},4000);}

Office.onReady(function(info){
  inWord=info.host===Office.HostType.Word;
  if(!inWord)say('Not running inside Word. Text will stay in the box so you can copy it.',true);
  ed.focus();
});

function setMode(on){te=on;buf='';modeBtn.textContent=on?'తెలుగు':'English';modeBtn.classList.toggle('on',on);ed.focus();}
modeBtn.onclick=function(){setMode(!te);};

function insertIntoDoc(text){
  if(!text)return;
  queue=queue.then(function(){
    if(!inWord){say('Open this pane inside Word to insert.');return;}
    return Word.run(function(ctx){
      var r=ctx.document.getSelection().insertText(text,'End');
      if(fontChk.checked)r.font.name='Nirmala UI';
      r.select('End');
      return ctx.sync();
    }).catch(function(e){say('Insert failed: '+e.message);});
  }).then(function(){ed.focus();});
}

function flush(){var t=ed.value;ed.value='';buf='';insertIntoDoc(t);}
insBtn.onclick=flush;

ed.addEventListener('input',function(e){
  var pos=ed.selectionStart,t=e.inputType;
  if(te&&t==='insertText'&&e.data&&/^[A-Za-z~]$/.test(e.data)){
    if(!buf)start=pos-1;
    buf+=e.data;
    ed.setRangeText(tl(buf,fm.checked),start,pos,'end');
  }else if(te&&t==='deleteContentBackward'&&buf&&pos>=start){
    buf=buf.slice(0,-1);
    ed.setRangeText(tl(buf,fm.checked),start,pos,'end');
  }else{
    buf='';
    var delim=t==='insertLineBreak'||t==='insertParagraph'||(t==='insertText'&&e.data&&/^[\s.,;:!?'"()\-–—…]$/.test(e.data));
    if(auto.checked&&delim)flush();
  }
});
ed.addEventListener('click',function(){buf='';});
ed.addEventListener('keydown',function(e){
  if(e.ctrlKey&&e.code==='Space'){e.preventDefault();setMode(!te);return;}
  if(e.ctrlKey&&e.key==='Enter'){e.preventDefault();flush();return;}
  if(/^(Arrow|Home|End|Page)/.test(e.key)||e.ctrlKey||e.metaKey)buf='';
});

function chip(k,v){return '<span class="chip">'+k+'<b>'+v+'</b></span>';}
document.getElementById('vch').innerHTML=['a','aa','i','ee','u','oo','Ru','e','E','ai','o','O','au'].map(function(k){return chip(k,V[k][0]);}).join('')+chip('M','ం')+chip('H','ః');
document.getElementById('cch').innerHTML=Object.keys(C).filter(function(k){return ['A','c','f','w','z','q','Ch'].indexOf(k)<0;}).map(function(k){return chip(k,C[k]);}).join('');
