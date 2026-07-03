// function raja(){
    
// setTimeout(()=>{
//     console.log("maninder");
//  } ,
//   4000);

//  };
//  raja();
//  raja();

// callback

// function sum(a , b ){
//     console.log(a +b  );
// }
// function actualSum (a,b , sum ){
//     sum(a, b);
    
// }
// actualSum(1,2 , (a, b) => {
//     console.log(a+b);
    

// // });
// // promises
// function getdata(dataid ){
//     return new Promise((resolve , reject)=>{
//     setTimeout(()=>{
//         console.log("data" , dataid);
//         reject("network error please wait");
//         // resolve("200")
//     }, 5000);
// });
// }
// console.log("getting data......")

// getdata(1)
// .then((res)=>{
//     console.log("succesful", res);
//     return getdata(2);
// }).then((res)=>{
//     console.log("succesful", res);

//      return getdata(3)
// }).then((res)=>{
//     console.log("succesful", res);

//     return getdata(4)
// }).then((res)=>{
//     console.log("succesful", res);

//     return getdata(5)
// })
//   .then((res)=>{
//         console.log("data is fecthed",  res);
        
//     })
//     .catch((err)=>{
//         console.log("error:" , err);
        

//     });


// async await

// function getdata(dataid ){
//     return new Promise((resolve , reject)=>{
//     setTimeout(()=>{
//         console.log("data" , dataid);
//         // reject("network error please wait");
//         resolve("200")
//     }, 5000);
// })
// }
// async function getAllData() {
//     console.log("getting data 1");
    
//     let res = await getdata(1);
//         console.log("ok" , res);
//     await getdata(2);
//         console.log("getting data 3");
//      await getdata(3); 
//          console.log("getting data 4");
//       await getdata(4);
//           console.log("getting data 5");
//        await getdata(5);
//            console.log("data is getted");
// }
//  getAllData();

// fetch api
// const url = "https://dummyjson.com/products";
// const getIdea= async()=>{
//     console.log("getting data");
//     let response = await fetch(url)
//     let data = await response.json();
//     console.log(data);
    
    

// };
// // getIdea();
// async function fnc() {
//     try{
//         let data = await fetch("https://dummyjson.com/products");
//         let res = await data.json();
//         console.log(res.products);
//         res.products.forEach(val => {
//             console.log(val);
//             let div = document.createElement("div");
//             let h1 = document.createElement("h1");
//             let p = document.createElement("p");
//             let img = document.createElement("img");

//             p.textContent = val.title
//             img.src = val.images[0]
//             h1.textContent = val.category

//           div.classList.add("box");
//           let cont = document.querySelector(".container");
//           cont.append(div);
//           div.append(p) 
//           div.append(img) 
//           div.append(h1) 
            
//         });
        

//     }
//     catch(err){
//         console.log(err);
        
//     }
    
// }
// fnc();

async function foodi() {
    try{
        let data = await fetch('https://dummyjson.com/recipes')
        let res = await data.json();
        console.log(res.recipes);
        res.recipes.forEach(val => {
            console.log(val);
            let div = document.createElement("div")
            let p = document.createElement("p")
            let h2 = document.createElement("h2")
            let img = document.createElement("img")

            h2.textContent = val.name
            p.textContent = val.instructions[2];
            img.src = val.image;
            
            div.classList.add("box")
            let cont = document.querySelector(".container")
            div.append(p)
            div.append(img)
            div.append(h2)
            cont.append(div);
            
        });
        
    }
    catch(error){
        console.log(error);
        
        
    }
    
}
foodi()

 






