# Rota Certa

Aplicativo mobile real em **React Native + Expo** para descobrir pontos de interesse da cidade, visualizar detalhes de cada lugar e usar a **geolocalização** do dispositivo para ver sua posição atual.

## Funcionalidades entregues

- 4 telas funcionais: **Início, Lugares, Detalhes e Configurações**
- Navegação com **React Navigation**
  - **Bottom Tabs** para as telas principais
  - **Native Stack** para abrir a tela de detalhes
- Lista com **FlatList** contendo **10 itens**
- Uso de sensor do dispositivo com **Expo Location (GPS)**
- Componentes reutilizáveis
- Tema claro/escuro local
- Favoritos locais
- Interface responsiva com ícones e feedback visual

## Como executar

### 1) Instalar dependências
```bash
npm install
```

### 2) Iniciar o projeto
```bash
npx expo start
```

### 3) Abrir no celular
- Instale o app **Expo Go** no Android ou iPhone
- Conecte o celular e o computador na mesma rede
- Escaneie o QR Code exibido no terminal/browser

### 4) Dar permissão de localização
Ao abrir o app, permita o acesso à localização para testar o recurso de GPS.

## Estrutura principal

```text
src/
  components/
  context/
  data/
  hooks/
  navigation/
  screens/
  theme/
  utils/
```

## Requisitos atendidos

- Aplicativo funcional com propósito claro
- Múltiplas telas
- Navegação com parâmetros
- FlatList com mais de 10 itens
- Uso de sensor do dispositivo
- Hooks e componentização
- Estilo consistente e responsivo
