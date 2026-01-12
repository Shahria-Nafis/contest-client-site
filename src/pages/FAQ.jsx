import { useState } from 'react';
import { FaChevronDown, FaChevronUp } from 'react-icons/fa';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: "What is ContestHub?",
      answer: "ContestHub is a platform that allows creative individuals to discover, participate in, and manage contests across various categories like design, writing, business ideas, and gaming reviews. Users can win prizes by submitting their best work."
    },
    {
      question: "How do I register for a contest?",
      answer: "To register for a contest, first create an account on ContestHub. Then browse available contests, select one you're interested in, and click the 'Register' button. You'll need to make a payment to complete the registration."
    },
    {
      question: "What payment methods do you accept?",
      answer: "We currently accept payments through secure payment gateways. The payment process is quick, safe, and your transaction is encrypted to protect your financial information."
    },
    {
      question: "Can I create my own contests?",
      answer: "Yes! If you sign up as a Contest Creator, you can create and manage your own contests. You'll need to provide details like prize money, entry fee, deadline, and contest guidelines. An admin will review and approve your contest before it goes live."
    },
    {
      question: "How are winners decided?",
      answer: "Contest creators are responsible for selecting winners based on the contest criteria after the deadline has passed. Winners are announced on the platform, and prizes are distributed accordingly."
    },
    {
      question: "What happens after I submit my work?",
      answer: "After you submit your work, it will be reviewed by the contest creator. The creator will compare all submissions and declare a winner (or multiple winners if specified). You can track your submission status in your dashboard."
    },
    {
      question: "Can I edit or delete my submission?",
      answer: "You can edit your submission before the contest deadline. Once the deadline passes, submissions are locked and cannot be modified."
    },
    {
      question: "Is there a leaderboard to see top performers?",
      answer: "Yes! We have a dynamic leaderboard that ranks users based on the number of contests they've won. You can view this on our Leaderboard page to see the top performers."
    },
    {
      question: "What contest types are available?",
      answer: "We currently offer Image Design, Article Writing, Business Ideas, and Gaming Reviews contests. More categories may be added in the future."
    },
    {
      question: "How do I contact support?",
      answer: "You can reach out to our support team through the Contact page. We're here to help with any questions or issues you might encounter."
    }
  ];

  return (
    <div className="min-h-screen bg-base-100">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Frequently Asked Questions</h1>
          <p className="text-lg text-gray-600 dark:text-gray-400">Find answers to common questions about ContestHub</p>
        </div>

        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="card bg-base-200 shadow-sm">
              <div
                className="card-body p-0 cursor-pointer"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <div className="flex items-center justify-between p-6">
                  <h3 className="text-lg font-semibold text-left">{faq.question}</h3>
                  <div className="flex-shrink-0 ml-4 text-xl">
                    {openIndex === index ? <FaChevronUp /> : <FaChevronDown />}
                  </div>
                </div>
                
                {openIndex === index && (
                  <div className="px-6 pb-6 text-base text-gray-700 dark:text-gray-300 border-t border-base-300">
                    {faq.answer}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            Didn't find your answer? Contact us for more help.
          </p>
          <a href="/contact" className="btn btn-primary">
            Contact Support
          </a>
        </div>
      </div>
    </div>
  );
};

export default FAQ;
