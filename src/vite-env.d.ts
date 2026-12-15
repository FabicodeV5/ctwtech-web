/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_WEB3FORMS_ACCESS_KEY?: string;
  readonly VITE_CONTACT_WEB3FORMS_KEY?: string;
  readonly VITE_SPEAKUP_WEB3FORMS_KEY?: string;
  readonly VITE_CONTACT_FORM_ENDPOINT?: string;
  readonly VITE_SPEAKUP_FORM_ENDPOINT?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
