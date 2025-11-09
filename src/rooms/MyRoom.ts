import { Room, Client } from "@colyseus/core";
import { MyState, Player } from "./schema/MyState";

export class MyRoom extends Room<MyState> {
  maxClients = 4;
  state = new MyState();

  onCreate (options: any) {
    this.onMessage("look", (client, message) => {
      console.log(message.yaw);

      const player = this.state.players.get(client.sessionId);
      if (player) {
        player.yaw = message.yaw;
        player.pitch = message.pitch;
        console.log(client.sessionId, player.yaw, player.pitch)
        this.broadcast ('look', {playerId: client.sessionId, ...message})
        console.log("Updated player position:", player);
      }
    });
  }

  onJoin (client: Client, options: any) {
    const player = new Player();
    player.x = this.state.players.size;
    player.y = this.state.players.size;
    player.yaw = 0;
    player.pitch = 0;

    this.state.players.set(client.sessionId, player);
    console.log(client.sessionId, "joined!");
  }

  onLeave (client: Client, consented: boolean) {
    this.state.players.delete(client.sessionId);
    console.log(client.sessionId, "left!");
  }

  onDispose() {
    console.log("room", this.roomId, "disposing...");
  }
}
