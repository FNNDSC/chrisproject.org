// @ts-check
// Note: type annotations allow type checking and IDEs autocompletion

const lightCodeTheme = require('prism-react-renderer').themes.github;
const darkCodeTheme = require('prism-react-renderer').themes.dracula;
const installHelp = require('./src/remark/install-help.mjs').default;

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'ChRIS Project',
  tagline: 'Run medical image analysis software from your browser, and keep a record of every step.',
  favicon: 'img/favicon.ico',

  // Set the production url of your site here
  url: 'https://chrisproject.org',
  // Set the /<baseUrl>/ pathname under which your site is served
  // For GitHub pages deployment, it is often '/<projectName>/'
  baseUrl: '/',

  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  organizationName: 'FNNDSC', // Usually your GitHub org/user name.
  projectName: 'chrisproject.org', // Usually your repo name.
  trailingSlash: false,
  deploymentBranch: 'gh-pages',

  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'warn',

  // Even if you don't use internalization, you can use this field to set useful
  // metadata like html lang. For example, if your site is Chinese, you may want
  // to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  // We have 2 blogs:
  // - Blog:             high-ish quality write-ups about technical challenges solutions
  //                     (Default blog, configuration not shown below)
  // - Meeting Minutes:  historical meeting minutes by Moe
  //
  // Documentation: https://docusaurus.io/docs/blog#multiple-blogs
  plugins: [
    'plugin-image-zoom',
    [
      '@docusaurus/plugin-content-blog',
      {
        id: 'meeting_minutes',
        routeBasePath: 'meeting_minutes',
        path: './meeting_minutes',
        blogTitle: 'Meeting Minutes'
      },
    ],
    [
      '@docusaurus/plugin-client-redirects',
      {
        // Pages that moved. A new address goes here in the same change that moves the page.
        redirects: [
          {from: '/docs/architecture', to: '/docs/guide'},
          {from: '/docs/run/docker', to: '/docs/run/minichris'},
          {from: '/docs/run/chris_ui', to: '/docs/archive/chris_ui'},
          {from: '/docs/workshops', to: '/docs/archive/workshops'},
          {from: '/docs/tutorials/convert_python_app', to: '/docs/plugins/convert_python_app'},
          {from: '/docs/tutorials/upload_plugin', to: '/docs/plugins/register'},
          {from: '/docs/tutorials/api', to: '/docs/plugins/api'},
          {from: '/docs/tutorials/dicom_deidentification', to: '/docs/tutorials/deidentify'},
          {from: '/docs/tutorials/store_integration', to: '/docs/archive/store_integration'},
          {from: '/docs/tutorials/infantfs', to: '/docs/archive/infantfs'},
        ],
        createRedirects(path) {
          for (const section of ['chrs', 'visual_dataset', 'internal']) {
            const moved = `/docs/archive/${section}`;
            if (path === moved || path.startsWith(`${moved}/`)) {
              return [path.replace('/docs/archive/', '/docs/')];
            }
          }
          return undefined;
        },
      },
    ],
  ],

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          // Adds "How to install git" above the first command on a page that needs git.
          remarkPlugins: [installHelp],
          sidebarPath: require.resolve('./sidebars.js'),
          editUrl: 'https://github.com/FNNDSC/chrisproject.org/tree/master',
        },
        blog: {
          showReadingTime: true,
          editUrl: 'https://github.com/FNNDSC/chrisproject.org/tree/master',
        },
        sitemap: {
          ignorePatterns: ['/meeting_minutes/**', '/meeting_minutes'],
        },
        theme: {
          customCss: require.resolve('./src/css/custom.css'),
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      metadata: [{name: 'keywords', content: 'medical imaging, neuroimaging, DICOM, open source, reproducible research, containers'}],
      image: 'img/social-card.png',
      navbar: {
        title: 'ChRIS Project',
        logo: {
          alt: 'ChRIS logo',
          src: 'img/logo/ChRISlogo-color.svg',
        },
        items: [
          {
            type: 'docSidebar',
            sidebarId: 'docSidebar',
            position: 'left',
            label: 'Documentation',
          },
          {to: '/docs/tutorials', label: 'Tutorials', position: 'left'},
          {to: '/docs/use/catalog', label: 'Plugins', position: 'left'},
          {to: '/blog', label: 'Blog', position: 'left'},
          {
            href: 'https://porter.chrisproject.org',
            label: 'Sign in',
            position: 'right',
          },
          {
            href: 'https://github.com/FNNDSC',
            label: 'GitHub',
            position: 'right',
          },
        ],
      },
      footer: {
        style: 'dark',
        links: [
          {
            title: 'Documentation',
            items: [
              {label: 'What ChRIS is', to: '/docs/start/what-is-chris'},
              {label: 'Use ChRIS', to: '/docs/use'},
              {label: 'Make a plugin', to: '/docs/plugins'},
              {label: 'Run your own ChRIS', to: '/docs/run'},
              {label: 'Cite ChRIS', to: '/docs/about/cite'},
            ],
          },
          {
            title: 'Organizations',
            items: [
              {
                label: 'Fetal-Neonatal Neuroimaging Developmental Science Center (FNNDSC)',
                to: 'https://fnndsc.org'
              },
              {
                label: "Boston Children's Hospital",
                to: 'https://www.childrenshospital.org/research'
              },
              {
                label: 'Red Hat',
                to: 'https://redhat.com'
              },
              {
                label: 'Boston University',
                to: 'https://www.bu.edu/rhcollab/'
              },
            ]
          },
          {
            title: 'Get In Touch',
            items: [
              {
                label: 'Matrix Chat',
                to: 'https://matrix.to/#/#chris:fedora.im'
              },
              {
                label: 'GitHub',
                to: 'https://github.com/FNNDSC'
              },
              {
                label: 'Email',
                href: 'mailto:Newborn_FNNDSCdev-dl@childrens.harvard.edu'
              },
              {label: 'Get help', to: '/docs/about/help'},
            ]
          }
        ],
        copyright: `Copyright © ${new Date().getFullYear()} FNNDSC. Built with Docusaurus.`,
      },
      prism: {
        theme: lightCodeTheme,
        darkTheme: darkCodeTheme,
      },
      // https://docusaurus.io/docs/search#connecting-algolia
      algolia: {
        // The application ID provided by Algolia
        appId: '8Z9P3S4SYP',

        // Public API key: it is safe to commit it
        apiKey: '1ba826758178295a8f8409f85cea55d3',

        indexName: 'web2-chrisproject',

        // Optional: see doc section below
        contextualSearch: true,

        // Optional: Algolia search parameters
        searchParameters: {},

        // Optional: path for search page that enabled by default (`false` to disable it)
        searchPagePath: 'search',

        //... other Algolia params
      },
      // https://github.com/flexanalytics/plugin-image-zoom
      // imageZoom: {}
    }),
};

module.exports = config;
