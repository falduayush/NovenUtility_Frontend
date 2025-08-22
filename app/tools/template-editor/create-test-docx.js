// This is a utility script to help create a test DOCX file
// You can run this in the browser console to create a test file

function createTestDocx() {
  // Create a simple HTML content that can be converted to DOCX
  const content = `
    <html>
      <head>
        <meta charset="UTF-8">
        <title>Test Template</title>
      </head>
      <body>
        <h1>Sample Document Template</h1>
        
        <p>Dear {{ RecipientName }},</p>
        
        <p>I hope this letter finds you well. I am writing to inform you about the upcoming meeting scheduled for {{ MeetingDate }} at {{ MeetingLocation }}.</p>
        
        <h2>Meeting Details</h2>
        
        <p><strong>Date:</strong> {{ MeetingDate }}</p>
        <p><strong>Time:</strong> {{ MeetingTime }}</p>
        <p><strong>Location:</strong> {{ MeetingLocation }}</p>
        <p><strong>Agenda:</strong> {{ MeetingAgenda }}</p>
        
        <h2>Attendees</h2>
        
        <ul>
          <li>{{ Attendee1 }}</li>
          <li>{{ Attendee2 }}</li>
          <li>{{ Attendee3 }}</li>
        </ul>
        
        <h2>Important Notes</h2>
        
        <p>Please bring the following items to the meeting:</p>
        <ul>
          <li>{{ Item1 }}</li>
          <li>{{ Item2 }}</li>
          <li>{{ Item3 }}</li>
        </ul>
        
        <p>If you have any questions or need to reschedule, please contact {{ ContactPerson }} at {{ ContactEmail }} or {{ ContactPhone }}.</p>
        
        <h2>Company Information</h2>
        
        <p><strong>Company Name:</strong> {{ CompanyName }}</p>
        <p><strong>Department:</strong> {{ Department }}</p>
        <p><strong>Project:</strong> {{ ProjectName }}</p>
        
        <p>We look forward to seeing you at the meeting.</p>
        
        <p>Best regards,<br>
        {{ SenderName }}<br>
        {{ SenderTitle }}<br>
        {{ CompanyName }}</p>
        
        <hr>
        <p><em>This document was generated on {{ GenerationDate }} using the FileFlow Template Editor.</em></p>
      </body>
    </html>
  `;

  // Create a blob with the HTML content
  const blob = new Blob([content], { type: 'text/html' });
  
  // Create a download link
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'test-template.html';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  
  console.log('Test HTML file created! You can convert this to DOCX using an online converter or Word.');
  console.log('Variables in this template:');
  console.log('- RecipientName');
  console.log('- MeetingDate');
  console.log('- MeetingTime');
  console.log('- MeetingLocation');
  console.log('- MeetingAgenda');
  console.log('- Attendee1, Attendee2, Attendee3');
  console.log('- Item1, Item2, Item3');
  console.log('- ContactPerson, ContactEmail, ContactPhone');
  console.log('- CompanyName, Department, ProjectName');
  console.log('- SenderName, SenderTitle');
  console.log('- GenerationDate');
}

// Instructions for creating a DOCX file:
console.log(`
To create a test DOCX file:

1. Run createTestDocx() in the console to download an HTML file
2. Open the HTML file in Microsoft Word or Google Docs
3. Save it as a .docx file
4. Upload the .docx file to the template editor

Alternative method:
1. Open Microsoft Word
2. Copy and paste this content:
   Dear {{ RecipientName }},
   
   I hope this letter finds you well. I am writing to inform you about the upcoming meeting scheduled for {{ MeetingDate }} at {{ MeetingLocation }}.
   
   Meeting Details:
   Date: {{ MeetingDate }}
   Time: {{ MeetingTime }}
   Location: {{ MeetingLocation }}
   Agenda: {{ MeetingAgenda }}
   
   Attendees:
   - {{ Attendee1 }}
   - {{ Attendee2 }}
   - {{ Attendee3 }}
   
   Please bring: {{ Item1 }}, {{ Item2 }}, {{ Item3 }}
   
   Contact: {{ ContactPerson }} at {{ ContactEmail }} or {{ ContactPhone }}
   
   Company: {{ CompanyName }}
   Department: {{ Department }}
   Project: {{ ProjectName }}
   
   Best regards,
   {{ SenderName }}
   {{ SenderTitle }}
   {{ CompanyName }}
   
   Generated on {{ GenerationDate }}
3. Save as .docx file
4. Upload to template editor
`);

// Make the function available globally
window.createTestDocx = createTestDocx;




