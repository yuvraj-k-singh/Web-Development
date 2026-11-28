const questions = document.querySelectorAll('.faq-question');

questions.forEach((question) => {
  question.addEventListener('click', () => {
    const parentItem = question.parentElement;

    // Optional: Close other open FAQ items automatically
    document.querySelectorAll('.faq-item').forEach((item) => {
      if (item !== parentItem) {
        item.classList.remove('active');
      }
    });

    // Toggle the clicked item
    parentItem.classList.toggle('active');
  });
});
