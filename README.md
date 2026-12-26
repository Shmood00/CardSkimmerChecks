# Skimmer Guard

Skimmer Guard helps protect your card when you shop online in Safari on an iPhone.

Criminals sometimes hide code in a store's checkout page that copies your card number as you type it. This is called a card skimmer. The page looks normal, and the store often doesn't know.

Skimmer Guard checks payment pages for signs of a skimmer. It locks the card box while it checks, and warns you if something looks wrong.

> **It can't catch everything.** No warning doesn't mean a page is safe. Apple Pay or PayPal is still safer than typing your card number.

## Made with AI

The code, the skimmer list and this guide were created with **Claude**, an AI assistant made by Anthropic. [Shmood00](https://github.com/Shmood00) directed the project, tested it on an iPhone and maintains it.

AI can make mistakes, and no independent security expert has reviewed this project. The code is all here if you'd like to check it. This isn't an Anthropic product, and Anthropic doesn't endorse or support it.

## What you need

- An iPhone with iOS 15.1 or later
- The Safari browser
- The [Userscripts app](https://apps.apple.com/app/userscripts/id1463298887) from the App Store. It's made by a separate developer and runs small add-on scripts in Safari.

## Install it

### Step 1: Get the app

1. Install **Userscripts** from the App Store.
2. Open it once, then close it.

### Step 2: Turn it on in Safari

1. Open the **Settings** app.
2. Go to **Apps > Safari > Extensions > Userscripts**. On older versions of iOS, go to **Safari > Extensions > Userscripts**.
3. Turn it on.
4. Set **All Websites** to **Allow**.

It needs this access to check any store you visit. It also means the script can see the pages you open, so only install scripts from people you trust. You can read all of this one's code in this repository.

### Step 3: Add Skimmer Guard

1. In **Safari**, open the [Skimmer Guard script](https://raw.githubusercontent.com/Shmood00/CardSkimmerChecks/main/skimmer-guard.user.js). You'll see a page of code. That's normal.
2. Tap the **page menu button** in the address bar.
3. Tap **Userscripts**.
4. Tap the message that says a script was found, then tap **Install**.

### Step 4: Check that it works

1. Open the [test page](https://en.wikipedia.org/wiki/Web_skimming?skimmer-live-test) in Safari. It's a normal Wikipedia page and isn't infected.
2. Wait about five seconds.

A green screen should appear with three lines that say **PASSED**. Tap **Close**, and you're done.

## Using it

You don't need to do anything. Shop as usual, and it starts by itself on most payment pages.

| What you see | What it means | What to do |
|---|---|---|
| **Skimmer Guard is on** | It's watching and hasn't found anything so far | Carry on, but remember it can miss things |
| **Checking this page** | The card box is locked for up to 8 seconds. This is not a result | Wait for the message to change. If it doesn't, don't enter your card |
| **Couldn't read some scripts** | The check is incomplete | Use Apple Pay or PayPal if you can |
| **CAUTION** | Something looks unusual, but it may be a false alarm | Use Apple Pay or PayPal, or shop somewhere else |
| **STOP** | It found signs of a known skimmer | Don't enter your card. Leave the page |

**Already typed your card on a page that shows STOP?** Call the number on the back of your card and tell your bank.

## If something isn't working

**There's no green screen on the test page**
- Check that Userscripts is on and **All Websites** is set to **Allow**.
- Reload the page, and make sure the address still ends in `?skimmer-live-test`.

**Userscripts isn't in the page menu**
- Open the app once, then repeat Step 2.

**There's no install message**
- Reload the script page. The address must end in `skimmer-guard.user.js`.

**There's no note on a checkout page**
- Some stores aren't recognized. Tap the card box, which often starts the check. If you still see nothing, assume the page wasn't checked.

**A store you trust is blocked**
- You can tap **Unlock and continue** on a CAUTION. Please also [report it](https://github.com/Shmood00/CardSkimmerChecks/issues) with the store's name and the exact warning. Never include your card details.

## Updating

- **The skimmer list** updates by itself.
- **The script** needs a tap from you. From version 1.1.1, it shows a message on payment pages when a newer version is out.

To update the script:

1. In Safari, open the Userscripts menu, the same way you did when you installed it.
2. If you see an update for Skimmer Guard, tap it.
3. If you don't, repeat Step 3 above and install the new version over the old one.

## Removing it

Go to **Settings > Apps > Safari > Extensions > Userscripts** and turn it off, or delete the Userscripts app.

## Your privacy

- It never saves or sends what you type, including your card number.
- The checks run on your iPhone.
- On payment pages, it looks up how old the page's web addresses are. To do that, it sends those domain names, such as `store.com`, to public registries (Verisign and rdap.org).
- It downloads the skimmer list from GitHub, and downloads a page's script files again to check them.

## What it can't do

- Protect you inside store apps, or in pages that open inside apps like Instagram or Facebook
- Work in other browsers, such as Chrome
- Work in private tabs, unless you allow Userscripts in Private Browsing
- See theft that happens on the store's own servers
- Catch every new or well-hidden skimmer

This is a volunteer project and comes with no guarantee.

---

## For contributors

`skimmer-list.txt` is the list of attacker addresses and code that the script reads.

- `domain`, `ip`, `path` and `code` lines trigger **STOP**. `watch` lines are less certain and only trigger **CAUTION**.
- List attackers only, never the stores that were attacked.
- Don't open any address on the list.

### List format

One entry per line. Lines starting with `#` are notes.

| Line | Meaning |
|---|---|
| `updated 2026-12-26` | Date of the last change |
| `# newest script: 1.1.1` | Newest version of the script. People with an older one see an update message |
| `domain bad-example.com` | Attacker domain, including its subdomains |
| `ip 192.0.2.1` | Attacker server |
| `path cdn.example.com/gh/account/` | Attacker account on a shared host |
| `code Name: piece one \| piece two` | Skimmer code. Every piece must appear in the same file |
| `watch maybe-bad.example` | Less certain address. Shows a caution without locking the page |

In `skimmer-list.txt`, separate code pieces with a plain `|`.

### Adding entries

1. Only add entries from a published security report, and name the report in the commit message.
2. Don't add shared services such as `workers.dev` or `amazonaws.com`. Add the exact subdomain instead.
3. Change the `updated` date.
4. If you upload a new script, change the `# newest script` line to match its `@version`. Upload the script files first.

## Sources

- Sansec: [QuickFetch](https://sansec.io/research/quickfetch-supply-chain-attacks), [RenCommerce](https://sansec.io/research/rencommerce-webrtc-skimmer), [Convertr](https://sansec.io/research/convertr-plausible-supply-chain-attack), [deepveindrilling](https://sansec.io/research/magento-cms-block-loader-deepveindrilling), [Shopify apps](https://sansec.io/research/shopify-app-supply-chain-attack), [Stripe API](https://sansec.io/research/stripe-api-skimmer-infrastructure), [GorgonAgora](https://sansec.io/research/gorgonagora-fake-storefront-skimming-network), [SVG skimmer](https://sansec.io/research/svg-onload-magecart-skimmer), [WebRTC skimmer](https://sansec.io/research/webrtc-skimmer), [PrestaShop retailer](https://sansec.io/research/global-retailer-prestashop-hacked)
- [Guardio Labs](https://guard.io/labs/partyline---the-card-skimming-crew-behind-papercut-on-300-payment-pages), Report URI, Reflectiz and [The Hacker News](https://thehackernews.com/2026/12/hackers-plant-card-skimming-loaders-on.html)
- [Confiant](https://blog.confiant.com/p/skimming-on-the-blockchain-a-magecart), [ThreatMon](https://threatmon.io/contractskim-a-blockchain-based-magecart-skimmer-campaign-and-cpp-analysis/), [Silent Push](https://www.silentpush.com/blog/magecart/) and [CloudSEK](https://www.cloudsek.com/blog/woocommerce-payment-skimmer-card-data-theft-checkout-backdoor)
- [Ohey](https://ohey.ca/research/christmas-2026-checkout-skimmers/) and [Scott Helme](https://x.com/Scott_Helme)
- [ThreatFox by abuse.ch](https://threatfox.abuse.ch/browse/malware/js.magecart/)
- [Maltrail Trails](https://github.com/stamparm/trails), MIT-licensed version only. See `THIRD-PARTY-NOTICES.md`.

## Mistakes

If something is listed in error, [open an issue](https://github.com/Shmood00/CardSkimmerChecks/issues) with the entry and the reason.
