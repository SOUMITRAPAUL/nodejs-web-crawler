const cheerio = require('cheerio');

class Extractor {
  extractData(html, url) {
    const $ = cheerio.load(html);
    const title = $('title').text();
    const description = $('meta[name="description"]').attr('content') || '';
    const keywords = $('meta[name="keywords"]').attr('content') || '';

    const links = [];
    $('a[href]').each((_, el) => links.push($(el).attr('href')));

    const emailRegex = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-z]{2,}/g;
    const phoneRegex = /\+?\d[\d\s-]{7,}/g;

    const emails = html.match(emailRegex) || [];
    const phones = html.match(phoneRegex) || [];

    return {
      url,
      title,
      meta: { description, keywords },
      emails: [...new Set(emails)],
      phones: [...new Set(phones)],
      links,
      timestamp: new Date().toISOString()
    };
  }
}

module.exports = Extractor;
