const chapters = [
  {
    title: "Capítulo I — Como nos conhecemos",
    text: `
      <p>É bem louco pensar que nos conhecemos por conta daquele comentário do TikTok! Nunca pensei que acharia o amor da minha vida através de uma simples interação, muito menos que você seria tão perfeito para mim.

Tipo, você é, de fato, perfeito! Eu amo muito você. Desde que você entrou na minha vida, ela melhorou em todos os quesitos.

Eu me apaixonei por você de uma forma tão natural. Senti atração desde o primeiro momento, e para mim, isso foi surreal. A nossa conexão, desde o início, foi imediata. Senti como se conhecesse você há anos... fiquei tão confortável!</p>
      <ul>
        <li>Você me faz me sentir assim confortável e segura, mesmo de longe. Consigo falar sobre qualquer coisa com você.</li>
        <li>Muito obrigado por ter respondido aquele comentário.</li>
      </ul>
      <div class="highlight">“Eu te amo!.”</div>
    `,
    img: "cap 1.jpg.img.jpeg"
  },
  {
    title: "Capítulo II — Me apaixonando por você",
    text: "<p>Eu me apaixonei por você bem rápido! Acho que na nossa primeira semana de conversa eu já estava me apaixonando.O que é estranho, já que raramente sentia atração por homens. Mas o seu jeito, personalidade, voz... tudo contribuiu para que eu me apaixonasse tanto por você. Me senti até um pouco (muito) emocionada, mas não pude evitar! Comecei a te amar, e esse amor só cresceu. Primeiro, achei que era apenas atração física. Depois, percebi que gostava pra caramba de você, já! Eu disse que daria tempo ao tempo, mas não aguentei, no dia 12 de março, eu percebi e admiti que estava completamente apaixonada por você.</p>",
    img: "cap 2.img.jpg.jpeg"
  },
  {
    title: "Capítulo III — O dia que tive coragem de falar..",
    text: "<p>Indo para o dia 14 de março... Foi o dia que tive coragem de falar. Nesse dia, percebi que não aguentava mais esperar. Eu precisava falar, precisava mesmo! Eu queria falar e acabava te tratando mal, às vezes, porque eu te amava e não falava. Estou morrendo de vergonha por reviver aquele momento! Eu estava parecendo uma criança! Sabe os trechos do livro? Era o que eu estava sentindo. Eu queria tentar, queria ter você, mesmo não estando acostumada com aquilo.</p>",
    img: "cap 3.img.jpg.jpeg"
  },
  {
    title: "Capítulo IV — Nosso primeiro Valentine Days juntos",
    text: "<p>Indo agora para o nosso primeiro dia dos (namorados). Sei que não foi o melhor e tal, mas, ainda assim, foi super especial. Não terminou tão bem, mas foi especial, o nosso primeiro de muitos. Eu te amo, obrigado por aquele dia.</p>",
    img: "cap 4.img.jpg.jpeg"
  },
  {
    title: "Capítulo V — O dia que você me pediu em namoro",
    text: "<p>Indo agora para o dia 9 de agosto, um dos dias mais felizes e especiais que tivemos.Você me pegou totalmente de surpresa aquele dia, haha! Eu estava tomando banho e, do nada, você me manda aquele texto e me pede em namoro. Eu senti uma felicidade absurda, de verdade! Apesar de a gente já namorar, só não tinha tido o pedido formal. Foi tão incrível aquele dia, sabe? Eu amei tudinho. Mas, afinal, o que eu não amo vindo de você? Você é perfeito em tudo que faz.</p>",
    img: "cap 5.img.jpg.jpeg"
  },
  {
    title: "Capítulo VI — Recapitulando",
    text: "<p>Bom, apesar da distância, foi tudo muito lindo. Nossa conexão só aumentou, e meu amor por você também. Muito obrigada por cada pt, cada call, cada conversa. Eu te amo! Você é o amor da minha vida. Apesar das brigas que tivemos, sempre conseguimos resolver da melhor forma. Obrigado por tudo, por ser paciente. Já estamos há 9 meses juntos, e todos os dias eu agradeço a mim mesma por ter deixado aquele comentário.</p>",
    img: "cap 6.img.jpg.jpeg"
  },
  {
    title: "Capítulo VII — Em breve ❤️",
    text: "<p>Bom, eu quero muito que tudo dê certo e que a gente consiga ficar juntos por bastante tempo. Estou ansiosa pelo nosso primeiro Natal e espero que, no próximo, a gente já possa estar juntos pessoalmente. Eu te amo muito e quero estar com você para sempre. Quero te ver, poder ficar com você, te abraçar e te beijar... enfim, eu sempre digo isso, né? Mas eu te esperaria por anos, se fosse necessário. Prometo que nunca vou desistir da gente por conta da distância e que sempre vou te esperar. Espero que tenha gostado do meu 'mini' presente. Feliz Natal, amor!</p>",
    img: "cap 7.img.png.jpeg"
  }
];

let current = 0;

const cover = document.getElementById("cover");
const reader = document.getElementById("reader");
const page = document.getElementById("page");
const bookCover = document.getElementById("openBook");

bookCover.addEventListener("click", () => {
  bookCover.classList.add("open");
  setTimeout(() => {
    cover.style.display = "none";
    reader.classList.remove("hidden");
    renderPage();
  }, 1000);
});

function renderPage() {
  const c = chapters[current];
  page.innerHTML = `
    <div class="chapter-title">${c.title}</div>
    <div class="chapter-text">${c.text}</div>
    <div class="photo"><img src="${c.img}"></div>
    ${current < chapters.length - 1
      ? `<button class="next-btn" onclick="next()">Próxima página ➜</button>`
      : `<div class="highlight">Essa história ainda está sendo escrita ❤️</div>`
    }
  `;
}

function next() {
  current++;
  renderPage();
}
