const button = document.getElementById('embed-button');
const textInput = document.getElementById('text-input');
const result = document.getElementById('result');
const vectorOutput = document.getElementById('vector-output');
const status = document.getElementById('status');

button.addEventListener('click', async () => {
  const text = textInput.value.trim();
  if (!text) {
    status.textContent = 'Please enter text to embed.';
    status.className = 'status error';
    return;
  }

  status.textContent = 'Embedding text...';
  status.className = 'status';
  result.classList.add('hidden');

  try {
    const response = await fetch('/embed', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ text }),
    });

    if (!response.ok) {
      throw new Error(`Server error: ${response.statusText}`);
    }

    const data = await response.json();
    vectorOutput.textContent = JSON.stringify(data.vector, null, 2);
    result.classList.remove('hidden');
    status.textContent = 'Embedding complete.';
    status.className = 'status success';
  } catch (err) {
    status.textContent = `Error: ${err.message}`;
    status.className = 'status error';
  }
});
