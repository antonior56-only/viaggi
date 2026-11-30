# I miei viaggi - pubblicazione PWA (v83)

Questa cartella contiene soltanto l’app pronta da pubblicare: HTML, manifest, service worker, metadati, icone, manuale PDF e questa guida.

## Aggiornamento su GitHub Pages
1. Esporta un backup completo dall’app già utilizzata e verifica di aver conservato il JSON.
2. Pubblica il contenuto di questa cartella nella stessa posizione GitHub Pages già usata. Non cambiare dominio, protocollo o sottocartella.
3. Sostituisci insieme tutti i file e verifica che `app-version.json` riporti `"version": 83`. Non occorre pubblicare `Materiali_sviluppo_I_miei_viaggi`.
4. Apri il sito online, usa l’avviso di aggiornamento e controlla che i viaggi siano presenti. Conserva il backup.

Il manifest e il service worker usano percorsi relativi. Il manuale PDF è parte dell’app e della shell offline (un eventuale errore nel download di risorse secondarie non blocca l’aggiornamento del service worker). I dati locali sono associati all’origine del sito: cambiare dominio non trasferisce i viaggi.

## Uso e dati
- **Avvio rapido e Home essenziale**: viene scelto automaticamente il viaggio **in corso** (data odierna compresa tra partenza e ritorno) con apertura diretta su *Durante il viaggio → Oggi*. Se nessun viaggio è in corso, viene scelto il viaggio salvato con destinazione e date valide e partenza più vicina, da oggi a oggi più dieci giorni inclusi. La Home condensa stato, contatori rapidi (Checklist, Budget ed eventuali verifiche), azione principale (*Apri oggi* / *Continua preparazione*) e 3 pulsanti secondari (*Nuovo*, *Viaggi salvati*, *Backup / Stampa*) in una sola scheda; il promemoria backup compare solo quando necessario.
- Se nessun viaggio rientra nel periodo, si apre *Viaggio* con una scheda vuota. Viene riutilizzata solo una scheda senza nome e identica ai valori iniziali, evitando duplicati vuoti senza sovrascrivere preferenze o dati inseriti. Tutti gli altri viaggi rimangono nei *Viaggi salvati*.
- Ricaricare la pagina, tornare indietro o aggiornare l’app conserva il lavoro corrente. Tornare da Maps senza un nuovo caricamento non rilancia la selezione.
- **Guida di primo avvio**: il tour guidato in 5 passi si apre automaticamente solo al primissimo utilizzo assoluto (senza viaggi salvati) e non interrompe più la creazione di nuovi viaggi successivi. Resta sempre accessibile da *Impostazioni → Guida*.
- **Creazione rapida del viaggio**: la schermata *Viaggio* mostra subito i 4 campi essenziali (*Destinazione*, *Partenza/Ritorno*, *Persone* e *Hotel / punto di partenza*). Tutte le altre impostazioni (*Nome personalizzato*, *Ritmo*, *Interessi*, *Tappe imperdibili*, *Voli e treni principali*, *Meteo*) sono raccolte in un unico blocco chiuso *Opzioni avanzate (facoltativo)*. In fondo trovi direttamente i 3 pulsanti di avvio in un clic: *✨ Genera con AI*, *📥 Importa programma* e *＋ Inserisci a mano*.
- **Alloggi e partenza unificati**: se inserisci un solo hotel, viene applicato automaticamente come punto di partenza di tutte le giornate con l’orario di uscita impostato (default `09:00`). Se cambi hotel durante il viaggio o vuoi partenze diverse per giornata, puoi attivare la gestione multi-alloggio/per giorno nello stesso blocco.
- **Salvataggio automatico discreto**: il pulsante manuale *Salva viaggio* è stato rimosso e la barra di stato in alto compare solo durante la scrittura o in caso di errore di archiviazione (con il pulsante di esportazione di emergenza).
- **Itinerario compatto, verifiche unificate e scheda tappa in finestra unica**:
  - Una sola barra fissa unisce il selettore dei giorni (`G1`, `G2`, …, `Tutti`) e le azioni rapide (`🗺️ Mappa`, `＋ Aggiungi tappa`, `⋮ Strumenti` in *Prepara* oppure `🎯 Solo prossima tappa` in *Durante*).
  - Le verifiche di partenze, posizioni e orari sono raccolte in un unico pulsante compatto in testa all’itinerario (`⚠️ N verifiche`), visibile solo quando ci sono anomalie, oltre al badge `⚠️ Verifica` sulla singola tappa.
  - Ogni scheda tappa mostra subito orario, spunta *Fatta*, nome, breve anteprima descrizione, tratta stimata, `🗺️ Maps`, `🔊 Ascolta` (se presente una descrizione) e `ℹ️ Info / ✏️`, che apre una finestra unica con le due schede **Info** e **Modifica** senza allungare la pagina.
- **Orari, ricalcolo a cascata e riordino**:
  - Un orario non ancora definito resta vuoto anche nei campi, nell’aggiunta manuale e durante l’importazione JSON, senza trasformarsi in un falso `09:00`.
  - Il **ricalcolo orari a cascata** (attivo di default e gestibile in *⋮ Strumenti → Orari e riordino*) aggiorna automaticamente gli orari successivi quando cambi l’orario di uscita, una tappa, un tempo di percorrenza o una durata di visita. Gli orari protetti o prenotati non vengono spostati: se l’arrivo stimato supera l’orario protetto o la mezzanotte compare un avviso rosso di conflitto.
  - In *Itinerario → Prepara → ⋮ Strumenti → Riordina tappe* sono disponibili *Per orario*, *Per vicinanza* e *Con Gemini*. *Per orario* propone la sequenza cronologica senza ricalcolare gli orari (le tappe senza orario valido restano in fondo) e funziona offline senza coordinate. Se cambia la tappa precedente, i dati della tratta vengono azzerati per consentire nuove stime. Il riordino non modifica le prenotazioni esterne.
- **Spostamento fra giornate**: nella scheda *Modifica* della tappa trovi *Altro giorno* con anteprima di entrambe le giornate e possibilità di annullare. Note e prenotazioni restano conservate, ma i biglietti non cambiano data e le tratte coinvolte vanno ricontrollate.
- **Durante il viaggio**:
  - La modalità *Durante* viene selezionata automaticamente quando il viaggio è in corso e nasconde i menu pesanti di preparazione (riordino, rigenerazione AI, stampa), lasciando in primo piano *Prossima tappa*, `+15/+30 min`, `🗺️ Mappa`, spunta *Completata* e aggiunta rapida `＋`.
  - Il pannello *Prossima tappa* offre i pulsanti rapidi **+15 min** e **+30 min** per far slittare in avanti le tappe rimanenti in caso di ritardo (con protezione degli orari prenotati e *Annulla* immediato).
- **Mappa della giornata e del viaggio**: mostra partenza, tappe numerate e alternative su OpenStreetMap (via Leaflet con verifica integrità SRI). Online distingue le giornate con colori dedicati nella vista completa; offline passa automaticamente a una vista schematica SVG proporzionale alle coordinate salvate.
- **Dove mangiare**: sezione dedicata per ogni giornata con cucina, fascia di prezzo, giorno di chiusura, link Maps/sito e suggerimenti AI opzionali con anteprima.
- **Preparativi operativi in primo piano**:
  - **Checklist**, **Scadenziario prenotazioni** (per urgenza con import offline dalle tappe), **Budget Stimato vs. Reale** e **Trasporti & Consigli da Locale** compaiono subito in cima alla schermata.
  - Tutti i collegamenti esterni (voli, treni, hotel, ristoranti, Farnesina) sono raccolti in un unico blocco chiuso in fondo: *🔗 Siti utili per prenotare*.
- **Condivisione**: *Condividi giornata* o *Condividi tutto il viaggio* prepara orari, nomi, indirizzi e link Maps escludendo note personali e codici prenotazione, con invio diretto tramite condivisione di sistema, *Copia testo* o **WhatsApp**.
- **Alternative e pioggia**: nelle alternative scegli *Al coperto*, *All’aperto* o *Non specificato* e filtra l’elenco. Con previsioni consultate nelle ultime 24 ore, probabilità di pioggia almeno 60% e alternative al coperto, l’app propone di valutarle senza sostituire visite automaticamente.
- **Ho un’ora libera**: confronta alternative con coordinate, cammino stimato, visita, trasferimento successivo o ritorno e margine, con anteprima, conferma e annullamento.
- **Meteo**: spiega i periodi non disponibili e, per viaggi coperti solo in parte, consulta le date utilizzabili senza cambiare quelle del viaggio.
- **Salvataggio, persistenza e chiavi**:
  - Salvataggio automatico IndexedDB nel browser, senza sincronizzazione tra dispositivi. Backup e importazione JSON restano disponibili nei *Viaggi salvati*.
  - Dopo un salvataggio con dati di viaggio l’app richiede, quando disponibile, l’archiviazione persistente (*Impostazioni → App e aggiornamenti*).
  - Chiavi Gemini (con rilevamento automatico del modello testuale compatibile) e OpenRouteService sono facoltative, conservate solo nel browser e non incluse nel backup.
- **Statistiche anonime (privacy)**: l’app carica lo script opzionale di statistiche aggregate Umami (`cloud.umami.is`), senza mai inviare dati dei viaggi o chiavi. Puoi disattivarlo in qualsiasi momento da *Impostazioni → App e aggiornamenti*.

## Offline e limiti
L’app già caricata può consultare e modificare i dati locali, usare la mappa schematica offline, preparare testi da condividere, importare lo scadenziario dalle tappe e confrontare alternative con coordinate senza servizi esterni. Invio messaggi, Google Maps, mappa stradale OpenStreetMap, ricerche, nuovi dati meteo, aggiornamenti e Gemini richiedono Internet o dipendono da servizi esterni. Audio e schermo acceso dipendono dal dispositivo; ascolto a schermo bloccato non garantito.
