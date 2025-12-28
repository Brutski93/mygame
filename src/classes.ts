class Armor {
  name: string;
  type: string;
  armorClass: number;
  noise: boolean;
  price: number;

  constructor(name: string, type: string, armorClass: number, noise: boolean, price: number) {
    this.name = name;
    this.type = type;
    this.armorClass = armorClass;
    this.noise = noise;
    this.price = price;
  }
}