
const express = require("express");
const cors = require("cors");
const crypto = require("crypto");
const axios = require("axios");

const app = express();
app.use(cors());
app.use(express.json());

function sha1(input){
    return crypto.createHash("sha1").update(input).digest("hex").toUpperCase();
}

app.post("/scan", async (req,res)=>{
    const { email } = req.body;

    try {
        const hash = sha1(email);
        const prefix = hash.substring(0,5);
        const suffix = hash.substring(5);

        const response = await axios.get(`https://api.pwnedpasswords.com/range/${prefix}`);
        const lines = response.data.split("\n");

        let found = false;
        let count = 0;

        lines.forEach(line=>{
            const [hashSuffix, num] = line.split(":");
            if(hashSuffix === suffix){
                found = true;
                count = parseInt(num);
            }
        });

        let level = "SAFE";
        if(found && count > 1000) level = "HIGH";
        else if(found && count > 100) level = "MEDIUM";
        else if(found) level = "LOW";

        res.json({ found, count, level });

    } catch(err){
        res.json({ error: "API error", details: err.message });
    }
});

app.listen(process.env.PORT || 5000, ()=>console.log("Server running"));
