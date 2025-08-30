create database if not exists cadastroNode
DEFAULT CHARACTER SET utf8mb4
DEFAULT COLLATE utf8mb4_unicode_ci;

use cadastroNode;

create table if not exists usuarios(
	id int not null auto_increment primary key,
    nome varchar(100) not null,
    email varchar(100) not null unique,
    usuario varchar(15) not null unique,
    senha varchar(255) not null
)default charset = utf8mb4;

select * from usuarios;
