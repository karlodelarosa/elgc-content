import {defineCliConfig} from 'sanity/cli'

export default defineCliConfig({
  studioHost: 'elgc-content',
  api: {
    projectId: '7nvpldws',
    dataset: 'production'
  },
  deployment: {
    appId: 'n1jo43e44qi9qlkn27ieam9w',
    /**
     * Enable auto-updates for studios.
     * Learn more at https://www.sanity.io/docs/studio/latest-version-of-sanity#k47faf43faf56
     */
    autoUpdates: true,
  },
})
