const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());

const products = [

{
id:1,
name:"Nike Running Shoes",
price:3200,
image:"https://images.unsplash.com/photo-1542291026-7eec264c27ff"
},

{
id:2,
name:"Smart Watch",
price:2500,
image:"https://images.unsplash.com/photo-1516574187841-cb9cc2ca948b"
},

{
id:3,
name:"Travel Backpack",
price:1800,
image:"https://images.unsplash.com/photo-1553062407-98eeb64c6a62"
},

{
id:4,
name:"Wireless Headphones",
price:3500,
image:"https://images.unsplash.com/photo-1518443895914-2bfbf1c8c7b3"
},

{
id:5,
name:"Gaming Mouse",
price:1200,
image:"https://images.unsplash.com/photo-1587202372775-e229f172b9d7"
},

{
id:6,
name:"Mechanical Keyboard",
price:2800,
image:"https://images.unsplash.com/photo-1517336714731-489689fd1ca8"
},

{
id:7,
name:"Laptop Stand",
price:900,
image:"https://images.unsplash.com/photo-1587829741301-dc798b83add3"
},

{
id:8,
name:"Bluetooth Speaker",
price:2100,
image:"https://images.unsplash.com/photo-1585386959984-a4155224a1ad"
},

{
id:9,
name:"Smartphone",
price:18000,
image:"https://images.unsplash.com/photo-1511707171634-5f897ff02aa9"
},

{
id:10,
name:"Tablet",
price:12000,
image:"https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0"
},

{
id:11,
name:"Digital Camera",
price:25000,
image:"https://images.unsplash.com/photo-1519183071298-a2962e402c7b"
},

{
id:12,
name:"Gaming Chair",
price:8500,
image:"https://images.unsplash.com/photo-1598300056393-4aac492f4344"
}

];

app.get("/", (req, res) => {
  res.send("API is running 🚀");
});

app.listen(5000, () => {
console.log("Server running on port 5000");
});