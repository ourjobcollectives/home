// Public configuration. Never add private keys here.
export default {
  "enabled": true,
  "privacyNoticeUrl": "https://ourcollectives.github.io/home/inquiry-privacy.html",
  "websiteId": "92a534a0-c513-4caf-bebd-f06396aaaee1",
  "websiteOrigin": "https://ourjobcollectives.github.io",
  "endpoint": "https://wkejqpvecvqxvmuumkrb.supabase.co/functions/v1/nexus-website-leads",
  "turnstileSiteKey": "0x4AAAAAAGee9CSTP0ixB04I",
  "formSelector": "#contact-form",
  "statusSelector": ".form-status",
  "fields": {
    "name": [
      "firstName",
      "lastName"
    ],
    "email": "email",
    "company": "company",
    "consent": "nexus_consent",
    "message": [
      {
        "name": "selected_plan",
        "label": "Plan to discuss"
      },
      {"name":"scale_team_size","label":"Scale team size"},
      {"name":"scale_specialist_upgrades","label":"Scale specialist upgrades"},
      {"name":"scale_estimate","label":"Scale planning estimate"},
      {
        "name": "businessType",
        "label": "businessType"
      },
      {
        "name": "supportType",
        "label": "supportType"
      },
      {
        "name": "hours",
        "label": "hours"
      },
      {
        "name": "timeZone",
        "label": "timeZone"
      },
      {
        "name": "budget",
        "label": "budget"
      },
      {
        "name": "challenge",
        "label": "challenge"
      }
    ]
  },
  "legacyNoticeSelectors": [],
  "honeypot": ""
};
