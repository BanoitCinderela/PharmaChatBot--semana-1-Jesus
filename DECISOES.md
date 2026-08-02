# Parte T — Conceitos

## T1

Não, ele não compila, da erro.
É como se eu estivesse colocando um "int" em C, ele entende como o tipo da variável, e variaveis inteiras
guardam apenas número inteiros, "cinco" já seria considerado uma string.
Aí não tem uma especificação do tipo, então pelo que eu entendi ele considera o tipo como o valor atribuído, como o valor atribuído primeiro foi um "número" ele entende que o tipo da variável é número e impede de adicionar a string.

No JavaScript puro ele compilaria na verdade (como se fosse um "void", aceita qualquer coisa), por causa que o JavaScript não salva especificamente pelos tipos das variáveis, então ele guardaria a informação, mas caso eu precise fazer alguma alteração posteriormente isso me daria uma dor de cabeça, por causa que se é um número e eu precisasse fazer algo como quantidade sendo 5 e utilizar quantidade * 3 eu teria 15, agora se eu tenho quantidade sendo "cinco * 3" ele me retorna um não número (em JavaScript isso não dá tecnicamente um erro), mas pode ser um não número silencioso que vai ficar guardado eternamente e lá na frente vai ser muito difícil identificar a causa.

## T2

Então, a ordem de classificação importa para saber o nível de prioridade daquele atendimento em específico, oque precisa ser feito primeiro e como a prioridade deve ser recebida, uma caso urgente  (um problema que está acontecendo nesse momento) merece mais prioridade do que uma mensagem "outro" (agradecimentos a cerca de uma atendimento que já aconteceu).
Uma frase que eu posso tomar como base que teria efeito caso a ordem de avaliação fosse alterada seria a frase "Olá, o meu chatbot está com problemas, preciso de ajuda urgente", se a ordem de verificação fosse invertida (saudação checada antes de urgente) a mensagem seria classificada como 'saudacao', perdendo a prioridade de urgência que deveria ter.
Enquanto o cliente está passando por uma dificuldade real o chat iria classificar como uma simples saudação, o cliente ia ficar esperando uma solução (que chegaria atrasada, talvez nem fosse mais necessária) e o chatbot seria considerado ineficiente.
Não por causa de um erro do chat em si, mas um erro da lógica de classificação e prioridades, a forma como a frase chegou para o sistema.

## T3

Se você deixar ele como "number" você coloca uma tipagem para a variável, basicamente como colocar ela como um "int", ela só aceita essa informação e trabalha apenas com essa base, ela daria erro de compilação caso alguém tentasse armazenar uma string.
Deixar sem tipo ou deixar como "any" é basicamente a mesma coisa, só que deixar sem tipo é uma declaração implícita, é como se fosse um *void, ele aceita qualquer coisa não vai ficar reclamando muito, mas é a mesma lógica da T1, pode gerar um não número que só Deus vai saber que existe e depois pode dar problema la na frente.
Por causa disso que é preferível guardar informações com tipos específicos, como esse "number", caso haja a tentativa de contraria o tipo da variável o código já da erro de compilação ou alega que tem alguma coisa errada, fica melhor de identificar e corrigir.