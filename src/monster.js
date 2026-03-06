export class Monster {
  constructor() {
    this.name = "Goblin";
    this.hp = 100;
    this.attackPower = 5;
  }

  attack(target) {
    const damage = Math.floor(Math.random() * this.attackPower) + 1;
    target.hp -= damage;
    return damage;
  }
}