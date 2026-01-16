<<<<<<< HEAD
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
=======
const express=require('express');
const app=express();
const mongoose=require('mongoose');
const path=require('path')
const Chat=require('./models/chat.js');
const methodOverride=require('method-override');

app.set("views",path.join(__dirname,"views"));
app.set("view engine","ejs")
app.use(express.static(path.join(__dirname,"public")));
app.use(express.urlencoded({extended:true}));
app.use(methodOverride('_method'));

main()
.then(()=>console.log("connection successful"))

.catch(err=>console.log(err));


async function main(){
  await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp')
}
//Index route
app.get("/chats",async(req,res)=>{
  let chats=await Chat.find();
  // console.log(chats);
  res.render("index.ejs",{chats});
});

//new route
app.get("/chats/new",(req,res)=>{
  res.render("new.ejs");
});

//create route

app.post("/chats",(req,res)=>{
  let{from,to,msg}=req.body;
  let newChat=new Chat({
    from:from,
    to:to,
    msg:msg,
    created_at:new Date()
  });
  newChat.save().then(res=>{console.log("chats was saved")})
  .catch(err=>{console.log(err)});
  res.redirect("/chats");
});
//edit route
app.get("/chats/:id/edit",async(req,res)=>{
  let {id}=req.params;
let chat= await Chat.findById(id)
  res.render("edit.ejs",{chat});
});
//update route
app.put("/chats/:id",async(req,res)=>{
  let {id}= req.params;
  let {msg:newMsg}=req.body;
  let updatedChat=await Chat.findByIdAndUpdate(
    id,
    {msg:newMsg},
    {runValidators:true,new:true}
  );
  console.log(updatedChat);
  res.redirect("/chats")

});
//destroy route
app.delete("/chats/:id",async(req,res)=>{
  let {id}=req.params;
  let chatToBeDeleted=await Chat.findByIdAndDelete(id);
  console.log(chatToBeDeleted);
  res.redirect("/chats");
})

app.get("/",(req,res)=>{
  res.send("working");
});

let chat1=new Chat({
  from:"neha",
  to:"divs",
  msg:"send me th notes",
  created_at:new Date()
});
chat1.save().then((res)=>{
  console.log(res);
});
app.listen(8080,()=>{
  console.log("listening to port 8080")
});
>>>>>>> b22e2eb (initial commit)
