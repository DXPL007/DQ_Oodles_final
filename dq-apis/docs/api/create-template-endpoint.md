# Create Template API Documentation

## Overview
This API endpoint creates a new template that can be used as a base for projects. Templates define the structure, pages, and components that will be copied when creating new projects. **Note: You need to create "template1" before you can create projects.**

## Endpoint Details

### Create New Template
Creates a new template with specified structure and metadata.

**URL:** `/api/builder/templates`  
**Method:** `POST`  
**Authentication:** Required (JWT Token)  
**Authorization:** Admin, User roles  

### Headers

| Header | Type | Required | Description |
|--------|------|----------|-------------|
| `Authorization` | String | Yes | Bearer token for authentication |
| `Content-Type` | String | Yes | application/json |

### Request Body

| Field | Type | Required | Description | Validation |
|-------|------|----------|-------------|------------|
| `id` | String | Yes | Unique template identifier | 1-50 characters (use "template1" for default) |
| `name` | String | Yes | Template display name | 1-100 characters |
| `description` | String | No | Template description | Text, can be null or empty |
| `category` | String | No | Template category name | Max 50 characters, auto-creates category if needed |
| `category_id` | Integer | No | Template category ID | Use either category or category_id, not both |
| `tags` | Array | No | Array of tag strings | Array of strings |
| `author` | String | No | Template author name | Max 100 characters |
| `preview_image` | String | No | URL to preview image | Max 255 characters |

#### Request Body Schema
```json
{
  "type": "object",
  "required": ["id", "name"],
  "properties": {
    "id": {
      "type": "string",
      "minLength": 1,
      "maxLength": 50,
      "description": "Unique identifier for the template (use 'template1' for default)"
    },
    "name": {
      "type": "string",
      "minLength": 1,
      "maxLength": 100,
      "description": "Display name for the template"
    },
    "description": {
      "type": "string",
      "description": "Optional description of the template"
    },
    "category": {
      "type": "string",
      "maxLength": 50,
      "description": "Category name (will auto-create if doesn't exist)"
    },
    "category_id": {
      "type": "integer",
      "description": "Existing category ID (alternative to category)"
    },
    "tags": {
      "type": "array",
      "items": {
        "type": "string"
      },
      "description": "Array of tags for categorization"
    },
    "author": {
      "type": "string",
      "maxLength": 100,
      "description": "Author or creator name"
    },
    "preview_image": {
      "type": "string",
      "maxLength": 255,
      "description": "URL to template preview image"
    }
  }
}
```

### Request Examples

#### Creating "template1" (Required for Projects)
```bash
POST /api/builder/templates
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
Content-Type: application/json

{
  "id": "template1",
  "name": "Default Template",
  "description": "The default template used for creating new projects",
  "category": "default",
  "tags": ["default", "basic", "starter"],
  "author": "System"
}
```

#### Creating a Business Template
```bash
POST /api/builder/templates
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
Content-Type: application/json

{
  "id": "business-modern",
  "name": "Modern Business Template",
  "description": "A clean, professional template for business websites",
  "category": "business",
  "tags": ["business", "professional", "modern", "corporate"],
  "author": "Design Team",
  "preview_image": "https://example.com/previews/business-modern.jpg"
}
```

#### Creating a Portfolio Template
```bash
POST /api/builder/templates
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
Content-Type: application/json

{
  "id": "portfolio-creative",
  "name": "Creative Portfolio",
  "description": "Showcase your work with this creative portfolio template",
  "category": "portfolio",
  "tags": ["portfolio", "creative", "showcase", "artist"],
  "author": "Creative Studio"
}
```

### Response Format

#### Success Response (201 Created)

```json
{
  "success": true,
  "data": {
    "id": "template1",
    "name": "Default Template",
    "description": "The default template used for creating new projects",
    "tags": ["default", "basic", "starter"],
    "author": "System",
    "preview_image": null,
    "category_id": 1,
    "created_at": "2024-01-20T10:30:00.000Z"
  }
}
```

#### Error Responses

##### 400 Bad Request - Validation Error
```json
{
  "success": false,
  "error": "\"id\" is required"
}
```

```json
{
  "success": false,
  "error": "\"name\" length must be less than or equal to 100 characters long"
}
```

##### 400 Bad Request - Duplicate Template ID
```json
{
  "success": false,
  "error": "Template with id 'template1' already exists"
}
```

##### 401 Unauthorized - Missing or Invalid Token
```json
{
  "success": false,
  "error": "Access denied. No token provided."
}
```

##### 403 Forbidden - Insufficient Permissions
```json
{
  "success": false,
  "error": "Access denied. Insufficient permissions."
}
```

##### 500 Internal Server Error
```json
{
  "success": false,
  "error": "Internal server error message"
}
```

## What Happens When You Create a Template

When you create a template, the system:

1. **Creates the Template Record**
   - Stores the template with the specified ID
   - Sets all metadata (name, description, tags, etc.)
   - Links to category (creates category if needed)

2. **Auto-Creates Category** (if using `category` field)
   - Checks if category exists by name
   - Creates new category if it doesn't exist
   - Links template to the category

3. **Prepares for Pages and Components**
   - Template is ready to have pages added
   - Pages can then have components added
   - This structure will be copied when creating projects

## Important Notes for "template1"

To create projects successfully, you **MUST** create a template with ID "template1". Here's the minimal required template:

```json
{
  "id": "template1",
  "name": "Default Template",
  "description": "Default template for project creation"
}
```

After creating "template1", you'll also need to:
1. Add template pages to it (using template pages API)
2. Add components to those pages (using components API)

## Usage Examples

### JavaScript/Node.js
```javascript
const axios = require('axios');

async function createTemplate(templateData, token) {
  try {
    const response = await axios.post(
      'http://localhost:8000/api/builder/templates',
      templateData,
      {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      }
    );
    
    console.log('Template created:', response.data.data.name);
    console.log('Template ID:', response.data.data.id);
    
    return response.data;
  } catch (error) {
    if (error.response?.status === 400) {
      console.error('Validation Error:', error.response.data.error);
    } else {
      console.error('Error:', error.response?.data || error.message);
    }
    throw error;
  }
}

// Create template1 (required for projects)
const template1Data = {
  "id": "template1",
  "name": "Default Template",
  "description": "The default template used for creating new projects",
  "category": "default",
  "tags": ["default", "basic", "starter"],
  "author": "System"
};

createTemplate(template1Data, 'your-jwt-token');
```

### cURL - Create template1
```bash
curl -X POST \
  'http://localhost:8000/api/builder/templates' \
  -H 'Authorization: Bearer your-jwt-token' \
  -H 'Content-Type: application/json' \
  -d '{
    "id": "template1",
    "name": "Default Template",
    "description": "The default template used for creating new projects",
    "category": "default",
    "tags": ["default", "basic", "starter"],
    "author": "System"
  }'
```

### Python
```python
import requests
import json

def create_template(template_data, token):
    url = "http://localhost:8000/api/builder/templates"
    headers = {
        "Authorization": f"Bearer {token}",
        "Content-Type": "application/json"
    }
    
    response = requests.post(url, headers=headers, json=template_data)
    
    if response.status_code == 201:
        data = response.json()
        print(f"Template created: {data['data']['name']}")
        print(f"Template ID: {data['data']['id']}")
        return data
    else:
        print(f"Error: {response.status_code} - {response.text}")
        return None

# Create template1
template1_data = {
    "id": "template1",
    "name": "Default Template",
    "description": "The default template used for creating new projects",
    "category": "default",
    "tags": ["default", "basic", "starter"],
    "author": "System"
}

result = create_template(template1_data, 'your-jwt-token')
```

## Template Categories

The system automatically creates categories when you use the `category` field. Common categories include:

- `default` - Default/basic templates
- `business` - Business and corporate templates
- `portfolio` - Portfolio and showcase templates
- `ecommerce` - Online store templates
- `blog` - Blog and content templates
- `landing` - Landing page templates
- `creative` - Creative and artistic templates
- `nonprofit` - Non-profit organization templates

## Validation Rules

### ID Field
- **Required**: Yes
- **Type**: String
- **Length**: 1-50 characters
- **Format**: Use lowercase, hyphens, or underscores
- **Example**: "template1", "business-modern", "portfolio_creative"

### Name Field
- **Required**: Yes
- **Type**: String
- **Length**: 1-100 characters
- **Example**: "Default Template", "Modern Business Template"

### Description Field
- **Required**: No
- **Type**: String
- **Length**: No limit (but keep reasonable)
- **Example**: "A clean, professional template for business websites"

### Category Field
- **Required**: No
- **Type**: String
- **Length**: Max 50 characters
- **Note**: Auto-creates category if it doesn't exist
- **Example**: "business", "portfolio", "default"

### Tags Field
- **Required**: No
- **Type**: Array of strings
- **Example**: ["business", "professional", "modern"]

### Author Field
- **Required**: No
- **Type**: String
- **Length**: Max 100 characters
- **Example**: "Design Team", "John Doe"

### Preview Image Field
- **Required**: No
- **Type**: String (URL)
- **Length**: Max 255 characters
- **Example**: "https://example.com/preview.jpg"

## Response Data Structure

### Template Object (Success Response)
| Field | Type | Description |
|-------|------|-------------|
| `id` | String | Unique template identifier |
| `name` | String | Template display name |
| `description` | String | Template description |
| `tags` | Array | Array of tag strings |
| `author` | String | Template author |
| `preview_image` | String | Preview image URL |
| `category_id` | Integer | Associated category ID |
| `created_at` | DateTime | Creation timestamp |

## Quick Start: Create template1

To get started and enable project creation, run this cURL command:

```bash
curl -X POST \
  'http://localhost:8000/api/builder/templates' \
  -H 'Authorization: Bearer YOUR_TOKEN_HERE' \
  -H 'Content-Type: application/json' \
  -d '{
    "id": "template1",
    "name": "Default Template",
    "description": "Default template for project creation",
    "category": "default"
  }'
```

Replace `YOUR_TOKEN_HERE` with your actual JWT token.

## Next Steps

After creating "template1", you'll need to:

1. **Add Template Pages** - Create pages for the template
2. **Add Components** - Add components to the template pages
3. **Test Project Creation** - Try creating a project again

## Related Endpoints

- `GET /api/builder/templates` - List all templates
- `GET /api/builder/templates/:id` - Get specific template
- `PUT /api/builder/templates/:id` - Update template
- `DELETE /api/builder/templates/:id` - Delete template
- `POST /api/builder/projects` - Create project (requires template1)

## Troubleshooting

### Common Issues

1. **"Template with id already exists" Error**
   - The template ID must be unique
   - Use a different ID or update the existing template

2. **Validation Errors**
   - Check that required fields (id, name) are provided
   - Verify field lengths don't exceed limits

3. **Category Creation Issues**
   - If category creation fails, the template will still be created
   - You can manually assign a category_id later

## Changelog

| Version | Date | Changes |
|---------|------|---------|
| 1.0.0 | 2024-01-20 | Initial implementation |