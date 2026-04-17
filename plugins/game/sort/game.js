RectJS.Plugin.sortgame = function()
{
	let draggedItem = null;
let score = 0;

document.querySelectorAll('.item').forEach(item => {
  item.addEventListener('dragstart', () => {
    draggedItem = item;
  });
});

document.querySelectorAll('.box').forEach(box => {
  box.addEventListener('dragover', (e) => {
    e.preventDefault();
  });

  box.addEventListener('drop', () => {
    if (!draggedItem) return;

    const itemType = draggedItem.getAttribute('data-type');
    const boxType = box.getAttribute('data-category');

    if (itemType === boxType) {
      draggedItem.classList.add('correct');
      score++;
    } else {
      draggedItem.classList.add('wrong');
      score--;
    }

    document.getElementById('score').textContent = score;
    box.appendChild(draggedItem);
    draggedItem = null;
  });
});
}