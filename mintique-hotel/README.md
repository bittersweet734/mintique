# Mintique Hotel

A responsive boutique hotel landing page built with React, Vite, Tailwind CSS, and Lucide React.

## Run locally

Install Node.js 20.19+ or 22.12+, then run these commands from this folder.

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. Run `npm run build` to create the static site in `dist/` or `npm run preview` to serve the production build locally.

## Customize

Edit `src/data/hotelData.js` for the rooms, rates, amenities, and sample testimonials, and `src/data/destinations.js` for destinations and airports. The booking form filters room types by total guest capacity. The summary updates as dates change and multiplies the nightly rate in Philippine pesos (PHP) by the number of nights. Hotel details, guest reviews, and rates are illustrative.

Availability, reservations, and newsletter subscriptions are frontend demonstrations. The newsletter confirmation uses component state. The map link points to El Nido, the sample location.

## Photography

The bundled photographs are from Unsplash. Source image links are below.

- [Hotel exterior](https://images.unsplash.com/photo-1542314831-068cd1dbfeeb)
- [Lounge interior](https://images.unsplash.com/photo-1618221195710-dd6b41faaea6)
- [Matcha](https://images.unsplash.com/photo-1515823064-d6e0c04616a7)
- [Studio](https://images.unsplash.com/photo-1618773928121-c32242e63f39)
- [Terrace suite](https://images.unsplash.com/photo-1566665797739-1674de7a421a)
- [Penthouse](https://images.unsplash.com/photo-1631049307264-da0ec9d70304)

## Publish to GitHub Pages

1. Create a GitHub repository named `mintique-hotel`.
2. Add the contents of this folder at the repository root on the `main` branch. Include `.github/workflows/deploy.yml` and `package-lock.json`. The extracted project folder itself should be the repository root.
3. In the repository, open **Settings → Pages** and select **GitHub Actions** under **Build and deployment → Source**.
4. Open **Actions → Deploy Mintique Hotel to GitHub Pages → Run workflow** and select `main`. Future pushes to `main` deploy automatically.
5. Follow the deployment link shown in the successful workflow. For a standard project site, the address is `https://YOUR-USERNAME.github.io/mintique-hotel/`.

Vite uses relative asset URLs, so the build also works under a differently named repository. The workflow builds and uploads `dist/` automatically.

## Philippine travel planner

Destination cards preselect Palawan, Boracay, Bohol, Cebu, Siargao, or Manila in the transport planner. The planner reviews one-way flight, rental car, and airport taxi details. Provider links open flight search or local transport listings. Availability, fares, and bookings are handled independently by the providers.

### Destination photo credits

Wikimedia Commons photos were resized for the web and retain their original licenses.

| Destination | Photograph and creator | License |
| --- | --- | --- |
| Palawan | [Lagoon in El Nido](https://commons.wikimedia.org/wiki/File:Lagoon_in_El_Nido.jpg), Firth m | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| Boracay | [Boracay White beach](https://commons.wikimedia.org/wiki/File:Boracay_White_beach.jpg), Oscar W. Rasson | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) |
| Bohol | [The Chocolate Hills of Bohol](https://commons.wikimedia.org/wiki/File:The_Chocolate_Hills_of_Bohol.jpg), Mmlibranda | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| Cebu | [Kawasan Falls Cebu](https://commons.wikimedia.org/wiki/File:Kawasan_Falls_Cebu.jpg), Rollymagpayo | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| Manila | [Street in Intramuros](https://commons.wikimedia.org/wiki/File:Street_in_Intramuros_(17267094066).jpg), Jorge Láscar | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) |
| Siargao | [Green coconut trees under blue sky](https://unsplash.com/photos/green-coconut-trees-under-blue-sky-clllGLYtLRA), Alejandro Luengo | [Unsplash License](https://unsplash.com/license) |

## Update contact details

Set the hotel email, phone number, and official Facebook Page URL in the `contact` object in `src/data/hotelData.js`. The supplied email and phone are samples, and the Facebook link defaults to a page search until an official URL is configured.

## Hero slideshow

The six dots select the destination photos. Selecting another photo pauses autoplay. Select the highlighted dot to pause or resume autoplay.

## Booking confirmation

Select a room, enter stay details, then choose **Review stay**. The trip planner opens its thank-you page directly from **Review trip**. The confirmation page displays a demo reference, room, dates, guest count, and estimated total. The page is shown for the current session only. It does not reserve inventory, charge a payment, or send an email.
