!define MUI_BGCOLOR "101E2C"
!define MUI_TEXTCOLOR "EDF7FF"
!define MUI_INSTFILESPAGE_COLORS "BBE6FF 101E2C"
!define MUI_WELCOMEFINISHPAGE_BITMAP_STRETCH "FitControl"
!define MUI_HEADERIMAGE_BITMAP_STRETCH "FitControl"

!macro customInstallMode
  StrCpy $isForceCurrentInstall "1"
!macroend

!macro customWelcomePage
  !insertmacro skipPageIfUpdated
  !define MUI_WELCOMEPAGE_TITLE "KuroCore"
  !define MUI_WELCOMEPAGE_TEXT "Ваша библиотека Steam в одном окне.$\\r$\\n$\\r$\\nПосле установки выберите оформление, настройте масштаб и добавьте любимые обои.$\\r$\\n$\\r$\\nЛаунчер установится для текущего пользователя Windows."
  !insertmacro MUI_PAGE_WELCOME
!macroend
