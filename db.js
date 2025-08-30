//Importando a biblioteca Mysql2 junto com o Promise
//o promise é um recurso do Javascript que otimiza
//torna mais fácil a aplicação e o uso da biblioteca Mysql2
const mysql = require('mysql2/promise')

//Fornecendo a conexão com o banco de dados Mysql
const conexaoBanco = mysql.createPool({
    host: 'localhost', // nome da conexão
    user: 'root', // nome do usuário do banco de dados
    password: '', // senha do banco de dados, no caso não tem, então string vazia
    database: 'cadastroNode' // nome do banco de dados para conectar.
})

//Ao construir a conexão com banco de dados será necessário
//utilizar ela no server.js 
//para não repetir código, vamos exportar a função de conexão
//e chamar sempre que necessário no server.js
module.exports = conexaoBanco