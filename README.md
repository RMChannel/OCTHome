# 🏠 OCTHome

![Version](https://img.shields.io/badge/version-v0.1.0-blue)
![React](https://img.shields.io/badge/React-19-61dafb?logo=react&logoColor=black)
![Node.js](https://img.shields.io/badge/Node.js-20-339933?logo=nodedotjs&logoColor=white)
![Python](https://img.shields.io/badge/Python-3.x-3776AB?logo=python&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-Compose-2496ED?logo=docker&logoColor=white)
![Kubernetes](https://img.shields.io/badge/Kubernetes-K8s-326CE5?logo=kubernetes&logoColor=white)
![Build](https://img.shields.io/badge/build-passing-brightgreen)
![License](https://img.shields.io/badge/license-All_Rights_Reserved-red)

![Home Screen](images/home.png)

**OCTHome** è l'applicazione web principale che funge da punto di riferimento in tempo reale per gli studenti e le squadre partecipanti alle semifinali e alle finali delle **Olimpiadi della Cultura e del Talento (OCT)**.

Questa applicazione è stata progettata per centralizzare tutte le informazioni utili per le squadre, fornire aggiornamenti live durante le fasi cruciali della competizione e integrare un sistema di assistenza immediato per i partecipanti.

> [!WARNING]
> **Copyright & Licenza:** Questo software è protetto da diritto d'autore (All Rights Reserved). Non è consentita la copia, distribuzione, modifica, o alcun uso commerciale o personale del codice senza esplicita autorizzazione.

> [!IMPORTANT]
> **Stato del Progetto:** L'applicazione è stata impiegata come hub digitale per le fasi conclusive delle competizioni OCT, garantendo comunicazione in tempo reale e supporto tempestivo tramite bot Telegram.

---

#### 🔗 Link Utili
* **Sito Ufficiale OCT:** [olimpiadidellacultura.it](https://www.olimpiadidellacultura.it/)

---

#### 📑 Indice
*   [🏆 Il Ruolo di OCTHome](#-il-ruolo-di-octhome)
*   [📱 Moduli "Semifinali" e "Finali"](#-moduli-semifinali-e-finali)
*   [💻 Come Funziona il Progetto (Architettura)](#-come-funziona-il-progetto-architettura)
*   [🤖 Integrazione Telegram Bot](#-integrazione-telegram-bot)
*   [🛠 Tech Stack](#-tech-stack)
*   [⚙️ Pipeline CI/CD: Deploy Automatico su Kubernetes](#️-pipeline-cicd-deploy-automatico-su-kubernetes)
*   [☕ Sviluppo Locale con Docker](#-sviluppo-locale-con-docker)

---

#### 🏆 Il Ruolo di OCTHome

Durante gli eventi dal vivo (semifinali e finali), l'infrastruttura di OCTHome assume il ruolo di **homepage ufficiale** per le comunicazioni organizzative e il supporto alle squadre. 

L'obiettivo è informare in tempo reale e centralizzare in un'unica dashboard interattiva tutto il flusso di richieste e le informazioni utili, garantendo uno svolgimento impeccabile e senza interruzioni delle competizioni. L'interfaccia include moduli di contatto istantanei che inviano notifiche direttamente al dispositivo mobile dello staff tramite Telegram.

---

#### 📱 Moduli "Semifinali" e "Finali"

L'applicazione è strutturata per accompagnare le squadre nei due momenti salienti del concorso. Entrambi i moduli sono stati realizzati con un focus sull'automazione e sull'integrazione di servizi esterni:

**Semifinali:**
*   **Mappe interattive e PDF:** Le pagine di dettaglio delle varie città ospitanti (es. Bra, Civitavecchia, Melfi, Enna) integrano dinamicamente un `iframe` con le mappe di **Google Maps**, garantendo alle squadre un sistema di geolocalizzazione rapido per raggiungere il teatro della gara. Da qui è anche possibile scaricare la piantina PDF del teatro con l'assegnazione dei posti.
*   **Sezioni Automatizzate:** I componenti React generano automaticamente blocchi "accordion" che mostrano le guide, il **Regolamento**, la **Programmazione con gli orari** in una timeline e link rapidi (es. per l'esercitazione o per la "Caccia al Tesoro" cittadina). 
*   **Meteo Localizzato:** Viene fatto un fetch in tempo reale dalle API pubbliche per mostrare le previsioni meteo della specifica città.

<p align="center">
  <img src="images/semifinali/1.png" width="45%" />
  <img src="images/semifinali/2.png" width="45%" />
</p>

**Finali (Tolfa):**
*   **Hub Competitivo:** Questa sezione fa da raccoglitore per le diverse prove (es. "Parlateci di", "Prova Talento", "Battle"), organizzate in una griglia visiva e dinamica che permette di navigare istantaneamente verso i regolamenti e il materiale specifico.
*   **Widget Meteo Interattivo:** Al caricamento, viene mostrata una sintesi del meteo odierno sulla città di Tolfa. Cliccando il widget, si apre un pop-up che espone le previsioni complete per l'intera durata dell'evento (23-26 Aprile).
*   **Pagine Programma e Esplorazione:** Presenta sezioni che fungono da aggregatori (`/programmazione`, `/attivita-supplementari`) pensate per mostrare l'agenda giornaliera.
*   **Google Maps Hub:** Come per le semifinali, sono integrati collegamenti alle mappe interattive API di Google (`/mappa` e `/mappa-luoghi`) per orientare i finalisti nei vari punti di interesse della città.

<p align="center">
  <img src="images/finali/1.png" width="30%" />
  <img src="images/finali/2.png" width="30%" />
  <img src="images/finali/3.png" width="30%" />
</p>
<p align="center">
  <img src="images/finali/4.png" width="30%" />
  <img src="images/finali/5.png" width="30%" />
  <img src="images/finali/6.png" width="30%" />
</p>

---

#### 💻 Come Funziona il Progetto (Architettura)

Il sistema è strutturato come un'architettura multi-container definita tramite `docker-compose`, separando l'interfaccia utente dal motore di notifica.

1. **Frontend / Web App:**
   Una **Single Page Application (SPA)** sviluppata in **React** servita da un backend proxy in **Node.js/Express**. Il server Node.js riceve le richieste di assistenza dal frontend web e le inoltra al bot interno. Inoltre, tiene traccia dei contatori di visita salvati in un database JSON persistente.

2. **Telegram Bot Notification System:**
   Un servizio in **Python** (Flask + Telebot) che espone un endpoint API interno. Il suo unico scopo è catturare le richieste HTTP dal server Web e inviarle immediatamente come messaggio formattato agli amministratori su Telegram.

Le comunicazioni tra i due servizi avvengono sulla rete interna di Docker o Kubernetes, assicurando che le credenziali e le richieste restino sicure e isolate dall'esterno.

---

#### 🤖 Integrazione Telegram Bot

Il nucleo per la gestione delle richieste in real-time è il modulo `TelegramBot`.

![Assistenza Telegram](images/assistenza.png)

*   **Flusso di Comunicazione:** Quando un utente compila il form di assistenza (Nome, Cognome, Email, Argomento, Messaggio) nel frontend, Node.js raccoglie il payload e lo invia via POST al container Python (utilizzando la variabile d'ambiente `BOT_URL`).
*   **Gestione in Python:** Il bot in Flask riceve il JSON, lo formatta sfruttando la sintassi Markdown in un messaggio leggibile e utilizza le API ufficiali di Telegram (tramite la libreria `telebot`) per inoltrarlo istantaneamente a due differenti `CHAT_ID` amministrativi.
*   **Vantaggio:** Lo staff tecnico e l'organizzazione ricevono sul proprio smartphone una notifica push in tempo reale per ogni richiesta di supporto, abbattendo drasticamente i tempi di reazione durante l'evento live.

---

#### 🛠 Tech Stack

Il progetto si basa su tecnologie moderne e orientate alla scalabilità e al deployment in container:

*   **[React 19](https://react.dev/):** Utilizzato per creare un'interfaccia reattiva, moderna e orientata ai componenti.
*   **[Node.js](https://nodejs.org/) (Express):** Server-side framework per servire la build di React, gestire le CORS, esporre statistiche base e fare da proxy sicuro verso il bot.
*   **[Python 3](https://www.python.org/):** Core del bot, supportato dai framework Flask per la ricezione webhook locali e `pyTelegramBotAPI` per l'invio dei messaggi su Telegram.
*   **[Docker & Docker Compose](https://www.docker.com/):** Tutto il progetto ruota attorno alla containerizzazione. Frontend, Node.js Server e Python Bot sono incapsulati in container leggeri che comunicano tra loro all'interno della medesima rete isolata.
*   **[Kubernetes](https://kubernetes.io/):** Ambiente di produzione scelto per garantire auto-healing e zero-downtime deployment durante gli eventi live.

---

#### ⚙️ Pipeline CI/CD: Deploy Automatico su Kubernetes

> [!NOTE]
> **Scopo Portfolio:** La pipeline CI/CD descritta in questa sezione è configurata e utilizzata esclusivamente nell'ambiente di produzione reale. All'interno di questo repository pubblico, il codice sorgente e i workflow sono esposti unicamente a scopo di **visualizzazione e portfolio**.

L'infrastruttura di produzione sfrutta le **GitHub Actions** per garantire rilasci e deployment continui e automatici a ogni aggiornamento sul branch principale.

Il flusso definito nel file `.github/workflows/CI-CD-pipeline.yml`:
1. **Build & Test:** Il codice React e Node.js viene validato e la suite di test eseguita su un runner Ubuntu.
2. **Build & Push Docker Images:** Vengono generate e compilate le immagini Docker distinte per `octhome-web` (React/Node) e `octhome-bot` (Python). Al termine del build, le immagini aggiornate vengono caricate direttamente su Docker Hub.
3. **Deploy to Kubernetes (K8s):**
   * L'azione GitHub esegue un accesso SSH al server di produzione (nodo master K8s).
   * I secret (token bot, password, chat id) vengono iniettati in sicurezza all'interno del cluster Kubernetes tramite la creazione dinamica di un `Secret`.
   * Vengono applicati i manifest per il deployment e richiesto un `rollout restart` delle pod per mettere immediatamente online l'ultima versione dell'app e del bot, garantendo aggiornamenti in tempo reale e continuità di servizio.

---

#### ☕ Sviluppo Locale con Docker

Il metodo più veloce per avviare il progetto e l'infrastruttura in locale è sfruttare **Docker Compose**.

**Requisiti:**
*   [Docker Desktop](https://www.docker.com/products/docker-desktop/) installato e avviato sul sistema.

**Passaggi:**
1. Crea un file `.env` nella root del progetto basandoti sulle variabili necessarie e popolale con i tuoi dati:
   ```env
   BOT_TOKEN=il_tuo_token_telegram
   CHAT_ID=id_amministratore_1
   CHAT_ID2=id_amministratore_2
   STATS_PASSWORD=password_per_statistiche
   ```
2. Avvia l'infrastruttura completa:
   ```bash
   docker-compose up --build
   ```
3. Il frontend sarà accessibile all'indirizzo `http://localhost:5001`.
