document.addEventListener('DOMContentLoaded', () => {
      // Vérifier si déjà connecté
      const session = sessionStorage.getItem('entrepreneur_session');
      if (session) {
        window.location.href = '/home';
      }
    });
    
    async function handleLogin(e) {
      e.preventDefault();
      
      const email = document.getElementById('loginEmail').value.trim().toLowerCase();
      const password = document.getElementById('loginPassword').value;
      const errorMsg = document.getElementById('errorMsg');
      const btn = document.querySelector('.btn-primary');
      
      // État de chargement
      btn.disabled = true;
      btn.textContent = '⏳ Connexion...';
      errorMsg.classList.remove('show');
      
      console.log('🔐 Tentative de connexion pour:', email);
      
      try {
        const res = await fetch('/api/auth/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, password })
        });
        
        console.log('📡 Statut réponse:', res.status);
        const data = await res.json();
        console.log('📦 Données reçues:', data);
        
        if (data.success) {
          console.log('✅ Connexion réussie!');
          
          // Session en cookie (pour le middleware serveur)
          const cookieValue = `entrepreneur_session=${encodeURIComponent(email)}; path=/; max-age=${60 * 60 * 24 * 30}; SameSite=Lax`;
          document.cookie = cookieValue;
          console.log('🍪 Cookie défini:', cookieValue);
          
          // Session en sessionStorage (pour le JS client)
          const sessionData = {
            email: email,
            name: data.name || email.split('@')[0],
            loggedAt: new Date().toISOString()
          };
          sessionStorage.setItem('entrepreneur_session', JSON.stringify(sessionData));
          console.log('💾 Session stockée:', sessionData);
          
          // Rediriger vers la page demandée ou /home
          const params = new URLSearchParams(window.location.search);
          const redirect = params.get('redirect') || '/home';
          console.log('🔀 Redirection vers:', redirect);
          
          // Forcer la redirection
          setTimeout(() => {
            window.location.href = redirect;
          }, 100);
        } else {
          console.log('❌ Échec connexion:', data.error);
          errorMsg.textContent = data.error || 'Email ou mot de passe incorrect';
          errorMsg.classList.add('show');
          btn.disabled = false;
          btn.textContent = '🚀 Accéder à mon espace';
        }
      } catch (err) {
        console.error('💥 Erreur fetch:', err);
        errorMsg.textContent = 'Erreur de connexion: ' + err.message;
        errorMsg.classList.add('show');
        btn.disabled = false;
        btn.textContent = '🚀 Accéder à mon espace';
      }
      
      return false;
    }