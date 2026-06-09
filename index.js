document.addEventListener('DOMContentLoaded', () => {

    // --- 1. STICKY HEADER ---
    const header = document.getElementById('mainHeader');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // --- 2. MOBILE MENU ---
    const mobileNavToggle = document.getElementById('mobileNavToggle');
    const mainNavbar = document.getElementById('mainNavbar');
    const navLinks = document.querySelectorAll('.nav-link');

    mobileNavToggle.addEventListener('click', () => {
        mobileNavToggle.classList.toggle('active');
        mainNavbar.classList.toggle('active');
    });

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileNavToggle.classList.remove('active');
            mainNavbar.classList.remove('active');
            
            // Active state switching
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
        });
    });

    // --- 3. CONSOLE SEARCH TABS ---
    const consoleTabs = document.querySelectorAll('.console-tab');
    const consolePanels = document.querySelectorAll('.console-panel');

    consoleTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Remove active states
            consoleTabs.forEach(t => t.classList.remove('active'));
            consolePanels.forEach(p => p.classList.remove('active'));

            // Add active state to clicked
            tab.classList.add('active');
            const targetId = tab.getAttribute('data-target');
            document.getElementById(targetId).classList.add('active');
        });
    });

    // --- 4. TOUR PACKAGE FILTERS ---
    const filterTabs = document.querySelectorAll('#tourFilters .filter-tab');
    const tourCards = document.querySelectorAll('#tourGrid .tour-card');

    filterTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            filterTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            const filterValue = tab.getAttribute('data-filter');

            tourCards.forEach(card => {
                const category = card.getAttribute('data-category');
                if (filterValue === 'all' || category === filterValue) {
                    card.style.display = 'flex';
                    // Trigger reflow for animation
                    card.style.animation = 'none';
                    card.offsetHeight;
                    card.style.animation = 'fadeInUp 0.5s ease-out';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });

    // --- 5. TOUR DETAILS DATA & MODAL ---
    const detailsData = {
        "3 Island - 4 Tour": {
            title: "3 Island - 4 Tour (Speedboat Snorkeling)",
            subtitle: "Full-day Island Hop Adventure",
            desc: "Embark on an adrenaline-filled speedboat tour exploring South Phu Quoc's most picturesque islands: Hon Mong Tay (Fingernail), Hon Gam Ghi (coral kingdom), and Hon May Rut. Perfect for snorkeling, sunbathing, and capture cinematic drone content.",
            highlights: [
                "Private or Shared Premium Speedboat transfers",
                "Snorkeling at Gam Ghi Island with colorful corals",
                "White-sand beach relaxation & swimming at May Rut Island",
                "Full seafood lunch prepared fresh on the island",
                "Complimentary flycam photos & video shoot by our guides"
            ],
            duration: "8:00 AM - 5:00 PM (approx)",
            priceGuide: "From 950,000 VND / Person"
        },
        "Starfish Beach Tour": {
            title: "Starfish Beach & Rach Vem Floating Village",
            subtitle: "Untamed North-Island Beauty",
            desc: "Discover Rach Vem, a local fishing village famous for its wooden piers and floating seafood restaurants. Swim in the calm shallow waters of Starfish Beach, surrounded by dozens of beautiful orange starfish.",
            highlights: [
                "Comfortable A/C vehicle roundtrip pickup",
                "Meet and photograph local orange starfish ethically (no lifting!)",
                "Dine on local delicacies at a rustic floating house over the sea",
                "Explore the primeval forest road of Northern Phu Quoc",
                "Kayak or paddleboard options available"
            ],
            duration: "9:00 AM - 3:00 PM (approx)",
            priceGuide: "From 750,000 VND / Person"
        },
        "Cable Car Show Tour": {
            title: "Cable Car & Kiss the Sea Spectacular Show",
            subtitle: "Un An Thoi Sunset & Entertainment Combo",
            desc: "Take the legendary 7.9km oversea cable car to Hon Thom Island, boasting panoramic views of fishing villages. In the evening, watch 'Kiss The Sea', an award-winning multi-media firework show on the water at Sunset Town.",
            highlights: [
                "Ticket for the world's longest 3-wire oversea cable car",
                "Access to Aquatopia Waterpark on Hon Thom island",
                "Sunset viewing spots in European-style Sunset Town",
                "Premium Ticket for Kiss the Sea multimedia stage show",
                "Stunning firework display concluding the performance"
            ],
            duration: "1:00 PM - 9:30 PM (approx)",
            priceGuide: "From 1,200,000 VND / Person (Includes tickets)"
        },
        "Vinpearl Safari": {
            title: "Vinpearl Safari Conservation Park",
            subtitle: "Vietnam's Premier Open Wildlife Zoo",
            desc: "A massive sanctuary housing over 3,000 animals from 150 rare species. Ride the secure safari bus directly into the habitats of Bengal tigers, African lions, white rhinos, and giraffes.",
            highlights: [
                "Skip-the-line entry tickets to Vinpearl Safari",
                "A/C bus ride inside the semi-wild animal habitats",
                "Interactive animal feeding sessions (giraffes, elephants)",
                "Multi-animal educational show & bird performances",
                "Perfect family friendly layout with kids' play zones"
            ],
            duration: "9:00 AM - 4:00 PM",
            priceGuide: "From 650,000 VND / Ticket"
        },
        "Grand World VinWonders": {
            title: "Grand World & VinWonders Castle Combo",
            subtitle: "Fairy-tale European Castle & Theme Park",
            desc: "Explore the magical European castle at VinWonders theme park, ride heart-pounding roller coasters, visit the Sea Shell aquarium, and take pictures in front of the fairy-tale landscapes. Perfect for couples, groups, and family trips.",
            highlights: [
                "Admission tickets to VinWonders Theme Park & giant Aquarium",
                "Fairy-tale European castle view and photo opportunities",
                "Thrilling rollercoasters, water slides, and adventure zones",
                "Beautiful architecture inspired by classic European cities",
                "Roundtrip shuttle bus options from Duong Dong"
            ],
            duration: "9:00 AM - 7:30 PM",
            priceGuide: "From 1,100,000 VND / Combo Ticket"
        },
        "Grand World Gondola": {
            title: "Colors of Venice Gondola Experience",
            subtitle: "Romantic Venetian Canal Cruise",
            desc: "Cruise in style down the winding Venice-themed canal in Grand World Phu Quoc. Led by an experienced local gondolier in classic striped shirt, this ride offers the best views of the colorful surrounding architecture.",
            highlights: [
                "Private or shared classic Venetian gondola ride",
                "Beautiful perspectives of Grand World facades and bridges",
                "Access to photography props like Italian masks and straw hats",
                "Sunset cruises available for optimal romantic photos",
                "Calm and relaxing ride suitable for all ages"
            ],
            duration: "30-45 Minutes",
            priceGuide: "From 200,000 VND / Ticket"
        },
        "Grand World Venice": {
            title: "Grand World Venice Canal & Show Tour",
            subtitle: "Canal Cruise & Light Show Spectacular",
            desc: "Combines a classic Venetian gondola ride with premium lakeside seats to watch the magnificent 'Colors of Venice' night show. Watch water screens, projection mapping, and dancers dressed in glowing outfits perform over the canal.",
            highlights: [
                "Scenic Venice canal gondola ride",
                "Guided tour of the colorful streets, Teddy Bear museum, and bamboo house",
                "Reserved front-row seating for the Colors of Venice light show",
                "Captivating music, laser, and fountain performance at night",
                "Zero hassle logistics handled by our local tour expert"
            ],
            duration: "3 Hours (Evening)",
            priceGuide: "From 450,000 VND / Person"
        },
        "Symphony of the Sea": {
            title: "Symphony of the Sea Laser & Fountain Show",
            subtitle: "VinWonders Nighttime Multimedia Feast",
            desc: "Experience the ultimate night spectacle in VinWonders. The iconic European castle turns into a dynamic backdrop for high-tech projection mapping, synchronized with hundreds of water fountains, fire jets, lasers, and fireworks.",
            highlights: [
                "Reserved prime-seating zone entry ticket",
                "Breathtaking 3D mapping and light show facing the castle lake",
                "Synchronized dancing fountains, laser effects, and flame throwers",
                "Grand finale with a professional fireworks performance",
                "Includes roundtrip A/C car transport to your hotel"
            ],
            duration: "1.5 Hours (Evening)",
            priceGuide: "From 550,000 VND / Ticket"
        },
        "VinWonders Photoshoot": {
            title: "VinWonders Fountain & Castle Portrait Tour",
            subtitle: "Professional Travel Photography Experience",
            desc: "Let our local professional photographer capture your beautiful moments at Phu Quoc's most famous landmarks, like the giant VinWonders fountain, castle plazas, and European streets. Great for couples, solo travelers, and families.",
            highlights: [
                "Professional local portrait photographer",
                "50+ high-resolution professionally edited and color-graded photos",
                "All raw image files delivered within 24 hours",
                "Includes full-day entrance ticket to VinWonders park",
                "Personalized guidance on poses and best lighting spots"
            ],
            duration: "4 Hours (Morning or Afternoon)",
            priceGuide: "From 1,800,000 VND / Group"
        },
        "Fishing Tour": {
            title: "Sunset Cruise & Night Squid Fishing",
            subtitle: "Traditional Island Seafaring Experience",
            desc: "A romantic and thrilling night-out. Climb aboard a local double-deck boat as the sun sets over the Gulf of Thailand. Try traditional squid fishing under glowing green lights, then dine on your fresh catch.",
            highlights: [
                "Boat cruise during sunset with complimentary drinks",
                "Learn squid fishing techniques from local crew",
                "Onboard freshly cooked BBQ dinner (seafood & squid soup)",
                "All fishing equipment and bait provided",
                "Central hotel pickup and drop-off"
            ],
            duration: "5:00 PM - 9:00 PM",
            priceGuide: "From 450,000 VND / Person"
        }
    };

    const detailsModal = document.getElementById('detailsModal');
    const detailsCloseBtn = document.getElementById('detailsCloseBtn');
    const detailsModalContent = document.getElementById('detailsModalContent');

    document.querySelectorAll('.btn-tour-details').forEach(btn => {
        btn.addEventListener('click', () => {
            const tourKey = btn.getAttribute('data-tour');
            const data = detailsData[tourKey];
            
            if (data) {
                let highlightsList = '';
                data.highlights.forEach(h => {
                    highlightsList += `<li><i class="fas fa-check-circle"></i> ${h}</li>`;
                });

                detailsModalContent.innerHTML = `
                    <h3 class="details-title">${data.title}</h3>
                    <p class="details-subtitle">${data.subtitle}</p>
                    <p class="details-body">${data.desc}</p>
                    <div class="details-highlights">
                        <h4>Key Highlights</h4>
                        <ul>${highlightsList}</ul>
                    </div>
                    <div class="tour-meta" style="margin-bottom: 24px; font-weight: 700; color: var(--dark-color)">
                        <span><i class="fas fa-clock icon-color"></i> Duration: ${data.duration}</span>
                        <span><i class="fas fa-tag icon-color"></i> Est. Cost: ${data.priceGuide}</span>
                    </div>
                    <button class="btn btn-primary w-full btn-book-from-details" data-name="${data.title}">Book This Tour on WhatsApp</button>
                `;
                
                detailsModal.classList.add('active');

                // Attach event listener to the newly created booking button inside details modal
                const detailsBookBtn = detailsModalContent.querySelector('.btn-book-from-details');
                detailsBookBtn.addEventListener('click', () => {
                    detailsModal.classList.remove('active');
                    openBookingModal('tour', data.title);
                });
            }
        });
    });

    detailsCloseBtn.addEventListener('click', () => {
        detailsModal.classList.remove('active');
    });

    // --- 6. DYNAMIC BOOKING MODAL ---
    const bookingModal = document.getElementById('bookingModal');
    const modalCloseBtn = document.getElementById('modalCloseBtn');
    const modalTitle = document.getElementById('modalTitle');
    const modalItemName = document.getElementById('modalItemName');
    const modalServiceType = document.getElementById('modalServiceType');
    const modalDateLabel = document.getElementById('modalDateLabel');
    const modalDate = document.getElementById('modalDate');
    const modalExtraGroup = document.getElementById('modalExtraGroup');
    const modalExtraLabel = document.getElementById('modalExtraLabel');
    const modalExtraField = document.getElementById('modalExtraField');

    function openBookingModal(type, itemName) {
        modalServiceType.value = type;
        modalItemName.value = itemName;
        
        // Reset current date/time value
        modalDate.value = "";
        
        if (type === 'tour') {
            modalTitle.innerText = "Inquire About Tour Package";
            modalDateLabel.innerText = "Travel Date";
            modalDate.type = "date";
            modalExtraGroup.style.display = "block";
            modalExtraLabel.innerText = "Number of Guests";
            modalExtraField.innerHTML = `
                <option value="1 Guest">1 Guest</option>
                <option value="2 Guests" selected>2 Guests</option>
                <option value="3-5 Guests">3 - 5 Guests</option>
                <option value="6-10 Guests">6 - 10 Guests</option>
                <option value="10+ Guests">10+ Guests</option>
            `;
        } else if (type === 'car') {
            modalTitle.innerText = "Book Private Car / Taxi Service";
            modalDateLabel.innerText = "Pickup Date & Time";
            modalDate.type = "datetime-local";
            modalExtraGroup.style.display = "block";
            modalExtraLabel.innerText = "Service Required";
            modalExtraField.innerHTML = `
                <option value="Airport Pickup" selected>Airport Pickup (Flight details in notes)</option>
                <option value="Airport Drop-off">Airport Drop-off</option>
                <option value="Full Day Tour (8 hours)">Full Day Private Tour (8 Hours)</option>
                <option value="Half Day Tour (4 hours)">Half Day Private Tour (4 Hours)</option>
                <option value="Point-to-Point Taxi">Point-to-Point Taxi Transfer</option>
            `;
        } else if (type === 'hotel') {
            modalTitle.innerText = "Resort & Hotel Booking Inquiry";
            modalDateLabel.innerText = "Check-in Date";
            modalDate.type = "date";
            modalExtraGroup.style.display = "block";
            modalExtraLabel.innerText = "Duration of Stay";
            modalExtraField.innerHTML = `
                <option value="1 Night">1 Night</option>
                <option value="2 Nights">2 Nights</option>
                <option value="3 Nights" selected>3 Nights</option>
                <option value="4 Nights">4 Nights</option>
                <option value="5 Nights">5 Nights</option>
                <option value="5+ Nights">5+ Nights</option>
            `;
        }

        bookingModal.classList.add('active');
    }

    document.querySelectorAll('.btn-book-whatsapp').forEach(btn => {
        btn.addEventListener('click', () => {
            const type = btn.getAttribute('data-type');
            const name = btn.getAttribute('data-name');
            openBookingModal(type, name);
        });
    });

    modalCloseBtn.addEventListener('click', () => {
        bookingModal.classList.remove('active');
    });

    // Close on click outside modal
    window.addEventListener('click', (e) => {
        if (e.target === bookingModal) {
            bookingModal.classList.remove('active');
        }
        if (e.target === detailsModal) {
            detailsModal.classList.remove('active');
        }
    });

    // Close on Esc key
    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            bookingModal.classList.remove('active');
            detailsModal.classList.remove('active');
        }
    });

    // --- 7. WHATSAPP REDIRECT INTEGRATIONS ---
    const WHATSAPP_NUMBER = "84779828586"; // +84 77 982 8586

    function sendToWhatsApp(message) {
        const encodedText = encodeURIComponent(message);
        const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedText}`;
        window.open(url, '_blank');
    }

    // Modal Form Submit
    const modalInquiryForm = document.getElementById('modalInquiryForm');
    modalInquiryForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const serviceType = modalServiceType.value;
        const itemName = modalItemName.value;
        const custName = document.getElementById('modalCustName').value;
        const custPhone = document.getElementById('modalCustPhone').value;
        const travelDate = modalDate.value;
        const extraVal = modalExtraField.value;
        const notes = document.getElementById('modalNotes').value;

        let formattedMsg = `*New Booking Request - F247 Travel*\n`;
        formattedMsg += `------------------------------------\n`;
        formattedMsg += `*Service Category:* ${serviceType.toUpperCase()}\n`;
        formattedMsg += `*Specific Offer:* ${itemName}\n`;
        formattedMsg += `*Date/Time:* ${travelDate}\n`;
        formattedMsg += `*Option/Capacity:* ${extraVal}\n`;
        formattedMsg += `------------------------------------\n`;
        formattedMsg += `*Customer Name:* ${custName}\n`;
        formattedMsg += `*WhatsApp Contact:* ${custPhone}\n`;
        if (notes.trim() !== "") {
            formattedMsg += `*Special Notes:* ${notes}\n`;
        }

        sendToWhatsApp(formattedMsg);
        bookingModal.classList.remove('active');
        modalInquiryForm.reset();
    });

    // Quick Tour Form Submit (Hero section)
    const tourQuickForm = document.getElementById('tourQuickForm');
    tourQuickForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const selectedTour = document.getElementById('quickTourSelect').value;
        const travelDate = document.getElementById('quickTourDate').value;
        const guests = document.getElementById('quickTourGuests').value;

        let formattedMsg = `*Quick Tour Booking - F247 Travel*\n`;
        formattedMsg += `------------------------------------\n`;
        formattedMsg += `*Selected Tour:* ${selectedTour}\n`;
        formattedMsg += `*Travel Date:* ${travelDate}\n`;
        formattedMsg += `*Estimated Guests:* ${guests} Person(s)\n`;
        formattedMsg += `------------------------------------\n`;
        formattedMsg += `Hello! I want to request booking details for this tour package. Let's coordinate!`;

        sendToWhatsApp(formattedMsg);
    });

    // Quick Car Form Submit (Hero section)
    const carQuickForm = document.getElementById('carQuickForm');
    carQuickForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const carClass = document.getElementById('quickCarSelect').value;
        const serviceType = document.getElementById('quickCarService').value;
        const dateTime = document.getElementById('quickCarDate').value;

        let formattedMsg = `*Quick Car Rental Inquiry - F247 Travel*\n`;
        formattedMsg += `------------------------------------\n`;
        formattedMsg += `*Vehicle Class:* ${carClass}\n`;
        formattedMsg += `*Service Required:* ${serviceType}\n`;
        formattedMsg += `*Date & Time:* ${dateTime}\n`;
        formattedMsg += `------------------------------------\n`;
        formattedMsg += `Hello! I would like to get a quote and check availability for this vehicle service.`;

        sendToWhatsApp(formattedMsg);
    });

    // Quick Hotel Form Submit (Hero section)
    const hotelQuickForm = document.getElementById('hotelQuickForm');
    hotelQuickForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const style = document.getElementById('quickHotelSelect').value;
        const checkin = document.getElementById('quickHotelDate').value;
        const nights = document.getElementById('quickHotelNights').value;

        let formattedMsg = `*Quick Hotel Booking Inquiry - F247 Travel*\n`;
        formattedMsg += `------------------------------------\n`;
        formattedMsg += `*Resort Category:* ${style}\n`;
        formattedMsg += `*Check-in Date:* ${checkin}\n`;
        formattedMsg += `*Duration of Stay:* ${nights} Night(s)\n`;
        formattedMsg += `------------------------------------\n`;
        formattedMsg += `Hello! Please send me rates and availability options for this resort type in Phu Quoc.`;

        sendToWhatsApp(formattedMsg);
    });

    // General Contact Form Submit
    const contactGeneralForm = document.getElementById('contactGeneralForm');
    contactGeneralForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('contactName').value;
        const phone = document.getElementById('contactPhone').value;
        const service = document.getElementById('contactService').value;
        const message = document.getElementById('contactMessage').value;

        let formattedMsg = `*General Inquiry - F247 Travel*\n`;
        formattedMsg += `------------------------------------\n`;
        formattedMsg += `*Customer Name:* ${name}\n`;
        formattedMsg += `*Contact Number:* ${phone}\n`;
        formattedMsg += `*Interested Area:* ${service}\n`;
        formattedMsg += `------------------------------------\n`;
        formattedMsg += `*Request Details:*\n${message}`;

        sendToWhatsApp(formattedMsg);
        contactGeneralForm.reset();
    });

    // --- 8. PROMO BANNER FLYER SWITCHER ---
    const promoThumbs = document.querySelectorAll('.promo-thumb');
    const mainPosterImg = document.getElementById('posterImg');
    const promoTitle = document.getElementById('promoTitle');
    const promoSubtitle = document.getElementById('promoSubtitle');
    const promoDesc = document.getElementById('promoDesc');
    const promoBookBtn = document.getElementById('promoBookBtn');

    promoThumbs.forEach(thumb => {
        thumb.addEventListener('click', () => {
            // Remove active state from all thumbs
            promoThumbs.forEach(t => t.classList.remove('active'));
            // Add active state to clicked thumb
            thumb.classList.add('active');

            // Get data attributes
            const imgSrc = thumb.getAttribute('data-img');
            const title = thumb.getAttribute('data-title');
            const subtitle = thumb.getAttribute('data-subtitle');
            const desc = thumb.getAttribute('data-desc');
            const waText = thumb.getAttribute('data-wa-text');

            // Update DOM elements with a subtle fade animation
            if (mainPosterImg) {
                mainPosterImg.style.opacity = 0;
                setTimeout(() => {
                    mainPosterImg.setAttribute('src', imgSrc);
                    mainPosterImg.setAttribute('alt', title);
                    mainPosterImg.style.opacity = 1;
                }, 150);
            }
            
            if (promoTitle) promoTitle.textContent = title;
            if (promoSubtitle) promoSubtitle.textContent = subtitle;
            if (promoDesc) promoDesc.textContent = desc;
            
            if (promoBookBtn) {
                promoBookBtn.setAttribute('href', `https://wa.me/84779828586?text=${encodeURIComponent(waText)}`);
            }
        });
    });

    // --- 9. POSTER IMAGE LIGHTBOX ZOOM ---
    const posterImg = document.getElementById('posterImg');
    const viewPosterBtn = document.getElementById('viewPosterBtn');
    
    function openPosterLightbox() {
        if (!posterImg) return;
        const currentSrc = posterImg.getAttribute('src');
        const currentAlt = posterImg.getAttribute('alt');
        const detailsModal = document.getElementById('detailsModal');
        const detailsModalContent = document.getElementById('detailsModalContent');
        
        detailsModalContent.innerHTML = `
            <h3 class="details-title" style="margin-bottom:20px;">F247 Travel Flyer View</h3>
            <img src="${currentSrc}" alt="${currentAlt}" style="width:100%; max-height:80vh; object-fit:contain; border-radius:8px;">
        `;
        detailsModal.classList.add('active');
    }
    
    if (posterImg) posterImg.addEventListener('click', openPosterLightbox);
    if (viewPosterBtn) viewPosterBtn.addEventListener('click', openPosterLightbox);

    // --- 10. VEHICLE PREVIEW LIGHTBOX ZOOM ---
    document.querySelectorAll('.car-preview-img').forEach(img => {
        img.addEventListener('click', () => {
            const currentSrc = img.getAttribute('src');
            const currentAlt = img.getAttribute('alt');
            const detailsModal = document.getElementById('detailsModal');
            const detailsModalContent = document.getElementById('detailsModalContent');
            
            detailsModalContent.innerHTML = `
                <h3 class="details-title" style="margin-bottom:20px;">F247 Travel Vehicle Fleet</h3>
                <img src="${currentSrc}" alt="${currentAlt}" style="width:100%; max-height:80vh; object-fit:contain; border-radius:8px;">
            `;
            detailsModal.classList.add('active');
        });
    });

});
