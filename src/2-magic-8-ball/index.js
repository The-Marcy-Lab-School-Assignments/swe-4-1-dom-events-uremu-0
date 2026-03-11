// Feel free to use this array of fortunes or come up with your own!
const askBtn = document.querySelector('#ask-btn');
const eight = document.querySelector('#eight');
const answer = document.querySelector('#answer');

const fortunes = [
  'Yes.',
  'No.',
  'Maybe.',
  'Ask again later.',
  'Definitely.',
  'Very doubtful.',
  'Without a doubt.',
  'Better not tell you now.'
];

askBtn.addEventListener('click', () => {

  eight.style.display = 'none';

  // Generating random fortune
  const randomIndex = Math.floor(Math.random() * fortunes.length);
  const randomFortune = fortunes[randomIndex];

  // Setting answer text
  answer.textContent = randomFortune;

  // Shows the answer
  answer.style.display = 'block';
});

/* 
TODO:
- [ ] Add an event listener to the ask button that:
  - [ ] hides the eight ball (hint: adjust the style.display property)
  - [ ] generates a random fortune from the fortunes array
  - [ ] shows the fortune in the answer element
*/
