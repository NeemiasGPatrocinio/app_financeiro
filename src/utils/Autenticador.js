// Faz login no backend
export async function login(email, senha) {
  try {
    const res = await fetch("http://localhost:3001/api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, senha }),
    });

    if (!res.ok) {
      let erroMsg = "Credenciais inválidas";
      try {
        const data = await res.json();
        if (data.error) erroMsg = data.error;
      } catch {
        // resposta não tinha JSON
      }
      return { ok: false, erro: erroMsg };
    }

    const usuario = await res.json();
    setUsuarioLogado(usuario);
    return { ok: true, usuario };
  } catch (error) {
    console.error("Erro de conexão:", error);
    return { ok: false, erro: "Não foi possível conectar ao servidor." };
  }
}

// Cadastra usuário no backend
export async function cadastrarUsuario(novo) {
  try {
    const res = await fetch("http://localhost:3001/api/usuarios", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(novo),
    });

    if (!res.ok) {
      let erroMsg = "Erro ao cadastrar usuário.";
      try {
        const data = await res.json();
        if (data.error) erroMsg = data.error;
      } catch {
        // resposta não tinha JSON
      }
      return { ok: false, erro: erroMsg };
    }

    const usuario = await res.json();
    return { ok: true, usuario };
  } catch (error) {
    console.error("Erro de conexão:", error);
    return { ok: false, erro: "Não foi possível conectar ao servidor." };
  }
}

// Define usuário logado (mantém no localStorage)
export function setUsuarioLogado(usuario) {
  localStorage.setItem("usuarioLogado", JSON.stringify(usuario));
}

// Pega usuário logado
export function getUsuarioLogado() {
  const raw = localStorage.getItem("usuarioLogado");
  try {
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

// Faz logout
export function logout() {
  localStorage.removeItem("usuarioLogado");
}
