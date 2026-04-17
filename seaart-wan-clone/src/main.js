// Configuration pour OpenRouter et les APIs
export const CONFIG = {
    OPENROUTER_API_KEY: '', // À remplir avec votre clé OpenRouter
    WAN_VIDEO_API_URL: '', // URL de l'API Wan Video
    WAN_IMAGE_API_URL: '', // URL de l'API Wan Image
};

// Système de crédits simple
export class CreditManager {
    constructor() {
        this.credits = parseInt(localStorage.getItem('credits') || '100');
        this.updateDisplay();
    }

    updateDisplay() {
        const creditElement = document.getElementById('credit-count');
        if (creditElement) {
            creditElement.textContent = this.credits;
        }
        localStorage.setItem('credits', this.credits.toString());
    }

    deduct(amount) {
        if (this.credits >= amount) {
            this.credits -= amount;
            this.updateDisplay();
            return true;
        }
        return false;
    }

    add(amount) {
        this.credits += amount;
        this.updateDisplay();
    }
}

// Gestion de la galerie
export class GalleryManager {
    constructor() {
        this.items = JSON.parse(localStorage.getItem('gallery') || '[]');
        this.render();
    }

    addItem(item) {
        this.items.unshift({
            id: Date.now(),
            type: item.type,
            url: item.url,
            prompt: item.prompt,
            createdAt: new Date().toISOString()
        });
        localStorage.setItem('gallery', JSON.stringify(this.items));
        this.render();
    }

    render() {
        const grid = document.getElementById('gallery-grid');
        if (!grid) return;

        grid.innerHTML = '';
        this.items.forEach(item => {
            const element = document.createElement('div');
            element.className = 'gallery-item';
            
            const media = item.type === 'video' 
                ? `<video src="${item.url}" controls></video>`
                : `<img src="${item.url}" alt="${item.prompt}">`;
            
            element.innerHTML = `
                ${media}
                <div class="gallery-item-info">
                    <div class="gallery-item-type">${item.type}</div>
                    <p style="font-size: 0.8rem; color: var(--text-secondary); margin-top: 0.5rem;">
                        ${item.prompt.substring(0, 50)}${item.prompt.length > 50 ? '...' : ''}
                    </p>
                </div>
            `;
            grid.appendChild(element);
        });
    }
}

// Gestion du chat avec les agents
export class ChatManager {
    constructor() {
        this.currentAgent = 'coder';
        this.messages = [];
        this.setupAgentSelector();
    }

    setupAgentSelector() {
        const buttons = document.querySelectorAll('.agent-btn[data-agent]');
        buttons.forEach(btn => {
            btn.addEventListener('click', () => {
                buttons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                this.currentAgent = btn.dataset.agent;
                this.addSystemMessage(`Agent changé: ${this.getAgentName(this.currentAgent)}`);
            });
        });
    }

    getAgentName(agentId) {
        const names = {
            'coder': 'Code Assistant',
            'conversation': 'Conversation',
            'scriptwriter': 'Script Writer',
            'youtube-ideas': 'YouTube Idées',
            'youtube-desc': 'YouTube Description',
            'ugc-prompt': 'UGC Prompt Generator',
            'img2video': 'Image to Video Prompt',
            'instagram-reel': 'Instagram Reel Ideas',
            'instagram-carousel': 'Instagram Carousel Writer',
            'logo': 'Logo Generator',
            'image-prompt': 'Image Prompt Generator'
        };
        return names[agentId] || agentId;
    }

    getAgentSystemPrompt() {
        const prompts = {
            'coder': 'Tu es un assistant de codage expert. Aide l\'utilisateur à écrire, déboguer et optimiser du code. Sois précis et donne des exemples concrets.',
            'conversation': 'Tu es un assistant conversationnel amical et utile. Engage une conversation naturelle avec l\'utilisateur.',
            'scriptwriter': 'Tu es un scénariste professionnel. Aide à créer des scripts vidéo engageants avec structure, dialogues et indications.',
            'youtube-ideas': 'Tu es un expert YouTube. Génère des idées de vidéos virales avec titres accrocheurs et concepts originaux.',
            'youtube-desc': 'Tu es un spécialiste SEO YouTube. Crée des descriptions optimisées avec mots-clés, timestamps et appels à l\'action.',
            'ugc-prompt': 'Tu es un expert en contenu UGC. Génère des prompts détaillés pour créer des vidéos user-generated content authentiques.',
            'img2video': 'Tu es un expert en génération vidéo. Transforme des descriptions d\'images en prompts détaillés pour la génération de vidéos.',
            'instagram-reel': 'Tu es un expert Instagram Reels. Propose des idées de reels tendance avec hooks, structures et hashtags.',
            'instagram-carousel': 'Tu es un spécialiste Instagram Carousel. Crée des structures de carrousels engageants slide par slide.',
            'logo': 'Tu es un designer de logos. Décris des concepts de logos uniques avec styles, couleurs et symboliques.',
            'image-prompt': 'Tu es un expert en prompts d\'images IA. Crée des prompts détaillés et optimisés pour les générateurs d\'images.'
        };
        return prompts[this.currentAgent] || 'Tu es un assistant IA utile.';
    }

    async sendMessage(message) {
        this.messages.push({ role: 'user', content: message });
        this.renderMessage('user', message);

        // Simulation de réponse (à remplacer par appel API OpenRouter)
        const loadingMsg = this.renderMessage('assistant', '<span class="loading"></span> NyXia réfléchit...');
        
        try {
            // TODO: Intégrer l'appel réel à OpenRouter ici
            // const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
            //     method: 'POST',
            //     headers: {
            //         'Authorization': `Bearer ${CONFIG.OPENROUTER_API_KEY}`,
            //         'Content-Type': 'application/json'
            //     },
            //     body: JSON.stringify({
            //         model: 'free-model', // ou un modèle spécifique
            //         messages: [
            //             { role: 'system', content: this.getAgentSystemPrompt() },
            //             ...this.messages
            //         ]
            //     })
            // });
            
            // Simulation de délai
            await new Promise(resolve => setTimeout(resolve, 1500));
            
            const mockResponse = this.generateMockResponse(message);
            loadingMsg.innerHTML = mockResponse;
            this.messages.push({ role: 'assistant', content: mockResponse });
            
        } catch (error) {
            loadingMsg.innerHTML = `Erreur: ${error.message}`;
        }
    }

    generateMockResponse(message) {
        const responses = {
            'coder': 'Voici un exemple de code qui pourrait vous aider... [Simulation - Configurez OpenRouter pour des réponses réelles]',
            'conversation': 'C\'est intéressant ! Pouvez-vous m\'en dire plus ? [Simulation]',
            'scriptwriter': 'Voici une structure de script en 3 actes avec des points clés... [Simulation]',
            'youtube-ideas': 'Idée de vidéo: "10 Astuces Méconnues" - Titre accrocheur: "Vous ne devinerez jamais #7!" [Simulation]',
            'youtube-desc': 'Description optimisée SEO avec mots-clés principaux dans les 2 premières lignes... [Simulation]',
            'ugc-prompt': 'Prompt UGC: "Filmez-vous en train d\'utiliser le produit naturellement, montrez le avant/après..." [Simulation]',
            'img2video': 'Prompt vidéo: "Camera pan right, smooth motion, cinematic lighting, 4k quality..." [Simulation]',
            'instagram-reel': 'Reel Idea: Hook en 3s + Trend audio + Call-to-action en fin [Simulation]',
            'instagram-carousel': 'Slide 1: Titre accrocheur | Slide 2-4: Contenu principal | Slide 5: CTA [Simulation]',
            'logo': 'Concept: Minimaliste avec symbole abstrait, palette de couleurs moderne... [Simulation]',
            'image-prompt': 'Prompt détaillé: "Ultra detailed, professional photography, dramatic lighting, 8k..." [Simulation]'
        };
        return responses[this.currentAgent] || 'Je suis là pour vous aider !';
    }

    renderMessage(role, content) {
        const container = document.getElementById('chat-messages');
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${role}`;
        messageDiv.innerHTML = content;
        container.appendChild(messageDiv);
        container.scrollTop = container.scrollHeight;
        return messageDiv;
    }

    addSystemMessage(content) {
        const container = document.getElementById('chat-messages');
        const messageDiv = document.createElement('div');
        messageDiv.style.cssText = 'text-align: center; color: var(--text-secondary); font-size: 0.8rem; margin: 1rem 0;';
        messageDiv.textContent = content;
        container.appendChild(messageDiv);
    }
}

// Fonctions globales
window.toggleAdvanced = function(type) {
    const advanced = document.getElementById(`${type}-advanced`);
    advanced.classList.toggle('show');
};

let creditManager, galleryManager, chatManager;

window.generateVideo = async function() {
    const prompt = document.getElementById('video-prompt').value.trim();
    if (!prompt) {
        alert('Veuillez entrer un prompt pour la vidéo');
        return;
    }

    const btn = document.getElementById('video-generate-btn');
    btn.disabled = true;
    btn.innerHTML = '<span class="loading"></span> Génération en cours...';

    const output = document.getElementById('video-output');
    output.innerHTML = '<div class="output-placeholder"><span class="loading"></span><p>Génération de la vidéo avec Wan Video...</p></div>';

    // Simulation - À remplacer par l'appel API Wan Video réel
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    // Exemple de résultat (à remplacer par l'URL réelle)
    const mockVideoUrl = 'https://www.w3schools.com/html/mov_bbb.mp4';
    
    output.innerHTML = `
        <video src="${mockVideoUrl}" controls style="width: 100%; max-height: 300px;"></video>
        <p style="margin-top: 0.5rem; font-size: 0.9rem; color: var(--text-secondary);">✓ Vidéo générée avec succès</p>
    `;

    // Ajouter à la galerie
    if (galleryManager) {
        galleryManager.addItem({
            type: 'video',
            url: mockVideoUrl,
            prompt: prompt
        });
    }

    btn.disabled = false;
    btn.textContent = 'Générer la vidéo';
};

window.generateImage = async function() {
    const prompt = document.getElementById('image-prompt').value.trim();
    if (!prompt) {
        alert('Veuillez entrer un prompt pour l\'image');
        return;
    }

    const btn = document.getElementById('image-generate-btn');
    btn.disabled = true;
    btn.innerHTML = '<span class="loading"></span> Génération en cours...';

    const output = document.getElementById('image-output');
    output.innerHTML = '<div class="output-placeholder"><span class="loading"></span><p>Génération de l\'image avec Wan Image...</p></div>';

    // Simulation - À remplacer par l'appel API Wan Image réel
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    // Image placeholder
    const mockImageUrl = `https://picsum.photos/seed/${Date.now()}/512/512`;
    
    output.innerHTML = `
        <img src="${mockImageUrl}" alt="Image générée" style="max-width: 100%; max-height: 300px; border-radius: 8px;">
        <p style="margin-top: 0.5rem; font-size: 0.9rem; color: var(--text-secondary);">✓ Image générée avec succès</p>
    `;

    // Ajouter à la galerie
    if (galleryManager) {
        galleryManager.addItem({
            type: 'image',
            url: mockImageUrl,
            prompt: prompt
        });
    }

    btn.disabled = false;
    btn.textContent = 'Générer l\'image';
};

window.sendMessage = function() {
    const input = document.getElementById('chat-input');
    const message = input.value.trim();
    
    if (!message || !chatManager) return;
    
    chatManager.sendMessage(message);
    input.value = '';
};

window.handleKeyPress = function(event) {
    if (event.key === 'Enter') {
        window.sendMessage();
    }
};

// Initialisation
document.addEventListener('DOMContentLoaded', () => {
    creditManager = new CreditManager();
    galleryManager = new GalleryManager();
    chatManager = new ChatManager();

    // Gestion du bouton de connexion
    const loginBtn = document.getElementById('login-btn');
    if (loginBtn) {
        loginBtn.addEventListener('click', () => {
            // Intégrez votre système de login ici
            alert('Intégrez votre système de login existant');
        });
    }

    console.log('🎨 SeaArt Wan Clone initialisé');
    console.log('⚠️ Configurez les APIs Wan Video, Wan Image et OpenRouter dans src/lib/config.js');
});
