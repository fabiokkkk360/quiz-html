const perguntas = [
    {
      pergunta: "1. Qual tag cria um título principal?",
      respostas: ["<p>", "<h1>", "<div>"],
      correta: 1
    },
  
    {
      pergunta: "2. Qual tag cria um link?",
      respostas: ["<img>", "<a>", "<button>"],
      correta: 1
    },
  
    {
      pergunta: "3. Qual tag adiciona uma imagem?",
      respostas: ["<img>", "<table>", "<form>"],
      correta: 0
    },
  
    {
      pergunta: "4. Qual tag cria uma lista não ordenada?",
      respostas: ["<ol>", "<ul>", "<li>"],
      correta: 1
    },
  
    {
      pergunta: "5. Qual atributo define o endereço do link?",
      respostas: ["src", "alt", "href"],
      correta: 2
    }
  ];
  
  let perguntaAtual = 0;
  let pontuacao = 0;
  let respostaSelecionada = null;
  
  const perguntaEl = document.getElementById("pergunta");
  const respostasEl = document.getElementById("respostas");
  const progressoEl = document.getElementById("progresso");
  const botaoProximo = document.getElementById("proximo");
  
  function carregarPergunta() {
  
    const atual = perguntas[perguntaAtual];
  
    perguntaEl.innerHTML = atual.pergunta;
  
    respostasEl.innerHTML = "";
  
    atual.respostas.forEach((resposta, index) => {
  
      const div = document.createElement("div");
  
      div.classList.add("resposta");
  
      div.innerHTML = resposta;
  
      div.onclick = () => selecionarResposta(index);
  
      respostasEl.appendChild(div);
    });
  
    atualizarBarra();
  }
  
  function selecionarResposta(index) {
  
    respostaSelecionada = index;
  
    const respostas = document.querySelectorAll(".resposta");
  
    respostas.forEach((item) => {
      item.style.background = "#eee";
    });
  
    respostas[index].style.background = "#a5d6ff";
  }
  
  botaoProximo.onclick = () => {
  
    if (respostaSelecionada === null) {
      alert("Selecione uma resposta!");
      return;
    }
  
    if (respostaSelecionada === perguntas[perguntaAtual].correta) {
      pontuacao++;
    }
  
    perguntaAtual++;
    respostaSelecionada = null;
  
    if (perguntaAtual < perguntas.length) {
      carregarPergunta();
    } else {
      mostrarResultado();
    }
  };
  
  function atualizarBarra() {
  
    const progresso =
      (perguntaAtual / perguntas.length) * 100;
  
    progressoEl.style.width = progresso + "%";
  }
  
  function mostrarResultado() {
  
    document.getElementById("quiz").classList.add("oculto");
  
    document.getElementById("resultado").classList.remove("oculto");
  
    document.getElementById("pontuacao").innerHTML =
      `Você acertou ${pontuacao} de ${perguntas.length}!`;
  
    let mensagem = "";
  
    if (pontuacao === 5) {
      mensagem = "Perfeito! Você domina HTML!";
    }
  
    else if (pontuacao >= 3) {
      mensagem = "Muito bem! Você conhece bastante HTML!";
    }
  
    else {
      mensagem = "Continue estudando HTML!";
    }
  
    document.getElementById("mensagem").innerHTML = mensagem;
  
    progressoEl.style.width = "100%";
  }
  
  carregarPergunta();