/**
 * The build is made with homepage https://toibawani.github.io/Velora, so
 * index.html asks for /Velora/static/... . Every audit server below serves
 * from /, so without this every asset falls through to index.html and Chrome
 * parses HTML as JS with zero buttons rendered. That is the shared root
 * cause behind the layout and atlas timeouts. Both cases are stripped
 * because the path on Pages is case sensitive and old builds used lowercase.
 */
const stripBase = (url) => {
  let urlPath = decodeURIComponent(url.split('?')[0]);
  if (urlPath === '/Velora' || urlPath.startsWith('/Velora/')) {
    urlPath = urlPath.slice('/Velora'.length) || '/';
  } else if (urlPath === '/velora' || urlPath.startsWith('/velora/')) {
    urlPath = urlPath.slice('/velora'.length) || '/';
  }
  return urlPath;
};

/**
 * The path the app is mounted at, from package.json's homepage.
 *
 * The build's router uses the same value as its basename, so an audit that
 * navigates to /home while the app is mounted at /Velora gets the 404 page.
 * Reads the field rather than hard-coding /Velora: changing the homepage must
 * move the audits with it.
 */
const basePath = () => {
  try {
    const fs = require('fs');
    const path = require('path');
    const pkg = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'package.json'), 'utf8'));
    if (!pkg.homepage) return '';
    if (pkg.homepage.startsWith('/')) return pkg.homepage.replace(/\/$/, '');
    return new URL(pkg.homepage).pathname.replace(/\/$/, '');
  } catch (error) {
    return '';
  }
};

module.exports = { stripBase, basePath };