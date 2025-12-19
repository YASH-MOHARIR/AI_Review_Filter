console.log("ReviewRefiner: Content script active.");

// 1. Selector for Google Maps review containers (Dec 2025 version)
const REVIEW_SELECTOR = '.jftiEf'; 
const TEXT_SELECTOR = '.wiI7pd';

const getReviews = () => {
  const containers = document.querySelectorAll(REVIEW_SELECTOR);
  return Array.from(containers).map((el, index) => ({
    id: index,
    text: el.querySelector(TEXT_SELECTOR)?.textContent || "",
    element: el as HTMLElement
  }));
};

const filterReviews = (matches: number[]) => {
  const reviews = getReviews();
  reviews.forEach((rev) => {
    if (matches.includes(rev.id)) {
      rev.element.style.display = "block";
      rev.element.style.border = "2px solid #4285f4"; // Highlight matches
    } else {
      rev.element.style.display = "none";
    }
  });
};

const handleFilterClick = (tag: string) => {
  const reviews = getReviews();
  const rawTexts = reviews.map(r => r.text);
  
  console.log(`ReviewRefiner: Filtering for ${tag}...`);
  
  chrome.runtime.sendMessage({ 
    type: "ANALYZE_REVIEWS", 
    reviews: rawTexts, 
    filter: tag 
  }, (response) => {
    if (response && response.matches) {
      filterReviews(response.matches);
    }
  });
};

const injectUI = () => {
  if (document.getElementById('gemini-filter-bar')) return;
  const header = document.querySelector('.m67Hec'); 
  if (header) {
    const div = document.createElement('div');
    div.id = 'gemini-filter-bar';
    div.style.cssText = "padding: 10px; background: #fff; display: flex; gap: 10px; border-bottom: 1px solid #ddd; z-index: 9999;";
    div.innerHTML = `
      <button id="btn-food" style="padding: 8px; border-radius: 20px; border: 1px solid #ccc; cursor: pointer;">🍕 Food Quality</button>
      <button id="btn-service" style="padding: 8px; border-radius: 20px; border: 1px solid #ccc; cursor: pointer;">🛎️ Service</button>
      <button id="btn-reset" style="padding: 8px; border-radius: 20px; background: #f1f3f4; border: none; cursor: pointer;">🔄 Reset</button>
    `;
    header.prepend(div);

    document.getElementById('btn-food')?.addEventListener('click', () => handleFilterClick('Food'));
    document.getElementById('btn-service')?.addEventListener('click', () => handleFilterClick('Service'));
    document.getElementById('btn-reset')?.addEventListener('click', () => {
      getReviews().forEach(r => r.element.style.display = "block");
    });
  }
};

setInterval(injectUI, 2000);