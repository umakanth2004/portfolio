// Typing Effect
document.addEventListener("DOMContentLoaded", function(){
  const typingText = document.querySelector(".typing");
  const text = ["AI & Full-Stack Developer", "Machine Learning Enthusiast", "UI/UX Developer"];
  let i = 0, j = 0, current = "", isDeleting = false;

  function type() {
    if (i < text.length) {
      if (!isDeleting && j <= text[i].length) {
        current = text[i].substring(0, j++);
      } else if (isDeleting && j >= 0) {
        current = text[i].substring(0, j--);
      }
      typingText.innerHTML = current;

      // slower typing & deleting speed
      let speed = isDeleting ? 150 : 200;  // <-- change speed here

      if (j === text[i].length) { 
        isDeleting = true; 
        setTimeout(type, 1200); // pause before deleting
        return;
      } 
      else if (isDeleting && j === 0) { 
        isDeleting = false; 
        i++; 
        if (i === text.length) i = 0; 
      }
      setTimeout(type, speed);
    }
  }
  type();
});
