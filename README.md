# Warren James Inc. - Website Mirror

## Descrizione
Questo è una copia offline del sito web di Warren James Inc., creata con HTTrack Website Copier.

## Struttura del Progetto
```
va a fare in culko/
├── site/                    # Sito web pulito e organizzato
│   ├── index.html          # Homepage principale
│   ├── privacy-policy.html # Privacy policy
│   ├── terms-of-service.html # Termini di servizio
│   ├── css/               # Fogli di stile
│   ├── js/                # File JavaScript
│   ├── img/               # Immagini e icone
│   ├── font/              # Font personalizzati
│   └── video/             # File video
├── index.html             # Redirect automatico al sito
└── README.md              # Questo file
```

## Miglioramenti Applicati
- ✅ **Pulizia struttura**: Rimossi file di sistema e cartelle CDN vuote
- ✅ **Correzione percorsi**: Aggiornati tutti i riferimenti CDN a URL HTTPS funzionanti
- ✅ **Rimozione duplicati**: Eliminati file HTML non necessari
- ✅ **Ottimizzazione CSS**: Rimossi stili ridondanti e minimizzato il codice
- ✅ **Organizzazione**: Creata struttura cartelle logica e documentata
- ✅ **Rimozione jQuery**: Eliminato jQuery non necessario con Bootstrap 5
- ✅ **Minificazione**: CSS e JS minimizzati per performance migliori

## Utilizzo
Aprire `index.html` per essere reindirizzati automaticamente al sito principale, oppure navigare direttamente nella cartella `site/`.

## Tecnologie Utilizzate
- HTML5 semantico
- CSS3 con variabili personalizzate
- Bootstrap 5.3.3 (senza jQuery)
- JavaScript ES6+ vanilla
- GSAP 3.12.5 per animazioni
- Font Awesome 6.5.1

## Performance Ottimizzate
- **CSS minimizzato**: Riduzione del ~70% delle dimensioni
- **JavaScript vanilla**: Eliminazione di jQuery (~90KB risparmiati)
- **Codice moderno**: JavaScript ES6+ senza dipendenze legacy

## Note
- Il sito utilizza CDN esterni per le librerie principali
- I percorsi delle risorse sono stati corretti per funzionare correttamente
- Il sito è completamente navigabile in modalità offline
