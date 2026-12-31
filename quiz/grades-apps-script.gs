// يستقبل درجات اختبارات ALC ويضيفها صف جديد في الجدول
function doPost(e) {
  const sh = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  if (sh.getLastRow() === 0) {
    sh.appendRow(['الوقت', 'اسم الطالب', 'الاختبار', 'الدرجة', 'من', 'النسبة %', 'الكلمات', 'القواعد', 'الأضداد', 'الأخطاء']);
    sh.setFrozenRows(1);
  }
  const d = JSON.parse(e.postData.contents);
  const clean = v => { v = String(v == null ? '' : v).slice(0, 5000); return /^[=+\-@]/.test(v) ? "'" + v : v; };
  sh.appendRow([new Date(), clean(d.name), clean(d.quiz), Number(d.score) || 0, Number(d.total) || 0,
                Number(d.pct) || 0, clean(d.v), clean(d.g), clean(d.o), clean(d.wrong)]);
  return ContentService.createTextOutput('ok');
}
