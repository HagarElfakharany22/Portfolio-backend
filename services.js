const express=require('express');
const router=express.Router();
const mongoose= require('mongoose');
const multer = require('multer');
const servicesSchema=new mongoose.Schema({
    name:{type:String, required: [true, 'name is required']},
     desc:{type:String, required:true},
    // category:{type:String, required: [true, 'category is required']},
     imgURL: { type: String, required: [true, 'Image URL is required'] }
});
const Services = mongoose.model('Services', servicesSchema);

const storage= multer.diskStorage({
    destination:(req,file,cb)=>{
        cb(null,'uploads');
    },
    filename:(req,file,cb)=>{
        cb(null, Date.now() + '-' + file.originalname); 
    }
});
const upload = multer({ storage });
router.post('/',upload.single('serviceimg'),async(req,res)=>{
    try {
    const { name, desc} = req.body;
    const  imgURL = req.file.filename;

    const service= new Services({
      name,
      desc,
      imgURL
    });

    await  service.save();
    res.status(201).json( service);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});
router.get('/',async(req, res)=>{
 const  service= await Services.find();
 res.status(200).json(service);
});
router.put('/:id',upload.single('serviceimg'),async(req,res)=>{
  try{
    const {id}=req.params;
    const { name, desc} = req.body;
    let updatedData={ name, desc};
    if(req.file){
      updatedData.imgURL=req.file.filename;
    }
    const updatedService=await Services.findByIdAndUpdate(id,updatedData,{new:true});
    if(!updatedService){
      return res.status(404).json({message:'Service entry not found'});
    }
    res.status(200).json(updatedService);
  }
  catch(error){
    console.error('Error updating service entry:',error);
    res.status(500).json({message:'Internal server error'});
  }
});
router.delete('/:id', async (req, res) => {
    try {
        const { id } = req.params;    
          const deletedService = await Services.findByIdAndDelete(id);
          if (!deletedService) {
                return res.status(404).json({ message: 'Service entry not found' }); 
          } 
          res.status(200).json({ message: 'Service entry deleted successfully' });
    } catch (error) {
         console.error('Error deleting service entry:', error);
         res.status(500).json({ message: 'Internal server error' });
    }
});
module.exports = router;