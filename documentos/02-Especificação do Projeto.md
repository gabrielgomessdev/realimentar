# Especificação do Projeto

## Perfis de Usuários

<table>
<tbody>
<tr align=center>
<th colspan="2">Doador</th>
</tr>
<tr>
<td width="150px"><b>Descrição</b></td>
<td width="600px">Comércios, produtores e indivíduos dispostos a doarem excedentes alimentares</td>
</tr>
<tr>
<td><b>Necessidades</b></td>
<td>1. Processo simples e rápido para cadastrar doações, com informações claras sobre quem pode receber os alimentos e como será feita a entrega; <br> 2. Sistema que facilite a comunicação com os donatários; <br> 3. Relatórios sobre o impacto das doações, especialmente para empresas que desejam divulgar suas ações sociais; <br> 4. Garantia de que os alimentos doados serão destinados corretamente, evitando desperdícios.</td>
</tr>
</tbody>
</table>

<table>
<tbody>
<tr align=center>
<th colspan="2">Donatário</th>
</tr>
<tr>
<td width="150px"><b>Descrição</b></td>
<td width="600px">Indivíduos e instituições que necessitam de doações alimentares</td>
</tr>
<tr>
<td><b>Necessidades</b></td>
<td>1. Um sistema intuitivo para visualizar doações disponíveis e solicitar os alimentos necessários; <br> 2. Comunicação ágil com doadores e voluntários para organizar a logística da retirada ou entrega; <br> 3. Possibilidade de filtrar doações por tipo de alimento, validade e quantidade; <br> 4. Históricos que auxiliem no gerenciamento das doações recebidas ao longo do tempo.</td>
</tr>
</tbody>
</table>

<table>
<tbody>
<tr align=center>
<th colspan="2">Voluntário</th>
</tr>
<tr>
<td width="150px"><b>Descrição</b></td>
<td width="600px">Indivíduos e/ou instituições voluntárias para realizar o processo logístico das doações</td>
</tr>
<tr>
<td><b>Necessidades</b></td>
<td>1. Visualizar informações detalhadas sobre a localização das doações e prazos para retirada, além de informações para a entrega; <br> 2. Confirmar a entrega da doação.</td>
</tr>
</tbody>
</table>


## Histórias de Usuários

|EU COMO... `QUEM`   | QUERO/PRECISO ... `O QUE` |PARA ... `PORQUE`                 |
|--------------------|---------------------------|----------------------------------|
|Doador| Cadastrar os alimentos disponíveis para doação informando tipo, quantidade e data de validade | Serem resgatados antes do vencimento|
|Doador|Definir locais específicos para retirada dos alimentos|Garantir uma melhor organização e evitar transtornos na logística|
|Doador|Receber feedback dos donatários quanto às doações realizadas|Entender se os alimentos estão sendo devidamente aproveitados e em boas condições, além da possibilidade de melhorias no processo|
|Doador|Gerar relatórios periódicos sobre as doações realizadas e seu impacto| Para acompanhamento e divulgação de suas doações|
|Doador|Confirmar doação para donatário que a solicitar|Para garantir que a doação será realizada|
|Donatário|Visualizar uma lista de doações disponíveis|Coletar itens que seriam descartados em boas condições e reduzir o desperdício|
|Donatário|Realizar solicitação para recebimento de doações|Garantir a reserva das doações|
|Donatário|Gerar relatórios periódicos sobre as doações recebidas|Para acompanhar e auxiliar na organização das doações recebidas|
|Donatário|Fazer pesquisas de doações disponíveis com a possibilidade de filtrar os alimentos desejados e localidades próximas|Otimizar a busca de doações|
|Voluntário|Visualizar lista de doações que precisam ser transportadas|Para voluntariar e ajudar na logística, otimizando tempo e eliminando custos de deslocamento|
|Voluntário|Confirmar a finalização da entrega das doações|Garantir que os alimentos foram recebidos corretamente|
|Voluntário|Visualizar as informações de retirada e entrega|Para realizar o processo logístico de forma efetiva|


## Requisitos do Projeto

### Requisitos Funcionais

|ID    | Descrição                | Prioridade |
|-------|---------------------------------|----|
| RF-01 | A aplicação deve permitir ocadastro de usuários em diferentes categorias, sendo necessário fornecer informações obrigatórias, como CPF ou CNPJ, garantindo a identificação adequada dos usuários. | ALTA   | 
| RF-02 | A aplicação deve permitir aos usuários fazerem o login em suas contas.  | ALTA  |
| RF-03 | A aplicação deve permitir a criação de um post para a doação de alimentos, onde os doadores possam fornecer informações detalhadas, como: tipo de alimento, data de validade, quantidade e local de retirada dos alimentos. | ALTA  |
| RF-04 | A aplicação deve oferecer uma visualização dos posts de doação disponíveis.  | ALTA  |
| RF-05 | A aplicação deve permitir que o donatário faça a solicitação de uma doação com base nos posts disponíveis por meio de um botão “Solicitar doação”, recebendo o status de “solicitação enviada” a fim de reservar aquele alimento.  | ALTA  |
| RF-06 | A aplicação deve permitir que o doador confirme a solicitação de um donatário, por meio de um botão “Confirmar solicitação”, recebendo o status de “doação confirmada” destinando-a para o donatário solicitante.  | ALTA  |
| RF-07 | A aplicação deve exibir uma lista de doações que possuam os status de “doação confirmada”, para transporte destes alimentos.  | ALTA  |
| RF-08 | A aplicação deve permitir que o voluntário confirme a conclusão da entrega por meio de um botão “Concluir entrega”, recebendo o status de “doação concluída”.  | BAIXA  |
| RF-09 | A aplicação deve gerar um histórico referente as doações com status de “doação concluída”, a fim de possibilitar a criação de relatórios externos.  | MÉDIA  |
| RF-10 | A aplicação deve fornecer dados de contato e/ou local de encontro do donatário para o voluntário.  | MÉDIA  |
| RF-11 | A aplicação deve fornecer ao donatário uma ferramenta de busca com filtros para melhorar a procura por tipos de alimentos e localidades.| MÉDIA  |
| RF-12 | A aplicação deve possuir a possibilidade de feedback por parte dos donatários em relação a doação recebida.  | MÉDIA  |

**Prioridade: Alta / Média / Baixa. 

### Requisitos não Funcionais

[Utilize o modelo de tabela abaixo para apresentar os requisitos não-funcionais]

|ID      | Descrição               |Prioridade |
|--------|-------------------------|----|
| RNF-01 |A aplicação deve ser publicada em um ambiente acessível público na Internet. |  ALTA   | 
| RNF-02 |A aplicação deve ser responsiva, garantindo uma experiência de navegação fluida e intuitiva em diferentes dispositivos, como smartphones, tablets e computadores |ALTA | 
| RNF-03 | A interface deve seguir princípios de acessibilidade, oferecendo um bom nível de contraste entre os elementos da tela para facilitar a leitura e o uso por pessoas com deficiência visual.| MÉDIA |
| RNF-04 |O tempo de carregamento das páginas deve ser otimizado, três segundos, proporcionando uma experiência rápida e eficiente para o usuário.  | MÉDIA |
| RNF-05 |A aplicação deve estar em conformidade com a LGPD (Lei Geral de Proteção de Dados), garantindo a privacidade e o 
tratamento seguro das informações dos usuários. |  ALTA   | 
| RNF-06 |O design da aplicação deve ser intuitivo e de fácil navegação,permitindo que os usuários utilizem todas as funcionalidades sem dificuldades, independentemente do nível de familiaridade com tecnologia. |  ALTA   | 

**Prioridade: Alta / Média / Baixa. 

