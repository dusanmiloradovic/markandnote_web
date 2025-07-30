/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_ROOT_API_URL: string;
  readonly VITE_APPLICATION_ROOT: string;
  readonly VITE_THUMBNAILS_ROOT: string;
  readonly VITE_PRODUCT_TIER1: string;
  readonly VITE_PRODUCT_TIER2: string;
  // Add other environment variables as needed
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}