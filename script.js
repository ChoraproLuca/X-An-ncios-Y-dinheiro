let pontos = 0;
let multiplicador = 1;

// Login simples com localStorage
function login() {
  const user = document.getElementById("username").value;
  const pass = document.getElementById("password").value;

  if (user && pass) {
    localStorage.setItem("user", user);
    localStorage.setItem("pass", pass);
    document.getElementById("loginScreen").style.display = "none";
    document.getElementById("mainScreen").style.display = "block";
    document.getElementById("userDisplay").innerText = user;
    carregarProgresso();
  } else {
    alert("Preencha usuário e senha!");
  }
}

// Logout
function logout() {
  localStorage.removeItem("user");
  localStorage.removeItem("pass");
  localStorage.removeItem("pontos");
  localStorage.removeItem("multiplicador");
  pontos = 0;
  multiplicador = 1;
  document.getElementById("mainScreen").style.display = "none";
  document.getElementById("loginScreen").style.display = "block";
}

// Simulação de anúncio
function assistirAnuncio() {
  pontos += 3 * multiplicador;
  document.getElementById("pontos").innerText = pontos.toFixed(1);
  salvarProgresso();
  if (pontos >= 300) {
    alert("Você pode comprar um upgrade!");
  }
}

// Upgrade
function upgrade() {
  if (pontos >= 300) {
    pontos -= 300;
    multiplicador += 0.3;
    alert("Upgrade comprado! Novo multiplicador: " + multiplicador.toFixed(1) + "x");
    document.getElementById("pontos").innerText = pontos.toFixed(1);
    salvarProgresso();
  } else {
    alert("Você precisa de 300 pontos para comprar o upgrade.");
  }
}

// Salvar progresso
function salvarProgresso() {
  localStorage.setItem("pontos", pontos);
  localStorage.setItem("multiplicador", multiplicador);
}

// Carregar progresso
function carregarProgresso() {
  if (localStorage.getItem("pontos")) {
    pontos = parseFloat(localStorage.getItem("pontos"));
    multiplicador = parseFloat(localStorage.getItem("multiplicador"));
    document.getElementById("pontos").innerText = pontos.toFixed(1);
  }
}

// Auto-login se já tiver usuário
window.onload = () => {
  if (localStorage.getItem("user")) {
    document.getElementById("loginScreen").style.display = "none";
    document.getElementById("mainScreen").style.display = "block";
    document.getElementById("userDisplay").innerText = localStorage.getItem("user");
    carregarProgresso();
  }
};