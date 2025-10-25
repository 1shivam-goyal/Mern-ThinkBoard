// export const getAllNote =(req,res)=>{
//     // send the notes
//      res.status(200).send("you just fetch the notes")
// }
import Note from "../models/Note.js"

export async function getAllNote(req,res){
     try {
          const notes = await Note.find().sort({createdAt : 1})//Newest First(-1 for desending order of adding)
          res.status(200).json(notes)
     } catch (error) {
          console.log("error in getting getAllNote",error)
          // res.status(500).sent("error in getting getAllNote")
          res.status(500).json({message:"internal server "})
     }
}

export async function getNoteById(req,res){
     try {
          const note = await Note.findById(req.params.id)
          if(!note) return res.status(404).json({message:"Note not found"})
     
          res.status(200).json(note)
     } catch (error) {
          console.log("error in getting getNoteById",error)
          res.status(500).json({message:"internal server "})
     }
}

export async function createANote(req,res){
     try {
     const {title,content} = req.body 
     const note = new Note({title,content})

     await note.save()
     // res.status(201).json({meessage:"Note Created Succesfully"})
     res.status(201).json(note)
     // console.log(title,content)         
     } catch (error) {
           console.log("error in Creating A Note",error)
          res.status(500).json({message:"internal server "})
     }
}


export async function updateANote(req,res){
     try {
          const {title,content} = req.body 
          const updatedNote = await Note.findByIdAndUpdate(req.params.id,{title,content},{new:true,})
          if(!updatedNote) return res.status(404).json({message:"Note not found"})

          res.status(200).json(updatedNote)
          // res.status(200).json({message:"Note update sucessfully!"})
     } catch (error) {
          console.log("error in Updating A Note",error)
          res.status(500).json({message:"internal server "})
     }
}

export async function deleteANote(req,res){
try {
          const deleteNote = await Note.findByIdAndDelete(req.params.id)
          if(!deleteNote) return res.status(404).json({message:"Note not found"})
          // res.status(200).json(deleteNote)
          res.status(200).json({message:"Note Deleted sucessfully!"})
     } catch (error) {
          console.log("error in Delete A Note",error)
          res.status(500).json({message:"internal server "})
     }
}
