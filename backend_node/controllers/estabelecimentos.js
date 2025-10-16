import { db } from "../db.js";
import crypto from "crypto";

const algoritmo = "aes-256-cbc";
const senha = "senha_super_secreta";
const key = crypto.scryptSync(senha, "quemtemplaca", 32);

function encrypt(text) {
  const iv = crypto.randomBytes(16);
  const cipher = crypto.createCipheriv(algoritmo, key, iv);
  const encrypted = Buffer.concat([cipher.update(text, "utf8"), cipher.final()]);
  return iv.toString("hex") + ":" + encrypted.toString("hex");
}

function decrypt(text) {
  const [ivHex, encryptedHex] = text.split(":");
  const iv = Buffer.from(ivHex, "hex");
  const encryptedText = Buffer.from(encryptedHex, "hex");
  const decipher = crypto.createDecipheriv(algoritmo, key, iv);
  const decrypted = Buffer.concat([decipher.update(encryptedText), decipher.final()]);
  return decrypted.toString("utf8");
}

export const getEstabelecimentos = (_, res) => {
  const q = "SELECT * FROM estabelecimentos ORDER BY nome";
  db.query(q, (err, data) => {
    if (err) return res.json(err);
    const decryptedData = data.map(item => ({
      id: item.id,
      nome: decrypt(item.nome),
      endereco: decrypt(item.endereco),
      reputacao: item.reputacao,
      status: item.status
    }));
    return res.status(200).json(decryptedData);
  });
};

export const addEstabelecimento = (req, res) => {
  const q = "INSERT INTO estabelecimentos (`nome`, `endereco`, `reputacao`, `status`) VALUES (?)";
  const values = [
    encrypt(req.body.nome),
    encrypt(req.body.endereco),
    req.body.reputacao,
    req.body.status,
  ];
  db.query(q, [values], (err) => {
    if (err) return res.json(err);
    return res.status(200).json("Estabelecimento criado com sucesso");
  });
};

export const updateEstabelecimento = (req, res) => {
  const q = "UPDATE estabelecimentos SET `nome` = ?, `endereco` = ?, `reputacao` = ?, `status` = ? WHERE `id` = ?";
  const values = [
    encrypt(req.body.nome),
    encrypt(req.body.endereco),
    req.body.reputacao,
    req.body.status,
  ];
  db.query(q, [...values, req.params.id], (err) => {
    if (err) return res.json(err);
    return res.status(200).json("Estabelecimento atualizado com sucesso");
  });
};

export const deleteEstabelecimento = (req, res) => {
  const q = "DELETE FROM estabelecimentos WHERE `id` = ?";
  db.query(q, [req.params.id], (err) => {
    if (err) return res.json(err);
    return res.status(200).json("Estabelecimento deletado com sucesso");
  });
};
