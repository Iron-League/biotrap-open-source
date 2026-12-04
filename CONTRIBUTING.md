# Como contribuir com o BioTrap

Obrigado pelo interesse! Este guia explica como propor mudanças. *English speakers: issues and pull requests in English are welcome.*

## Antes de começar

- Procure nas [issues](https://github.com/iron-league/biotrap-open-source/issues) se o assunto já está sendo discutido.
- Para mudanças grandes (nova versão de peça, alteração de circuito), abra primeiro uma issue **Proposta de melhoria** para alinhar a ideia com a equipe.

## Tipos de contribuição

| Quero… | Como fazer |
|---|---|
| Reportar um erro | Issue **Relato de problema** |
| Sugerir uma melhoria | Issue **Proposta de melhoria** |
| Compartilhar resultados | Issue **Resultados de teste** |
| Corrigir um texto | Ícone de edição (✏️) na página do site ou PR direto |
| Enviar uma peça nova | PR com STL + STEP + arquivo-fonte em `hardware/3d-models/` e entrada em `parts.json` |
| Alterar o firmware | PR em `firmware/arduino/`, documentando parâmetros novos em `docs/software/index.md` |
| Traduzir | Crie `nome.en.md` ao lado da página em português |

## Fluxo de trabalho

```bash
git clone https://github.com/<seu-usuario>/biotrap-open-source.git
cd biotrap-open-source
git checkout -b docs/corrige-pinagem
pip install -r requirements.txt
mkdocs serve          # pré-visualização em http://127.0.0.1:8000/biotrap-open-source/
mkdocs build --strict # deve terminar sem erros
git commit -m "docs: corrige tabela de pinagem"
git push origin docs/corrige-pinagem
```

Abra o pull request e preencha o modelo. O GitHub Actions compila o site para verificar a mudança.

### Mensagens de commit

Use prefixos curtos: `docs:`, `hardware:`, `firmware:`, `site:`, `fix:`, `chore:`.

## Regras de qualidade

1. **Nada de dados inventados.** Preços, links, pinagens, medidas e resultados precisam ser verificáveis. Se não souber, escreva "A confirmar".
2. **Imagens honestas.** Fotos do protótipo devem ser reais. Ilustrações e renderizações devem ser identificadas como tal.
3. **Fonte única.** A lista de materiais vive em `hardware/bom/bom.json`; as peças, em `hardware/3d-models/parts.json`. Não duplique esses dados nas páginas.
4. **Arquivos editáveis.** Junto com STL, envie STEP ou o arquivo-fonte do CAD, para que outros possam modificar.
5. **Ao concluir uma pendência**, atualize `docs/status/index.md`.

## Licenciamento das contribuições

Ao enviar uma contribuição, você concorda em licenciá-la sob as licenças do projeto:

- hardware: CERN-OHL-S-2.0;
- software: MIT;
- documentação: CC BY-SA 4.0.

Não envie material de terceiros sem licença compatível.

## Conduta

Este projeto segue o [Código de Conduta](CODE_OF_CONDUCT.md).
