const express=require("express")
const router=express.Router();
const auth=require("../middlewares/auth.middleware")
const notecontroller=require("../controllers/note.controller");

router.post("/",auth,notecontroller.createNote)
router.get("/",auth,notecontroller.getNotes)
router.patch('/:id',auth,notecontroller.updateNote)
router.delete("/:id",auth,notecontroller.deleteNote);
router.patch("/:id",notecontroller.updateNote);
router.patch("/:id/restore",auth,notecontroller.restoreNote);

module.exports=router;
