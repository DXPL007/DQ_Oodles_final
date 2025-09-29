const {
  User,
  Project,
  ProjectPageComponent,
  ProjectCategory,
  ProjectPage,
  Component,
  sequelize,
  Media,
} = require("@app/models");
const {
  handleResponse,
  handleError,
  getPagination,
  sortingData,
  buildSearchFilterQuery,
  getPagingResults,
  dbTablePrefix,
  getSlug,
  openaiRequest,
  get_image_url,
  getRandomImageFromPexels,
} = require("@app/v1/utils");
const { createProject, updateProject, findOneProject } = require("./validator");
const i18next = require("@app/v1/i18n");
const { Op } = require("sequelize");
const fs = require('fs');
const path = require('path');
const template1Schema = require("../../../utils/templateSchemas/template1Schema.js");
const template2Schema = require("../../../utils/templateSchemas/template2Schema.js");

/**
 * Creates a new project.
 *
 * @async
 * @function create
 * @param {Object} req - The request object.
 * @param {Object} res - The response object.
 */
exports.create = async (req, res) => {
  const { error } = createProject.validate(req.body);

  if (error) {
    handleError(error, req, res);
    return;
  }

  try {
    const project = await Project.create({
      ...req.body,
      user_id: req.headers.user_id,
    });

    handleResponse(res, {
      data: { project },
      message: i18next.t("project.website.createSuccess"),
    });
  } catch (error) {
    console.log("Error creating project:", error);

    handleError(error, req, res);
  }
};

/**
 * Retrieves a paginated list of projects based on search and filter criteria.
 *
 * @function findAll
 * @param {Object} req - The request object.
 * @param {Object} res - The response object.
 */
exports.findAll = (req, res) => {
  try {
    const { page, per_page } = req.query;
    const { limit, offset } = getPagination(page, per_page);
    const sortResponse = sortingData(req);

    Project.findAndCountAll({
      where: buildSearchFilterQuery(req, ["name", "description"], {
        user_id: null,
        status: 'publish',
      }),
      order: [[sortResponse.sortKey, sortResponse.sortValue]],
      limit,
      offset,
      include: [
        {
          model: GlobalBlock,
          required: false
        }
      ]
    })
      .then((data) => {
        handleResponse(res, { data: getPagingResults(data, page, limit) });
      })
      .catch((error) => {
        handleError(error, req, res);
      });
  } catch (error) {
    handleError(error, req, res);
  }
};

/**
 * Retrieves project details by ID.
 *
 * @async
 * @function findOne
 * @param {Object} req - The request object.
 * @param {Object} res - The response object.
 */
exports.findOne = async (req, res) => {
  const { error } = findOneProject.validate(req.params);

  if (error) {
    handleError(error, req, res);
    return;
  }

  try {
    const project = await Project.findByPk(req.params.id, {
      include: [
        { model: Page }
      ],
    });

    handleResponse(res, { data: project ? project : {} });
  } catch (error) {
    handleError(error, req, res);
  }
};

/**
 * Updates project details by ID.
 *
 * @async
 * @function update
 * @param {Object} req - The request object.
 * @param {Object} res - The response object.
 */
exports.update = async (req, res) => {
  const { error } = updateProject.validate(req.body);

  if (error) {
    handleError(error, req, res);
    return;
  }

  try {
    Project.update(req.body, { where: { id: req.params.id } })
      .then((data) => {
        data[0] === 1
          ? handleResponse(res, { message: i18next.t("project.website.updateSuccess") })
          : handleError(i18next.t("project.website.notFound"), req, res);
      })
      .catch((error) => {
        handleError(error, req, res);
      });
  } catch (error) {
    handleError(error, req, res);
  }
};

// Helper function to recursively update image file paths with component context
async function updateImageUrls(content, componentName = null) {
  const imageKeys = ['backgroundImage', "image", "avatar", "centerImage", "mainImage", "topRightImage", "bottomRightImage", "profileImage", "leftImage", "clientImage"];

  // Handle if content is an object
  if (content && typeof content === 'object' && !Array.isArray(content)) {
    const tasks = [];

    // Iterate over the image keys and process them with rate limiting (sequential processing)
    for (const key of imageKeys) {
      if (content[key] && content[key].keyword) {
        await processImage(content, key, componentName);
        // Small delay to respect rate limiting
        await new Promise(resolve => setTimeout(resolve, 50));
      }
    }

    // Recursively process all properties of the object
    for (const key of Object.keys(content)) {
      await updateImageUrls(content[key], componentName);
    }
  }
  // Handle if content is an array
  else if (Array.isArray(content)) {
    // Process each item in the array sequentially to avoid rate limiting issues
    for (const item of content) {
      await updateImageUrls(item, componentName);
    }
  }
  return content;
}

// Update the processImage function to use better quality for hero backgrounds and component type detection
async function processImage(content, key, componentName = null) {
  try {
    let imageSize = 'original';
    let componentType = null;
    
    // Determine image size based on key
    if (key === 'backgroundImage') {
      imageSize = 'original';
      componentType = 'Hero';
    } else if (key === 'image') {
      imageSize = 'large2x';
      // Try to determine component type from context
      if (componentName) {
        componentType = componentName;
      }
    } else if (key === 'avatar' || key === 'clientImage' || key === 'profileImage') {
      imageSize = 'small';
      componentType = 'Testimonials';
    } else if (key === 'mainImage' || key === 'centerImage') {
      imageSize = 'large';
      componentType = componentName || 'About';
    } else if (key === 'topRightImage' || key === 'bottomRightImage') {
      imageSize = 'large';
      componentType = 'Whatwedo';
    } else if (key === 'leftImage') {
      imageSize = 'large';
      componentType = 'Services';
    } else {
      imageSize = 'large';
      componentType = componentName;
    }

    console.log(`Processing image for key: ${key}, componentName: ${componentName}, componentType: ${componentType}, keyword: ${content[key].keyword}`);

    let newUrl = await getRandomImageFromPexels(content[key].keyword, imageSize, componentType);
    
    // Enhanced fallback logic with component-aware keywords
    if (!newUrl) {
      const enhancedGenericKeywords = {
        'avatar': 'professional portrait',
        'clientImage': 'business person smiling',
        'profileImage': 'professional headshot',
        'mainImage': componentType === 'About' ? 'professional business team' : 'business technology',
        'topRightImage': 'modern office workspace',
        'bottomRightImage': 'business meeting collaboration',
        'leftImage': 'business services professional',
        'centerImage': 'business excellence team',
        'image': componentType === 'Services' ? 'business services' : 'professional business',
        'backgroundImage': 'modern business workspace'
      };
      
      const fallbackKeyword = enhancedGenericKeywords[key] || 'professional business';
      console.warn(`No image found for specific keyword: ${content[key].keyword}. Retrying with enhanced keyword: ${fallbackKeyword}`);
      newUrl = await getRandomImageFromPexels(fallbackKeyword, imageSize, componentType);
    }

    if (newUrl) {
      content[key].file_path = newUrl;
      content[key].value = newUrl;

      if (typeof content[key].alt === 'string') {
        content[key].alt = {
          value: content[key].alt,
          style: {}
        };
      } else if (!content[key].alt) {
        content[key].alt = {
          value: content[key].keyword || "Professional Image",
          style: {}
        };
      }
      
      console.log(`Successfully processed image for ${key}: ${newUrl}`);
    } else {
      console.warn(`No image found for keyword: ${content[key].keyword} after all fallback attempts`);
      // Set a more professional placeholder
      const placeholderSize = imageSize === 'small' ? '400x400' : '1920x1080';
      content[key].value = `https://placehold.co/${placeholderSize}/E5E7EB/6B7280?text=Professional+Image`;
      content[key].file_path = content[key].value;
    }
  } catch (error) {
    console.error(`Error fetching image for keyword "${content[key].keyword}":`, error);
    const placeholderSize = imageSize === 'small' ? '400x400' : '1920x1080';
    content[key].value = `https://placehold.co/${placeholderSize}/EF4444/FFFFFF?text=Image+Error`;
    content[key].file_path = content[key].value;
  }
}




// Helper function to generate a single page using AI
async function generateSinglePage(pageType, project, categoryName, currentTemplateSchema, sharedBranding) {
  try {
    let schemaInstruction = '';
    if (currentTemplateSchema) {
      schemaInstruction = `\n\nHere are the template-specific schemas to use for content generation:\n\`\`\`json\n${JSON.stringify(currentTemplateSchema, null, 2)}\`\`\``;
    }

    const sharedBrandingInfo = `\n\nShared Branding Information:\n- Business Name: ${sharedBranding.businessName}\n- Primary Color: ${sharedBranding.primaryColor}\n- Logo: ${sharedBranding.logo}\n- Navigation Items: ${sharedBranding.navigationItems.join(', ')}\n- Contact Info: ${sharedBranding.contactInfo}`;

    const prompt = {
      role: "user",
      content: `Generate a ${pageType} page for business name: ${project.name}, description: ${project.description}, business category: ${categoryName}, template: ${project.template_id}. ${sharedBrandingInfo}${schemaInstruction}`,
    };

    // Create separate thread for this page
    const thread = await openaiRequest("POST", "threads");
    
    console.log(`Creating ${pageType} page with thread: ${thread.id}`);

    await openaiRequest("POST", `threads/${thread.id}/messages`, prompt);
    const run = await openaiRequest("POST", `threads/${thread.id}/runs`, {
      assistant_id: process.env.OPENAI_ASSISTANT_ID,
    });

    // Poll for completion
    await new Promise((resolve, reject) => {
      const interval = setInterval(async () => {
        try {
          const statusRes = await openaiRequest(
            "GET",
            `threads/${thread.id}/runs/${run.id}`
          );
          if (statusRes.status === "completed") {
            clearInterval(interval);
            resolve();
          } else if (
            ["failed", "cancelled", "expired"].includes(statusRes.status)
          ) {
            clearInterval(interval);
            reject(new Error(`${pageType} page generation failed with status: ${statusRes.status}`));
          }
        } catch (err) {
          clearInterval(interval);
          reject(err);
        }
      }, 2000);
    });

    const messages = await openaiRequest(
      "GET",
      `threads/${thread.id}/messages`
    );
    const aiMessages = messages.data.find((msg) => msg.role === "assistant");

    if (!aiMessages) {
      throw new Error(`No AI message found for ${pageType} page`);
    }

    // Parse the response
    const rawContent = aiMessages.content[0]?.text?.value;
    const cleanedContent = rawContent
      .replace(/```json\n?/g, '')
      .replace(/```\n?/g, '')
      .trim();
    
    const pageResult = JSON.parse(cleanedContent);
    
    // Validate single page structure
    if (!pageResult.page || typeof pageResult.page !== 'object') {
      throw new Error(`Invalid ${pageType} page structure: missing page object`);
    }

    return {
      pageType,
      threadId: thread.id,
      pageData: pageResult.page
    };

  } catch (error) {
    console.error(`Error generating ${pageType} page:`, error);
    throw error;
  }
}

/**
  Generates website structure, SEO data, pages, and page blocks for a given project using AI-generated content with parallel page generation.
 *
 * @async
 * @param {import('express').Request} req - Express request object
 * @param {import('express').Response} res - Express response object
 * @returns {Promise<void>} Sends a JSON response with a success message or error details
 */
exports.generateWithAI = async (req, res) => {
  const transaction = await sequelize.transaction();
  try {
    const project = await Project.findByPk(req.params.id);
    if (!project) return res.status(404).json({ message: "Project not found" });

    // Handle both old (category_id) and new (category string) project structures
    let categoryName = project.category;
    if (project.category_id && !categoryName) {
      const category = await ProjectCategory.findByPk(project.category_id);
      if (!category) {
        return res.status(404).json({ message: "Category not found" });
      }
      categoryName = category.name;
    }

    if (!categoryName) {
      categoryName = "general business"; // fallback category
    }

    let currentTemplateSchema = null;
    if (project.template_id === 'template1' || project.template_id === '1') {
      currentTemplateSchema = template1Schema;
    } else if (project.template_id === 'template2' || project.template_id === '2') {
      currentTemplateSchema = template2Schema;
    }

    // Define shared branding information for consistency
    const sharedBranding = {
      businessName: project.name,
      primaryColor: "#007bff", // Default, can be customized
      logo: project.name,
      navigationItems: ["Home", "About", "Services", "Contact"],
      contactInfo: "Contact information will be provided"
    };

    // Define pages to generate
    const pagesToGenerate = [
      { type: "home", slug: "/" },
      { type: "about", slug: "/about" },
      { type: "services", slug: "/services" },
      { type: "contact", slug: "/contact" }
    ];

    console.log("Starting parallel page generation...");
    
    // Generate all pages in parallel using Promise.all
    const pageGenerationPromises = pagesToGenerate.map(pageInfo => 
      generateSinglePage(pageInfo.type, project, categoryName, currentTemplateSchema, sharedBranding)
    );

    let generatedPages;
    try {
      generatedPages = await Promise.all(pageGenerationPromises);
      console.log("All pages generated successfully!");
    } catch (error) {
      console.error("Error in parallel page generation:", error);
      return res.status(500).json({ 
        message: "Failed to generate pages", 
        error: error.message 
      });
    }

    // Store all thread IDs for reference
    const threadIds = generatedPages.map(page => page.threadId);
    await Project.update(
      { thread_id: threadIds.join(',') }, // Store all thread IDs
      { where: { id: project.id } },
      { transaction }
    );

    console.log("Generated thread IDs:", threadIds);

    // Clear existing pages and components first
    const existingPages = await ProjectPage.findAll({
      where: { project_id: project.id },
      transaction
    });

    console.log(`Found ${existingPages.length} existing pages to delete`);

    for (const existingPage of existingPages) {
      // Delete components first
      await ProjectPageComponent.destroy({
        where: { project_page_id: existingPage.id },
        transaction
      });
      
      // Then delete the page
      await ProjectPage.destroy({
        where: { id: existingPage.id },
        transaction
      });
    }

    // Verify deletion
    const remainingPages = await ProjectPage.findAll({
      where: { project_id: project.id },
      transaction
    });

    if (remainingPages.length > 0) {
      console.warn(`Warning: ${remainingPages.length} pages still exist after deletion attempt`);
    }

    // Update project with SEO data from the first page (home page typically)
    const homePageData = generatedPages.find(p => p.pageType === 'home')?.pageData;
    if (homePageData?.seo) {
      await Project.update(
        {
          seo_title: homePageData.seo.title,
          seo_description: homePageData.seo.description,
          seo_keywords: homePageData.seo.keywords,
        },
        { where: { id: project.id } },
        { transaction }
      );
    }

    // Step 1: Normalize navbar and footer IDs across all pages
    const sharedComponentIds = new Map();
    
    // Find the first occurrence of navbar and footer to establish shared IDs
    for (const generatedPage of generatedPages) {
      const page = generatedPage.pageData;
      if (page.components?.length) {
        for (const element of page.components) {
          const componentName = element.component?.name || element.name;
          if ((componentName === 'Navbar' || componentName === 'navbar_section') && !sharedComponentIds.has('navbar')) {
            sharedComponentIds.set('navbar', element.id);
            console.log(`Setting shared navbar ID: ${element.id}`);
          }
          if ((componentName === 'Footer' || componentName === 'footer' || componentName === 'footer_section') && !sharedComponentIds.has('footer')) {
            sharedComponentIds.set('footer', element.id);
            console.log(`Setting shared footer ID: ${element.id}`);
          }
        }
      }
    }
    
    // Step 2: Update all pages to use the shared IDs
    for (const generatedPage of generatedPages) {
      const page = generatedPage.pageData;
      if (page.components?.length) {
        page.components.forEach(element => {
          const componentName = element.component?.name || element.name;
          if (componentName === 'Navbar' || componentName === 'navbar_section') {
            element.id = sharedComponentIds.get('navbar');
            console.log(`Updated navbar ID to shared ID: ${element.id} on page: ${generatedPage.pageType}`);
          }
          if (componentName === 'Footer' || componentName === 'footer' || componentName === 'footer_section') {
            element.id = sharedComponentIds.get('footer');
            console.log(`Updated footer ID to shared ID: ${element.id} on page: ${generatedPage.pageType}`);
          }
        });
      }
    }

    // Process each generated page
    for (const generatedPage of generatedPages) {
      const page = generatedPage.pageData;
      const pageType = generatedPage.pageType;
      
      try {
        // Use page type for consistent naming
        const pageName = page.title || `${pageType.charAt(0).toUpperCase() + pageType.slice(1)}`;
        const pagePath = pageType === 'home' ? '/' : `/${pageType}`;
        
        // Check if page already exists (double-check)
        const existingPage = await ProjectPage.findOne({
          where: { 
            project_id: project.id,
            path: pagePath 
          },
          transaction
        });
        
        if (existingPage) {
          console.warn(`Page with path '${pagePath}' already exists, skipping creation`);
          continue;
        }
        
        const newPage = await ProjectPage.create({
          name: pageName,
          path: pagePath,
          project_id: project.id,
        }, { transaction });
        
        console.log(`Created page: ${pageName} with path: ${pagePath}`);

        if (page.components?.length) {
          const blocksData = await Promise.all(
            page.components.map(async (element, index) => {
              const updatedContent = JSON.parse(JSON.stringify(element));
              if (updatedContent?.data && element?.component?.name) {

                // Update image URLs in the content with component context
                await updateImageUrls(updatedContent.data, element?.component?.name);

                // Get the correct component ID based on component name and template
                console.log(`DEBUG: project.template_id for component '${element.component.name}': ${project.template_id}`);
                const component = await Component.findOne({
                  where: { 
                    name: element.component.name,
                    template_id: project.template_id || 'template1' // Use project's template_id
                  },
                  transaction
                });

                if (!component) {
                  console.warn(`Component '${element.component.name}' not found in database, skipping...`);
                  return null;
                }

                return {
                  project_page_id: newPage.id,
                  component_id: component.id,
                  order_index: index,
                  data: updatedContent.data, // Use data directly
                  properties: element.properties || {},
                  ai_instructions: element.ai_instructions || null,
                };
              } else {
                return null;
              }
            })
          );
          
          // Filter out null values (components not found)
          const validBlocksData = blocksData.filter(block => block !== null);

          if (validBlocksData.length > 0) {
            await ProjectPageComponent.bulkCreate(validBlocksData, { transaction });
            console.log(`Created ${validBlocksData.length} components for page: ${pageName}`);
          }
        }

      } catch (pageError) {
        console.error(`Error creating page ${pageType}:`, pageError);
        // Continue with other pages instead of failing completely
        continue;
      }
    }

    await transaction.commit();
    handleResponse(res, {
      message: "Website pages and page content data have been successfully created and updated using parallel generation.",
      generatedPages: generatedPages.length,
      threadIds: threadIds
    });
    
  } catch (err) {
    await transaction.rollback();
    console.error("Error in generateWithAI:", err);
    handleError(err, req, res);
  }
};

/**
 * Save edited page components to database
 *
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 *
 * @returns {void} Sends JSON response with success message or error details
 */
exports.savePageComponents = async (req, res) => {
  const transaction = await sequelize.transaction();
  try {
    const { projectId, pages } = req.body;

    if (!projectId || !pages || !Array.isArray(pages)) {
      return handleError({ message: "Invalid request data. ProjectId and pages array are required." }, req, res);
    }

    const project = await Project.findByPk(projectId);
    if (!project) {
      return handleError({ message: "Project not found" }, req, res);
    }

    console.log(`Saving ${pages.length} pages for project ${projectId}`);

    // Step 1: Identify shared navbar/footer components and collect their data
    const sharedComponentData = new Map();
    
    for (const page of pages) {
      if (!page.components || !Array.isArray(page.components)) {
        continue;
      }
      
      for (const component of page.components) {
        const componentName = component.component?.name;
        if (componentName === 'Navbar' || componentName === 'navbar_section') {
          sharedComponentData.set('navbar', {
            data: component.data,
            properties: component.properties,
            ai_instructions: component.ai_instructions
          });
          console.log(`SHARED: Captured navbar data for sharing across all pages`);
        }
        if (componentName === 'Footer' || componentName === 'footer' || componentName === 'footer_section') {
          sharedComponentData.set('footer', {
            data: component.data,
            properties: component.properties,
            ai_instructions: component.ai_instructions
          });
          console.log(`SHARED: Captured footer data for sharing across all pages`);
        }
      }
    }

    // Step 2: Process each page and apply shared component data
    for (const page of pages) {
      if (!page.components || !Array.isArray(page.components)) {
        continue;
      }

      // Find the project page
      const projectPage = await ProjectPage.findOne({
        where: { 
          project_id: projectId,
          path: page.path || page.slug || '/'
        },
        transaction
      });

      if (!projectPage) {
        console.warn(`Page with path '${page.path || page.slug}' not found for project ${projectId}`);
        continue;
      }

      // Update each component in the page
      for (let i = 0; i < page.components.length; i++) {
        const component = page.components[i];
        const componentName = component.component?.name;
        
        try {
          // Find the project page component by order_index
          const projectPageComponent = await ProjectPageComponent.findOne({
            where: {
              project_page_id: projectPage.id,
              order_index: i
            },
            transaction
          });

          if (projectPageComponent) {
            // Determine what data to use - shared data for navbar/footer, or component-specific data
            let dataToSave = component.data;
            let propertiesToSave = component.properties || projectPageComponent.properties;
            let aiInstructionsToSave = component.ai_instructions || projectPageComponent.ai_instructions;
            
            // Use shared data for navbar/footer components
            if (componentName === 'Navbar' || componentName === 'navbar_section') {
              const sharedData = sharedComponentData.get('navbar');
              if (sharedData) {
                dataToSave = sharedData.data;
                propertiesToSave = sharedData.properties || propertiesToSave;
                aiInstructionsToSave = sharedData.ai_instructions || aiInstructionsToSave;
                console.log(`SHARED: Using shared navbar data for page ${projectPage.path}`);
              }
            }
            if (componentName === 'Footer' || componentName === 'footer' || componentName === 'footer_section') {
              const sharedData = sharedComponentData.get('footer');
              if (sharedData) {
                dataToSave = sharedData.data;
                propertiesToSave = sharedData.properties || propertiesToSave;
                aiInstructionsToSave = sharedData.ai_instructions || aiInstructionsToSave;
                console.log(`SHARED: Using shared footer data for page ${projectPage.path}`);
              }
            }

            // Update the existing component with the determined data
            await projectPageComponent.update({
              data: dataToSave,
              properties: propertiesToSave,
              ai_instructions: aiInstructionsToSave
            }, { transaction });

            console.log(`SUCCESS: Updated component ${i} (${componentName}) for page ${projectPage.path}`);
          } else {
            console.warn(`Component at index ${i} not found for page ${projectPage.path}`);
          }
        } catch (componentError) {
          console.error(`Error updating component ${i} for page ${projectPage.path}:`, componentError);
          // Continue with other components instead of failing completely
          continue;
        }
      }
    }

    await transaction.commit();
    handleResponse(res, {
      message: "Page components have been successfully saved to database.",
    });

  } catch (error) {
    await transaction.rollback();
    console.error("Error in savePageComponents:", error);
    handleError(error, req, res);
  }
};


/**
 *  retrieves sample element data from a JSON file based on the specified type
 *
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 *
 * @returns {void} Sends JSON response with file content or error message
 */
exports.sampleElements = async (req, res) => {
  try {
    const { type } = req.query;

    if (!type || (type !== 'common' && type !== 'global')) {
      return handleResponse(res, {
        success: false, message: "Invalid filter. Use 'common' or 'global'.",
      })
    }

    const filePath = path.join(__dirname, '../../../utils/elements', `${type}.json`);

    fs.readFile(filePath, 'utf8', (err, data) => {
      if (err) {
        return handleError(err, req, res, { message: 'Error reading file' })
      }

      const jsonData = JSON.parse(data);
      return handleResponse(res, { message: `${type}.json loaded successfully.`, data: jsonData });
    })

  } catch (error) {
    return handleError(error, req, res);
  }
}