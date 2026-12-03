# Kahoot App Clone

Clon de [Kahoot](https://kahoot.com/) en tiempo real: un anfitrión (host) crea una partida, los jugadores se unen con un código y responden preguntas con opciones. La sincronización entre todos los clientes se hace mediante **WebSockets**.

## Stack

| Capa | Tecnologías |
|------|-------------|
| **Backend** | Go 1.23.2 · Fiber (fiber/v2 v2.52.16 + websocket v1.3.4) · MongoDB (mongo-driver v1.17.10) · Google UUID |
| **Frontend** | Svelte 5 · Vite 8 · TypeScript · Tailwind CSS 4 · svelte-spa-router |
| **Base de datos** | MongoDB 8 (vía Docker Compose, base `quiz`, colección `quizzes`) |

## Estructura del proyecto

```
Kahoot-App-Clone/
├── backend/
│   ├── cmd/quiz/quiz.go          # Punto de entrada (main)
│   └── internal/
│       ├── app.go                # Configura DB, servicios y servidor HTTP (puerto 3000)
│       ├── controller/
│       │   ├── quiz.go           # Endpoints REST de quizzes
│       │   └── ws.go             # Manejo de conexiones WebSocket
│       ├── service/
│       │   ├── quiz.go           # Lógica de negocio de quizzes
│       │   ├── net.go            # Protocolo de red / enrutado de paquetes
│       │   └── game.go           # Estado del juego (lobby, jugar, revelar, fin)
│       ├── collection/quiz.go    # Acceso a MongoDB
│       └── entity/               # Modelos (quiz, game)
├── frontend/
│   ├── src/
│   │   ├── model/quiz.ts         # Tipos compartidos (Quiz, Player, COLORS...)
│   │   ├── service/
│   │   │   ├── net.ts            # Cliente WebSocket + tipos de paquete
│   │   │   ├── host/host.ts      # Lógica del anfitrión
│   │   │   └── player/player.ts  # Lógica del jugador
│   │   ├── views/
│   │   │   ├── host/             # HostView, HostLobbyView, HostPlayView, HostQuizListview
│   │   │   └── player/           # PlayerView, PlayerJoinView, PlayerLobbyView, PlayerPlayView
│   │   └── lib/                  # Componentes (Button, QuizCard, QuizChoiceCard, PlayerNameCard...)
│   └── ...
└── calls.mongodb.js              # Consultas sueltas de referencia para MongoDB
```

## Cómo funciona

### Flujo general
1. El **anfitrión** entra a `/#/host` (o pulsa "Ser anfitrión" en la pantalla de inicio), ve la lista de quizzes (vía `GET /api/quizzes`) y elige uno.
2. El backend crea una `Game` con un **código aleatorio de 6 dígitos** (`generateCode`) y el estado `Lobby`.
3. Los **jugadores** entran a `/#/play` (o pulsa "Jugar" en la pantalla de inicio), escriben el código y su nombre, y se conectan al WebSocket.
4. El anfitrión presiona **Start Game**.
5. Las preguntas se muestran con un **temporizador** (60s por pregunta). Cuando el tiempo se agota (o todos responden), se **revelan** las respuestas (verde = correcta, rojo = incorrecta) durante 10s y se pasa a la siguiente.
6. Al terminar las preguntas, el juego pasa al estado `End`.

### Estados del juego (`GameState`)
```
Lobby  →  Play  →  Reveal  →  (siguiente pregunta o End)
```

### Protocolo de red (WebSockets)
Los paquetes son binarios: **el primer byte es el ID del paquete** y el resto es el JSON serializado.

| ID (hex) | Packet | Dirección | Descripción |
|----------|--------|-----------|-------------|
| `0x00` | `ConnectPacket` | jugador → server | Unirse a partida con `code` y `name` |
| `0x01` | `HostNamePacket` | host → server | Crear partida con `quizId` |
| `0x02` | `QuestionShowPacket` | server → host/jugadores | Mostrar pregunta actual |
| `0x03` | `ChangeGameStatePacket` | server → todos | Cambiar estado del juego |
| `0x04` | `PlayerJoinPacket` | server → host | Un jugador nuevo se unió |
| `0x05` | `StartGamePacket` | host → server | Iniciar partida |
| `0x06` | `TickPacket` | server → host | Tick del temporizador |
| `0x07` | `QuestionAnswerPacket` | jugador → server | El jugador responde (`question` = índice) |
| `0x08` | `GameCodePacket` | server → host | Código de la partida creada |
| `0x09` | `RevealAnswerPacket` | server → jugadores | Índice de la respuesta correcta |

## Cómo correrlo

### Requisitos
- Go 1.23+
- Node.js 20.19+ (o Bun)
- Docker (para MongoDB)

### Base de datos (MongoDB)
```bash
cd ~/Kahoot-App-Clone
docker compose up -d
# MongoDB queda disponible en localhost:27017
```

### Backend
```bash
cd backend
go run ./cmd/quiz
# Escucha en http://localhost:3000
```

### Frontend
```bash
cd frontend
npm install   # o bun install
npm run dev   # o bun run dev
```

### Rutas del frontend
> ⚠️ El router usa **hash-based routing**: debes incluir `/#` en la URL.

- `http://localhost:5173/#/` → **Inicio** (elegir jugar u host)
- `http://localhost:5173/#/play` → vista del **jugador**
- `http://localhost:5173/#/host` → vista del **anfitrión**

---

## Estado actual del proyecto

> Última actualización del repositorio: commit `3a0ab93` (rama `main`).

### ✅ Lo que ya funciona
- Backend con Fiber + WebSockets + MongoDB.
- Protocolo de red binario completo (8 tipos de paquetes).
- Flujo del juego: lobby → play → reveal → siguiente/end, con temporizador.
- Frontend con rutas para host y jugador.
- Anfitrión: lista quizzes, crea partida, ve jugadores y código, juega preguntas.
- Jugador: se une con código/nombre, ve el estado del lobby y responde.

### 🚧 Pendiente / por terminar
- [x] ~~**Enviar el código de partida al host.**~~ ✅ Resuelto: nuevo paquete `GameCodePacket` (id 8).
- [x] ~~**Revelar la respuesta al jugador.**~~ ✅ Resuelto: nuevo paquete `RevealAnswerPacket` (id 9) y `PlayerPlayView` colorea correcto/incorrecto.
- [x] ~~**Sincronizar preguntas con los jugadores.**~~ ✅ Resuelto: `QuestionShowPacket` ahora se envía a todos (host + jugadores).
- [x] ~~**`PlayerPlayView` muestra "X" en lugar de opciones reales.**~~ ✅ Resuelto: ahora muestra la pregunta y las opciones reales.
- [ ] **Limpiar/eliminar las partidas terminadas** (no hay `OnDisconnect`; el código está comentado en `ws.go`).
- [ ] **Frontend sin terminar:**
  - `HostPlayView` tiene un `<img>` vacío (placeholder).
  - `PlayerLobbyView` / mensaje de lobby es un texto de prueba.
- [ ] **CRUD de quizzes incompleto.** Solo existe `GET /api/quizzes`; los endpoints `GetQuizById` y `UpdateQuizById` están comentados en `app.go` (y no hay endpoints de creación).
- [ ] **Manejo de errores en `GetQuizById`** (`collection/quiz.go`): si no encuentra el documento devuelve `nil, nil` + `err` de decode, lo que puede dar errores confusos.

## Notas útiles
- `calls.mongodb.js` son consultas de referencia para MongoDB (base `quiz`).
- El puerto del backend está hardcodeado en `app.go` (`:3000`) y en el frontend (`ws://localhost:3000/ws`).
- Las respuestas correctas (`QuizChoice.correct`) se envían **al cliente**, lo que permitiría a un jugador hacer trampa (se podría filtrar en el backend en una versión de producción).
