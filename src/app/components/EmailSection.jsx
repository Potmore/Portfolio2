"use client";
import React, { useState } from "react";
import emailjs from 'emailjs-com';
import Link from "next/link";
import Image from "next/image";

const EmailSection = () => {
  const [emailSubmitted, setEmailSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Initialize EmailJS with your public key
  React.useEffect(() => {
    emailjs.init("6W19PXx0jCAQBfzOa");
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    const templateParams = {
      from_name: e.target.name?.value || 'Portfolio Visitor',
      from_email: e.target.email.value,
      subject: e.target.subject.value,
      message: e.target.message.value,
      to_email: 'mbugwapatrik@gmail.com',
    };

    try {
      const result = await emailjs.send(
        'service_some0mk',      // Your Service ID
        'template_ckqfdvd',     // Your Template ID
        templateParams,
        '6W19PXx0jCAQBfzOa'     // Your Public Key
      );
      
      console.log('Email sent successfully!', result.text);
      setEmailSubmitted(true);
      e.target.reset();
      
      // Reset success message after 5 seconds
      setTimeout(() => {
        setEmailSubmitted(false);
      }, 5000);
      
    } catch (error) {
      console.error('Error sending email:', error);
      alert('Failed to send email. Please try again or contact me directly at mbugwapatrik@gmail.com');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section
      id="contact"
      className="grid md:grid-cols-2 my-12 md:my-12 py-24 gap-4 relative"
    >
      {/* Background Glow */}
      <div className="bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary-900 to-transparent rounded-full h-80 w-80 z-0 blur-lg absolute top-3/4 -left-4 transform -translate-x-1/2 -translate-1/2"></div>
      
      {/* Left Section */}
      <div className="z-10">
        <h5 className="text-xl font-bold text-white my-2">Let&apos;s Connect</h5>
        <p className="text-[#ADB7BE] mb-4 max-w-md">
          I&apos;m currently looking for new opportunities in full-stack development 
          and cloud computing. Whether you have a project in mind or just want to 
          discuss technology, I&apos;d love to hear from you!
        </p>

        {/* Contact Information */}
        <div className="mb-6 space-y-3">
          <div className="flex items-center group">
            <Image
              src="/phone.png"
              alt="Phone"
              width={20}
              height={20}
              className="mr-2 group-hover:scale-110 group-hover:brightness-125 transition-transform duration-200"
            />
            <Link 
              href="tel:+254700309829"
              className="text-[#ADB7BE] group-hover:text-primary-400 transition-colors"
            >
              +254 700 309 829
            </Link>
          </div>
          <div className="flex items-center group">
            <Image
              src="/gmail.png"
              alt="Email"
              width={20}
              height={20}
              className="mr-2 group-hover:scale-110 group-hover:brightness-125 transition-transform duration-200"
            />
            <Link 
              href="mailto:mbugwapatrik@gmail.com"
              className="text-[#ADB7BE] group-hover:text-primary-400 transition-colors"
            >
              mbugwapatrik@gmail.com
            </Link>
          </div>
        </div>

        {/* Social Links */}
        <div className="socials flex flex-row gap-4 mt-4">
          <Link 
            href="https://github.com/Potmore"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:scale-125 hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.5)] transition-transform duration-200"
          >
            <Image src="/github-icon.svg" alt="Github Icon" width={35} height={35} />
          </Link>
          <Link 
            href="https://www.linkedin.com/in/patrick-mbuguah-7b2459306"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:scale-125 hover:drop-shadow-[0_0_8px_rgba(0,119,181,0.7)] transition-transform duration-200"
          >
            <Image src="/linkedin-icon.svg" alt="Linkedin Icon" width={35} height={35} />
          </Link>
        </div>
      </div>

      {/* Right Section (Form) */}
      <div>
        {emailSubmitted ? (
          <div className="bg-green-500/10 border border-green-500/20 rounded-lg p-4">
            <p className="text-green-500 text-sm">
              ✅ Email sent successfully! I'll get back to you soon.
            </p>
          </div>
        ) : (
          <form className="flex flex-col" onSubmit={handleSubmit}>
            <div className="mb-6">
              <label
                htmlFor="name"
                className="text-white block mb-2 text-sm font-medium"
              >
                Your name (optional)
              </label>
              <input
                name="name"
                type="text"
                id="name"
                className="bg-[#18191E] border border-[#33353F] placeholder-[#9CA2A9] text-gray-100 text-sm rounded-lg block w-full p-2.5 focus:border-primary-500 focus:ring-1 focus:ring-primary-500"
                placeholder="John Doe"
              />
            </div>
            <div className="mb-6">
              <label
                htmlFor="email"
                className="text-white block mb-2 text-sm font-medium"
              >
                Your email *
              </label>
              <input
                name="email"
                type="email"
                id="email"
                required
                className="bg-[#18191E] border border-[#33353F] placeholder-[#9CA2A9] text-gray-100 text-sm rounded-lg block w-full p-2.5 focus:border-primary-500 focus:ring-1 focus:ring-primary-500"
                placeholder="your.email@example.com"
              />
            </div>
            <div className="mb-6">
              <label
                htmlFor="subject"
                className="text-white block text-sm mb-2 font-medium"
              >
                Subject *
              </label>
              <input
                name="subject"
                type="text"
                id="subject"
                required
                className="bg-[#18191E] border border-[#33353F] placeholder-[#9CA2A9] text-gray-100 text-sm rounded-lg block w-full p-2.5 focus:border-primary-500 focus:ring-1 focus:ring-primary-500"
                placeholder="Project Opportunity"
              />
            </div>
            <div className="mb-6">
              <label
                htmlFor="message"
                className="text-white block text-sm mb-2 font-medium"
              >
                Message *
              </label>
              <textarea
                name="message"
                id="message"
                required
                className="bg-[#18191E] border border-[#33353F] placeholder-[#9CA2A9] text-gray-100 text-sm rounded-lg block w-full p-2.5 focus:border-primary-500 focus:ring-1 focus:ring-primary-500"
                placeholder="Tell me about your project or just say hi..."
                rows="5"
              />
            </div>
            <button
              type="submit"
              disabled={isLoading}
              className="bg-primary-500 hover:bg-primary-600 disabled:bg-gray-600 disabled:cursor-not-allowed text-white font-medium py-2.5 px-5 rounded-lg w-full transition-colors"
            >
              {isLoading ? 'Sending...' : 'Send Message'}
            </button>
          </form>
        )}
      </div>
    </section>
  );
};

export default EmailSection;