let affiliateEmail = null;
    let affiliateData = null;
    let referrerCode = null;
    
    // Check for referrer in URL (ambassador link)
    document.addEventListener('DOMContentLoaded', () => {
      const urlParams = new URLSearchParams(window.location.search);
      referrerCode = urlParams.get('ref') || urlParams.get('ambassador');
      
      if (referrerCode) {
        // Show referrer info
        loadReferrerInfo(referrerCode);
      }
      
      // Check for existing session
      const savedEmail = localStorage.getItem('affiliateEmail');
      if (savedEmail) {
        affiliateEmail = savedEmail;
        loadDashboard();
      }
    });
    
    async function loadReferrerInfo(code) {
      try {
        // Try to get affiliate info
        const res = await fetch(`/api/affiliate/status?code=${code}`);
        if (res.ok) {
          const data = await res.json();
          if (data.success && data.affiliate) {
            document.getElementById('referrerName').textContent = data.affiliate.name || 'un affilié';
            document.getElementById('referrerInfo').classList.remove('hidden');
          }
        }
      } catch (e) {
        console.log('Could not load referrer info');
      }
    }
    
    function showLogin() {
      document.getElementById('registerSection').classList.add('hidden');
      document.getElementById('loginSection').classList.remove('hidden');
    }
    
    function showRegister() {
      document.getElementById('loginSection').classList.add('hidden');
      document.getElementById('registerSection').classList.remove('hidden');
    }
    
    function logout() {
      // Effacer les données locales
      localStorage.removeItem('affiliateEmail');
      affiliateEmail = null;
      affiliateData = null;
      
      // Cacher le dashboard et montrer l'inscription
      document.getElementById('dashboardSection').classList.add('hidden');
      document.getElementById('registerSection').classList.remove('hidden');
      
      // Réinitialiser les formulaires
      document.getElementById('regEmail').value = '';
      document.getElementById('regName').value = '';
      document.getElementById('regPaypal').value = '';
      document.getElementById('loginEmail').value = '';
    }
    
    async function register() {
      const name = document.getElementById('regName').value;
      const email = document.getElementById('regEmail').value;
      const paypal = document.getElementById('regPaypal').value;
      
      if (!email) {
        alert('Veuillez entrer votre email');
        return;
      }
      
      try {
        const res = await fetch('/api/affiliate/register', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ 
            email, 
            name, 
            paypalEmail: paypal,
            referrerCode: referrerCode  // Pass referrer code for multi-level
          })
        });
        const data = await res.json();
        
        if (data.success) {
          affiliateEmail = email.toLowerCase();
          localStorage.setItem('affiliateEmail', affiliateEmail);
          loadDashboard();
        } else {
          alert('Erreur: ' + data.error);
        }
      } catch (e) {
        alert('Erreur: ' + e.message);
      }
    }
    
    async function login() {
      const email = document.getElementById('loginEmail').value;
      if (!email) {
        alert('Veuillez entrer votre email');
        return;
      }
      
      affiliateEmail = email.toLowerCase();
      localStorage.setItem('affiliateEmail', affiliateEmail);
      await loadDashboard();
    }
    
    async function loadDashboard() {
      try {
        const res = await fetch(`/api/affiliate/status?email=${encodeURIComponent(affiliateEmail)}`);
        const data = await res.json();
        
        if (data.success) {
          affiliateData = data;
          showDashboard(data);
          loadTeamData();
        } else {
          localStorage.removeItem('affiliateEmail');
          alert('Compte non trouvé. Veuillez vous inscrire.');
          showRegister();
        }
      } catch (e) {
        alert('Erreur: ' + e.message);
      }
    }
    
    async function loadTeamData() {
      try {
        const res = await fetch(`/api/affiliate/team?email=${encodeURIComponent(affiliateEmail)}`);
        const data = await res.json();
        
        if (data.success) {
          renderTeam(data);
        }
      } catch (e) {
        console.error('Error loading team:', e);
      }
    }
    
    function showDashboard(data) {
      const aff = data.affiliate;
      
      // Hide registration, show dashboard
      document.getElementById('registerSection').classList.add('hidden');
      document.getElementById('loginSection').classList.add('hidden');
      document.getElementById('dashboardSection').classList.remove('hidden');
      
      // Set URLs
      const baseUrl = window.location.origin;
      document.getElementById('affiliateUrl').value = `${baseUrl}?ref=${aff.code}`;
      document.getElementById('ambassadorUrl').value = `${baseUrl}/affiliate?ambassador=${aff.code}`;
      
      // Set stats
      document.getElementById('statClicks').textContent = aff.clicks || 0;
      document.getElementById('statSignups').textContent = aff.signups || 0;
      document.getElementById('statSales').textContent = aff.sales || 0;
      document.getElementById('statBalance').textContent = (aff.balance || 0).toFixed(2) + '$';
      
      // Team earnings
      document.getElementById('statL2Earnings').textContent = (aff.totalEarnedL2 || 0).toFixed(2) + '$';
      document.getElementById('statL3Earnings').textContent = (aff.totalEarnedL3 || 0).toFixed(2) + '$';
      document.getElementById('statTeamSize').textContent = aff.teamSize || 0;
      
      // Commission rate in header
      document.getElementById('commissionRate').textContent = aff.commission + '%';
      
      // Parent info
      if (aff.parent1 && aff.parent1.name) {
        document.getElementById('parentName').textContent = aff.parent1.name;
        document.getElementById('parentInfo').classList.remove('hidden');
      }
      
      // Progress bar
      const progress = Math.min((aff.balance / 100) * 100, 100);
      document.getElementById('progressFill').style.width = progress + '%';
      document.getElementById('progressText').textContent = `${(aff.balance || 0).toFixed(2)}$ / 100$ pour le retrait`;
      
      // Withdraw button
      document.getElementById('withdrawBtn').disabled = aff.balance < 100;
      document.getElementById('withdrawPaypal').value = aff.paypalEmail || aff.email;
      
      // Transactions
      renderTransactions(data.transactions, aff.code);
      
      // Referred
      renderReferred(data.referred);
      
      // Payments
      renderPayments(data.payments);
    }
    
    function renderTransactions(transactions, myCode) {
      const tbody = document.getElementById('transactionsBody');
      if (!transactions || transactions.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" style="text-align: center; color: #6b7280;">Aucune transaction</td></tr>';
        return;
      }
      
      tbody.innerHTML = transactions.map(t => {
        const level = t.level || 1;
        const levelBadge = level === 1 ? '<span class="badge badge-info">N1 - Direct</span>' :
                          level === 2 ? '<span class="badge badge-purple">N2 - Équipe</span>' :
                          '<span class="badge badge-warning">N3 - Sous-équipe</span>';
        
        return `
          <tr>
            <td>${new Date(t.createdAt).toLocaleDateString('fr-FR')}</td>
            <td>${t.product || 'Produit'}</td>
            <td>${levelBadge}</td>
            <td>${t.amount}$</td>
            <td style="color: #4ade80; font-weight: 600;">${t.commission.toFixed(2)}$</td>
            <td><span class="badge ${t.status === 'paid' ? 'badge-success' : 'badge-warning'}">${t.status === 'paid' ? 'Payé' : 'En attente'}</span></td>
          </tr>
        `;
      }).join('');
    }
    
    function renderTeam(data) {
      // Team Direct
      const directBody = document.getElementById('teamDirectBody');
      if (data.teamDirect && data.teamDirect.length > 0) {
        directBody.innerHTML = data.teamDirect.map(m => `
          <tr>
            <td>${m.name}</td>
            <td><code style="color: #f0abfc;">${m.code}</code></td>
            <td>${m.sales || 0}</td>
            <td>${m.teamSize || 0}</td>
            <td>${new Date(m.joinedAt).toLocaleDateString('fr-FR')}</td>
          </tr>
        `).join('');
      }
      
      // Team Indirect
      const indirectBody = document.getElementById('teamIndirectBody');
      if (data.teamIndirect && data.teamIndirect.length > 0) {
        indirectBody.innerHTML = data.teamIndirect.map(m => `
          <tr>
            <td>${m.name}</td>
            <td>${m.parentName}</td>
            <td>${m.sales || 0}</td>
            <td>${new Date(m.joinedAt).toLocaleDateString('fr-FR')}</td>
          </tr>
        `).join('');
      }
      
      // Update team stats
      if (data.stats) {
        document.getElementById('statTeamSize').textContent = data.stats.directCount || 0;
      }
    }
    
    function renderReferred(referred) {
      const tbody = document.getElementById('referredBody');
      if (!referred || referred.length === 0) {
        tbody.innerHTML = '<tr><td colspan="3" style="text-align: center; color: #6b7280;">Aucun référé</td></tr>';
        return;
      }
      
      tbody.innerHTML = referred.map(r => `
        <tr>
          <td>${r.email.substring(0, 3)}***@${r.email.split('@')[1]}</td>
          <td>${new Date(r.createdAt).toLocaleDateString('fr-FR')}</td>
          <td><span class="badge ${r.purchased ? 'badge-success' : 'badge-info'}">${r.purchased ? '✓ Oui' : 'Non'}</span></td>
        </tr>
      `).join('');
    }
    
    function renderPayments(payments) {
      const tbody = document.getElementById('paymentsBody');
      if (!payments || payments.length === 0) {
        tbody.innerHTML = '<tr><td colspan="4" style="text-align: center; color: #6b7280;">Aucun paiement</td></tr>';
        return;
      }
      
      tbody.innerHTML = payments.map(p => `
        <tr>
          <td>${new Date(p.createdAt).toLocaleDateString('fr-FR')}</td>
          <td style="color: #4ade80; font-weight: 600;">${p.amount.toFixed(2)}$</td>
          <td>${p.paypalEmail}</td>
          <td><span class="badge badge-success">✓ Payé</span></td>
        </tr>
      `).join('');
    }
    
    function showTab(tabName) {
      document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
      document.querySelectorAll('.tab-content').forEach(t => t.classList.remove('active'));
      
      event.target.classList.add('active');
      document.getElementById('tab' + tabName.charAt(0).toUpperCase() + tabName.slice(1)).classList.add('active');
    }
    
    function copyUrl(inputId) {
      const url = document.getElementById(inputId);
      url.select();
      document.execCommand('copy');
      
      const btn = event.target;
      const originalText = btn.textContent;
      btn.textContent = '✓ Copié!';
      setTimeout(() => btn.textContent = originalText, 2000);
    }
    
    function requestWithdraw() {
      const paypalEmail = document.getElementById('withdrawPaypal').value;
      if (!paypalEmail) {
        alert('Veuillez entrer votre email PayPal');
        return;
      }
      
      document.getElementById('withdrawStatus').textContent = '✅ Demande envoyée! Vous serez payé sous 7 jours ouvrables.';
      document.getElementById('withdrawBtn').disabled = true;
    }