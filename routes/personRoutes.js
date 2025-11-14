const express = require('express');
const router = express.Router();
const Person = require('./../models/person');

// Get the Person to datbase
router.get('/', async(req,res)=>{
    try{
      const data = await Person.find();
      console.log('Data fatched');
      res.status(200).json(data);
    }catch(err){
        console.log(err);
        res.status(500).json({error: 'Internal Error'})
    }
});

// Post the person database
router.post('/', async (req, res) => {

      try {

        const data = req.body // Assuming the request body contains the person data
        

        // Create a new person document using the Mongoose model
         const newPerson = new Person(data);

           // save new person to the database
          const response = await newPerson.save();
          console.log('data saved');
          res.status(201).json(response);
      } 
      catch (err) {
        console.log(err);
        res.status(500).json({error: 'Internal server error'});
      }
});


// Fetch the data for the work

router.get('/:workType' , async(req, res) =>{

    try{
      const workType = req.params.workType;
      if(workType == 'chef' || workType == 'manager' || workType == 'waiter' ){
          const response = await Person.find({work: workType});
          console.log('response fetched')
          res.status(200).json(response)

      }else
        {
          res.status(404).json({error : 'Invaild work type'})
      }

    } catch{
         console.log(err);
         res.status(500).json({ error: 'Internal server error' });
    } 
});

//update the value using put method
router.put('/:id', async (req, res)=>{
    try{
        const personId = req.params.id // Extract the id from the URL parameter
        const updatedPersonData = req.body; // updated data for the person

        const response =  await Person.findByIdAndUpdate(personId, updatedPersonData,{
                new: true, // Return the update document
                runValidators: true  // Run Mongoose validors
        });
         
         if(!response){
      return res.status(404).json({ error: 'Person not found' });
    }
               console.log('data updated')
               res.status(200).json(response)       
    }catch(err){
         console.log(err);
         res.status(500).json({ error: 'Internal server error' });
    }
});

// Delete the item
router.delete('/:id', async (req, res) => {
  try {
    const personId = req.params.id;

    // Correct delete method
    const response = await Person.findByIdAndDelete(personId);

    // Check if the ID existed
    if (!response) {
      return res.status(404).json({ error: 'Person not found' });
    }

    console.log('Data deleted');
    res.status(200).json({ message: 'Person deleted successfully' });

  } catch (err) {
    console.log(err);
    res.status(500).json({ error: 'Internal server error' });
  }
});


module.exports = router;