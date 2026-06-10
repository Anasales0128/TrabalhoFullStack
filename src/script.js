const API = "http://localhost:3000/alunos";

async function cadastrarAluno(){

    const aluno = {
        nome: document.getElementById("nome").value,
        idade: document.getElementById("idade").value,
        curso: document.getElementById("curso").value,
        email: document.getElementById("email").value
    };

    await fetch(API,{
        method:"POST",
        headers:{
            "Content-Type":"application/json"
        },
        body: JSON.stringify(aluno)
    });

    listarAlunos();
}

async function listarAlunos(){

    const resposta = await fetch(API);

    const alunos = await resposta.json();

    const lista = document.getElementById("listaAlunos");

    lista.innerHTML = "";

    alunos.forEach(aluno => {

        lista.innerHTML += `
        <div>
            <p>${aluno.nome}</p>
            <button onclick="excluirAluno(${aluno.id})">
            Excluir
            </button>
        </div>
        `;
    });
}

async function excluirAluno(id){

    await fetch(`${API}/${id}`,{
        method:"DELETE"
    });

    listarAlunos();
}

listarAlunos();