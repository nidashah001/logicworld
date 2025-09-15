import fs from 'fs/promises';
import path from 'path';

export default async function handler(req, res) {
  if (req.method === 'POST') {
    const { name, email } = req.body;

    if (!name || !email) {
      return res.status(400).json({ message: 'Name and Email are necessary' });
    }

    // Basic email validation (you can add more robust validation)
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ message: 'Invalid email address.' });
    }

    const filePath = path.join(process.cwd(), 'data', 'subscribers.json');

    try {
      // Read existing subscribers
      const fileContents = await fs.readFile(filePath, 'utf8');
      const subscribers = JSON.parse(fileContents);

      // Check if email already exists
      if (subscribers.some(s => s.email === email)) {
        return res.status(409).json({ message: 'This email is already subscribed' });
      }

      // Add new subscriber
      subscribers.push({ name, email, subscribedAt: new Date().toISOString() });

      // Write updated subscribers back to the file
      await fs.writeFile(filePath, JSON.stringify(subscribers, null, 2));

      res.status(200).json({ message: 'Subscribed!', subscriber: { name, email } });
    } catch (error) {
      console.error('Subscription error:', error);
      // If file doesn't exist, create it with the first subscriber
      if (error.code === 'ENOENT') {
        try {
          const initialSubscribers = [{ name, email, subscribedAt: new Date().toISOString() }];
          await fs.writeFile(filePath, JSON.stringify(initialSubscribers, null, 2));
          return res.status(200).json({ message: 'Subscribed!', subscriber: { name, email } });
        } catch (writeError) {
          console.error('Error creating subscribers file:', writeError);
          return res.status(500).json({ message: 'Server error: Could not create subscriber file.' });
        }
      }
      res.status(500).json({ message: 'Server error: Could not subscribe.' });
    }
  } else {
    res.setHeader('Allow', ['POST']);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}