var express =require("express");
var bodyparser =require("body-parser");
const path = require("path");
var user_routes = require("./Router/user");
var admin_routes = require("./Router/admin");
var upload = require("express-fileupload");
var url = require("url");
var session = require("express-session");

require("./connection");




var app = express();
app.use(upload());
app.use(bodyparser.urlencoded({extended:true}));
app.use(express.json());

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));


app.use(express.static("public/"));

app.use("/", user_routes);
app.use("/admin",admin_routes);

app.get("/",function(req,res){
    res.render("user/index.ejs")
})

app.use(express.urlencoded({ extended: true }));
app.use(express.json());




app.listen(1000);