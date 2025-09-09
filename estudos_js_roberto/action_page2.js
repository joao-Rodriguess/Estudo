function verificacaoSenha() {
    var senha = document.getElementById("password").value;
    var confirmarSenha = document.getElementById("confirm_password").value;
    if (senha !== confirmarSenha) {
        alert("As senhas não coincidem.");
        return false;
    }else{
        alert("Senha confirmada com sucesso!");
    }
    return true;
}
document.getElementById("myForm").onsubmit = verificacaoSenha;
