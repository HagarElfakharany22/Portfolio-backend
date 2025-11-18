const express=require('express');
const router=express.Router();
const mongoose= require('mongoose');
const multer = require('multer');
const { route } = require('./skills');
const projectSchema=new mongoose.Schema({
    name:{type:String, required: [true, 'name is required']},
    // desc:{type:String, required:true},
    category:{type:String, required: [true, 'category is required']},
     imgURL: { type: String, required: [true, 'Image URL is required'] },
     Link: { type: String, required: [true, 'Link is required'] }
});
const Project = mongoose.model('Project', projectSchema);

const storage= multer.diskStorage({
    destination:(req,file,cb)=>{
        cb(null,'uploads');
    },
    filename:(req,file,cb)=>{
        cb(null, Date.now() + '-' + file.originalname); 
    }
});
const upload = multer({ storage });
router.post('/',upload.single('img'),async(req,res)=>{
    try {
    const { name, category, Link } = req.body;
    const  imgURL = req.file.filename;

    const project= new Project({
      name,
      category,
      Link,
      imgURL
    });

    await project.save();
    res.status(201).json(project);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});
router.get('/',async(req, res)=>{
 const projects= await Project.find();
 res.status(200).json(projects);
});
router.put('/:id', upload.single('img'),async (req, res) => {
      try { 
            const { id } = req.params; 
            const { name, category ,Link} = req.body;
            let updatedData = { name, category,Link };

            // If a new image is uploaded, update the imgURL
            if (req.file) {
                  updatedData.imgURL = req.file.filename;
            }
            const updatedProject = await Project.findByIdAndUpdate(id, updatedData, { new: true });
            if (!updatedProject) {
                  return res.status(404).json({ message: 'Project entry not found' });
            }   
            res.status(200).json(updatedProject);
      }
      catch (error) {
            console.error('Error updating project entry:', error);
            res.status(500).json({ message: 'Internal server error' });
      }
});
router.delete('/:id', async (req, res) => {
    try {
        const { id } = req.params;    
          const deletedProject = await Project.findByIdAndDelete(id); 
          if (!deletedProject) {
                return res.status(404).json({ message: 'Project entry not found' }); 
          }
          res.status(200).json({ message: 'Project entry deleted successfully' });
    } catch (error) {
          console.error('Error deleting project entry:', error);
          res.status(500).json({ message: 'Internal server error' });
    } 
});
module.exports = router;