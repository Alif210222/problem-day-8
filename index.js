let count  = 0 ;

const counterFunc = document.getElementById("btn")


counterFunc.addEventListener("click" , () =>{
    count++;
    counterFunc.innerHTML = count;
})
