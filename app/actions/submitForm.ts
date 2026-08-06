'use server';

import { GoogleSpreadsheet } from 'google-spreadsheet';
import { JWT } from 'google-auth-library';

export async function submitForm(formData: {
  name: string;
  countryCode: string;
  phone: string;
  email: string;
  compound: string;
}) {
  const SPREADSHEET_ID = process.env.GOOGLE_SPREADSHEET_ID;
  const CLIENT_EMAIL = process.env.GOOGLE_CLIENT_EMAIL;
  const PRIVATE_KEY = process.env.GOOGLE_PRIVATE_KEY;

  if (!SPREADSHEET_ID || !CLIENT_EMAIL || !PRIVATE_KEY) {
    console.error('Missing Google Sheets credentials in environment variables.');
    return { success: false, message: 'Server configuration error.' };
  }

  try {
    const serviceAccountAuth = new JWT({
      email: CLIENT_EMAIL,
      key: PRIVATE_KEY.replace(/\\n/g, '\n'), // handle newlines in private key
      scopes: ['https://www.googleapis.com/auth/spreadsheets'],
    });

    const doc = new GoogleSpreadsheet(SPREADSHEET_ID, serviceAccountAuth);
    await doc.loadInfo(); 
    
    // Assume we are writing to the first sheet
    const sheet = doc.sheetsByIndex[0]; 
    
    // Add row (ensure your spreadsheet has these exact column headers if it's the first time, 
    // or you can just push an array, but object is safer if headers are set up)
    await sheet.addRow({
      Date: new Date().toLocaleDateString('en-GB'),
      Name: formData.name,
      'Country Code': formData.countryCode,
      Phone: formData.phone,
      Email: formData.email,
      Compound: formData.compound,
    });

    return { success: true, message: 'Successfully submitted!' };
  } catch (error: unknown) {
    console.error('Error submitting to Google Sheets:', error);
    return { success: false, message: 'Failed to submit form. Please try again.' };
  }
}
