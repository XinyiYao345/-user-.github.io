const landing = document.getElementById('landing');
const story = document.getElementById('story');
const startButtons = document.querySelectorAll('.start-btn');
const backBtn = document.getElementById('backToLanding');
const storyTitle = document.getElementById('storyTitle');
const storyText = document.getElementById('storyText');
const mediaContainer = document.getElementById('mediaContainer');
const nextBtn = document.getElementById('nextBtn');




let currentEmotion = null;
let storyIndex = 0;

startButtons.forEach(button => {
  button.addEventListener('click', () => {
    currentEmotion = button.getAttribute('data-emotion');
    storyIndex = 0;
    showStoryPart();
    landing.classList.add('hidden');
    landing.classList.remove('active');
    story.classList.remove('hidden');
    story.classList.add('active');
  });
});

backBtn.addEventListener('click', () => {
  story.classList.add('hidden');
  story.classList.remove('active');
  landing.classList.remove('hidden');
  landing.classList.add('active');

  mediaContainer.innerHTML = '';
});


nextBtn.addEventListener('click', () => {
  storyIndex++;
  if (storyIndex >= stories[currentEmotion].length) {
    alert('You reached the end of this emotion story.');
    return;
  }
  showStoryPart();
});



function playVideo() {
  secretVideo.style.display = 'block';
  secretVideo.play();
}



function showStoryPart() {
  const part = stories[currentEmotion][storyIndex];
  storyTitle.textContent = part.title;
  storyText.textContent = part.text;
  mediaContainer.innerHTML = part.media;
}

document.querySelectorAll('.next-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const currentSection = btn.closest('.story-part');
    const nextId = btn.dataset.next;
    currentSection.classList.remove('active');
    currentSection.classList.add('hidden');
    if(nextId !== 'end'){
      document.getElementById(nextId).classList.remove('hidden');
      document.getElementById(nextId).classList.add('active');
    } else {
      alert('The story has ended. Thank you!');
    }
  });
});