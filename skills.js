const express=require('express');
const router=express.Router();
const mongoose= require('mongoose');
const multer = require('multer');
const skillSchema=new mongoose.Schema({
    name:{type:String, required: [true, 'name is required']},
    // desc:{type:String, required:true},
   // skills:{type:[String],default:[]},
   imgURL: { type: String, required: [true, 'Image URL is required'] },
     
});
const Skills = mongoose.model('Skills', skillSchema);
const storage= multer.diskStorage({
    destination:(req,file,cb)=>{
        cb(null,'uploads');   
      }, 
      filename:(req,file,cb)=>{
        cb(null, Date.now() + '-' + file.originalname); 
      }     
});
const upload = multer({ storage });
router.post('/',upload.single('skillimg'),async(req,res)=>{
    try {
    const { name} = req.body;
    const  imgURL = req.file.filename;
      const skill= new Skills({
      name,
      imgURL
    });
    await  skill.save();
    res.status(201).json( skill);
  } catch (err) {
    res.status(400).json({ error: err.message });
    
  }   
});
router.put('/:id',upload.single('skillimg'),async(req,res)=>{
   try{
      const {id}=req.params;
      const { name} = req.body;
      let updatedData={ name};
      if(req.file){
        updatedData.imgURL=req.file.filename;
      }     
      const updatedSkill=await Skills.findByIdAndUpdate(id,updatedData,{new:true});
      if(!updatedSkill){
        return res.status(404).json({message:'Skill entry not found'});
      }  
      res.status(200).json(updatedSkill);
      }
      catch(error){
         console.error('Error updating skill entry:',error);
         res.status(500).json({message:'Internal server error'});
      }
});
router.delete('/:id', async (req, res) => {
      try {
            const { id } = req.params;
            const deletedSkill = await Skills.findByIdAndDelete(id);
            if (!deletedSkill) {
                  return res.status(404).json({ message: 'Skill entry not found' });
            }
            res.status(200).json({ message: 'Skill entry deleted successfully' });
      } catch (error) {
            console.error('Error deleting skill entry:', error);
            res.status(500).json({ message: 'Internal server error' });
      }  
});
router.get('/',async(req, res)=>{
 const skills= await Skills.find();
 res.status(200).json(skills);
});
module.exports = router;