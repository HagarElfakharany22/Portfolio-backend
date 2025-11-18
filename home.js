const express=require('express');
const router=express.Router();
const mongoose= require('mongoose');
const homeSchema=new mongoose.Schema({
    jobTitle:{type:String, required: [true, 'jobtitle is required']},
    // desc:{type:String, required:true},
   qoute:{type:String, required: [true, 'quote is required']},
     
});
const Home = mongoose.model('Home', homeSchema);

router.post('/',async(req,res)=>{
   try{
      console.log(req.body);
      const {jobTitle,qoute}=req.body; 
    const home=await Home.create({jobTitle,qoute});
    res.status(201).json(home);
   }
   catch(error){
    console.log(error, "can't create home db");
    res.status(400).json({ error: error.message }); 
   }
});
router.get('/',async(req, res)=>{
 const home= await Home.find();
 res.status(200).json(home);
});
// router.delete('/:id', async (req, res) => {
//     try {
//         const { id } = req.params;  
//          const deletedHome = await Home.findByIdAndDelete(id);
//          if (!deletedHome) {
//                return res.status(404).json({ message: 'Home entry not found' }); 
//          }
//          res.status(200).json({ message: 'Home entry deleted successfully' });
//     } catch (error) {
//          console.error('Error deleting home entry:', error);
//          res.status(500).json({ message: 'Internal server error' });
//     }
// });
router.put('/', async (req, res) => {
      try { 
           
            const { jobTitle, qoute } = req.body;
            const updatedHome = await Home.findOneAndUpdate( {},{jobTitle,qoute}, { new: true });
            if (!updatedHome) {
                  return res.status(404).json({ message: 'Home entry not found' });
            }
            res.status(200).json(updatedHome);
      }
      catch (error) {
            console.error('Error updating home entry:', error);
            res.status(500).json({ message: 'Internal server error' });
      }
});
router.delete('/', async (req, res) => {
      try {
            const deletedHome = await Home.deleteone();
            if (!deletedHome) {
                  return res.status(404).json({ message: 'Home entry not found' });
            }
            res.status(200).json({ message: 'Home entry deleted successfully' });
      } catch (error) { 
             console.error('Error deleting home entry:', error);  
            res.status(500).json({ message: 'Internal server error' });
      }
});

module.exports = router;