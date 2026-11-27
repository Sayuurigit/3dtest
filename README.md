# 3dtest

Modelos 3D (GLB) de teste: jornal "Publicações Legais" e celular com balanço patrimonial.
Empresa e números são fictícios (exemplo ilustrativo).

| Arquivo | Uso |
|---|---|
| `cena-jornal-e-celular.glb` | Cena completa (jornal + celular) para o site |
| `jornal-publicacoes-legais.glb` | Só o jornal |
| `celular-publicacoes-legais.glb` | Só o celular |
| `poster-cena.webp` | Imagem de espera exibida antes do 3D carregar |

Link para usar em sites (via jsDelivr):

```
https://cdn.jsdelivr.net/gh/Sayuurigit/3dtest@main/cena-jornal-e-celular.glb
https://cdn.jsdelivr.net/gh/Sayuurigit/3dtest@main/poster-cena.webp
```

## Code layer do Figma (giro 360°)

Este repositório também é um projeto React (Vite + React Three Fiber) que mostra a cena girando,
com fundo transparente. No Figma: ferramenta Code layer → **Clone repository** → `https://github.com/Sayuurigit/3dtest`.
O código fica em `src/App.tsx`.
