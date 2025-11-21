// JavaScript Document
// Counter Up Effect
const counters = document.querySelectorAll(".stat-number");
const speed = 150;

// Hàm chạy số
const runCounter = (counter) => {
  const target = +counter.getAttribute("data-target");
  const count = +counter.innerText;
  const step = target / speed;

  if (count < target) {
    counter.innerText = Math.ceil(count + step);
    setTimeout(() => runCounter(counter), 20);
  } else {
    counter.innerText = target;
  }
};

// Dùng IntersectionObserver để phát hiện khi #stats xuất hiện
const statsSection = document.querySelector("#stats");
let counted = false;

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting && !counted) {
        counters.forEach((counter) => runCounter(counter));
        counted = true;
      }
    });
  },
  {
    threshold: 0.3, // xuất hiện 30% là chạy
    rootMargin: "0px 0px -20% 0px", // tối ưu mobile
  }
);

observer.observe(statsSection);

// Tabs Chuyển Mục
const tabs = document.querySelectorAll(".tab");
const lists = document.querySelectorAll(".product-list");

tabs.forEach(tab => {
  tab.addEventListener("click", () => {
    tabs.forEach(t => t.classList.remove("active"));
    tab.classList.add("active");

    lists.forEach(list => list.classList.remove("active"));
    document.getElementById(tab.dataset.tab).classList.add("active");
  });
});

// Lightbox Phóng To Ảnh
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.querySelector(".lightbox-img");
const closeLightbox = document.querySelector(".close-lightbox");

document.querySelectorAll(".product-item").forEach(img => {
  img.addEventListener("click", () => {
    lightbox.style.display = "flex";
    lightboxImg.src = img.src;
  });
});

closeLightbox.addEventListener("click", () => {
  lightbox.style.display = "none";
});

lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) lightbox.style.display = "none";
});


// FORM SUBMIT
document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();
  alert("Cảm ơn bạn! Form đã được gửi thành công.");
  this.reset();
});
