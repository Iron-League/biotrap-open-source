---
title: 05 · Montagem
description: Tutorial de montagem do BioTrap em 10 etapas, com ferramentas, componentes, cuidados e checklist.
---

# Montagem passo a passo

Siga as etapas na ordem. Marque o checklist ao final de cada uma — o progresso fica salvo neste navegador.

<div class="bt-panel bt-sticky">
<strong id="bt-assembly-label">Etapas concluídas: 0 / 10 · 0%</strong>
<div class="bt-progress"><span id="bt-assembly-bar"></span></div>
<div class="bt-step-map" id="bt-step-map"></div>
<div class="bt-toolbar"><button class="bt-btn" id="bt-assembly-reset">Zerar progresso</button></div>
</div>

!!! pending "Instruções em detalhamento"
    A sequência abaixo segue a arquitetura confirmada do BioTrap V3. Detalhes que dependem do projeto físico (fixações, medidas, ferramentas específicas e fotos de cada etapa) estão marcados como <span class="bt-tbc">A confirmar</span> e serão completados pela equipe.

## 1. Preparação dos materiais { #preparacao-dos-materiais }

Reúna todos os itens da lista de materiais e confira se nada está faltando antes de começar.

<figure class="bt-figure"><div class="bt-item__photo" style="width:100%;height:160px;margin:auto">Foto da etapa 1 — pendente<br><code>docs/assets/images/assembly-step-01.jpg</code></div></figure>

=== "Ferramentas"

    - Lista de materiais impressa ou aberta no celular
    - Organizador ou caixas para peças pequenas

=== "Componentes"

    - Todos os itens da [lista de materiais](../materials/index.md)

**Instruções**

1. Abra a [lista de materiais](../materials/index.md) e confira cada item, marcando o que já tem.
2. Separe os componentes por subsistema: eletrônica, estrutura, alimentação e atração.
3. Teste o Arduino Nano conectando-o ao computador antes da montagem (veja [Software](../software/index.md)).
4. Leia todas as etapas deste guia uma vez antes de começar.

!!! warning "Cuidados importantes"

    - Componentes eletrônicos são sensíveis a eletricidade estática: toque em uma superfície metálica aterrada antes de manuseá-los.

<div class="bt-step-check" data-step="1" data-anchor="preparacao-dos-materiais" data-title="Preparação dos materiais">
<div class="bt-step-check__title">Checklist da etapa 1</div>
<label><input type="checkbox" data-id="s1-1"> Todos os itens da lista foram conferidos</label>
<label><input type="checkbox" data-id="s1-2"> O Arduino Nano foi reconhecido pelo computador</label>
<label><input type="checkbox" data-id="s1-3"> Li o guia completo antes de começar</label>
</div>

## 2. Impressão das peças { #impressao-das-pecas }

Imprima as peças da estrutura com os parâmetros indicados pela equipe.

<figure class="bt-figure"><div class="bt-item__photo" style="width:100%;height:160px;margin:auto">Foto da etapa 2 — pendente<br><code>docs/assets/images/assembly-step-02.jpg</code></div></figure>

=== "Ferramentas"

    - Impressora 3D
    - Espátula
    - Alicate de corte ou estilete para remover suportes

=== "Componentes"

    - Filamento
    - Arquivos STL de [Impressão 3D](../3d-printing/index.md)

**Instruções**

1. Baixe os arquivos STL da página [Impressão 3D](../3d-printing/index.md).
2. Configure o fatiador com os parâmetros da equipe (material, camada, preenchimento, orientação).
3. Imprima primeiro a menor peça para testar encaixes e calibração.
4. Imprima as demais peças e remova suportes com cuidado.

!!! warning "Cuidados importantes"

    - Não deixe a impressora funcionando sem supervisão.
    - Use o estilete sempre cortando para longe do corpo.

<div class="bt-step-check" data-step="2" data-anchor="impressao-das-pecas" data-title="Impressão das peças">
<div class="bt-step-check__title">Checklist da etapa 2</div>
<label><input type="checkbox" data-id="s2-1"> Todas as peças foram impressas</label>
<label><input type="checkbox" data-id="s2-2"> Suportes foram removidos</label>
<label><input type="checkbox" data-id="s2-3"> Encaixes foram testados</label>
</div>

## 3. Preparação da estrutura { #preparacao-da-estrutura }

Prepare o corpo da armadilha para receber eletrônica, iluminação e compartimento.

<figure class="bt-figure"><div class="bt-item__photo" style="width:100%;height:160px;margin:auto">Foto da etapa 3 — pendente<br><code>docs/assets/images/assembly-step-03.jpg</code></div></figure>

=== "Ferramentas"

    - A confirmar pela equipe

=== "Componentes"

    - Estrutura principal

**Instruções**

1. Limpe rebarbas das peças impressas ou da estrutura.
2. Faça um encaixe a seco (sem fixar) para conferir o posicionamento de todos os subsistemas.
3. Identifique por onde passarão os fios até o LED, o atuador e a alimentação.

!!! warning "Cuidados importantes"

    - Não force encaixes: lixe levemente se necessário.

<div class="bt-step-check" data-step="3" data-anchor="preparacao-da-estrutura" data-title="Preparação da estrutura">
<div class="bt-step-check__title">Checklist da etapa 3</div>
<label><input type="checkbox" data-id="s3-1"> Estrutura limpa e sem rebarbas</label>
<label><input type="checkbox" data-id="s3-2"> Encaixe a seco conferido</label>
<label><input type="checkbox" data-id="s3-3"> Passagem dos fios definida</label>
</div>

## 4. Instalação dos componentes eletrônicos { #instalacao-dos-componentes-eletronicos }

Fixe o Arduino Nano e faça as ligações conforme o circuito real.

<figure class="bt-figure"><div class="bt-item__photo" style="width:100%;height:160px;margin:auto">Foto da etapa 4 — pendente<br><code>docs/assets/images/assembly-step-04.jpg</code></div></figure>

=== "Ferramentas"

    - Chave de fenda
    - Ferramentas de solda ou conectores — a confirmar

=== "Componentes"

    - Arduino Nano
    - Fios e conectores
    - Demais componentes do circuito

**Instruções**

1. Siga **exatamente** o diagrama de [Circuito e eletrônica](../electronics/index.md).
2. Fixe o Arduino Nano em local protegido da umidade e com acesso à porta USB.
3. Faça as ligações com o circuito **desligado da alimentação**.
4. Identifique os fios (etiquetas ou cores) para facilitar a manutenção.

!!! warning "Cuidados importantes"

    - Nunca faça ligações com a alimentação conectada.
    - Confira a polaridade antes de energizar.

<div class="bt-step-check" data-step="4" data-anchor="instalacao-dos-componentes-eletronicos" data-title="Instalação dos componentes eletrônicos">
<div class="bt-step-check__title">Checklist da etapa 4</div>
<label><input type="checkbox" data-id="s4-1"> Arduino fixado com acesso à USB</label>
<label><input type="checkbox" data-id="s4-2"> Ligações conferidas com o diagrama</label>
<label><input type="checkbox" data-id="s4-3"> Fios identificados</label>
</div>

## 5. Montagem do sistema de iluminação { #montagem-do-sistema-de-iluminacao }

Instale o LED universal na posição definida pela equipe.

<figure class="bt-figure"><div class="bt-item__photo" style="width:100%;height:160px;margin:auto">Foto da etapa 5 — pendente<br><code>docs/assets/images/assembly-step-05.jpg</code></div></figure>

=== "Ferramentas"

    - A confirmar pela equipe

=== "Componentes"

    - LED universal

**Instruções**

1. Posicione o LED conforme o projeto da estrutura.
2. Ligue o LED conforme o [circuito](../electronics/index.md#ligacoes-dos-leds).
3. Teste o acendimento antes de fechar a estrutura.

!!! warning "Cuidados importantes"

    - Não olhe diretamente para LEDs de alta intensidade.

<div class="bt-step-check" data-step="5" data-anchor="montagem-do-sistema-de-iluminacao" data-title="Montagem do sistema de iluminação">
<div class="bt-step-check__title">Checklist da etapa 5</div>
<label><input type="checkbox" data-id="s5-1"> LED fixado na posição correta</label>
<label><input type="checkbox" data-id="s5-2"> LED acende no teste</label>
</div>

## 6. Instalação do mecanismo de movimentação { #instalacao-do-mecanismo-de-movimentacao }

Monte o braço móvel no atuador e posicione o conjunto na estrutura.

<figure class="bt-figure"><div class="bt-item__photo" style="width:100%;height:160px;margin:auto">Foto da etapa 6 — pendente<br><code>docs/assets/images/assembly-step-06.jpg</code></div></figure>

=== "Ferramentas"

    - A confirmar pela equipe

=== "Componentes"

    - Atuador do braço móvel
    - Braço móvel

**Instruções**

1. Fixe o atuador na estrutura.
2. Acople o braço ao atuador.
3. Carregue o [firmware](../software/index.md) e verifique se o braço percorre todo o movimento sem encostar em outras peças.
4. Ajuste a posição se houver travamento.

!!! warning "Cuidados importantes"

    - Mantenha os dedos longe do braço durante os testes.

<div class="bt-step-check" data-step="6" data-anchor="instalacao-do-mecanismo-de-movimentacao" data-title="Instalação do mecanismo de movimentação">
<div class="bt-step-check__title">Checklist da etapa 6</div>
<label><input type="checkbox" data-id="s6-1"> Atuador fixado</label>
<label><input type="checkbox" data-id="s6-2"> Braço acoplado</label>
<label><input type="checkbox" data-id="s6-3"> Movimento completo sem travamentos</label>
</div>

## 7. Preparação do compartimento de captura { #preparacao-do-compartimento-de-captura }

Instale o compartimento onde os espécimes ficarão retidos.

<figure class="bt-figure"><div class="bt-item__photo" style="width:100%;height:160px;margin:auto">Foto da etapa 7 — pendente<br><code>docs/assets/images/assembly-step-07.jpg</code></div></figure>

=== "Ferramentas"

    - A confirmar pela equipe

=== "Componentes"

    - Compartimento de captura

**Instruções**

1. Verifique se o compartimento está limpo e seco.
2. Encaixe-o na posição que recebe os insetos conduzidos pelo braço.
3. Confira se ele pode ser retirado facilmente para a coleta.

!!! warning "Cuidados importantes"

    - Garanta que não haja frestas por onde os insetos escapem.

<div class="bt-step-check" data-step="7" data-anchor="preparacao-do-compartimento-de-captura" data-title="Preparação do compartimento de captura">
<div class="bt-step-check__title">Checklist da etapa 7</div>
<label><input type="checkbox" data-id="s7-1"> Compartimento limpo e encaixado</label>
<label><input type="checkbox" data-id="s7-2"> Retirada testada</label>
<label><input type="checkbox" data-id="s7-3"> Sem frestas</label>
</div>

## 8. Montagem do sistema de atração { #montagem-do-sistema-de-atracao }

Prepare a infusão de feno em água e instale o recipiente.

<figure class="bt-figure"><div class="bt-item__photo" style="width:100%;height:160px;margin:auto">Foto da etapa 8 — pendente<br><code>docs/assets/images/assembly-step-08.jpg</code></div></figure>

=== "Ferramentas"

    - A confirmar pela equipe

=== "Componentes"

    - Feno
    - Água
    - Recipiente do atrativo

**Instruções**

1. Prepare a infusão seguindo o protocolo da equipe (proporção e tempo — <span class="bt-tbc">A confirmar</span>).
2. Coloque o recipiente na posição prevista.
3. Anote a data de preparo para controlar a troca.

!!! warning "Cuidados importantes"

    - Recipientes com água parada podem servir de criadouro de mosquitos: siga o protocolo de troca e descarte da equipe.

<div class="bt-step-check" data-step="8" data-anchor="montagem-do-sistema-de-atracao" data-title="Montagem do sistema de atração">
<div class="bt-step-check__title">Checklist da etapa 8</div>
<label><input type="checkbox" data-id="s8-1"> Infusão preparada</label>
<label><input type="checkbox" data-id="s8-2"> Recipiente instalado</label>
<label><input type="checkbox" data-id="s8-3"> Data de preparo anotada</label>
</div>

## 9. Instalação da alimentação { #instalacao-da-alimentacao }

Conecte a fonte de energia aos subsistemas.

<figure class="bt-figure"><div class="bt-item__photo" style="width:100%;height:160px;margin:auto">Foto da etapa 9 — pendente<br><code>docs/assets/images/assembly-step-09.jpg</code></div></figure>

=== "Ferramentas"

    - Multímetro (recomendado)

=== "Componentes"

    - Fonte de alimentação
    - Fios e conectores

**Instruções**

1. Meça a tensão da fonte com o multímetro antes de conectar.
2. Conecte a alimentação conforme o [circuito](../electronics/index.md#alimentacao-e-distribuicao-de-energia).
3. Fixe os cabos para que não toquem no braço móvel.

!!! warning "Cuidados importantes"

    - Tensão errada pode danificar o Arduino e os demais componentes.
    - Proteja conexões contra umidade.

<div class="bt-step-check" data-step="9" data-anchor="instalacao-da-alimentacao" data-title="Instalação da alimentação">
<div class="bt-step-check__title">Checklist da etapa 9</div>
<label><input type="checkbox" data-id="s9-1"> Tensão medida e conferida</label>
<label><input type="checkbox" data-id="s9-2"> Alimentação conectada</label>
<label><input type="checkbox" data-id="s9-3"> Cabos fixados longe do braço</label>
</div>

## 10. Revisão e teste final { #revisao-e-teste-final }

Confira tudo e faça um ciclo completo de funcionamento antes de usar em campo.

<figure class="bt-figure"><div class="bt-item__photo" style="width:100%;height:160px;margin:auto">Foto da etapa 10 — pendente<br><code>docs/assets/images/assembly-step-10.jpg</code></div></figure>

=== "Ferramentas"

    - Multímetro (recomendado)
    - Caderno ou planilha de registro

=== "Componentes"

    - BioTrap montado

**Instruções**

1. Revise todas as ligações com o diagrama.
2. Energize e observe: LED acende? Braço movimenta no ciclo esperado?
3. Deixe funcionando por um período de teste e verifique aquecimento e estabilidade.
4. Registre data, local e condições para comparar resultados (veja [Testes](../testing/index.md)).

!!! warning "Cuidados importantes"

    - Se algo não funcionar, desligue a alimentação e consulte [Solução de problemas](../troubleshooting/index.md).

<div class="bt-step-check" data-step="10" data-anchor="revisao-e-teste-final" data-title="Revisão e teste final">
<div class="bt-step-check__title">Checklist da etapa 10</div>
<label><input type="checkbox" data-id="s10-1"> Ligações revisadas</label>
<label><input type="checkbox" data-id="s10-2"> LED e braço funcionando</label>
<label><input type="checkbox" data-id="s10-3"> Teste prolongado sem falhas</label>
<label><input type="checkbox" data-id="s10-4"> Registro de teste iniciado</label>
</div>

[Próximo: Circuito e eletrônica :material-arrow-right:](../electronics/index.md){ .md-button .md-button--primary }
