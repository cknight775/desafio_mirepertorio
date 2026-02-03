const express = require("express");
const fs = require("fs");

const app = express();
const PORT = 3000;

app.use(express.json());

const ARCHIVO = "repertorio.json";

const leerRepertorio = () => {
  try {
    const data = fs.readFileSync(ARCHIVO, "utf8");
    return JSON.parse(data);
  } catch (e) {
    fs.writeFileSync(ARCHIVO, "[]");
    return [];
  }
};

const guardarRepertorio = (repertorio) => {
  fs.writeFileSync(ARCHIVO, JSON.stringify(repertorio));
};

app.get("/", (req, res) => {
  res.sendFile(__dirname + "/index.html");
});

app.get("/canciones", (req, res) => {
  const repertorio = leerRepertorio();
  res.json(repertorio);
});

app.post("/canciones", (req, res) => {
  const repertorio = leerRepertorio();
  const cancion = req.body;
  repertorio.push(cancion);
  guardarRepertorio(repertorio);
  res.json(repertorio);
});

app.put("/canciones/:id", (req, res) => {
  const id = req.params.id;
  let repertorio = leerRepertorio();
  repertorio = repertorio.map((c) => {
    if (String(c.id) === String(id)) {
      return req.body;
    }
    return c;
  });
  guardarRepertorio(repertorio);
  res.json(repertorio);
});

app.delete("/canciones/:id", (req, res) => {
  const id = req.params.id;
  let repertorio = leerRepertorio();
  repertorio = repertorio.filter((c) => String(c.id) !== String(id));
  guardarRepertorio(repertorio);
  res.json(repertorio);
});

app.listen(PORT, () => console.log("Servidor encendido en puerto " + PORT));
