document.getElementById("errousuario").style.fontSize = "10px"
document.getElementById("errousuario").style.color = "red"
document.getElementById("errousuario").style.display = "flex"
document.getElementById("errosenha").style.fontSize = "10px"
document.getElementById("errosenha").style.color = "red"
document.getElementById("errosenha").style.display = "flex"


const usuariosCadastrados = [
  { usuario: "vinicius_santos", senha: "Silva@1010" },
  { usuario: "ana_silva", senha: "Ana@silva" },
  { usuario: "teste_teste", senha: "Teste@1234"}];

    const inputUsuario = document.getElementById("usuario")
    const inputSenha = document.getElementById("senha")
    const botaoLogin = document.querySelector(".bntlogar")
    const erroUsuario = document.getElementById("errousuario")
    const erroSenha = document.getElementById("errosenha")
    

    document.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        botaoLogin.click();
    }
    });

    botaoLogin.addEventListener("click",function(){
        const usuario = inputUsuario.value
        erroUsuario.textContent = "";
        let mensagemErroUsuario = "";
    if (usuario === "") {
        mensagemErroUsuario +="O nome de usuário não pode estar vazio.\n";}
        
    if (!usuario.includes("_")) {
        mensagemErroUsuario +="O nome de usuário deve conter um underline (_).\n";}
        
    if (usuario.length < 5) {
        mensagemErroUsuario +="O nome de usuário deve ter pelo menos 5 caracteres.\n";}

    if (mensagemErroUsuario !== "") {
            erroUsuario.innerHTML = mensagemErroUsuario.replace(/\n/g, "<br>");}
    
        const senha = inputSenha.value
        erroSenha.textContent = "";
        let mensagemErroSenha = "";

    if (senha === "") {
        mensagemErroSenha += "A senha não pode estar vazia.\n";}
    
    if (!/[A-Z]/.test(senha)) {
        mensagemErroSenha += "A senha deve conter pelo menos uma letra maiúscula.\n";}
    
    if (!/\d/.test(senha)) {
        mensagemErroSenha += "A senha deve conter pelo menos um número.\n";}
    
    if (!/[^A-Za-z0-9]/.test(senha)) {
        mensagemErroSenha += "A senha deve conter pelo menos um símbolo especial.\n";}
    
    if (mensagemErroSenha !== "") {
            erroSenha.innerHTML = mensagemErroSenha.replace(/\n/g, "<br>");}

    if (mensagemErroUsuario === "" && mensagemErroSenha === "") {
        const usuarioValido = usuariosCadastrados.find(function(item) {
    return item.usuario === usuario && item.senha === senha;
  });

  if (usuarioValido) {
    window.location.href = "../HOME/index.html";
  } else {
    erroSenha.innerHTML = "Usuário ou senha incorretos.";
  }
}
        
})

    