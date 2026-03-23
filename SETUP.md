# Setup Guide

## 1. Add your photo

Place a photo of the two of you at:
```
public/images/us.jpg
```
It will appear automatically as a circle in the letter. Any `.jpg` image works — it will be cropped to a circle.

## 2. Add background music

Place your audio file at:
```
public/music/background.mp3
```
It will start playing automatically when she opens the envelope (requires her to click first, so the browser allows it).

Recommended vibe: soft piano, romantic instrumental, anything on The Aisle Theory aesthetic.

## 3. Personalise the letter

Open `components/LetterSection.tsx` and:
- Replace `[Name]` with her actual name
- Replace `[Your Name]` with your name
- Edit the letter paragraphs to make them personal to your friendship

## 4. Connect Google Sheets (to receive her answer)

### Step 1 — Create a Google Sheet
1. Go to [sheets.google.com](https://sheets.google.com) and create a new sheet
2. Name the first row headers: `Timestamp`, `Name`, `Response`

### Step 2 — Create a Google Apps Script
1. In your Sheet, go to **Extensions → Apps Script**
2. Delete all existing code and paste this:

```javascript
function doPost(e) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  const data = JSON.parse(e.postData.contents);

  sheet.appendRow([
    data.timestamp,
    data.name,
    data.response
  ]);

  return ContentService
    .createTextOutput(JSON.stringify({ success: true }))
    .setMimeType(ContentService.MimeType.JSON);
}
```

3. Click **Save** (give the project any name)

### Step 3 — Deploy as a Web App
1. Click **Deploy → New deployment**
2. Click the gear icon → select **Web app**
3. Set:
   - **Execute as**: Me
   - **Who has access**: Anyone
4. Click **Deploy** and copy the **Web app URL**

### Step 4 — Add the URL to your project
1. Copy `.env.local.example` to `.env.local`:
   ```
   cp .env.local.example .env.local
   ```
2. Open `.env.local` and paste your URL:
   ```
   GOOGLE_SCRIPT_URL=https://script.google.com/macros/s/YOUR_ID_HERE/exec
   ```
3. Restart the dev server: `npm run dev`

That's it! Her response will now appear instantly in your Google Sheet.

## 5. Run the project

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see it.

## Sharing with her

Once you're happy with it, deploy it to Vercel (free):
1. Push to GitHub
2. Go to [vercel.com](https://vercel.com) → Import project
3. Add `GOOGLE_SCRIPT_URL` in the Vercel environment variables
4. Share the live URL with her
