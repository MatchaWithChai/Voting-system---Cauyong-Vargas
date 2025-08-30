// Voting page functionality
const voteBtn = document.getElementById('submitVote');
const message = document.getElementById('message');

function getVoteData() {
  return JSON.parse(localStorage.getItem('voteData')) || {
    votes: { president:{}, vicePresident:{}, treasurer:{}, secretary:{}, pio:{} },
    votedIds: []
  };
}

voteBtn.addEventListener('click', () => {
  message.textContent = "";
  message.className = "message";
  const userId = document.getElementById('userId').value.trim();
  if (!userId) {
    message.textContent = "Please enter your ID number.";
    message.classList.add("error");
    return;
  }

  let voteData = getVoteData();

  if (voteData.votedIds.includes(userId)) {
    message.textContent = "This ID has already voted.";
    message.classList.add("error");
    return;
  }

  const positions = ["president", "vicePresident", "treasurer", "secretary", "pio"];
  let chosenVotes = {};
  for (let pos of positions) {
    let selected = document.querySelector(`input[name=${pos}]:checked`);
    if (!selected) {
      message.textContent = `Please select a candidate for ${pos}.`;
      message.classList.add("error");
      return;
    }
    chosenVotes[pos] = selected.value;
  }

  for (let pos of positions) {
    let candidate = chosenVotes[pos];
    if (!voteData.votes[pos][candidate]) {
      voteData.votes[pos][candidate] = 0;
    }
    voteData.votes[pos][candidate] += 1;
  }

  voteData.votedIds.push(userId);
  localStorage.setItem('voteData', JSON.stringify(voteData));

  message.textContent = "Vote submitted successfully!";
  message.className = "message success";
});