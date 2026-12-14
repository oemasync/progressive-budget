# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [Unreleased]

### Added
- Standard repo infrastructure: CHANGELOG, CONTRIBUTING, SECURITY, Makefile, .github templates

### Fixed
- GitRoll scan jyshMn558VI1oqw2WXEC: removed redundant/misused ARIA roles in `public/index.html` (banner, form, group, region, img) in favour of semantic elements (`<fieldset>`/`<legend>`, `<section>`), used optional chaining in `public/index.js` `showError`, and made the offline-fallback `catch` log the error. Regression tests in `__tests__/gitroll-accessibility.test.js`.
