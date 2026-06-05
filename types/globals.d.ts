// Allow side-effect CSS imports (Next handles these at build time; this keeps
// a direct `tsc --noEmit` happy too).
declare module "*.css";
