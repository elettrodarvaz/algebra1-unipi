# Algebra 1 — Università di Pisa (A.A. 2026/2027)

Web app statica e responsive (PC, iPad, iPhone) per esercitarsi sul programma del corso **Algebra 1 (037AA)** — Laurea Triennale in Matematica, Università di Pisa (docenti **Andrea Bandini** ed **Enrico Sbarra**).

## Funzionalità

- **Allenamento**: 30 esercizi (scelta multipla e Vero/Falso) divisi nei 5 blocchi del corso (*Gruppi & Azioni*, *Sylow & Struttura*, *Anelli & Ideali*, *Polinomi & UFD*, *Campi & Galois*), con suggerimenti progressivi, spiegazione completa in LaTeX (KaTeX) e filtro *Da ripassare*.
- **Controesempi & Trappole d'Esame**: 12 schede interattive con i controesempi classici da scritto e orale ($A_4$, $Q_8$, $\mathbb{Z}[x]$, $\mathbb{Z}[\sqrt{-5}]$, $x^4+1$, $\mathbb{Q}(\sqrt[3]{2})/\mathbb{Q}$, ecc.).
- **Strumenti di Verifica**:
  - **Analizzatore di Sylow**: calcola fattorizzazione, possibili valori di $n_p$ e segnala eventuali $p$-Sylow normali garantiti per $|G| = n$.
  - **Analizzatore di Permutazioni in $S_n$**: calcola tipo ciclico, ordine, parità ($A_n$) e cardinalità della classe di coniugio.
- **Programma & Sincronizzazione**: checklist degli argomenti ufficiali 2026/27 con esportazione/importazione JSON per spostare i progressi tra PC, iPad e iPhone.

## Pubblicazione su GitHub Pages

1. Crea un repository pubblico su GitHub (es. `algebra1-unipi`) e fai push di questo branch `main`.
2. Su GitHub vai in **Settings → Pages → Build and deployment**:
   - **Source**: `Deploy from a branch`
   - **Branch**: `main` / `/ (root)`
3. Dopo ~1 minuto la web app sarà accessibile ovunque all'indirizzo `https://<tuo-username>.github.io/algebra1-unipi/`.
