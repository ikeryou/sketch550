import { Color, Mesh, MeshBasicMaterial, SphereGeometry } from "three";
import { MyObject3D } from "./webgl/myObject3D";
import { Util } from "./libs/util";
import { Func } from "./core/func";

export class Motion extends MyObject3D {
  private _balls: Array<{
    mesh: Mesh
    cnt: number
    noise: number
  }> = [];

  constructor() {
    super();

    let i = 0
    const num = 10
    while (i < num) {
      const color = new Color(Util.random(0, 1), Util.random(0, 1), Util.random(0, 1))
      const seg = Util.randomInt(16, 64)
      const ball = new Mesh(
        new SphereGeometry(0.5, seg, seg),
        new MeshBasicMaterial({color:color})
      )
      this.add(ball)
      this._balls.push({
        mesh: ball,
        cnt: 0,
        noise: Util.random(0.1, 2)
      })
      i++
    }

    this._update()
  }


  public reset(): void {
    for (const ball of this._balls) {
      const color = new Color(Util.random(0, 1), Util.random(0, 1), Util.random(0, 1))
      ;(ball.mesh.material as MeshBasicMaterial).color = color
    }
  }


  public getColor(): Color {
    return (Util.randomArr(this._balls).mesh.material as MeshBasicMaterial).color as Color
  }


  protected _update(): void {
    super._update();

    const sw = Math.min(Func.sw(), Func.sh())

    for (const ball of this._balls) {
      ball.cnt += 0.5
      const s = sw * 0.5 * Util.map(Math.sin(ball.cnt * 0.10 * ball.noise), 0.1, 3.5, -1, 1)
      ball.mesh.scale.set(s, s, s)

      const rad = sw * 0.25
      ball.mesh.position.x = Math.sin(ball.cnt * 0.30 * ball.noise) * rad
      ball.mesh.position.y = Math.cos(ball.cnt * 0.10 * ball.noise) * rad
    }
  }
}