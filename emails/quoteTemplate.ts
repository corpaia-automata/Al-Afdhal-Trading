export function quoteTemplate(data: {
  name: string;
  company: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}) {
  const { name, company, email, phone, subject, message } = data;

  return `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <title>New Quote Request</title>
      <style>
        body { font-family: Arial, sans-serif; background-color: #f5f5f5; color: #333; margin: 0; padding: 0; }
        .container { max-width: 600px; margin: 30px auto; background: #fff; padding: 20px; border-radius: 8px; box-shadow: 0 0 10px rgba(0,0,0,0.1); }
        h2 { color: #065987; margin-bottom: 20px; }
        p { line-height: 1.6; margin: 5px 0; }
        .footer { margin-top: 30px; font-size: 12px; color: #888; text-align: center; }
        .label { font-weight: bold; }
      </style>
    </head>
    <body>
      <div class="container">
        <h2>New Quote Request</h2>
        <p><span class="label">Name:</span> ${name}</p>
        <p><span class="label">Company:</span> ${company}</p>
        <p><span class="label">Email:</span> ${email}</p>
        <p><span class="label">Phone:</span> ${phone}</p>
        <p><span class="label">Subject:</span> ${subject}</p>
        <p><span class="label">Message:</span><br />${message}</p>
        <div class="footer">
          &copy; ${new Date().getFullYear()} Corpaia. All rights reserved.
        </div>
      </div>
    </body>
    </html>
  `;
}
