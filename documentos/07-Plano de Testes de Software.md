# Plano de Testes de Software

Pré-requisitos: Especificação do Projeto, Projeto de Interface

Os requisitos para realização dos testes de software são:

Site publicado na internet;

Navegador da internet: Chrome, Firefox ou Edge.

Os testes funcionais a serem realizados na aplicação são descritos a seguir.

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
| CT-03: Verificar a confirmação feita pelo voluntário | RF-008: A aplicação deve permitir que o voluntário confirme a finalização da entrega. | Verificar a possibilidade do voluntário confirmar que a entrega foi realizadas na tela de "Entregas pendentes" | Acessar o navegador. Informar o endereço do site. Visualizar a página Home. Clicar em "Acessar conta", no Menu. Realizar o login. Clicar em "Voluntario" ou "Entregas no menu". Clicar em "Entregas pendentes". Verificar a possibilidade de clicar no botão confirmar | Deve ocorrer uma validação das informações fornecidas pelo usuário, e ao clicar em "Cadastrar", deve aparecer a mensagem "Cadastro realizado com sucesso! Realize o login". | Fulano |
| CT-04: Verificar o cadastro de voluntário | RF-001: A aplicação deve permitir ocadastro de usuários em diferentes categorias, sendo necessário fornecer informações obrigatórias, como CPF ou CNPJ, garantindo a identificação adequada dos usuários. | Verificar se o cadastro está sendo realizado corretamente |Acessar o navegador. Informar o endereço do site. Visualizar a página Home. Clicar em "Acessar conta", no Menu. Clicar em "Voluntário" no painel de cadastro  Preencher o formulário e clicar em “Cadastrar”. | Deve ocorrer uma validação das informações fornecidas pelo usuário, e ao clicar em "Cadastrar", deve aparecer a mensagem "Cadastro realizado com sucesso! Realize o login". | Fulano |
| CT-05: Verificar o cadastro de voluntário | RF-001: A aplicação deve permitir ocadastro de usuários em diferentes categorias, sendo necessário fornecer informações obrigatórias, como CPF ou CNPJ, garantindo a identificação adequada dos usuários. | Verificar se o cadastro está sendo realizado corretamente |Acessar o navegador. Informar o endereço do site. Visualizar a página Home. Clicar em "Acessar conta", no Menu. Clicar em "Voluntário" no painel de cadastro  Preencher o formulário e clicar em “Cadastrar”. | Deve ocorrer uma validação das informações fornecidas pelo usuário, e ao clicar em "Cadastrar", deve aparecer a mensagem "Cadastro realizado com sucesso! Realize o login". | Fulano |
| CT-06: Verificar o cadastro de voluntário | RF-001: A aplicação deve permitir ocadastro de usuários em diferentes categorias, sendo necessário fornecer informações obrigatórias, como CPF ou CNPJ, garantindo a identificação adequada dos usuários. | Verificar se o cadastro está sendo realizado corretamente |Acessar o navegador. Informar o endereço do site. Visualizar a página Home. Clicar em "Acessar conta", no Menu. Clicar em "Voluntário" no painel de cadastro  Preencher o formulário e clicar em “Cadastrar”. | Deve ocorrer uma validação das informações fornecidas pelo usuário, e ao clicar em "Cadastrar", deve aparecer a mensagem "Cadastro realizado com sucesso! Realize o login". | Fulano |
| CT-07: Verificar o cadastro de voluntário | RF-001: A aplicação deve permitir ocadastro de usuários em diferentes categorias, sendo necessário fornecer informações obrigatórias, como CPF ou CNPJ, garantindo a identificação adequada dos usuários. | Verificar se o cadastro está sendo realizado corretamente |Acessar o navegador. Informar o endereço do site. Visualizar a página Home. Clicar em "Acessar conta", no Menu. Clicar em "Voluntário" no painel de cadastro  Preencher o formulário e clicar em “Cadastrar”. | Deve ocorrer uma validação das informações fornecidas pelo usuário, e ao clicar em "Cadastrar", deve aparecer a mensagem "Cadastro realizado com sucesso! Realize o login". | Fulano |
 
> **Links Úteis**:
> - [IBM - Criação e Geração de Planos de Teste](https://www.ibm.com/developerworks/br/local/rational/criacao_geracao_planos_testes_software/index.html)
> -  [Teste de Software: Conceitos e tipos de testes](https://blog.onedaytesting.com.br/teste-de-software/)
> - [Criação e Geração de Planos de Teste de Software](https://www.ibm.com/developerworks/br/local/rational/criacao_geracao_planos_testes_software/index.html)
> - [Ferramentas de Test para Java Script](https://geekflare.com/javascript-unit-testing/)
> - [UX Tools](https://uxdesign.cc/ux-user-research-and-user-testing-tools-2d339d379dc7)
