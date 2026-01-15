const buttons = document.querySelectorAll(".filter button");
const projects = document.querySelectorAll(".project");

buttons.forEach(btn => {
  btn.addEventListener("click", () => {
    buttons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    const filter = btn.dataset.filter;

    projects.forEach(p => {
      if (filter === "all" || p.classList.contains(filter)) {
        p.style.display = "block";
      } else {
        p.style.display = "none";
      }
    });
  });
});
const projectImages = {
  board1: 2,   // board1 có 2 ảnh
  board2: 3,   // board2 có 3 ảnh
  board3: 4
};


const modal = document.getElementById('modal');
const modalImages = document.querySelector('.modal-images');
const closeBtn = document.querySelector('.close');

// CLICK PROJECT → MỞ MODAL
projects.forEach(p => {
  p.onclick = () => {
    const name = p.dataset.project;
    modalImages.innerHTML = '';

    for (let i = 1; i <= projectImages[name]; i++) {
      const img = document.createElement('img');
      img.src = `images/board/${name}/${i}.jpg`;
      modalImages.appendChild(img);
    }

    modal.style.display = 'flex';
  };
});