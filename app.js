const tasks = {
  franka: [
    {title: "Stack the bowls together", file: "franka-stack-bowls3", views: 2},
    {title: "Put the basketball into the basket", file: "franka-short-put-basketball", views: 2},
    {title: "Pick the pen into the box", file: "franka-short-pick-pen", views: 2},
    {title: "Open the drawer", file: "franka-drawer4-uniform", views: 2},
    {title: "Press the plug into the socket", file: "franka-short-press-charger-down", views: 2},
    {title: "Put the cap in the bowl", file: "franka-short-put-cap-in-bowl", views: 2},
    {title: "Put the cup on the green plate", file: "franka-short-put-cup-on-plate", views: 2},
    {title: "Fold the towel from top to bottom", file: "franka-short-fold-towel", views: 2},
    {title: "Insert the stick into the cup", file: "franka-insert-stick-5s", views: 2},
    {title: "Put the chopsticks on the green plate and release the gripper", file: "franka-short-put-chopsticks", views: 2},
    {title: "Remove the plug from the socket", file: "franka-short-remove-plug-out", views: 2}
  ],
  piper: [
    {title: 'Use the left gripper to put the bread on the black plate, then use the right gripper to put the vegetable on the bread', file: 'piper-bimanual-bread-vegetable'},
    {title: 'Grasp both handles of the basket and lift it with both hands', file: 'piper-success-lift-basket-both-hands'},
    {title: 'Wipe the plate with the towel', file: 'piper-success-wipe-plate'},
    {title: 'Put the rubik’s cube on the plate', file: 'piper-success-cube-on-plate'},
    {title: 'Insert the bread into the toaster then release the bread', file: 'piper-success-bread-in-toaster'},
    {title: 'Grasp the kettle by its handle and pour water into the cup', file: 'piper-success-pour-water'},
    {title: 'Put the bread on the black plate', file: 'piper-success-left-place-bread'},
    {title: 'Put the vegetable on the bread', file: 'piper-bread'},
    {title: 'Wipe the plate with the towel', file: 'piper-wipe'},
    {title: 'Put the chicken wing into the bowl', file: 'piper-plate'},
    {title: 'Lift the bucket with the right arm', file: 'piper-demo-lift-bucket'},
    {title: 'Put the rubik’s cube on the plate', file: 'piper-demo-pick-rubik-cube'},
    {title: 'Stack the cups', file: 'piper-demo-stack-cups'},
    {title: 'Put the green cube into the bowl', file: 'piper-demo-put-green-cube'},
    {title: 'Put the red cube into the bowl', file: 'piper-demo-put-red-cube-recovery'}
  ],
  galaxea: [
    {title: 'Open the washing machine door', file: 'galaxea-door-soft-background'},
    {title: 'Grip the knob and maintain the grasping posture', file: 'galaxea-knob-soft-background'},
    {title: 'Pick up the fallen clothes from the floor', file: 'galaxea-laundry-soft-background'},
    {title: 'Take the clothes out of the washing machine', file: 'galaxea-take-clothes-soft-background'}
  ]
};

const names = {franka:'Franka Panda',piper:'PiPER-X',galaxea:'Galaxea R1 Pro'};
const taskPlayer = document.querySelector('#task-player');
const taskTitle = document.querySelector('#task-title');
const strip = document.querySelector('#task-strip');
const overview = document.querySelector('#overview-player');
const coverPlay = document.querySelector('.cover-play');
const robotButtons = [...document.querySelectorAll('[data-platform]')];
const previousTask = document.querySelector('#previous-task');
const nextTask = document.querySelector('#next-task');
let platform = 'franka';
let index = 0;

function selectTask(position, reveal = true) {
  index = position;
  const entries = tasks[platform];
  const task = entries[index];
  taskPlayer.pause();
  taskPlayer.poster = task.file + '.jpg';
  taskPlayer.src = task.file + '.mp4';
  taskTitle.textContent = task.title;
  taskPlayer.setAttribute('aria-label', names[platform] + ' — ' + task.title);
  previousTask.disabled = index === 0;
  nextTask.disabled = index === entries.length - 1;
  [...strip.children].forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
  if (reveal) {
    const button = strip.children[index];
    strip.scrollTo({left: button.offsetLeft - (strip.clientWidth - button.offsetWidth) / 2,
      behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'});
  }
}

function selectRobot(robot) {
  platform = robot;
  robotButtons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.platform === robot)));
  strip.replaceChildren();
  tasks[platform].forEach((task, i) => {
    const button = document.createElement('button');
    const image = document.createElement('img');
    image.src = task.file + '.jpg';
    image.alt = '';
    image.loading = 'lazy';
    const label = document.createElement('span');
    label.textContent = task.title;
    button.append(image, label);
    button.addEventListener('click', () => selectTask(i));
    strip.append(button);
  });
  strip.scrollLeft = 0;
  selectTask(0, false);
}
robotButtons.forEach(button => button.addEventListener('click', () => selectRobot(button.dataset.platform)));
previousTask.addEventListener('click', () => selectTask(index - 1));
nextTask.addEventListener('click', () => selectTask(index + 1));
selectRobot(platform);

coverPlay.addEventListener('click', () => overview.play().catch(() => { coverPlay.hidden = true; }));
overview.addEventListener('play', () => { coverPlay.hidden = true; taskPlayer.pause(); });
taskPlayer.addEventListener('play', () => overview.pause());
const dialog = document.querySelector('#figure-dialog');
document.querySelectorAll('[data-figure]').forEach(button => button.addEventListener('click',()=>{
  const image = document.querySelector('#figure-image');
  image.src = button.dataset.figure;
  image.alt = button.querySelector('img').alt;
  document.querySelector('#figure-title').textContent = button.dataset.title;
  dialog.showModal();
}));
document.querySelector('#close-dialog').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',event=>{if(event.target === dialog) dialog.close();});
const comparisons = [...document.querySelectorAll('.comparison-video')];
document.querySelector('#play-comparison').addEventListener('click',()=>{
  taskPlayer.pause();
  overview.pause();
  comparisons.forEach(video=>{video.currentTime=0;video.play();});
});
document.querySelector('#pause-comparison').addEventListener('click',()=>comparisons.forEach(video=>video.pause()));
const themeButton = document.querySelector('#theme-toggle');
function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  themeButton.textContent = theme === 'dark' ? 'Light' : 'Dark';
  themeButton.setAttribute('aria-label',`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`);
}
setTheme(localStorage.getItem('wvp-theme') || 'light');
themeButton.addEventListener('click',()=>{
  const theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  setTheme(theme);localStorage.setItem('wvp-theme',theme);
});
