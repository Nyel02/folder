var express = require('express');
var app = require("path");

var app = express();
var port = 8080;

app.use(express.static(path.join(__dirname, "public")));

app.get("/", function(req, res) {
    res.sendFile(path.join(__dirname, "public/index.html"));
})

app.listen(port, function() {
    console.log("Server on" + port);
})