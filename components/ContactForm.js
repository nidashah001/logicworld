// components/ContactForm.js

import React, { useState } from 'react';

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [status, setStatus] = useState(''); // To display submission status to the user
  const [isLoading, setIsLoading] = useState(false); // To disable the button during submission

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault(); // Prevent default browser form submission
    setIsLoading(true); // Set loading state to true
    setStatus('Sending your message...'); // Provide immediate feedback

    try {
      // Send a POST request to your Next.js API route
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData), // Convert form data to JSON string
      });

      const data = await response.json(); // Parse the JSON response from the API

      if (response.ok) {
        setStatus('Message sent successfully! Thank you for contacting us.');
        setFormData({ name: '', email: '', message: '' }); // Clear the form fields on success
      } else {
        // If the server responded with an error status (e.g., 400, 500)
        setStatus(`Error: ${data.message || 'Something went wrong on the server.'}`);
      }
    } catch (error) {
      // Handle network errors or issues with the fetch request itself
      console.error('Form submission failed:', error);
      setStatus('An error occurred. Please check your internet connection or try again later.');
    } finally {
      setIsLoading(false); // Reset loading state after submission attempt, regardless of outcome
    }
  };

  return (
    <div className="max-w-3xl mx-auto bg-gray-800 p-8 rounded-xl shadow-2xl backdrop-blur-sm bg-opacity-70 border border-gray-700">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="name" className="block text-gray-300 text-lg font-medium mb-2">Your Name</label> {/* Translated */}
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className="w-full p-4 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all duration-300"
            placeholder="Enter your full name" // Translated
            required
          />
        </div>
        <div>
          <label htmlFor="email" className="block text-gray-300 text-lg font-medium mb-2">Your Email</label> {/* Translated */}
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className="w-full p-4 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all duration-300"
            placeholder="email@example.com"
            required
          />
        </div>
        <div>
          <label htmlFor="message" className="block text-gray-300 text-lg font-medium mb-2">Your Message</label> {/* Translated */}
          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            rows="6"
            className="w-full p-4 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all duration-300"
            placeholder="What would you like to say?" // Translated
            required
          ></textarea>
        </div>
        <button
          type="submit"
          className="w-full py-4 px-6 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold text-lg rounded-lg shadow-xl hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 active:scale-95"
          disabled={isLoading} // Disable button while loading
        >
          {isLoading ? 'Sending...' : 'Send Message'} {/* Translated */}
        </button>
        {/* Display submission status with dynamic styling */}
        {status && (
          <p 
            className={`mt-4 text-center text-lg ${
              status.includes('successfully') ? 'text-green-400' : 'text-red-400'
            }`}
          >
            {status}
          </p>
        )}
      </form>
    </div>
  );
};

export default ContactForm;