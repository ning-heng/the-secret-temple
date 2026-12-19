/**
 * THE SECRET OF THE SILVER TEMPLE - REALISTIC ISO A3 3D FLIPBOOK
 * Written by Yang Soklin
 *
 * Book structure (18 leaves, hardcover with showCover: true):
 *   Leaf 0      : Front Cover (cover.jpg, centered)
 *   Leaf 1      : Inside Front Cover / Title Page & Contents (left of Spread 1)
 *   Leaves 2–16 : Story Pages 1–15 (p1.jpg–p15.jpg, paired as spreads 2–3 ... 14–15)
 *   Leaf 17     : Back Cover (centered hardcover closing)
 */

const BOOK_META = {
  title: "The Secret of the Silver Temple",
  subtitle: "A Cambodian Mystery Adventure",
  author: "Yang Soklin",
  coverImage: "cover.jpg",
  totalStoryPages: 15,
  edition: "ISO A3 Edition · Siem Reap · Phnom Penh · Banteay Srei",
  quote: "“Perhaps,” Lok Yay replied with a smile. “But a treasure that belongs to everyone is difficult to steal.”"
};

const BOOK_PAGES = [
  {
    page: 1,
    title: "An Ordinary Afternoon",
    image: "p1.jpg",
    paragraphs: [
      "The warm afternoon sun cast golden shadows across the wooden floor of Lika’s traditional Cambodian house in Siem Reap. Outside, palm leaves swayed gently in the breeze as birds sang in the trees. Sixteen-year-old Lika was spending her afternoon cleaning the living room. She hummed softly while sweeping the floor, wearing her favorite blue-and-white checkered Krama scarf. Her family’s house was filled with old photographs, wooden furniture, and beautiful Cambodian decorations. In the corner stood an old mahogany cabinet that had belonged to her great-grandparents. Her grandmother rarely talked about it, which made Lika curious about its secrets. Suddenly, her broom struck something hard underneath the cabinet. She stopped and carefully bent down to see what was hiding in the darkness. Little did she know that this discovery would change her ordinary afternoon into an unforgettable adventure."
    ]
  },
  {
    page: 2,
    title: "A Mysterious Discovery",
    image: "p2.jpg",
    paragraphs: [
      "Lika carefully moved the cabinet to look underneath it. A small dusty bundle was hidden between the cabinet and the wall. She knelt down and pulled it out, noticing that it was wrapped in faded silk. The bundle felt heavier than she expected, and something inside made a soft metallic sound. Curious, she gently removed the old cloth. Inside was a silver cylinder covered with beautiful lotus carvings. Lika had never seen anything like it before. She turned it slowly in her hands, trying to find a way to open it. After a few moments, she noticed a small button hidden beneath one of the carvings. She pressed it carefully, and the cylinder opened with a quiet click."
    ]
  },
  {
    page: 3,
    title: "The Silver Cylinder",
    image: "p3.jpg",
    paragraphs: [
      "Inside the cylinder was an old palm-leaf manuscript and a folded piece of paper. Lika carefully took them out and placed them on the table. The manuscript was covered in ancient Khmer writing, while the paper contained a short message. She tried to read the words, but most of them were unfamiliar to her. The manuscript looked extremely old, and she was afraid of damaging it. She wondered whether it had belonged to her great-grandparents or even earlier generations. The silver cylinder was also covered with strange markings that looked like symbols from an ancient temple. Lika felt that she had discovered something important, but she knew she could not solve the mystery alone. She quickly picked up her phone and decided to call her friends."
    ]
  },
  {
    page: 4,
    title: "A Message from the Past",
    image: "p4.jpg",
    isTwoPanel: true,
    paragraphs: [
      "Lika called Thida, Vicheka, and Devid, asking them to come to her house as soon as possible. When they arrived, she showed them the silver cylinder and the old manuscript. Thida immediately took out her tablet and began searching for similar symbols. Vicheka carefully examined the lotus carvings, while Devid read the folded note aloud. It said, “Those who value the past shall find what has been forgotten. Follow the three marks, and the lotus will reveal its secret.” The friends exchanged surprised looks as they tried to understand the message. They began to suspect that the manuscript might contain clues leading to a hidden treasure. Thida suggested that they study the mysterious document together before making any decisions. Everyone agreed, and they gathered around the table to examine it more closely."
    ]
  },
  {
    page: 5,
    title: "The Ancient Map",
    image: "p5.jpg",
    paragraphs: [
      "As they carefully unfolded the manuscript, the friends discovered an ancient map hidden between the palm leaves. It showed several important landmarks and a mysterious path connecting different places in Cambodia. Three unusual marks appeared on the map, each shaped like a lotus flower. Thida used her tablet to take a clear picture so they could examine it more closely. Devid noticed that one of the marks seemed to point toward Phnom Penh. Vicheka became excited and suggested that the map might lead to a hidden royal treasure. However, Lika reminded everyone that they needed to understand the message before making any decisions. Some of the symbols had faded over time, making the map difficult to read. After discussing their next step, they decided to find someone who could help them understand the ancient Khmer writing."
    ]
  },
  {
    page: 6,
    title: "A Hidden Royal Secret",
    image: "p6.jpg",
    isTwoPanel: true,
    paragraphs: [
      "Vicheka suddenly noticed a royal emblem carved near the edge of the manuscript. He recognized it from a history book he had once read about the Khmer Empire. The emblem seemed to be connected to an ancient royal family. He explained that the map might have been created to protect a valuable royal artifact. The friends became even more curious about the hidden treasure. Lika began to wonder why her family had kept the silver cylinder hidden for so many years. Perhaps her ancestors had been protecting something important. Thida suggested asking Lika’s grandmother, who might know more about their family’s history. Just as they were discussing what to do next, Lok Yay entered the room carrying a tray of jasmine tea."
    ]
  },
  {
    page: 7,
    title: "Grandmother’s Story",
    image: "p7.jpg",
    paragraphs: [
      "Lok Yay noticed the manuscript on the table and suddenly stopped in surprise. She slowly placed the tray down and asked where they had found it. Lika explained that it had been hidden beneath the old cabinet in the living room. Her grandmother gently touched the silver cylinder, as if remembering something from long ago. “I never thought you would find this,” she said quietly. The friends exchanged confused looks and asked her what she knew about it. Lok Yay sat down and began telling them an old family legend. She explained that the silver cylinder had been passed down through generations, but its secret had remained hidden for many years. Her voice grew serious as she continued, “There is something about our family’s past that you all need to know.”"
    ]
  },
  {
    page: 8,
    title: "The Legend of the Silver Lotus",
    image: "p8.jpg",
    paragraphs: [
      "Lok Yay told them about the Silver Temple Lotus, an ancient artifact believed to have been created during the Khmer Empire. According to the legend, it represented wisdom, peace, and the beauty of Cambodian culture. The Lotus had been hidden to protect it from people who wanted to take it away from Cambodia. Lok Yay explained that the manuscript contained clues that could lead them to its hiding place. She also warned them about a group of people from Thailand who had been searching for the Lotus. They wanted to take the treasure out of Cambodia and sell it to wealthy collectors in another country. “If they find it, our history could be lost to the world,” Lok Yay warned. The friends realized that they had to find the Lotus before those people did. Before they left, Lok Yay advised them to seek help from Professor Chan Mony a respected historian in Phnom Penh."
    ]
  },
  {
    page: 9,
    title: "The Journey Begins",
    image: "p9.jpg",
    trimBorderClass: "trim-border-lg",
    isTwoPanel: true,
    paragraphs: [
      "The next morning, Lika and her friends prepared for their journey to Phnom Penh. They packed their bags, brought the manuscript, and carefully placed the silver cylinder inside a small protective box. Lok Yay reminded them to be careful and never forget the importance of protecting their heritage. Before leaving, Lika promised her grandmother that they would do their best to find the Lotus. The four friends set off on their journey, feeling both excited and nervous about what might happen. Along the way, they discussed the clues and imagined what the hidden treasure might look like. Vicheka believed it would be something truly special, while Thida hoped her tablet could help them solve the mystery. Devid encouraged everyone to stay together and never give up. They knew the journey would not be easy, but they were determined to protect their country’s heritage and discover the truth."
    ]
  },
  {
    page: 10,
    title: "The Professor’s Clues",
    image: "p10.jpg",
    paragraphs: [
      "When they arrived in Phnom Penh, the friends visited Professor Chan Mony at his small research office. He was an elderly historian with glasses, slightly messy grey hair, and shelves filled with old books. After hearing their story, he carefully examined the manuscript and silver cylinder. He recognized several ancient Khmer symbols and explained that the map was connected to an old royal sanctuary in Siem Reap. The three marks represented important places that had once been used to protect the hidden treasure. Professor Chan Mony studied the manuscript for a long time before discovering a hidden message. He explained that the final clue pointed toward Banteay Srei Temple, a famous ancient temple in Siem Reap. The friends were surprised to learn that the Silver Lotus might be hidden inside such a beautiful historical place. However, the professor warned them to be careful because a group of foreign treasure hunters might also be searching for the same artifact."
    ]
  },
  {
    page: 11,
    title: "The Secret of Banteay Srei",
    image: "p11.jpg",
    paragraphs: [
      "The friends gathered around Professor Chan Mony’s desk to study the final clue. Thida opened her tablet and compared the ancient map with pictures of Banteay Srei Temple in Siem Reap. After searching for several minutes, she noticed that three symbols on the map matched the temple’s stone carvings. “I think I found something!” she exclaimed, showing the screen to everyone. Lika, Vicheka, and Devid leaned closer to take a look. Professor Chan Mony carefully examined the images and confirmed that the symbols were connected to a hidden chamber beneath the temple. He explained that the Lotus might have been placed there long ago to protect it from being stolen. The friends were amazed by the discovery and realized that their next destination was Banteay Srei Temple. However, they did not know that the group from Thailand was already following the same clues."
    ]
  },
  {
    page: 12,
    title: "Someone Is Following Us",
    image: "p12.jpg",
    paragraphs: [
      "As the four friends prepared for their journey to Siem Reap, Lika noticed a group of strangers watching them from a distance. They looked unfamiliar and seemed to be paying close attention to the friends. Lika remembered Lok Yay’s warning about the people from Thailand who wanted to steal the Silver Lotus. She quietly warned her friends that someone might be following them. Devid looked behind him and noticed that the strangers were still watching them. The friends began to worry that the treasure hunters had discovered their plan. Vicheka suggested that they stay calm and avoid attracting attention. Thida quickly checked the map on her tablet to make sure they were still following the right clues. They knew they had to reach Banteay Srei Temple before the treasure hunters could find the Lotus."
    ]
  },
  {
    page: 13,
    title: "The Hidden Sanctuary",
    image: "p13.jpg",
    paragraphs: [
      "As the friends arrived at Banteay Srei Temple, they carefully followed the ancient map. They walked through the quiet temple grounds, surrounded by old trees and beautiful stone carvings. After a few minutes, they noticed a small, hidden structure near the temple. It looked forgotten, with cracks in its walls and green plants growing around it. As the evening grew darker, Lika noticed a lotus pattern carved into the stone entrance. It looked exactly like the symbol on the silver cylinder. She realized that they had finally found the place mentioned in the manuscript. Thida carefully checked the map again, while Vicheka and Devid examined the entrance. The four friends stepped closer, wondering what secret the ancient sanctuary had been hiding for so many years."
    ]
  },
  {
    page: 14,
    title: "The Secret of the Silver Temple",
    image: "p14.jpg",
    trimBorderClass: "trim-border-md",
    isTwoPanel: true,
    isDense: true,
    paragraphs: [
      "Inside the hidden sanctuary, moonlight streamed through a small opening in the roof, shining on an ancient pedestal in the center of the room. It had a round hollow decorated with a faded lotus pattern. Lika remembered the words on the note: “The moon will open what the sun cannot.”",
      "“It’s not just a box. It’s a key,” Thida whispered.",
      "With trembling hands, Lika placed the silver cylinder into the hollow. At first, nothing happened. Suddenly, a deep rumbling sound filled the sanctuary, and a hidden compartment slowly opened. Inside was the beautiful Silver Temple Lotus, shining under the moonlight. Before the friends could celebrate, several strangers appeared at the entrance. They were the treasure hunters from Thailand.",
      "“Give us the Lotus! We will sell it to foreign collectors and make a fortune!” one of them shouted.",
      "Lika stepped forward and told them that the treasure belonged to Cambodia and its people. The four friends stood together, refusing to let them take it. Just then, Professor Chan Mony and the local authorities arrived after receiving a message from the friends. The treasure hunters were stopped before they could take the Lotus. The friends finally felt relieved, knowing that the precious artifact was safe."
    ]
  },
  {
    page: 15,
    title: "A Treasure for Everyone",
    image: "p15.jpg",
    trimBorderClass: "trim-border-md",
    isTwoPanel: true,
    isDense: true,
    isEnding: true,
    paragraphs: [
      "The next morning, the friends brought the Silver Temple Lotus to the National Museum in Phnom Penh, accompanied by Lok Yay and Professor Chan Mony. The museum curator was amazed when he saw the ancient treasure.",
      "“We believe this treasure belongs to everyone,” Lika said proudly.",
      "A few weeks later, the Lotus was placed inside a beautiful glass display case. Visitors from different places came to admire its beauty, and many children stood excitedly in front of it. Some elderly visitors smiled with pride as they looked at the ancient treasure.",
      "Lika gently held her grandmother’s hand and asked, “Do you think someone will try to steal it again?”",
      "“Perhaps,” Lok Yay replied with a smile. “But a treasure that belongs to everyone is difficult to steal.”",
      "The four friends looked at the Lotus with pride. They had not only discovered a lost treasure but also protected an important part of Cambodian history for future generations."
    ]
  }
];

const TOTAL_LEAVES = BOOK_PAGES.length + 3; // Cover (0) + Title (1) + 15 Pages (2..16) + Back Cover (17)
const BACK_COVER_IDX = TOTAL_LEAVES - 1;

let pageFlipInstance = null;
let audioCtx = null;
let soundEnabled = true;
let textVisible = true;
let currentZoom = 1.0;

// Realistic Paper Page Turn Sound (Web Audio API)
function playTurnSound() {
  if (!soundEnabled) return;
  try {
    if (!audioCtx) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      audioCtx = new AudioContext();
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }

    const duration = 0.16;
    const bufferSize = Math.floor(audioCtx.sampleRate * duration);
    const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
    const data = buffer.getChannelData(0);

    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize * 0.4);
    }

    const noise = audioCtx.createBufferSource();
    noise.buffer = buffer;

    const filter = audioCtx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1150, audioCtx.currentTime);
    filter.frequency.exponentialRampToValueAtTime(320, audioCtx.currentTime + duration);
    filter.Q.value = 1.8;

    const gain = audioCtx.createGain();
    gain.gain.setValueAtTime(0.001, audioCtx.currentTime);
    gain.gain.linearRampToValueAtTime(0.075, audioCtx.currentTime + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + duration);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(audioCtx.destination);

    noise.start();
  } catch (e) {}
}

// Escape HTML safely
function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// Build clean story paragraphs HTML (with drop cap on first paragraph)
function renderStoryParagraphs(p) {
  return p.paragraphs
    .map((para, idx) => {
      if (idx === 0) {
        const firstChar = para.charAt(0);
        const rest = para.slice(1);
        return `<p class="story-text"><span class="drop-cap">${escapeHtml(firstChar)}</span>${escapeHtml(rest)}</p>`;
      }
      return `<p class="story-text">${escapeHtml(para)}</p>`;
    })
    .join('');
}

// Corner ornament SVG helper
function cornerSvg(cls) {
  return `
    <svg class="ornament-corner ${cls}" viewBox="0 0 44 44" aria-hidden="true">
      <path d="M2 2 L40 2 M2 2 L2 40" stroke="currentColor" stroke-width="1.3" fill="none" opacity="0.75"/>
      <path d="M6 6 L28 6 M6 6 L6 28" stroke="currentColor" stroke-width="0.75" fill="none" opacity="0.5"/>
      <path d="M2 2 C10 2 14 6 14 14 C6 14 2 10 2 2 Z" fill="currentColor" opacity="0.65"/>
      <circle cx="19" cy="6" r="1.4" fill="currentColor" opacity="0.65"/>
      <circle cx="6" cy="19" r="1.4" fill="currentColor" opacity="0.65"/>
    </svg>
  `;
}

// Lotus divider SVG helper
function lotusDividerSvg() {
  return `
    <svg class="lotus-divider-svg" viewBox="0 0 180 28" aria-hidden="true">
      <line x1="6" y1="14" x2="72" y2="14" stroke="currentColor" stroke-width="0.9" opacity="0.55"/>
      <line x1="108" y1="14" x2="174" y2="14" stroke="currentColor" stroke-width="0.9" opacity="0.55"/>
      <path d="M90 4 C93 9 95 14 90 22 C85 14 87 9 90 4 Z" fill="currentColor" opacity="0.9"/>
      <path d="M90 22 C83 18 79 13 81 8 C85 10 88 15 90 22 Z" fill="currentColor" opacity="0.7"/>
      <path d="M90 22 C97 18 101 13 99 8 C95 10 92 15 90 22 Z" fill="currentColor" opacity="0.7"/>
      <path d="M90 22 C81 21 75 18 75 14 C80 14 85 17 90 22 Z" fill="currentColor" opacity="0.5"/>
      <path d="M90 22 C99 21 105 18 105 14 C100 14 95 17 90 22 Z" fill="currentColor" opacity="0.5"/>
      <circle cx="70" cy="14" r="1.5" fill="currentColor" opacity="0.65"/>
      <circle cx="110" cy="14" r="1.5" fill="currentColor" opacity="0.65"/>
    </svg>
  `;
}

// Toggle individual plaque visibility to admire full illustration
function togglePlaque(btn) {
  const plaque = btn.closest('.story-plaque');
  if (plaque) {
    plaque.classList.toggle('minimized');
    btn.innerHTML = plaque.classList.contains('minimized')
      ? '<i class="fa-solid fa-eye"></i><span>Text</span>'
      : '<i class="fa-solid fa-eye-slash"></i>';
    btn.title = plaque.classList.contains('minimized') ? 'Show story text' : 'Hide text to view full artwork';
  }
}

// Toggle all story plaques globally (press 'T')
function toggleAllText() {
  textVisible = !textVisible;
  document.body.classList.toggle('hide-all-text', !textVisible);
}

// Jump directly to a story page (1..15)
function goToStoryPage(pageNum) {
  if (!pageFlipInstance) return;
  const leafIndex = Math.max(0, Math.min(BACK_COVER_IDX, pageNum + 1));
  pageFlipInstance.flip(leafIndex);
}

window.togglePlaque = togglePlaque;
window.goToStoryPage = goToStoryPage;

// Build shared HTML for the Inside Front Cover / Title Page (pure, centered, no Contents list)
function buildTitlePageHTML() {
  return `
    <div class="endpaper-page">
      <div class="endpaper-inner-frame">
        ${cornerSvg('tl')}${cornerSvg('tr')}${cornerSvg('bl')}${cornerSvg('br')}

        <div class="title-page-center">
          <div class="title-page-kicker">Illustrated Hardcover Edition</div>
          <h1 class="title-page-main">The Secret of the<br/>Silver Temple</h1>
          <div class="title-page-sub">${escapeHtml(BOOK_META.subtitle)}</div>
          ${lotusDividerSvg()}
          <div class="title-page-author">Written by <span>${escapeHtml(BOOK_META.author)}</span></div>
        </div>

        <div class="title-page-footer">
          Siem Reap · Phnom Penh · Banteay Srei
        </div>
      </div>
    </div>
  `;
}

// Build shared HTML for Back Cover (minimal luxury hardcover embossing)
function buildBackCoverHTML() {
  return `
    <div class="back-cover-container">
      <div class="back-cover-frame">
        ${cornerSvg('tl')}${cornerSvg('tr')}${cornerSvg('bl')}${cornerSvg('br')}

        <div class="back-cover-center">
          <div class="back-cover-seal">
            <svg viewBox="0 0 64 42" width="64" height="42" aria-hidden="true">
              <path d="M32 4 C37 13 40 21 32 34 C24 21 27 13 32 4 Z" fill="currentColor" opacity="0.95"/>
              <path d="M32 34 C21 28 15 19 18 11 C25 14 29 22 32 34 Z" fill="currentColor" opacity="0.78"/>
              <path d="M32 34 C43 28 49 19 46 11 C39 14 35 22 32 34 Z" fill="currentColor" opacity="0.78"/>
              <path d="M32 34 C17 32 8 27 7 20 C16 20 24 25 32 34 Z" fill="currentColor" opacity="0.56"/>
              <path d="M32 34 C47 32 56 27 57 20 C48 20 40 25 32 34 Z" fill="currentColor" opacity="0.56"/>
              <rect x="20" y="37" width="24" height="1.4" rx="0.7" fill="currentColor" opacity="0.5"/>
            </svg>
          </div>
          <div class="back-cover-title">The Secret of the<br/>Silver Temple</div>
          <div class="back-cover-author">${escapeHtml(BOOK_META.subtitle)} · ${escapeHtml(BOOK_META.author)}</div>
          ${lotusDividerSvg()}
        </div>
      </div>
    </div>
  `;
}

// Build shared HTML for a single Story Page (unified clean picture-plate layout for ALL 15 pages)
function buildStoryPageInnerHTML(p, isInteractive = true) {
  const pageClasses = [
    p.isDense ? 'plaque-dense' : '',
    p.isEnding ? 'plaque-ending' : ''
  ].filter(Boolean).join(' ');

  const toggleBtn = isInteractive
    ? `<button class="plaque-toggle-btn" onclick="togglePlaque(this)" title="Hide text to view full artwork"><i class="fa-solid fa-eye-slash"></i></button>`
    : '';

  const endingTag = p.isEnding
    ? `<div class="story-the-end"><span class="the-end-ornament"></span>The End<span class="the-end-ornament"></span></div>`
    : '';

  return `
    <div class="plate-layout">
      <div class="plate-art-stage">
        <div class="plate-art-frame">
          <img src="${p.image}" alt="Page ${p.page} – ${escapeHtml(p.title)}" class="plate-art-img ${p.trimBorderClass || ''}" />
        </div>
      </div>
      <div class="story-plaque plate-story-plaque ${pageClasses}">
        <div class="plaque-header">
          <div class="plaque-title-group">
            <span class="page-badge-pill">Page ${p.page}</span>
            <span class="plaque-title-sep">–</span>
            <span class="plaque-chapter-title">${escapeHtml(p.title)}</span>
          </div>
          ${toggleBtn}
        </div>
        <div class="story-body">
          ${renderStoryParagraphs(p)}
          ${endingTag}
        </div>
      </div>
    </div>
  `;
}

// Build the Interactive 3D FlipBook HTML
function buildFlipBookHTML(targetEl) {
  const bookEl = targetEl || document.getElementById('book');
  if (!bookEl) return;

  let html = '';

  // Leaf 0: Front Cover (Full Uncropped Artwork with ambient edge backdrop)
  html += `
    <div class="book-page page-cover page-cover-top" data-density="hard">
      <div class="page-art-bg cover-bg-blur" style="background-image: url('${BOOK_META.coverImage}');" aria-hidden="true"></div>
      <img src="${BOOK_META.coverImage}" alt="${escapeHtml(BOOK_META.title)}" class="page-full-img cover-full-img" />
      <div class="cover-spine-sheen" aria-hidden="true"></div>
      <div class="cover-overlay-gold-rim" aria-hidden="true"></div>
    </div>
  `;

  // Leaf 1: Inside Front Cover / Title Page
  html += `
    <div class="book-page page-endpaper" data-density="soft">
      ${buildTitlePageHTML()}
    </div>
  `;

  // Leaves 2–16: Story Pages 1–15
  for (const p of BOOK_PAGES) {
    html += `
      <div class="book-page story-page-leaf is-plate-page" data-density="soft">
        ${buildStoryPageInnerHTML(p, true)}
      </div>
    `;
  }

  // Leaf 17: Back Cover (Hardcover closing)
  html += `
    <div class="book-page page-cover page-cover-bottom" data-density="hard">
      ${buildBackCoverHTML()}
    </div>
  `;

  bookEl.innerHTML = html;
}

// Build Print / ISO A3 PDF Container (Single source of truth)
function buildPrintContainerHTML() {
  const printEl = document.getElementById('printContainer');
  if (!printEl) return;

  let html = '';

  // Page 1 of PDF: Front Cover
  html += `
    <div class="a3-page a3-cover-page" id="print-cover">
      <div class="page-art-bg cover-bg-blur" style="background-image: url('${BOOK_META.coverImage}');" aria-hidden="true"></div>
      <img src="${BOOK_META.coverImage}" alt="${escapeHtml(BOOK_META.title)}" class="page-full-img cover-full-img" />
      <div class="cover-overlay-gold-rim" aria-hidden="true"></div>
    </div>
  `;

  // Page 2 of PDF: Title Page
  html += `
    <div class="a3-page a3-endpaper-page" id="print-title">
      ${buildTitlePageHTML()}
    </div>
  `;

  // Pages 3–17 of PDF: Story Pages 1–15
  for (const p of BOOK_PAGES) {
    html += `
      <div class="a3-page is-plate-page" id="print-page-${p.page}" data-page="${p.page}">
        ${buildStoryPageInnerHTML(p, false)}
      </div>
    `;
  }

  // Page 18 of PDF: Back Cover
  html += `
    <div class="a3-page a3-back-cover-page" id="print-back-cover">
      ${buildBackCoverHTML()}
    </div>
  `;

  printEl.innerHTML = html;
}

let isSinglePageMode = false;

function calculateBookSize() {
  const vh = window.visualViewport ? window.visualViewport.height : window.innerHeight;
  const vw = window.visualViewport ? window.visualViewport.width : window.innerWidth;

  // Switch cleanly to single-page portrait mode on phones / narrow portrait viewports
  const useSingle = vw < 768 || (vw / vh) < 0.98;
  isSinglePageMode = useSingle;

  if (useSingle) {
    let bookH = Math.min(Math.floor(vh * 0.93), 1100);
    let pageW = Math.floor(bookH * (297 / 420)); // Exact ISO A3 ratio
    const maxW = Math.floor(vw * 0.94);

    if (pageW > maxW) {
      pageW = maxW;
      bookH = Math.floor(pageW * (420 / 297));
    }

    pageW = Math.max(pageW, 240);
    bookH = Math.max(bookH, 340);

    return { width: pageW, height: bookH, single: true };
  }

  // Desktop & landscape tablet: luxurious 2-page open hardcover spread
  let bookH = Math.min(Math.floor(vh * 0.94), 1280);
  let pageW = Math.floor(bookH * (297 / 420));

  const maxSpreadW = Math.floor(vw * 0.94);
  if (pageW * 2 > maxSpreadW) {
    pageW = Math.floor(maxSpreadW / 2);
    bookH = Math.floor(pageW * (420 / 297));
  }

  pageW = Math.max(pageW, 260);
  bookH = Math.max(bookH, 368);

  return { width: pageW, height: bookH, single: false };
}

function applyZoom(delta) {
  currentZoom = Math.max(0.65, Math.min(1.25, Math.round((currentZoom + delta) * 100) / 100));
  const wrapper = document.querySelector('.book-stage-wrapper');
  if (wrapper) {
    wrapper.style.setProperty('--book-scale', currentZoom);
  }
}

// Center single front/back cover when closed in 2-page mode; always centered in single-page mobile mode
function updateCoverCentering(pageIdx) {
  const wrapper = document.querySelector('.book-stage-wrapper');
  if (!wrapper) return;

  if (isSinglePageMode) {
    wrapper.classList.add('single-page-mode');
    wrapper.classList.remove('cover-centered', 'back-cover-centered', 'book-open');
    return;
  }

  wrapper.classList.remove('single-page-mode');

  if (pageIdx === 0) {
    wrapper.classList.add('cover-centered');
    wrapper.classList.remove('back-cover-centered');
    wrapper.classList.remove('book-open');
  } else if (pageIdx >= BACK_COVER_IDX) {
    wrapper.classList.remove('cover-centered');
    wrapper.classList.add('back-cover-centered');
    wrapper.classList.remove('book-open');
  } else {
    wrapper.classList.remove('cover-centered');
    wrapper.classList.remove('back-cover-centered');
    wrapper.classList.add('book-open');
  }
}

function prepareBookElement() {
  const wrapper = document.querySelector('.book-stage-wrapper');
  if (!wrapper) return null;
  let bookEl = document.getElementById('book');
  if (!bookEl) {
    bookEl = document.createElement('div');
    bookEl.id = 'book';
    bookEl.className = 'flip-book';
    wrapper.appendChild(bookEl);
  }
  return bookEl;
}

function destroyCurrentBook() {
  if (pageFlipInstance) {
    try {
      pageFlipInstance.destroy();
    } catch (e) {
      console.warn('Destroy flipbook note:', e);
    }
    pageFlipInstance = null;
  }
  return prepareBookElement();
}

function isFullscreenActive() {
  return !!(
    document.fullscreenElement ||
    document.webkitFullscreenElement ||
    document.mozFullScreenElement ||
    document.msFullscreenElement ||
    document.body.classList.contains('pseudo-fullscreen')
  );
}

async function toggleFullScreen() {
  const doc = document;
  const docEl = document.documentElement;

  if (!isFullscreenActive()) {
    const requestFs =
      docEl.requestFullscreen ||
      docEl.webkitRequestFullscreen ||
      docEl.mozRequestFullScreen ||
      docEl.msRequestFullscreen;

    let nativeWorked = false;
    if (requestFs) {
      try {
        const p = requestFs.call(docEl);
        if (p && p.then) {
          await p;
          nativeWorked = true;
        } else {
          nativeWorked = true;
        }
      } catch (err) {
        console.warn('Native fullscreen blocked, using maximized fallback:', err);
      }
    }

    if (!nativeWorked && !doc.fullscreenElement && !doc.webkitFullscreenElement) {
      document.body.classList.add('pseudo-fullscreen');
      handleViewportResize();
    }
  } else {
    if (document.body.classList.contains('pseudo-fullscreen')) {
      document.body.classList.remove('pseudo-fullscreen');
      handleViewportResize();
    }

    const exitFs =
      doc.exitFullscreen ||
      doc.webkitExitFullscreen ||
      doc.mozCancelFullScreen ||
      doc.msExitFullscreen;

    if (exitFs && (doc.fullscreenElement || doc.webkitFullscreenElement || doc.mozFullScreenElement || doc.msFullscreenElement)) {
      try {
        const p = exitFs.call(doc);
        if (p && p.then) await p;
      } catch (err) {
        console.warn('Exit fullscreen error:', err);
      }
    }
  }
}

window.toggleFullScreen = toggleFullScreen;

let resizeDebounceTimer = null;
function handleViewportResize() {
  clearTimeout(resizeDebounceTimer);
  resizeDebounceTimer = setTimeout(() => {
    let curPage = 0;
    if (pageFlipInstance) {
      try {
        curPage = pageFlipInstance.getCurrentPageIndex();
      } catch (e) {}
    }
    destroyCurrentBook();
    initFlipBook(curPage);
  }, 140);
}

function initFlipBook(startPageIdx = 0) {
  const bookEl = prepareBookElement();
  if (!bookEl) return;

  buildFlipBookHTML(bookEl);

  const size = calculateBookSize();
  const stageWidth = size.single ? size.width : size.width * 2;
  bookEl.style.display = 'block';
  bookEl.style.width = stageWidth + 'px';
  bookEl.style.height = size.height + 'px';

  const wrapper = document.querySelector('.book-stage-wrapper');
  if (wrapper) {
    wrapper.style.width = stageWidth + 'px';
    wrapper.style.height = size.height + 'px';
    wrapper.style.setProperty('--book-scale', currentZoom);
    // Proportional font scaling relative to page height
    wrapper.style.setProperty('--page-h', size.height + 'px');
    wrapper.style.setProperty('--page-w', size.width + 'px');
  }

  pageFlipInstance = new St.PageFlip(bookEl, {
    width: size.width,
    height: size.height,
    size: 'fixed',
    minWidth: 240,
    maxWidth: 960,
    minHeight: 340,
    maxHeight: 1360,
    maxShadowOpacity: 0.6,
    showCover: true,
    drawShadow: true,
    startPage: startPageIdx,
    flippingTime: 680,
    usePortrait: size.single,
    useMouseEvents: true,
    clickEventForward: true,
    mobileScrollSupport: false
  });

  pageFlipInstance.loadFromHTML(bookEl.querySelectorAll('.book-page'));

  updateCoverCentering(startPageIdx);

  pageFlipInstance.on('flip', (e) => {
    playTurnSound();
    updateCoverCentering(e.data);
  });
}

function setupControls() {
  window.addEventListener('keydown', (e) => {
    if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) return;

    if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'PageDown') {
      e.preventDefault();
      if (pageFlipInstance) pageFlipInstance.flipNext();
    } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
      e.preventDefault();
      if (pageFlipInstance) pageFlipInstance.flipPrev();
    } else if (e.key === '+' || e.key === '=') {
      applyZoom(0.08);
    } else if (e.key === '-' || e.key === '_') {
      applyZoom(-0.08);
    } else if (e.key === 'f' || e.key === 'F') {
      toggleFullScreen();
    } else if (e.key === 't' || e.key === 'T') {
      toggleAllText();
    } else if (e.key === 'm' || e.key === 'M') {
      soundEnabled = !soundEnabled;
    } else if (e.key === 'Escape' && document.body.classList.contains('pseudo-fullscreen')) {
      toggleFullScreen();
    }
  });

  let touchStartX = 0;
  window.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });

  window.addEventListener('touchend', (e) => {
    const diff = e.changedTouches[0].screenX - touchStartX;
    if (Math.abs(diff) > 50 && pageFlipInstance) {
      if (diff < 0) pageFlipInstance.flipNext();
      else pageFlipInstance.flipPrev();
    }
  }, { passive: true });

  window.addEventListener('resize', handleViewportResize);
  window.addEventListener('orientationchange', handleViewportResize);
  if (window.visualViewport) {
    window.visualViewport.addEventListener('resize', handleViewportResize);
  }
  ['fullscreenchange', 'webkitfullscreenchange', 'mozfullscreenchange', 'MSFullscreenChange'].forEach((evt) => {
    document.addEventListener(evt, () => {
      handleViewportResize();
    });
  });
}

window.addEventListener('DOMContentLoaded', () => {
  buildPrintContainerHTML();
  setupControls();

  const urlParams = new URLSearchParams(window.location.search);
  let startLeaf = 0;
  const pageParam = parseInt(urlParams.get('page'), 10);
  const leafParam = parseInt(urlParams.get('leaf'), 10);

  if (!isNaN(leafParam) && leafParam >= 0 && leafParam <= BACK_COVER_IDX) {
    startLeaf = leafParam;
  } else if (!isNaN(pageParam) && pageParam >= 1 && pageParam <= BOOK_META.totalStoryPages) {
    // ?page=1..15 maps directly to story page 1..15
    startLeaf = pageParam + 1;
  }

  initFlipBook(startLeaf);
});
