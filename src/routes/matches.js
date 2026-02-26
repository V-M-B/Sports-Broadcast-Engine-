import {Router} from 'express';

export const matchesRouter = Router();

matchRouter.get('/',(req,res)=>{
   res.status(200).json({message:"Matches routes"})

})

matchRouter.post('/',(req,res)=>{
   const parsed = createMatchSchema.safeParse(req.body);
  
   if(!parsed.success){
    return res.status(400).json({error: parsed.error.errors})
   }
   try{

   }
   catch(error){
      res.status(500).json({error:'Failed to create match'})
   }

})