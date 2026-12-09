# Page Reader for Windows x64

Install PageReader-Setup.exe and open Page Reader from Start. It runs a local server and opens your default browser. Use current Microsoft Edge or Chrome and the same browser profile each time. Choose your English PDF, then select Read aloud. Playback advances until the last page, including while the tab is in the background if Windows and the browser stay awake. Pause saves your place at the current passage. Reopen the same PDF to resume. Close the server console to exit completely.

The default engine uses an installed English Windows voice. In Windows Settings, install English speech support if there is no voice. Digital pages use PDF.js text extraction. Image-only pages use bundled English Tesseract OCR. Reading order and recognition depend on the PDF, especially for columns, tables and mixed image/text pages. For encrypted files, enter the book password when prompted.

In Voice settings choose Kokoro speech API to use a compatible service. Supply its documented full speech endpoint, key if needed, model and voice. One short passage at a time goes to that endpoint. A local Kokoro server can also be used with an HTTP localhost endpoint. The provider must accept OpenAI-style audio/speech JSON and return MP3 audio. Check provider pricing and retention before using it for a book. The key stays in memory. Audio for up to 128 recent passages and progress are stored in your local browser profile. Clear site data for 127.0.0.1:49731 to erase them. The original PDF stays in its folder.

Build with Node 22+, npm and NSIS 3. In this directory run `npm ci --os=win32 --cpu=x64 --ignore-scripts`, `node prepare.mjs`, then `makensis installer.nsi`. To test on Linux run `node server.mjs` and visit http://127.0.0.1:49731. This build uses the bundled Windows x64 Node runtime.

## Download a Windows build

In GitHub, open **Actions → Build Windows installer**, select a successful run for the revision you want, and download **PageReader-Windows-x64** under **Artifacts**. Extract the ZIP and run `PageReader-Setup.exe`. Changes to the reader or its workflow on `pdf-reader-windows` or `main` trigger a build.
