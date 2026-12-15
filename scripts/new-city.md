# Adding a city page (EarlyFlightRide)

1. Pick a city where people ask about pre-dawn airport trips. Candidates: Denver, Minneapolis, Chicago O'Hare/Midway, Atlanta, Boston, Austin.
2. Use official sources only: the airport's ground-transportation pages (taxi, shuttle, transit), the transit agency's route schedule (copy first-trip times with the day type), and operator pages. Some airport sites (flysfo.com, flylax.com) returned 403 to curl. Use a fetch tool, or pick another city.
3. Record the actual first-departure times and stops. Never invent times, companies, phones or fares. Write fares as "as listed <date>".
4. Create `data/cities/<st>-<city-slug>.json` from `scripts/city.template.json`. Transit listings use `locationNote` instead of an address.
5. `npm run check` must pass. Commit as `EarlyFlightRide <editor@earlyflightride.example>`, push `main`, run `npm run indexnow`.
