#!/usr/bin/env node

import { glob } from 'glob';
import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';

const mode = process.argv[2] || 'external'; // 'external' or 'standalone'

console.log(`🎨 Building CSS files for ${mode} mode...`);

// Find all component files
const templateFiles = glob.sync('templates/**/*.{jsx,js}');

// Minimal CSS template - only what we absolutely need
const minimalCssTemplate = `
@tailwind utilities;
`;

// Function to extract Tailwind classes from component content
function extractTailwindClasses(content) {
  // Match className="..." and className={...} patterns
  const classNameMatches = content.match(/className\s*=\s*["'`]([^"'`]+)["'`]/g) || [];
  const classNameObjectMatches = content.match(/className\s*=\s*\{[^}]*["'`]([^"'`]+)["'`][^}]*\}/g) || [];
  
  const allClasses = new Set();
  
  // Extract from className="..." patterns
  classNameMatches.forEach(match => {
    const classes = match.match(/["'`]([^"'`]+)["'`]/);
    if (classes && classes[1]) {
      classes[1].split(/\s+/).forEach(cls => {
        if (cls.trim()) allClasses.add(cls.trim());
      });
    }
  });
  
  // Extract from className={...} patterns
  classNameObjectMatches.forEach(match => {
    const classes = match.match(/["'`]([^"'`]+)["'`]/g);
    if (classes) {
      classes.forEach(cls => {
        const cleanClass = cls.replace(/["'`]/g, '');
        cleanClass.split(/\s+/).forEach(c => {
          if (c.trim()) allClasses.add(c.trim());
        });
      });
    }
  });
  
  return Array.from(allClasses);
}

// Function to create minimal CSS with only used classes
function createMinimalCSS(usedClasses) {
  // Create a temporary HTML file with only the used classes
  const tempHtml = `
    <!DOCTYPE html>
    <html>
    <head></head>
    <body>
      <div class="${usedClasses.join(' ')}"></div>
    </body>
    </html>
  `;
  
  return tempHtml;
}

// Process each component using Tailwind CLI directly
async function buildComponentCSS() {
  for (const file of templateFiles) {
    try {
      // Read component file to extract classes
      const componentContent = fs.readFileSync(file, 'utf8');
      
      // Extract only the Tailwind classes used in this component
      const usedClasses = extractTailwindClasses(componentContent);
      
      console.log(`🔍 Processing: ${file}`);
      console.log(`📋 Found classes: ${usedClasses.join(', ')}`);
      
      if (usedClasses.length === 0) {
        console.log(`⚠️  No Tailwind classes found in ${file}, skipping...`);
        continue;
      }
      
      // Generate path structure
      const relativePath = file.replace('templates/', '').replace(/\.(jsx|js)$/, '');
      const outputDir = mode === 'standalone' ? 'dist/standalone' : 'dist/external';
      const suffix = mode === 'standalone' ? '.standalone' : '';
      const cssPath = path.join(outputDir, `${relativePath}${suffix}.css`);
      
      // Ensure output directory exists
      fs.mkdirSync(path.dirname(cssPath), { recursive: true });
      
      // Create temporary files
      const tempHtmlContent = createMinimalCSS(usedClasses);
      const tempHtmlPath = `tmp_rovodev_${path.basename(file, path.extname(file))}.html`;
      const tempCssPath = `tmp_rovodev_${path.basename(file, path.extname(file))}.css`;
      const tempConfigPath = `tmp_rovodev_${path.basename(file, path.extname(file))}.config.js`;
      
      // Write temp HTML file
      fs.writeFileSync(tempHtmlPath, tempHtmlContent);
      
      // Write temp CSS input file (only utilities)
      fs.writeFileSync(tempCssPath, minimalCssTemplate);
      
      // Write temp Tailwind config that only scans this component
      const tempConfig = `
export default {
  content: ['${tempHtmlPath}'],
  theme: {
    extend: {},
  },
  plugins: [],
  corePlugins: {
    preflight: false, // No base styles
    container: false,
  }
}`;
      fs.writeFileSync(tempConfigPath, tempConfig);
      
      try {
        // Use Tailwind CLI to generate minimal CSS
        const command = `npx tailwindcss -c ${tempConfigPath} -i ${tempCssPath} -o ${cssPath} --minify`;
        execSync(command, { stdio: 'pipe' });
        
        // Log file size for verification
        const stats = fs.statSync(cssPath);
        console.log(`✅ Generated: ${cssPath} (${(stats.size / 1024).toFixed(1)}KB)`);
        
      } catch (error) {
        console.error(`❌ Tailwind CLI error for ${file}:`, error.message);
      } finally {
        // Clean up temp files
        [tempHtmlPath, tempCssPath, tempConfigPath].forEach(tempFile => {
          try {
            fs.unlinkSync(tempFile);
          } catch (e) {
            // Ignore cleanup errors
          }
        });
      }
      
    } catch (error) {
      console.error(`❌ Error processing ${file}:`, error.message);
    }
  }
}

// Run the CSS build
console.log('📁 Found components:', templateFiles.length);

try {
  await buildComponentCSS();
  console.log(`🎉 CSS build completed for ${mode} mode!`);
} catch (error) {
  console.error('💥 CSS build failed:', error);
  process.exit(1);
}