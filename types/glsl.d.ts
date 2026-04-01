/**
 * Type declaration for GLSL shader files imported via raw-loader.
 * Per next.config.mjs webpack rule and lib/materials.ts usage.
 */

declare module '*.glsl' {
  const value: string;
  export default value;
}

declare module '*.vert' {
  const value: string;
  export default value;
}

declare module '*.frag' {
  const value: string;
  export default value;
}
