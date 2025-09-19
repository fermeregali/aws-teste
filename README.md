# Todo App com Autenticação Google

Uma aplicação web simples de lista de tarefas com autenticação Google simulada, preparada para deploy no AWS Amplify.

## 🚀 Funcionalidades

- **Autenticação Google**: Login simulado com interface Google OAuth
- **Lista de Tarefas**: Gerenciamento completo de tarefas
- **Filtros**: Visualizar todas, ativas ou concluídas
- **Estatísticas**: Dashboard com métricas das tarefas
- **Edição Inline**: Editar tarefas diretamente na lista
- **Responsivo**: Interface adaptável para mobile e desktop

## 🛠️ Tecnologias

- **React 18** com TypeScript
- **React Router** para navegação
- **Context API** para gerenciamento de estado
- **CSS Modules** para estilização
- **AWS Amplify** para deploy

## 📦 Instalação

1. Clone o repositório
2. Instale as dependências:
   ```bash
   npm install
   ```

3. Execute em modo de desenvolvimento:
   ```bash
   npm start
   ```

4. Acesse `http://localhost:3000`

## 🚀 Deploy no AWS Amplify

### Pré-requisitos
- Conta AWS
- Aplicação conectada ao repositório Git

### Passos para Deploy

1. **Conecte o repositório ao AWS Amplify:**
   - Acesse o console do AWS Amplify
   - Clique em "New app" > "Host web app"
   - Conecte seu repositório Git (GitHub, GitLab, etc.)

2. **Configure o build:**
   - O arquivo `amplify.yml` já está configurado
   - Build command: `npm run build`
   - Build output directory: `build`

3. **Deploy:**
   - Clique em "Save and deploy"
   - Aguarde o processo de build e deploy

4. **Acesse sua aplicação:**
   - A URL será fornecida após o deploy
   - Exemplo: `https://main.d1234567890.amplifyapp.com`

## 🔧 Configuração da Autenticação Google Real

Para implementar autenticação Google real em produção:

1. **Configure o Google OAuth:**
   - Acesse [Google Cloud Console](https://console.cloud.google.com/)
   - Crie um novo projeto ou selecione existente
   - Habilite a Google+ API
   - Configure as URLs de redirecionamento

2. **Instale a biblioteca Google OAuth:**
   ```bash
   npm install @google-cloud/oauth2
   ```

3. **Substitua a autenticação simulada:**
   - Edite `src/contexts/AuthContext.tsx`
   - Implemente a integração real com Google OAuth

## 📱 Funcionalidades da Aplicação

### Tela de Login
- Interface similar ao Google OAuth
- Botão de login estilizado
- Informações sobre a simulação

### Dashboard Principal
- **Header**: Informações do usuário e botão de logout
- **Estatísticas**: Total, ativas, concluídas e taxa de conclusão
- **Filtros**: Visualizar todas, ativas ou concluídas
- **Lista de Tarefas**: Com opções de editar e excluir

### Gerenciamento de Tarefas
- ✅ Adicionar novas tarefas
- ✏️ Editar tarefas existentes (clique duplo ou botão)
- ❌ Excluir tarefas
- ☑️ Marcar como concluída/pendente
- 📊 Visualizar estatísticas em tempo real

## 🎨 Interface

- Design moderno e limpo
- Cores inspiradas no Google Material Design
- Responsivo para mobile e desktop
- Animações suaves e transições
- Ícones e elementos visuais intuitivos

## 📝 Dados Mockados

A aplicação inclui tarefas de exemplo para demonstração:
- Configuração do projeto
- Implementação de autenticação
- Criação de componentes
- Configuração de deploy
- Testes em produção
- Funcionalidades extras

## 🔒 Segurança

- Rotas protegidas com autenticação
- Dados do usuário armazenados no localStorage
- Validação de formulários
- Sanitização de inputs

## 📈 Próximos Passos

- [ ] Integração com banco de dados real
- [ ] Autenticação Google OAuth real
- [ ] Sincronização em tempo real
- [ ] Categorias e tags para tarefas
- [ ] Notificações e lembretes
- [ ] Exportação de dados
- [ ] Compartilhamento de listas

## 🤝 Contribuição

1. Fork o projeto
2. Crie uma branch para sua feature
3. Commit suas mudanças
4. Push para a branch
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo `LICENSE` para mais detalhes.
