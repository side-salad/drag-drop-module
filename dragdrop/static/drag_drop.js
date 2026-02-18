function setupDragAndDrop(uploadUrl) {
  const dropArea = document.getElementById('drop-area');
  const fileInput = document.getElementById('fileElem');
  const confirmButton = document.getElementById('confirm-upload');
  const dropText = document.getElementById('drop-text');

  let selectedFile = null;

  dropArea.addEventListener('click', () => fileInput.click());

  fileInput.addEventListener('change', () => {
    selectedFile = fileInput.files[0];
    updateUIAfterSelection();
  });

  dropArea.addEventListener('dragover', event => {
    event.preventDefault();
    dropArea.classList.add('highlight');
  });

  dropArea.addEventListener('dragleave', event => {
    event.preventDefault();
    if (!selectedFile) {
      dropArea.classList.remove('highlight');
    }
  });

  dropArea.addEventListener('drop', event => {
    event.preventDefault();
    selectedFile = event.dataTransfer.files[0];
    updateUIAfterSelection();
  });

  confirmButton.addEventListener('click', () => {
    if (!selectedFile) {
      alert("No file selected.");
      return;
    }
    confirmButton.disabled = true;
    confirmButton.textContent = 'Uploading....';

    const formData = new FormData();
    formData.append('file', selectedFile);

    function showMessage(text, type = 'info', duration = 5000) {
      const messageBox = document.getElementById('upload-message');
      messageBox.textContent = text;
      messageBox.className = `upload-message ${type}`;
      messageBox.style.display = 'block';

      setTimeout(() => {
        messageBox.style.display = 'none';
      }, duration);
    }

    fetch(uploadUrl, {
      method: 'POST',
      body: formData
    }).then(response => {
      if (response.ok) {
        showMessage("Upload successful!", 'success');
        resetUI();
      } else {
        return response.text().then(text => {
          throw new Error(text || "Upload failed. Please try again.");
        });
      }
    }).catch((error) => {
      showMessage('Error: Wrong File type', 'error');
    }).finally(() => {
      confirmButton.disabled = false;
      confirmButton.textContent = 'Upload';
    });
  });

  function updateUIAfterSelection() {
    if (!selectedFile) return;
    dropArea.classList.add('highlight');
    dropText.textContent = `Selected file: ${selectedFile.name}`;
    dropText.style.fontFamily = `'Arial', 'Helvetica'`;
    confirmButton.style.display = 'inline-block';
    const img = dropArea.querySelector('img');
    if (img) {
      img.style.display= 'none';
    }
  }

  function resetUI() {
    selectedFile = null;
    fileInput.value = '';
    dropArea.classList.remove('highlight');
    dropText.innerHTML = '<b>Drop</b> a file here or <b>click</b> to upload';
    confirmButton.style.display = 'none';
    fileInput.value = '';
    const img = dropArea.querySelector('img');
    if (img) {
      img.style.display= 'block';
    }
  }
}