// na página de cadastro temos que pegar todas as informações do usuário
//fornecer para o servidor e então fazer o cadastro no banco de dados
//Vamos pegar o formulário no html
const form = document.getElementById('cadastro-form')

//Criando a função para adicionar um evento de clique ao clicar no botão de cadastro
//quando o usuário clicar no botão de cadastro, chama o evento submit
//que encaminha as informações para o servidor e realiza o cadastro
form.addEventListener('submit', async (event) => {
    event.preventDefault() // impede que o formulário seja enviado e atualize a página perdendo as informações
    //criando um objeto com os dados informados pelo usuário
    const formData = new FormData(form) // criando o objeto
    const usuario = Object.fromEntries(formData) // pega o objeto, converte para um array de objeto em javascript
    //Exemplo de resultado array usuarios = [{nome: joão, email: joao@gmail.com, senha: 123 ....}]

    //Após pegar as informações do usuário e ter convertido em um objeto de array
    //vamos enviar para o servidor as informações, utilizando o metodo post, por ser o mais seguro
    try {
        const response = await fetch('/usuarios' , { // fazendo a requisição para o servidor
            method: 'POST', // indicando o uso do método post ao formulário, pois quero enviar informação para o servidor
            headers:{
                'content-type': 'application/json' //informando a requisição feita foi em formato json
            },

            body: JSON.stringify(usuario) // convertendo o array de objeto para json
        })// aqui as informações do formulário foram enviadas para o servidor, aguardando resposta
        //aqui a resposta já voltou para o cliente
        //convertendo a resposta do servidor para Json
        const result = await response.json()

        //Verificando qual foi a resposta, se caso deu certo, mostrar mensagem de sucesso
        //informando que o usuário foi cadastrado com sucesso.
        if(response.ok){
            alert(result.message)
            //enviando o usuario para a index
            window.location.href = 'index.html'
        }else{
            alert(`Erro ${result.error}`)//caso o cadastro não deu certo, aparecer o erro
        }
    } catch (error) {
        console.error('Erro ao enviar formulário: ' , error)
        alert('Erro ao tentar cadastrar o usuário.')
    }
})