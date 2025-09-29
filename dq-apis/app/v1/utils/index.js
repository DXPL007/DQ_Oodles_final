const axios = require("axios");
//const { Company } = require('app/models');
const PEXELS_API_BASE_URL = process.env.PEXELS_API_BASE_URL || 'https://api.pexels.com/v1';
/**
 * Handles errors and sends an appropriate response
 *
 * @param {Error} error - The error object
 * @param {Object} req - The request object
 * @param {Object} res - The response object
 */
exports.handleError = (error, req, res, data = null) => {
  if (error.details) {
    // Joi validations
    error.details.map((item) => {
      res.status(400).send({
        message: item.message.replace(/"/g, ""),
        error: true,
      });
    });
  } else if (error.error) {
    // Sequeilze model errors
    res.status(400).send({
      message: error.error.message,
      error: true,
    });
  } else if (error.errors) {
    // Sequeilze model errors
    res.status(400).send({
      message: error.errors[0].message,
      error: true,
    });
  } else if (error.original) {
    // Sequeilze model errors
    res.status(400).send({
      message: error.original.detail
        ? error.original.detail
        : `Database error code - ${error.original.code}`,
      error: true,
    });
  } else if (data) {
    res.status(400).send({
      ...data,
      message: error.message ? error.message : error,
      error: true,
    });
  } else {
    res.status(400).send({
      message: error.stack ? error.stack : error,
      error: true,
    });
  }

  return;
};

/**
 * Handles the response to an HTTP request based on the request method
 * For POST, PUT, and DELETE methods, it includes additional data in the response
 *
 * @param {Object} res - Express response object
 * @param {Object} params - Parameters to be included in the response
 */
exports.handleResponse = (res, params) => {
  if (
    res.req.method === "POST" ||
    res.req.method === "PUT" ||
    res.req.method === "DELETE"
  ) {
    res.status(200).send(
      params?.data
        ? {
          data: params?.data,
          message: params.message,
          error: false,
        }
        : {
          ...params,
          error: false,
        }
    );
    return;
  } else {
    res.status(200).send(params.data);
    return;
  }
};

/**
 * A utility function for generating a random One-Time Password (OTP) of a specified length
 * @returns {string} - The generated OTP
 */
exports.generateOTP = () => {
  const digits = "0123456789";
  const otpLength = 6;
  let otp = "";

  for (let i = 1; i <= otpLength; i++) {
    var index = Math.floor(Math.random() * digits.length);
    otp = otp + digits[index];
  }

  return otp;
};

/**
 *
 * @param {*} name
 * @returns
 */
exports.getSlug = (name) => {
  // Add safety check for undefined/null name
  if (!name || typeof name !== 'string') {
    console.warn('getSlug received invalid input:', name);
    return 'page'; // fallback slug
  }

  const slug = name
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");

  return slug || 'page'; // fallback if slug becomes empty
};

/**
 * Check if the valid email
 * @param {*} email
 * @returns
 */
exports.isValidEmail = (email) => {
  const Joi = require("joi");

  const { error } = Joi.string().email().trim().validate(email);

  return !error;
};

/**
 * Check if valid time
 * @param {*} time
 * @returns
 */
exports.validTime = (time) => {
  let currentDate = new Date();

  if (time == 15) {
    currentDate.setMinutes(currentDate.getMinutes() + 15);

    return currentDate.toISOString();
  } else if (time == 30) {
    currentDate.setMonth(currentDate.getMonth() + 1);

    return currentDate.toISOString();
  }
};

/**
 * A utility function for generating a version 4 UUID (Universally Unique Identifier)
 * @returns {string} - The generated UUID
 */
exports.createUUID = () => {
  var dt = new Date().getTime();
  var uuid = "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(
    /[xy]/g,
    function (c) {
      var r = (dt + Math.random() * 16) % 16 | 0;
      dt = Math.floor(dt / 16);
      return (c == "x" ? r : (r & 0x3) | 0x8).toString(16);
    }
  );
  return uuid;
};

/**
 * Encrypts an email address by replacing characters with '*' to hide part of the username
 * @param {string} params - The email address to be encrypted
 * @returns {string} - The encrypted email address
 */
exports.getMaskedEmail = (params) => {
  let hide = params.split("@")[0].length - 2;
  var r = new RegExp(".{" + hide + "}@", "g");
  let email = params.replace(r, "***@");

  return email;
};

/**
 * Genrate id_number
 * @param {*} role
 * @param {*} count
 * @returns
 */
exports.genrateIdNumber = (role, count) => {
  let prefix = "";

  switch (role) {
    case "customer":
      prefix = "C";
      break;
    case "employee":
      prefix = "E";
      break;
    case "shopkeeper":
      prefix = "S";
      break;
    case "admin":
      prefix = "ADM";
      break;
    default:
      throw new Error("Invalid role");
  }

  return `${prefix}${(count + 1).toString().padStart(6, "0")}`; // e.g., C000001, E000001
};

/**
 * Constructs query for search and filter
 *
 * Ex. /projects?q=keyword&filters[user_id]=34
 * @param {Object} req - The request object containing query parameters and headers
 * @returns {Array<Object>} An array of query conditions for filtering the data
 */
exports.buildSearchFilterQuery = (req, fields, extraFilters = {}) => {
  const { Op } = require("sequelize");
  const { filters, q } = req.query;
  const query = {};

  // Building the search query if 'q' is provided (OR relationship between fields)
  if (q && fields.length > 0) {
    query[Op.or] = fields.map((key) => ({
      [key]: {
        [Op.iLike]: `%${q}%`, // Use wildcards for partial matches
      },
    }));
  }

  // Building the filter query (AND relationship between filters)
  if (filters) {
    for (let key in filters) {
      if (filters[key]) {
        query[key] = filters[key];
      }
    }
  }

  return { ...query, ...extraFilters }; // Merging custom filters with the constructed query
};

/**
 * Check if date is in UTC timezone
 * @param {*} futureDate
 * @returns
 */
exports.isUTCDate = (date, future = false) => {
  const isoDateRegex = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/;

  if (future === true) {
    return isoDateRegex.test(date) && new Date(date) >= new Date();
  }

  return isoDateRegex.test(date);
};

/**
 * A utility function for calculating pagination parameters (limit and offset)
 * @param {number} page - The current page number
 * @param {number} size - The number of items per page
 * @returns {Object} - An object containing pagination parameters (limit and offset)
 */
exports.getPagination = (page, size) => {
  const limit = size ? +size : 25;
  const offset = page ? (page - 1) * limit : 0;
  return { limit, offset };
};

/**
 * A utility function for formatting paginated results
 * @param {Object} data - The data object containing count and rows properties
 * @param {number} page - The current page number
 * @param {number} limit - The number of items per page
 * @returns {Object} - An object containing paginated results and pagination information
 */
exports.getPagingResults = (data, page, limit) => {
  const { count: total_items, rows: items } = data;
  const current_page = page ? +page : 1;
  const total_pages = Math.ceil(total_items / limit);
  const per_page = limit;

  return {
    items,
    pagination: { total_items, per_page, total_pages, current_page },
  };
};

/**
 * A utility function for extracting sorting parameters from a request query
 * @param {Object} req - The request object
 * @returns {Object} - An object containing sorting parameters (sortKey and sortValue)
 */

exports.sortingData = (req) => {
  const { sort } = req.query;
  const sortKey = sort ? sort.replace("-", "") : "created_at";
  const sortValue = sort ? (sort.includes("-") ? "DESC" : "ASC") : "DESC";

  return { sortKey, sortValue };
};

/**
 * A utility function that appends a given parameter to the database table prefix
 * @param {string} params - The parameter to be appended to the database table prefix
 * @returns {string} - The resulting string after appending the parameter to the prefix
 */
exports.dbTablePrefix = (params) => {
  return process.env.DB_TABLE_PREFIX + params;
};

/**
 * Validates the CAPTCHA response token with Google's reCAPTCHA service.
 *
 * @param {string} captchaResponse - The CAPTCHA response token from the client.
 * @returns {Promise<boolean>} - Returns true if CAPTCHA is valid, otherwise false.
 */
exports.validateGooglereCAPTCHA = async (token) => {
  try {
    const results = await axios.post(
      `https://www.google.com/recaptcha/api/siteverify`,
      null,
      {
        params: {
          secret: process.env.RECAPTCHA_SECRET_KEY,
          response: token,
        },
      }
    );

    return results.data;
  } catch (error) {
    throw new Error("Error during CAPTCHA validation");
  }

  throw new Error("CAPTCHA response is missing");
};

/**
 * Returns a Joi custom validator function to validate country codes
 *
 * This validator checks if a given value is included in a predefined list of valid
 * two-letter country codes (ISO 3166-1 alpha-2 standard)
 *
 * @returns {function} - A Joi custom validation function that accepts a value and helpers object.
 */
exports.validateCountry = () => {
  const validCountryCodes = [
    "US",
    "IN",
    "UK",
    "AU",
    "CA",
    "DE",
    "FR",
    "IT",
    "JP",
    "CN",
    "BR",
    "ZA",
    "ES",
    "RU",
    "KR",
    "MX",
    "SG",
    "NZ",
    "AE",
    "SA",
    "SE",
    "CH",
    "NL",
    "PK",
  ];
  return (value, helpers) => {
    if (!validCountryCodes.includes(value)) {
      return helpers.error("any.invalid", { value });
    }
    return value;
  };
};

/**
 * Find or create company
 * @param {*} args
 * @returns
 */
exports.findOrCreateCompany = async (args) => {
  args.company_id = null;

  if (args.email && args.phone_number) {
    const exists = await Company.findOne({
      where: {
        email: args.email,
        phone_number: args.phone_number,
      },
    });

    if (exists) {
      args.company_id = exists.id;
    }
  } else if (args.email) {
    const exists = await Company.findOne({ where: { email: args.email } });
    if (exists) {
      args.company_id = exists.id;
    }
  } else if (args.phone_number) {
    const exists = await Company.findOne({
      where: { phone_number: args.phone_number },
    });
    if (exists) {
      args.company_id = exists.id;
    }
  }

  if (args.company_id === null) {
    const company = await Company.create(args);
    if (company) {
      args.company_id = company.id;
    }
  }

  return args;
};

/**
 * Generic function to interact with OpenAI API
 */
exports.openaiRequest = async (method, endpoint, payload = null) => {
  const HEADERS = () => ({
    Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
    "Content-Type": "application/json",
    "OpenAI-Beta": "assistants=v2",
  });

  const config = {
    method,
    url: `https://api.openai.com/v1/${endpoint}`,
    headers: HEADERS(),
    ...(payload && { data: JSON.stringify(payload) }),
  };

  console.log("config >>>>", config);

  try {
    const response = await axios.request(config);
    return response.data;
  } catch (error) {
    console.error("OpenAI API Error:", error.response?.data || error.message);
    throw error;
  }
};

/**
 * Generates 5-10 SEO keywords using an OpenAI assistant for a given project and category.
 * @param {string} businessName - The name of the business (e.g., project.name).
 * @param {string} description - The business description (e.g., project.description).
 * @param {string} categoryName - The business category (e.g., category.name).
 * @returns {Promise<string[]>} - A promise resolving to an array of SEO keywords.
 * @throws {Error} - If the OpenAI request fails or the response is invalid.
 */
exports.generateKeywords = async (businessName, description, categoryName) => {
  // Construct the prompt and response format
  // this function is not in use right, will use in future
  const payload = {
    messages: [
      {
        role: "user",
        content: `Generate 5-10 SEO keywords for a website with business name: ${businessName}, description: ${description}, business category: ${categoryName}. Return the keywords as a JSON array.`,
      },
    ],
    response_format: {
      type: "json_schema",
      json_schema: {
        name: "keyword_response",
        strict: true,
        schema: {
          type: "array",
          items: {
            type: "string",
            minLength: 1,
            maxLength: 50,
          },
          minItems: 5,
          maxItems: 10,
          additionalItems: false,
        },
      },
    },
  };

  const keywordResponse = await openaiRequest("POST", `assistant/${process.env.OPENAI_KEYWORD_ASSISTANT_ID}/messages`, keywordPrompt);
  let keywords;
  try {
    keywords = JSON.parse(keywordResponse.choices[0].message.content);
    if (!Array.isArray(keywords)) throw new Error("Keywords must be an array");
  } catch (err) {
    console.error("Failed to parse keyword response:", err);
    return res.status(500).json({ message: "Failed to parse keyword response" });
  }

  return keywords;
}


/**
 * Fetches a single image URL from Pixabay API for a given keyword.
 * @param {string} keyword - The keyword to search for.
 * @returns {Promise<string|null>} - A promise resolving to an image URL or null if none found.
 */
exports.get_image_url = async (keyword, retries = 2) => {
  const axios = require('axios');

  const pixabayApiUrl = process.env.PIXABAY_API_URL || 'https://pixabay.com/api/';

  // Helper function to fetch image for a given keyword
  const fetchImage = async (searchTerm) => {
    // console.log(`Fetching image for keyword "${searchTerm}":`);
    try {
      const response = await axios.get(pixabayApiUrl, {
        params: {
          key: process.env.PIXABAY_API_KEY,
          q: searchTerm,
          image_type: 'photo',
          per_page: 3,
        },
      });

      const hits = response.data.hits;
      if (hits.length > 0) {
        const randomIndex = Math.floor(Math.random() * hits.length);
        const imageUrl = hits[randomIndex]?.webformatURL;
        // console.log(`Image found for "${searchTerm}": ${imageUrl}`);
        if (imageUrl && imageUrl.startsWith('https://')) {
          return imageUrl;
        }
      }
      return null;
    } catch (err) {
      console.error(`Failed to fetch image for keyword "${searchTerm}":`, err.message);
      return null;
    }
  };

  // Try the original keyword first
  let imageUrl = await fetchImage(keyword);
  if (imageUrl) return imageUrl;

  // If no result and retries remain, try splitting keyword by "-", "_", or space
  if (retries > 0) {
    const separators = /[-_\s]/;
    if (separators.test(keyword)) {
      const subKeywords = keyword.split(separators).filter((word) => word.length > 0);
      // console.log(`Retrying with sub-keywords: ${subKeywords}`);

      // Try each sub-keyword sequentially
      for (const subKeyword of subKeywords) {
        imageUrl = await fetchImage(subKeyword);
        if (imageUrl) return imageUrl;
      }

      // If no result from sub-keywords, retry with the original keyword
      // console.log(`Retrying with original keyword "${keyword}" (${retries - 1} retries left)`);
      return exports.get_image_url(keyword, retries - 1);
    } else {
      // No separators, just retry with the original keyword
      // console.log(`Retrying with original keyword "${keyword}" (${retries - 1} retries left)`);
      return exports.get_image_url(keyword, retries - 1);
    }
  }

  // console.log(`No image found for "${keyword}" after retries.`);
  return null;
};
// Rate limiting for Pexels API calls
let lastPexelsCall = 0;
const PEXELS_RATE_LIMIT_MS = 200;

// Improved keyword fallbacks for Template 2
const getTemplate2KeywordFallbacks = (originalKeyword, componentType) => {
  const fallbacks = {
    'About': [
      'professional business team',
      'modern office workspace',
      'business meeting',
      'corporate environment',
      'professional handshake'
    ],
    'Services': [
      'business services',
      'professional consultation',
      'digital marketing',
      'business strategy',
      'team collaboration'
    ],
    'Testimonials': [
      'happy customer',
      'professional portrait',
      'business person smiling',
      'satisfied client',
      'professional headshot'
    ],
    'Hero': [
      'modern business',
      'professional workspace',
      'business success',
      'corporate building',
      'business growth'
    ],
    'WhyChooseUs': [
      'business excellence',
      'professional team',
      'quality service',
      'business innovation',
      'corporate success'
    ],
    'LatestBlog': [
      'business news',
      'professional writing',
      'business article',
      'corporate blog',
      'business insights'
    ]
  };

  // Get component-specific fallbacks
  const componentFallbacks = fallbacks[componentType] || [];
  
  // General business fallbacks
  const generalFallbacks = [
    'business professional',
    'modern office',
    'business meeting',
    'corporate team',
    'business success',
    'professional workspace',
    'business growth',
    'abstract business'
  ];

  return [...componentFallbacks, ...generalFallbacks];
};

// Enhanced getRandomImageFromPexels function with rate limiting and better fallbacks
exports.getRandomImageFromPexels = async (keywords, size = 'original', componentType = null, retries = 3) => {
  // Rate limiting
  const now = Date.now();
  const timeSinceLastCall = now - lastPexelsCall;
  if (timeSinceLastCall < PEXELS_RATE_LIMIT_MS) {
    const delay = PEXELS_RATE_LIMIT_MS - timeSinceLastCall;
    console.log(`Rate limiting: waiting ${delay}ms before Pexels API call`);
    await new Promise(resolve => setTimeout(resolve, delay));
  }
  lastPexelsCall = Date.now();

  const fetchImageWithKeyword = async (searchKeyword) => {
    try {
      console.log(`Fetching image from Pexels for keyword: "${searchKeyword}"`);
      
      const response = await axios.get(`${PEXELS_API_BASE_URL}/search`, {
        params: {
          query: searchKeyword,
          per_page: 15, // Increased for more variety
          size: 'large', // Request large images from API (24MP)
        },
        headers: {
          'Authorization': process.env.PEXELS_API_KEY
        },
        timeout: 10000 // 10 second timeout
      });

      const photos = response.data.photos;
      if (photos.length === 0) {
        console.log(`No photos found for keyword: "${searchKeyword}"`);
        return null;
      }

      const randomIndex = Math.floor(Math.random() * photos.length);
      const photo = photos[randomIndex];
      
      // Choose the best quality image based on the size parameter
      let imageUrl;
      switch (size) {
        case 'original':
          // Use original size for maximum quality (best for hero backgrounds)
          imageUrl = photo.src.original;
          break;
        case 'large2x':
          // Use large2x for high-DPI displays
          imageUrl = photo.src.large2x || photo.src.original;
          break;
        case 'landscape':
          // Use landscape for wide hero sections
          imageUrl = photo.src.landscape || photo.src.original;
          break;
        case 'large':
          // Use large as fallback
          imageUrl = photo.src.large;
          break;
        case 'small':
          // Use small for avatars and thumbnails
          imageUrl = photo.src.small;
          break;
        default:
          // Default to original for best quality
          imageUrl = photo.src.original;
      }
      
      console.log(`Successfully fetched image for "${searchKeyword}": ${imageUrl}`);
      return imageUrl;

    } catch (error) {
      console.error(`Error fetching image for keyword "${searchKeyword}":`, error.message);
      return null;
    }
  };

  // Try original keyword first
  let imageUrl = await fetchImageWithKeyword(keywords);
  if (imageUrl) return imageUrl;

  // If no result and retries remain, try fallback keywords
  if (retries > 0) {
    console.log(`No image found for "${keywords}", trying fallback keywords...`);
    
    // Get Template 2 specific fallbacks if component type is provided
    const fallbackKeywords = componentType ? 
      getTemplate2KeywordFallbacks(keywords, componentType) : 
      [
        'business professional',
        'modern office',
        'business meeting',
        'corporate team',
        'business success'
      ];

    // Try each fallback keyword
    for (const fallbackKeyword of fallbackKeywords) {
      console.log(`Trying fallback keyword: "${fallbackKeyword}"`);
      imageUrl = await fetchImageWithKeyword(fallbackKeyword);
      if (imageUrl) {
        console.log(`Found image with fallback keyword: "${fallbackKeyword}"`);
        return imageUrl;
      }
      
      // Small delay between fallback attempts
      await new Promise(resolve => setTimeout(resolve, 100));
    }

    // If still no result, try splitting the original keyword
    if (keywords.includes(' ') || keywords.includes('-') || keywords.includes('_')) {
      const separators = /[-_\s]/;
      const subKeywords = keywords.split(separators).filter(word => word.length > 2);
      
      for (const subKeyword of subKeywords) {
        console.log(`Trying sub-keyword: "${subKeyword}"`);
        imageUrl = await fetchImageWithKeyword(subKeyword);
        if (imageUrl) {
          console.log(`Found image with sub-keyword: "${subKeyword}"`);
          return imageUrl;
        }
        
        // Small delay between sub-keyword attempts
        await new Promise(resolve => setTimeout(resolve, 100));
      }
    }

    // Final fallback to very generic terms
    const finalFallbacks = ['business', 'professional', 'modern', 'abstract', 'technology'];
    for (const finalKeyword of finalFallbacks) {
      console.log(`Trying final fallback: "${finalKeyword}"`);
      imageUrl = await fetchImageWithKeyword(finalKeyword);
      if (imageUrl) {
        console.log(`Found image with final fallback: "${finalKeyword}"`);
        return imageUrl;
      }
      
      // Small delay between final attempts
      await new Promise(resolve => setTimeout(resolve, 100));
    }
  }

  console.warn(`No image found for "${keywords}" after all fallback attempts`);
  return null;
};