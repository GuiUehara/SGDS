CREATE DATABASE IF NOT EXISTS quemtemplaca;
USE quemtemplaca;

CREATE TABLE IF NOT EXISTS estabelecimentos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nome VARCHAR(255) NOT NULL,
  endereco VARCHAR(255) NOT NULL,
  reputacao INT NOT NULL,
  status VARCHAR(10) NOT NULL
);

ALTER USER 'root'@'localhost' IDENTIFIED WITH mysql_native_password BY 'senha';
FLUSH PRIVILEGES;

SELECT * FROM estabelecimentos;