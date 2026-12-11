
export default {
  bootstrap: () => import('./main.server.mjs').then(m => m.default),
  inlineCriticalCss: true,
  baseHref: '/',
  locale: undefined,
  routes: [
  {
    "renderMode": 2,
    "route": "/"
  },
  {
    "renderMode": 2,
    "route": "/skills"
  },
  {
    "renderMode": 2,
    "route": "/projects"
  },
  {
    "renderMode": 2,
    "route": "/featured-projects"
  },
  {
    "renderMode": 2,
    "route": "/resume"
  },
  {
    "renderMode": 2,
    "route": "/contact"
  },
  {
    "renderMode": 2,
    "route": "/finance-dashboard"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-7ER65W7Z.js",
      "chunk-QNAF5OXN.js",
      "chunk-TQTN3ZQO.js"
    ],
    "route": "/finance-dashboard/stocks"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-ZTF4WG2G.js",
      "chunk-QNAF5OXN.js",
      "chunk-TQTN3ZQO.js"
    ],
    "route": "/finance-dashboard/stock-data"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-QN3AEG3W.js",
      "chunk-QNAF5OXN.js",
      "chunk-TQTN3ZQO.js"
    ],
    "route": "/finance-dashboard/gainers-losers"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-ENRXE7Q4.js",
      "chunk-TQTN3ZQO.js"
    ],
    "route": "/finance-dashboard/markets"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-NGCAJ5PA.js",
      "chunk-QNAF5OXN.js",
      "chunk-TQTN3ZQO.js"
    ],
    "route": "/finance-dashboard/news"
  },
  {
    "renderMode": 2,
    "route": "/**"
  }
],
  entryPointToBrowserMapping: undefined,
  assets: {
    'index.csr.html': {size: 15958, hash: '20a9f7017a6eb73d1a1a30da8e66f765294a4bfe9affc09d14e3839b5224a653', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 1572, hash: '651d7f020c306b56928a7674bd4d66dc32ae276f3eab15870803bdfdfa520d24', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'index.html': {size: 30967, hash: '7f5310e359995bb5103cf6eaa4599d0e350483f2d2a431a6ac4c3f53e63599bf', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'skills/index.html': {size: 21486, hash: '15bbe4b5f553cca7527090a097f5552e7eb02dc67c80a51ac230b8b2240c0802', text: () => import('./assets-chunks/skills_index_html.mjs').then(m => m.default)},
    'resume/index.html': {size: 21538, hash: 'e5603280adafcfda2c38e08b473cf471b27d616352d7d7d741de37a06cb835b5', text: () => import('./assets-chunks/resume_index_html.mjs').then(m => m.default)},
    'finance-dashboard/index.html': {size: 21675, hash: '0472c8222d95eb7efbed23febb250b0d6704df174c94fe71b7a26290570f20d8', text: () => import('./assets-chunks/finance-dashboard_index_html.mjs').then(m => m.default)},
    'contact/index.html': {size: 22152, hash: '92695d3737326b82e193eb6cdeb29493edd8729497e3b17d9e750faefb850cb7', text: () => import('./assets-chunks/contact_index_html.mjs').then(m => m.default)},
    'finance-dashboard/stocks/index.html': {size: 23195, hash: 'd83c3d44594396436507b50ee29e350464508cf5be7b3e8b3cbe0c0bdb74db1c', text: () => import('./assets-chunks/finance-dashboard_stocks_index_html.mjs').then(m => m.default)},
    'projects/index.html': {size: 21594, hash: '6bb1081f7d173ed59fb93c730775a6910508da01272e4a6251a97cdcc2a27b0c', text: () => import('./assets-chunks/projects_index_html.mjs').then(m => m.default)},
    'finance-dashboard/stock-data/index.html': {size: 23554, hash: '19d2dcb902acd88fc9676c805d2f1283ade8286a60c321e76bbc0a6d0aaba59b', text: () => import('./assets-chunks/finance-dashboard_stock-data_index_html.mjs').then(m => m.default)},
    'featured-projects/index.html': {size: 26848, hash: 'cd542c958eca27de758384dcd65384dcc1fb0da6835814e48c4c2fa1551cca86', text: () => import('./assets-chunks/featured-projects_index_html.mjs').then(m => m.default)},
    'finance-dashboard/markets/index.html': {size: 21861, hash: 'b2576bdef047c61013af4acc26809a55dbcb5066f04b71bb9c136905830f42bc', text: () => import('./assets-chunks/finance-dashboard_markets_index_html.mjs').then(m => m.default)},
    'finance-dashboard/news/index.html': {size: 38374, hash: '72ac7bfbec039bd8671d3a167ee9028cef25e97302e555b5277c77d1c6244f3e', text: () => import('./assets-chunks/finance-dashboard_news_index_html.mjs').then(m => m.default)},
    'finance-dashboard/gainers-losers/index.html': {size: 150545, hash: 'b9ee16ed4c0e2892b6fa45587bafee5f16435fedd637592101a9cb9a94acb71e', text: () => import('./assets-chunks/finance-dashboard_gainers-losers_index_html.mjs').then(m => m.default)},
    'styles-3YCQRVGM.css': {size: 15456, hash: 'rnewuGNzgVA', text: () => import('./assets-chunks/styles-3YCQRVGM_css.mjs').then(m => m.default)}
  },
};
