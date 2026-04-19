
function plusminus(id, btn){
    let item = document.getElementById(id)


     if(item.style.display === "none"){
        item.style.display = "block"
        btn.innerText = "-"
    }else{
        item.style.display = "none"
        btn.innerText = "+"
    }
}