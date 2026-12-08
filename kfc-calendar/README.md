# KFC joulukalenteri door opener

A small browser script for the KFC advent calendar at https://kfcpeli.fi/.
While you are signed in, it opens every door from 1 up to today's date in December,
using the tries the site still allows (3 per door), and then shows what you got.

It does not sign in or out, switch accounts or solve CAPTCHAs. It only clicks doors
that the site itself still shows as open.

## Install (bookmarklet)

1. Create a new bookmark in your browser.
2. Paste the whole contents of `bookmarklet.txt` as the bookmark's URL.

## Use

1. Go to https://kfcpeli.fi/ and sign in as usual.
2. Click the bookmark.
3. Wait. Each try takes a few seconds. When it is done, a popup lists any result
   that is not "Ei voittoa". Full results are in the browser console.

You can also paste `open-doors.js` into the developer console on the calendar page.

## How it works

Each door is a button labelled `Calendar day N`. The script clicks it, reads the
result popup, closes it with "Takaisin kalenteriin", and repeats until the door
shows `day-played` (no tries left) or 3 tries are done.
