# YouthX store (front end)

A complete shopping website front end for YouthX. It is plain HTML, CSS and JavaScript. You do not need to install anything.

## Pages

| Page | Link | What it does |
| --- | --- | --- |
| Home | `#/` | Hero banner, shop by category, Men/Women banners, bestsellers, new and trending, store policy, Instagram |
| Men / Women | `#/men`, `#/women` | Topwear (Hoodies, Jackets, Shirts) and Bottomwear (Lowers, Jeans) |
| PLP | `#/men/hoodies` | Product list with category chips, size filter and sort |
| PDP | `#/product/men-hoodies-1` | Colours, sizes, size chart, Add to Bag, Buy Now, pincode check, details |
| Bag | `#/cart` | Change quantity, remove, price summary, free delivery bar |
| Checkout | `#/checkout` | Contact, address, payment (UPI, card, net banking). COD is shown as not available |
| Order placed | `#/order/<id>` | Order confirmation |
| Store policy | `#/policies` | The 3 YouthX policies |
| About, Contact | `#/about`, `#/contact` | Brand story and contact form |

The bag and the demo orders are saved in the browser (localStorage). No real payment is taken.

## Run it on your Mac

Option A (quickest): double-click `index.html`. It opens in your browser.

Option B (a local server, recommended):

1. Unzip `youthx-store.zip` (double-click it in Finder).
2. Open the Terminal app (press Cmd + Space, type "Terminal", press Return).
3. Go into the folder. If it is in Downloads:
   ```
   cd ~/Downloads/youthx-store
   ```
4. Start the server:
   ```
   python3 -m http.server 8000
   ```
5. Open http://localhost:8000 in Safari or Chrome.
6. To stop the server, go back to Terminal and press Ctrl + C.

## Change things

- Products, categories, prices, policies, Instagram, email and phone: `data.js`.
- Colours and layout: `styles.css` (brand colours are at the top: `--green`, `--lime`, `--black`).
- Logo: `logo.svg`. Replace it with your real logo file (keep the same name).
- Real product photos: put images in an `images/` folder and change the `tile()` function in `app.js` to show `<img src="...">`.
- Order placement: see the comment `Later: send order to the backend here` in `app.js`.
