const express=require('express');
const cors=require('cors');
const users=require("../model/user");
const router=express.Router();
router.use(cors());
router.use(express.json());

router.get('/users',async(req,res)=>{
    const data=await users.find();
    res.json(data);
})  

router.post('/users',async(req,res)=>{
    const user=new users(req.body);
    const data=await users.create(user);
    res.json(data,"successfully saved");
})
router.put('/users/:id', async (req, res) => {
  try {
    const updatedUser = await users.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,         
        runValidators: true 
      }
    );

    if (!updatedUser) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json(updatedUser);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
const mongoose = require('mongoose');

router.delete('/users/:id', async (req, res) => {
  try {
    const id = req.params.id;


    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid ID" });
    }

    const deleted = await users.findByIdAndDelete(id);

    if (!deleted) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json({ message: "Deleted successfully" });

  } catch (err) {
    console.error("DELETE ERROR:", err.message); 
    res.status(500).json({ error: err.message });
  }
});

module.exports=router;


