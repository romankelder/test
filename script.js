(function(){"use strict";
var categories=["Skin","Height","Muscles","Zygos","Jaw","Eye Area","Hair","Teeth","Facial Harmony","Posture","Grooming","Style","HHH","LLL","DDD","SSS","Methods","BBB"];
var home=document.getElementById("home-view"),detail=document.getElementById("category-view"),title=document.getElementById("category-title"),area=document.getElementById("pdf-area");
function slug(s){return s.toLowerCase().replace(/ /g,"-");}
function render(){var key=location.hash.slice(1),item=categories.find(function(c){return slug(c)===key;});if(!item){home.hidden=false;detail.hidden=true;return;}home.hidden=true;detail.hidden=false;title.textContent=item.toUpperCase();var file="pdfs/"+slug(item)+".pdf";area.innerHTML="<p>CHECKING FOR PDF...</p>";fetch(file,{method:"HEAD"}).then(function(r){if(r.ok){area.innerHTML='<a class="download" href="'+file+'" download>DOWNLOAD PDF</a><iframe title="'+item+' PDF" src="'+file+'"></iframe>';}else{area.innerHTML="<p>NO PDF UPLOADED YET.</p><span>PDF FILE WILL APPEAR HERE WHEN ADDED.</span>";}}).catch(function(){area.innerHTML="<p>NO PDF UPLOADED YET.</p><span>PDF FILE WILL APPEAR HERE WHEN ADDED.</span>";});}
document.getElementById("back-link").addEventListener("click",function(e){e.preventDefault();location.hash="";});
document.getElementById("home-link").addEventListener("click",function(e){e.preventDefault();location.hash="";});
window.addEventListener("hashchange",render);render();
}());