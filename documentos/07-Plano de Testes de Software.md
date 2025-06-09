# Plano de Testes de Software

Pré-requisitos: Especificação do Projeto, Projeto de Interface

Os requisitos para realização dos testes de software são:

Site publicado na internet;

Navegador da internet: Chrome, Firefox ou Edge.

Os testes funcionais a serem realizados na aplicação são descritos a seguir.

### Casos de teste todos usuários
| Caso de teste | Requisitos associados | Objetivo do teste | Passos | Critérios de êxito | Responsável |
|--------------|--------------------------|-----------------|--------|--------------------|-------------|
| CT-01: Validar o cadastro de usuários por categoria | RF-01: A aplicação deve permitir o cadastro de usuários em diferentes categorias, sendo necessário fornecer informações obrigatórias, como CPF ou CNPJ, garantindo a identificação adequada dos usuários. | Certificar que o sistema realiza o cadastro conforme a categoria escolhida e exige os dados obrigatórios de forma adequada. | Abrir o navegador; Acessar o endereço da aplicação; Visualizar a tela inicial; Clicar na opção “Minha conta” no menu principal; Selecionar a categoria de cadastro (ex: Doador - Pessoa Física); Preencher os campos obrigatórios do formulário, incluindo CPF ou CNPJ conforme o tipo de usuário; Confirmar o envio clicando em “Cadastrar”. | O sistema deve validar corretamente os dados inseridos com base na categoria selecionada: Caso as informações estejam corretas, o sistema deve exibir a mensagem: “Cadastro realizado com sucesso” e redirecionar o usuário para página de login; Se os dados obrigatórios não forem preenchidos ou estiverem em formato inválido, o sistema deve impedir a finalização do cadastro e exibir mensagens de erro adequadas. | x |
| CT-02: Validar login de usuários | RF-02: A aplicação deve permitir aos usuários fazerem o login em suas contas. | Verificar se o sistema permite o acesso de usuários com credenciais válidas. | Abrir o navegador; Acessar o endereço da aplicação; Visualizar a tela inicial; Clicar em “Minha conta” no menu principal; Informar e-mail e senha cadastrados; Clicar em “Login”; | Se as credenciais forem válidas, o sistema deve autenticar o usuário e redirecionar para o ambiente logado, exibindo a mensagem: “Login realizado com sucesso”; Se os dados estiverem incorretos, o sistema deve impedir o acesso e apresentar uma mensagem de erro adequada. | x |
| CT-03: Realizar depoimento sobre a experiência | RF-12: A aplicação deve possuir a possibilidade de feedback para avaliar as etapas do processo por todas as partes envolvidas. | Verificar se o usuário pode registrar um depoimento sobre sua experiência na plataforma. | Logar no sistema; Acessar “Minha conta”; Clicar em “Realizar depoimento”; Escrever o depoimento digitando o nome e o texto desejado; Clicar em “Enviar”. | O sistema deve salvar o depoimento com vínculo ao perfil do usuário; O depoimento deve ser exibido publicamente na página inicial. | x |
| CT-04: Solicitar exclusão de conta | RNF-05: A aplicação deve estar em conformidade com a LGPD (Lei Geral de Proteção de Dados), garantindo a privacidade e o tratamento seguro das informações dos usuários. | Verificar se o usuário consegue solicitar a exclusão da sua conta. | Logar na conta; Acessar “Minha conta”; Clicar em “Solicitar exclusão de conta”; Confirmar a solicitação. | O sistema deve registrar a solicitação; A conta deve ser alterada para ativo: false; O usuário deve ser notificado com uma mensagem na tela. | x |
| CT-05: Entrar em contato com a equipe da plataforma | RF-12: A aplicação deve possuir a possibilidade de feedback para avaliar as etapas do processo por todas as partes envolvidas. | Verificar se o usuário consegue enviar uma mensagem de contato à equipe da plataforma. | Acessar o sistema (logado ou não); Ir até a seção “Contato”; Preencher nome, e-mail e mensagem; Clicar em “Enviar”. | A mensagem deve ser enviada com sucesso e o sistema deve exibir uma confirmação; A mensagem deve ser armazenada no localStorage. | x |
| CT-06: Utilizar filtros para buscar doações | RF-11: A aplicação deve fornecer ao donatário uma ferramenta de busca com filtros para melhorar a procura por tipos de alimentos e localidades. | Verificar se o sistema permite ao donatário utilizar filtros de busca para localizar doações específicas. | Logar como donatário; Acessar a seção de “Doações Disponíveis”; Informar critérios de busca, como: Categoria de alimento, Cidade, Data de validade, Nome; Clicar em “Filtrar”. | O sistema deve retornar apenas as doações que atendem aos filtros definidos; Os filtros devem ser limpos ou alterados a qualquer momento. | x |

### Casos de teste do perfil Doador
| Caso de teste | Requisitos associados | Objetivo do teste | Passos | Critérios de êxito | Responsável |
|--------------|--------------------------|-----------------|--------|--------------------|-------------|
CT-1: Permitir que os usuários de perfil doador cadastrem doações e as visualizem|RF-03: A aplicação deve permitir a criação de um post para a doação de alimentos, onde os doadores possam fornecer informações detalhadas, como: tipo de alimento, data de validade, quantidade e local de retirada dos alimentos;
RF-04: A aplicação deve oferecer uma visualização dos posts de doação disponíveis.|Verificar se é possível cadastrar doações na plataforma e mostrá-las aos respectivos doadores juntamente das opções de interação de cada uma delas|1) Acessar o navegador;
2) Informar o endereço do site;
3) Visualizar a página de início;
4) Clicar em “Minha conta” para preencher as credenciais de login de uma conta de doador;
5) Visualizar a tela de doador com as opções de gerenciamento de conta;
6) Clicar em “Cadastrar doação” para ser encaminhado à tela de cadastro;
7) Preencher todas as informações necessárias sobre a doação a ser inserida;
8) Dar ok no alerta que confirma a criação da doação;
9) Visualizar a doação inserida na tela de doações cadastradas, as opções de interação com ela e conferir se estão clicáveis.|Deve ser possível coletar as informações de uma doação, fornecidas por um usuário de perfil doador, e armazená-las no local storage. A confirmação dessa coleta deve ser dada através de um alerta;
Em seguida, o usuário deve ser encaminhado para a tela de doações cadastradas, visualizando todas as doações que inseriu, o status de cada uma delas e suas respectivas opções de interação.| Fulano |
CT-2: Permitir que os usuários de perfil doador possam revisar, corrigir e disponibilizar as doações que cadastraram na plataforma|RF-04: A aplicação deve oferecer uma visualização dos posts de doação disponíveis|Verificar se é possível reler as informações inseridas no cadastro de uma doação, editá-las em caso de erro e torná-las visíveis aos donatários da aplicação|1) Acessar o navegador;
2) Informar o endereço do site;
3) Visualizar a página de início;
4) Clicar em “Minha conta” para preencher as credenciais de login de uma conta de doador;
5) Visualizar a tela de doador com as opções de gerenciamento de conta;
6) Clicar em “Doações Cadastradas” para ser encaminhado à tela das doações inseridas;
7) Clicar em “Disponibilizar doação”;
8) Visualizar e preencher ou não os campos do modal exibido para alterar algum dado necessário.|Deve ser possível visualizar todos os dados inseridos no ato do cadastro da doação;
Deve ser possível alterar qualquer campo desejado, se necessário, substituindo a informação anteriormente armazenada no local storage pelo novo dado inserido;
Deve ser possível disponibilizar a doação cadastrada para os donatários, atualizando seu status na tela de doações cadastradas. A confirmação dessa disponibilização deve ser dada através de um alerta.| Fulano|
CT-3: Permitir que os usuários de perfil doador possam excluir uma doação cadastrada que já não é mais possível doar|

*Funcionalidades para o perfil Voluntário*

| Caso de teste | Requisitos associados | Objetivo do teste | Passos | Critérios de êxito | Responsável |
|--------------|--------------------------|-----------------|--------|--------------------|-------------|
| CT-01: Verificar o cadastro de voluntário | RF-001: A aplicação deve permitir ocadastro de usuários em diferentes categorias, sendo necessário fornecer informações obrigatórias, como CPF ou CNPJ, garantindo a identificação adequada dos usuários. | Verificar se o cadastro está sendo realizado corretamente |Acessar o navegador. Informar o endereço do site. Visualizar a página Home. Clicar em "Acessar conta", no Menu. Clicar em "Voluntário" no painel de cadastro  Preencher o formulário e clicar em “Cadastrar”. | Deve ocorrer uma validação das informações fornecidas pelo usuário, e ao clicar em "Cadastrar", deve aparecer a mensagem "Cadastro realizado com sucesso! Realize o login". | Fulano |
| CT-02: Verificar a exibição das doações que precisam de transporte | RF-007: A aplicação deve permitir que o voluntário visualize uma lista de doações que foram confirmadas. | Verificar se as doações as quais foram solicitadas o intermedio do voluntário estão sendo exibidas corretamente na pagina "Doações para transporte"| Acessar o navegador. Informar o endereço do site. Visualizar a página Home. Clicar em "Acessar conta", no Menu. Realizar o login. Clicar em "Voluntario" ou "Entregas no menu". Clicar em "Doações para Transporte". Verificar se as doações que precisam de transportes estão sendo exibidas. |
Deve ser exibido um painel contendo as informações referentes as doações as quais foram solicitadas intermedio do voluntário.| Fulano |
| CT-03: Verificar a confirmação feita pelo voluntário | RF-008: A aplicação deve permitir que o voluntário confirme a finalização da entrega. | Verificar a possibilidade do voluntário confirmar que a entrega foi realizadas na tela de "Entregas pendentes" | Acessar o navegador. Informar o endereço do site. Visualizar a página Home. Clicar em "Acessar conta", no Menu. Realizar o login. Clicar em "Voluntario" ou "Entregas no menu". Clicar em "Entregas pendentes". Verificar a possibilidade de clicar no botão confirmar | O status da doação exibida no painel deve ser atualizado para "Aguardando demais confirmações". | Fulano |
 
> **Links Úteis**:
> - [IBM - Criação e Geração de Planos de Teste](https://www.ibm.com/developerworks/br/local/rational/criacao_geracao_planos_testes_software/index.html)
> -  [Teste de Software: Conceitos e tipos de testes](https://blog.onedaytesting.com.br/teste-de-software/)
> - [Criação e Geração de Planos de Teste de Software](https://www.ibm.com/developerworks/br/local/rational/criacao_geracao_planos_testes_software/index.html)
> - [Ferramentas de Test para Java Script](https://geekflare.com/javascript-unit-testing/)
> - [UX Tools](https://uxdesign.cc/ux-user-research-and-user-testing-tools-2d339d379dc7)
