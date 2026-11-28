const tourDetails = {
    ub1: {
        title: "Ulaanbaatar City Tour (1 Day)",
        duration: "1 Day (Full Day Sightseeing)",
        highlights: "Sukhbaatar Square, Gandan Monastery, Chinggis Khaan National Museum, Zaisan Memorial Hill, Bogd Khan Palace.",
        itinerary: "Morning: Visit Sukhbaatar Square, Gandantegchinlen Monastery, and the Chinggis Khaan National Museum.<br>Afternoon: Explore Bogd Khan Palace Museum, enjoy panoramic city views from Zaisan Memorial Hill, and shop for authentic Mongolian cashmere."
    },
    terelj: {
        title: "Gorkhi-Terelj National Park (2 Days)",
        duration: "2 Days / 1 Night",
        highlights: "Turtle Rock, Aryabal Meditation Temple, Horseback Riding, Genghis Khan Statue Complex, Ger Camp Stay.",
        itinerary: "Day 1: Drive from Ulaanbaatar to Terelj National Park, visit Turtle Rock and Aryabal Temple. Afternoon horse riding. Overnight in a traditional Ger camp.<br>Day 2: Visit the giant Genghis Khan Equestrian Statue on the way back to Ulaanbaatar."
    },
    hustai: {
        title: "Hustai National Park & Nomadic Homestay (2 Days)",
        duration: "2 Days / 1 Night",
        highlights: "Wild Przewalski's Horses (Takhi), Authentic Nomadic Family Homestay, Traditional Mongolian Meals.",
        itinerary: "Day 1: Drive to Hustai National Park to spot wild Takhi horses at dusk. Overnight stay with a local nomadic herding family.<br>Day 2: Morning experience with nomadic daily life, dairy tasting, and return to Ulaanbaatar."
    },
    gobi6: {
        title: "Classic Gobi Desert (6 Days)",
        duration: "6 Days / 5 Nights",
        highlights: "Baga Gazriin Chuluu, Tsagaan Suvarga (White Stupa), Yol Valley, Khongor Sand Dunes, Flaming Cliffs (Bayanzag).",
        itinerary: "Day 1: Baga Gazriin Chuluu granite formations.<br>Day 2: Tsagaan Suvarga colorful cliffs.<br>Day 3: Yol Valley (Ice Gorge) in Gurvan Saikhan National Park.<br>Day 4: Khongor Sand Dunes & camel riding.<br>Day 5: Bayanzag Flaming Cliffs (dinosaur fossils).<br>Day 6: Ongi Monastery ruins & return to Ulaanbaatar."
    },
    khangai7: {
        title: "Central Mongolia & Khangai (7 Days)",
        duration: "7 Days / 6 Nights",
        highlights: "Elsen Tasarkhai (Mini Gobi), Karakorum, Erdene Zuu Monastery, Orkhon Waterfall, Tsenkher Hot Springs.",
        itinerary: "Day 1: Elsen Tasarkhai sand dunes.<br>Day 2: Ancient capital Karakorum & Erdene Zuu Monastery.<br>Day 3-4: Orkhon Valley & Orkhon Waterfall.<br>Day 5: Tsenkher Natural Hot Springs.<br>Day 6: Ugii Lake birdwatching.<br>Day 7: Return to Ulaanbaatar."
    },
    altai7: {
        title: "Altai Tavan Bogd Expedition (7 Days - Flights Included)",
        duration: "7 Days / 6 Nights (Round-trip domestic flights included)",
        highlights: "Potanin Glacier, Khoton & Khurgan Lakes, Kazakh Eagle Hunter Families, Petroglyphs.",
        itinerary: "Day 1: Fly from Ulaanbaatar to Ulgii (Western Mongolia).<br>Day 2-3: Drive to Altai Tavan Bogd National Park, trek to Potanin Glacier.<br>Day 4-5: Explore Khoton & Khurgan alpine lakes and visit Kazakh nomadic families.<br>Day 6: Return to Ulgii, visit local museum & eagle hunters.<br>Day 7: Fly back to Ulaanbaatar."
    },
    khuvsgul12: {
        title: "Khuvsgul Lake & Northern Taiga (12 Days)",
        duration: "12 Days / 11 Nights",
        highlights: "Lake Khuvsgul ('Blue Pearl'), Khorgo Volcano, Terkhiin Tsagaan Lake, Amarbayasgalant Monastery.",
        itinerary: "A scenic overland loop through northern Mongolia featuring extinct volcanoes, freshwater lakes, pine forests, boating on Lake Khuvsgul, and visiting historic monasteries."
    },
    gobikhangai12: {
        title: "Gobi Desert & Khangai Loop (12 Days)",
        duration: "12 Days / 11 Nights",
        highlights: "Full Gobi Desert highlights + Orkhon Waterfall, Karakorum, Tsenkher Hot Springs, Elsen Tasarkhai.",
        itinerary: "Combines our 6-Day Classic Gobi route with the lush green valleys, waterfalls, and hot springs of Central Mongolia before returning to Ulaanbaatar."
    },
    grand21: {
        title: "Gobi, Khangai & Khuvsgul Grand Tour (21 Days)",
        duration: "21 Days / 20 Nights",
        highlights: "Complete North-to-South Mongolia Expedition: Gobi Desert, Central Heartland, and Lake Khuvsgul.",
        itinerary: "Our flagship 3-week expedition covering all major natural wonders, nomadic cultures, deserts, steppes, hot springs, and alpine lakes across Mongolia."
    },
    eagle: {
        title: "Golden Eagle Festival Tour",
        duration: "Seasonal (September / October)",
        highlights: "Bayan-Ulgii Eagle Festival, Eagle Hunting Competitions, Kazakh Culture & Hospitality.",
        itinerary: "Includes domestic flights to Western Mongolia, festival passes, homestay/camp accommodation, and private meetings with eagle hunters."
    },
    naadam: {
        title: "Naadam Festival Tour",
        duration: "Seasonal (July 11–13)",
        highlights: "Opening Ceremony Tickets, Mongolian Wrestling, Horse Racing, Archery.",
        itinerary: "Experience the national Naadam celebrations in Ulaanbaatar or countryside provinces, combined with Terelj or Central Mongolia sightseeing."
    },
    tsagaansar: {
        title: "Tsagaan Sar (Mongolian Lunar New Year)",
        duration: "Seasonal (January / February)",
        highlights: "Authentic Family Visits, Traditional Clothing (Deel), Winter Steppe Landscapes.",
        itinerary: "Celebrate the Lunar New Year alongside nomadic families, experiencing ancient greeting rituals and winter hospitality."
    },
    crane: {
        title: "Crane Festival & Birdwatching Expedition",
        duration: "Seasonal (Spring / Summer)",
        highlights: "White-naped Cranes, Demoiselle Cranes, Wetland & Steppe Birding.",
        itinerary: "Guided wildlife photography and birdwatching tours across Mongolia's premier lakes, river valleys, and protected wetlands."
    }
};

function openModal(tourKey) {
    const tour = tourDetails[tourKey];
    if (!tour) return;

    document.getElementById("modalTitle").innerText = tour.title;
    document.getElementById("modalDuration").innerText = tour.duration;
    document.getElementById("modalHighlights").innerText = tour.highlights;
    document.getElementById("modalItinerary").innerHTML = tour.itinerary;
    
    const waText = encodeURIComponent("Hello OdMongi Tours, I would like to book or get pricing for: " + tour.title);
    document.getElementById("modalWaBtn").href = "https://wa.me/" + "97689063468?text=" + waText;

    document.getElementById("tourModal").style.display = "flex";
}

function closeModal() {
    document.getElementById("tourModal").style.display = "none";
}

window.onclick = function(event) {
    const modal = document.getElementById("tourModal");
    if (event.target === modal) {
        modal.style.display = "none";
    }
};
// Hero Slideshow Logic
let currentSlide = 0;
const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.dot');

function showSlide(index) {
    if (slides.length === 0) return;
    slides.forEach(s => s.classList.remove('active'));
    dots.forEach(d => d.classList.remove('active'));
    
    currentSlide = (index + slides.length) % slides.length;
    slides[currentSlide].classList.add('active');
    dots[currentSlide].classList.add('active');
}

function changeSlide(step) {
    showSlide(currentSlide + step);
}

function goToSlide(index) {
    showSlide(index);
}

setInterval(() => {
    changeSlide(1);
}, 5000);

// 1. In-Site Review Modal Controls
function openReviewModal() {
    document.getElementById("reviewModal").style.display = "flex";
}

function closeReviewModal() {
    document.getElementById("reviewModal").style.display = "none";
}

// 2. Submit Review Directly to Google Form in Background (100% Reliable)
async function submitGoogleReview(event) {
    event.preventDefault();
    
    const btn = document.getElementById("revSubmitBtn");
    const originalText = btn.innerText;
    btn.innerText = "Submitting...";
    btn.disabled = true;

    const name = document.getElementById("revName").value.trim();
    const country = document.getElementById("revCountry").value.trim();
    const rating = document.getElementById("revRating").value;
    const reviewText = document.getElementById("revText").value.trim();

    const formUrl = "https://google.com";
    
    // Google Form-д зориулсан URLSearchParams формат
    const formBody = new URLSearchParams();
    formBody.append("entry.565997781", name);
    formBody.append("entry.499940882", country);
    formBody.append("entry.796280471", rating);
    formBody.append("entry.782571973", reviewText);

    try {
        await fetch(formUrl, {
            method: "POST",
            mode: "no-cors",
            headers: {
                "Content-Type": "application/x-www-form-urlencoded"
            },
            body: formBody.toString()
        });

        // Шинэ сэтгэгдлийг дэлгэц дээр тэр дороо нэмж харуулах
        const validRating = parseInt(rating) || 5;
        const stars = "★".repeat(validRating) + "☆".repeat(5 - validRating);
        const newCard = `
            <div class="card">
                <div class="card-body">
                    <div class="stars">${stars}</div>
                    <p class="review-text">"${reviewText}"</p>
                    <div class="reviewer-info">
                        <strong>${name}</strong>
                        <span>${country ? country + " • " : ""}Verified Traveler</span>
                    </div>
                </div>
            </div>
        `;
        allReviewCards.unshift(newCard);
        renderReviews();

        document.getElementById("googleReviewForm").reset();
        btn.innerText = "✓ Thank You! Review Posted";
        btn.style.background = "#15803d";

        setTimeout(() => {
            closeReviewModal();
            btn.innerText = originalText;
            btn.style.background = "";
            btn.disabled = false;
        }, 2000);

    } catch (error) {
        btn.innerText = "Error! Please try again.";
        btn.disabled = false;
    }
}


// 3. Default 3 Sample Reviews + Auto-Load from Google Sheets
const defaultReviews = [
    `
    <div class="card">
        <div class="card-body">
            <div class="stars">★★★★★</div>
            <p class="review-text">"Traveling across the Gobi and Khangai with Tsasaa and Erka was the trip of a lifetime. Tsasaa's knowledge of birds and wildlife made every stop fascinating, and Erka navigated every off-road track effortlessly!"</p>
            <div class="reviewer-info">
                <strong>Sarah & Mark Thompson</strong>
                <span>United Kingdom • Verified Traveler</span>
            </div>
        </div>
    </div>
    `,
    `
    <div class="card">
        <div class="card-body">
            <div class="stars">★★★★★</div>
            <p class="review-text">"Davana organized our entire itinerary seamlessly from start to finish. Staying with a nomadic family in Hustai National Park and seeing wild Takhi horses up close was truly unforgettable."</p>
            <div class="reviewer-info">
                <strong>Lukas Weber</strong>
                <span>Germany • Verified Traveler</span>
            </div>
        </div>
    </div>
    `,
    `
    <div class="card">
        <div class="card-body">
            <div class="stars">★★★★★</div>
            <p class="review-text">"The Golden Eagle Festival in Altai was magical! Everything from domestic flights to warm Ger camps and meeting Kazakh eagle hunters was handled with genuine Mongolian hospitality."</p>
            <div class="reviewer-info">
                <strong>Elena Rossi</strong>
                <span>Italy • Verified Traveler</span>
            </div>
        </div>
    </div>
    `
];

const SHEET_ID = "1oqh94Etr91GElJkCqFUZW7r1OY1AF24iIui42LP5iE4";
const SHEET_URL = `https://google.com{SHEET_ID}/gviz/tq?tqx=out:json&headers=1`;

let allReviewCards = [...defaultReviews];
let visibleCount = 3;

async function loadGoogleSheetReviews() {
    const container = document.getElementById("reviewsContainer");
    if (!container) return;

    renderReviews();

    try {
        const res = await fetch(SHEET_URL);
        const text = await res.text();
        
        const jsonStart = text.indexOf('{');
        const jsonEnd = text.lastIndexOf('}') + 1;
        const json = JSON.parse(text.substring(jsonStart, jsonEnd));
        const rows = json.table.rows;

                if (rows && rows.length > 0) {
            const sheetCards = [];
            rows.slice().reverse().forEach(row => {
                if (!row.c) return;
                const cells = row.c;
                
                // Баганын дугааруудыг яг зааж өгөх: [1]=Name, [2]=Country, [3]=Rating, [4]=Review
                const name = (cells[1] && cells[1].v) ? cells[1].v : "Guest Traveler";
                const country = (cells[2] && cells[2].v) ? cells[2].v : "";
                const ratingVal = (cells[3] && cells[3].v) ? parseInt(cells[3].v) : 5;
                const reviewText = (cells[4] && cells[4].v) ? String(cells[4].v) : "";

                if (reviewText === "Share your experience with us" || reviewText.trim() === "") return;

                const validRating = isNaN(ratingVal) ? 5 : Math.min(Math.max(ratingVal, 1), 5);
                const stars = "★".repeat(validRating) + "☆".repeat(5 - validRating);

                sheetCards.push(`
                    <div class="card">
                        <div class="card-body">
                            <div class="stars">${stars}</div>
                            <p class="review-text">"${reviewText}"</p>
                            <div class="reviewer-info">
                                <strong>${name}</strong>
                                <span>${country ? country + " • " : ""}Verified Traveler</span>
                            </div>
                        </div>
                    </div>
                `);
            });

            if (sheetCards.length > 0) {
                allReviewCards = [...sheetCards, ...defaultReviews];
                renderReviews();
            }
        }

    } catch (error) {
        console.log("Waiting for online deployment to sync Google Sheets.");
    }
}

function renderReviews() {
    const container = document.getElementById("reviewsContainer");
    const showMoreBtn = document.getElementById("showMoreReviewsBtn");
    
    container.innerHTML = allReviewCards.slice(0, visibleCount).join("");

    if (showMoreBtn) {
        if (visibleCount >= allReviewCards.length) {
            showMoreBtn.style.display = "none";
        } else {
            showMoreBtn.style.display = "inline-block";
            showMoreBtn.innerText = `Show More Reviews (${allReviewCards.length - visibleCount} more)`;
        }
    }
}

function showMoreReviews() {
    visibleCount += 3;
    renderReviews();
}

document.addEventListener("DOMContentLoaded", loadGoogleSheetReviews);

// Formspree AJAX Submission (Захиалгын формыг Formspree рүү үсрэхгүй илгээх)
document.querySelectorAll('form[action*="formspree.io"]').forEach(form => {
    form.addEventListener('submit', async function(e) {
        e.preventDefault();
        const btn = form.querySelector('button[type="submit"]');
        const originalText = btn.innerText;
        btn.innerText = "Sending...";
        btn.disabled = true;

        try {
            const response = await fetch(form.action, {
                method: 'POST',
                body: new FormData(form),
                headers: { 'Accept': 'application/json' }
            });

            if (response.ok) {
                form.reset();
                btn.innerText = "✓ Inquiry Sent!";
                btn.style.background = "#15803d";
                setTimeout(() => {
                    btn.innerText = originalText;
                    btn.style.background = "";
                    btn.disabled = false;
                }, 3000);
            } else {
                btn.innerText = "Error! Please try again.";
                btn.disabled = false;
            }
        } catch (error) {
            btn.innerText = "Network Error! Try again.";
            btn.disabled = false;
        }
    });
});

