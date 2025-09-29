// templates/template1/components/Contact/Contact.jsx
import React from 'react';

const Contact = ({ 
  sectionTitle = {
    value: "Get In Touch",
    style: {}
  },
  description = {
    value: "We'd love to hear from you! Send us a message and we'll respond as soon as possible.",
    style: {}
  },
  sectionBackground = {
    value: "linear-gradient(to bottom right, #f8fafc, #f1f5f9)",
    style: {}
  },
  formFields = {
    name: {
      label: { value: "Full Name", style: {} },
      placeholder: { value: "Enter your full name", style: {} },
      required: true
    },
    email: {
      label: { value: "Email Address", style: {} },
      placeholder: { value: "Enter your email", style: {} },
      required: true
    },
    phone: {
      label: { value: "Phone Number", style: {} },
      placeholder: { value: "Enter your phone number", style: {} },
      required: false
    },
    message: {
      label: { value: "Message", style: {} },
      placeholder: { value: "Tell us how we can help you...", style: {} },
      required: true
    }
  },
  submitButton = {
    value: "Send Message",
    style: {}
  },
  successMessage = {
    value: "Thank you! Your message has been sent successfully.",
    style: {}
  },
  errorMessage = {
    value: "Sorry, there was an error sending your message. Please try again.",
    style: {}
  },
  extraStyles = {
    colors: {},
    extraColors: {},
    fonts: { primary: "Arial, sans-serif", secondary: "Georgia, serif" }
  },
  // Backend integration props
  projectId = null,
  apiBaseUrl = null
}) => {
  // Use vanilla JavaScript instead of React hooks for better compatibility
  const handleInputChange = (e) => {
    // No need to manage state, form values are handled by the DOM
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Get form data from DOM
    const form = e.target;
    const formData = new FormData(form);
    const name = formData.get('name')?.trim() || '';
    const email = formData.get('email')?.trim() || '';
    const phone = formData.get('phone')?.trim() || '';
    const message = formData.get('message')?.trim() || '';
    
    // Removed strict validation - let backend handle it
    if (!projectId || !apiBaseUrl) {
      console.warn("Missing required props:", { projectId, apiBaseUrl });
      showToast('error', 'Form submission not available');
      return;
    }

    // Show loading state with spinner
    const submitButton = form.querySelector('button[type="submit"]');
    const originalContent = submitButton?.innerHTML;
    if (submitButton) {
      submitButton.innerHTML = `
        <svg class="animate-spin -ml-1 mr-3 h-5 w-5 text-white inline" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
          <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
        Sending...
      `;
      submitButton.disabled = true;
    }

    try {
      const response = await fetch(`${apiBaseUrl}/v1/form-submissions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          project_id: projectId,
          email: email,
          form_type: 'contact',
          form_data: {
            firstName: name.split(' ')[0] || name, // Split name into firstName
            lastName: name.split(' ').slice(1).join(' ') || '', // Rest as lastName
            mobileNumber: phone || '', // Use phone as mobileNumber
            email: email,
            message: message,
            source: 'contact_form',
            timestamp: new Date().toISOString()
          }
        }),
      });

      if (response.ok) {
        // Show success state with checkmark
        if (submitButton) {
          submitButton.innerHTML = `
            <svg class="animate-bounce h-5 w-5 text-white inline mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
            </svg>
            Message Sent!
          `;
          submitButton.style.backgroundColor = '#10b981'; // green-500
        }
        
        showToast('success', 'Thank you! Your message has been sent successfully.');
        form.reset();
        
        // Reset button after 3 seconds
        setTimeout(() => {
          if (submitButton) {
            submitButton.innerHTML = originalContent || 'Send Message';
            submitButton.disabled = false;
            submitButton.style.backgroundColor = ''; // Reset to original color
          }
        }, 3000);
      } else {
        showToast('error', 'Sorry, there was an error sending your message. Please try again.');
        // Reset button on error
        if (submitButton) {
          submitButton.innerHTML = originalContent || 'Send Message';
          submitButton.disabled = false;
        }
      }
    } catch (error) {
      console.error('Form submission error:', error);
      showToast('error', 'Network error. Please try again.');
      // Reset button on error
      if (submitButton) {
        submitButton.innerHTML = originalContent || 'Send Message';
        submitButton.disabled = false;
      }
    }
  };

  // Helper functions for toast notifications
  const showToast = (type, message) => {
    // Create and dispatch a custom event for toast notifications
    const toastEvent = new CustomEvent('showToast', {
      detail: { type, message }
    });
    window.dispatchEvent(toastEvent);
  };

  return (
    <section 
      id="contact"
      data-component="Contact" 
      data-element-type='[{"type":"style","index_path":"sectionBackground.style"}]'
      className="py-16 sm:py-20"
      style={{ 
        fontFamily: extraStyles.fonts.primary,
        backgroundColor: extraStyles.colors.background || sectionBackground.value
      }}
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 sm:mb-16">
          <h2 
            data-element-type='[{"type":"text","index_path":"sectionTitle.value"},{"type":"style","index_path":"sectionTitle.style"}]'
            className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-4 sm:mb-6"
            style={{
              color: extraStyles.colors.foreground,
              ...sectionTitle.style
            }}
          >
            {sectionTitle.value}
          </h2>
          <p 
            data-element-type='[{"type":"text","index_path":"description.value"},{"type":"style","index_path":"description.style"}]'
            className="text-base sm:text-lg md:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed px-4"
            style={description.style}
          >
            {description.value}
          </p>
        </div>

        {/* Contact Form */}
        <div className="max-w-2xl mx-auto">
          <div 
            className="rounded-2xl shadow-lg p-6 sm:p-8"
            style={{
              backgroundColor: extraStyles.colors.cardBackground || '#ffffff',
              color: extraStyles.colors.cardText || '#000000'
            }}
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name Field */}
              <div>
                <label 
                  htmlFor="name"
                  data-element-type='[{"type":"text","index_path":"formFields.name.label.value"},{"type":"style","index_path":"formFields.name.label.style"}]'
                  className="block text-sm sm:text-base font-medium text-gray-700 mb-2"
                  style={{
                    color: extraStyles.colors.foreground,
                    ...formFields.name.label.style
                  }}
                >
                  {formFields.name.label.value}
                  {formFields.name.required && <span className="text-red-500 ml-1">*</span>}
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  data-element-type='[{"type":"text","index_path":"formFields.name.placeholder.value"},{"type":"style","index_path":"formFields.name.placeholder.style"}]'
                  placeholder={formFields.name.placeholder.value}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-colors duration-200 text-sm sm:text-base"
                  style={{
                    backgroundColor: extraStyles.colors.cardBackground || '#ffffff',
                    color: extraStyles.colors.cardText || '#000000',
                    ...formFields.name.placeholder.style
                  }}
                  required={formFields.name.required}
                />
              </div>

              {/* Email Field */}
              <div>
                <label 
                  htmlFor="email"
                  data-element-type='[{"type":"text","index_path":"formFields.email.label.value"},{"type":"style","index_path":"formFields.email.label.style"}]'
                  className="block text-sm sm:text-base font-medium text-gray-700 mb-2"
                  style={{
                    color: extraStyles.colors.foreground,
                    ...formFields.email.label.style
                  }}
                >
                  {formFields.email.label.value}
                  {formFields.email.required && <span className="text-red-500 ml-1">*</span>}
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  data-element-type='[{"type":"text","index_path":"formFields.email.placeholder.value"},{"type":"style","index_path":"formFields.email.placeholder.style"}]'
                  placeholder={formFields.email.placeholder.value}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-colors duration-200 text-sm sm:text-base"
                  style={{
                    backgroundColor: extraStyles.colors.cardBackground || '#ffffff',
                    color: extraStyles.colors.cardText || '#000000',
                    ...formFields.email.placeholder.style
                  }}
                  required={formFields.email.required}
                />
              </div>

              {/* Phone Field */}
              <div>
                <label 
                  htmlFor="phone"
                  data-element-type='[{"type":"text","index_path":"formFields.phone.label.value"},{"type":"style","index_path":"formFields.phone.label.style"}]'
                  className="block text-sm sm:text-base font-medium text-gray-700 mb-2"
                  style={{
                    color: extraStyles.colors.foreground,
                    ...formFields.phone.label.style
                  }}
                >
                  {formFields.phone.label.value}
                  {formFields.phone.required && <span className="text-red-500 ml-1">*</span>}
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  data-element-type='[{"type":"text","index_path":"formFields.phone.placeholder.value"},{"type":"style","index_path":"formFields.phone.placeholder.style"}]'
                  placeholder={formFields.phone.placeholder.value}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-colors duration-200 text-sm sm:text-base"
                  style={{
                    backgroundColor: extraStyles.colors.cardBackground || '#ffffff',
                    color: extraStyles.colors.cardText || '#000000',
                    ...formFields.phone.placeholder.style
                  }}
                  required={formFields.phone.required}
                />
              </div>

              {/* Message Field */}
              <div>
                <label 
                  htmlFor="message"
                  data-element-type='[{"type":"text","index_path":"formFields.message.label.value"},{"type":"style","index_path":"formFields.message.label.style"}]'
                  className="block text-sm sm:text-base font-medium text-gray-700 mb-2"
                  style={{
                    color: extraStyles.colors.foreground,
                    ...formFields.message.label.style
                  }}
                >
                  {formFields.message.label.value}
                  {formFields.message.required && <span className="text-red-500 ml-1">*</span>}
                </label>
                <textarea
                  id="message"
                  name="message"
                  data-element-type='[{"type":"text","index_path":"formFields.message.placeholder.value"},{"type":"style","index_path":"formFields.message.placeholder.style"}]'
                  placeholder={formFields.message.placeholder.value}
                  rows={5}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-colors duration-200 resize-vertical text-sm sm:text-base"
                  style={{
                    backgroundColor: extraStyles.colors.cardBackground || '#ffffff',
                    color: extraStyles.colors.cardText || '#000000',
                    ...formFields.message.placeholder.style
                  }}
                  required={formFields.message.required}
                />
              </div>

              {/* Submit Button */}
              <div className="pt-2">
                <button
                  type="submit"
                  data-element-type='[{"type":"text","index_path":"submitButton.value"},{"type":"style","index_path":"submitButton.style"}]'
                  className="w-full sm:w-auto sm:min-w-[160px] bg-pink-600 hover:bg-pink-700 disabled:bg-pink-400 text-white font-medium py-3 px-6 rounded-lg transition-colors duration-200 disabled:cursor-not-allowed text-sm sm:text-base"
                  style={{ 
                    backgroundColor: extraStyles.colors.primary,
                    ...submitButton.style
                  }}
                >
                  {submitButton.value}
                </button>
              </div>

              {/* Status Messages will be dynamically inserted here by JavaScript */}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact; 