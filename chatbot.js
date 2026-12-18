
(function () {
    // Create chatbot button
    const button = document.createElement("button");
    button.id = "italasi-chat-button";
    button.innerHTML = "✦";
    button.setAttribute("aria-label", "Open ITALASI chat");

    // Create chatbot window
    const chat = document.createElement("div");
    chat.id = "italasi-chat";

    chat.innerHTML = `
        <div class="italasi-chat-header">
            <div>
                <strong>ITALASI</strong>
                <small>YOUR PERSONAL JEWELLERY CONCIERGE</small>
            </div>
            <button id="italasi-chat-close" aria-label="Close chat">×</button>
        </div>

        <div id="italasi-chat-messages">
            <div class="italasi-message italasi-bot">
                Welcome to ITALASI! ✨<br><br>
                Discover timeless jewellery with us.
                How may I assist you today?

                <div class="italasi-quick">
                    <button data-question="collections">Collections</button>
                    <button data-question="offers">Offers</button>
                    <button data-question="delivery">Delivery</button>
                    <button data-question="contact">Contact</button>
                </div>
            </div>
        </div>

        <form class="italasi-chat-input" id="italasi-chat-form">
            <input
                id="italasi-chat-input"
                type="text"
                placeholder="Ask us anything..."
                autocomplete="off"
                required
            >
            <button id="italasi-chat-send" type="submit">➤</button>
        </form>
    `;

    document.body.appendChild(button);
    document.body.appendChild(chat);

    const messages = document.getElementById("italasi-chat-messages");
    const input = document.getElementById("italasi-chat-input");

    button.addEventListener("click", () => {
        chat.classList.toggle("open");
    });

    document.getElementById("italasi-chat-close")
        .addEventListener("click", () => {
            chat.classList.remove("open");
        });

    function addMessage(text, sender) {
        const message = document.createElement("div");
        message.className = "italasi-message italasi-" + sender;

        // Responses use trusted, predefined HTML only.
        message.innerHTML = text;

        messages.appendChild(message);
        messages.scrollTop = messages.scrollHeight;
    }

    function getReply(question) {
        const q = question.toLowerCase();

        if (q.includes("ring")) {
            return `Explore our beautiful ring collection.
            <br><a href="rings.html">Explore Rings →</a>`;
        }

        if (q.includes("necklace")) {
            return `Discover elegant necklaces from ITALASI.
            <br><a href="necklaces.html">Explore Necklaces →</a>`;
        }

        if (q.includes("earring")) {
            return `Find your perfect pair of earrings.
            <br><a href="earrings.html">Explore Earrings →</a>`;
        }

        if (q.includes("bracelet")) {
            return `Discover our bracelet collection.
            <br><a href="bracelets.html">Explore Bracelets →</a>`;
        }

        if (q.includes("collection") || q.includes("jewellery")) {
            return `Explore the world of ITALASI fine jewellery.
            <br><a href="collection.html">View All Collections →</a>`;
        }

        if (q.includes("offer") || q.includes("discount")) {
            return `Explore our current offers here:
            <br><a href="Offer.html">Discover Offers →</a>
            <br>Please check the offer page for applicable discounts.`;
        }

        if (q.includes("story") || q.includes("about")) {
            return `Discover the story and inspiration behind ITALASI.
            <br><a href="our-story.html">Our Story →</a>`;
        }

        if (q.includes("order") || q.includes("track")) {
            return `You can visit your orders page here.
            <br><a href="order.html">My Orders →</a>
            <br>For order assistance, please contact our team.`;
        }

        if (q.includes("cart") || q.includes("checkout") || q.includes("payment")) {
            return `You can continue shopping and proceed to checkout
            from your shopping bag.`;
        }

        if (q.includes("delivery") || q.includes("shipping")) {
            return `For delivery timelines and shipping charges,
            please contact the ITALASI team. We don't want to
            give you unverified information.`;
        }

        if (q.includes("contact") || q.includes("help") || q.includes("support")) {
            return `Our team would be happy to assist you.
            Please visit our contact page.
            <br><a href="contact.html">Contact ITALASI →</a>`;
        }

        if (q.includes("hello") || q.includes("hi") || q.includes("hey")) {
            return `Hello! Welcome to ITALASI. ✨
            How can I help you discover something beautiful today?`;
        }

        return `Thank you for reaching out to ITALASI.
        I can help with collections, rings, necklaces,
        earrings, bracelets and offers.
        Please choose a topic or contact our team for further help.`;
    }

    function sendMessage(question) {
        if (!question.trim()) return;

        addMessage(question.replace(/[&<>"']/g, char => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        })[char]), "user");

        const reply = getReply(question);

        setTimeout(() => {
            addMessage(reply, "bot");
        }, 450);
    }

    document.getElementById("italasi-chat-form")
        .addEventListener("submit", function (event) {
            event.preventDefault();
            sendMessage(input.value);
            input.value = "";
        });

    chat.querySelectorAll("[data-question]").forEach(btn => {
        btn.addEventListener("click", () => {
            sendMessage(btn.dataset.question);
        });
    });
})();
