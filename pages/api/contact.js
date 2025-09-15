// pages/api/contact.js

import fs from 'fs'; // Node.js file system module for reading/writing files
import path from 'path'; // Node.js path module for working with file and directory paths

export default async function handler(req, res) {
  // Check if the request method is POST
  if (req.method === 'POST') {
    // Extract data from the request body
    const { name, email, message } = req.body;

    // Basic server-side validation
    if (!name || !email || !message) {
      // If any required field is missing, send a 400 Bad Request response
      return res.status(400).json({ message: 'All fields (Name, Email, Message) are required.' });
    }

    // Define the path to your data folder
    // process.cwd() gets the current working directory (your project root)
    // It's recommended to place the 'data' folder at the root of your project,
    // NOT inside 'public' or 'pages' directories, as it's not meant for public access.
    const dataFolderPath = path.join(process.cwd(), 'data'); 

    // Ensure the data folder exists. If not, create it.
    if (!fs.existsSync(dataFolderPath)) {
      try {
        fs.mkdirSync(dataFolderPath, { recursive: true }); // `recursive: true` creates parent directories if they don't exist
      } catch (error) {
        console.error('Failed to create data folder:', error);
        return res.status(500).json({ message: 'Server error: Could not prepare data storage.' });
      }
    }

    // Define the file path for saving submissions within the data folder
    const filePath = path.join(dataFolderPath, 'submissions.csv'); // You can also choose .json or .txt

    // Format the data for CSV.
    // Important: To handle commas and double quotes within user input in CSV,
    // we replace internal double quotes with two double quotes (CSV escaping)
    // and then wrap the entire field in double quotes.
    const escapedName = `"${name.replace(/"/g, '""')}"`;
    const escapedEmail = `"${email.replace(/"/g, '""')}"`;
    const escapedMessage = `"${message.replace(/"/g, '""')}"`;
    const timestamp = new Date().toISOString(); // Get current timestamp in ISO format

    // Construct the new data row for the CSV file
    const newDataRow = `${timestamp},${escapedName},${escapedEmail},${escapedMessage}\n`;

    try {
      // Check if the file exists to decide whether to write a header or just append data
      const fileExists = fs.existsSync(filePath);

      // If the file does not exist, write the CSV header first
      if (!fileExists) {
        const header = "Timestamp,Name,Email,Message\n";
        fs.writeFileSync(filePath, header, { encoding: 'utf8' });
      }

      // Append the new data row to the file
      fs.appendFileSync(filePath, newDataRow, { encoding: 'utf8' });

      // Send a success response back to the client
      return res.status(200).json({ message: 'Message sent and saved successfully!' });
    } catch (error) {
      console.error('Failed to write submission to file:', error);
      // If there's an error writing the file, send a 500 Internal Server Error response
      return res.status(500).json({ message: 'Failed to save your message due to a server error. Please try again.' });
    }
  } else {
    // If any other HTTP method (like GET) is used, return 405 Method Not Allowed
    res.setHeader('Allow', ['POST']); // Inform the client that only POST is allowed
    return res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}