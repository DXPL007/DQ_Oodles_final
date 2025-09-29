import { JSX } from "react";

export interface User {
  id: string;
  username: string;
  role: 'user' | 'admin';
}

export interface AuthState {
  user: User | null;
  token: string | null;
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
}

export interface LoginCredentials {
  username: string;
  password: string;
}

export interface RouteConfig {
  path: string;
  element: JSX.Element;
  allowedRoles?: string[];
}

export interface Project {
  id: string,
  security_code: string,
  name: string,
  // font_style: string,
  description: string,
  category: string,
  created_at: string,
  updated_at: string,
  category_id: string,
  user_id: string,
  template_id: string,
  font_style?: string; // Add font_style property
  settings?: {
    siteName?: string;
    favicon?: string;
    sitemap?: string;
    socialMedia?: {
      facebook?: string;
      twitter?: string;
      instagram?: string;
      linkedin?: string;
      youtube?: string;
    };
    integrations?: {
      whatsapp?: string;
      telegram?: string;
      messenger?: string;
      livechat?: string;
    };
    formSettings?: {
      formId?: string;
      webhookUrl?: string;
    };
    analytics?: {
      googleAnalytics?: string;
      facebookPixel?: string;
    };
  }
}

export interface Page {
  id: string;
  project_id: string;
  name: string;
  path: string;
  components: PageComponent[];
}

export interface PageComponent {
  id: number;
  project_page_id: string;
  component_id: number;
  ai_instructions: AIInstructions;
  order_index: number;
  data: Record<string, any>;
  properties: {
    component_category: string;
  };
  ProjectPageId: string | null;
  component: ComponentDefinition;
}

export interface AIInstructions {
  examples: Record<string, string[]>;
  content_guidelines: Record<string, string>;
}

export interface ServiceExample {
  name: string;
  description: string;
}

export interface ComponentDefinition {
  id: number;
  name: string;
  props_schema: Record<string, 'string' | 'number' | 'array'>;
  cdn_paths: {
    external: CDNPath;
    standalone: CDNPath;
  };
  created_at: string;
  category_id: string | null;
}

export interface CDNPath {
  js: string;
  css: string;
}

export interface ComponentCdnPaths {
  external: { js: string; css: string };
  standalone: { js: string; css: string };
}

export interface ComponentMeta {
  id: number;
  name: string;
  props_schema: Record<string, any>;
  cdn_paths: ComponentCdnPaths;
  created_at?: string;
  category_id?: string | null;
}

export interface ProjectPageComponent {
  id: number;
  project_page_id: string;
  component_id: number;
  ai_instructions: {
    examples: Record<string, any>;
    content_guidelines: Record<string, any>;
  };
  order_index: number;
  data: Record<string, any>;
  properties: {
    component_category: string;
  };
  ProjectPageId?: string | null;
  component: ComponentMeta;
}

export interface ProjectPage {
  id: string;
  project_id: string;
  name: string;
  path: string;
  components: ProjectPageComponent[];
}

// export interface Project {
//   id: string;
//   security_code: string;
//   name: string;
//   font_style: string;
//   description?: string;
//   category: string;
//   created_at?: string;
//   updated_at?: string;
//   category_id?: string | null;
//   user_id: string;
//   template_id: string;
// }

export interface BuilderPayload {
  builder: {
    project: Project;
    pages: ProjectPage[];
  };
}
