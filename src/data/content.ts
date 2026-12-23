// Conteúdo do site. Textos vindos do site atual do cliente (gmhybridclub.netlify.app).
// Tudo que não foi confirmado pelo cliente está marcado com `confirmar: true` e aparece na tela com o selo [CONFIRMAR].
// Regra do projeto: nenhum preço ou orçamento no site.

export const WHATSAPP = "https://wa.me/message/OOP23MHMHNQLD1";
export const INSTAGRAM = [
  { handle: "@gustavomotafit", url: "https://www.instagram.com/gustavomotafit" },
  { handle: "@gm.hybridclub", url: "https://www.instagram.com/gm.hybridclub" },
];

// srcset com as larguras geradas (480, 768 e original ~1023)
export const srcset = (src: string) => `${src.replace(".webp", "-480.webp")} 480w, ${src.replace(".webp", "-768.webp")} 768w, ${src} 1023w`;

export const img = {
  forcaRecorte: "/photos/web/forca-biceps-outdoor-recorte-bw.webp",
  corridaRecorte: "/photos/web/corrida-perfil-recorte-bw.webp",
  forcaFoto: "/photos/web/forca-biceps-outdoor-bw.webp",
  corridaFoto: "/photos/web/corrida-perfil-bw.webp",
  espelho: "/photos/web/academia-espelho-bw.webp",
  treinadorPose: "/photos/web/treinador-pose-lado-bw.webp",
  alunoAntes: "/photos/web/aluno-antes-bw.webp",
  alunoDepois: "/photos/web/aluno-depois-bw.webp",
};

export const nav = [
  { href: "#metodo", label: "Método" },
  { href: "#como-funciona", label: "Como funciona" },
  { href: "#alunos", label: "Antes e depois" },
  { href: "#sobre", label: "Sobre" },
];

export const hero = {
  kicker: "Consultoria online · Musculação × Corrida",
  title: "Forte e rápido.",
  sub: "Treino híbrido para quem não quer escolher entre construir um físico forte e correr cada vez melhor.",
};

export const manifesto = {
  label: "O método",
  // palavras marcadas com * e _ recebem o tratamento tipográfico de força (*) e velocidade (_)
  text: "Não é só treinar. É aprender a treinar melhor. O objetivo é transformar *força* e _velocidade_ em uma performance que você consegue sustentar.",
};

export const metodo = {
  title: ["Um treino.", "Dois mundos."],
  intro: "O GM Hybrid Club combina musculação e corrida de forma estratégica, respeitando sua rotina, seu nível e seu objetivo.",
  pilares: [
    { n: "01", tag: "Força", title: "Musculação", style: "cond", text: "Estratégia para ganhar ou preservar massa muscular, desenvolver força e construir um físico atlético.", img: "forcaFoto", alt: "Pose de duplo bíceps durante treino ao ar livre" },
    { n: "02", tag: "Performance", title: "Corrida", style: "ital", text: "Treinos estruturados para melhorar ritmo, resistência e eficiência sem deixar a musculação de lado.", img: "corridaFoto", alt: "Corrida de perfil em uma avenida arborizada" },
    { n: "03", tag: "Individual", title: "Seu plano", style: "", text: "Uma programação pensada para encaixar treino, recuperação e rotina em uma única estratégia.", img: "espelho", alt: "Selfie no espelho da academia" },
  ],
  inclui: ["Treino personalizado", "Musculação + corrida", "Ajustes durante o ciclo", "Acompanhamento online"],
} as const;

export const comoFunciona = {
  title: "Como funciona",
  intro: "Acompanhamento 100% online, em ciclos mensais ou trimestrais.",
  confirmar: true, // ordem e detalhe das etapas deduzidos do site atual
  etapas: [
    { n: "01", title: "Conversa inicial", text: "Você conta sua rotina, seu nível e seu objetivo pelo WhatsApp." },
    { n: "02", title: "Plano individual", text: "Musculação e corrida montadas numa estratégia só, encaixada na sua semana." },
    { n: "03", title: "Acompanhamento online", text: "Você treina com o plano e mantém contato direto para tirar dúvidas." },
    { n: "04", title: "Ajustes no ciclo", text: "O treino é ajustado durante o ciclo conforme sua evolução e sua rotina mudam." },
  ],
};

export const paraQuem = {
  title: "Para quem é",
  confirmar: true, // perfis deduzidos da proposta do site atual
  perfis: [
    { n: "A", text: "Você corre e quer ficar mais forte sem perder ritmo." },
    { n: "B", text: "Você treina musculação e quer começar a correr, ou correr melhor." },
    { n: "C", text: "Você tem a semana cheia e precisa encaixar os dois numa estratégia só." },
  ],
};

export const alunos = {
  title: "Antes e depois",
  evolucao: {
    titulo: "Evolução de aluno",
    pendente: "Tempo de acompanhamento e autorização de uso das fotos",
  },
};

export const sobre = {
  title: "Quem está por trás do GM",
  nome: "Gustavo Mota Lima",
  texto: "Treinador que vive os dois mundos: a musculação e a corrida.",
  historia: [
    "Comecei na musculação em 2019. A partir dali encontrei algo de que realmente gostava, mas sentia que faltava alguma coisa. Em 2025 comecei na corrida de rua: mal conseguia correr 1 km sem parar, por falta de preparo físico.",
    "Mantendo a constância e estudando a melhor forma de evoluir nos dois esportes, hoje já fiz 2 meias maratonas, corro regularmente e mantenho um shape natural que muitos duvidam. Consigo conciliar o ganho de massa muscular com o ganho de velocidade e leveza na corrida, e posso te ajudar também.",
  ],
};

export const contato = {
  title: ["Pronto para ficar forte", "e correr rápido?"],
  text: "Fale comigo e descubra qual estratégia faz mais sentido para o seu objetivo.",
};
