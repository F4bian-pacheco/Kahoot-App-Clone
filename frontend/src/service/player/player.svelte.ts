import type { QuizQuestion } from "../../model/quiz";
import { GameState, NetService, PacketTypes, type ChangeGameStatePacket, type ConnectPacket, type Packet, type QuestionAnswerPacket, type QuestionShowPacket, type RevealAnswerPacket } from "../net";

class PlayerState {
    state = $state<GameState>(GameState.Lobby);
    currentQuestion = $state<QuizQuestion | null>(null);
    correctIndex = $state<number>(-1);
    hasAnswered = $state<boolean>(false);
    selectedIndex = $state<number>(-1);
}

export const playerState = new PlayerState();



export class PlayerGame {
  private net: NetService

  constructor() {
    this.net = new NetService()
    this.net.connect()
    this.net.onPacket(p => this.onPacket(p))
  }

  join(code: string, name: string) {
    let packet: ConnectPacket = {
      id: PacketTypes.Connect,
      code: code,
      name: name
    }
    this.net.sendPacket(packet)
  }

  answer(question: number) {
    let packet: QuestionAnswerPacket = {
      id: PacketTypes.Answer,
      question: question
    }

    playerState.selectedIndex = question;
    playerState.hasAnswered = true;
    this.net.sendPacket(packet)
  }

  onPacket(packet: Packet) {
    switch (packet.id) {
      case PacketTypes.ChangeGameState: {
        let data = packet as ChangeGameStatePacket;
        playerState.state = data.state;
        break;
      }
      case PacketTypes.QuestionShow: {
        let data = packet as QuestionShowPacket;
        playerState.currentQuestion = data.question;
        playerState.correctIndex = -1;
        playerState.hasAnswered = false;
        playerState.selectedIndex = -1;
        break;
      }
      case PacketTypes.RevealAnswer: {
        let data = packet as RevealAnswerPacket;
        playerState.correctIndex = data.correctIndex;
        break;
      }
    }

  }
}
