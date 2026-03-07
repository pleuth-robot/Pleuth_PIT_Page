import React, { useState } from 'react';
import { Textarea } from './ui/textarea';
import { Button } from './ui/button';
import emailjs from 'emailjs-com';
import toast from 'react-hot-toast';
import { EMAIL_CONFIG } from '@/lib/constants/email';

type Props = {};

function ScheduleDemo({}: Props) {
  const [email, setEmail] = useState<string>('');
  const [message, setMessage] = useState<string>('');

  const clearForm = () => {
    setEmail('');
    setMessage('');
  };

  const handleSubmit = () => {
    // EmailJS send function
    emailjs.send(
      EMAIL_CONFIG.SERVICE_ID!,
      EMAIL_CONFIG.USER_TEMPLATE_ID!,
      { 
        to_email: email, 
        message: message,
        reply_to: EMAIL_CONFIG.COMPANY_EMAIL
      },
      EMAIL_CONFIG.USER_ID
    ).then(
      (response) => {
        toast.success('Demo scheduled');
        clearForm();
      },
      (error) => {
        toast.error('Failed to schedule demo');
      }
    );

    // Send email to the company
    emailjs.send(
      EMAIL_CONFIG.SERVICE_ID!,
      EMAIL_CONFIG.COMPANY_TEMPLATE_ID!,
      { 
        to_email: EMAIL_CONFIG.COMPANY_EMAIL, 
        from_email: email,
        message: message,
      },
      EMAIL_CONFIG.USER_ID
    ).then(
      (response) => {
        toast.success('Schedule sent to company');
      },
      (error) => {
        toast.error('Unable to send demo to company', error);
      }
    );
  };

  return (
    <section id="schedule-demo" className="w-full flex flex-col items-center py-16 md:py-20">
      <div className="content-wrap w-full">
        <div className="flex flex-col items-center max-w-2xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-semibold mb-8 text-gray-900">Schedule a Demo</h2>
          <div className="w-full space-y-4">
            <input
              type="email"
              placeholder="Enter your email address"
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-base text-gray-900 placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-pleuth-accent"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <Textarea
              className="w-full rounded-lg min-h-[120px]"
              placeholder="Write your message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
            <Button
              variant="brand"
              size="lg"
              className="w-full"
              onClick={handleSubmit}
            >
              Schedule a Demo
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ScheduleDemo;
