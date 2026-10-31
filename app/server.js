//let axios = require("axios");
let express = require("express");
let app = express();
//change this from localhost to something else later
let port = 3000;
let hostname = "localhost";

//app.use(express.json());
app.use(express.static("public"));

app.listen(port, hostname, () => {
  console.log(`Listening at: http://${hostname}:${port}`);
});
