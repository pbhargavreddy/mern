import express from "express";
import notesRoutes from "./routes/notesRouter.js"


const app = express();


app.use('/notes',notesRoutes);


app.listen(5001,()=>{
    console.log("Server running at : https://locolhost/5001")
});
