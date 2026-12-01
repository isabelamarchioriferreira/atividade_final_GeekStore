-- Criar o banco de dados
CREATE DATABASE IF NOT EXISTS db_geekstore;
USE db_geekstore;

-- Criar a tabela de produtos
CREATE TABLE IF NOT EXISTS produtos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    categoria VARCHAR(50) NOT NULL,
    descricao TEXT NOT NULL,
    marca VARCHAR(100) NOT NULL,
    preco DECIMAL(10,2) NOT NULL,
    quantidade INT NOT NULL,
    imagem_url TEXT NOT NULL,
    data_lancamento DATE,
    condicao VARCHAR(10) NOT NULL,
    destaque BOOLEAN DEFAULT FALSE,
    data_cadastro TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Produtos iniciais
INSERT INTO produtos
(nome, categoria, descricao, marca, preco, quantidade, imagem_url, data_lancamento, condicao, destaque)
VALUES

(
'Action Figure Homem de Ferro',
'Action Figure',
'Boneco articulado do Homem de Ferro.',
'Hasbro',
249.90,
10,
'img/homemferro_action.jpg',
'2024-01-10',
'Novo',
TRUE
),

(
'Action Figure Capitão América',
'Action Figure',
'Boneco articulado do Capitão América.',
'Hasbro',
239.90,
8,
'img/capitao_action.jpg',
'2024-02-15',
'Novo',
FALSE
),


(
'Funko Pop Homem-Aranha',
'Funko Pop',
'Funko Pop do Homem-Aranha.',
'Funko',
129.90,
15,
'img/homemaranha_funko.jpg',
'2023-10-05',
'Novo',
TRUE
),

(
'Funko Pop Deadpool',
'Funko Pop',
'Funko Pop do Deadpool.',
'Funko',
139.90,
12,
'img/deadpool_funko.jpg',
'2024-01-18',
'Novo',
FALSE
),


(
'Camiseta Hulk',
'Camiseta',
'Camiseta temática do Hulk.',
'Marvel',
89.90,
20,
'img/hulk_camiseta.jpg',
'2024-03-12',
'Novo',
FALSE
),

(
'Camiseta Thor',
'Camiseta',
'Camiseta temática do Thor.',
'Marvel',
94.90,
18,
'img/thor_camiseta.jpg',
'2024-02-28',
'Novo',
FALSE
),


(
'Caneca Homem de Ferro',
'Caneca',
'Caneca personalizada do Homem de Ferro.',
'Zona Criativa',
59.90,
25,
'img/homemferro_caneca.jpg',
'2024-04-01',
'Novo',
FALSE
),

(
'Caneca Groot',
'Caneca',
'Caneca temática do Groot.',
'Zona Criativa',
54.90,
20,
'img/groot_caneca.jpg',
'2024-03-20',
'Novo',
FALSE
),


(
'HQ Guerra Civil',
'HQ',
'História em quadrinhos Guerra Civil.',
'Panini',
49.90,
30,
'img/guerra_civil_hq.jpg',
'2023-08-15',
'Novo',
TRUE
),

(
'HQ Infinito',
'HQ',
'História em quadrinhos Infinito.',
'Panini',
54.90,
25,
'img/infinito_hq.jpg',
'2023-11-22',
'Novo',
FALSE
),


(
'Mochila Homem-Aranha',
'Mochila',
'Mochila escolar do Homem-Aranha.',
'Sestini',
179.90,
10,
'img/homemaranha_mochila.jpg',
'2024-01-30',
'Novo',
TRUE
),

(
'Mochila Vingadores',
'Mochila',
'Mochila temática dos Vingadores.',
'Sestini',
189.90,
8,
'img/vingadores_mochila.jpg',
'2024-02-08',
'Novo',
FALSE
);