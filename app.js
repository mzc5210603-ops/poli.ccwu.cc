/* TYPECRAFT */
(function(){
'use strict';
var $=function(s){return document.querySelector(s)};
var align='left';
function update(){
  var out=$('#output');
  out.textContent=$('#input').value;
  out.style.fontFamily=$('#font').value;
  out.style.fontSize=$('#size').value+'px';
  out.style.letterSpacing=$('#space').value+'px';
  out.style.lineHeight=(parseInt($('#line').value)/10);
  out.style.color=$('#color').value;
  out.style.textAlign=align;
  $('#sizeVal').textContent=$('#size').value;
  $('#spaceVal').textContent=$('#space').value;
  $('#lineVal').textContent=(parseInt($('#line').value)/10).toFixed(1);
}
['#input','#font','#size','#space','#line','#color'].forEach(function(id){$(id).addEventListener('input',update)});
document.querySelectorAll('.aligns button').forEach(function(b){
  b.addEventListener('click',function(){
    document.querySelectorAll('.aligns button').forEach(function(x){x.classList.remove('active')});
    b.classList.add('active');align=b.getAttribute('data-a');update();
  });
});
$('#clearText').addEventListener('click',function(){$('#input').value='';update()});
function copy(t,btn){var o=btn.textContent;var done=function(){btn.textContent='已复制';setTimeout(function(){btn.textContent=o},1200)};if(navigator.clipboard)navigator.clipboard.writeText(t).then(done,function(){fb(t,done)});else fb(t,done)}
function fb(t,cb){var ta=document.createElement('textarea');ta.value=t;ta.style.position='fixed';ta.style.opacity='0';document.body.appendChild(ta);ta.select();try{document.execCommand('copy');cb()}catch(e){}document.body.removeChild(ta)}
$('#copyText').addEventListener('click',function(){copy($('#input').value,this)});
$('#copyCss').addEventListener('click',function(){
  var css='font-family: '+$('#font').value+';\nfont-size: '+$('#size').value+'px;\nletter-spacing: '+$('#space').value+'px;\nline-height: '+(parseInt($('#line').value)/10)+';\ncolor: '+$('#color').value+';\ntext-align: '+align+';';
  copy(css,this);
});
$('#saveImg').addEventListener('click',function(){
  var text=$('#input').value||' ',size=parseInt($('#size').value);
  var c=document.createElement('canvas'),ctx=c.getContext('2d');
  var lines=text.split('\n');ctx.font=size+'px '+$('#font').value;
  var w=Math.max.apply(null,lines.map(function(l){return ctx.measureText(l).width}))+60;
  var h=lines.length*size*1.4+60;
  c.width=w;c.height=h;ctx.fillStyle='#fff';ctx.fillRect(0,0,w,h);
  ctx.font=size+'px '+$('#font').value;ctx.fillStyle=$('#color').value;ctx.textAlign=align;
  var x=align==='left'?30:align==='right'?w-30:w/2;
  lines.forEach(function(l,i){ctx.fillText(l,x,size*1.2+i*size*1.4)});
  var a=document.createElement('a');a.download='typecraft.png';a.href=c.toDataURL();a.click();
});
update();
})();
