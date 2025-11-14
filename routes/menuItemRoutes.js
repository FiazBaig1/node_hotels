const express = require('express');
const router = express.Router();
const MenuItem = require('./../models/MenuItem');
const { model } = require('mongoose');


// Get the itemMenu in database
router.get('/', async (req, res) => {
  try {
    const data = await MenuItem.find(); // Fetch data from the MenuItem collection
    console.log('Data fetched');        // It's better to use "fetched" instead of "fatched" 
    res.status(200).json(data);         // Respond with the data
  } catch (err) {
    console.log(err);                   // Log the error for debugging
    res.status(500).json({ error: 'Internal Error' }); // Respond with a 500 error
  }
});


// Post the itemMenu in database
router.post('/', async (req, res) => {
  try {
    const data = req.body;

    // Create a new menu item document
    const newMenuItem = new MenuItem(data);

    // Save it to the database
    const response = await newMenuItem.save();
    console.log('Data saved');
    res.status(201).json(response);
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// router.post('/:taste', async (req, res) => {
//   try {
//     const data = req.body;

//     // Allowed taste values
//     const validTastes = ['Sweet', 'Sour', 'Bitter', 'Spicy'];

//     // Validate taste
//     if (!validTastes.includes(data.taste?.toLowerCase())) {
//       return res.status(400).json({ error: 'Invalid taste type' });
//     }

//     // Create new menu item
//     const newMenuItem = new MenuItem(data);

//     // Save to database
//     const response = await newMenuItem.save();
//     console.log('Data saved');

//     res.status(201).json(response);

//   } catch (err) {
//     console.log(err);
//     res.status(500).json({ error: 'Internal server error' });
//   }
// });
// Get menu items by taste
router.get('/:taste', async (req, res) => {
  try {
    const tasteParam = req.params.taste.toLowerCase();
    const validTastes = ['sweet', 'sour', 'spicy', 'bitter'];

    if (!validTastes.includes(tasteParam)) {
      return res.status(400).json({ error: 'Invalid taste type' });
    }

    const items = await MenuItem.find({ taste: new RegExp(`^${tasteParam}$`, 'i') });

    if (!items.length) {
      return res.status(404).json({ error: 'No menu items found for this taste' });
    }

    console.log('Data fetched');
    res.status(200).json(items);

  } catch (err) {
    console.log(err);
    res.status(500).json({ error: 'Internal server error' });
  }
});


// PUT method - update menu items by taste
router.put('/:taste', async (req, res) => {
  try {
    const tasteParam = req.params.taste.toLowerCase();
    const validTastes = ['sweet', 'sour', 'spicy', 'bitter'];

    if (!validTastes.includes(tasteParam)) {
      return res.status(400).json({ error: 'Invalid taste type' });
    }

    const updatedData = req.body;

    const response = await MenuItem.updateMany(
      { taste: new RegExp(`^${tasteParam}$`, 'i') },
      { $set: updatedData },
      { runValidators: true }
    );

    if (response.matchedCount === 0) {
      return res.status(404).json({ error: 'No menu items found for this taste' });
    }

    console.log('Menu items updated');
    res.status(200).json({ message: 'Menu items updated successfully', response });

  } catch (err) {
    console.log(err);
    res.status(500).json({ error: 'Internal server error' });
  }
});


// DELETE method - delete menu items by taste
router.delete('/:taste', async (req, res) => {
  try {
    const tasteParam = req.params.taste.toLowerCase();
    const validTastes = ['sweet', 'sour', 'spicy', 'bitter'];

    if (!validTastes.includes(tasteParam)) {
      return res.status(400).json({ error: 'Invalid taste type' });
    }

    const response = await MenuItem.deleteMany({ taste: new RegExp(`^${tasteParam}$`, 'i') });

    if (response.deletedCount === 0) {
      return res.status(404).json({ error: 'No menu items found for this taste' });
    }

    console.log('Menu items deleted');
    res.status(200).json({ message: 'Menu items deleted successfully', response });

  } catch (err) {
    console.log(err);
    res.status(500).json({ error: 'Internal server error' });
  }
});




module.exports = router;
