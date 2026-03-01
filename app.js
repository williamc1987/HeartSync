const App = {
    init() {
        this.initializeData();
        this.attachAIWidget();
        this.checkNotifications();
    },

    initializeData() {
        if (!localStorage.getItem('availability')) {
            const nextWeek = new Date();
            nextWeek.setDate(nextWeek.getDate() + 7);

            // Mock availability for next 14 days
            const availability = {};
            for (let i = 0; i < 14; i++) {
                const d = new Date();
                d.setDate(d.getDate() + i);
                const dateStr = d.toISOString().split('T')[0];
                // Random availability
                if (d.getDay() !== 0 && d.getDay() !== 6) { // Mon-Fri
                    availability[dateStr] = ['08:00', '10:00', '13:00', '15:00'];
                }
            }
            localStorage.setItem('availability', JSON.stringify(availability));
        }

        if (!localStorage.getItem('appointments')) {
            localStorage.setItem('appointments', JSON.stringify([]));
        }
    },

    attachAIWidget() {
        if (document.querySelector('.ai-widget-container')) return; // Already exists

        const widgetHTML = `
            <div class="ai-widget minimized" id="aiWidget">
                <div style="width: 100%; height: 100%; position: relative;">
                    <!-- Minimized State -->
                    <div class="minimized-view" style="width: 100%; height: 100%; background: linear-gradient(135deg, var(--primary), var(--secondary)); display: flex; align-items: center; justify-content: center;">
                        <i class="fa-solid fa-robot" style="font-size: 1.5rem; color: white;"></i>
                    </div>

                    <!-- Max view -->
                    <div class="maximized-view" style="display: none; height: 100%; flex-direction: column; background: rgba(15, 23, 42, 0.95); backdrop-filter: blur(20px);">
                        <div style="padding: 1rem; border-bottom: 1px solid var(--glass-border); display: flex; justify-content: space-between; align-items: center; background: rgba(255,255,255,0.05);">
                            <div style="display:flex; align-items:center; gap: 10px;">
                                <div style="width: 8px; height: 8px; background: #10b981; border-radius: 50%; box-shadow: 0 0 10px #10b981;"></div>
                                <strong>AI Receptionist</strong>
                            </div>
                            <i class="fa-solid fa-chevron-down" id="closeAI" style="cursor: pointer;"></i>
                        </div>
                        <div class="chat-messages" id="chatMessages">
                            <div class="chat-msg bot">Hello! I'm your AI assistant. How can I help you regarding your procedure today?</div>
                        </div>
                        <div style="padding: 1rem; border-top: 1px solid var(--glass-border);">
                            <div style="display: flex; gap: 0.5rem;">
                                <input type="text" id="chatInput" placeholder="Type a message..." style="flex:1;">
                                <button class="btn btn-primary" id="sendChat" style="padding: 0 1rem;"><i class="fa-solid fa-paper-plane"></i></button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;

        const div = document.createElement('div');
        div.className = 'ai-widget-container';
        div.innerHTML = widgetHTML;
        document.body.appendChild(div);

        // Event Listeners
        const widget = document.getElementById('aiWidget');
        const minView = widget.querySelector('.minimized-view');
        const maxView = widget.querySelector('.maximized-view');
        const closeBtn = document.getElementById('closeAI');
        const input = document.getElementById('chatInput');
        const sendBtn = document.getElementById('sendChat');
        const messages = document.getElementById('chatMessages');

        const toggle = () => {
            widget.classList.toggle('minimized');
            if (widget.classList.contains('minimized')) {
                minView.style.display = 'flex';
                maxView.style.display = 'none';
            } else {
                minView.style.display = 'none';
                maxView.style.display = 'flex';
            }
        };

        minView.addEventListener('click', toggle);
        closeBtn.addEventListener('click', (e) => { e.stopPropagation(); toggle(); });

        const send = () => {
            const txt = input.value.trim();
            if (!txt) return;

            // User Msg
            const userMsg = document.createElement('div');
            userMsg.className = 'chat-msg user';
            userMsg.innerText = txt;
            messages.appendChild(userMsg);
            input.value = '';
            messages.scrollTop = messages.scrollHeight;

            // Bot Response (Simulated)
            setTimeout(() => {
                const botMsg = document.createElement('div');
                botMsg.className = 'chat-msg bot';
                botMsg.innerText = this.getAIResponse(txt);
                messages.appendChild(botMsg);
                messages.scrollTop = messages.scrollHeight;
            }, 1000);
        };

        sendBtn.addEventListener('click', send);
        input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') send();
        });
    },

    getAIResponse(text) {
        text = text.toLowerCase();
        if (text.includes('fasting') || text.includes('eat')) return "For your ablation, please fast for at least 8 hours prior to the procedure arrival time. Clear liquids are allowed up to 2 hours before.";
        if (text.includes('medication') || text.includes('drug')) return "Please refer to your personalized medication hold list in the 'My Procedure' tab. Generally, hold blood thinners 24 hours prior if instructed.";
        if (text.includes('park') || text.includes('location')) return "Patient parking is available in Garage A, Level 2. Follow signs for 'Heart Institute'.";
        if (text.includes('time') || text.includes('long')) return "The procedure typically takes 2-4 hours, with another 2-4 hours of recovery time.";
        return "I've noted that question. A coordinator will message you back shortly with more specific details.";
    },

    checkNotifications() {
        // Simulating notifications logic if needed
    }
};

document.addEventListener('DOMContentLoaded', () => {
    App.init();
});
