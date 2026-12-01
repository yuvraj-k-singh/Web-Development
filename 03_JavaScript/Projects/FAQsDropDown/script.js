const faq_item = document.querySelectorAll(".faq-item");

faq_item.forEach(item => {
  const icon = item.querySelector(".icon");
  const answer = item.querySelector(".answer");

  item.addEventListener('click', ()=>{
    icon.classList.toggle("active");
    answer.classList.toggle("active");
  })
})
