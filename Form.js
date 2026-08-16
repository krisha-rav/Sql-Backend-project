const express = require("express")
const bodyParser = require("body-parser")
const cors = require("cors");
const bcrypt = require("bcrypt");

const connection = require("./Connection");

const app = express();
app.use(cors());
app.use(bodyParser.json());

app.post("/form", (req, res, next)=> {
    const {first_name, last_name, email, password, contact} = req.body;
    const sql = "INSERT into form (first_name, last_name, email, password, contact) VALUES (?, ?, ?, ?, ?)";

    connection.query(sql, [first_name, last_name, email, password, contact], (err, result) => {
        if(err){
            return res.status(500).json(err)
        }
        res.json({message: "Form data created Succesfully"});
    
    })
});

app.get("/form", (req, res) =>{
    const sql = "SELECT * from form";

    connection.query(sql ,(err, result)=> {
        if(err){
            return res.status(404).json(err);

        }else{
           res.json(result);
        }
       
    })
});

    app.put("/form/:id", (req, res) => {
        const { first_name, last_name, email, password, contact } = req.body;
        const id = req.params.id;
    
        const sql = `
            UPDATE form
            SET first_name=?, last_name=?, email=?, password=?, contact=?
            WHERE id=?
        `;
    
        connection.query(
            sql,
            [first_name, last_name, email, password, contact, id],
            (err, result) => {
                if (err) {
                    return res.status(500).json(err);
                }
    
                res.json({
                    message: "Form updated successfully",
                    affectedRows: result.affectedRows,
                });
            }
        );
    });


    app.delete("/form/:id", (req, res) => {
        const id = req.params.id;
    
        const sql = "DELETE FROM form WHERE id = ?";
    
        connection.query(sql, [id], (err, result) => {
            if (err) {
                return res.status(500).json(err);
            }
    
            if (result.affectedRows === 0) {
                return res.status(404).json({
                    message: "Record not found"
                });
            }
    
            res.status(200).json({
                message: "Form deleted successfully"
            });
        });
    });

app.listen(4500, () => {
    console.log("Server running on port 4500");
});
