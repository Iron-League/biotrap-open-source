---
title: 03 · Materiais
description: Materials & Shopping List — lista interativa de materiais do BioTrap, com progresso de compra e calculadora de custo.
---

# Materials & Shopping List

Tudo o que você precisa para construir um BioTrap V3. Marque o que já comprou, digite quanto pagou em cada item e acompanhe o total — o progresso fica salvo **neste navegador**, sem cadastro.

!!! pending "Lista em consolidação"
    Os itens abaixo são os componentes **confirmados pela descrição do projeto**. Modelos exatos, quantidades, preços e links de compra estão sendo levantados pela equipe e aparecem como <span class="bt-tbc">A confirmar</span>. Os links marcados "Busca" levam a uma pesquisa genérica na loja, não a um produto validado pela equipe.

<div id="bt-bom" class="bt-bom" aria-live="polite">
<p>Carregando lista de materiais… Se nada aparecer, consulte o arquivo <a href="https://github.com/iron-league/biotrap-open-source/blob/main/hardware/bom/bom.json">hardware/bom/bom.json</a> no GitHub.</p>
</div>

## Como funciona a calculadora

- **Custo estimado (dados da equipe)** — soma `quantidade × preço` dos itens que já têm preço confirmado em `bom.json`. Itens sem preço são contados à parte.
- **Seu custo total** — soma dos valores que **você** digitou em "Seu custo (R$)". Use para registrar o que pagou ou cotou.
- **Exportar minha lista (CSV)** — baixa sua lista com status e valores, para abrir em planilha.

## Onde comprar no Brasil

Componentes como o Arduino Nano e cabos USB costumam ser encontrados em lojas de eletrônica e robótica e em marketplaces. Ao comprar:

- Verifique se a placa é **Arduino Nano** ou **compatível** e qual chip USB-serial ela usa (isso afeta o driver — veja [Software](../software/index.md#drivers-usb)).
- Prefira **cabo USB de dados**; cabos só de carga não permitem gravar o firmware.
- Confira prazos de entrega: itens importados podem levar semanas.

## Para mantenedores: como atualizar a lista

A lista é gerada a partir de [`hardware/bom/bom.json`](https://github.com/iron-league/biotrap-open-source/blob/main/hardware/bom/bom.json). Para cada item, preencha `quantity`, `specs`, `price_brl` e `suppliers` com dados **verificados** e altere `status` para `"confirmed"`. Fotos ficam em `hardware/bom/photos/`. O CSV oficial é gerado automaticamente na publicação do site.

```json title="Exemplo de item confirmado"
{
  "id": "exemplo",
  "name": { "pt": "Nome do componente", "en": "Component name" },
  "quantity": 1,
  "price_brl": 0.0,
  "photo": "hardware/bom/photos/exemplo.jpg",
  "status": "confirmed",
  "suppliers": [
    { "label": { "pt": "Loja X", "en": "Store X" }, "url": "https://...", "region": "br" }
  ]
}
```

[Próximo: Impressão 3D :material-arrow-right:](../3d-printing/index.md){ .md-button .md-button--primary }
