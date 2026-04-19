const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const cookieparser = require("cookie-parser");
const bodyParser = require("body-parser");
require("dotenv").config();

//db-conection
mongoose
  .connect(process.env.Db_url)
  .then(() => console.log("dbconeccted"))
  .catch((err) => console.log("err"));

const app = express();
const port = 5000;

//middlewar
app.use(express.json({ limit: "25mb" }));
app.use(express.urlencoded({ extended: true }));
app.use(cookieparser());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

//Router
const authRoutes = require("./src/Users/User.route");
const productRoutes = require("./src/products/product.route");
const reviewRoute = require("./src/reviews/reviews.router");

app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/reviews", reviewRoute);

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
