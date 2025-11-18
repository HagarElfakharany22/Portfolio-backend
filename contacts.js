const express=require('express');
const router=express.Router();
const mongoose= require('mongoose');
const contactsSchema=new mongoose.Schema({
    phone:{type:String, required: [true, 'phone is required']},
    // desc:{type:String, required:true},
   email:{type:String, required: [true, 'email is required']},
     
});
const Contacts = mongoose.model('Contacts', contactsSchema);

router.post('/',async(req,res)=>{
   try{
    const contacts=await Contacts.create(req.body);
    res.status(201).json(contacts);
   }
   catch(error){
    console.log(error, "can't create contacts db");
    res.status(400).json({ error: error.message }); 
   }
});
router.put('/', async (req, res) => {
      try { 
            // const { id } = req.params; 
            const { phone, email } = req.body;
            const updatedContacts = await Contacts.findOneAndUpdate({}, {phone,email}, { new: true });
            if (!updatedContacts) {
                  return res.status(404).json({ message: 'Contacts entry not found' });
            }  
            res.status(200).json(updatedContacts);
      }
      catch (error) {   
            console.error('Error updating contacts entry:', error);  
            res.status(500).json({ message: 'Internal server error' });
      }
});
router.get('/',async(req, res)=>{
 const contacts= await Contacts.find();
 res.status(200).json(contacts);
});
module.exports = router;