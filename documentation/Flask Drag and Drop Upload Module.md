# Module name: flask-dragdrop

A lightweight, plug-and-play drag-and-drop file upload interface for Flask applications. This module provides static assets (HTML, JS, CSS) and a Flask Blueprint to register everything automatically with minimal setup.

**Important Note:** use `pip install flask-dragdrop` to get package but use `import dragdrop` in actual app to get access to module.
### Features
- Drag and drop file upload UI
- Manual file selection fallback
- Confirmation before sending
- Vanilla JS (no external dependencies)
- Simple setup
### Setup
1. Register blueprint
`init_dragdrop(app)`
    - This makes html ready to include in template as well as static files
1. Use in you template:
```html
<head>
    <title>Upload</title>
    <link rel="stylesheet" href="{{ url_for('dragdrop.static', filename='drag_drop.css') }}">
</head>
<body>
    <h1>Upload File</h1>

    {% include 'drag_drop.html' %}

    <script src="{{ url_for('dragdrop.static', filename='drag_drop.js') }}"></script>
    <script>
        // Set this to your upload endpoint
        setupDragAndDrop("{{ url_for('upload_file') }}");
    </script>
</body>
```
3. Define upload endpoint in Flask
```python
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

| Selector     | Description                           | Suggested Customizations                  |
| ------------ | ------------------------------------- | ----------------------------------------- |
| `.container` | Primary wrapper for the entire module | Adjust padding, alignment, or layout      |
| `.formats`   | Displays supported file format info   | Customize font, color, margins, alignment |

**Drop Zone Area**

|Selector|Description|Suggested Customizations|
|---|---|---|
|`#drop-area` / `.drop-area`|Area for file drag and drop|Style border, background, padding, size|
|`.drop-area.highlight`|Active state when file is dragged over|Highlight border or background|
|`#drop-text`|Text inside drop area|Typography, message content, alignment|
|`.drop-area img`|Icon shown before file selection|Replace with custom image or icon style|

**File Upload Controls**

|Selector|Description|Suggested Customizations|
|---|---|---|
|`#fileElem`|Hidden file input triggered via drop area click|Not usually styled, may adjust position|
|`#confirm-upload`|Button to confirm and initiate file upload|Style button color, border, and hover effects|

**Upload Message Box**

|Selector|Description|Suggested Customizations|
|---|---|---|
|`#upload-message` / `.upload-message`|Message box showing upload status|Font, background, border, padding|
|`.upload-message.success`|Style for success messages|Green tones, success icons|
|`.upload-message.error`|Style for error messages|Red tones, alert symbols|
|`.upload-message.info`|Style for informational messages|Blue tones, neutral styling|

**JavaScript Hooked Elements**
These elements are used in the internal JavaScript (`drag_drop.js`). If you change their IDs/classes, remember to update the JS accordingly.

|ID/Class|Required for JS?|Purpose|
|---|---|---|
|`#drop-area`|✅|File drag-and-drop or click area|
|`#fileElem`|✅|File input trigger|
|`#confirm-upload`|✅|Finalize file upload|
|`#drop-text`|✅|Updates with selected file info|
|`#upload-message`|✅|Shows upload status to the user|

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