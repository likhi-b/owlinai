/// <reference types="vite/client" />

interface ImportMetaEnv {
  /**
   * POST endpoint for the enquiry form — a Formspree / Web3Forms / Getform /
   * Basin URL, or your own API. Leave unset and the form falls back to opening
   * the visitor's mail client.
   */
  readonly VITE_FORM_ENDPOINT?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
