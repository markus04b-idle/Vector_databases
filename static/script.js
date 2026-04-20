// Similarity comparison functionality
const similarityButton = document.getElementById('similarity-button');
const textInput1 = document.getElementById('text-input-1');
const textInput2 = document.getElementById('text-input-2');
const similarityStatus = document.getElementById('similarity-status');
const modal = document.getElementById('modal');
const modalSimilarity = document.getElementById('modal-similarity');
const close = document.getElementsByClassName('close')[0];

similarityButton.addEventListener('click', async () => {
  const text1 = textInput1.value.trim();
  const text2 = textInput2.value.trim();
  
  if (!text1 || !text2) {
    similarityStatus.textContent = 'Please enter both texts to compare.';
    similarityStatus.className = 'status error';
    return;
  }

  similarityStatus.textContent = 'Comparing texts...';
  similarityStatus.className = 'status';

  try {
    const response = await fetch(`/similarity?text1=${encodeURIComponent(text1)}&text2=${encodeURIComponent(text2)}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error(`Server error: ${response.statusText}`);
    }

    const data = await response.json();
    const similarity = (data.similarity * 100).toFixed(2);
    modalSimilarity.textContent = `${similarity}%`;
    modal.classList.remove('hidden');
    similarityStatus.textContent = 'Comparison complete.';
    similarityStatus.className = 'status success';
  } catch (err) {
    similarityStatus.textContent = `Error: ${err.message}`;
    similarityStatus.className = 'status error';
  }
});

// Close modal when clicking the close button
close.onclick = () => {
  modal.classList.add('hidden');
};

// Close modal when clicking outside the modal content
window.onclick = (event) => {
  if (event.target == modal) {
    modal.classList.add('hidden');
  }
};
