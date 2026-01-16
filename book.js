const mongoose=require('mongoose');
// let url="https://localhost:8080/users";
main()
.then(()=>{
console.log("connected successfull");
})
.catch((err)=>console.log(err))

// mongoose.connect('mongodb://127.0.0.1:27017/test');
async function main(){
  await mongoose.connect('mongodb://127.0.0.1:27017/amazon');
}
const bookSchema=new mongoose.Schema({
  title:{
    type:String,
    required:true,
    maxLength:10
  },
  author:{
    type:String
  },
  price:{
    type:Number,
    min:[1,"price is too low for selling"]
  },
  discount:{
    type:Number,
    default:0,
  },
  category:{
    type:String,
    enum:["fiction","non-fiction"],
  },
  genre:

[String]
});
const Book=mongoose.model("Book",bookSchema)

// let book1=new Book({
//    title:"Maths",
//   author:"XYZ",
//   price:500,
// });
// book1
// .save()
// .then((res)=>{
//   console.log(res);
// })
// .catch((err)=>{
//   console.log(err);
// });



// let book1=new Book({
//    title:"Maths",
//   // author:"XYZ",
//   price:500,
// });
// book1
// .save()
// .then((res)=>{
//   console.log(res);
// })
// .catch((err)=>{
//   console.log(err);
// });



// let book1=new Book({
//    title:"eng",
//   // author:"XYZ",
//   price:"299",
// });
// book1
// .save()
// .then((res)=>{
//   console.log(res);
// })
// .catch((err)=>{
//   console.log(err);
// });




// let book1=new Book({
//    title:"gone girl",
//   // author:"XYZ",
//   price:"499",
// });
// book1
// .save()
// .then((res)=>{
//   console.log(res);
// })
// .catch((err)=>{
//   console.log(err);
// });




// let book1=new Book({
//    title:"gone girl abcderfghhh",
//   // author:"XYZ",
//   price:"499",
// });
// book1
// .save()
// .then((res)=>{
//   console.log(res);
// })
// .catch((err)=>{
//   console.log(err);
// });

// let book1=new Book({
//    title:"gone girl",
//   // author:"XYZ",
//   price:"-1",
// });
// book1
// .save()
// .then((res)=>{
//   console.log(res);
// })
// .catch((err)=>{
//   console.log(err);
// });




// let book1=new Book({
//    title:"gone girl",
//   // author:"XYZ",
//   price:"89",
//   category:"fiction",
// });
// book1
// .save()
// .then((res)=>{
//   console.log(res);
// })
// .catch((err)=>{
//   console.log(err);
// });





// let book1=new Book({
//    title:"gone girl",
//   // author:"XYZ",
//   price:"89",
//   category:"fiction",
//   genre:["thriller","mystery"],
// });
// book1
// .save()
// .then((res)=>{
//   console.log(res);
// })
// .catch((err)=>{
//   console.log(err);
// });

Book.findByIdAndUpdate("694d09fa246fb349be4cea1f",{price:-500},{runValidators:true}).then(res=>{
  console.log(res);
})
.catch((err)=>{
  console.log(err.errors.price.properties.message);
})
