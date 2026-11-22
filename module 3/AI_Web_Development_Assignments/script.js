const themeToggle = document.getElementById('themeToggle');
themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  const isDark = document.body.classList.contains('dark');
  themeToggle.textContent = isDark ? '☀️ Light' : '🌙 Dark';
  localStorage.setItem('preferredTheme', isDark ? 'dark' : 'light');
});
if (localStorage.getItem('preferredTheme') === 'dark') {
  document.body.classList.add('dark');
  themeToggle.textContent = '☀️ Light';
}
document.getElementById('year').textContent = new Date().getFullYear();

const quiz = [
  {q:'1. What does HTML stand for?',a:['Hyper Text Markup Language','High Transfer Machine Language','Home Tool Markup Language'],correct:0},
  {q:'2. Which language is mainly used to style a webpage?',a:['Python','CSS','SQL'],correct:1},
  {q:'3. Which HTML tag is used to create a hyperlink?',a:['<link>','<a>','<href>'],correct:1},
  {q:'4. Which keyword declares a block-scoped variable in JavaScript?',a:['let','print','style'],correct:0},
  {q:'5. What does responsive web design help a website do?',a:['Load only on laptops','Adapt to different screen sizes','Remove all images'],correct:1}
];
const questionsEl = document.getElementById('questions');
quiz.forEach((item,i) => {
  const block = document.createElement('div');
  block.className = 'question';
  const heading = document.createElement('h3');
  heading.textContent = item.q;
  block.appendChild(heading);
  item.a.forEach((answer,j) => {
    const label = document.createElement('label');
    label.className = 'option';
    const radio = document.createElement('input');
    radio.type = 'radio'; radio.name = `q${i}`; radio.value = j; radio.required = true;
    label.append(radio, document.createTextNode(answer));
    block.appendChild(label);
  });
  questionsEl.appendChild(block);
});
document.getElementById('quizForm').addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  let score = 0;
  quiz.forEach((item,i) => { if (Number(data.get(`q${i}`)) === item.correct) score++; });
  document.getElementById('quizResult').textContent = `You scored ${score} out of ${quiz.length}. ${score === 5 ? 'Excellent work!' : 'Keep practising!'}`;
});
document.getElementById('resetQuiz').addEventListener('click', () => {
  document.getElementById('quizForm').reset();
  document.getElementById('quizResult').textContent = '';
});
