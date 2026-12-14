export const translations = {
  pt: {
    skipLink: 'Pular para o conteúdo principal',
    chatbot: {
      welcome: 'Olá! Sou o assistente de demonstração do Gregory. Posso responder sobre sua trajetória em tecnologia, a stack e os projetos PrimalWOD, Blackbelts e Aura. O que gostaria de saber?',
      suggestions: ['Onde você trabalha?', 'O que você construiu?', 'Qual a sua stack?'],
      placeholder: 'Pergunte sobre meus projetos...',
      errorProcess: 'O chat está indisponível agora. Fale comigo pelos contatos do portfólio.',
      errorConnection: 'Erro de conexão. Tente novamente em alguns segundos.',
      open: 'Abrir chat IA',
      close: 'Fechar chat',
    },
  },
  en: {
    skipLink: 'Skip to main content',
    chatbot: {
      welcome: "Hi! I'm Gregory's demo assistant. I can answer questions about his background in technology, his stack, and the PrimalWOD, Blackbelts and Aura projects. What would you like to know?",
      suggestions: ['Where do you work?', 'What did you build?', "What's your stack?"],
      placeholder: 'Ask about my projects...',
      errorProcess: 'The chat is unavailable right now. Reach me through the portfolio contacts.',
      errorConnection: 'Connection error. Please try again in a few seconds.',
      open: 'Open AI chat',
      close: 'Close chat',
    },
  },
};

export type Lang = 'pt' | 'en';
export type Translations = typeof translations;
export type TranslationTree = (typeof translations)['pt'];
