function carregar() { // Define a função "carregar"
    var data = new Date() // Cria um objeto "Date" para obter a data e hora atuais
    var hora = data.getHours() // Obtém a hora automaticamente da maquina
    //var hora = 12 // Teste com hora manual
    //var minutos = data.getMinutes() // Obtém os minutos automaticamente da maquina
    var msg = document.getElementById("msg") // Obtém o elemento HTML com o ID "msg" e armazena em uma variável
    var img = document.getElementById("imagem") // Puxa o elemento com o ID "imagem" para dentro da variavel img
    msg.innerHTML = "Agora são " + hora + " horas"// Define o conteúdo HTML do elemento "msg" para mostrar a hora atual
    if (hora >= 5 && hora < 12) { 
        //manha
        img.src = "imagens/morning_circle.png" // Coloca a imagem de manha no elemento "imagem" usando a propriedade "src"
        msg.innerHTML += "<p><strong>Bom dia!</strong></p>" // Adiciona a mensagem de "Bom dia!" ao conteúdo HTML do elemento "msg"
        document.body.style.background = "linear-gradient(to bottom, #f7c56d, #a48145, black)"
    }
    else if (hora >= 12 && hora < 18) {
        //tarde
        img.src = "imagens/afternoon_circle.png" // Troca a imagem para a de tarde
        msg.innerHTML += "<p><strong>Boa Tarde</strong></p>" // Adiciona a mensagem
        document.body.style.background = "linear-gradient(to bottom, #d4e3ea, #81a0ae, black)" // Muda a cor de fundo para um degrade com dois tons de azul e preto embaixo
    }
    else {
        //noite
        img.src = "imagens/night_circle.png" // Troca para a imagem de noite
        msg.innerHTML += "<p><strong>Boa Noite</strong></p>" // Adiciona a mensagem
        document.body.style.background = "linear-gradient(to bottom, #50524f, #454a42, black)" // Muda a cor de fundo para um degrade com dois tons de cinza e preto embaixo

    }

    }
