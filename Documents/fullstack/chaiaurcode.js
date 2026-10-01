const insert=document.getElementById("insert");

window.addEventListener("keydown",function(event){
   insert.innerHTML=`
      <div class="color">
         ${event.key===" "?"Space":event.key}
      </div>`;
});
