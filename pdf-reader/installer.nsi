Unicode true
Name "Page Reader"
OutFile "PageReader-Setup.exe"
RequestExecutionLevel user
InstallDir "$LOCALAPPDATA\Programs\Page Reader"
Page instfiles
UninstPage uninstConfirm
UninstPage instfiles
Section
  SetOutPath "$INSTDIR"
  File "node_modules\node-win-x64\bin\node.exe"
  File "server.mjs"
  File "README.md"
  File "licenses\node.txt"
  SetOutPath "$INSTDIR\web"
  File /r "web\*"
  SetOutPath "$INSTDIR"
  WriteUninstaller "$INSTDIR\Uninstall.exe"
  CreateShortcut "$SMPROGRAMS\Page Reader.lnk" "$INSTDIR\node.exe" '"$INSTDIR\server.mjs"' "" 0 SW_SHOWMINIMIZED
  WriteRegStr HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\PageReader" "DisplayName" "Page Reader"
  WriteRegStr HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\PageReader" "UninstallString" '"$INSTDIR\Uninstall.exe"'
SectionEnd
Section "Uninstall"
  Delete "$SMPROGRAMS\Page Reader.lnk"
  Delete "$INSTDIR\node.exe"
  Delete "$INSTDIR\server.mjs"
  Delete "$INSTDIR\README.md"
  Delete "$INSTDIR\node.txt"
  Delete "$INSTDIR\Uninstall.exe"
  RMDir /r "$INSTDIR\web\vendor"
  Delete "$INSTDIR\web\index.html"
  Delete "$INSTDIR\web\app.mjs"
  Delete "$INSTDIR\web\book.mjs"
  RMDir "$INSTDIR\web"
  RMDir "$INSTDIR"
  DeleteRegKey HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\PageReader"
SectionEnd
