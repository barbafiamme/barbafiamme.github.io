# Barbafiamme

I videogiochi nati dai disegni di Agostino: Gran Premio dei Disegni e Squadriglia contro il Nero, con la galleria dei suoi disegni.

Sito: https://barbafiamme.github.io

## Accendere o spegnere "Crea il tuo gioco"
Apri `impostazioni.json` su GitHub, premi la matita ✏️ e cambia `"crea"`:
- `"crea": true` → la pagina è aperta: si possono creare e cambiare i videogiochi.
- `"crea": false` → la pagina mostra **[In Lavorazione]** con il testo di `"messaggio"`; spariscono il modulo, i pulsanti "Crea il tuo gioco" e "Cambialo".

Poi "Commit changes": dopo un paio di minuti il sito è aggiornato.

## Aspetto "cabinato anni '80"
Tutte le pagine caricano `cabinato.css` (ultima riga prima di `</head>`): colori al neon, insegna luminosa, schede come piccoli cabinati con schermo e joystick, righe da vecchio televisore e pavimento a griglia. Togliendo quella riga una pagina torna all'aspetto di prima. I giochi non lo usano.
