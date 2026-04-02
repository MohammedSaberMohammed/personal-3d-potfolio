/**
 * TypeScript declaration for GLSL shader file imports.
 * Files imported with `import src from '*.glsl'` are treated as raw strings
 * by the webpack `asset/source` rule in next.config.mjs.
 */
declare module '*.glsl' {
  const content: string;
  export default content;
}
