import React from "react";

const PrivacyPolicy = () => {
  return (
    <div className="min-h-screen bg-gray-900 text-white flex justify-center items-center p-6">
      <div className="max-w-3xl w-full bg-gray-800 p-8 rounded-lg shadow-lg">
        <h1 className="text-3xl font-bold text-yellow-400 mb-6 text-center">
          Privacy Policy
        </h1>
        <p className="mb-4 text-gray-300">
          Welcome to our Privacy Policy page. Your privacy is critically important to us.
        </p>

        <h2 className="text-2xl font-semibold text-yellow-400 mt-6 mb-2">
          Information We Collect
        </h2>
        <p className="mb-4 text-gray-300">
          We collect various types of information to provide and improve our services.
          This includes personal details you provide, such as your name, email address,
          and any other details you input when using our platform.
        </p>

        <h2 className="text-2xl font-semibold text-yellow-400 mt-6 mb-2">
          How We Use Your Information
        </h2>
        <p className="mb-4 text-gray-300">
          Your information is used to enhance your experience, provide customer support,
          and improve our offerings. We may also use your data to send updates or
          promotional messages with your consent.
        </p>

        <h2 className="text-2xl font-semibold text-yellow-400 mt-6 mb-2">
          Sharing Your Information
        </h2>
        <p className="mb-4 text-gray-300">
          We respect your privacy and do not share your personal information with third
          parties, except as required by law or with your explicit consent.
        </p>

        <h2 className="text-2xl font-semibold text-yellow-400 mt-6 mb-2">
          Your Rights
        </h2>
        <p className="mb-4 text-gray-300">
          You have the right to access, correct, or delete your personal information at any
          time. Contact us if you have any concerns or requests regarding your data.
        </p>

        <h2 className="text-2xl font-semibold text-yellow-400 mt-6 mb-2">
          Changes to This Policy
        </h2>
        <p className="mb-4 text-gray-300">
          We may update our Privacy Policy from time to time. We encourage you to review
          this page periodically for any changes. Continued use of our services constitutes
          acceptance of our updated policies.
        </p>

        <p className="text-gray-400 text-center mt-6">
          If you have any questions about our Privacy Policy, feel free to contact us.
        </p>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
