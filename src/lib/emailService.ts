export async function sendLeadEmail(data: { name: string; email: string; phone: string }) {
  const emailBody = `
New Lead Submission:

Name: ${data.name}
Email: ${data.email}
Phone: +91${data.phone}
Timestamp: ${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}
  `;

  // Using Web3Forms API for email sending
  const response = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      access_key: "YOUR_WEB3FORMS_KEY", // Replace with actual key
      subject: "New Lead - LinkedIn Growth Strategy",
      from_name: "Deepiotics Website",
      to: "hello.dbacoach@gmail.com",
      message: emailBody,
    }),
  });

  return response.json();
}

export async function saveToGoogleSheets(data: { name: string; email: string; phone: string }) {
  // Google Sheets integration via Apps Script Web App
  const response = await fetch("YOUR_GOOGLE_APPS_SCRIPT_URL", {
    method: "POST",
    mode: "no-cors",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      name: data.name,
      email: data.email,
      phone: `+91${data.phone}`,
      timestamp: new Date().toISOString(),
    }),
  });

  return response;
}
