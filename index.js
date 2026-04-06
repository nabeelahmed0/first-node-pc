// const fs = require("fs");

// const textOuput = fs.readFileSync("./text.txt", "utf-8");
// console.log(textOuput);

// const http = require("http");
// const url = require("url");
// const server = http.createServer((req, res) => {
// const routes = req.url;
//   console.log(routes);
// res.end("this is your server telling is your are good ");

//   if (routes == "/biryani") {
//     res.end("this is your biryani");
//   } else if (routes == "/karahi") {
//     res.end("this is our beef karahi");
//   } else if (routes == "/paya") {
//     res.end("sorry paya is available only on sunday");
//   } else if (routes == "/") {
//     res.end("jigar kya khoga");
//   } else {
//     res.writeHead(404, {
//       "content-type": "text/html",
//     });
//     res.end(
//       "<img src =https://www.hostinger.com/tutorials/wp-content/uploads/sites/2/2024/10/google-chrome-404-1024x441.png '' />",
//     );
//   }

// res.end("shop is open");
// });

// server.listen(5500, () => {
//   console.log("serveris runnig");
// });

// const express = require("express");
// const app = express();
// const port = 6000;

// app.get("/", (req, res) => {
//   res.send("server is running");
// });

// app.listen(port, () => {
//   console.log("your server is ready to go");
// });

const express = require("express");
const app = express();
const port = 3500;
// app.use(express.json());

// app.get("/", (req, res) => {
//   res.send("your web is live");
// });
// app.get("/api/user", (req, res) => {
//   res.status(200).json({
//     status: true,
//     data: [
//       { username: "nabeel", rollno: 123 },
//       { username: "azhar", rollno: 345 },
//       { username: "uzair", rollno: 456 },
//     ],
//   });
// });

// app.post("/api/user", (req, res) => {
//   console.log(req.body);

//   res.json({
//     status: true,
//     message: "your data is reciveed",
//   });
// });

// app.put("/api/user", (req, res) => {
//   res.json({
//     status: true,
//     message: "all user update succesfully",
//   });
// });

// app.patch("/api/user", (req, res) => {
//   res.json({
//     status: true,
//     message: "single user updated succesfully",
//   });
// });

// app.delete("/api/user", (req, res) => {
//   res.json({
//     status: true,
//     message: "all date Deleted",
//   });
// });
// const user = [];
// app.use(express.json());
// let user = [];
// app.get("/user", (req, res) => {
//   res.json({
//     status: true,
//     mesaage: "user addes succesfuly",
//     data: user,
//   });
// });

// app.get("/user/:username", (req, res) => {
//   console.log(req.params);
//   const { username } = req.params;

//   res.json({
//     status: true,
//     message: "single user finded",
//     data: user.filter((user) => {
//       return user.username == username;
//     }),
//   });
// });
// app.post("/user", (req, res) => {
//   const data = req.body;
//   console.log(data);
//   user.push(data);

//   res.json({
//     status: true,
//     message: "all user addes succesfully",
//     availableData: data,
//   });
// });

// app.put("/user/:username", (req, res) => {
//   const { username } = req.params;
//   const data = req.body;
//   user = user.map((user) => {
//     if (user.username == username) {
//       user = data;
//       return user;
//     }
//     return user;
//   });
//   res.json({
//     status: true,
//     message: "user updates succesfully",
//     data: user,
//   });
// });

// app.delete("/user/:username", (req, res) => {
//   const { username } = req.params;
//   user = user.filter((user) => {
//     return user.username != username;
//   });
//   res.json({
//     status :true,
//     mesaage : 'user deleted'
//   })
// });
app.listen(port, () => {
  console.log("server is ready for listenig");
});
