const API_BASE_URL = "https://faq-crud.onrender.com/api/";

const modal = document.querySelector(".modal");
const modalBox = document.querySelector(".modal-box");
const topLeft = document.querySelector(".top-left");
const boxes = document.querySelector(".boxes");
const loader = document.querySelector(".loader");
const showBtn = document.querySelector(".show");
const box = document.querySelector(".boxes-box");
const form = document.querySelector(".form");
const questionInput = document.getElementById("question");
const answerInput = document.getElementById("answer");
const searchInput = document.getElementById("search");
const submitBtn = document.getElementById("submit");

let faqs = [];
let filtered = [];
let currentId = null;

window.addEventListener("DOMContentLoaded", () => {
  getFaqs();
});

async function getFaqs() {
  try {
    showLoading();
    const response = await fetch(`${API_BASE_URL}faqs`);

    if (!response.ok) {
      throw new Error("Something was wrong with the response!");
    }

    const result = await response.json();

    if (result.success) {
      faqs = result.data;
      console.log(faqs);
      renderFaqs(faqs);
    } else {
      throw new Error("Something went wrong!");
    }
  } catch (error) {
    console.log(error.message);
  }
}

async function deleteFaq() {}

function renderFaqs(items) {
  boxes.innerHTML = items
    .map((faq) => {
      return `<div class="boxes-box" >
          <div class="boxes-box_top">
            <h3>${faq.question}</h3>
            <div class="buttons">
              <button class="edit"  onclick="editFaq(${faq.id})">
                <img src="./icons/edit.png" alt="" />
              </button>
              <button class="delete" onclick="deleteFaq(${faq.id})">
                <img src="./icons/delete.png" alt="" />
              </button>
              <button class="show" onclick="showFaq(${faq.id})">
                <img src="./icons/caret-down.png" alt="" />
              </button>
            </div>
          </div>
          <p class="answer">
            ${faq.answer}
          </p>
        </div>`;
    })
    .join("");
}

topLeft.addEventListener("click", (e) => {
  const btn = e.target.closest("button");
  if (btn.classList.contains("add-btn")) {
    openModal();
  }
});

function openModal() {
  modal.classList.add("open");
}

function closeModal() {
  modal.classList.remove("open");
}

modal.addEventListener("click", () => {
  closeModal();
});

modalBox.addEventListener("click", (e) => {
  e.stopPropagation();
});

function showLoading() {
  loader.style.display = "block";
}

function showFaq(id) {}

function deleteFaq(id) {
  currentId = id;
  deleteCompletely();
}

async function editFaq() {
  const rawForm = new FormData(form);
  const newFaq = {
    question: rawForm.get("question"),
    answer: rawForm.get("answer"),
  };

  try {
    const response = await fetch(`${API_BASE_URL}faqs/${currentId}`, {
      method: "PUT",
      headers: {
        "Content-type": "application/json",
      },
      body: JSON.stringify(newFaq),
    });
  } catch (error) {}
}

async function createFaq() {
  const rawForm = new FormData(form);
  const newFaq = {
    question: rawForm.get("question"),
    answer: rawForm.get("answer"),
  };
  console.log(newFaq);

  try {
    const response = await fetch(`${API_BASE_URL}faqs`, {
      method: "POST",
      headers: {
        "Content-type": "application/json",
      },
      body: JSON.stringify(newFaq),
    });
    const result = await response.json();

    if (result.success) {
      faqs.unshift(result.data);
      renderFaqs(faqs);
    }
  } catch (error) {}
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  createFaq();
  form.reset();
  closeModal();
});

async function deleteCompletely() {
  try {
    const response = await fetch(`${API_BASE_URL}faqs/${currentId}`, {
      method: "DELETE",
    });
    if (!response.ok) {
      throw new Error("Something went wrong!");
    }

    const result = await response.json();
    if (result.success) {
      faqs = faqs.filter((item) => item.id !== currentId);
      renderFaqs(faqs);
    }
  } catch (error) {}
}

function editFaq(id) {
  currentId = id;
  const item = faqs.find((b) => {
    b.id === currentId;
  });

  openModal();
  questionInput.value = item.question;
  answerInput.value = item.answer;
  submitBtn.innerHTML = "Edit";
}

function search() {
  filtered = faqs.filter((item) => {
    item.question.startsWith(searchInput.value);
  });
}

searchInput.addEventListener("input", () => {
  search();
  renderFaqs(filtered);
});
