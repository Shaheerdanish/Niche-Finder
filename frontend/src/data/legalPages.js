// Legal page content shared by the React pages and the static prerender,
// so crawlers, ad reviewers and no-JS visitors read the full text.
// Contact email is the address already published on the Contact page.
export const LEGAL_UPDATED = "30 Dec 2026";
export const LEGAL_UPDATED_ISO = "2026-12-30";
export const CONTACT_EMAIL = "shaheerdanish73@gmail.com";

export const LEGAL_PAGES = {
  privacy: {
    title: "Privacy Policy",
    description:
      "How UntappedRPM handles personal data, cookies, analytics, advertising, and email signups, and the choices you have.",
    sections: [
      ["Who we are", [
        "UntappedRPM is a free niche-research website that helps publishers compare country-isolated website niches, Opportunity Scores, Evidence Confidence, and illustrative RPM scenarios.",
        `Questions about this policy: ${CONTACT_EMAIL}.`,
      ]],
      ["Data we collect", [
        "Email address, only if you submit an email or Pro-waitlist form. We use it to send the updates you asked for and nothing else.",
        "Research inputs you submit in tools (for example niche queries or calculator values). Calculator inputs such as the UK IR35 calculator run in your browser and are not sent to our servers.",
        "Basic server and security logs (IP address, browser type, pages requested, timestamps) kept for reliability, abuse prevention, and rate limiting.",
        "Do not submit sensitive personal, financial, or confidential customer data in any form or upload.",
      ]],
      ["Analytics", [
        "We use Google Analytics 4 to measure page views and aggregate usage (for example which reports are read and which country visitors come from). Google Analytics uses cookies and similar identifiers and processes data under Google's privacy policy. We do not send email addresses or other directly identifying information to Google Analytics.",
        "You can block analytics cookies in your browser settings or with a tracker-blocking extension; the site works without them.",
      ]],
      ["Cookies", [
        "Essential storage: your browser may store your saved watchlist and display preferences locally on your device. This stays on your device and is not sent to us.",
        "Analytics cookies: set by Google Analytics as described above.",
        "Advertising cookies: if display advertising is shown, ad partners may set cookies to measure and personalize ads, as described in the next section.",
        "You can delete or block cookies at any time in your browser settings.",
      ]],
      ["Advertising", [
        "UntappedRPM is supported by advertising and affiliate referrals. Display ad networks (which may include Google AdSense and Adsterra) and their partners may use cookies or similar technologies to serve ads based on your visits to this and other websites, measure ad performance, and prevent fraud.",
        "Affiliate links (for example to accounting software or business services) may earn us a commission at no extra cost to you. Affiliate partners may set their own cookies after you click through; their privacy policies then apply.",
        "You can opt out of personalized advertising through your browser settings, Google Ads Settings, or industry opt-out tools such as YourAdChoices. Non-personalized ads may still be shown.",
      ]],
      ["Consent", [
        "Where required by law (for example in the EEA and UK), non-essential cookies such as analytics and personalized-advertising cookies are used only with your consent, and you can withdraw consent at any time through your browser settings or any consent tool shown on the site.",
        "Submitting an email form is your consent to receive the emails described on that form. Every email includes an unsubscribe option.",
      ]],
      ["How we share data", [
        "We do not sell personal information. Data is shared only with service providers that run the site (hosting, analytics, email delivery, advertising) to the extent needed to provide those services, or where required by law.",
      ]],
      ["Retention and your rights", [
        "Email addresses are kept until you unsubscribe or ask us to delete them. Server logs are kept for a limited period for security and reliability, then deleted or aggregated.",
        `Depending on where you live, you may have rights to access, correct, export, or delete your personal data, and to object to certain processing. Contact ${CONTACT_EMAIL} and we will respond within a reasonable time.`,
      ]],
      ["Children", [
        "UntappedRPM is a business research tool and is not directed at children under 16. We do not knowingly collect data from children.",
      ]],
      ["Changes", [
        "We may update this policy as the site, analytics, or advertising partners change. The Last Updated date at the top shows the current version; material changes will be noted on this page.",
      ]],
    ],
  },
  terms: {
    title: "Terms of Service",
    description:
      "The terms that govern use of UntappedRPM niche research, reports, calculators, and email lists.",
    sections: [
      ["Acceptance", [
        "By using UntappedRPM you agree to these Terms of Service. If you do not agree, do not use the site.",
        `Questions about these terms: ${CONTACT_EMAIL}.`,
      ]],
      ["What UntappedRPM is", [
        "UntappedRPM provides free niche research: country guides, niche reports, Opportunity Scores, Evidence Confidence ratings, RPM scenarios, and calculators (including the UK freelance and IR35 take-home calculator). Outputs are research and planning aids only.",
      ]],
      ["Not advice, no guaranteed earnings", [
        "Nothing on this site is financial, tax, legal, or investment advice. Scores, RPM ranges, revenue scenarios, and calculator results are illustrative estimates based on stated assumptions and modeled benchmarks. They are not predictions and never guarantee earnings, traffic, or tax outcomes.",
        "Verify tax, legal, and insurance rules with the relevant authority (for example HMRC, the IRS, or the CRA) or a qualified professional before acting.",
      ]],
      ["Acceptable use", [
        "Do not scrape the site at scale, bypass rate limits, attack or overload the service, submit unlawful or sensitive personal data, or use the site to break any law or third-party rights.",
        "You may link to UntappedRPM pages and quote short excerpts with attribution and a link back.",
      ]],
      ["Email lists and Pro waitlist", [
        "Joining an email list or the Pro waitlist is free and creates no payment obligation. Pro features, pricing, and launch timing are not guaranteed until announced. You can unsubscribe at any time.",
      ]],
      ["Advertising and affiliate links", [
        "The site may show display advertising and affiliate links. We are not responsible for third-party products, prices, or claims; check the provider's own terms before buying.",
      ]],
      ["Intellectual property", [
        "Site content, reports, and tools belong to UntappedRPM unless stated otherwise. Authority names and trademarks (for example HMRC or IRS) belong to their owners; mentioning them does not imply endorsement.",
      ]],
      ["Availability and liability", [
        "The site is provided \"as is\" without warranties of accuracy, completeness, or uninterrupted availability. To the maximum extent permitted by law, UntappedRPM is not liable for losses arising from reliance on scores, scenarios, calculator estimates, or third-party links.",
      ]],
      ["Changes", [
        "We may update these terms as the site changes. The Last Updated date at the top shows the current version; continued use after an update means you accept the updated terms.",
      ]],
    ],
  },
  disclaimer: {
    title: "Disclaimer",
    description:
      "UntappedRPM scores and RPM figures are illustrative research scenarios, not financial, tax, or legal advice and not guaranteed earnings.",
    sections: [
      ["Illustrative estimates only", [
        "All Opportunity Scores, Evidence Confidence ratings, RPM ranges, and revenue scenarios on UntappedRPM are illustrative, modeled planning benchmarks. They are not observed earnings for any specific website, not market predictions, and never a guarantee of income.",
        "Actual results depend on traffic quality and country mix, ad network, seasonality, page layout, affiliate conversion, competition, and execution, and can be far below the Low scenario — including zero.",
      ]],
      ["Evidence limits", [
        "Where verified keyword, competitor, or earnings data is unavailable, reports say so and Evidence Confidence is reduced instead of inventing numbers. Search volume for the public reports is not measured unless a report names the tool and date.",
        "Authority sources (for example HMRC, IRS, CRA, BZSt) are linked so you can verify rules yourself; rules change, and a report's Last Checked date shows when its sources were last reviewed.",
      ]],
      ["Calculators", [
        "Calculators such as the UK freelance and IR35 take-home calculator use simplified, stated assumptions for a named tax year. Results are estimates, not tax advice and not an IR35 status determination. Confirm figures with HMRC guidance or a qualified accountant before acting.",
      ]],
      ["Not professional advice", [
        "Nothing on this site is financial, tax, legal, insurance, or investment advice. Consult qualified professionals in your country for decisions about taxes, company formation, insurance, or investments.",
      ]],
      ["Affiliate and advertising disclosure", [
        "UntappedRPM may earn commissions from affiliate links and revenue from display advertising, at no extra cost to you. This does not change scores: monetization routes are disclosed in each report, and Evidence Confidence is calculated the same way whether or not a niche has affiliate programs.",
      ]],
      ["External links", [
        "Links to authorities, competitors, and tools are provided for verification. We do not control third-party sites and are not responsible for their content, accuracy, or privacy practices.",
      ]],
      ["Contact", [
        `Found an outdated rule or a wrong figure? Email ${CONTACT_EMAIL} with the page and source so we can verify and correct it.`,
      ]],
    ],
  },
};
