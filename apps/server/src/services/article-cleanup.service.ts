import type { CheerioAPI } from 'cheerio';

export const articleCalloutSelector = '.boxout, .factbox, .fact-box, .infobox, .quick-facts, .key-points, .story-highlights, [role="note"]';

export function removeArticleJunk(document: CheerioAPI) {
  document([
    'video', 'audio', 'iframe', 'object', 'embed', '.video', '.video-player', '.video-container', '.article-video',
    '.jwplayer', '[data-jwp-carousel]', '[data-component-name*="JwPlayer"]', '[data-component-name*="Video"]',
    '[data-component="video"]', '[id^="botr_"]', '.advertisement', '.ads', '.ad-unit', '.ad-container',
    '[data-ad-unit]', '[id^="ad-unit-"]', '.related-posts', '.related-articles', '.related-list', '.newsletter',
    '.social-share', '.content-widget', '.recurrent-author-widgets', '#utility-bar', '#articleTag',
    '.slice-container-newsletterForm', '.card-block-container', '.author-card', '.d-print-block',
  ].join(', ')).remove();
}
