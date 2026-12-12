# Garage 360

Plataforma automotiva em desenvolvimento.

## Requisitos
- Node.js LTS
- npm

## Executar no Windows (PowerShell)
```powershell
npm.cmd install
npm.cmd run dev
```

Abra o endereço local exibido pelo Vite (normalmente http://localhost:5173).

## Build de produção
```powershell
npm.cmd run build
```

## Estado atual
- Dashboard responsivo inicial
- Navegação visual entre módulos
- Busca local por ferramentas
- Conteúdo ilustrativo e dados de demonstração

## Próximas etapas
1. Criar fluxo real de cadastro de veículos (marca, modelo, ano, versão e motor).
2. Modelar banco PostgreSQL/Supabase.
3. Importar dados de fontes confiáveis com origem, data e aplicação.
4. Implementar compatibilidade por código OEM e critérios técnicos.
5. Adicionar diagnóstico OBD2 e biblioteca de procedimentos.

**Aviso:** os veículos e textos de demonstração não são dados técnicos validados. Não use esta versão para decidir compra de peças ou executar reparos.
