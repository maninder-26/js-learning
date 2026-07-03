// const myobj ={
//     name:"maninder",
//     marks:94,
//     printmarks : function(){
//         console.log(marks = this.marks);
//     }
// };

// console.log(`my name = ${myobj.name}`);
// console.log(`my marks = ${myobj.marks}`);
// console.log(myobj.printmarks());

// const myobj1 ={
//     salary: 23,
// };


// myobj1.__proto__ = myobj;

// console.log(myobj1);

// claases in jas

// class hundayiCar{
//     start(){
//         console.log("start");
        
//     }  stop(){
//         console.log("stop");
//           }

//           brand (brand){
//             this.brand= brand;
//           }
// };

// let obj1 = new hundayiCar();

// let creta = new hundayiCar();
// creta.brand = ("i20");
// console.log(creta.brand);


// obj1.brand("fortuner");
// console.log(obj1.brand);
// creta.stop();


// coonstructer in js

// class students{
//     constructor (name , rollno){
        
//         this.name = name;
//         this.rollno = rollno;
//     }
//     marks(){
//         console.log("best marks in the world ");
//     }
// };
// const student1 = new students("maninders" , 45);
// const student2 = new students("rahul" , 45);
// const student3 = new students("aman" , 45);
// const student4 = new students("armaan" , 45);
// student1.marks()
// console.log(student1);
// console.log(student2);
// console.log(student3);
// console.log(student4);

// inheritance
// class person{
//     constructor(){
//         this.homo = "homos pecies"
//     }
//     eat(){
//         console.log("you can eat ");
        
//     }
//         sleep(){
//         console.log("you can sleep ");
        
//     }
//         work(){
//         console.log(" vehla ");
        
//     }
// };
// class enginear extends person{
//     constructor(){
//         super();
//         this.salry = 50000;
//         this.company = "microsoft";
        
//     }
//     work(){
//         console.log("i am not vehla");
        
//     }

// };
// const myobj1= new enginear();
// console.log(myobj1);
// myobj1.sleep();
// myobj1.work();

// practice question 
// class user{
//     constructor(name , email){
//         this.name = name;
//         this.email = email;      
//     }
//     viewdata(){
//         console.log("data is encrypted");      
//     }
// }
// let myobj = new user("maninder" , "raja@gmail.com");
// console.log(myobj);
// myobj.viewdata();

// // 2 q
// class admin extends user{
//     editdata(){
//         console.log("data is edited");  
//     }
// };
// let newobj = new admin("aman" , "aman@gmail.com");
// console.log(newobj);
// newobj.editdata();












