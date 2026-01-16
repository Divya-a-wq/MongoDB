
const mongoose=require('mongoose');
// const path=require('path')
const Chat=require('./models/chat.js');




main()
.then(()=>console.log("connection successful"))

.catch(err=>console.log(err));

async function main(){
  await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp')
}


let allChats=[
  {
   from:"neha",
  to:"divs",
  msg:"send me th notes",
  created_at:new Date() 
  },
{
  from:"eha",
  to:"ivs",
  msg:"send me theee notes",
  created_at:new Date()
},
{
  from:"ha",
  to:"vs",
  msg:"send me thfqq notes",
  created_at:new Date()
},
]
Chat.insertMany(allChats);
