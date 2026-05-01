function doGet() {
  const now = new Date();
  // We want to show the NEXT month
  const nextMonthDate = new Date(now.getFullYear(), now.getMonth() + 1, 1);
  
  const monthName = nextMonthDate.toLocaleString('default', { month: 'long' });
  const year = nextMonthDate.getFullYear();

  const template = HtmlService.createTemplateFromFile('Index');
  
  // These MUST match the names used in the HTML
  template.monthName = monthName;
  template.year = year;
  template.daysInMonth = new Date(year, nextMonthDate.getMonth() + 1, 0).getDate();
  template.startDayIndex = nextMonthDate.getDay(); 

  return template.evaluate()
    .setTitle('Sitter Availability - ' + monthName)
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

function saveAvailability(data) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheets()[0];
  sheet.appendRow([data.sitterName, data.status, data.blackoutDates.join(", "), data.isKeen ? "YES" : "NO", new Date()]);
  return "Success! Thanks, " + data.sitterName + ". Your availability for " + data.monthName + " is recorded.";
}

function sendMonthlyReminder() {
  const now = new Date();
  const lastDay = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
  const fourthLastDay = lastDay - 3;

  if (now.getDate() === fourthLastDay) {
      const sitters = ["sitter1@example.com", "sitter2@example.com"]; // <--UPDATE THESE
  const appUrl = "YOUR_SCRIPT_URL_HERE"; // <--UPDATE THIS
    
    const nextMonth = new Date(now.getFullYear(), now.getMonth() + 1, 1).toLocaleString('default', { month: 'long' });
    
    MailApp.sendEmail({
      to: sitters.join(","),
      subject: "Action Required: Availability for " + nextMonth,
      body: "Hi team! Please fill out your availability for " + nextMonth + " here: " + appUrl
    });
  }
}
