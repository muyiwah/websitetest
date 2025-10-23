document.addEventListener("DOMContentLoaded", () => {
  const questions = document.querySelectorAll(".faq-question");

  questions.forEach((question) => {
    question.addEventListener("click", () => {
      const answer = question.nextElementSibling;
      const isOpen = answer.style.display === "block";
      
      // Close all answers
      document.querySelectorAll(".faq-answer").forEach((el) => el.style.display = "none");
      
      // Open the clicked one only if it wasn't already open
      answer.style.display = isOpen ? "none" : "block";
    });
  });
});
