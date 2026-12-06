// Khởi động game
applyFont();
if (S.started) { log(`Tiếp tục con đường tu tiên: ${R().name} tầng ${S.layer}, ${S.age} tuổi.`, "gold"); if (S.battle) focusBattle(); }
render();
checkUpdateNotice();
