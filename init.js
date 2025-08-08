const mongoose = require('mongoose');
const Chat = require("./model/chat.js");

main()
.then(()=>{
    console.log("connection successfull");
})
.catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp');

}
let allChats = [
        {
    from: "xperson",
    to: "aperson",
    msg: "hello y ",
    created_at: new Date()
   },    {
    from: "yperson",
    to: "bperson",
    msg: "hello 2 @ ",
    created_at: new Date()
   },    {
    from: "zperson",
    to: "cperson",
    msg: "hello y 3",
    created_at: new Date()
   },    {
    from: "wperson",
    to: "dperson",
    msg: "hello y 4",
    created_at: new Date()
   },    {
    from: "vperson",
    to: "eperson",
    msg: "hello y 5",
    created_at: new Date()
   },
];

Chat.insertMany(allChats);

// chat1.save().then(res => {console.log(res)})
