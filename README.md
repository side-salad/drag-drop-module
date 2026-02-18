# Flask Drag and Drop File Upload Module
A lightweight, plug-and-play drag-and-drop file upload interface for Flask applications. This module provides static assets (HTML, JS, CSS) and a Flask Blueprint to register everything automatically with minimal setup.

### Features
- Drag and drop file upload UI
- Manual file selection fallback
- Confirmation before sending
- Vanilla JS (no external dependencies)
- Simple setup

### Setup
1. Register blueprint
`init_dragdrop(app)`
    - This makes html ready to include in temaplte as well as static files
2. Use in you template:
```
<head>
    <title>Upload</title>
    <link rel="stylesheet" href="{{ url_for('dragdrop.static', filename='drag_drop.css') }}">
</head>
<body>
    <h1>Upload File</h1>

    {% include 'dragdrop.html' %}

    <script src="{{ url_for('dragdrop.static', filename='drag_drop.js') }}"></script>
    <script>
        // Set this to your upload endpoint
        setupDragAndDrop("{{ url_for('upload_file') }}");
    </script>
</body>
```
3. Define upload endpoint in Flask
```
@app.route('/upload', methods=['POST'])
def upload_file():
    file = request.files.get('file')
    if not file:
        return "No file", 400

    # Do something with the file
    # e.g., save to DB or filesystem

    return "Upload complete", 200
```

### File structure
dragdrop/
- __init__.py
- templates/
    - drag_drop.html
- static/
    - drag_drop.css
    - drag_drop.js

### Changing styles
The drag-and-drop module is built with easily customizable CSS classes and IDs. You can override the styles via your own stylesheet or inline styles to match your application's design.

Below is a guide to all key elements and their purposes:

**Container Layout**

| Selector     | Description                           | Suggested Customizations               |
| ------------ | ------------------------------------- | -------------------------------------- |
| `.container` | The main wrapper for the whole module | Padding, alignment, layout adjustments |
| `.formats`   | Shows supported file formats text     | Font, margin, color, alignment         |

---

**Drop Zone Area**

| Selector                    | Description                                      | Suggested Customizations                            |
| --------------------------- | ------------------------------------------------ | --------------------------------------------------- |
| `#drop-area` / `.drop-area` | The area where files are dragged and dropped     | Border, background color, padding, size             |
| `.drop-area.highlight`      | Active state when file is dragged over the area  | Highlight border or background to indicate activity |
| `#drop-text`                | Text inside drop area, changes on file selection | Typography, message content, alignment              |
| `.drop-area img`            | Icon shown before file selection                 | Replace with your own image or icon style           |

---

**File Upload Controls**

| Selector          | Description                                           | Suggested Customizations                      |
| ----------------- | ----------------------------------------------------- | --------------------------------------------- |
| `#fileElem`       | Hidden file input triggered by clicking the drop area | Not typically styled, but can be repositioned |
| `#confirm-upload` | Button to confirm and trigger the file upload         | Button colors, borders, hover effects         |

---

**Upload Message Box**

| Selector                              | Description                        | Suggested Customizations          |
| ------------------------------------- | ---------------------------------- | --------------------------------- |
| `#upload-message` / `.upload-message` | Message area to show upload status | Font, background, border, padding |
| `.upload-message.success`             | Style for success messages         | Green tones, icons, etc.          |
| `.upload-message.error`               | Style for error messages           | Red tones, alert symbols          |
| `.upload-message.info`                | Style for general info messages    | Blue tones, neutral styling       |

---

**JavaScript Hooked Elements**

These elements are used by the internal JavaScript logic (`drag_drop.js`). Ensure that any structural changes preserve their IDs or classes unless you also update the JS logic.

| Element ID / Class | Required for JS? | Description                      |
| ------------------ | ---------------- | -------------------------------- |
| `#drop-area`       | ✅                | Click / drag target              |
| `#fileElem`        | ✅                | File input trigger               |
| `#confirm-upload`  | ✅                | Button to finalize upload        |
| `#drop-text`       | ✅                | Updated to reflect selected file |
| `#upload-message`  | ✅                | Displays upload result feedback  |

---

**Tip: Overriding Styles**

To override any default style, simply redefine the selectors in your app’s main stylesheet:

```css
/* Example override */
.drop-area {
  border-color: #0077cc;
  background-color: #eef6fb;
}

#confirm-upload {
  background-color: #0077cc;
  color: white;
  border: none;
}
```