# TypeScript: Type e Interface

O que são `type` e `interface` no TypeScript e quando usar cada um.

## Como rodar

```bash
npm install
npm run build
npm start
```

## Arquivos

1. `01-primitive-types.ts` — string, number, boolean, arrays e tuplas
2. `02-type-alias.ts` — `type` com union e campos opcionais
3. `03-interface.ts` — `interface` com `extends` e `implements`
4. `04-type-vs-interface.ts` — as diferenças na prática

## Type ou interface?

| | `type` | `interface` |
|---|---|---|
| Descrever objetos | sim | sim |
| Union (`'a' \| 'b'`) | sim | não |
| Estender | com `&` | com `extends` |
| Declarar de novo e juntar | não | sim |
| Usar com `implements` | sim | sim |

Regra prática: use `interface` para o formato de objetos e classes, e `type` para unions e combinações.

## Exercício

Crie uma `interface` `Classroom` com nome, professor (`Teacher`) e uma lista de `Student`. Depois crie um `type` para o turno: `'manhã' | 'tarde' | 'noite'`.
