/**
 * Prop Parser Utility
 * Extracts and parses component props from JSX files
 */

export class PropParser {
  /**
   * Extract default props from JSX component using regex
   */
  static extractDefaultProps(content) {
    const defaultProps = {};
    
    // Multiple patterns to catch different prop destructuring styles (with multiline support)
    const patterns = [
      // Pattern 1: const Component = ({ prop = "value" }) => (multiline)
      /const\s+\w+\s*=\s*\(\s*\{\s*([\s\S]*?)\s*\}\s*\)\s*=>/,
      // Pattern 2: function Component({ prop = "value" }) (multiline)
      /function\s+\w+\s*\(\s*\{\s*([\s\S]*?)\s*\}\s*\)/,
      // Pattern 3: export default function Component({ prop = "value" }) (multiline)
      /export\s+default\s+function\s+\w+\s*\(\s*\{\s*([\s\S]*?)\s*\}\s*\)/
    ];
    
    let propsString = null;
    
    // Try each pattern
    for (const pattern of patterns) {
      const match = content.match(pattern);
      if (match) {
        propsString = match[1];
        break;
      }
    }
    
    if (propsString) {
      // Debug logging
      if (process.env.VERBOSE_LOGGING === 'true') {
        console.log('🔍 Extracted props string:', propsString.substring(0, 100) + '...');
      }
      
      // More robust prop extraction that handles complex default values
      const propMatches = this.extractPropsFromString(propsString.trim());
      
      if (process.env.VERBOSE_LOGGING === 'true') {
        console.log('🔍 Found props:', propMatches.map(p => p.name));
      }
      
      propMatches.forEach(propMatch => {
        const { name, value } = propMatch;
        defaultProps[name] = this.parseDefaultValue(value);
      });
    }
    
    return defaultProps;
  }

  /**
   * Extract individual props from props string, handling complex nested values
   */
  static extractPropsFromString(propsString) {
    const props = [];
    let current = '';
    let depth = 0;
    let inString = false;
    let stringChar = '';
    let i = 0;
    
    while (i < propsString.length) {
      const char = propsString[i];
      
      if (!inString && (char === '"' || char === "'" || char === '`')) {
        inString = true;
        stringChar = char;
      } else if (inString && char === stringChar && propsString[i-1] !== '\\') {
        inString = false;
        stringChar = '';
      } else if (!inString) {
        if (char === '{' || char === '[' || char === '(') {
          depth++;
        } else if (char === '}' || char === ']' || char === ')') {
          depth--;
        } else if (char === ',' && depth === 0) {
          // Found a prop separator at top level
          const prop = this.parsePropAssignment(current.trim());
          if (prop) props.push(prop);
          current = '';
          i++;
          continue;
        }
      }
      
      current += char;
      i++;
    }
    
    // Handle the last prop
    if (current.trim()) {
      const prop = this.parsePropAssignment(current.trim());
      if (prop) props.push(prop);
    }
    
    return props;
  }

  /**
   * Parse individual prop assignment like "title = 'Default Title'"
   */
  static parsePropAssignment(propString) {
    const match = propString.match(/^(\w+)\s*=\s*(.+)$/);
    if (match) {
      return {
        name: match[1].trim(),
        value: match[2].trim()
      };
    }
    return null;
  }

  /**
   * Parse default value and determine its type
   */
  static parseDefaultValue(value) {
    // Clean up the value
    const cleanValue = value.trim();
    
    // Handle quoted strings
    if ((cleanValue.startsWith('"') && cleanValue.endsWith('"')) ||
        (cleanValue.startsWith("'") && cleanValue.endsWith("'"))) {
      return { type: 'string', value: cleanValue.slice(1, -1) };
    }
    
    // Handle booleans
    if (cleanValue === 'true' || cleanValue === 'false') {
      return { type: 'boolean', value: cleanValue === 'true' };
    }
    
    // Handle simple numbers
    if (/^\d+(\.\d+)?$/.test(cleanValue)) {
      return { type: 'number', value: parseFloat(cleanValue) };
    }
    
    // Handle arrays (even multiline)
    if (cleanValue.startsWith('[') && cleanValue.endsWith(']')) {
      return { type: 'array', value: cleanValue };
    }
    
    // Handle objects (even multiline)
    if (cleanValue.startsWith('{') && cleanValue.endsWith('}')) {
      return { type: 'object', value: cleanValue };
    }
    
    // Handle function calls like new Date().getFullYear()
    if (cleanValue.includes('new Date()') || cleanValue.includes('.getFullYear()')) {
      return { type: 'number', value: new Date().getFullYear() };
    }
    
    // Handle other function calls - try to extract meaningful defaults
    if (cleanValue.includes('()')) {
      // For function calls, provide a reasonable default based on context
      if (cleanValue.toLowerCase().includes('date') || cleanValue.toLowerCase().includes('year')) {
        return { type: 'number', value: new Date().getFullYear() };
      }
      return { type: 'string', value: 'function_call' };
    }
    
    // Default to string for complex expressions
    return { type: 'string', value: cleanValue };
  }
}