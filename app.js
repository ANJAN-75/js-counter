let h2=document.querySelector("h2");
let inc=document.querySelector("#inc");
let dec=document.querySelector("#dec");
let val=0;
inc.addEventListener("click",()=>{
    val++;
    h2.innerText=val;
    
})
dec.addEventListener("click",()=>{
    val--;
    val<0 ? val=0 : val
    h2.innerText=val;
})
