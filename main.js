{
  const numero = "5537998350662";
  const campoNome = document.getElementById("nome-convite");
  const nomeEscrito = document.getElementById("nome-escrito");
  const botoesEstilo = document.querySelectorAll(".estilos button");
  const enviarEstilo = document.getElementById("enviar-estilo");
  let estiloEscolhido = "Clássico";

  const linkWhatsapp = (mensagem) =>
    `https://wa.me/${numero}?text=${encodeURIComponent(mensagem)}`;

  for (const link of document.querySelectorAll("a.whatsapp")) {
    link.href = linkWhatsapp(
      "Olá, Nádia! Gostaria de um orçamento de caligrafia para convites.",
    );
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  }

  const atualizarEnvio = () => {
    const nome = campoNome.value.trim();
    const trecho = nome ? ` com o nome "${nome}"` : "";
    enviarEstilo.href = linkWhatsapp(
      `Olá, Nádia! Gostaria de um orçamento de convite${trecho} no estilo ${estiloEscolhido}.`,
    );
  };

  campoNome.addEventListener("input", () => {
    nomeEscrito.textContent = campoNome.value.trim() || "Seu nome aqui";
    atualizarEnvio();
  });

  for (const botao of botoesEstilo) {
    botao.addEventListener("click", () => {
      for (const outro of botoesEstilo) {
        outro.setAttribute("aria-checked", String(outro === botao));
      }
      nomeEscrito.className = `nome-escrito ${botao.dataset.estilo}`;
      estiloEscolhido = botao.textContent.trim();
      atualizarEnvio();
    });
  }

  atualizarEnvio();
}
