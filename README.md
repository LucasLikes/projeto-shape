# 💪 Projeto Shape - Planilha de Treino

Aplicação web mobile-first para acompanhamento de treinos, dieta e suplementação.

## 🚀 Demo

Acesse: `https://seu-usuario.github.io/projeto-shape/`

## 📱 Características

- **100% Mobile Optimized** - Otimizado para iPhone 13 e dispositivos móveis
- **Dark Mode** - Tema claro/escuro com persistência
- **Upload de Foto** - Personalize com sua foto (salva no navegador)
- **Calculadora IMC** - Calcule e acompanhe seu IMC
- **Treinos Interativos** - Accordion com links para vídeos tutoriais
- **Programação Semanal** - Visualize seu cronograma de treinos
- **Offline First** - Funciona sem internet após primeiro carregamento
- **PWA Ready** - Pode ser instalado como app no celular

## 🛠️ Tecnologias

- HTML5
- CSS3 (Custom Properties, Grid, Flexbox)
- JavaScript (ES6+)
- LocalStorage API
- GitHub Pages

## 📂 Estrutura do Projeto

```
projeto-shape/
├── index.html              # Página principal
├── assets/
│   ├── css/
│   │   └── style.css       # Estilos principais
│   ├── js/
│   │   ├── app.js          # Funcionalidades principais
│   │   └── workouts.js     # Dados e renderização dos treinos
│   └── images/
│       └── profile-placeholder.svg  # Placeholder da foto de perfil
└── README.md               # Este arquivo
```

## 🚀 Como Usar no GitHub Pages

### 1. Criar Repositório

1. Vá para [GitHub](https://github.com) e faça login
2. Clique em "New repository"
3. Nome do repositório: `projeto-shape`
4. Marque "Public"
5. Clique em "Create repository"

### 2. Upload dos Arquivos

**Opção A - Via Interface Web:**

1. No seu repositório, clique em "Add file" > "Upload files"
2. Arraste todos os arquivos e pastas do projeto
3. Escreva uma mensagem de commit (ex: "Initial commit")
4. Clique em "Commit changes"

**Opção B - Via Git (Terminal/CMD):**

```bash
# Clone o repositório
git clone https://github.com/seu-usuario/projeto-shape.git
cd projeto-shape

# Copie todos os arquivos do projeto para esta pasta

# Adicione os arquivos
git add .

# Faça o commit
git commit -m "Initial commit - Projeto Shape"

# Envie para o GitHub
git push origin main
```

### 3. Ativar GitHub Pages

1. No seu repositório, vá em "Settings"
2. No menu lateral, clique em "Pages"
3. Em "Source", selecione "Deploy from a branch"
4. Em "Branch", selecione "main" e pasta "/ (root)"
5. Clique em "Save"
6. Aguarde 1-2 minutos

Seu site estará disponível em: `https://seu-usuario.github.io/projeto-shape/`

## 📱 Instalação como App (PWA)

### iPhone/iPad:
1. Abra o site no Safari
2. Toque no ícone de compartilhar (caixa com seta)
3. Role para baixo e toque em "Adicionar à Tela de Início"
4. Toque em "Adicionar"

### Android:
1. Abra o site no Chrome
2. Toque nos três pontos (menu)
3. Toque em "Adicionar à tela inicial"
4. Toque em "Adicionar"

## ⚙️ Funcionalidades

### Upload de Foto de Perfil
- A foto é salva no **localStorage** do navegador
- **Importante**: A foto não é enviada para servidor
- Funciona apenas no dispositivo onde foi carregada
- Máximo: 5MB por imagem

### Calculadora de IMC
- Cálculo automático baseado em peso e altura
- Categorização: Abaixo do Peso, Normal, Sobrepeso, Obesidade
- Salva última medição automaticamente

### Treinos
- 5 dias de treino (Segunda a Sexta)
- Accordion colapsável para facilitar navegação
- Links diretos para vídeos tutoriais no YouTube
- Imagens ilustrativas dos exercícios

### Tema Dark/Light
- Alterna entre tema claro e escuro
- Preferência salva no navegador
- Adaptado automaticamente às configurações do sistema

## 🎨 Personalização

### Alterar Cores

Edite `assets/css/style.css`:

```css
:root {
    --primary: #0a7c3a;        /* Cor principal */
    --primary-dark: #085c2b;    /* Cor principal escura */
    --primary-light: #0d9647;   /* Cor principal clara */
}
```

### Adicionar Exercícios

Edite `assets/js/workouts.js` e adicione novos exercícios ao array:

```javascript
{
    name: "Nome do Exercício",
    sets: "4 séries de 10 repetições",
    image: "URL_da_imagem",
    videoUrl: "URL_do_vídeo"
}
```

### Modificar Dieta

Edite `index.html` na seção `<div class="tab-content" id="diet">`.

## 📊 Dados Salvos Localmente

O app salva localmente (localStorage):
- ✅ Foto de perfil
- ✅ Preferência de tema (dark/light)
- ✅ Última medição de IMC
- ✅ Peso e altura (para facilitar novo cálculo)

**Importante**: Estes dados são salvos **apenas no navegador local** e não são sincronizados entre dispositivos.

## 🔒 Privacidade

- ✅ Nenhum dado é enviado para servidores
- ✅ Não há coleta de analytics
- ✅ Não há cookies de terceiros
- ✅ Código 100% open source
- ✅ Funciona offline após primeiro carregamento

## 🐛 Troubleshooting

### Imagens não carregam
- Verifique sua conexão com internet
- As imagens são carregadas do Unsplash (CDN externo)
- Após primeiro carregamento, podem ficar em cache

### Upload de foto não funciona
- Certifique-se de que a imagem tem menos de 5MB
- Use formatos: JPG, PNG, GIF ou WEBP
- No iOS, dê permissão para acessar fotos

### Site não atualiza
- Faça hard refresh: Ctrl+Shift+R (Windows) ou Cmd+Shift+R (Mac)
- Limpe o cache do navegador
- Aguarde alguns minutos após fazer commit no GitHub

## 📝 Licença

MIT License - Sinta-se livre para usar e modificar!

## 👤 Autor

**Lucas Gabriel Likes**
- Projeto Shape 2026

## 🤝 Contribuições

Contribuições são bem-vindas! Sinta-se à vontade para:
- Reportar bugs
- Sugerir novas features
- Enviar pull requests

---

**Bons treinos! 💪🔥**
