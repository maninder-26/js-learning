// // // let h1 = document.querySelector(".one");
// // // console.dir(h1);
// // // h1.textContent;
// // //  practice question
// // /* let append = document.querySelector(".raja");
// // // console.log(append.innerHTML + ` from apna colleg students`);
// // append.innerHTML=  (append.innerHTML + " from apna college students");*/

// // // q 2

// // let divs = document.querySelectorAll(".box");
// // let idx = 0;
// // for (let div of divs) {
// //   div.innerText = `new unique value ${idx}`;
// //   idx++;
// // }
// // let divs = document.querySelector("div");
// // console.log(divs.setAttribute("class" , "rajaClass"));

// // console.log(document.querySelector("div").getAttribute("class"));

// // let p = document.createElement("p");
// // p.innerText = "maninder" ;
// // let div = document.querySelector("p");
// // div.remove();
// // 1

// // q 1
// // let btn = document.createElement("button");
// // btn.innerText = "clickme";
// // btn.style.background ="red";
// // btn.style.color= "white";

// // let fix = document.querySelector("body");
// // fix.after(btn);


// // q2

// let para = document.querySelector("p");
// para.classList.remove("newpara");
let div = document.querySelector("div");
// div.onclick = (e) =>{
//     console.log(`raja`)
//     let raja = 45;
//     raja++;
//     console.log(raja);
//     console.log(e);
//     console.log(e.type);
//     console.log(e.target);
//     console.log(e.clientX , e.clientY)

// }

// div.addEventListener("mouseover", (evt)=>{
//     console.log("raja");
//     console.log(evt)
//     console.log(evt.type)
//     console.log(evt.target)
//     console.log(evt.clientX , evt.clientY)
// })
//  function raja () {
//     console.log("pink")

//  }
// div.addEventListener("mouseover" , raja);
// div.removeEventListener("mouseover" , raja);
let modebtn = document.querySelector("button");
let body = document.querySelector("body");

 let currentMode = "light";
modebtn.addEventListener("click" , () =>{
    if( currentMode === "light"){
        currentMode = "dark";
        body.classList.add("dark"); 
        body.classList.remove("light"); 
    }
    else{
        currentMode = "light";
             body.classList.add("light"); 
        body.classList.remove("dark"); 
    }
     console.log(currentMode);
})



