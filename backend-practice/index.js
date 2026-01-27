const express = require("express");
const app = express();


app.use(express.json());

const healthRoute = require("./routes/health");
app.use("/api", healthRoute);


app.get("/",(req,res) =>{
	res.send("Backend is running ");
});

const PORT = 3000;

app.listen(PORT, ()=> {
console.log(`Server is running on the ${PORT}`);
});
