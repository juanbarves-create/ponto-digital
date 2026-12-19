# Ponto Digital

Aplicativo web simples para pedir corrida em Maragogipe, Bahia. Foi pensado para quem tem dificuldade com celular: botões grandes, fonte grande, uma pergunta por tela e nenhum cadastro. No final, o pedido chega pronto no WhatsApp do motorista.

## Como funciona

O fluxo tem quatro telas:

1. **Nome:** quem está chamando.
2. **Localização:** um ponto de referência digitado pela pessoa, sem GPS.
3. **Destino:** locais frequentes com preço fechado, ou outro lugar digitado.
4. **Confirmação:** resumo com origem, destino e valor. Ao confirmar, o WhatsApp abre com a mensagem pronta. A pessoa só toca em enviar.

## Preços

Os destinos com preço fechado ficam na lista `destinos`, dentro do bloco `CONFIG` no `index.html`:

| Destino | Valor |
| --- | --- |
| Hospital | R$ 10,00 |
| UPA | R$ 10,00 |
| Rodoviária | R$ 15,00 |

Destino fora da lista não recebe preço inventado. A tela mostra "A confirmar" e o motorista passa o valor no WhatsApp antes de sair. Se a pessoa digitar um destino da lista sem acento, como "Rodoviaria", o aplicativo reconhece e aplica o preço certo.

## Como rodar

Não há etapa de build nem dependência externa. Para testar:

```bash
python3 -m http.server 8000
```

Depois abra `http://localhost:8000` no navegador.

O aplicativo também abre direto pelo arquivo `index.html`, mas a instalação como PWA e o funcionamento offline precisam de HTTP ou HTTPS, como no GitHub Pages ou no servidor local acima.

## Como configurar

Edite apenas o bloco `CONFIG` no começo do script do `index.html`:

- `whatsapp`: número que recebe os pedidos, no formato `55` + DDD + número, só dígitos.
- `motorista.nome` e `motorista.veiculo`: aparecem na tela de confirmação.
- `destinos`: lista de locais frequentes com preço fechado. Adicione, remova ou mude valores aqui. Os botões da tela de destino são gerados a partir desta lista.

Atenção: o número de WhatsApp fica visível para quem abrir o código da página, porque o aplicativo roda no navegador da pessoa. É o número de atendimento do serviço. Se o serviço ainda não estiver no ar, considere manter o repositório privado até o lançamento.

## Estrutura

- `index.html`: páginas, estilos e lógica do fluxo, em um arquivo só.
- `manifest.json`: dados de instalação do PWA.
- `sw.js`: service worker que guarda a página e os ícones para abertura offline depois da primeira visita.
- `icon-192.png` e `icon.svg`: ícones do aplicativo.

## Limites honestos

- Não usa GPS. A localização é o ponto de referência digitado.
- Não tem servidor nem banco de dados. O pedido existe só na conversa do WhatsApp.
- Não mostra disponibilidade nem tempo de chegada em tempo real. O motorista confirma os dois no WhatsApp.
- O envio do pedido precisa de internet, porque depende do WhatsApp. Offline, o aplicativo abre, mas o pedido só sai quando a conexão volta.

## Convenção de commits

Mensagens curtas em português, dizendo o que mudou:

```text
Corrige validação do nome e do endereço
Adiciona destino com preço fechado
Atualiza README com instruções de uso
```
