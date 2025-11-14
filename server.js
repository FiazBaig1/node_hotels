
// +++++++++++++++++++++++++++ Method of fuction++++++++++++++++++++++++++++++++++++++++++++++++++
// function add(a,b){
//     return a+b;
// }

// var add = function(a,b){
//     return a+b;
// }


// var add = (a,b)=> { return a+b}

// var add = (a,b) => a+b;
// var result = add(1,3)
// console.log(result)


// (function(){
//     console.log('My name is Ali');
// })();





// +++++++++++++++++++++++++++ Method of callback fuction++++++++++++++++++++++++++++++++++++++++++++++++++

// function callback(){
//     console.log("Addion working successfully")
// }

// const add = function(a,b,callback){
//     var result = a+b;
//     console.log(result)
//     callback();
// }
// add(2,3,callback)


// const add = function(a,b,callback){
//     var result = a+b;
//     console.log(result)
//     callback();
// }
// // add(2,3, function(){
// //     console.log("addition is completed")
// // })

// add(3,4 ,()=> console.log("addiontion succesfully"));


// ++++++++++++++++++ os and fs working+++++++++++++++++++++++++++++++++++++++

// var fs = require('fs')
// var os = require('os')

// var user = os.userInfo();
// console.log(user.username)

// fs.appendFile('greeting.txt', 'Hi ' + user.username + '\n', ()=>{
//     console.log('file is create');
// });

// console.log(os)

// +++++++++++++++++++++ files system export++++++++++++++++++++++++++

// var notes = require('./note');
// var _ = require('lodash');
// console.log("server file is availabe")
// var age = notes.age
// var addNumber = notes.addNumber
// console.log(age)
// console.log(addNumber(2,3))


// +++++++++++++++++++++ use of lodash +++++++++++++++++++++++++++++++++++++++

// var data = ["person","person",1,1,2,2, 'name','age','2']
// var filter = _.uniq(data)
// console.log(filter)



// +++++++++++++++++++++ server side use of JSON++++++++++++++++++++++++++++++++++


// const jsonString = '{"name": "John", "age": 30, "city": "New York"}';
// const jsonObject = JSON.parse(jsonString); // Convert JSON string to object
// console.log(jsonObject.age); // Output: John

// const objectToConvert = { name: "Alice", age: 25 };
// const json = JSON.stringify(objectToConvert); // Convert object to JSON string
// console.log(json);



// ++++++++++++++++++++++++++++++ create and uusing express server +++++++++++++++++++++++++++++++



const express = require('express');
const app = express();
const db = require('./db');

const bodyParser = require('body-parser');
app.use(bodyParser.json());  // req.body
 






app.get('/', (req, res) => {
  res.send('Welcome to our hotel.')
});



// app.post('/person', async (req, res) => {
//   try {
//     const data = req.body;

//     const newPerson = new Person(data);

//     const response = await newPerson.save();
//     console.log('Data saved');
    
//     res.status(201).json(response);
//   } 
//   catch (err) {
//     console.error(err);

//     // If duplicate email error occurs
//     if (err.code === 11000) {
//       return res.status(400).json({ error: "Email already exists" });
//     }

//     res.status(500).json({ error: 'Internal server error' });
//   }
// });











// Get the itemMenu in database

// app.get('/MenuItem', async(req,res)=>{
//     try{
//       const data = await MenuItem.find();
//       console.log('Data fatched');
//       res.status(200).json(data);
//     }catch(err){
//         console.log(err);
//         res.status(500).json({error: 'Internal Error'})
//     }
// });



// Post the itemMenu in database
// app.post('/MenuItem', async (req, res) => {

//       try {

//         const data = req.body // Assuming the request body contains the menuitem data
        

//         // Create a new menuitem document using the Mongoose model
//          const MenuItem = new MenuItem(data);

//            // save new person to the database
//           const response = await MenuItem.save();
//           console.log('data saved');
//           res.status(201).json(response);
//       } 
//       catch (err) {
//         console.log(err);
//         res.status(500).json({error: 'Internal server error'});
//       }
// });






    // const data = req.body // Assuming the request body contains the person data

    // // Create a new person document using the Mongoose model
    // const newPerson = new Person(data);
    // // newPerson.name = data.name;
    // // newPerson.age = data.age;
    // // newPerson.mobile = data.mobile;
    // // newPerson.email = data.email;
    // // newPerson.address = data.address;

    // // save new person to the database
    // newPerson.save((error, savedPerson) =>{
    //   if(error){
    //      console.log('Error person saving',error);
    //      res.status(500).json({error:'Internal server error'})
    //   }else{
    //     console.log("Data is saved successfully")
    //     res.status(200).json(savedPerson)
    //   }
    
    // })       => this works for understanding callback fuction is not used in post method we use try catch method this good in industry level


// app.get('/chinken', (req, res) => {
//   res.send('Sure Sir, I would love to serve chinken ')
// });

// app.get('/idli', (req, res) => {
//     var customizer_idli = {
//         name : 'ravi idli',
//         size : '10cm daimeter',
//         is_sambhar: true
//     }
//     res.send(customizer_idli)
    
// });

// app.post('/items', (req, res) => {
  
//     res.send('Data add successfully');
    
// });


// import routs files
const personRoutes = require('./routes/personRoutes');
const menuItemRoutes = require('./routes/menuItemRoutes');

// use routes
app.use('/person', personRoutes)
app.use('/menu', menuItemRoutes)
app.listen(3000, ()=>{
    console.log("server is live on 3000")
})