# SeaArt Wan Clone - Cloudflare Pages

Clone de SeaArt.ai utilisant les modèles Wan Video et Wan Image, avec intégration OpenRouter pour les agents IA.

## 🚀 Fonctionnalités

### Génération de Contenu
- **Wan Video**: Génération de vidéos à partir de prompts textuels
- **Wan Image**: Génération d'images avec différents styles et ratios
- **Paramètres avancés**: Durée, résolution, style, ratio d'aspect

### Galerie
- Historique local des générations
- Affichage des images et vidéos créées
- Stockage dans le localStorage

### Chat IA - NyXia avec 11 Agents Spécialisés
1. 👨‍💻 **Code Assistant** - Aide au codage
2. 💭 **Conversation** - Chat généraliste
3. 📝 **Script Writer** - Création de scripts vidéo
4. 🎬 **YouTube Idées** - Idées de vidéos virales
5. 📄 **YouTube Description** - Descriptions optimisées SEO
6. 🎥 **UGC Prompt Generator** - Prompts pour contenu UGC
7. 🖼️→🎬 **Image to Video Prompt** - Conversion prompts image vers vidéo
8. 📱 **Instagram Reel Ideas** - Idées de Reels tendance
9. 📊 **Instagram Carousel Writer** - Structures de carrousels
10. 🎨 **Logo Generator** - Concepts de logos
11. 🖼️ **Image Prompt Generator** - Prompts détaillés pour images IA

## 📦 Installation

```bash
cd seaart-wan-clone
npm install
```

## 🔧 Configuration

### 1. Créez un fichier `.env` ou configurez dans `src/main.js`:

```javascript
export const CONFIG = {
    OPENROUTER_API_KEY: 'votre-clé-openrouter',
    WAN_VIDEO_API_URL: 'https://api.wan.video/v1/generate',
    WAN_IMAGE_API_URL: 'https://api.wan.image/v1/generate',
};
```

### 2. Intégration OpenRouter

Dans `src/main.js`, décommentez et configurez l'appel API dans la méthode `sendMessage()`:

```javascript
const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
    method: 'POST',
    headers: {
        'Authorization': `Bearer ${CONFIG.OPENROUTER_API_KEY}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': 'https://votre-site.com',
        'X-Title': 'SeaArt Wan Clone'
    },
    body: JSON.stringify({
        model: 'free-model', // ou un modèle spécifique payant
        messages: [
            { role: 'system', content: this.getAgentSystemPrompt() },
            ...this.messages
        ]
    })
});
```

### 3. Intégration Wan Video & Image

Remplacez les simulations dans `generateVideo()` et `generateImage()` par vos appels API réels.

## 🌐 Déploiement Cloudflare Pages

### Option 1: Via Wrangler CLI
```bash
npm run deploy
```

### Option 2: Via Dashboard Cloudflare
1. Poussez le code sur GitHub/GitLab
2. Connectez votre repo dans Cloudflare Pages
3. Déployez automatiquement

## 🎨 Personnalisation

### Système de Login
Intégrez votre système existant dans le bouton de connexion:

```javascript
const loginBtn = document.getElementById('login-btn');
loginBtn.addEventListener('click', () => {
    // Votre logique de login ici
    // Après login, mettez à jour creditManager
});
```

### Gestion des Crédits
Le système utilise localStorage par défaut. Pour une gestion server-side:

```javascript
// Dans CreditManager.deduct()
await fetch('/api/deduct-credits', {
    method: 'POST',
    body: JSON.stringify({ amount, userId })
});
```

## 📁 Structure du Projet

```
seaart-wan-clone/
├── src/
│   ├── index.html          # Interface principale
│   ├── main.js             # Logique JavaScript
│   ├── components/         # Composants (à ajouter)
│   ├── pages/              # Pages supplémentaires
│   ├── lib/                # Utilitaires
│   ├── hooks/              # Hooks personnalisés
│   └── types/              # Types TypeScript
├── public/                 # Assets statiques
├── package.json
└── wrangler.toml           # Config Cloudflare (à créer)
```

## 🔑 Points Clés

✅ **Interface utilisateur complète** inspirée de SeaArt.ai  
✅ **Deux sections de génération** (Vidéo & Image)  
✅ **Galerie intégrée** avec persistance locale  
✅ **11 agents IA spécialisés** via OpenRouter  
✅ **Système de crédits** simple  
✅ **Optimisé Cloudflare Pages**  
✅ **Responsive design**  

## ⚠️ Notes Importantes

1. **APIs Wan**: Configurez les endpoints réels de Wan Video/Image
2. **OpenRouter**: Obtenez votre clé sur https://openrouter.ai
3. **Coûts**: Les générations vidéo/image ont un coût API
4. **Rate Limiting**: Implémentez des limites d'usage
5. **Authentification**: Intégrez votre système de login existant

## 🛠️ Prochaines Étapes

- [ ] Configurer les APIs Wan Video et Wan Image
- [ ] Intégrer OpenRouter avec vos clés
- [ ] Ajouter votre système d'authentification
- [ ] Implémenter la gestion server-side des crédits
- [ ] Ajouter plus de paramètres avancés
- [ ] Optimiser pour la production

## 📄 License

MIT - Adaptez selon vos besoins !

---

**Développé pour Cloudflare Pages** 🚀
