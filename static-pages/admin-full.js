async function loadConnected() {
      const list = document.getElementById('connected-list');
      
      try {
        const r = await fetch('/api/fb-status');
        const data = await r.json();

        if (!data.connected || !data.sites || data.sites.length === 0) {
          list.innerHTML = '<div class="info warning">Aucune Page connectée. Connectez votre Page Facebook depuis le générateur.</div>';
          return;
        }

        let html = '';
        for (const site of data.sites) {
          const today = new Date().toISOString().split('T')[0];
          const lastPost = site.lastPostDate || null;
          const isToday = lastPost === today;
          
          html += `
            <div class="site-item">
              <div class="left">
                <div class="fb-icon">f</div>
                <div>
                  <div class="name">${site.pageName}</div>
                  <div class="date">Connectée le ${new Date(site.connectedAt).toLocaleDateString('fr-FR')}</div>
                </div>
              </div>
              <span class="status-badge ${isToday ? 'status-active' : 'status-inactive'}">
                ${isToday ? 'Publié aujourd\'hui' : 'En attente'}
              </span>
            </div>
          `;
        }
        list.innerHTML = html;

      } catch (e) {
        list.innerHTML = '<div class="info error">Erreur: ' + e.message + '</div>';
      }
    }

    async function testGenerate() {
      const status = document.getElementById('status');
      const btn = document.getElementById('testBtn');
      
      btn.disabled = true;
      status.innerHTML = '<div class="info">Génération en cours...</div>';

      try {
        const r = await fetch('/api/test-generate?product=Mon%20Produit');
        const result = await r.json();

        status.innerHTML = `
          <div class="info success">
            <strong>Contenu généré par l'IA :</strong><br><br>
            "${result.message}"
          </div>
        `;

      } catch (e) {
        status.innerHTML = '<div class="info error">Erreur: ' + e.message + '</div>';
      }

      btn.disabled = false;
    }

    loadConnected();