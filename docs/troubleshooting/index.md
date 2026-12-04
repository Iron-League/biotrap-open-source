---
title: 09 · Solução de problemas
description: Problemas comuns na montagem e no uso do BioTrap, com causas prováveis e verificações.
---

# Solução de problemas

Antes de tudo: **desligue a alimentação** ao mexer em qualquer ligação. Use as caixas abaixo como roteiro de verificação, do mais simples ao mais complexo.

??? failure "Arduino não reconhecido pelo computador"
    **Causas possíveis:** cabo só de carga; driver USB-serial ausente; porta USB com defeito; placa danificada.

    **Verificações:**

    1. Troque o cabo por outro que comprovadamente transfere dados.
    2. Veja se aparece uma nova porta em **Ferramentas → Porta** ao conectar e desconectar.
    3. Placas compatíveis com chip CH340 precisam do driver CH340 em alguns sistemas.
    4. Teste outra porta USB e outro computador.
    5. O LED de energia da placa acende? Se não, a placa pode estar danificada.

??? failure "Upload falha (`not in sync`, `timeout`)"
    1. Em **Ferramentas → Processador**, alterne entre **ATmega328P** e **ATmega328P (Old Bootloader)**.
    2. Desconecte qualquer coisa ligada aos pinos D0/D1.
    3. Feche outros programas que usem a porta serial (monitor serial, outro IDE).

??? failure "LED não acende"
    **Causas possíveis:** polaridade invertida; fio solto; alimentação insuficiente; LED queimado; pino ou firmware incorreto (se o LED for controlado pelo Arduino).

    **Verificações:**

    1. Confira a ligação com o [circuito](../electronics/index.md#ligacoes-dos-leds).
    2. Meça a tensão nos terminais do LED com um multímetro.
    3. Teste o LED isoladamente com uma fonte adequada à sua especificação.

??? failure "Mecanismo (braço móvel) não se movimenta"
    **Causas possíveis:** firmware não carregado; pino de controle errado; atuador sem alimentação suficiente; GND não compartilhado; braço travado mecanicamente.

    **Verificações:**

    1. Confirme que o firmware foi carregado sem erros.
    2. Confira o pino de controle com a tabela de [pinagem](../electronics/index.md#identificacao-dos-pinos).
    3. Garanta que o GND da fonte, do Arduino e do atuador estejam interligados.
    4. Solte o braço do atuador e teste o movimento sem carga.
    5. Se o Arduino reinicia quando o braço tenta se mover, a fonte pode não suportar o pico de corrente.

??? failure "Falha na alimentação / desligamentos"
    1. Meça a tensão da fonte em vazio e com o sistema funcionando.
    2. Verifique baterias descarregadas ou fonte subdimensionada.
    3. Procure maus contatos e conectores frouxos.
    4. Confira se a polaridade está correta em todos os pontos.

??? failure "Problemas na impressão 3D"
    | Sintoma | Verificação |
    |---|---|
    | Peça descola da mesa (warping) | Limpe e nivele a mesa; ajuste temperatura da mesa; use brim. |
    | Encaixes apertados demais | Confira a calibração de fluxo; lixe levemente. |
    | Camadas se separam | Aumente a temperatura do bico; reduza ventilação da peça. |
    | Peça frágil | Aumente perímetros e preenchimento; revise a orientação. |

??? failure "Componentes mal conectados"
    1. Faça um teste de continuidade com o multímetro em cada fio.
    2. Puxe levemente cada conexão: nada deve se soltar.
    3. Procure soldas frias (opacas, com aspecto granulado) e refaça.
    4. Verifique curtos entre trilhas ou fios vizinhos.

??? failure "Dificuldades na montagem"
    1. Faça encaixes a seco antes de fixar qualquer peça.
    2. Confira se está usando a versão correta dos arquivos (V3).
    3. Consulte a [montagem passo a passo](../assembly/index.md) e as [perguntas frequentes](../faq/index.md).
    4. Ainda com dúvida? [Abra uma issue](https://github.com/iron-league/biotrap-open-source/issues/new/choose) com fotos.

!!! tip "Pedindo ajuda"
    Ao abrir uma issue, informe: versão do BioTrap, modelo da placa, sistema operacional, mensagem de erro completa e fotos das ligações. Isso acelera muito a resposta.
