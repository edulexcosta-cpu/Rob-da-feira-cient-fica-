const messages = document.querySelector('#messages');
const form = document.querySelector('#chatForm');
const input = document.querySelector('#studentInput');
const quickButtons = document.querySelectorAll('[data-question]');

const knowledgeBase = [
  {
    keywords: ['experimento', 'ideia', 'projeto'],
    answer: 'Que tal testar como a luz afeta o crescimento de feijões? Use três copos: um no sol, um na sombra e outro no escuro. Meça a altura diariamente e compare os resultados.'
  },
  {
    keywords: ['hipótese', 'hipotese'],
    answer: 'Uma hipótese é uma previsão testável. Você pode escrever assim: "Se eu mudar ___, então ___ acontecerá, porque ___".'
  },
  {
    keywords: ['materiais', 'preciso'],
    answer: 'Liste apenas materiais seguros e fáceis de encontrar. Para cada item, anote a quantidade, a função no experimento e uma alternativa caso ele falte.'
  },
  {
    keywords: ['apresentação', 'apresentacao', 'treinar', 'falar'],
    answer: 'Organize sua fala em 4 partes: problema, hipótese, método e conclusão. Treine explicando em até 2 minutos para alguém da turma.'
  },
  {
    keywords: ['resultado', 'dados', 'gráfico', 'grafico'],
    answer: 'Transforme seus dados em uma tabela simples e depois em um gráfico de barras ou linhas. Explique o que aumentou, diminuiu ou ficou igual.'
  }
];

function addMessage(author, text, type) {
  const article = document.createElement('article');
  article.className = `message ${type}`;
  const label = document.createElement('strong');
  label.textContent = `${author}:`;
  article.append(label, ` ${text}`);
  messages.appendChild(article);
  messages.scrollTop = messages.scrollHeight;
}

function robotReply(question) {
  const normalized = question.toLowerCase();
  const item = knowledgeBase.find(entry => entry.keywords.some(keyword => normalized.includes(keyword)));

  if (item) {
    return item.answer;
  }

  return 'Boa pergunta! Tente transformar sua dúvida em uma investigação: o que você quer descobrir, como pode testar e quais resultados espera observar?';
}

function sendQuestion(question) {
  const trimmed = question.trim();
  if (!trimmed) return;

  addMessage('Aluno', trimmed, 'student');
  input.value = '';

  window.setTimeout(() => {
    addMessage('Robô Curioso', robotReply(trimmed), 'bot');
  }, 350);
}

form.addEventListener('submit', event => {
  event.preventDefault();
  sendQuestion(input.value);
});

quickButtons.forEach(button => {
  button.addEventListener('click', () => sendQuestion(button.dataset.question));
});
