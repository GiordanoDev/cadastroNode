//No lado do cliente precisamos acessar o servidor, e integrar
// as funcionalidades com o sistema.
//primeiro passo, listar os usuários
//Criando a função para listar os usuários na tabela
async function carregarUsuarios() {
  //pegando o corpo da tabela no html
  const tabelaCorpo = document.getElementById("tabela-corpo");
  //caso exista alguma informação na tabela, vamos apagar
  tabelaCorpo.innerHTML = "";

  //vamos acessar a nossa funcionalidade no servidor, através da rota criada
  try {
    //acessando o servidor através da rota
    const response = await fetch("/usuarios");
    //armazenando as informações em json em uma variável
    const usuarios = await response.json();

    //com as informações do usuário, agora precisamos apenas exibir todas elas na tabela
    //como são vários usuários cadastrados, então vamos trabalhar com um laço de repetição
    usuarios.forEach((usuario) => {
      //criando uma linha na tabela
      const novaLinha = document.createElement("tr");
      //Após criar o elemento tr - linha
      //vamos adicionar um id nessa tag
      novaLinha.dataset.id = usuario.id;

      //exibindo as informações do usuário na tabela
      novaLinha.innerHTML = `
                <td> ${usuario.id} </td>
                <td> ${usuario.nome} </td>
                <td> ${usuario.email} </td>
                <td> ${usuario.usuario} </td>
                <td> ${usuario.senha} </td>
                <td>
                    <button class="btn-acao btn-editar" onclick="paginaEditar(${usuario.id})">Editar</button>
                    <button class="btn-acao btn-excluir" onclick="excluirUsuario(${usuario.id})">Excluir</button>
                </td>
            `;
      //após exibir todas as informações do usuário
      //vamos adicionar o tr dentro da tag tabelaCorpo
      tabelaCorpo.appendChild(novaLinha);
    });
  } catch (error) {
    console.error("erro ao buscar usuarios: ", error);
    alert("Não foi possível carregar os usuários");
  }
}

//Função para enviar o usuário para a página de editar
function paginaEditar(id) {
  window.location.href = `editar.html?id=${id}`;
}

//Criando a função para excluir o usuário
async function excluirUsuario(id){
    //Perguntar o usuário se tem certeza se deseja excluir
    if(confirm('Tem certeza que deseja excluir esse usuário?')){
        try {
            //Fazer a requisição para o servidor
            const response = await fetch(`/usuarios/${id}`, {
                method: 'DELETE' //utilizando o método delete, pois quero excluir um usuário
            })

            //Verificar a resposta do servidor - caso ok - usuário excluido
            if(response.ok){
                alert('Usuário excluido com sucesso!') //informando o usuário
                carregarUsuarios() //listando todos os usuários após excluir.
            }else{
                alert('Erro ao excluir.')
            }
        } catch (error) {
            console.error('Erro ao excluir usuário: ', error)
            alert('Erro ao tentar excluir o usuário')
        }
    }
}



//Vamos chamar a função para que ela seja executada quando a página for totalmente carregada
document.addEventListener("DOMContentLoaded", carregarUsuarios);
