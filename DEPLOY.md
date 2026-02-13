# 🚀 Guia Rápido - Deploy no GitHub Pages

## Passo 1: Criar Conta no GitHub
1. Acesse [github.com](https://github.com)
2. Clique em "Sign up" se não tiver conta
3. Siga as instruções para criar sua conta

## Passo 2: Criar Novo Repositório
1. Faça login no GitHub
2. Clique no botão "+" no canto superior direito
3. Selecione "New repository"
4. Preencha:
   - **Repository name**: `projeto-shape`
   - **Description** (opcional): "Planilha de Treino - Projeto Shape"
   - Marque **Public**
   - **NÃO** marque "Add a README file"
5. Clique em "Create repository"

## Passo 3: Upload dos Arquivos

### Opção A - Interface Web (Mais Fácil)
1. Na página do repositório recém-criado, clique em "uploading an existing file"
2. Arraste TODOS os arquivos e pastas do projeto:
   ```
   - index.html
   - README.md
   - .gitignore
   - assets/ (pasta inteira com subpastas)
   ```
3. Na caixa de commit message, escreva: `Initial commit`
4. Clique em "Commit changes"

### Opção B - Git Command Line (Para quem sabe usar terminal)
```bash
# Navegue até a pasta do projeto
cd /caminho/para/projeto-shape

# Inicialize o git
git init

# Adicione o remote (substitua SEU-USUARIO)
git remote add origin https://github.com/SEU-USUARIO/projeto-shape.git

# Adicione todos os arquivos
git add .

# Faça o commit
git commit -m "Initial commit - Projeto Shape"

# Crie a branch main
git branch -M main

# Envie para o GitHub
git push -u origin main
```

## Passo 4: Ativar GitHub Pages
1. No repositório, clique em **Settings** (configurações)
2. No menu lateral esquerdo, clique em **Pages**
3. Em "Source", selecione:
   - **Branch**: `main`
   - **Folder**: `/ (root)`
4. Clique em **Save**
5. Aguarde 1-2 minutos

## Passo 5: Acessar Seu Site
Seu site estará disponível em:
```
https://SEU-USUARIO.github.io/projeto-shape/
```

Substitua `SEU-USUARIO` pelo seu nome de usuário do GitHub.

## ✅ Checklist

- [ ] Conta no GitHub criada
- [ ] Repositório `projeto-shape` criado
- [ ] Todos os arquivos enviados
- [ ] GitHub Pages ativado nas configurações
- [ ] Site acessível no navegador

## 🔄 Como Atualizar o Site Depois

### Via Interface Web:
1. Vá para o arquivo que quer editar
2. Clique no ícone de lápis (editar)
3. Faça as alterações
4. Clique em "Commit changes"
5. Aguarde 1-2 minutos e o site será atualizado

### Via Git:
```bash
# Faça as alterações nos arquivos
git add .
git commit -m "Descrição da alteração"
git push
```

## 📱 Testar no iPhone

1. Abra o Safari no iPhone
2. Digite a URL: `https://SEU-USUARIO.github.io/projeto-shape/`
3. Para adicionar à tela inicial:
   - Toque no ícone de compartilhar 📤
   - Role para baixo e toque em "Adicionar à Tela de Início"
   - Toque em "Adicionar"

Agora você terá um ícone do app na tela inicial! 📱💪

## ❓ Problemas Comuns

### "404 - Page not found"
- Aguarde 5 minutos após ativar GitHub Pages
- Verifique se a URL está correta
- Certifique-se de que o arquivo `index.html` está na raiz do repositório

### "Site não atualiza após mudanças"
- Aguarde 1-2 minutos após fazer commit
- Faça hard refresh no navegador (Ctrl+Shift+R)
- Limpe o cache do navegador

### "Upload de imagem não funciona"
- Isso é normal! GitHub Pages é estático
- O upload funciona, mas a imagem fica salva apenas no seu navegador local
- Cada dispositivo terá sua própria foto

## 🎉 Pronto!

Seu Projeto Shape está online e acessível de qualquer lugar! 💪🔥
