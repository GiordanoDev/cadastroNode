//importando frameworks e bibliotecas para o projeto
const express = require('express')
const path = require('path')
//Importando a função de conexão com o banco de dados para o server.js
const conexaoDB = require('./db')
const { error } = require('console')

//criando o servidor com express
const server = express()

//criando a porta de comunicação com o servidor
const porta = 3000

//como iremos receber requisições em formato json
//precisamos informar para o express
//Exemplo: quando as informações do formulário vier para o servidor
//as informações estarão em formato JSON.
server.use(express.json())

//Quando acessar o servidor enviar os arquivos estáticos - HTML CSS
server.use(express.static(path.join(__dirname, 'public')))

//Rotas para comunicação com banco de dados e realizar o CRUD

//Quando o usuário acessar a index, página principal, deverá ser
// listado todos os usuários cadastrados no sistema, no banco de dados
// ou seja, os usuários devem estar sendo listados na tabela.
server.get('/usuarios', async (req, res) =>{
    try {
       //realizando o comando select no banco de dados para buscar todos os registros
       const [rows] = await conexaoDB.execute('Select * from usuarios;')
       //pegando todos os registros e transformando em json
       //e enviando para o cliente.
       res.json(rows) 
    } catch (error) {
        console.error('Erro ao buscar usuários: ' , error)
        res.status(500).json({error: 'Erro interno no servidor'})
    }
})

//criando rota para fazer o cadastro de usuários quando preencher o formulário
server.post('/usuarios', async (req,res) => {
    //primeiramente é necessário pegar todas as informações do usuário
    //e armazenar em variáveis
    const {nome, email, usuario, senha} = req.body // quando o usuário clicar em cadastrar
    //as informações que o usuário preencheu serão transformadas em objeto, de forma organizada,
    //serão encaminhadas para o servidor, e então aqui, serão armazenadas nas variáveis.

    //Após possuir as informações, vamos verificar se não existe nenhuma variável vazia
    if(!nome || !email || !usuario || !senha){
        return res.status(400).json({error: 'Todos os campos são obrigatórios'})
    }

    //Possuindo todas as informações iremos fazer o cadastro do usuário no banco de dados
    try {
        //comando sql contra sql injection (passagem de parâmetros)
        const cadastrarUsuario = 'insert into usuarios (nome, email, usuario,senha) values (?,?,?,?)'
        //executando o comando sql passando as informações do usuário
        const [result] = await conexaoDB.execute(cadastrarUsuario, [nome,email,usuario,senha])
        //informando ao usuário que o cadastro foi realizado com sucesso
        res.status(201).json({message: 'Usuário cadastrado com sucesso!'})
    } catch (error) {
        console.error('Erro ao cadastrar usuário: ', error)
        res.status(500).json({error: 'Erro ao cadastrar usuário'})
    }
})

//Para eu editar um usuário já cadastrado, preciso das informações somente
//deste único usuário, então preciso pedir para o servidor me trazer um único usuário
server.get('/usuarios/:id', async (req,res) => {
    try {
        //armazenando o id do usuário em uma variável
        const usuarioID = req.params.id
        //executando o comando select para retornar as informações do usuário com o id fornecido via parâmetro
        const [rows] = await conexaoDB.execute('select id, nome, email, usuario, senha from usuarios where id = ?;', [usuarioID])
        
        //se o usuário for encontrado, retorne as informações dele
        if(rows.length > 0){
            res.json(rows[0]) //quando o comando select for executado, irá retornar as informações em um array
            //com isso eu irei pegar as informações do usuário localizado na primeira posição do array
        }else{
            //se caso não for encontrado, exiba um erro 404
            res.status(404).json({error: 'Usuário não encontrado'})
        }
    } catch (error) {
        console.error('Erro ao buscar usuário: ' , error)
        res.status(500).json({error: 'Erro interno no servidor'})
    }
})

//Rota para fazer o update do usuário
//com as informações do usuário no formulario
//posso pegar as informações inseridas, e então atualizar
server.put('/usuarios/:id', async (req, res) =>  {
    //irei pegar o id do usuário via parâmetro
    const usuarioID = req.params.id
    //armazenar as informações do usuário em variáveis
    const {nome, email, usuario,senha} = req.body

    //verificando se os campos foram preenchidos
    if(!nome || !email || !usuario || !senha){
        return res.status(400).json({error: 'Todos os campos são obrigatórios'})
    }

    //Se todos os dados foram informados, vamos atulizar
    try {
        //comando SQL para atualizar informações
        const updateUsuario = 'update usuarios set nome = ?, email = ?, usuario = ?, senha = ? where id = ?;'
        //executando o comando update fornecendo os dados do usuário
        const [result] = await conexaoDB.execute(updateUsuario, [nome,email,usuario,senha,usuarioID])
        //verificando se alguma linha foi alterada ou não, caso for 0 usuário não existe
        if(result.affectedRows === 0){
            return res.status(404).json({error: 'Usuário não encontrado para atualização'})
        }else{
            res.json({message: 'Usuário atualizado com sucesso!'})
        }
    } catch (error) {
        console.error('Erro ao atualizar usuário: ', error)
        res.status(500).json({error: 'Erro ao atualizar usuário'})
    }
})


//Criando o método deletar para excluir um usuário do banco de dados
server.delete('/usuarios/:id', async (req,res) =>{
    try {
        const usuarioID = req.params.id //pegando o id do usuário via parâmetro
        //executando o comando delete 
        const [result] = await conexaoDB.execute('delete from usuarios where id = ?;', [usuarioID])

        //verificando se afetou alguma linha no banco de dados
        if(result.affectedRows === 0){
            return res.status(404).json({error: 'Usuário não encontrado'})
        }else{
            res.json({message: 'Usuário excluído com sucesso!'})
        }
    } catch (error) {
        console.error('Erro ao excluir usuário: ', error)
        res.status(500).json({error: 'erro ao excluir usuário'})
    }
})

//Rotas para servir as páginas html para o cliente ao acessar nossa aplicação
server.get('/', (req, res) =>{
    res.sendFile(path.join(__dirname, 'public', 'index.html'))
})

server.get('/form.html', (req, res) =>{
    res.sendFile(path.join(__dirname, 'public', 'form.html'))
})

//Criando a rota para enviar o usuário para a página de editar
server.get('/editar.html', (req, res) =>{
    res.sendFile(path.join(__dirname, 'public', 'editar.html'))
})

//Escutando o servidor, iniciando o servidor na porta 3000 - porta utilizada no inicio do código
server.listen(porta, () => {
    console.log(`Servidor rodando na porta ${porta}`)
})
