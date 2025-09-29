const axios = require('axios');
require('dotenv').config();

const PEXELS_API_BASE_URL = process.env.PEXELS_API_BASE_URL || 'https://api.pexels.com/v1';

/**
 * Fetch images from Pexels API
 * @param {string} query - Search query for images
 * @param {number} perPage - Number of images to return (default: 10)
 * @param {number} page - Page number for pagination (default: 1)
 * @returns {Promise<Object>} - Array of image objects
 */
const fetchPexelsImages = async (query, perPage = 10, page = 1) => {
  try {
    const response = await axios.get(`${PEXELS_API_BASE_URL}/search`, {
      params: {
        query,
        per_page: perPage,
        page
      },
      headers: {
        // 'Authorization': process.env.PEXELS_API_KEY
        'Authorization': process.env.PEXELS_API_KEY || 'BE54MUVRMkK5sHANGQseyOUAyHYXMMeKB9hpAJTcQcYT3W1hlHrdoBsU'

      }
    });

    return {
      success: true,
      data: response.data.photos.map(photo => ({
        id: photo.id,
        author: photo.photographer,
        portfolio: photo.photographer_url,
        description: photo.alt,
        width: photo.width,
        height: photo.height,
        qualities: {
          full: photo.src.large2x,
          raw: photo.src.original,
          regular: photo.src.large,
          small: photo.src.medium,
          small_s3: photo.src.small,
          thumb: photo.src.tiny
        },
        provider: 'pexels'
      })),
      total_results: response.data.total_results,
      page: response.data.page,
      per_page: response.data.per_page
    };
  } catch (error) {
    console.error('Pexels API Error:', error.response?.data || error.message);
    return {
      success: false,
      error: error.response?.data?.error || error.message
    };
  }
};


/**
 * Search images from Pexels
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 */
const searchImages = async (req, res) => {
  try {
    const { query, per_page = 10, page = 1 } = req.query;

    if (!query) {
      return res.status(400).json({
        success: false,
        message: 'Query parameter is required'
      });
    }

    const pexelsResult = await fetchPexelsImages(query, parseInt(per_page), parseInt(page));

    if (!pexelsResult.success) {
      return res.status(500).json({
        success: false,
        message: 'Failed to fetch images from Pexels',
        error: pexelsResult.error
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Images fetched successfully',
      data: {
        images: pexelsResult.data,
        total: pexelsResult.total_results,
        query,
        page: pexelsResult.page,
        per_page: pexelsResult.per_page
      }
    });

  } catch (error) {
    console.error('Image search error:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to search images',
      error: error.message
    });
  }
};

/**
 * Get a single image by ID from Pexels
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 */
const getImageById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({
        success: false,
        message: 'Image ID is required'
      });
    }

    const response = await axios.get(`${PEXELS_API_BASE_URL}/photos/${id}`, {
      headers: {
        'Authorization': process.env.PEXELS_API_KEY || 'BE54MUVRMkK5sHANGQseyOUAyHYXMMeKB9hpAJTcQcYT3W1hlHrdoBsU'
      }
    });

    const photo = response.data;
    const result = {
      id: photo.id,
      author: photo.photographer,
      portfolio: photo.photographer_url,
      description: photo.alt,
      width: photo.width,
      height: photo.height,
      qualities: {
        full: photo.src.large2x,
        raw: photo.src.original,
        regular: photo.src.large,
        small: photo.src.medium,
        small_s3: photo.src.small,
        thumb: photo.src.tiny
      },
      provider: 'pexels'
    };

    return res.status(200).json({
      success: true,
      message: 'Image fetched successfully',
      data: result
    });

  } catch (error) {
    console.error('Get image by ID error:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to fetch image',
      error: error.response?.data?.error || error.message
    });
  }
};

module.exports = {
  searchImages,
  getImageById,
  fetchPexelsImages,
}; 
