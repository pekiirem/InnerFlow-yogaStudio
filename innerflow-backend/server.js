
const express = require("express");
const { Pool } = require("pg");
const bcrypt = require("bcrypt");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

// POSTGRES BAĞLANTI (BURASI)
const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "innerflow",
  password: "1773",
  port: 5432
});
// REGISTER
app.post("/register", async (req, res) => {

    const { fullname, email, password } = req.body;
  
    try {
  
      const hashedPassword = await bcrypt.hash(password, 10);
  
      await pool.query(
        "INSERT INTO users (fullname, email, password) VALUES ($1, $2, $3)",
        [fullname, email, hashedPassword]
      );
  
      res.send("Kayıt başarılı");
  
    } catch (err) {
  
      console.log(err);
      res.status(500).send("Hata oluştu");
  
    }
  
  });
  
  
  // LOGIN
  app.post("/login", async (req, res) => {
  
    const { email, password } = req.body;
  
    try {
  
      const result = await pool.query(
        "SELECT * FROM users WHERE email = $1",
        [email]
      );
  
      if(result.rows.length === 0){
        return res.status(401).send("Kullanıcı bulunamadı");
      }
  
      const user = result.rows[0];
  
      const match = await bcrypt.compare(password, user.password);
  
      if(!match){
        return res.status(401).send("Şifre yanlış");
      }
  
      res.send("Giriş başarılı");
  
    } catch(err){
  
      console.log(err);
      res.status(500).send("Hata oluştu");
  
    }
  
  });
  
  
  // SERVER
  app.listen(3000, () => {
    console.log("Server çalışıyor");
  });