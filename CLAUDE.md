# Mossmark – instruktioner för Claude

Mossmark är ett lugnt äventyrsspel i 8-bitarsstil (PWA, vanilla JS). Användaren skriver
på svenska och vill ha svar på svenska. Spelet körs på GitHub Pages från `main`.

## Arbetssätt

- Committa och pusha bara när användaren säger till (oftast "Ja, pusha").
- Testa alltid i den lokala förhandsvisningen, också på mobilbredd (360 × 720),
  eftersom spelet mest spelas på en liten telefonskärm. Undvik plottriga lösningar.
- Höj `CACHE` i `sw.js` och lägg nya filer i dess lista när filer läggs till eller ändras.

## Nya världar

När en ny värld skapas (en ny fil i `varldar/`) ska även kartan över världarna
uppdateras:

1. Lägg till världen i `ORDNING` i `scripts/karta/bygg_karta.py`.
2. Ta nya kartbilder ur spelet och bygg om `Mossmark_karta_over_varldarna.docx`
   enligt `scripts/karta/README.md`.
3. Kontrollera dokumentet (PDF via Word + `pdfsidor.ps1`) och skicka den nya filen
   till användaren.

Gör samma sak när rum i en befintlig värld ändras så att kartan inte längre stämmer.
