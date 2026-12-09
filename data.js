window.ALGEBRA1_DATA = {
  topicLabels: {
    "gruppi-azioni": "Gruppi & Azioni",
    "sylow-struttura": "Sylow & Struttura",
    "anelli-ideali": "Anelli & Ideali",
    "polinomi-ufd": "Polinomi & UFD",
    "campi-galois": "Campi & Galois"
  },

  exercises: [
    // --- 1. GRUPPI & AZIONI (6) ---
    {
      id: "g1",
      topic: "gruppi-azioni",
      type: "Scelta multipla",
      q: "In $S_5$, quanti elementi appartengono alla classe di coniugio di $\\sigma = (1\\;2\\;3)(4\\;5)$?",
      opts: ["$10$", "$15$", "$20$", "$30$"],
      ans: 2,
      hint: "Due permutazioni in $S_n$ sono coniugate se e solo se hanno la stessa struttura ciclica.",
      exp: "La struttura ciclica è $(3, 2)$. Il numero di permutazioni con questa struttura in $S_5$ è $\\frac{5!}{3^1 \\cdot 1! \\cdot 2^1 \\cdot 1!} = \\frac{120}{6} = 20$."
    },
    {
      id: "g2",
      topic: "gruppi-azioni",
      type: "Scelta multipla",
      q: "A quale gruppo noto è isomorfo il gruppo degli automorfismi $\\mathrm{Aut}(\\mathbb{Z}_{10})$?",
      opts: ["$\\mathbb{Z}_2 \\times \\mathbb{Z}_2$", "$\\mathbb{Z}_4$", "$\\mathbb{Z}_5$", "$D_4$"],
      ans: 1,
      hint: "Ricorda che $\\mathrm{Aut}(\\mathbb{Z}_n) \\cong (\\mathbb{Z}/n\\mathbb{Z})^\\times$. Calcola gli ordini degli elementi modulo $10$.",
      exp: "$(\\mathbb{Z}/10\\mathbb{Z})^\\times = \\{1, 3, 7, 9\\}$ ha ordine $\\varphi(10) = 4$. Poiché $3^2 \\equiv 9 \\not\\equiv 1 \\pmod{10}$, la classe di $3$ ha ordine $4$, quindi $\\mathrm{Aut}(\\mathbb{Z}_{10}) \\cong \\mathbb{Z}_4$."
    },
    {
      id: "g3",
      topic: "gruppi-azioni",
      type: "Vero / Falso",
      q: "Vero o Falso: Se $H \\trianglelefteq K$ e $K \\trianglelefteq G$, allora necessariamente $H \\trianglelefteq G$ (la normalità è transitiva).",
      opts: ["Vero", "Falso"],
      ans: 1,
      hint: "Pensa al gruppo diedrale $D_4$ delle simmetrie del quadrato, oppure a $A_4$.",
      exp: "Falso! Ad esempio in $D_4 = \\langle r, s \\mid r^4 = s^2 = 1, srs = r^{-1} \\rangle$, il sottogruppo $K = \\{1, r^2, s, r^2s\\}$ ha indice $2$ in $D_4$ (quindi è normale) e $H = \\{1, s\\}$ ha indice $2$ in $K$ (quindi è normale in $K$), ma $r s r^{-1} = r^2 s \\notin H$."
    },
    {
      id: "g4",
      topic: "gruppi-azioni",
      type: "Scelta multipla",
      q: "Sia $G$ un $p$-gruppo finito non banale ($|G| = p^k$, $k \\ge 1$). Cosa si può affermare con certezza sul suo centro $Z(G)$?",
      opts: ["$Z(G) = G$", "$|Z(G)| = p$", "$Z(G) \\neq \\{e\\}$", "$Z(G) = \\{e\\}$"],
      ans: 2,
      hint: "Applica la formula delle classi all'azione di coniugio di $G$ su sé stesso.",
      exp: "Dalla formula delle classi $|G| = |Z(G)| + \\sum [G : C_G(x_i)]$, ogni indice $[G : C_G(x_i)] > 1$ è una potenza di $p$ (quindi divisibile per $p$). Poiché $p \\mid |G|$, segue che $p \\mid |Z(G)|$, quindi $Z(G)$ non è banale."
    },
    {
      id: "g5",
      topic: "gruppi-azioni",
      type: "Scelta multipla",
      q: "Sia $G$ un gruppo di ordine $15$ che agisce su un insieme $X$ di cardinalità $7$. Qual è il numero minimo di punti fissi dell'azione?",
      opts: ["$0$", "$1$", "$2$", "$4$"],
      ans: 1,
      hint: "Le orbite hanno cardinalità che divide $|G| = 15$, quindi possono avere taglia $1, 3, 5, 15$.",
      exp: "Poiché $|X| = 7 < 15$, nessuna orbita può avere taglia $15$. Le taglie possibili delle orbite sono $1, 3, 5$. Scrivendo $7$ come somma di numeri in $\\{1, 3, 5\\}$, è impossibile usare solo $3$ e $5$ ($3+3=6$, $3+5=8$), quindi deve esserci almeno un'orbita di taglia $1$ (un punto fisso)."
    },
    {
      id: "g6",
      topic: "gruppi-azioni",
      type: "Scelta multipla",
      q: "In $A_5$ (il gruppo alterno su $5$ elementi, di ordine $60$), qual è l'ordine massimo di un elemento?",
      opts: ["$3$", "$4$", "$5$", "$6$"],
      ans: 2,
      hint: "Un elemento di $A_5$ è una permutazione pari di $5$ oggetti: elenca i possibili tipi ciclici.",
      exp: "I tipi ciclici pari in $S_5$ sono: identità (ordine $1$), $(2,2)$ (ordine $2$), $(3)$ (ordine $3$), $(5)$ (ordine $5$). Un $(3,2)$-ciclo è dispari (non sta in $A_5$). Quindi l'ordine massimo in $A_5$ è $5$."
    },

    // --- 2. SYLOW & STRUTTURA (6) ---
    {
      id: "s1",
      topic: "sylow-struttura",
      type: "Scelta multipla",
      q: "Quanti $5$-sottogruppi di Sylow può avere un gruppo $G$ di ordine $20$?",
      opts: ["Solo $1$ (quindi è normale)", "$1$ oppure $4$", "$4$ oppure $5$", "Solo $4$"],
      ans: 0,
      hint: "Usa il terzo teorema di Sylow: $n_5 \\mid 4$ e $n_5 \\equiv 1 \\pmod 5$.",
      exp: "I divisori di $4$ sono $1, 2, 4$. L'unico congruo a $1$ modulo $5$ è $n_5 = 1$. Dunque il $5$-Sylow è unico, quindi normale in $G$."
    },
    {
      id: "s2",
      topic: "sylow-struttura",
      type: "Scelta multipla",
      q: "Quanti gruppi abeliani di ordine $72$ esistono a meno di isomorfismo?",
      opts: ["$4$", "$6$", "$8$", "$9$"],
      ans: 1,
      hint: "Fattorizza $72 = 2^3 \\cdot 3^2$ e applica il teorema di struttura dei gruppi abeliani finiti.",
      exp: "Il numero di gruppi abeliani di ordine $p_1^{a_1}\\cdots p_r^{a_r}$ è $p(a_1)\\cdots p(a_r)$, dove $p(k)$ è il numero di partizioni di $k$. Qui $p(3) = 3$ ($3, 2+1, 1+1+1$) e $p(2) = 2$ ($2, 1+1$), quindi $3 \\cdot 2 = 6$."
    },
    {
      id: "s3",
      topic: "sylow-struttura",
      type: "Scelta multipla",
      q: "Sia $G$ un gruppo di ordine $30$. Cosa si può concludere con i teoremi di Sylow?",
      opts: [
        "Sia il $3$-Sylow che il $5$-Sylow sono normali",
        "Almeno uno tra il $3$-Sylow e il $5$-Sylow è normale",
        "Il $2$-Sylow è sempre normale",
        "$G$ è necessariamente ciclico"
      ],
      ans: 1,
      hint: "Conta gli elementi di ordine $3$ e $5$ nel caso in cui $n_3 > 1$ e $n_5 > 1$.",
      exp: "Se $n_5 > 1$, allora $n_5 = 6$ (ci sono $6 \\cdot 4 = 24$ elementi di ordine $5$). Se anche $n_3 > 1$, allora $n_3 = 10$ (ci sono $10 \\cdot 2 = 20$ elementi di ordine $3$). Ma $24 + 20 = 44 > 30$, assurdo! Quindi almeno uno tra $n_3 = 1$ e $n_5 = 1$ vale."
    },
    {
      id: "s4",
      topic: "sylow-struttura",
      type: "Scelta multipla",
      q: "Quanti omomorfismi non banali $\\varphi: \\mathbb{Z}_3 \\to \\mathrm{Aut}(\\mathbb{Z}_7)$ esistono?",
      opts: ["$0$", "$1$", "$2$", "$6$"],
      ans: 2,
      hint: "$\\mathrm{Aut}(\\mathbb{Z}_7) \\cong \\mathbb{Z}_6$. Conta gli elementi di ordine $3$ in $\\mathbb{Z}_6$.",
      exp: "Un omomorfismo da $\\mathbb{Z}_3$ in $\\mathrm{Aut}(\\mathbb{Z}_7) \\cong \\mathbb{Z}_6$ è determinato dall'immagine di $1$, che deve avere ordine che divide $3$. In $\\mathbb{Z}_6$ ci sono esattamente $2$ elementi di ordine $3$ (e $1$ di ordine $1$). Quindi $2$ omomorfismi non banali."
    },
    {
      id: "s5",
      topic: "sylow-struttura",
      type: "Vero / Falso",
      q: "Vero o Falso: Ogni gruppo di ordine $p^2$ (con $p$ primo) è abeliano.",
      opts: ["Vero", "Falso"],
      ans: 0,
      hint: "Usa il fatto che $Z(G) \\neq \\{e\\}$ per i $p$-gruppi e studia il quoziente $G/Z(G)$.",
      exp: "Vero! $|Z(G)|$ può essere $p$ oppure $p^2$. Se fosse $p$, allora $|G/Z(G)| = p$, quindi $G/Z(G)$ sarebbe ciclico, il che implica $G$ abeliano (contraddizione con $|Z(G)| = p$). Dunque $Z(G) = G$."
    },
    {
      id: "s6",
      topic: "sylow-struttura",
      type: "Scelta multipla",
      q: "Sia $G$ un gruppo finito di ordine $56 = 2^3 \\cdot 7$. Se $G$ ha più di un $7$-Sylow ($n_7 > 1$), quanti $2$-Sylow ha $G$?",
      opts: ["$1$ (normale)", "$7$", "$1$ oppure $7$", "$4$"],
      ans: 0,
      hint: "Se $n_7 > 1$, quanti elementi di ordine $7$ ci sono in $G$?",
      exp: "$n_7 \\mid 8$ e $n_7 \\equiv 1 \\pmod 7 \\implies n_7 \\in \\{1, 8\\}$. Se $n_7 = 8$, ci sono $8 \\cdot 6 = 48$ elementi di ordine $7$. Restano solo $56 - 48 = 8$ elementi, che formano esattamente l'unico $2$-Sylow di $G$ ($n_2 = 1$)."
    },

    // --- 3. ANELLI & IDEALI (6) ---
    {
      id: "a1",
      topic: "anelli-ideali",
      type: "Scelta multipla",
      q: "Nell'anello $\\mathbb{Z}[x]$, l'ideale $I = (x)$ è:",
      opts: [
        "Né primo né massimale",
        "Primo ma non massimale",
        "Massimale (quindi primo)",
        "Un ideale non principale"
      ],
      ans: 1,
      hint: "Calcola l'anello quoziente $\\mathbb{Z}[x]/(x)$ usando il primo teorema di omomorfismo.",
      exp: "La valutazione in $0$ induce un isomorfismo $\\mathbb{Z}[x]/(x) \\cong \\mathbb{Z}$. Poiché $\\mathbb{Z}$ è un dominio d'integrità ma non un campo, $(x)$ è primo ma non massimale."
    },
    {
      id: "a2",
      topic: "anelli-ideali",
      type: "Scelta multipla",
      q: "Quanti divisori dello zero non nulli possiede l'anello $\\mathbb{Z}_{12}$?",
      opts: ["$4$", "$6$", "$7$", "$8$"],
      ans: 2,
      hint: "In $\\mathbb{Z}_n$ ogni elemento non nullo è o un'unità (coprimo con $n$) oppure un divisore dello zero.",
      exp: "Le unità di $\\mathbb{Z}_{12}$ sono $\\varphi(12) = 4$ (cioè $\\{1, 5, 7, 11\\}$). Escludendo $0$ e le $4$ unità, restano $12 - 1 - 4 = 7$ divisori dello zero non nulli."
    },
    {
      id: "a3",
      topic: "anelli-ideali",
      type: "Scelta multipla",
      q: "Qual è il campo dei quozienti dell'anello degli interi di Gauss $\\mathbb{Z}[i] = \\{a + bi \\mid a, b \\in \\mathbb{Z}\\}$?",
      opts: ["$\\mathbb{C}$", "$\\mathbb{R}$", "$\\mathbb{Q}(i)$", "$\\mathbb{Q}$"],
      ans: 2,
      hint: "Ogni elemento $\\frac{a+bi}{c+di}$ può essere riscritto razionalizzando il denominatore.",
      exp: "Moltiplicando numeratore e denominatore per $c - di$, si ottiene un elemento di $\\mathbb{Q}(i) = \\{p + qi \\mid p, q \\in \\mathbb{Q}\\}$, che è il più piccolo campo contenente $\\mathbb{Z}[i]$."
    },
    {
      id: "a4",
      topic: "anelli-ideali",
      type: "Vero / Falso",
      q: "Vero o Falso: In un anello commutativo unitario $A$, l'intersezione di due ideali primi è sempre un ideale primo.",
      opts: ["Vero", "Falso"],
      ans: 1,
      hint: "Prova in $\\mathbb{Z}$ con due ideali primi diversi, come $(2)$ e $(3)$.",
      exp: "Falso! In $\\mathbb{Z}$, $(2)$ e $(3)$ sono primi, ma $(2) \\cap (3) = (6)$, che non è primo perché $2 \\cdot 3 \\in (6)$ ma $2 \\notin (6)$ e $3 \\notin (6)$."
    },
    {
      id: "a5",
      topic: "anelli-ideali",
      type: "Scelta multipla",
      q: "Nell'anello $\\mathbb{Z}[x]$, quale di questi ideali è massimale?",
      opts: ["$(2)$", "$(x)$", "$(2, x)$", "$(x^2 + 1)$"],
      ans: 2,
      hint: "Un ideale $M$ è massimale se e solo se il quoziente $\\mathbb{Z}[x]/M$ è un campo.",
      exp: "$\\mathbb{Z}[x]/(2, x) \\cong \\mathbb{Z}_2$, che è un campo! Invece $\\mathbb{Z}[x]/(2) \\cong \\mathbb{Z}_2[x]$, $\\mathbb{Z}[x]/(x) \\cong \\mathbb{Z}$ e $\\mathbb{Z}[x]/(x^2+1) \\cong \\mathbb{Z}[i]$ sono domini ma non campi."
    },
    {
      id: "a6",
      topic: "anelli-ideali",
      type: "Scelta multipla",
      q: "Sia $\\varphi: A \\to B$ un omomorfismo suriettivo di anelli commutativi unitari. Se $I$ è un ideale massimale di $A$ con $\\ker(\\varphi) \\subseteq I$, cosa è $\\varphi(I)$ in $B$?",
      opts: [
        "Un ideale primo ma non necessariamente massimale",
        "Un ideale massimale di $B$",
        "L'ideale banale $(0)$",
        "Non è necessariamente un ideale"
      ],
      ans: 1,
      hint: "Applica il teorema di corrispondenza degli ideali per il quoziente $B \\cong A/\\ker(\\varphi)$.",
      exp: "Poiché $\\varphi$ è suriettivo e $\\ker(\\varphi) \\subseteq I$, si ha $B/\\varphi(I) \\cong A/I$, che è un campo. Quindi $\\varphi(I)$ è massimale in $B$."
    },

    // --- 4. POLINOMI & UFD (6) ---
    {
      id: "p1",
      topic: "polinomi-ufd",
      type: "Scelta multipla",
      q: "Quale affermazione sull'anello $\\mathbb{Z}[x]$ è corretta?",
      opts: [
        "È un PID ma non un ED",
        "È un UFD ma non un PID",
        "È un dominio euclideo (ED)",
        "Non è un UFD"
      ],
      ans: 1,
      hint: "Ricorda il Lemma di Gauss e considera l'ideale $(2, x) \\subset \\mathbb{Z}[x]$.",
      exp: "Poiché $\\mathbb{Z}$ è un UFD, per il Lemma di Gauss anche $\\mathbb{Z}[x]$ è un UFD. Tuttavia $(2, x)$ non è principale, quindi $\\mathbb{Z}[x]$ non è un PID."
    },
    {
      id: "p2",
      topic: "polinomi-ufd",
      type: "Scelta multipla",
      q: "L'anello quoziente $A = \\mathbb{F}_3[x]/(x^2 + 1)$ è:",
      opts: [
        "Un campo con $9$ elementi",
        "Un anello con divisori dello zero",
        "Un campo con $6$ elementi",
        "Isomorfo a $\\mathbb{F}_3 \\times \\mathbb{F}_3$"
      ],
      ans: 0,
      hint: "Verifica se $x^2 + 1$ ha radici in $\\mathbb{F}_3 = \\{0, 1, 2\\}$.",
      exp: "In $\\mathbb{F}_3$: $0^2+1=1$, $1^2+1=2$, $2^2+1=2 \\neq 0$. Quindi $x^2+1$ è irriducibile in $\\mathbb{F}_3[x]$ (che è un PID) e il quoziente è un campo di $3^2 = 9$ elementi."
    },
    {
      id: "p3",
      topic: "polinomi-ufd",
      type: "Scelta multipla",
      q: "Quale di questi polinomi è irriducibile in $\\mathbb{Q}[x]$ per il criterio di Eisenstein?",
      opts: [
        "$x^4 + 6x^2 - 12x + 9$",
        "$x^4 + 6x^2 - 12x + 3$",
        "$x^3 + 2x + 4$",
        "$x^4 + 4$"
      ],
      ans: 1,
      hint: "Cerca un primo $p$ che divida tutti i coefficienti tranne il direttore, ma tale che $p^2$ non divida il termine noto.",
      exp: "Per $x^4 + 6x^2 - 12x + 3$ scegli $p = 3$: $3 \\nmid 1$, $3 \\mid 6, -12, 3$ e $9 \\nmid 3$. Quindi è irriducibile in $\\mathbb{Z}[x]$ e (per Gauss) in $\\mathbb{Q}[x]$. Nota che $x^4+4 = (x^2-2x+2)(x^2+2x+2)$."
    },
    {
      id: "p4",
      topic: "polinomi-ufd",
      type: "Scelta multipla",
      q: "Sia $f(x) = x^3 + x + 1 \\in \\mathbb{Q}[x]$. Riducendo $f(x)$ modulo $2$ si verifica che è irriducibile in $\\mathbb{F}_2[x]$. Cosa si deduce?",
      opts: [
        "$f(x)$ è irriducibile in $\\mathbb{Q}[x]$",
        "$f(x)$ è riducibile in $\\mathbb{Q}[x]$",
        "Non si può dedurre nulla su $\\mathbb{Q}[x]$",
        "$f(x)$ ha almeno una radice razionale"
      ],
      ans: 0,
      hint: "Il criterio di riduzione modulo $p$ richiede che $p$ non divida il coefficiente direttore.",
      exp: "Poiché $f(x)$ è monico ($2 \\nmid 1$) e la sua riduzione è irriducibile in $\\mathbb{F}_2[x]$ ($0+0+1=1$, $1+1+1=1$), $f(x)$ è irriducibile in $\\mathbb{Z}[x]$ e dunque in $\\mathbb{Q}[x]$."
    },
    {
      id: "p5",
      topic: "polinomi-ufd",
      type: "Vero / Falso",
      q: "Vero o Falso: In un dominio a fattorizzazione unica (UFD), ogni elemento irriducibile è primo.",
      opts: ["Vero", "Falso"],
      ans: 0,
      hint: "Se $p$ è irriducibile e $p \\mid ab$, scrivi $ab = pc$ e confronta le fattorizzazioni uniche.",
      exp: "Vero! In ogni UFD le nozioni di elemento primo e irriducibile coincidono. (Il viceversa vale sempre in ogni dominio d'integrità: primo $\\implies$ irriducibile)."
    },
    {
      id: "p6",
      topic: "polinomi-ufd",
      type: "Scelta multipla",
      q: "In $\\mathbb{F}_2[x]$, quanti polinomi irriducibili di grado $2$ esistono?",
      opts: ["$1$", "$2$", "$3$", "$4$"],
      ans: 0,
      hint: "I polinomi di grado $2$ su $\\mathbb{F}_2$ sono $4$: scarta quelli che hanno $0$ o $1$ come radice.",
      exp: "I polinomi di grado $2$ in $\\mathbb{F}_2[x]$ sono $x^2$, $x^2+x$, $x^2+1 = (x+1)^2$ e $x^2+x+1$. Solo $x^2+x+1$ non ha radici in $\\mathbb{F}_2$, quindi c'è esattamente $1$ irriducibile di grado $2$."
    },

    // --- 5. CAMPI & GALOIS (6) ---
    {
      id: "c1",
      topic: "campi-galois",
      type: "Scelta multipla",
      q: "Quanto vale il grado dell'estensione $[\\mathbb{Q}(\\sqrt{2}, \\sqrt[3]{2}) : \\mathbb{Q}]$?",
      opts: ["$3$", "$5$", "$6$", "$12$"],
      ans: 2,
      hint: "Usa la moltiplicatività dei gradi e nota che $2$ e $3$ sono coprimi.",
      exp: "$[\\mathbb{Q}(\\sqrt{2}):\\mathbb{Q}] = 2$ e $[\\mathbb{Q}(\\sqrt[3]{2}):\\mathbb{Q}] = 3$. Poiché entrambi dividono il grado totale e $\\mathrm{mcd}(2,3)=1$, il grado è almeno $6$, e d'altra parte $[\\mathbb{Q}(\\sqrt{2},\\sqrt[3]{2}):\\mathbb{Q}(\\sqrt{2})] \\le 3$, quindi è esattamente $6$."
    },
    {
      id: "c2",
      topic: "campi-galois",
      type: "Scelta multipla",
      q: "Qual è il gruppo di Galois $\\mathrm{Gal}(E/\\mathbb{Q})$ del campo di spezzamento $E$ di $x^3 - 2$ su $\\mathbb{Q}$?",
      opts: ["$\\mathbb{Z}_3$", "$S_3$", "$\\mathbb{Z}_6$", "$\\mathbb{Z}_2 \\times \\mathbb{Z}_2$"],
      ans: 1,
      hint: "$x^3 - 2$ è irriducibile su $\\mathbb{Q}$ e ha una sola radice reale e due complesse coniugate.",
      exp: "Il campo di spezzamento è $E = \\mathbb{Q}(\\sqrt[3]{2}, \\zeta_3)$, che ha grado $6$ su $\\mathbb{Q}$ (non è tutto reale). Quindi $|\\mathrm{Gal}(E/\\mathbb{Q})| = 6$ e si immerge in $S_3$, perciò $\\mathrm{Gal}(E/\\mathbb{Q}) \\cong S_3$."
    },
    {
      id: "c3",
      topic: "campi-galois",
      type: "Scelta multipla",
      q: "Se $E/\\mathbb{Q}$ è un'estensione di Galois con $\\mathrm{Gal}(E/\\mathbb{Q}) \\cong S_3$, quanti sottocampi intermedi propri ($\\mathbb{Q} \\subsetneq K \\subsetneq E$) esistono?",
      opts: ["$2$", "$3$", "$4$", "$6$"],
      ans: 2,
      hint: "Per il teorema fondamentale della teoria di Galois, conta i sottogruppi propri non banali di $S_3$.",
      exp: "I sottogruppi propri non banali di $S_3$ sono: i $3$ sottogruppi di ordine $2$ (generati dalle trasposizioni) e $A_3$ (ordine $3$). Quindi esistono $4$ sottocampi intermedi propri (di cui solo $1$ normale su $\\mathbb{Q}$)."
    },
    {
      id: "c4",
      topic: "campi-galois",
      type: "Scelta multipla",
      q: "Quanti sottocampi possiede il campo finito $\\mathbb{F}_{64}$ (inclusi $\\mathbb{F}_2$ e $\\mathbb{F}_{64}$)?",
      opts: ["$2$", "$3$", "$4$", "$6$"],
      ans: 2,
      hint: "$64 = 2^6$. I sottocampi di $\\mathbb{F}_{p^n}$ corrispondono biunivocamente ai divisori di $n$.",
      exp: "I divisori di $6$ sono $1, 2, 3, 6$. Quindi $\\mathbb{F}_{64}$ contiene esattamente $4$ sottocampi: $\\mathbb{F}_2, \\mathbb{F}_4, \\mathbb{F}_8$ e $\\mathbb{F}_{64}$."
    },
    {
      id: "c5",
      topic: "campi-galois",
      type: "Scelta multipla",
      q: "Perché l'angolo di $20^\\circ$ non è costruibile con riga e compasso?",
      opts: [
        "$\\cos(20^\\circ)$ è trascendente su $\\mathbb{Q}$",
        "$[\\mathbb{Q}(\\cos 20^\\circ) : \\mathbb{Q}] = 3$, che non è una potenza di $2$",
        "Il gruppo di Galois non è abeliano",
        "$\\sin(20^\\circ)$ è irrazionale"
      ],
      ans: 1,
      hint: "Un numero reale $\\alpha$ è costruibile solo se $[\\mathbb{Q}(\\alpha) : \\mathbb{Q}]$ è una potenza di $2$.",
      exp: "Dalla formula di triplicazione $\\cos(60^\\circ) = 4\\cos^3(20^\\circ) - 3\\cos(20^\\circ) = 1/2$, $\\cos(20^\\circ)$ è radice di $8x^3 - 6x - 1 = 0$, irriducibile su $\\mathbb{Q}$. Dunque ha grado $3$, che non è potenza di $2$."
    },
    {
      id: "c6",
      topic: "campi-galois",
      type: "Scelta multipla",
      q: "Qual è il gruppo di Galois dell'estensione ciclotomica $\\mathbb{Q}(\\zeta_8) / \\mathbb{Q}$?",
      opts: ["$\\mathbb{Z}_4$", "$\\mathbb{Z}_2 \\times \\mathbb{Z}_2$", "$\\mathbb{Z}_8$", "$D_4$"],
      ans: 1,
      hint: "$\\mathrm{Gal}(\\mathbb{Q}(\\zeta_n)/\\mathbb{Q}) \\cong (\\mathbb{Z}/n\\mathbb{Z})^\\times$.",
      exp: "$(\\mathbb{Z}/8\\mathbb{Z})^\\times = \\{1, 3, 5, 7\\}$ ha ordine $\\varphi(8) = 4$, e ogni elemento non banale ha quadrato congruo a $1 \\pmod 8$ ($3^2=9\\equiv 1$, $5^2=25\\equiv 1$, $7^2=49\\equiv 1$). Quindi è isomorfo al gruppo di Klein $\\mathbb{Z}_2 \\times \\mathbb{Z}_2$."
    }
  ],

  counterexamples: [
    {
      id: "ce1",
      topic: "Gruppi",
      prompt: "Esiste un gruppo in cui il teorema di Lagrange NON si inverte (un divisore $d \\mid |G|$ senza sottogruppi di ordine $d$)?",
      example: "$A_4$ ha ordine $12$, ma non possiede alcun sottogruppo di ordine $6$.",
      why: "Se $H \\le A_4$ avesse ordine $6$, avrebbe indice $2$, quindi sarebbe normale. Conterrebbe tutti i quadrati? No, o meglio: i $3$-cicli in $A_4$ sono $8$, e qualsiasi sottogruppo di indice $2$ deve contenere tutti i $3$-cicli (perché $(abc) = (acb)^2$, oppure perché in $A_4/H \\cong \\mathbb{Z}_2$ gli elementi di ordine $3$ vanno in $0$), assurdo perché $8 > 6$."
    },
    {
      id: "ce2",
      topic: "Gruppi",
      prompt: "Un gruppo non abeliano i cui sottogruppi propri sono tutti normali (gruppo hamiltoniano)?",
      example: "Il gruppo dei quaternioni $Q_8 = \\{\\pm 1, \\pm i, \\pm j, \\pm k\\}$.",
      why: "Ogni sottogruppo proprio di $Q_8$ ha ordine $1, 2$ o $4$. Quelli di ordine $4$ hanno indice $2$ (quindi normali), e l'unico di ordine $2$ è $\\{\\pm 1\\} = Z(Q_8)$, anch'esso normale."
    },
    {
      id: "ce3",
      topic: "Gruppi",
      prompt: "Due sottogruppi normali $H \\trianglelefteq K \\trianglelefteq G$ tali che $H$ NON sia normale in $G$?",
      example: "$H = \\{1, s\\} \\trianglelefteq K = \\{1, r^2, s, r^2s\\} \\trianglelefteq D_4$.",
      why: "Ogni passo ha indice $2$, quindi è normale, ma $r s r^{-1} = r^2s \\notin H$."
    },
    {
      id: "ce4",
      topic: "Anelli",
      prompt: "Un ideale primo ma NON massimale?",
      example: "$(x) \\subset \\mathbb{Z}[x]$ (oppure $(0) \\subset \\mathbb{Z}$).",
      why: "$\\mathbb{Z}[x]/(x) \\cong \\mathbb{Z}$, che è un dominio d'integrità ma non un campo."
    },
    {
      id: "ce5",
      topic: "Anelli",
      prompt: "Un dominio a fattorizzazione unica (UFD) che NON è a ideali principali (PID)?",
      example: "$\\mathbb{Z}[x]$ (oppure $k[x, y]$ con $k$ campo).",
      why: "Per il Lemma di Gauss $\\mathbb{Z}[x]$ è UFD, ma l'ideale $(2, x)$ non può essere generato da un singolo polinomio."
    },
    {
      id: "ce6",
      topic: "Anelli",
      prompt: "Un PID che NON è un dominio euclideo (ED)?",
      example: "$\\mathbb{Z}\\left[\\frac{1 + \\sqrt{-19}}{2}\\right]$.",
      why: "È un classico controesempio (non ha divisori universali laterali, quindi non ammette nessuna funzione euclidea, pur essendo PID)."
    },
    {
      id: "ce7",
      topic: "Anelli",
      prompt: "Un dominio d'integrità che NON è un UFD?",
      example: "$\\mathbb{Z}[\\sqrt{-5}]$.",
      why: "$6 = 2 \\cdot 3 = (1 + \\sqrt{-5})(1 - \\sqrt{-5})$ dà due fattorizzazioni in irriducibili non associati."
    },
    {
      id: "ce8",
      topic: "Polinomi",
      prompt: "Un polinomio in $\\mathbb{Z}[x]$ irriducibile su $\\mathbb{Q}$, ma riducibile modulo OGNI primo $p$?",
      example: "$f(x) = x^4 + 1$.",
      why: "È irriducibile su $\\mathbb{Q}$ (si vede sostituendo $x \\mapsto x+1$ e applicando Eisenstein con $p=2$), ma per ogni primo $p$ si fattorizza in $\\mathbb{F}_p[x]$ (perché $(\\mathbb{Z}/8\\mathbb{Z})^\\times$ non è ciclico, quindi $x^4+1$ si spezza in fattori di grado $\\le 2$)."
    },
    {
      id: "ce9",
      topic: "Campi",
      prompt: "Un'estensione finita ma NON normale?",
      example: "$\\mathbb{Q}(\\sqrt[3]{2}) / \\mathbb{Q}$.",
      why: "Il polinomio minimo di $\\sqrt[3]{2}$ è $x^3 - 2$, che ha una radice in $\\mathbb{Q}(\\sqrt[3]{2})$ ma le altre due ($\\sqrt[3]{2}\\zeta_3, \\sqrt[3]{2}\\zeta_3^2$) sono non reali e quindi non appartengono a $\\mathbb{Q}(\\sqrt[3]{2}) \\subset \\mathbb{R}$."
    },
    {
      id: "ce10",
      topic: "Campi",
      prompt: "Un'estensione algebrica ma NON finita?",
      example: "$\\overline{\\mathbb{Q}} / \\mathbb{Q}$ (oppure $\\mathbb{Q}(\\sqrt{2}, \\sqrt{3}, \\sqrt{5}, \\dots) / \\mathbb{Q}$).",
      why: "Ogni elemento è algebrico su $\\mathbb{Q}$, ma il grado dell'estensione è infinito perché contiene sottocampi di grado arbitrariamente grande."
    },
    {
      id: "ce11",
      topic: "Campi",
      prompt: "Un'estensione NON separabile?",
      example: "$\\mathbb{F}_p(t) / \\mathbb{F}_p(t^p)$.",
      why: "In caratteristica $p > 0$, il polinomio minimo di $t$ su $\\mathbb{F}_p(t^p)$ è $x^p - t^p = (x - t)^p$, che ha una radice di molteplicità $p > 1$."
    },
    {
      id: "ce12",
      topic: "Galois",
      prompt: "Un'estensione di Galois con gruppo di Galois abeliano ma NON ciclico?",
      example: "$\\mathbb{Q}(\\sqrt{2}, \\sqrt{3}) / \\mathbb{Q}$ (oppure $\\mathbb{Q}(\\zeta_8) / \\mathbb{Q}$).",
      why: "Ha grado $4$ ed è generata da $\\sigma: \\sqrt{2}\\mapsto -\\sqrt{2}$ e $\\tau: \\sqrt{3}\\mapsto -\\sqrt{3}$, quindi $\\mathrm{Gal} \\cong \\mathbb{Z}_2 \\times \\mathbb{Z}_2$."
    }
  ],

  syllabus: [
    {
      block: "1. Teoria dei Gruppi",
      items: [
        { id: "syl-1", text: "Sottogruppi normali, quozienti e teoremi di omomorfismo" },
        { id: "syl-2", text: "Automorfismi, Aut(G) e automorfismi interni Inn(G)" },
        { id: "syl-3", text: "Prodotti diretti e prodotti semidiretti" },
        { id: "syl-4", text: "Azioni di un gruppo su un insieme, orbite e stabilizzatori" },
        { id: "syl-5", text: "Formula delle classi, p-gruppi e Teorema di Cauchy" },
        { id: "syl-6", text: "I tre Teoremi di Sylow e applicazioni (ordine pq, p²q, 30, 56...)" },
        { id: "syl-7", text: "Gruppi di permutazioni S_n, A_n e classi di coniugio" },
        { id: "syl-8", text: "Teorema di struttura per i gruppi abeliani finiti" }
      ]
    },
    {
      block: "2. Teoria degli Anelli",
      items: [
        { id: "syl-9", text: "Anelli, sottoanelli, corpi, campi, unità e divisori dello zero" },
        { id: "syl-10", text: "Ideali, ideali primi e massimali, anelli quoziente" },
        { id: "syl-11", text: "Campo dei quozienti di un dominio d'integrità" },
        { id: "syl-12", text: "ED ⊂ PID ⊂ UFD, Lemma di Gauss e criteri di irriducibilità" }
      ]
    },
    {
      block: "3. Campi & Teoria di Galois",
      items: [
        { id: "syl-13", text: "Estensioni finite e algebriche, chiusura algebrica" },
        { id: "syl-14", text: "Estensioni normali, separabili, campi finiti" },
        { id: "syl-15", text: "Gruppi di Galois, corrispondenza di Galois e risolubilità per radicali" }
      ]
    }
  ]
};
