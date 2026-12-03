import type { Player, QuizQuestion } from "../../model/quiz";
import { GameState, NetService, PacketTypes, type ChangeGameStatePacket, type GameCodePacket, type HostGamePacket, type Packet, type PlayerJoinPacket, type QuestionShowPacket, type TickPacket } from "../net";

class HostState {
    players = $state<Player[]>([]);
    state = $state<GameState>(GameState.Lobby);
    gameCode = $state<string | null>(null);
    tick = $state<number>(0);
    currentQuestion = $state<QuizQuestion | null>(null);
}

export const hostState = new HostState();


export class HostGame {
  private net: NetService

  constructor() {
    this.net = new NetService();
    this.net.connect()
    this.net.onPacket(p => this.onPacket(p))
  }

  hostQuiz(quizId: string) {
    let packet: HostGamePacket = {
      id: PacketTypes.HostGame,
      quizId: quizId
    }

    this.net.sendPacket(packet)
  }

  start() {
    this.net.sendPacket({ id: PacketTypes.StartGame })
  }

  onPacket(packet: Packet) {
    switch (packet.id) {
      case PacketTypes.GameCode: {
        let data = packet as GameCodePacket;
        hostState.gameCode = data.code;
        break;
      }

      case PacketTypes.ChangeGameState: {
        let data = packet as ChangeGameStatePacket;
        hostState.state = data.state;
        break;
      }
      case PacketTypes.PlayerJoin: {
        let data = packet as PlayerJoinPacket;
        console.log(data)
        hostState.players = [...hostState.players, data.player];
        break;
      }
      case PacketTypes.Tick: {
        let data = packet as TickPacket;
        hostState.tick = data.tick;
        break;
      }

      case PacketTypes.QuestionShow: {
        let data = packet as QuestionShowPacket;
        hostState.currentQuestion = data.question;
        break;
      }

    }

  }

}
