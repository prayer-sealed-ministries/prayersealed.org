# prayersealed.org

Website for Prayer Sealed Ministries, Inc., a Florida not-for-profit
corporation (document no. N26000013210, incorporated September 25, 2026).

## About the ministry

Prayer Sealed Ministries advances Christian prayer and the study of
Scripture by building devotional software that keeps a person's spiritual
life private.

- **Prayer Sealed** — an encrypted prayer app. What you write stays
  between you and God.
- **My Life with Christ** — a Scripture journal that lives entirely on
  your own device. No account, no server, nothing sent anywhere.

Most devotional software works the other way around.

## Part of a larger path

Prayer Sealed is **Step 5 — Intercede** in the Scripture & ministry path of Prayer Sealed Ministries, Inc., built by [Paul Clark](https://github.com/systemslibrarian). If you're new to faith, the path begins with **[Gospel Journey](https://gospel.prayersealed.org/)** — coming to know Jesus Christ as Lord and Savior.

| # | Stage | Project |
|---|---|---|
| 1 | Believe | [Gospel Journey](https://gospel.prayersealed.org/) · [repo](https://github.com/systemslibrarian/gospel-journey) |
| 2 | Understand | [Scripture Journey](https://scripture.prayersealed.org/) · [repo](https://github.com/systemslibrarian/scripture-journey) |
| 3 | Remember | [Hide in Heart](https://heart.prayersealed.org/) · [repo](https://github.com/systemslibrarian/HideInHeart) |
| 4 | Discern | [His Will Guide](https://guide.prayersealed.org/) · [repo](https://github.com/systemslibrarian/hiswillguide) |
| **5** | **Intercede** | **Prayer Sealed** ← you are here |
| 6 | Pass It On | My Life With Christ *(in development)* |

## This repository

A static site served by GitHub Pages at prayersealed.org. Every push to
`main` publishes it through the "Deploy to GitHub Pages" workflow
(Settings → Pages → Source: GitHub Actions).

    index.html                    concise ministry home page
    apps.html                     app descriptions and links
    about.html                    ministry purpose and board
    support.html                  monthly and one-time gifts, exemption status
    assets/donation-qr.png         downloadable Stripe donation QR code
    styles.css, navigation.js     responsive layout and mobile menu
    favicon.ico, icon-*.png       browser and bookmark icons (the Prayer Sealed app icon)
    apple-touch-icon.png          icon for iPhone/iPad bookmarks and home screens
    site.webmanifest              name and icons for "Add to Home Screen"
    CNAME                         custom domain record (the live domain is set in Settings → Pages)
    .github/workflows/pages.yml   publishes the site

## Donations

Visitors can give monthly or once from
[the support page](https://prayersealed.org/support.html#donate). The Donate
button on the home page and the Prayer Sealed app both open that `#donate`
address, so keep it working.

- **Monthly:** [$5](https://donate.stripe.com/9B6fZhdwBbSefat542grS01),
  [$10](https://donate.stripe.com/14A3cv9gl3lIaUdaomgrS02), or
  [$25](https://donate.stripe.com/5kQ28r8chbSe0fz0NMgrS03) a month, charged
  until the donor cancels. Donors change or cancel a monthly gift in the
  [Stripe customer portal](https://billing.stripe.com/p/login/fZuaEXakpbSe9Q9686grS00).
- **Once:** an amount the donor chooses, on the
  [Stripe-hosted payment page](https://buy.stripe.com/fZuaEXakpbSe9Q9686grS00).

Gifts help fund Christian prayer, Scripture, and journaling app development,
hosting, developer program fees, security reviews, and ongoing maintenance.

The one-time payment link is encoded in `assets/donation-qr.png`, which visitors
can scan or download from the support page. Payment details are entered on
Stripe; this static site does not embed a payment form or load payment-processing
JavaScript.

## Status

Prayer Sealed Ministries, Inc. is recognized by the IRS as a 501(c)(3)
public charity, exempt from federal income tax. Contributions are tax
deductible to the extent allowed by law.

- **EIN:** 43-2201329
- **Exemption effective date:** September 25, 2026
- **IRS determination letter date:** October 16, 2026
- **Public charity classification:** Section 170(b)(1)(A)(vi)

These details are recorded in the IRS determination letter dated October 16,
2026. Visitors can find the status summary on
[the support page](https://prayersealed.org/support.html#tax-status) and search
[IRS tax-exempt organization records](https://www.irs.gov/charities-non-profits/tax-exempt-organization-search)
using the ministry's EIN.

## Contact

support@prayersealed.org
