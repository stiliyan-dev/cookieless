# Cookieless Chrome Web Store update

## Listing copy for 0.7.1

### Summary

Automatically rejects optional cookies on supported sites. See what happened and pause Cookieless whenever you need to.

### Description

Spend less time dealing with cookie banners. Cookieless automatically chooses the website's reject option when it finds a supported control. Check the toolbar popup to see what happened on the current site.

**Get started**

1. Add Cookieless to Chrome and pin it from Chrome's Extensions menu.
2. Leave the browsing style on Recommended and browse as usual.
3. Open Cookieless to check the current site's status. Choose Pause on this site if you want to handle its banner yourself.

**Choose how banners are handled**

- **Recommended** rejects supported cookie dialogs. When Cookieless is unsure, the dialog stays available for you to handle.
- **Hide only** hides supported banners visually and leaves the site's consent choice untouched.
- **Stronger reject** tries more supported rejection controls.
- **Per-site pause** stops Cookieless on the current site without an automatic reload.

**Privacy and permissions**

Cookieless needs access to website pages to find cookie banners, including banners displayed inside embedded frames. Detection runs on your device. Cookieless has no account requirement or usage analytics.

The optional Report broken site action sends the full current page address and diagnostic details to support. Diagnostics can include embedded frame addresses, browser and extension versions, and recent Cookieless activity on the site.

### Website and support

- Website — https://stiliyan-dev.github.io/cookieless/
- Privacy policy — https://stiliyan-dev.github.io/cookieless/privacy-policy.html
- Support — https://github.com/stiliyan-dev/cookieless/issues

## Publisher notes

- Keep the title and short summary aligned with the package currently selected in the dashboard. Chrome uses the package description as the Store summary. The proposed summary above is for the next package edit that changes the manifest.
- Use the matching 0.7.1 screenshots in this order. The optional-report shot shows the real disclosure from the extension.
  1. `01-reject-cookie-banners.png`
  2. `02-pause-without-reloading.png`
  3. `03-optional-site-report.png`
- Pair the screenshots with the existing `small-promo-440x280.png` and `marquee-1400x560.png`.
- Under Privacy practices, compare the selected data categories against the optional report payload. It includes the current page address, any frame addresses present in diagnostics, and extension activity used for troubleshooting. Review the dashboard definitions for **Web history** and **User activity**, then reconcile them against the exact release and deployed privacy policy.
- Check the existing 0.7.1 review and publishing status before editing the Store listing. This copy and its screenshots describe 0.7.1 behavior.
