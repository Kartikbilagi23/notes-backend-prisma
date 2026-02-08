const prisma=require("../config/prisma")

exports.createNote = async ({ title, content, tags, userId }) => {
  return prisma.note.create({
    data: {
      title,
      content,
      tags,
      user: {
        connect: { id: userId }
      }
    }
});
};
exports.getNotes=async ({userId,page,limit,pinned,archived,search,cursor}) => {
const where={
    userId,
    deleted:false,
};
if(pinned!==undefined){
    where.pinned=pinned==="true";
}
if(archived!==undefined){
    where.archived=archived==="true";
}
if(search){
    where.OR=[
        {title:{contains:search,mode:"insensitive"}},
        {content:{contains:search,mode:"insensitive"}}
    ];
}
return prisma.note.findMany({
    where,
    orderBy:[
        {updatedAt:"desc"},
        {id:"desc"},
    ],
    take:5,
    ...(cursor&&{
        cursor:{id:cursor},
        skip:1,
    })
});
};
exports.updateNote=async ({noteId,userId,data}) => {
    const result=await prisma.note.updateMany({
        where:{
            id:noteId,
            userId:userId,
            deleted:false
        },
        data:data,
    })
    if(result.count==0) return null;
    return prisma.note.findUnique({
        where:{id:noteId},
    })
}

exports.softDeleteNote=async ({noteId,userId}) => {
return prisma.$transaction(async (tx) => {
    const result=await tx.note.updateMany({
        where:{
            id:noteId,userId,
            deleted:false
        },
        data:{
            deleted:true
        }
    })
    if(result.count===0){
        throw new Error("Note not found or not owned")
    }
    await tx.activityLog.create({
        data:{
            action:"NOTE_DELETED",
            noteId,userId,
        }
    })
    return true
})  
}
exports.restoreNote=async ({noteId,userId}) => {
    return prisma.$transaction(async (tx) => {
        const result=await tx.note.updateMany({
            where:{
                id:noteId,userId,
                deleted:true,
            },
            data:{
                deleted:false,
            }
        })
        if(result.count===0){
            throw new Error("Note not found or not owned");
        }
        await tx.activityLog.create({
            data:{
                action:"NOTE_RESTORED",
                noteId,userId
            }
        })
        return true
    })
}




// for rollback..uncomment
// exports.createNote = async ({ title, content, tags, userId }) => {
//   return prisma.$transaction(async (tx) => {
//     const note = await tx.note.create({
//       data: {
//         title,
//         content,
//         tags,
//         userId,
//       },
//     });

//     // 💣 force crash
//     throw new Error("boom");

//     return note;
//   });
// };

