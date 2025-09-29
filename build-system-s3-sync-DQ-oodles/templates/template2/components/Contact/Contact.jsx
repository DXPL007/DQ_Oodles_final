import React from 'react';

const Contact = ({
  sectionTitle = {
    value: "CONTACT US",
    style: {}
  },
  mainTitle = {
    value: "Get in ",
    style: {}
  },
  highlightedText = {
    value: "touch",
    style: {}
  },
  titleEnd = {
    value: " with us",
    style: {}
  },
  description = {
    value: "Connect with our team for tailored social media marketing solutions that elevate your brand, engage your audience, and drive results.",
    style: {}
  },
  formFields = {
    firstName: {
      label: { value: "First name", style: {} },
      placeholder: { value: "First name", style: {} },
      required: true
    },
    lastName: {
      label: { value: "Last name", style: {} },
      placeholder: { value: "Last name", style: {} },
      required: true
    },
    mobileNumber: {
      label: { value: "Enter your mobile no.", style: {} },
      placeholder: { value: "Enter your mobile no.", style: {} },
      required: true
    },
    email: {
      label: { value: "Enter your e-mail", style: {} },
      placeholder: { value: "Enter your e-mail", style: {} },
      required: true
    },
    message: {
      label: { value: "Write message...", style: {} },
      placeholder: { value: "Write message...", style: {} },
      required: true
    }
  },
  submitButton = {
    value: "Submit Message",
    style: {},
    action: {
      type: "submit_form",
      name: "Contact Form Submission",
      target: "/v1/form-submissions",
      options: {
        form_type: "contact_form"
      }
    }
  },
  sectionBackground = {
    value: extraStyles.colors.background, // Changed from "#000000" to use extraStyles
    style: { /* backgroundColor: extraStyles.colors.background */ } // Commented out to avoid override
  },
  extraStyles = {
    colors: {
      primary: "#9EF01A",
      secondary: "#4ecdc4",
      background: "#000000",
      foreground: "#FFFFFF",
      accent: "#9EF01A"
    },
    extraColors: {},
    fonts: { primary: "Inter, sans-serif", secondary: "Georgia, serif" }
  },
  projectId = null,
  apiBaseUrl = null,
  projectSettings = null
}) => {

  const showToast = (type, message) => {
    const toastEvent = new CustomEvent('showToast', {
      detail: { type, message }
    });
    window.dispatchEvent(toastEvent);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    console.log("Contact form submission initiated.");

    const form = e.target;
    const formData = new FormData(form);
    const data = {};
    for (let [key, value] of formData.entries()) {
      data[key] = value;
    }

    // Removed strict validation - let backend handle it
    if (!projectId || !apiBaseUrl) {
      console.warn("Missing required props:", { projectId, apiBaseUrl });
      showToast('error', 'Form submission not available.');
      return;
    }

    const submitBtn = form.querySelector('button[type="submit"]');
    const originalBtnContent = submitBtn.innerHTML;
    if (submitBtn) {
      submitBtn.innerHTML = `
        <svg class="animate-spin h-4 w-4 inline" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
          style="color: ${extraStyles.colors.buttonText || extraStyles.colors.background}"
        >
          <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
          <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
        Submitting...
      `;
      submitBtn.disabled = true;
    }

    fetch(`${apiBaseUrl}${submitButton?.action?.target || '/v1/form-submissions'}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        project_id: projectId,
        form_type: submitButton?.action?.options?.form_type || 'contact_form',
        form_data: {
          ...data,
          source: 'contact_page_form',
          timestamp: new Date().toISOString()
        }
      }),
    })
    .then(response => {
      if (response.ok) {
        if (submitBtn) {
          submitBtn.innerHTML = `
            <svg class="animate-bounce h-4 w-4 inline" fill="none" stroke="currentColor" viewBox="0 0 24 24"
              style="color: ${extraStyles.colors.buttonText || extraStyles.colors.background}"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
            </svg>
          `;
          submitBtn.style.backgroundColor = extraStyles.colors.primary;
        }
        showToast('success', 'Your message has been sent successfully!');
        form.reset();
        setTimeout(() => {
          if (submitBtn) {
            submitBtn.innerHTML = originalBtnContent;
            submitBtn.disabled = false;
            submitBtn.style.backgroundColor = extraStyles.colors.primary;
          }
        }, 3000);
      } else {
        showToast('error', 'Failed to send your message. Please try again.');
        if (submitBtn) {
          submitBtn.innerHTML = originalBtnContent;
          submitBtn.disabled = false;
        }
      }
    })
    .catch(error => {
      console.error('Contact form submission error:', error);
      showToast('error', 'Network error. Please try again.');
      if (submitBtn) {
        submitBtn.innerHTML = originalBtnContent;
        submitBtn.disabled = false;
      }
    });
  };

  return (
    <section
      id="contact"
      data-component="Contact"
      style={{
        fontFamily: extraStyles.fonts.primary,
        backgroundColor: extraStyles.colors.background,
        // ...sectionBackground?.style // Commented out to prevent override
      }}
      className="py-16 md:py-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p
            data-element-type='[{"type":"text","index_path":"sectionTitle.value"},{"type":"style","index_path":"sectionTitle.style"}]'
            className="text-lime-400 uppercase tracking-widest text-sm mb-2"
            style={sectionTitle?.style || {}}
          >
            {sectionTitle?.value || "CONTACT US"}
          </p>
          <h2
            className="text-white text-4xl md:text-5xl font-bold leading-tight mb-4"
            style={mainTitle?.style || {}}
            data-element-type='[{"type":"text","index_path":"mainTitle.value"},{"type":"style","index_path":"mainTitle.style"}]'
          >
            {mainTitle?.value || "Get in "}{" "}
            <span
              style={{ color: extraStyles.colors.primary }}
              data-element-type='[{"type":"text","index_path":"highlightedText.value"},{"type":"style","index_path":"highlightedText.style"}]'
            >
              {highlightedText?.value || "touch"}
            </span>
            <span
              style={titleEnd?.style || {}}
              data-element-type='[{"type":"text","index_path":"titleEnd.value"},{"type":"style","index_path":"titleEnd.style"}]'
            >
              {titleEnd?.value || " with us"}
            </span>
          </h2>
          <p
            data-element-type='[{"type":"text","index_path":"description.value"},{"type":"style","index_path":"description.style"}]'
            className="text-gray-400 text-lg mx-auto max-w-2xl"
            style={description?.style || {}}
          >
            {description?.value || "Connect with our team for tailored social media marketing solutions that elevate your brand, engage your audience, and drive results."}
          </p>
        </div>

        <div className="max-w-4xl mx-auto bg-black border border-gray-700 rounded-2xl p-8 md:p-12">
          <form onSubmit={handleFormSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="col-span-1">
              <label htmlFor="firstName" className="sr-only">
                {formFields.firstName.label.value || "First Name"}
              </label>
              <input
                type="text"
                id="firstName"
                name="firstName"
                placeholder={formFields.firstName.placeholder.value || "First name"}
                className="w-full px-5 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-lime-500"
                required={formFields.firstName.required}
                style={formFields.firstName.placeholder.style || {}}
              />
            </div>
            <div className="col-span-1">
              <label htmlFor="lastName" className="sr-only">
                {formFields.lastName.label.value || "Last Name"}
              </label>
              <input
                type="text"
                id="lastName"
                name="lastName"
                placeholder={formFields.lastName.placeholder.value || "Last name"}
                className="w-full px-5 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-lime-500"
                required={formFields.lastName.required}
                style={formFields.lastName.placeholder.style || {}}
              />
            </div>
            <div className="col-span-1">
              <label htmlFor="mobileNumber" className="sr-only">
                {formFields.mobileNumber.label.value || "Enter your mobile no."}
              </label>
              <input
                type="tel"
                id="mobileNumber"
                name="mobileNumber"
                placeholder={formFields.mobileNumber.placeholder.value || "Enter your mobile no."}
                className="w-full px-5 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-lime-500"
                required={formFields.mobileNumber.required}
                style={formFields.mobileNumber.placeholder.style || {}}
              />
            </div>
            <div className="col-span-1">
              <label htmlFor="email" className="sr-only">
                {formFields.email.label.value || "Enter your e-mail"}
              </label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder={formFields.email.placeholder.value || "Enter your e-mail"}
                className="w-full px-5 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-lime-500"
                required={formFields.email.required}
                style={formFields.email.placeholder.style || {}}
              />
            </div>
            <div className="md:col-span-2">
              <label htmlFor="message" className="sr-only">
                {formFields.message.label.value || "Write message..."}
              </label>
              <textarea
                id="message"
                name="message"
                rows="6"
                placeholder={formFields.message.placeholder.value || "Write message..."}
                className="w-full px-5 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-lime-500 resize-none"
                required={formFields.message.required}
                style={formFields.message.placeholder.style || {}}
              ></textarea>
            </div>
            <div className="md:col-span-2 text-center">
              <button
                type="submit"
                className="inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-lime-500 transition-colors duration-200"
                style={{
                  backgroundColor: extraStyles.colors.primary,
                  color: extraStyles.colors.buttonText || extraStyles.colors.background,
                  ...submitButton?.style
                }}
              >
                {submitButton?.value || "Submit Message"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact; 