// Dashboard page functionality
function getVoteData() {
  return JSON.parse(localStorage.getItem('voteData')) || { votes: {}, votedIds: [] };
}

async function renderTally() {
  const data = getVoteData().votes;
  const positions = ["president", "vicePresident", "treasurer", "secretary", "pio"];

  for (let pos of positions) {
    const ul = document.getElementById(pos);
    ul.innerHTML = "";
    const candidates = data[pos] || {};
    for (let candidate in candidates) {
      let li = document.createElement('li');
      li.textContent = `${candidate}: ${candidates[candidate]} votes`;
      ul.appendChild(li);
    }
  }
}

document.getElementById('refreshBtn').addEventListener('click', renderTally);

// Back to Voting button functionality
document.getElementById('backToVotingBtn').addEventListener('click', function() {
  // Navigate back to the voting page
  window.location.href = 'index.html';
});

window.addEventListener('storage', async (event) => {
  if (event.key === 'voteData') {
    await new Promise(resolve => setTimeout(resolve, 500));
    renderTally();
  }
});

renderTally();