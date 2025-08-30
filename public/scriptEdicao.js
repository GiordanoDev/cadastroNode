//para editar um usuário eu preciso saber qual é o id desse usuário
//está sendo fornecido na url
//para eu pegar o id que está sendo passado
//criando a função para pegar o id do usuário selecionado
function pegarIDUsuario(){
    const parametro = new URLSearchParams(window.location.search) //localiza a url e parâmetros
    return parametro.get('id') // pega o parâmetro id
}
//agora que eu possuo o id do usuário posso trazer as informações do usuário para o formulario
async function BuscarUsuario() {
    const usuarioID = pegarIDUsuario()
    //Verificando se o id do usuário foi encontrado
    if(!usuarioID){
        alert('ID do usuário não encontrado')
        //retornando para a index
        window.location.href = 'index.html'
        return // parando a execução aqui.
    }else{
        try {
            //fazendo requisição para o servidor para buscar os dados pelo id fornecido na url como parâmetro
            const response = await fetch(`/usuarios/${usuarioID}`)
            const usuario = await response.json()
            //verificando a resposta do servidor
            if(response.ok){ //se obteve sucesso na resposta trazer os dados
                //preencher os campos do formulario com os valores retornados
                document.getElementById('nome').value = usuario.nome
                document.getElementById('email').value = usuario.email
                document.getElementById('usuario').value = usuario.usuario
                document.getElementById('senha').value = usuario.senha
            }else{
                alert(`Erro ao carregar informações do usuário: ${usuario.error}`)
                //enviando para a index
                window.location.href = 'index.html'
            }
        } catch (error) {
            console.error('Erro ao buscar usuário para atualização: ', error)
            alert('Erro ao carregar os dados do usuário')
            //enviando para a index
            window.location.href = 'index.html'
        }
    }
}

//Agora que os dados estão sendo fornecidos no formulario, podemos atualizar as informações
//chamando o método, a função, a rota de atulizar
async function updateUsuario(event){
    event.preventDefault() //evitar atualização na página e perder as informações

    const usuarioID = pegarIDUsuario() //pegando o id do usuário
    //verificando se o usuário existe com o id fornecido
    if(!usuarioID){
        alert('ID do usuário não encontrado para a atualização')
        return //para a execução aqui
    }else{
        const form = document.getElementById('edicao-form') // pegando o formulario
        const formData = new FormData(form) // pegando as informações do formulario e transformando em objeto
        const dadosNovos = Object.fromEntries(formData) // transformando em um objeto javascript - informações do usuário

        //verificando se todas as informações foram preenchidas
        if(!dadosNovos.nome || !dadosNovos.email || !dadosNovos.usuario || !dadosNovos.senha){
            alert('todos os dados são obrigatórios.')
            return
        }else{
            try {
                //fazendo a requisição para o servidor
                const response = await fetch(`/usuarios/${usuarioID}`, {
                    method: 'PUT',
                    headers: {
                        'content-type': 'application/json'
                    },

                    body: JSON.stringify(dadosNovos)
                })

                //a requisição enviada para o servidor, vamos obter a resposta em json
                const result = await response.json()

                //verificando a resposta do servidor - se for ok atualizou os dados
                if(response.ok){
                    alert(result.message)
                    window.location.href = 'index.html'
                }else{
                    alert(`Erro: ${result.error}`)
                }
            } catch (error) {
                console.error('Erro ao enviar formulário de atualização: ', error)
                alert('Erro ao tentar atualizar o usuário')
            }
        }
    }
}

document.addEventListener('DOMContentLoaded', BuscarUsuario)
//chamando a função de atualizar
document.getElementById('edicao-form').addEventListener('submit', updateUsuario)