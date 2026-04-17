# 🎨 SeaArt Wan Clone - Guide de Configuration Rapide

## ✅ Ce qui est déjà implémenté

Votre projet contient:

1. **Interface utilisateur complète** (`src/index.html`)
   - Design moderne inspiré de SeaArt.ai
   - Section Wan Video (gauche)
   - Section Wan Image (droite)
   - Galerie intégrée
   - Chat NyXia avec 11 agents

2. **Logique JavaScript** (`src/main.js`)
   - `CreditManager` - Gestion des crédits (localStorage)
   - `GalleryManager` - Gestion de la galerie
   - `ChatManager` - Chat avec les 11 agents spécialisés
   - Fonctions `generateVideo()` et `generateImage()` (simulations)

3. **Configuration Cloudflare Pages**
   - `wrangler.toml` - Config de déploiement
   - `package.json` - Dependencies minimales

## 🔧 Configuration en 5 étapes

### Étape 1: Obtenir vos clés API

```bash
# OpenRouter (pour les agents IA)
1. Allez sur https://openrouter.ai/keys
2. Créez une clé API
3. Notez-la pour l'étape suivante

# Wan Video & Image (selon votre fournisseur)
- Alibaba Cloud DashScope, ou
- Auto-hébergement des modèles Wan, ou
- Service tiers compatible
```

### Étape 2: Configurer les APIs dans `src/main.js`

Ouvrez `src/main.js` et modifiez la section CONFIG:

```javascript
export const CONFIG = {
    OPENROUTER_API_KEY: 'sk-or-v1-xxxxxxxxxxxxx', // Votre clé OpenRouter
    WAN_VIDEO_API_URL: 'https://votre-api-wan-video.com/v1/generate',
    WAN_IMAGE_API_URL: 'https://votre-api-wan-image.com/v1/generate',
};
```

### Étape 3: Intégrer OpenRouter (Chat NyXia)

Dans `src/main.js`, trouvez la méthode `sendMessage()` du `ChatManager` et décommentez:

```javascript
async sendMessage(message) {
    this.messages.push({ role: 'user', content: message });
    this.renderMessage('user', message);

    const loadingMsg = this.renderMessage('assistant', '<span class="loading"></span> NyXia réfléchit...');
    
    try {
        // DÉCOMMENTEZ CE CODE:
        const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${CONFIG.OPENROUTER_API_KEY}`,
                'Content-Type': 'application/json',
                'HTTP-Referer': window.location.origin,
                'X-Title': 'SeaArt Wan Clone - NyXia'
            },
            body: JSON.stringify({
                model: 'meta-llama/llama-3-8b-instruct:free', // Modèle gratuit
                messages: [
                    { role: 'system', content: this.getAgentSystemPrompt() },
                    ...this.messages
                ]
            })
        });
        
        const data = await response.json();
        const assistantMessage = data.choices[0].message.content;
        
        loadingMsg.innerHTML = assistantMessage;
        this.messages.push({ role: 'assistant', content: assistantMessage });
        
    } catch (error) {
        loadingMsg.innerHTML = `Erreur: ${error.message}`;
    }
}
```

**Modèles gratuits recommandés sur OpenRouter:**
- `meta-llama/llama-3-8b-instruct:free`
- `google/gemma-7b-it:free`
- `mistralai/mistral-7b-instruct:free`

### Étape 4: Intégrer Wan Video & Image

#### Option A: Alibaba Cloud DashScope (Wan officiel)

```javascript
// Dans generateVideo()
async function generateVideo() {
    // ... validation ...
    
    const response = await fetch('https://dashscope.aliyuncs.com/api/v1/services/aigc/text-to-video/generation', {
        method: 'POST',
        headers: {
            'Authorization': `Bearer ${VOTRE_CLE_DASHSCOPE}`,
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            model: 'wan-v1',
            input: { prompt: prompt },
            parameters: {
                duration: document.getElementById('video-duration').value,
                resolution: document.getElementById('video-resolution').value
            }
        })
    });
    
    const data = await response.json();
    // Récupérer l'URL de la vidéo depuis data.output.video_url
}
```

#### Option B: API tierce compatible

```javascript
// Exemple avec une API générique
const response = await fetch(CONFIG.WAN_VIDEO_API_URL, {
    method: 'POST',
    headers: {
        'Authorization': `Bearer ${VOTRE_CLE}`,
        'Content-Type': 'application/json'
    },
    body: JSON.stringify({
        prompt: prompt,
        negative_prompt: '',
        num_frames: 24,
        fps: 8
    })
});
```

#### Option C: Auto-hébergement (Recommandé pour contrôle total)

Créez un endpoint Cloudflare Worker qui appelle votre serveur Wan:

```javascript
// src/api/wan-video.js (à créer)
export async function onRequestPost({ request, env }) {
    const { prompt } = await request.json();
    
    const response = await fetch('http://votre-serveur-wan:8080/generate', {
        method: 'POST',
        body: JSON.stringify({ prompt })
    });
    
    return response;
}
```

### Étape 5: Intégrer votre système de login

Dans `src/main.js`, trouvez la section d'initialisation:

```javascript
document.addEventListener('DOMContentLoaded', () => {
    // ... code existant ...
    
    const loginBtn = document.getElementById('login-btn');
    if (loginBtn) {
        loginBtn.addEventListener('click', async () => {
            // INTÉGREZ VOTRE SYSTÈME ICI
            // Exemple:
            const user = await votreFonctionLogin();
            
            if (user) {
                // Charger les crédits depuis votre backend
                const credits = await fetch(`/api/credits?userId=${user.id}`);
                creditManager.credits = await credits.json();
                creditManager.updateDisplay();
                
                loginBtn.textContent = user.name;
            }
        });
    }
});
```

## 🚀 Déploiement sur Cloudflare Pages

### Méthode 1: Via Dashboard (Recommandé)

```bash
# 1. Initialisez git
cd /workspace/seaart-wan-clone
git init
git add .
git commit -m "Initial commit"

# 2. Poussez vers GitHub/GitLab
git remote add origin https://github.com/votre-user/seaart-wan-clone.git
git push -u origin main

# 3. Dans le dashboard Cloudflare:
#    - Pages → Create a project
#    - Connectez votre repo Git
#    - Build settings:
#      * Build command: echo "No build"
#      * Build output directory: src
#    - Deploy!
```

### Méthode 2: Via Wrangler CLI

```bash
npm install -g wrangler
wrangler login
wrangler pages deploy src --project-name=seaart-wan-clone
```

## 📊 Architecture des Agents IA

Chaque agent a un **system prompt** spécialisé dans `getAgentSystemPrompt()`:

| Agent | Rôle | Modèle recommandé |
|-------|------|------------------|
| Code Assistant | Aide au codage | `meta-llama/llama-3-8b-instruct:free` |
| Script Writer | Scénarios vidéo | `mistralai/mistral-7b-instruct:free` |
| YouTube Idées | Idées virales | `google/gemma-7b-it:free` |
| UGC Prompt | Contenu authentique | `meta-llama/llama-3-8b-instruct:free` |
| Logo Generator | Design concepts | `meta-llama/llama-3-8b-instruct:free` |

## 💡 Astuces de Personnalisation

### Changer les couleurs
Dans `src/index.html`, modifiez les variables CSS:

```css
:root {
    --primary: #6366f1;      /* Couleur principale */
    --secondary: #ec4899;    /* Couleur secondaire */
    --bg-dark: #0f172a;      /* Fond principal */
    --bg-card: #1e293b;      /* Fond des cartes */
}
```

### Ajouter un agent personnalisé

1. Dans `src/index.html`, ajoutez un bouton:
```html
<button class="agent-btn" data-agent="mon-agent">🌟 Mon Agent</button>
```

2. Dans `src/main.js`, ajoutez dans `getAgentName()`:
```javascript
'mon-agent': 'Mon Agent Personnalisé'
```

3. Dans `getAgentSystemPrompt()`:
```javascript
'mon-agent': 'Tu es un expert en [votre domaine]...'
```

### Gestion avancée des crédits

Pour une gestion server-side:

```javascript
// Créez src/api/credits.js
export async function onRequestPost({ request, env }) {
    const { userId, action, amount } = await request.json();
    
    // Logique métier: vérifier solde, déduire, etc.
    // Retourner nouveau solde
    
    return Response.json({ credits: newBalance });
}
```

## ⚠️ Points de Vigilance

1. **Coûts API**: Wan Video/Image peuvent être coûteux
2. **Rate Limiting**: Implémentez des limites par utilisateur
3. **Temps de génération**: Les vidéos prennent 1-5 minutes
4. **Stockage**: Prévoyez un CDN pour les médias générés
5. **Auth**: Sécurisez les endpoints API

## 🎯 Prochaines Améliorations Possibles

- [ ] Upload d'images pour img2video
- [ ] Historique cloud des générations
- [ ] Partage social des créations
- [ ] Templates de prompts prédéfinis
- [ ] Mode batch (générations multiples)
- [ ] Webhooks pour notifications fin de génération
- [ ] Éditeur vidéo simple post-génération

## 📞 Support

Pour toute question sur l'intégration:
- Docs OpenRouter: https://openrouter.ai/docs
- Docs Wan (Alibaba): https://help.aliyun.com/zh/dashscope
- Docs Cloudflare Pages: https://developers.cloudflare.com/pages/

---

**Bon développement ! 🚀**
