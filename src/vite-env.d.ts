/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Set by the deploy from scripts/version.sh; unset in local builds. */
  readonly VITE_APP_VERSION?: string
}
