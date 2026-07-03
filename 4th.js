// // // // // // // // console.log("raja")
// // // // // // // // let items=[100,380,300,700,400,800];
// // // // // // // // for(let i=0; i<items.length; i++){
// // // // // // // //     let itemsOffer=items[i]/10;
// // // // // // // //     items[i]= items[i]-itemsOffer;
// // // // // // // // }
// // // // // // // // console.log(items)

// // // // // // // let marks=[81,54,67,90,45];
// // // // // // // // marks.Slice (1,3);/
// // // // // // // marks.splice(1);
// // // // // // // // console.log(marks);

// // // // // // // /functions/
// // // // // //  const raja=(x,y)=>{
// // // // // //     s = x+y;
// // // // // //     return s;

// // // // // // };
// // // // // // const result = raja(5,9);
// // // // // // console.log(result);

// // // // // let marks = (a,b) => {
// // // // //     let mul = a*b;
// // // // //     return mul;
// // // // // }
// // // // // let result = marks(5,8);
// // // // // console.log(result);
// // // // // practice set/

// // // // let input = prompt("enter the string");

// // // //   function character(str){
// // // //    let count=0;
// // // //    for(let val of str){
// // // //     if(
// // // //      val ==="a"||
// // // //      val ==="e"||
// // // //      val ==="i"||
// // // //      val ==="o"||
// // // //      val ==="u"
// // // //     ){
      
// // // //    count ++;
// // // //     }
// // // //    }
// // // //        return count;
// // // // }
// // // // let result = character(input);
// // // // console.log(result);
// // // let marks=[1,5,8,9,0];
// // //  marks.forEach((val,idx,arr)=>{
// // //      console.log(val,idx, arr)
// // //  });
// // //  console.log(marks);
// // practice quarstion
// // / let list =[7,7,89,90];
// //     list.forEach(val => {
// //      console.log(val*val);
     
// //  });
// let raja=[4,8,90,67,56];
// let newarray= raja.map((val)=>{
// return val*2;
// });
// newarray.map((val)=>{
//      console.log(val);
// });

/*let evenarr=[2,6,7,9,5,4,3];
let evud= evenarr.filter((val)=>{
     return val % 2 !== 0;
});
console.log(evud)*/
// reduce method /
/*let maninder =[2 , 8,8,9,45];
let output= maninder.reduce((prev,curr)=>{
     return prev*curr ;

});
console.log(output);*/
// practice set1

// let marks=[90,89,56,78,92,94,98,100];
// let result = marks.filter((val)=>{
//      return val>=90;
// });

// console.log(result);

// practice set 2
/*let n= prompt("enter the number");
 let arr=[];
 for(let i=1; i<=n; i++){
     arr.push(i);
 }
 console.log(arr);
//  sum
 let sum = arr.reduce((res, curr)=>{
     return res+curr;
 });
 console.log(sum);

 let product= arr.reduce((res,curr)=>{
     return res*curr;
 });
 console.log(product);*/