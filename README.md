# Textarea UI Upgrade — Video Screen Recreation

Runnable vanilla HTML/CSS/JavaScript project recreated from the uploaded 12.13-second video titled **TEXTAREA UI UPGRADE — HTML | CSS | JS**.

## Video screen elements
- Main title: TEXTAREA UI UPGRADE.
- Basic Textarea UI: simple white rounded container, “Write something...” placeholder and resizable textarea.
- Premium Textarea UI: purple gradient border, large text area, toolbar buttons for emoji, attachment and link, `0/150` character counter and progress indicator.
- Closing example text: “Building a premium textarea UI with auto resize, character counter, emoji support, link insertion, progress bar and smooth interactions. This makes the user experience much better than a basic textarea. 😊”

## Readable code fragments from the video
The final screen source preview visibly contains:
```html
<button class="attach">
  <i class="fa-solid fa-paperclip"></i>
</button>
<button class="link">
  <i class="fa-solid fa-link"></i>
</button>
<span class="counter">
  <span id="count">0</span>/150
</span>
```
A visible JavaScript fragment updates the character count from the textarea's current value:
```js
text.oninput = () => {
  count.textContent = text.value.length;
};
```
The CSS preview includes the following visible concepts:
```css
.toolbar button {
  width: 26px;
  height: 26px;
  background: #f7f5ff;
  color: #6d5dfc;
  cursor: pointer;
}

.counter.limit {
  background: #FFF1F1;
  color: #EF4444;
}
```
Some tiny code panel text is not fully legible. Readable fragments, class names and behaviours are preserved; remaining markup, responsive styling and interactions are reconstructed as a complete project.

## Functionality
- Basic textarea with native resizing.
- Premium textarea automatically grows as text is entered (up to 300px).
- Live character counter with 150-character visual threshold.
- Progress bar reflects character usage.
- Counter and progress turn red after exceeding 150 characters (the UI permits over-limit input as shown by the video’s `205/150` example).
- Emoji button inserts 😊 at the cursor.
- Attachment button opens the local file picker and shows selected filename (no upload).
- Link button prompts for an HTTP/HTTPS URL and inserts it at the cursor.
- Responsive layout and reduced-motion support.

## Run
Open `index.html`, or use:
```bash
python3 -m http.server 8000
```
Visit http://localhost:8000.

## Limitations
This is a front-end UI demo. Attachments are selected locally but not uploaded; inserted links are text and are not sent to a backend. There is no server-side storage or publishing workflow.
