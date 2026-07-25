# PromoBot Front — fluxo simplificado

Esta versão deixa apenas:

- Dashboard
- Promoções

No catálogo, cada produto possui:

- **Ver oferta**
- **Gerar promoção**

Ao clicar em **Gerar promoção**, o frontend chama:

```text
POST /api/shopee/links
```

Depois monta a mensagem com o link afiliado e disponibiliza:

- Copiar mensagem
- Enviar pelo WhatsApp

## Executar

```bash
npm install
npm run dev
```

Backend esperado em:

```text
http://localhost:8080
```
