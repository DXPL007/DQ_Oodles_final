# Create Project API Documentation

## Overview
This API endpoint creates a new project with default template pages and components. When a project is created, it automatically copies the structure from "template1" including all pages and their associated components.

## Endpoint Details

### Create New Project
Creates a new project and initializes it with template pages and components.

**URL:** `/api/builder/projects`  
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
| `name` | String | Yes | Project name | 1-100 characters |
| `description` | String | Yes | Project description | Minimum 1 character |
| `category` | String | Yes | Project category | Minimum 1 character |
| `font_style` | String | No | Font style theme | One of: minimalistic, elegant, creative, professional (default: professional) |

#### Request Body Schema
```json
{
  "type": "object",
  "required": ["name", "description", "category"],
  "properties": {
    "name": {
      "type": "string",
      "minLength": 1,
      "maxLength": 100,
      "description": "The name of the project"
    },
    "description": {
      "type": "string",
      "minLength": 1,
      "description": "A description of the project"
    },
    "category": {
      "type": "string",
      "minLength": 1,
      "description": "The category/type of the project"
    },
    "font_style": {
      "type": "string",
      "enum": ["minimalistic", "elegant", "creative", "professional"],
      "default": "professional",
      "description": "The font style theme for the project"
    }
  }
}
```

### Request Example

```bash
POST /api/builder/projects
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
Content-Type: application/json

{
  "name": "My Test Website",
  "description": "Testing with real user",
  "category": "business",
  "font_style": "professional"
}
```

### Response Format

#### Success Response (201 Created)

```json
{
  "success": true,
  "message": "Project created successfully",
  "data": {
    "project": {
      "id": "550e8400-e29b-41d4-a716-446655440000",
      "security_code": "123e4567-e89b-12d3-a456-426614174000",
      "name": "My Test Website",
      "description": "Testing with real user",
      "font_style": "professional",
      "status": "draft"
    }
  }
}
```

#### Error Responses

##### 400 Bad Request - Validation Error
```json
{
  "success": false,
  "error": "\"name\" is required"
}
```

```json
{
  "success": false,
  "error": "\"font_style\" must be one of [minimalistic, elegant, creative, professional]"
}
```

```json
{
  "success": false,
  "error": "\"name\" length must be less than or equal to 100 characters long"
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
  "error": "Template1 not found"
}
```

```json
{
  "success": false,
  "error": "Internal server error message"
}
```

## What Happens When You Create a Project

When you create a project, the system automatically:

1. **Creates the Project Record**
   - Generates a unique UUID for the project
   - Generates a security code
   - Sets the user as the owner
   - Links to "template1" as the base template
   - Sets status to "draft"

2. **Copies Template Structure**
   - Finds all pages from "template1"
   - Creates corresponding project pages
   - Copies all components from template pages
   - Maintains component order and relationships

3. **Initializes Components**
   - Creates project-specific component instances
   - Copies default data from component schemas
   - Copies default properties from component schemas
   - Links components to their respective pages

## Font Style Options

| Style | Description | Use Case |
|-------|-------------|----------|
| `minimalistic` | Clean, simple fonts with minimal styling | Modern, clean websites |
| `elegant` | Sophisticated, refined typography | Luxury brands, portfolios |
| `creative` | Artistic, unique font combinations | Creative agencies, artists |
| `professional` | Business-appropriate, readable fonts | Corporate, business websites |

## Usage Examples

### JavaScript/Node.js
```javascript
const axios = require('axios');

async function createProject(projectData, token) {
  try {
    const response = await axios.post(
      'https://api.example.com/api/builder/projects',
      projectData,
      {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      }
    );
    
    console.log('Project created:', response.data.data.project.name);
    console.log('Project ID:', response.data.data.project.id);
    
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

// Usage
const projectData = {
  name: "My Test Website",
  description: "Testing with real user",
  category: "business",
  font_style: "professional"
};

createProject(projectData, 'your-jwt-token');
```

### cURL
```bash
curl -X POST \
  'https://api.example.com/api/builder/projects' \
  -H 'Authorization: Bearer your-jwt-token' \
  -H 'Content-Type: application/json' \
  -d '{
    "name": "My Test Website",
    "description": "Testing with real user",
    "category": "business",
    "font_style": "professional"
  }'
```

### Python
```python
import requests
import json

def create_project(project_data, token):
    url = "https://api.example.com/api/builder/projects"
    headers = {
        "Authorization": f"Bearer {token}",
        "Content-Type": "application/json"
    }
    
    response = requests.post(url, headers=headers, json=project_data)
    
    if response.status_code == 201:
        data = response.json()
        print(f"Project created: {data['data']['project']['name']}")
        print(f"Project ID: {data['data']['project']['id']}")
        return data
    else:
        print(f"Error: {response.status_code} - {response.text}")
        return None

# Usage
project_data = {
    "name": "My Test Website",
    "description": "Testing with real user",
    "category": "business",
    "font_style": "professional"
}

result = create_project(project_data, 'your-jwt-token')
```

### React/Frontend Example
```javascript
import React, { useState } from 'react';

function CreateProjectForm() {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    category: '',
    font_style: 'professional'
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const token = localStorage.getItem('authToken');
      const response = await fetch('/api/builder/projects', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (data.success) {
        console.log('Project created:', data.data.project);
        // Redirect or update UI
      } else {
        setError(data.error);
      }
    } catch (err) {
      setError('Failed to create project');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Project Name"
        value={formData.name}
        onChange={(e) => setFormData({...formData, name: e.target.value})}
        required
      />
      <textarea
        placeholder="Project Description"
        value={formData.description}
        onChange={(e) => setFormData({...formData, description: e.target.value})}
        required
      />
      <input
        type="text"
        placeholder="Category"
        value={formData.category}
        onChange={(e) => setFormData({...formData, category: e.target.value})}
        required
      />
      <select
        value={formData.font_style}
        onChange={(e) => setFormData({...formData, font_style: e.target.value})}
      >
        <option value="professional">Professional</option>
        <option value="minimalistic">Minimalistic</option>
        <option value="elegant">Elegant</option>
        <option value="creative">Creative</option>
      </select>
      
      {error && <div className="error">{error}</div>}
      
      <button type="submit" disabled={loading}>
        {loading ? 'Creating...' : 'Create Project'}
      </button>
    </form>
  );
}
```

## Common Categories

Here are some common category examples you can use:

- `business` - Business websites
- `portfolio` - Personal or professional portfolios
- `ecommerce` - Online stores
- `blog` - Blogs and content sites
- `landing` - Landing pages
- `nonprofit` - Non-profit organizations
- `education` - Educational institutions
- `healthcare` - Medical and healthcare
- `restaurant` - Food and dining
- `real-estate` - Property and real estate
- `technology` - Tech companies and startups
- `creative` - Creative agencies and artists

## Validation Rules

### Name Field
- **Required**: Yes
- **Type**: String
- **Min Length**: 1 character
- **Max Length**: 100 characters
- **Example**: "My Awesome Website"

### Description Field
- **Required**: Yes
- **Type**: String
- **Min Length**: 1 character
- **Max Length**: No limit (but keep reasonable)
- **Example**: "A modern business website showcasing our services"

### Category Field
- **Required**: Yes
- **Type**: String
- **Min Length**: 1 character
- **Format**: Free text (no predefined list)
- **Example**: "business", "portfolio", "ecommerce"

### Font Style Field
- **Required**: No
- **Type**: String
- **Default**: "professional"
- **Valid Values**: 
  - `minimalistic`
  - `elegant` 
  - `creative`
  - `professional`

## Response Data Structure

### Project Object (Success Response)
| Field | Type | Description |
|-------|------|-------------|
| `id` | UUID | Unique project identifier |
| `security_code` | UUID | Security code for the project |
| `name` | String | Project name (from request) |
| `description` | String | Project description (from request) |
| `font_style` | String | Font style theme (from request or default) |
| `status` | String | Always "draft" for new projects |

## Notes

1. **Template Dependency**: This endpoint requires "template1" to exist in the database. If the template is missing, project creation will fail.

2. **User Association**: The created project is automatically associated with the authenticated user.

3. **Default Status**: All new projects start with "draft" status.

4. **Transaction Safety**: Project creation uses database transactions to ensure data consistency.

5. **Template Structure**: The project will inherit all pages and components from "template1", which can then be customized.

6. **Security Code**: Each project gets a unique security code that can be used for additional security features.

## Related Endpoints

- `GET /api/builder/project/:id` - Get project details with pages and components
- `GET /api/builder/projects` - List all projects
- `PUT /api/builder/project/:id` - Update project details
- `DELETE /api/builder/project/:id` - Delete a project

## Troubleshooting

### Common Issues

1. **"Template1 not found" Error**
   - Ensure the template seeder has been run
   - Check that "template1" exists in the templates table

2. **Validation Errors**
   - Check that all required fields are provided
   - Verify font_style is one of the allowed values
   - Ensure name is not longer than 100 characters

3. **Authentication Errors**
   - Verify the JWT token is valid and not expired
   - Check that the Authorization header is properly formatted

## Changelog

| Version | Date | Changes |
|---------|------|---------|
| 1.0.0 | 2024-01-20 | Initial implementation |