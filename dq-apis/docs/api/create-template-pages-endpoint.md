# Create Template Pages API Documentation

## Overview
This API endpoint creates pages for templates. Template pages define the structure that will be copied when creating new projects. **You need to add pages to "template1" so that projects created from it will have pages.**

## Endpoint Details

### Create Template Page
Creates a new page within a template.

**URL:** `/api/builder/pages`  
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
| `template_id` | String | Yes | Template ID (e.g., "template1") | Must be existing template ID |
| `name` | String | Yes | Page display name | 1-100 characters |
| `path` | String | Yes | URL path for the page | Max 255 characters, must start with "/" |
| `page_components` | Array | No | Array of component IDs | Array of integers, can be null |

**Note:** There appears to be a validation issue where `template_id` is expected as a number in the validator, but templates use string IDs. You may need to pass the template's database ID instead of the string ID.

#### Request Body Schema
```json
{
  "type": "object",
  "required": ["template_id", "name", "path"],
  "properties": {
    "template_id": {
      "type": "string",
      "description": "Template identifier (e.g., 'template1')"
    },
    "name": {
      "type": "string",
      "minLength": 1,
      "maxLength": 100,
      "description": "Display name for the page"
    },
    "path": {
      "type": "string",
      "maxLength": 255,
      "pattern": "^/",
      "description": "URL path for the page (must start with '/')"
    },
    "page_components": {
      "type": "array",
      "items": {
        "type": "integer"
      },
      "description": "Array of component IDs (optional)"
    }
  }
}
```

### Request Examples

#### Creating Home Page for template1
```bash
POST /api/builder/pages
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
Content-Type: application/json

{
  "template_id": "template1",
  "name": "Home",
  "path": "/"
}
```

#### Creating About Page
```bash
POST /api/builder/pages
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
Content-Type: application/json

{
  "template_id": "template1",
  "name": "About",
  "path": "/about"
}
```

#### Creating Contact Page
```bash
POST /api/builder/pages
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
Content-Type: application/json

{
  "template_id": "template1",
  "name": "Contact",
  "path": "/contact"
}
```

#### Creating Services Page with Components
```bash
POST /api/builder/pages
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
Content-Type: application/json

{
  "template_id": "template1",
  "name": "Services",
  "path": "/services",
  "page_components": [1, 2, 3]
}
```

### Response Format

#### Success Response (201 Created)

```json
{
  "success": true,
  "data": {
    "id": 1,
    "template_id": "template1",
    "name": "Home",
    "path": "/"
  }
}
```

#### Error Responses

##### 400 Bad Request - Validation Error
```json
{
  "success": false,
  "error": "\"template_id\" is required"
}
```

```json
{
  "success": false,
  "error": "\"path\" must start with '/'"
}
```

```json
{
  "success": false,
  "error": "\"name\" length must be less than or equal to 100 characters long"
}
```

##### 400 Bad Request - Duplicate Path
```json
{
  "success": false,
  "error": "Page with path '/' already exists for this template"
}
```

##### 400 Bad Request - Template Not Found
```json
{
  "success": false,
  "error": "Template 'template1' not found"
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

## Common Page Structures

### Basic Website Pages
```json
[
  {
    "template_id": "template1",
    "name": "Home",
    "path": "/"
  },
  {
    "template_id": "template1",
    "name": "About",
    "path": "/about"
  },
  {
    "template_id": "template1",
    "name": "Services",
    "path": "/services"
  },
  {
    "template_id": "template1",
    "name": "Contact",
    "path": "/contact"
  }
]
```

### E-commerce Pages
```json
[
  {
    "template_id": "template1",
    "name": "Home",
    "path": "/"
  },
  {
    "template_id": "template1",
    "name": "Products",
    "path": "/products"
  },
  {
    "template_id": "template1",
    "name": "Cart",
    "path": "/cart"
  },
  {
    "template_id": "template1",
    "name": "Checkout",
    "path": "/checkout"
  }
]
```

### Portfolio Pages
```json
[
  {
    "template_id": "template1",
    "name": "Home",
    "path": "/"
  },
  {
    "template_id": "template1",
    "name": "Portfolio",
    "path": "/portfolio"
  },
  {
    "template_id": "template1",
    "name": "About",
    "path": "/about"
  },
  {
    "template_id": "template1",
    "name": "Contact",
    "path": "/contact"
  }
]
```

## Usage Examples

### JavaScript/Node.js
```javascript
const axios = require('axios');

async function createTemplatePage(pageData, token) {
  try {
    const response = await axios.post(
      'http://localhost:8000/api/builder/pages',
      pageData,
      {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      }
    );
    
    console.log('Page created:', response.data.data.name);
    console.log('Page ID:', response.data.data.id);
    console.log('Page Path:', response.data.data.path);
    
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

// Create basic pages for template1
const pages = [
  {
    template_id: "template1",
    name: "Home",
    path: "/"
  },
  {
    template_id: "template1",
    name: "About",
    path: "/about"
  },
  {
    template_id: "template1",
    name: "Services",
    path: "/services"
  },
  {
    template_id: "template1",
    name: "Contact",
    path: "/contact"
  }
];

// Create all pages
async function createAllPages(token) {
  for (const page of pages) {
    try {
      await createTemplatePage(page, token);
      console.log(`✅ Created page: ${page.name}`);
    } catch (error) {
      console.error(`❌ Failed to create page: ${page.name}`);
    }
  }
}

createAllPages('your-jwt-token');
```

### cURL - Create Home Page
```bash
curl -X POST \
  'http://localhost:8000/api/builder/pages' \
  -H 'Authorization: Bearer your-jwt-token' \
  -H 'Content-Type: application/json' \
  -d '{
    "template_id": "template1",
    "name": "Home",
    "path": "/"
  }'
```

### cURL - Create Multiple Pages (Bash Script)
```bash
#!/bin/bash

TOKEN="your-jwt-token"
BASE_URL="http://localhost:8000/api/builder/pages"

# Array of pages to create
declare -a pages=(
  '{"template_id":"template1","name":"Home","path":"/"}'
  '{"template_id":"template1","name":"About","path":"/about"}'
  '{"template_id":"template1","name":"Services","path":"/services"}'
  '{"template_id":"template1","name":"Contact","path":"/contact"}'
)

# Create each page
for page in "${pages[@]}"
do
  echo "Creating page: $page"
  curl -X POST \
    "$BASE_URL" \
    -H "Authorization: Bearer $TOKEN" \
    -H "Content-Type: application/json" \
    -d "$page"
  echo -e "\n---\n"
done
```

### Python
```python
import requests
import json

def create_template_page(page_data, token):
    url = "http://localhost:8000/api/builder/pages"
    headers = {
        "Authorization": f"Bearer {token}",
        "Content-Type": "application/json"
    }
    
    response = requests.post(url, headers=headers, json=page_data)
    
    if response.status_code == 201:
        data = response.json()
        print(f"Page created: {data['data']['name']}")
        print(f"Page ID: {data['data']['id']}")
        print(f"Page Path: {data['data']['path']}")
        return data
    else:
        print(f"Error: {response.status_code} - {response.text}")
        return None

# Create basic pages for template1
pages = [
    {
        "template_id": "template1",
        "name": "Home",
        "path": "/"
    },
    {
        "template_id": "template1",
        "name": "About",
        "path": "/about"
    },
    {
        "template_id": "template1",
        "name": "Services",
        "path": "/services"
    },
    {
        "template_id": "template1",
        "name": "Contact",
        "path": "/contact"
    }
]

# Create all pages
def create_all_pages(token):
    for page in pages:
        try:
            result = create_template_page(page, token)
            if result:
                print(f"✅ Created page: {page['name']}")
            else:
                print(f"❌ Failed to create page: {page['name']}")
        except Exception as e:
            print(f"❌ Error creating page {page['name']}: {e}")

create_all_pages('your-jwt-token')
```

## Path Naming Conventions

### Best Practices for Page Paths

| Page Type | Path | Example |
|-----------|------|---------|
| Home | `/` | Home page |
| About | `/about` | About us page |
| Services | `/services` | Services listing |
| Contact | `/contact` | Contact form |
| Products | `/products` | Product catalog |
| Blog | `/blog` | Blog listing |
| Portfolio | `/portfolio` | Portfolio showcase |
| Pricing | `/pricing` | Pricing plans |
| FAQ | `/faq` | Frequently asked questions |
| Privacy | `/privacy` | Privacy policy |
| Terms | `/terms` | Terms of service |

### Path Rules
- Must start with `/`
- Use lowercase letters
- Use hyphens for multi-word paths: `/about-us`, `/contact-us`
- Keep paths short and descriptive
- Avoid special characters except hyphens
- Each path must be unique within a template

## Validation Rules

### Template ID Field
- **Required**: Yes
- **Type**: String
- **Format**: Must match existing template ID
- **Example**: "template1", "business-template"

### Name Field
- **Required**: Yes
- **Type**: String
- **Length**: 1-100 characters
- **Example**: "Home", "About Us", "Contact"

### Path Field
- **Required**: Yes
- **Type**: String
- **Length**: Max 255 characters
- **Format**: Must start with "/"
- **Unique**: Must be unique within the template
- **Example**: "/", "/about", "/contact"

### Page Components Field
- **Required**: No
- **Type**: Array of integers
- **Description**: Component IDs to associate with the page
- **Example**: [1, 2, 3]

## Response Data Structure

### Template Page Object (Success Response)
| Field | Type | Description |
|-------|------|-------------|
| `id` | Integer | Unique page identifier |
| `template_id` | String | Associated template ID |
| `name` | String | Page display name |
| `path` | String | URL path for the page |

## Quick Start: Create Basic Pages for template1

To quickly set up template1 with basic pages, run these cURL commands:

```bash
# Home page
curl -X POST 'http://localhost:8000/api/builder/pages' \
  -H 'Authorization: Bearer YOUR_TOKEN' \
  -H 'Content-Type: application/json' \
  -d '{"template_id":"template1","name":"Home","path":"/"}'

# About page
curl -X POST 'http://localhost:8000/api/builder/pages' \
  -H 'Authorization: Bearer YOUR_TOKEN' \
  -H 'Content-Type: application/json' \
  -d '{"template_id":"template1","name":"About","path":"/about"}'

# Services page
curl -X POST 'http://localhost:8000/api/builder/pages' \
  -H 'Authorization: Bearer YOUR_TOKEN' \
  -H 'Content-Type: application/json' \
  -d '{"template_id":"template1","name":"Services","path":"/services"}'

# Contact page
curl -X POST 'http://localhost:8000/api/builder/pages' \
  -H 'Authorization: Bearer YOUR_TOKEN' \
  -H 'Content-Type: application/json' \
  -d '{"template_id":"template1","name":"Contact","path":"/contact"}'
```

Replace `YOUR_TOKEN` with your actual JWT token.

## What Happens After Creating Template Pages

Once you create pages for template1:

1. **Template Structure Complete** - template1 now has pages defined
2. **Project Creation Enhanced** - New projects will automatically get these pages
3. **Ready for Components** - You can now add components to these template pages
4. **Full Template System** - Complete template → project copying workflow

## Next Steps

After creating template pages, you should:

1. **Add Components** - Create components and associate them with template pages
2. **Test Project Creation** - Create a new project and verify it gets the pages
3. **Customize Components** - Add specific components for each page type

## Troubleshooting

### Common Issues

1. **"Template not found" Error**
   - Ensure template1 exists before creating pages
   - Verify the template_id is correct

2. **"Path already exists" Error**
   - Each path must be unique within a template
   - Check existing pages before creating new ones

3. **Validation Errors**
   - Ensure path starts with "/"
   - Check that name is not empty and under 100 characters

4. **Template ID Type Mismatch**
   - The validator expects a number but templates use string IDs
   - You may need to use the template's database ID instead

## Related Endpoints

- `GET /api/builder/pages` - List all template pages
- `GET /api/builder/pages/:id` - Get specific template page
- `PUT /api/builder/pages/:id` - Update template page
- `DELETE /api/builder/pages/:id` - Delete template page
- `POST /api/builder/templates` - Create templates
- `POST /api/builder/projects` - Create projects (uses template pages)

## Changelog

| Version | Date | Changes |
|---------|------|---------|
| 1.0.0 | 2024-01-20 | Initial implementation |