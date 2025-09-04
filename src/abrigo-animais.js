class AbrigoAnimais {
  constructor() {
    this.animais = {
      Rex: { tipo: "cão", brinquedos: ["RATO", "BOLA"] },
      Mimi: { tipo: "gato", brinquedos: ["BOLA", "LASER"] },
      Fofo: { tipo: "gato", brinquedos: ["BOLA", "RATO", "LASER"] },
      Zero: { tipo: "gato", brinquedos: ["RATO", "BOLA"] },
      Bola: { tipo: "cão", brinquedos: ["CAIXA", "NOVELO"] },
      Bebe: { tipo: "cão", brinquedos: ["LASER", "RATO", "BOLA"] },
      Loco: { tipo: "jabuti", brinquedos: ["SKATE", "RATO"] },
    };

    this.brinquedosValidos = [
      "RATO",
      "BOLA",
      "LASER",
      "CAIXA",
      "NOVELO",
      "SKATE",
    ];
  }

  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {
    try {
      const validacao = this.validarEntradas(
        brinquedosPessoa1,
        brinquedosPessoa2,
        ordemAnimais,
      );
      if (validacao.erro) {
        return validacao;
      }

      const pessoa1 = brinquedosPessoa1.split(",");
      const pessoa2 = brinquedosPessoa2.split(",");
      const animaisOrdem = ordemAnimais.split(",");

      const resultado = [];
      const adocoesPessoa1 = [];
      const adocoesPessoa2 = [];

      for (const nomeAnimal of animaisOrdem) {
        const animal = this.animais[nomeAnimal];

        const pessoa1PodeAdotar = this.podeAdotar(
          pessoa1,
          animal,
          nomeAnimal,
          adocoesPessoa1,
          adocoesPessoa2,
        );
        const pessoa2PodeAdotar = this.podeAdotar(
          pessoa2,
          animal,
          nomeAnimal,
          adocoesPessoa2,
          adocoesPessoa1,
        );

        let adotante = "abrigo";

        const pessoa1TemEspaco = adocoesPessoa1.length < 3;
        const pessoa2TemEspaco = adocoesPessoa2.length < 3;

        if (
          pessoa1PodeAdotar &&
          pessoa2PodeAdotar &&
          pessoa1TemEspaco &&
          pessoa2TemEspaco
        ) {
          adotante = "abrigo";
        } else if (pessoa1PodeAdotar && pessoa1TemEspaco) {
          adotante = "pessoa 1";
          adocoesPessoa1.push(nomeAnimal);
        } else if (pessoa2PodeAdotar && pessoa2TemEspaco) {
          adotante = "pessoa 2";
          adocoesPessoa2.push(nomeAnimal);
        }

        resultado.push({ nome: nomeAnimal, adotante });
      }

      resultado.sort((a, b) => a.nome.localeCompare(b.nome));
      const lista = resultado.map((item) => `${item.nome} - ${item.adotante}`);

      return { lista };
    } catch (error) {
      return { erro: "Erro interno" };
    }
  }

  validarEntradas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {
    const animaisOrdem = ordemAnimais.split(",");
    const animaisUnicos = new Set(animaisOrdem);

    if (animaisUnicos.size !== animaisOrdem.length) {
      return { erro: "Animal inválido" };
    }

    for (const animal of animaisOrdem) {
      if (!this.animais[animal]) {
        return { erro: "Animal inválido" };
      }
    }

    const brinquedos1 = brinquedosPessoa1.split(",");
    const brinquedos1Unicos = new Set(brinquedos1);

    if (brinquedos1Unicos.size !== brinquedos1.length) {
      return { erro: "Brinquedo inválido" };
    }

    for (const brinquedo of brinquedos1) {
      if (!this.brinquedosValidos.includes(brinquedo)) {
        return { erro: "Brinquedo inválido" };
      }
    }

    const brinquedos2 = brinquedosPessoa2.split(",");
    const brinquedos2Unicos = new Set(brinquedos2);

    if (brinquedos2Unicos.size !== brinquedos2.length) {
      return { erro: "Brinquedo inválido" };
    }

    for (const brinquedo of brinquedos2) {
      if (!this.brinquedosValidos.includes(brinquedo)) {
        return { erro: "Brinquedo inválido" };
      }
    }

    return { sucesso: true };
  }

  podeAdotar(
    brinquedosPessoa,
    animal,
    nomeAnimal,
    adocoesEssaPessoa,
    adocoesOutraPessoa,
  ) {
    if (animal.tipo === "gato") {
      for (const brinquedoAnimal of animal.brinquedos) {
        if (!brinquedosPessoa.includes(brinquedoAnimal)) {
          return false;
        }
      }
      return this.temBrinquedosNaOrdem(brinquedosPessoa, animal.brinquedos);
    }

    if (nomeAnimal === "Loco") {
      const temCompanhia = adocoesEssaPessoa.length > 0;
      if (temCompanhia) {
        // Apenas verifica se tem todos os brinquedos, sem se importar com a ordem
        for (const brinquedoAnimal of animal.brinquedos) {
          if (!brinquedosPessoa.includes(brinquedoAnimal)) {
            return false;
          }
        }
        return true;
      }
    }

    return this.temBrinquedosNaOrdem(brinquedosPessoa, animal.brinquedos);
  }

  temBrinquedosNaOrdem(brinquedosPessoa, brinquedosAnimal) {
    let indicePessoa = 0;

    for (const brinquedoAnimal of brinquedosAnimal) {
      let encontrado = false;

      for (let i = indicePessoa; i < brinquedosPessoa.length; i++) {
        if (brinquedosPessoa[i] === brinquedoAnimal) {
          indicePessoa = i + 1;
          encontrado = true;
          break;
        }
      }

      if (!encontrado) {
        return false;
      }
    }

    return true;
  }
}

export { AbrigoAnimais as AbrigoAnimais };
