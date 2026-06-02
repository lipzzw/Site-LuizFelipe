function enviarWhats() {

    let nome = document.getElementById("nome").value;
    let mensagem = document.getElementById("mensagem").value;

    let texto =
    "Nome: " + nome +
    "%0A" +
    "Mensagem: " + mensagem;

    let numero = "5581992782986";

    window.open(
        "https://wa.me/" +
        numero +
        "?text=" +
        texto
    );
}