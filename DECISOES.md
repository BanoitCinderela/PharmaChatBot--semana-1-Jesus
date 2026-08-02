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


# Parte C - Decisão

## Cenário 1

Pode dar errado pro time tratar tudo com urgência quando cai nessa classificação, por conta que nem todos os clientes que mandam a mensagem de urgente realmente estão com um problema que precisa ser resolvido com tanta prioridade, as vezes o cliente coloca uma palavra chamativa apenas para ser atendido mais rápido e não por conta da necessidade.

E ainda assim dentro dos próprios casos de urgência, tem diferentes níveis de gravidade, alguém que está correndo um risco sério de saúde e pede um remédio que não chega tem um nível "x que seria maior" de gravidade.
Outra pessoa que pede um remédio que vai precisar no final de semana, mas nesse momento não corre riscos tem um caso "y que seria menor" de gravidade.

O programa em si não conseguiria diferenciar oque verdadeiramente é uma urgência e oque não é, já que ele não faz uma análise, ele coloca de acordo com a classificação de prioridade préviamente posta, acredito que depois dele catalogar a lista de prioridade de acordo com as palavras, deveria ter uma conferência das filas de prioridade para ver se realmente esse caso deveria se encaixar ali, caso necessário que ele mudasse a prioridade, além de conseguir categorizar os níveis de prioridade dentro das próprias filas.


## Cenário 2

É um problema para o cliente que está procurando um produto não ter a resposta do preço dele por ser categorizado por outro.

Para o negócio da farmácia, acredito que possa ser algo que diminui o fluxo de vendas, se for categorizado como outro e talvez deicxado de lado momentaneamente pelos atendentes que não verificariam com tanta pressa, nesse caso específico de venda de produtos, uma categoria "Venda" talvez fosse bom.
A ideia de "Dúvidas" é um bom nome, mas "Venda" sugere mais prontidão e movimentação de produtos, ela poderia abordar palavras como " Valor, preço, preco, custa, quanto".

Como a maior parte das mensagens que uma farmácia recebe é justamente clientes querendo saber sobre o preço (afinal a função dela é vender produtos), o cliente pode estar com uma necessidade de um remédio e a demora fazer ele comprar em outro lugar, isso seria ruim para a farmácia, além de trazer uma experiência desagradavel para o cliente.

## Cenário 3

Não passaria direto pelas frases exemplo da tabela, seria muito difícil, além do que as mensagens não se limitam apenas a frases, podem vir como textos, oque extrapolaria o tamanho da frase exemplo.

Se as palavras da frase de comparação estivessem escritas exatamente como estão os exemplos da tabela existe a possibilidade dela talvez ser identificada e categorizada, mas o mais comum de se ver é erro de ortografia, ou o cliente que escreve com pressa, tudo junto, faltando letra, letras trocadas e afins, isso daria um erro na comparação, não daria certo na prática.

Além do que verificar com mais de 20 ifs aumentaria muito a complexidade do programa, demoria mais tempo de execução, seria ineficiênte se comparado a um modelo mais suscinto, direto e de complexidade menor que rodaria mais rápido.
