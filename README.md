# ⏱️ Cronômetro On-line

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-222222?style=for-the-badge&logo=github&logoColor=white)

Aplicação web com **cronômetro** e **temporizador** em um só lugar. Roda direto no navegador, sem instalar nada, com alarme sonoro, vibração no celular e visual de relógio digital desenhado inteiramente com CSS.

🔗 **Acesse o projeto online:** https://alexsandrofelix2607-svg.github.io/cronometro-online/

## 📸 Prévia do projeto

![Cronômetro On-line](img/cronometro.png)

## ✨ Funcionalidades

### ⏱️ Cronômetro
- Contagem progressiva com exibição em `00:00:00` (horas, minutos e segundos)
- Botões dinâmicos: **Iniciar**, **Pausar**, **Continuar** e **Reiniciar**
- Precisão baseada em `performance.now()`, sem atraso acumulado

### ⏳ Temporizador
- Campos configuráveis de **minutos** e **segundos**
- Correção automática dos valores (ex.: 90 segundos viram 1:30)
- Prévia do tempo no visor antes de iniciar
- Validação que impede iniciar com tempo zerado

### 🔔 Alarme
- Bip gerado com a **Web Audio API**, sem nenhum arquivo de áudio
- **Vibração** do aparelho ao final do temporizador (em dispositivos compatíveis)
- Mensagem piscante "⏰ O tempo acabou!" no visor
- Botão **Parar alarme** e botão 🔊/🔇 para ligar ou desligar o som

### 🎨 Interface
- Relógio desenhado **100% com CSS**, sem imagens
- Fonte digital **DS-Digital** no visor, como um relógio de verdade
- Cores dos botões mudam conforme o estado: rodando, pausado ou parado
- Animações suaves de entrada, hover e clique
- Layout responsivo para celular, telas pequenas e notebooks de tela baixa
- Acessibilidade: navegação por teclado com foco visível e suporte a `prefers-reduced-motion`
- Prévia de compartilhamento otimizada para WhatsApp e redes sociais (Open Graph)

## 🛠️ Tecnologias e ferramentas

| Tecnologia | Uso no projeto |
| --- | --- |
| HTML5 | Estrutura da página, meta tags e favicon em SVG |
| CSS3 | Variáveis de tema, Flexbox, animações, media queries e o desenho do relógio |
| JavaScript | Lógica do cronômetro, temporizador e alarme (vanilla, sem frameworks) |
| Web Audio API | Geração do bip do alarme em tempo real |
| Vibration API | Vibração do aparelho ao fim do temporizador |
| DS-Digital (CDN) | Fonte digital do visor |
| VS Code | Editor de código do desenvolvimento |
| Git e GitHub | Versionamento e hospedagem do código |
| GitHub Pages | Publicação do site |
| Markdown | Documentação do projeto |

## ⚙️ Como funciona

- O tempo é calculado com `performance.now()`, comparando o instante inicial com o atual a cada 100ms, o que mantém a contagem precisa mesmo com pausas e continuações
- O visor só é redesenhado quando o segundo muda, evitando trabalho desnecessário do navegador
- O alarme usa um oscilador da Web Audio API (onda quadrada de 880 Hz), criado após a primeira interação do usuário, respeitando as políticas de áudio dos navegadores
- Os estados `rodando` e `pausado` são controlados por classes CSS, que alteram as cores da interface automaticamente

## 💻 Como executar localmente

1. Clone o repositório:
```bash
git clone https://github.com/alexsandrofelix2607-svg/cronometro-online.git
```

2. Entre na pasta do projeto:
```bash
cd cronometro-online
```

3. Abra o arquivo `index.html` no navegador. Pronto!

## 🎨 Personalização

O tema visual inteiro pode ser alterado em um só lugar: as variáveis no início do `style.css`.

```css
:root {
    --fundo: #f9b233;   /* fundo amarelo */
    --marrom: #5c2401;  /* corpo do relógio */
    --dourado: #ffd700; /* bordas e detalhes */
}
```

## 📂 Estrutura do projeto

```
cronometro-online/
├── .vscode/
│   └── settings.json
├── img/
│   └── cronometro.png
├── index.html
├── scripts.js
├── style.css
└── README.md
```

## 🤝 Como contribuir

Sugestões e melhorias são bem-vindas:

1. Faça um fork do projeto
2. Crie uma branch: `git checkout -b minha-melhoria`
3. Faça o commit: `git commit -m "feat: descrição da melhoria"`
4. Envie: `git push origin minha-melhoria`
5. Abra um Pull Request

## 👤 Autor

Desenvolvido por **Alexsandro Félix**

- GitHub: [@alexsandrofelix2607-svg](https://github.com/alexsandrofelix2607-svg)

## 📄 Licença

Projeto pessoal desenvolvido para fins de estudo e prática de desenvolvimento web.
