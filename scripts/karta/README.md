# Kartan över världarna (Word)

`Mossmark_karta_over_varldarna.docx` i projektmappen är en karta över alla världar:
en stor kartbild per värld (tagen direkt ur spelet), en tabell över rummen,
spelets ledtrådar och de hemliga rummen. Den byggs om så här:

1. Starta mottagaren, som sparar bilderna i `scripts/karta/kartor/`:

   ```powershell
   python scripts/karta/mottagare.py
   ```

2. Öppna spelet i den lokala förhandsvisningen (http://localhost:8768/) och kör
   `scripts/karta/fanga_kartor.js` i sidan. Skriptet startar om spelet i den
   aktuella sparplatsen, så använd inte en sparplats som du vill behålla.
   Det skickar en `.jpg` per värld och `varldar.json`.

3. Bygg Word-dokumentet (Thomas standardstil: Times New Roman, röda rubriker,
   sidnummer i sidfoten, liggande A4 för kartsidorna):

   ```powershell
   python -X utf8 scripts/karta/bygg_karta.py
   ```

4. Kontrollera resultatet: låt Word spara en PDF och rita några sidor med
   `scripts/karta/pdfsidor.ps1`.

En ny värld måste också läggas till i `ORDNING` i `bygg_karta.py`, med hur man
kommer dit och vad uppdraget är. Annars stoppar skriptet och säger vilken värld som saknas.

Word-filen och bilderna checkas inte in i git.
