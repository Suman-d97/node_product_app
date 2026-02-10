const express = require("express");
const cors = require("cors");
const DataBaseConnection = require("./app/config/dbcon");
const app = express();

app.use(cors());
DataBaseConnection();
app.use(express.json());

const productApiRoute = require("./app/routes/productRoutes");
app.use("/api/v1", productApiRoute);

const port = 4006;
app.listen(port, () => {
console.log('server is running', port);
});
