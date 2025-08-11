const express = require("express");
const PORT = 3500;
const expbs = require("express-handlebars");

const app = express();

const hbs = expbs.create({
    helpers: {
        calculate: (value) => {
            return Math.round(value * 100);
        }
    }
})
app.engine("handlebars", hbs.engine);
app.set("view engine", "handlebars");

app.get("/", (req, res) => {
    res.render("index", {title: 'Home Page', companyName: "jaytech", heading:"Innovation That Drives Tomorrow", description:"We specialize in creating powerful, scalable technology solutions that help businesses thrive in the digital age. Let us bring your ideas to life with precision and innovation."});
})

app.get("/about", (req, res) => {
    res.render("about", {title: 'About Page', people:["James", "Mumo", "Abdi", "Kumar"], users:[{username:"John", email:"doejohn@gmail.com"}, {username: "Jane", email: "doejane@gmail.com"}]});
})

app.listen(PORT, () => {console.log(`Server running on port ${PORT}!`);});