import express from "express";
import notesRoutes from "./routes/notesRoutes.js";
import { connectDB } from "./config/db.js";
import dotenv from "dotenv";
import rateLimiter from "./middleware/rateLimiter.js ";
import cors from "cors"
import path from "path";


dotenv.config();

const app = express();
const PORT = process.env.PORT || 5002
const __dirname = path.resolve();


//middleware
if (process.env.NODE_ENV !== "production") {
  app.use(
    cors({
      origin: "http://localhost:5173",
    })
  );
}//it should be before ratelimiter as cors is reponsible for the use of api done by localhost so it has to be call first for api to work

//middleware
app.use(express.json()) //this middleware will allow the json bodies: req.body for {title,content}

app.use(rateLimiter)//add no of attempts that can be done to post get put and delete request

//our simple middleware that sees a respone or request and do a console.log for every req
// app.use((req,res,next)=>{
//   console.log(`Request Method is ${req.method} \nRequest URL is ${req.url}`)
//   next()
// })

app.use("/api/notes", notesRoutes);
// app.use("/api/products",notesRoutes)
// app.use("/api/posts",notesRoutes)
// app.use("/api/payments",notesRoutes)
// app.use("/api/emails",notesRoutes)

if (process.env.NODE_ENV === "production") {
  app.use(express.static(path.join(__dirname, "../Frontend/dist")));

  app.get("*", (req, res) => {
    res.sendFile(path.join(__dirname, "../Frontend", "dist", "index.html"));
  });
}

connectDB().then(()=>{
  app.listen(PORT, () => {
    console.log("Server Started on PORT:", PORT);
  });
})
