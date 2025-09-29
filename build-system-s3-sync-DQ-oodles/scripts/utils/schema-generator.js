/**
 * Schema Generator Utility
 * Generates data and properties schemas from component props
 */

export class SchemaGenerator {
  /**
   * Generate data schema - pure content/values only
   */
  static generateDataSchema(defaultProps) {
    const schema = {};
    
    Object.keys(defaultProps).forEach(propName => {
      const prop = defaultProps[propName];
      schema[propName] = prop.value;  // Just the value, no metadata
    });
    
    return schema;
  }

  /**
   * Generate properties schema - simple structure
   */
  static generatePropertiesSchema(defaultProps) {
    const schema = {};
    
    // Simple conversion - each prop gets basic structure
    Object.keys(defaultProps).forEach(propName => {
      const prop = defaultProps[propName];
      schema[propName] = {
        type: prop.type,
        styles: {}  // Empty styles object for customization
      };
    });
    
    return schema;
  }
}