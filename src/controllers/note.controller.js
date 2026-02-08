const prisma = require("../config/prisma");
const noteModel = require("../models/note.model");
const Note=require("../models/note.model")
const noteService=require("../services/note.sql.service")

exports.createNote = async (req, res) => {
  try {
    const note = await noteService.createNote({
      title: req.body.title,
      content: req.body.content,
      tags: req.body.tags,
      userId: req.user.id,
    });

    res.status(201).json(note);
  } catch (err) {
    res.status(500).json({
      error: err.message,
    });
  }
};



exports.getNotes=async (req,res) => {
    const userId=req.user.id;
    const cursor=req.query.cursor
    const {
        page=1,
        limit=10,
        pinned,
        archived,
        search
    }=req.query;
    const notes=await noteService.getNotes({
        userId,
        page:Number(page),
        limit:Number(limit),
        pinned,
        archived,
        search,
        cursor
    });
    res.json({
        data:notes,
        nextCursor:notes.length>0?notes[notes.length-1].updatedAt:null,
    });
}
exports.updateNote=async (req,res) => {
    const {id}=req.params;
    const updateNote=await noteService.updateNote({
        noteId:id,
        userId:req.user.id,
        data:req.body,
    })
    if(!updateNote){
        return res.status(404).json({message:"User not found"});
    }
    res.json(updateNote);
}
exports.deleteNote=async (req,res) => {
    try {
        await noteService.softDeleteNote({
            noteId:req.params.id,
            userId:req.user.id,
        })
        res.json({message:"Note deleted"});
    } catch (err) {
        res.status(404).json({error:err.message})
    }
}
exports.restoreNote=async (req,res) => {
    try {
        await noteService.restoreNote({
            noteId:req.params.id,
            userId:req.user.id,
        })
        res.json({message:"Note restored"})
    } catch (err) {
        res.status(404).json({error:err.message});
    }
}







// PATCH /api/notes/:id
// {
//   "title": "Updated title",
//   "pinned": true
// }