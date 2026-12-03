package service

import (
	"fmt"
	"math/rand"
	"strconv"
	"time"

	"github.com/gofiber/contrib/websocket"
	"github.com/google/uuid"
	"quiz.com/quiz/internal/entity"
)

type Player struct {
	Id         uuid.UUID       `json:"id"`
	Name       string          `json:"name"`
	Connection *websocket.Conn `json:"-"`
	Answered   bool            `json:"-"`
}

type GameState int

const (
	LobbyState GameState = iota
	PlayState
	RevealState
	EndState
)

type Game struct {
	Id              uuid.UUID
	Quiz            entity.Quiz
	CurrentQuestion int
	Code            string
	State           GameState
	Ended           bool
	Time            int
	Players         []*Player

	Host       *websocket.Conn
	netService *NetService
}

func generateCode() string {
	return strconv.Itoa((100000 + rand.Intn(900000)))
}

func newGame(quiz entity.Quiz, host *websocket.Conn, netService *NetService) Game {
	return Game{
		Id:              uuid.New(),
		Quiz:            quiz,
		CurrentQuestion: -1,
		Code:            generateCode(),
		Players:         []*Player{},
		Time:            60,
		State:           LobbyState,
		Host:            host,
		netService:      netService,
	}
}

func (g *Game) Start() {
	g.ChangeState(PlayState)
	g.NextQuestion()

	go func() {
		for {
			g.Tick()
			time.Sleep(time.Second)
		}
	}()

}

func (g *Game) NextQuestion() {
	g.CurrentQuestion++

	if g.CurrentQuestion >= len(g.Quiz.Questions) {
		g.End()
		return
	}

	g.ChangeState(PlayState)
	g.Time = 60

	g.BroadcastPacket(QuestionShowPacket{
		Question: g.Quiz.Questions[g.CurrentQuestion],
	}, true)
}

func (g *Game) Reveal() {
	g.Time = 10
	g.ChangeState(RevealState)

	// Enviar a los jugadores cuál era la respuesta correcta
	question := g.Quiz.Questions[g.CurrentQuestion]
	correctIndex := g.getCorrectIndex(question)

	g.netService.SendPacketToPlayers(g, RevealAnswerPacket{
		QuestionIndex: g.CurrentQuestion,
		CorrectIndex:  correctIndex,
	})
}

func (g *Game) Tick() {
	g.Time--
	g.netService.SendPacket(g.Host, TickPacket{
		Tick: g.Time,
	})
	fmt.Println("tick")

	if g.Time <= 0 {
		fmt.Println("Time is up, revealing results")
		switch g.State {
		case PlayState:
			{
				g.Reveal()
				break
			}
		case RevealState:
			{
				g.NextQuestion()
				break
			}
		}
	}
}
func (g *Game) ChangeState(state GameState) {
	g.State = state
	g.BroadcastPacket(ChangeGameStatePacket{
		State: state,
	}, true)
}

func (g *Game) BroadcastPacket(packet any, includeHost bool) error {
	for _, player := range g.Players {
		err := g.netService.SendPacket(player.Connection, packet)
		if err != nil {
			return err
		}
	}
	if includeHost {
		err := g.netService.SendPacket(g.Host, packet)
		if err != nil {
			return err
		}
	}
	return nil
}

func (g *Game) OnPlayerJoin(name string, connection *websocket.Conn) {
	fmt.Println(name, " joined the game")

	player := Player{
		Id:         uuid.New(),
		Name:       name,
		Connection: connection,
	}

	g.Players = append(g.Players, &player)

	g.netService.SendPacket(connection, ChangeGameStatePacket{
		State: g.State,
	})

	g.netService.SendPacket(g.Host, PlayerJoinPacket{
		Player: player,
	})
}

func (g *Game) getCorrectIndex(question entity.QuizQuestion) int {
	for i, choice := range question.Choices {
		if choice.Correct {
			return i
		}
	}
	return -1
}

func (g *Game) getAnsweredPlayers() []*Player {
	players := []*Player{}

	for _, player := range g.Players {
		if player.Answered {
			players = append(players, player)
		}
	}
	return players
}

func (g *Game) OnPlayerAnswer(question int, player *Player) {
	player.Answered = true

	if len(g.getAnsweredPlayers()) == len(g.Players) {
		fmt.Println("All players answered, revealing results")
		g.Reveal()
	}
}

func (g *Game) End() {
	g.Ended = true
	g.ChangeState(EndState)
}
