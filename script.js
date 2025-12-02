document.getElementById("photo").addEventListener("mouseover",imagepos1)
document.getElementById("photo").addEventListener("mouseout",imagepos2)
document.getElementById("photo").addEventListener("click",alertfunc)
function imagepos1(){
    x=document.getElementById("photo")
    x.style.scale="3";
}
function imagepos2(){
    document.getElementById("photo").style.scale="1";
}
function alertfunc(){
    alert("You clicked me!");
}