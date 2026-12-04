# Publicar no GitHub e no GitHub Pages

Guia para a equipe colocar o repositório no ar em `https://iron-league.github.io/biotrap-open-source/`.

## 1. Criar a organização e o repositório

1. Crie a organização **`iron-league`** em <https://github.com/account/organizations/new> (plano gratuito).
   Se preferir usar outro nome de organização ou conta, troque `iron-league` em `mkdocs.yml` (`site_url`, `repo_url`, `repo_name`), `README.md`, `CITATION.cff` e nos links das páginas: `grep -rl --exclude-dir=.git --exclude-dir=site "iron-league" . | xargs sed -i 's/iron-league/NOVO-NOME/g'`.
2. Crie um repositório **público** chamado **`biotrap-open-source`**, **sem** README, licença ou .gitignore (eles já existem aqui).

## 2. Enviar os arquivos

```bash
unzip biotrap-open-source.zip
cd biotrap-open-source
git remote add origin https://github.com/iron-league/biotrap-open-source.git
git branch -M main
git push -u origin main
```

(O repositório já vem com o primeiro commit feito. Se preferir começar do zero: `rm -rf .git && git init && git add . && git commit -m "BioTrap open source: estrutura inicial"`.)

Com a GitHub CLI, os passos 1.2 e 2 viram um comando:

```bash
gh repo create iron-league/biotrap-open-source --public --source=. --remote=origin --push
```

## 3. Ativar o GitHub Pages

1. No repositório: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
2. Vá em **Actions** e acompanhe o workflow **"Publicar documentação"**. Se ele já rodou antes de você ativar o Pages, clique em **Run workflow**.
3. Em 1–2 minutos o site estará em <https://iron-league.github.io/biotrap-open-source/>.

## 4. Ajustes recomendados no repositório

- **About** (engrenagem na página inicial do repo): descrição "Open-source technology for biodiversity monitoring", site e tópicos `open-hardware`, `arduino`, `insect-monitoring`, `vector-surveillance`, `biodiversity`, `mkdocs`.
- **Settings → General → Features:** ative *Issues* e *Discussions*.
- **Settings → Branches:** proteja a branch `main` exigindo pull request e o check "build".
- **Zenodo:** conecte o repositório em <https://zenodo.org/account/settings/github/> e publique uma *release* (`v3.0.0`) para obter um DOI.

## 5. Atualizações

Todo push na `main` recompila e publica o site automaticamente. Pull requests apenas compilam (modo `--strict`) para verificar que nada quebrou.
