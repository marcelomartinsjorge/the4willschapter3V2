# Capítulo 3 (O Cavaleiro) · Notas

## Versão 11 (os dois jogos novos)

- **A mão no ombro** (`jogos3.js`), no lugar dos quatro toques da postura. A espada só se mexe pelo ombro da menina: com a mão a lâmina firma, sem a mão ela aprende e a lâmina pega luz. A última parte é sem a mão. Não há derrota.
- **Guardar o rosto** (`jogos3.js`), no lugar de segurar. O dedo sempre traz o rosto de volta, cada vez menos nítido.
- **Reserva:** se as imagens novas não carregarem, entram os jogos antigos.
- **Imagem nova da Laura** (`postura/laura-corpo.webp` e `laura-braco.webp`), com a camisola clara e uma mão só no cabo.
- **Vídeo da manopla na espada** passou da página da postura para a anterior, onde ele põe a espada nas mãos dela.
- **Vídeos dos corredores e da porta** reenquadrados para tirar a estrela do gerador.
- **Porta e coberta:** a velocidade de arrastar não depende mais da tela do aparelho.
- **Texto:** sai "Ela obedece a cada ajuste sem perguntar o porquê."; só no português, "por aqui" no jardim e "e que soube de cor" no portão. Nenhum inglês dublado mudou.
- **Estado gravado:** `correcoes` (sempre 4 ao terminar), `tocouEspada` e `rosto` continuam; entraram `quedas` e `rostoParte`.


## Versão 10 (capa padrão, inglês e navegação)

- **Capa centralizada:** em pé, o Cavaleiro fica no meio da tela e o título embaixo, sem cobrir o elmo. Deitado e no computador, ele fica à esquerda e o texto à direita. A capa também ficou menos escura.
- **Frase da capa** igual à dos outros capítulos; no toque ela não cita teclas.
- **Inglês é a língua principal**, seja qual for a língua do navegador. Título da página e descrição de compartilhamento também. O botão PT já funciona na capa.
- **Avançar:** deslizar, seta para a direita, Espaço e Enter. Se o texto ainda está surgindo, o primeiro toque mostra o resto; o seguinte vira a página. Deslizar não pula os gestos.
- **Deslizar para trás** volta uma página do livro, e não a página anterior do navegador.
- **Trocar de língua com um gesto aberto** troca também o texto do gesto.
- **Texto (oito trocas aprovadas; nenhum inglês dublado mudou):** Laura promete guardar o segredo; o aviso da postura e a tela final deixam de dizer "Laura vai lembrar disso."; o minijogo da postura diz "de novo" e "mais"; o Cavaleiro embainha a espada antes de levantar Laura; três ajustes só no português (jardim, abertura, "cintura"); sai "não há medo nenhum na voz".


## Versão 4 (plano de profissionalização)

- **Sem título fantasma:** a capa termina de sair antes de a primeira cena começar; o título do limiar ficou nítido, com um véu escuro atrás.
- **O texto começa sempre na mesma altura** em todas as telas.
- **"Próxima" virou botão** (pílula com borda dourada).
- **Andar mais rápido:** o primeiro toque traz a primeira frase, e as seguintes vêm sozinhas no compasso da voz; tocar em qualquer lugar adianta.
- **O Cavaleiro deixa marca:** quem corrige a postura 3 vezes vê "Laura vai lembrar disso." no fim da postura, e a tela final mostra "A mão no ombro. Laura vai lembrar disso."


## Versão 2

- **Postura sem a Laura de 16 anos:** removida. No último toque, a mão fica pousada no ombro da menina e a cena se desfaz devagar.
- **A caixa de texto, corrigida (dois defeitos):** (1) o texto esmaecia na parte de cima mesmo quando cabia na tela, e por isso a primeira linha parecia apagada; agora só esmaece quando o texto realmente não cabe. (2) Um painel escuro preso atrás do texto aparecia como uma caixa com bordas; agora é uma sombra solta, sem bordas. Onde há toque na tela, o texto termina sempre acima do botão, medido no PC e no celular.
- **A geada** das laterais virou uma névoa suave, sem as listras largas.
- **Todas as falas e efeitos chegaram:** as 6 falas do Cavaleiro com o texto inteiro (16 a 31 s cada) e os 4 efeitos (`porta-rangido`, `coberta`, `vidro-dedo`, `sino-longe`). Os sons sintetizados ficam só como reserva, caso algum arquivo falhe.


## Versão 1

- **13 páginas**, na ordem exata do texto aprovado (PT e EN, nenhuma palavra alterada). O roteiro está em `capitulo3.js`; o motor, em `sonho.js`; o visual, em `sonho.css`.
- **O sonho:** a névoa cobre tudo e se abre onde o dedo ou o mouse passa; as palavras se condensam dela; a vela no topo derrete no lugar do número de página; "Laura" sai em dourado e nunca se apaga; ao reler uma página, cerca de 30% das palavras viram lacunas.
- **Neve** só ao ar livre (pátio, jardim, portão). Dentro do castelo, poeira de luz e geada nas bordas.
- **Voz:** só o Cavaleiro, com eco de pedra feito no código. A menina não é dublada; as falas dela são a única coisa nítida da página.
- **Os toques:** andar, dois corredores, esperar segurando, abrir a porta (o dedo controla o vídeo), desembaçar o vidro, desembainhar (o dedo controla o vídeo; quanto mais devagar, mais luz), a postura, puxar a coberta e guardar o rosto.
- **A postura:** quatro toques (a mão esquerda, a mão direita, os pés, o ombro). Tocar na espada faz a manopla parar um dedo antes e recuar.
- **Pontuação de presença** (até ~34,5 mil, sem derrota), mostrada só no fim e somada à jornada dos Capítulos I e II pela mesma função do Supabase (`cap03`).
- **Começo:** se o leitor jogou o Cap. II neste navegador, a página 1 repete a última frase que ele leu lá, que se desfaz antes do título.

## Mídias

- Poses da menina: 1 e 2 da primeira folha, 3 e 4 da segunda (na primeira, a espada da pose 4 encosta na pose 3).
- Dos vídeos novos, foi cortada uma faixa da borda (marca d'água do canto). Os dois de arrasto (porta e espada) foram gravados com todo quadro como quadro-chave, para o dedo controlar sem engasgar.
- **Nada pendente.** Tudo o que o capítulo pede está no pacote.

## v3 (polimento pós-auditoria, 08/10)
- Corrigido: a pontuação nunca era enviada ao Supabase (a chamada estava dentro de um comentário).
- Tela final: só "Laura.", Reler e o link para o Capítulo IV (the4willschapter4V2). A Presença continua calculada, gravada e somada à jornada, mas não aparece.
- Corredores: depois da escolha, o outro arco também acende e os dois somem juntos.
- Porta: o rangido só começa depois da metade (como a dobradiça do Cap. II).
- Português corrigido em 7 frases (só o PT; o inglês dublado não mudou).

## v5 (15/10/2026)
- Nova frase de transição do Cap. II para quem engoliu 2 ou mais coisas: "Deito de lado. A garganta ainda dói de tudo o que eu não disse…" (lê `aqv_estado.cap2.engoliu`).

## v6 · revisão pelo Prompt Mestre v2 (23/10)
- Ponte do Cap. II (cap2fim): frases novas, sem copiar o fim da c08 do II.
- Menina: “com a voz rouca”.
- Narração sem voz: a decisão da menina só pelo gesto; a espada em frases curtas; “depois de um tempo” (sem minutos); “Levanto-a, leve demais”.
- 🎙 jardim e dormir: travessões viraram dois-pontos (só PT).

### Regravações feitas (23/10)
- `narration/line3.mp3` (quarto): nova gravação completa, 13,01 s (“…wax dripping down the candlestick beside her. Not just any child.”).
- `voz/cav-pensa.mp3`: o fim “only incomplete, like a name I ought to know” emendado na faixa original, 18,63 s (texto PT/EN atualizado).

## v7 · 26/10
- Ponte do Cap. II (cap2fim): saíram os finais copiados da c08 (“Quando o sino bate longe…”, “Durmo antes de o sino bater”). Item 9 da `claude/REVISAO_CAP2_CAP3_v3_PROMPT_v5.md`.

## v8 · 26/11 · auditoria de interação e HUD (`claude/CAP3_AUDITORIA_INTERACAO_E_HUD.md`)
- **Lacunas vivas:** "ontem/amanhã" (abertura) e "pai" (no pensamento dele) se apagam logo depois de a voz passar por elas. O "pai" da menina continua nítido.
- **A cor é a missão:** fora do quarto o fundo fica quase sem cor; no quarto sobe um pouco; em "Isso fica entre nós, Laura" fica inteira; no portão volta a .3 e vai a zero com o rosto.
- **O coração dela:** a mesma batida do Cap. II, baixa e lenta, começa quando ele puxa a coberta e adormece em "Durma bem, Laura". Ele não tem coração no som.
- **A porta usa a dobradiça do Cap. II** (`sfx/dobradica.mp3`); o `porta-rangido` fica de reserva.
- **O aviso da postura** ("Laura vai lembrar disso.") não toca sino próprio; o brilho já toca.
- **Portão, a volta a pé:** o mesmo gesto de andar do começo. Cada passo, uma frase no compasso da voz; o quarto, o jardim e o pátio com o cão dormindo (`patio-cao-dormindo.jpg`, nova) passam como fantasmas sem cor; as frases já ditas ficam com lacunas. O rosto só começa quando a voz termina.
- **A neve sobe** quando "Laura." aparece (com movimento reduzido, só para).
- Texto: travessão narrativo do portão virou dois-pontos (só PT); a ponte do Cap. II em inglês perdeu os finais que a v7 tirou do PT; "legal" virou "bonita" / "coolest" virou "most beautiful" (fala da menina, sem voz).

## v9 · 21/12 · clareza e celular (`claude/CAP3_CLAREZA_E_MOBILE_v1_PROPOSTAS.md`)
- **C1 · postura:** os alvos dizem a ação: "tirar a mão esquerda do pomo", "soltar a mão direita", "firmar os pés", "a mão no ombro" (EN: "take her left hand off the pommel", "loosen her right hand", "plant her feet", "a hand on her shoulder"). No celular estreito, o rótulo fica embaixo do círculo.
- **C2 · dormir:** "Ela faz que sim… Levanto-a, leve demais, e a deito." vem antes de "Puxar a coberta" (saiu "puxando a coberta até o queixo"). A imagem da menina dormindo entra com essa linha.
- **C3 · portão:** o gesto da volta é "Voltar · Toque para refazer o caminho" ("Go back · Tap to retrace your steps").
- **Retrato:** cada imagem tem enquadramento próprio (`focoR`), sem mudar o layout de tela cheia. Aparecem a cadeira, o cão, a menina, o Cavaleiro, as mãos na espada e a menina dormindo.
- **Paisagem baixa com gesto:** texto à esquerda, gesto à direita (o texto passou de 71 para 270 px de altura).
- **Aba escondida / celular bloqueado:** som suspenso e relógio do capítulo parado (caminhada, apagamentos, coração); volta de onde parou.
- Área de toque de 48 px no idioma, som, voltar e próxima; dicas de PC ("Clique…", "Passe o cursor…"); o vídeo de fundo pausa durante a postura; rótulo do botão de som traduzido.

## v12 · 31/12 · mídias e dublagem (Etapas 1 e 2 do Prompt Mestre de Mídias v2)
- **Nenhuma frase mudou** (PT e EN iguais à v11).
- **Quadros:** `"quadro": true` num item começa um quadro novo. Próxima e Voltar andam quadro a quadro (`st.q`). espada 4, segurar 2, dormir 4.
- **Imagem que muda no meio da fala:** `"fundoEm": { img, em, parte }` (`em` = segundo da voz; `parte` = fração do tempo, para quem lê sem som). jardim → porta aos 16,8 s; espada → espada na cintura aos 12,9 s; dormir → espada voltando à bainha.
- **Vídeos:** `"uma": true` toca uma vez e para no fim; `"espera": true` só começa com o primeiro passo (portão). Os ciclos (`*-ciclo`) fecham sem salto.
- **Imagens novas a partir das antigas:** quarto-cadeira-noite, patio-cao-v2, cavaleiro-bainha (sem lâmina e sem risco), espada-na-cintura e espada-no-ar (quadros do vídeo), laura-em-guarda (do jogo), cama-coberta e menina-dormindo-v2 (sem o urso). `postura/quarto-noite` sem os ursos. Os originais continuam na pasta.
- **Corredor da direita:** o mesmo vídeo, espelhado.
- **Som:** todas as vozes em −18,7 LUFS; espada mais baixa; coberta e vidro mais altos; passos no pátio (`"pisa": 3`); fundos `*-longo` de 42 a 48 s no quarto, corredor e portão.
- **"Laura" no fim:** `voz/cav-laura.mp3`, cortado de cav-entre-nos.
- **Corrigido:** a última frase ficava escondida quando o gesto abria; com o celular deitado, o texto ficava na frente do vidro embaçado e o dedo não limpava; quem volta à porta já a encontra aberta.
