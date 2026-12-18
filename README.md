# YouthX Originals footwear store (front end)

A complete shopping website front end for YouthX, selling 100% original footwear (sneakers, sports shoes, casual shoes, slides, clogs) with bills. It is plain HTML, CSS and JavaScript. You do not need to install anything.

## Pages

| Page | Link | What it does |
| --- | --- | --- |
| Home | `#/` | Hero banner, trust bar (original, GST bill, box, exchange), shop by brand, shop by category, bestsellers, store policy, Instagram |
| Brand | `#/brand/Nike` | All products of one brand |
| Men / Women | `#/men`, `#/women` | Shoes (Sneakers, Sports, Casual) and Slides & Clogs |
| PLP | `#/men/sneakers` | Product list with category chips, brand filter, UK size filter and sort |
| PDP | `#/product/men-sneakers-1` | Brand, original badge, colours, UK sizes, UK/US/EU size chart, Add to Bag, Buy Now, pincode check, details |
| Bag | `#/cart` | Change quantity, remove, price summary, free delivery bar |
| Checkout | `#/checkout` | Contact, address, payment (UPI, card, net banking). COD is shown as not available |
| Order placed | `#/order/<id>` | Order confirmation |
| Store policy | `#/policies` | The 4 YouthX policies (original with bill, exchange only, prepaid only, behave) |
| About, Contact | `#/about`, `#/contact` | Brand story and contact form |

The bag and the demo orders are saved in the browser (localStorage). No real payment is taken.

## Get it on your Mac (first time only)

Open Terminal and run:
```
cd ~/Desktop
git clone https://github.com/Alpachinoo/youthx-originals.git
cd youthx-originals
python3 -m http.server 8000
```
Then open http://localhost:8000.

## Get the latest changes

```
cd ~/Desktop/youthx-originals
git pull
```
Then refresh the browser.

The older clothing version is in the `clothing-version` folder: open http://localhost:8000/clothing-version/

## Run it on your Mac (without git)

Option A (quickest): double-click `index.html`. It opens in your browser.

Option B (a local server, recommended):

2. Open the Terminal app (press Cmd + Space, type "Terminal", press Return).
3. Go into the folder:
   ```
   cd ~/Desktop/youthx-originals
   ```
4. Start the server:
   ```
   python3 -m http.server 8000
   ```
5. Open http://localhost:8000 in Safari or Chrome.
6. To stop the server, go back to Terminal and press Ctrl + C.

## Change things

- Products, brands, categories, prices, sizes, policies, Instagram, email and phone: `data.js`. Use the real model names from your bills.
- Colours and layout: `styles.css` (brand colours are at the top: `--green`, `--lime`, `--black`).
- Logo: `logo.svg`. Replace it with your real logo file (keep the same name).
- Real product photos: put images in an `images/` folder and change the `tile()` function in `app.js` to show `<img src="...">`.
- Order placement: see the comment `Later: send order to the backend here` in `app.js`.
