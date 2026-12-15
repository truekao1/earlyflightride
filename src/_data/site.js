/**
 * Site-wide config. `url` is the deploy switch (no trailing slash).
 * Affiliate `url` stays empty until a program issues a tracked link;
 * templates then fall back to `publicUrl` as a plain link.
 * `goatcounter` is empty until an analytics site code exists.
 */
export default {
  "name": "EarlyFlightRide",
  "logoMark": "EF",
  "url": "https://truekao1.github.io/earlyflightride",
  "pathPrefix": "/earlyflightride/",
  "updated": "2026-12-15",
  "email": "azb31pt9@mail.grokbot.com",
  "goatcounter": "",
  "tagline": "How to get to the airport for a 5 a.m. flight, city by city.",
  "eyebrow": "Pre-dawn airport rides · first trains, night buses, taxis and shuttles",
  "homeHeading": "5 a.m. flight, and you don't trust a rideshare to show up at 3:30?",
  "description": "What actually runs to the airport before dawn, city by city: first train times, overnight buses, 24-hour taxi stands and shuttles you can book ahead, copied from airport and transit-agency pages and dated. Plus pre-booked transfers you can reserve tonight.",
  "listingNoun": "Early airport rides",
  "schemaType": "LocalBusiness",
  "listingCaveat": "Times, fares and pickup points are copied from official airport, transit-agency or operator pages on the date shown. Schedules change, especially on holidays, so check the source the night before.",
  "homeHow": [
    "Early flights mean leaving home between 3 and 4 a.m., when trains haven't started, buses run hourly if at all, and app rides can be scarce or surge-priced. Every December, local subreddits fill up with \"how do I get to the airport at 4am\" threads.",
    "For each city we list the options official pages confirm for pre-dawn trips: the first train of the day, overnight buses, airport taxi rules, and shuttle companies that take reservations. We show the actual first-departure times and where to catch them."
  ],
  "about": [
    "EarlyFlightRide is an independent directory. It does not operate rides or take bookings.",
    "Listings come from airport, transit-agency and operator pages and are dated. We never add a company or a time we cannot confirm on a public page."
  ],
  "listYourBusiness": "Run a licensed airport shuttle, taxi or car service in one of our cities? We list operators that publish their service area, booking contact and airport pickup details on a public page.",
  "footerNote": "Independent directory, not affiliated with any airport, transit agency or ride operator. Schedules and fares change; check the official source before you travel.",
  "ctaHeading": "Book the ride tonight, not at 3:30 a.m.",
  "ctaText": "Pre-booked airport transfers let you reserve a fixed-price car or shuttle in advance:",
  "disclosure": "EarlyFlightRide may earn a commission if you book through an approved affiliate link, at no extra cost to you. Until a program approves us, the links below go to the company's public website and are not affiliate links.",
  "affiliates": {
    "jayride": {
      "name": "Jayride",
      "url": "",
      "publicUrl": "https://www.jayride.com/",
      "programUrl": "https://jayride.com/jayride-affiliates",
      "blurb": "compare and pre-book airport shuttles and private transfers."
    },
    "welcomePickups": {
      "name": "Welcome Pickups",
      "url": "",
      "publicUrl": "https://www.welcomepickups.com/",
      "programUrl": "https://partner.welcomepickups.com/affiliates/",
      "blurb": "pre-booked airport transfers with a fixed price in selected cities."
    }
  },
  "guide": {
    "url": "/guides/getting-to-the-airport-before-5am/",
    "title": "Getting to the airport before 5 a.m.: what actually runs",
    "navLabel": "Early-flight guide"
  }
};
