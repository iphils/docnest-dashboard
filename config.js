// Contact + branch configuration used by the WhatsApp booking forms on the
// branch pages (east-fort.html, metro.html) and booking.html. Page content
// and SEO tags live statically in the HTML so search engines and
// WhatsApp/social link previews can read them.
//
// Contact and payment (phone, WhatsApp, UPI QR) are shared across all
// branches. Only the location and pricing differ per branch — see `branches`.
const siteConfig = {
  contact: {
    whatsapp: {
      number: "917994247237",
      // [BRANCH] is filled in per page (see initBookingForm's `branch` option
      // or the container's data-branch attribute). Defaults to a generic
      // phrase when no branch is supplied.
      text: "Hello! I'm interested in [BRANCH]. I'm studying for [EXAM NAME]. I'm looking for a study space from [START DATE] to [END DATE]. Could you please share seat availability?",
      display: "Send request on WhatsApp",
      fields: [
        { placeholder: "[EXAM NAME]", label: "Exam or what you're studying", inputType: "text", required: true },
        { placeholder: "[START DATE]", label: "Start date", inputType: "date", required: true },
        { placeholder: "[END DATE]", label: "End date", inputType: "date", required: true }
      ]
    },
    phone: {
      number: "+917994247237",
      display: "+91 79942 47237"
    },
    email: "docnest.study@gmail.com"
  },

  // Refundable caution deposit is the same at every branch.
  cautionDeposit: 500,

  branches: {
    "east-fort": {
      name: "East Fort (Kizhakkekotta)",
      // Used to fill [BRANCH] in the WhatsApp message.
      whatsappLabel: "DocNest East Fort (Kizhakkekotta), Thripunithura",
      status: "open",
      monthly: 1500,
      daily: 150,
      address: {
        line1: "1st Floor, Main Road",
        full: "1st Floor, Main Road, Thripunithura, Ernakulam, Kerala 682301"
      }
    },
    "metro": {
      name: "Metro Terminal",
      whatsappLabel: "DocNest Metro Terminal, near Thripunithura Terminal Metro Station",
      status: "open",
      monthly: 2000,
      daily: 200,
      address: {
        line1: "About 100 m from Thripunithura Terminal Metro Station",
        // Pillar number kept here for the on-site/footer address only.
        full: "About 100 m from Thripunithura Terminal Metro Station, Pillar No. 1064, Thripunithura, Ernakulam, Kerala 682301"
      }
    }
  }
};
