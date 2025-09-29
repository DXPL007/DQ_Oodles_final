# Project Details API Documentation

## Overview
This API endpoint retrieves complete project details including all associated pages and components for a given project ID.

## Endpoint Details

### Get Project Details
Retrieves a project with all its pages and components.

**URL:** `/api/builder/project/:id`  
**Method:** `GET`  
**Authentication:** Required (JWT Token)  
**Authorization:** Admin, User roles  

### URL Parameters

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `id` | UUID | Yes | The unique identifier of the project |

### Headers

| Header | Type | Required | Description |
|--------|------|----------|-------------|
| `Authorization` | String | Yes | Bearer token for authentication |
| `Content-Type` | String | No | application/json |

### Request Example

```bash
GET /api/builder/project/550e8400-e29b-41d4-a716-446655440000
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

### Response Format

#### Success Response (200 OK)

```json
{
  "success": true,
  "message": "Project details retrieved successfully",
  "data": {
    "project": {
      "id": "550e8400-e29b-41d4-a716-446655440000",
      "security_code": "123e4567-e89b-12d3-a456-426614174000",
      "name": "My Awesome Website",
      "font_style": "professional",
      "description": "A modern business website",
      "domain": "mysite.example.com",
      "custom_domain": null,
      "status": "draft",
      "embed_scripts_head": "<meta name='viewport' content='width=device-width'>",
      "embed_scripts_bodystart": null,
      "embed_scripts_bodyend": "<script>console.log('loaded');</script>",
      "seo_title": "My Awesome Website - Professional Services",
      "seo_description": "We provide professional services...",
      "seo_keywords": "business, professional, services",
      "thread_id": "thread_abc123",
      "font_family": "Inter, sans-serif",
      "colors": {
        "primary": "#007bff",
        "secondary": "#6c757d",
        "accent": "#28a745"
      },
      "category": "business",
      "created_at": "2024-01-15T10:30:00.000Z",
      "updated_at": "2024-01-20T14:45:00.000Z"
    },
    "pages": [
      {
        "id": 1,
        "project_id": "550e8400-e29b-41d4-a716-446655440000",
        "name": "Home",
        "path": "/",
        "components": [
          {
            "id": 1,
            "project_page_id": 1,
            "component_id": 101,
            "order_index": 0,
            "data": {
              "title": "Welcome to Our Site",
              "subtitle": "Professional services you can trust",
              "buttonText": "Get Started"
            },
            "properties": {
              "backgroundColor": "#ffffff",
              "textColor": "#333333",
              "alignment": "center"
            },
            "component_details": {
              "id": 101,
              "name": "Hero Section",
              "instructions": {
                "description": "A hero section component for landing pages",
                "usage": "Place at the top of the page for maximum impact"
              },
              "data_schema": {
                "type": "object",
                "properties": {
                  "title": { "type": "string", "maxLength": 100 },
                  "subtitle": { "type": "string", "maxLength": 200 },
                  "buttonText": { "type": "string", "maxLength": 50 }
                }
              },
              "properties_schema": {
                "type": "object",
                "properties": {
                  "backgroundColor": { "type": "string", "format": "color" },
                  "textColor": { "type": "string", "format": "color" },
                  "alignment": { "type": "string", "enum": ["left", "center", "right"] }
                }
              },
              "order_index": 0
            }
          },
          {
            "id": 2,
            "project_page_id": 1,
            "component_id": 102,
            "order_index": 1,
            "data": {
              "heading": "Our Services",
              "services": [
                {
                  "title": "Web Development",
                  "description": "Custom web solutions"
                },
                {
                  "title": "Mobile Apps",
                  "description": "iOS and Android development"
                }
              ]
            },
            "properties": {
              "columns": 2,
              "spacing": "large"
            },
            "component_details": {
              "id": 102,
              "name": "Services Grid",
              "instructions": {
                "description": "Display services in a grid layout",
                "usage": "Use to showcase multiple services or features"
              },
              "data_schema": {
                "type": "object",
                "properties": {
                  "heading": { "type": "string" },
                  "services": {
                    "type": "array",
                    "items": {
                      "type": "object",
                      "properties": {
                        "title": { "type": "string" },
                        "description": { "type": "string" }
                      }
                    }
                  }
                }
              },
              "properties_schema": {
                "type": "object",
                "properties": {
                  "columns": { "type": "integer", "minimum": 1, "maximum": 4 },
                  "spacing": { "type": "string", "enum": ["small", "medium", "large"] }
                }
              },
              "order_index": 1
            }
          }
        ]
      },
      {
        "id": 2,
        "project_id": "550e8400-e29b-41d4-a716-446655440000",
        "name": "About",
        "path": "/about",
        "components": [
          {
            "id": 3,
            "project_page_id": 2,
            "component_id": 103,
            "order_index": 0,
            "data": {
              "title": "About Us",
              "content": "We are a team of passionate professionals..."
            },
            "properties": {
              "layout": "centered",
              "maxWidth": "800px"
            },
            "component_details": {
              "id": 103,
              "name": "Text Block",
              "instructions": {
                "description": "A simple text content block",
                "usage": "Use for paragraphs, articles, or any text content"
              },
              "data_schema": {
                "type": "object",
                "properties": {
                  "title": { "type": "string" },
                  "content": { "type": "string" }
                }
              },
              "properties_schema": {
                "type": "object",
                "properties": {
                  "layout": { "type": "string", "enum": ["left", "centered", "right"] },
                  "maxWidth": { "type": "string" }
                }
              },
              "order_index": 0
            }
          }
        ]
      }
    ]
  }
}
```

#### Error Responses

##### 400 Bad Request - Invalid Project ID Format
```json
{
  "success": false,
  "error": "Invalid project ID format. Must be a valid UUID."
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

##### 404 Not Found - Project Not Found
```json
{
  "success": false,
  "error": "Project not found"
}
```

##### 500 Internal Server Error
```json
{
  "success": false,
  "error": "Internal server error while fetching project details"
}
```

## Response Data Structure

### Project Object
| Field | Type | Description |
|-------|------|-------------|
| `id` | UUID | Unique project identifier |
| `security_code` | UUID | Security code for the project |
| `name` | String | Project name |
| `font_style` | String | Font style theme (minimalistic, elegant, creative, professional) |
| `description` | String | Project description |
| `domain` | String | Project domain |
| `custom_domain` | String | Custom domain if set |
| `status` | String | Project status (draft, publish, trash) |
| `embed_scripts_head` | String | Scripts to embed in HTML head |
| `embed_scripts_bodystart` | String | Scripts to embed at body start |
| `embed_scripts_bodyend` | String | Scripts to embed at body end |
| `seo_title` | String | SEO title |
| `seo_description` | String | SEO description |
| `seo_keywords` | String | SEO keywords |
| `thread_id` | String | Associated thread ID |
| `font_family` | String | Font family CSS |
| `colors` | Object | Color scheme configuration |
| `category` | String | Project category |
| `created_at` | DateTime | Creation timestamp |
| `updated_at` | DateTime | Last update timestamp |

### Page Object
| Field | Type | Description |
|-------|------|-------------|
| `id` | Integer | Unique page identifier |
| `project_id` | UUID | Associated project ID |
| `name` | String | Page name |
| `path` | String | Page URL path |
| `components` | Array | Array of page components |

### Component Object
| Field | Type | Description |
|-------|------|-------------|
| `id` | Integer | Unique component instance identifier |
| `project_page_id` | Integer | Associated page ID |
| `component_id` | Integer | Reference to component template |
| `order_index` | Integer | Display order on the page |
| `data` | Object | Component data values |
| `properties` | Object | Component styling/behavior properties |
| `component_details` | Object | Component template information |

### Component Details Object
| Field | Type | Description |
|-------|------|-------------|
| `id` | Integer | Component template ID |
| `name` | String | Component template name |
| `instructions` | Object | Usage instructions and metadata |
| `data_schema` | Object | JSON schema for component data |
| `properties_schema` | Object | JSON schema for component properties |
| `order_index` | Integer | Default order index |

## Usage Examples

### JavaScript/Node.js
```javascript
const axios = require('axios');

async function getProjectDetails(projectId, token) {
  try {
    const response = await axios.get(
      `https://api.example.com/api/builder/project/${projectId}`,
      {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      }
    );
    
    console.log('Project:', response.data.data.project.name);
    console.log('Pages:', response.data.data.pages.length);
    
    return response.data;
  } catch (error) {
    console.error('Error:', error.response?.data || error.message);
    throw error;
  }
}

// Usage
getProjectDetails('550e8400-e29b-41d4-a716-446655440000', 'your-jwt-token');
```

### cURL
```bash
curl -X GET \
  'https://api.example.com/api/builder/project/550e8400-e29b-41d4-a716-446655440000' \
  -H 'Authorization: Bearer your-jwt-token' \
  -H 'Content-Type: application/json'
```

### Python
```python
import requests

def get_project_details(project_id, token):
    url = f"https://api.example.com/api/builder/project/{project_id}"
    headers = {
        "Authorization": f"Bearer {token}",
        "Content-Type": "application/json"
    }
    
    response = requests.get(url, headers=headers)
    
    if response.status_code == 200:
        data = response.json()
        print(f"Project: {data['data']['project']['name']}")
        print(f"Pages: {len(data['data']['pages'])}")
        return data
    else:
        print(f"Error: {response.status_code} - {response.text}")
        return None

# Usage
project_data = get_project_details('550e8400-e29b-41d4-a716-446655440000', 'your-jwt-token')
```

## Notes

1. **Authentication**: This endpoint requires a valid JWT token in the Authorization header.

2. **Permissions**: Users can only access projects they have permissions for. Admins can access all projects.

3. **UUID Validation**: The project ID must be a valid UUID v4 format.

4. **Component Ordering**: Components are returned in order based on their `order_index` value.

5. **Data Schemas**: The `data_schema` and `properties_schema` fields contain JSON Schema definitions that can be used for validation and form generation.

6. **Performance**: This endpoint performs multiple database joins and may be slower for projects with many pages and components. Consider implementing pagination if needed.

## Related Endpoints

- `POST /api/builder/projects` - Create a new project
- `GET /api/builder/projects` - List all projects
- `PUT /api/builder/project/:id` - Update project details
- `DELETE /api/builder/project/:id` - Delete a project

## Changelog

| Version | Date | Changes |
|---------|------|---------|
| 1.0.0 | 2024-01-20 | Initial implementation |