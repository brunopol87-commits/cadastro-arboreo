# Cadastro arbóreo — como publicar no GitHub Pages

O app é um site estático: não tem servidor nem mensalidade. Os dados (fichas e fotos) ficam guardados no navegador do celular. O código publicado não leva nenhum dado.

## Publicar (uma vez, pelo computador, ~10 min)

1. Crie uma conta gratuita em github.com.
2. Clique em **New repository**. Dê o nome `cadastro-arboreo`, marque **Public** e clique em **Create repository**.
3. Na página do repositório, clique em **uploading an existing file**. Arraste **todo o conteúdo** desta pasta: `index.html`, `especies.json`, `sw.js`, `manifest.webmanifest`, os dois ícones e a pasta `lib`. Depois clique em **Commit changes**.
4. Vá em **Settings → Pages**. Em *Build and deployment*, escolha **Deploy from a branch**, depois a branch **main** e a pasta **/(root)**, e clique em **Save**.
5. Depois de 1 a 2 minutos, o endereço aparece no topo da página de Pages: `https://SEU-USUARIO.github.io/cadastro-arboreo/`.

## No celular

1. Abra o endereço no Chrome (Android) ou no Safari (iPhone), **com internet**, e permita a localização.
2. No menu do navegador, toque em **Adicionar à tela inicial**. O app passa a abrir como aplicativo e a funcionar sem internet.
3. Para trazer o Horto do Ipê: crie o levantamento e vá em **Exportar → Importar planilha de campo**.

## Cuidados

- **Faça backup ao fim de cada dia de campo** (Exportar → *Fazer backup*) e guarde o .zip no Drive ou no computador. Se você limpar os dados do navegador ou trocar de celular, só o backup recupera as fichas. Use *Restaurar backup* em outro aparelho para continuar de onde parou.
- O GPS do celular costuma dar ±3 a 10 m a céu aberto e piora sob copa fechada. Espere a bolinha ficar verde ou amarela antes de **Fixar ponto**. A precisão de cada ponto vai para a planilha.
- O fundo do mapa (OpenStreetMap e satélite Esri) só carrega com internet. Sem internet, os pontos continuam aparecendo.
- Para atualizar o app, envie os arquivos novos pelo mesmo caminho (*Add file → Upload files*). Os dados do celular não são afetados. A versão nova aparece a partir da segunda vez que você abrir o app com internet.
