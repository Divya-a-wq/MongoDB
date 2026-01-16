const mongoose=require('mongoose');
// let url="https://localhost:8080/users";
main()
.then(()=>{
console.log("connected successfull");
})
.catch((err)=>console.log(err))

// mongoose.connect('mongodb://127.0.0.1:27017/test');
async function main(){
  await mongoose.connect('mongodb://127.0.0.1:27017/test');
}
const userSchema=new mongoose.Schema({
  name:String,
  email:String,
  age:Number,
});
const User=mongoose.model("User",userSchema);
// const Employee=mongoose.model("Employee",userSchema);
// const user1=new User({
//   name:"John",
//   email:"john@gmail.com",
// });
// const user3=new User({
//   name:"Johnne",
//   email:"johnne@gmail.com",
// })
// user1.save();
// user3
// .save()
// .then((res)=>{
//   console.log(res)
// })
// .catch((err)=>{
// console.log(err);
// });
// User.insertMany([
//   {name:"alan",email:"alan@gmail.com",age:23},
//   {name:"peter",email:"peter@gmail.com",age:25},
//   {name:"bruce",email:"bruce@gmail.com",age:26},

// ]).then((res)=>{
//   console.log(res);
// });
// User.find({age:{$gt:25}}).then((res)=>{
//   console.log(res[0].name);

// })
// .catch((err)=>{
//   console.log(err);
// });
// User.findOne({_id:'694ce37d675cfe47452b562c'})
//.then((res)=>{
//   console.log(res);
// });
// User.find({age:{$gt:25}}).then((res)=>{
//   console.log(res[0].name);

// })
// .catch((err)=>{
//   console.log(err);
// });
// User.findById('694ce37d675cfe47452b562c')
// .then((res)=>{
//   console.log(res);
// })


// .catch((err)=>{
//   console.log(err);
// });
// User.updateOne({name:"bruce"},{age:49})
// .then((res)=>{
//   console.log(res);
// })


// .catch((err)=>{
//   console.log(err);
// });
// User.updateMany({age:{$gt:25}},{age:55})
// .then((res)=>{
//   console.log(res);
// })


// .catch((err)=>{
//   console.log(err);
// });


// User.findOneAndUpdate({name:"bruce"},{age:42},{new:true})
// .then((res)=>{
//   console.log(res);
// })


// .catch((err)=>{
//   console.log(err);
// });





// User.deleteOne({name:"bruce"})
// .then((res)=>{
//   console.log(res);
// })


// .catch((err)=>{
//   console.log(err);
// });








// User.deleteMany({age:23})
// .then((res)=>{
//   console.log(res);
// })
// .catch((err)=>{
//   console.log(err);
// });
 

// User.findOneAndDelete({age:25})
// .then((res)=>{
//   console.log(res);
// })
// .catch((err)=>{
//   console.log(err);
// });


User.findByIdAndDelete('694ce223d6686a582f15336c')
.then((res)=>{
  console.log(res);
})
.catch((err)=>{
  console.log(err);
});
