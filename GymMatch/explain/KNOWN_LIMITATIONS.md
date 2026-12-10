# Known Limitations

| Limitation | Why | Possible future improvement |
|---|---|---|
| Gym data is **sample** data | Real hours/prices/equipment must be verified by the team; inventing them would be wrong. | Replace the 4 gyms in `data.js` with verified real gyms. |
| Distance is a straight line, travel time is an estimate (25 km/h) | Road distance and traffic need an online map service, which needs more than HTML/CSS/JS. | Use a map API with a server. |
| Area coordinates are approximate area centres | The user picks an area, not an exact address. | Ask for the exact location (browser geolocation). |
| No accounts / login, nothing is saved | Needs a server and database; outside the project scope. | Add a back end. |
| Diet numbers are general estimates | Formulas give averages, not medical results. A note says so on the page. | Review by a nutritionist. |
| Gyms open the same hours every day | Kept simple. | Add per-day hours. |
| English only | Kept simple. | Add Arabic (with `dir="rtl"`). |
