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

class Stats {
  strength: number;
  dexterity: number;
  constitution: number;
  intelligence: number;
  wisdom: number;
  charisma: number;

  constructor(...arr: number[]) {
    let i = 0;
    this.strength = arr[i++];
    this.dexterity = arr[i++];
    this.constitution = arr[i++];
    this.intelligence = arr[i++];
    this.wisdom = arr[i++];
    this.charisma = arr[i++];
  }
}

class Equipment {
  constructor() {
    this.rightWeapon = null;
    this.leftWeapon = null;
    this.helmet = null;
    this.armor = null;
    this.gloves = null;
    this.boots = null;
    this.shield = null;
  }
}

class Character {
  constructor(...args) {
    let i = 0;
    this.name = args[i++];
    this.class = args[i++];
    this.level = args[i++];
    this.stats = args[i++];
    this.health = this.calculateHealth();
    this.equipment = new Equipment();
    this.armorClass = this.culculateArmorClass();
  }
  culculateArmorClass() {
    let armorClass = 10 + getAbilityModifier(this.stats.dexterity);
    if (this.equipment.armor) {
      armorClass = this.equipment.armor.armorClass;
      if (this.equipment.armor.type === 'light') armorClass += getAbilityModifier(this.stats.dexterity);
      if (this.equipment.armor.type === 'medium') {
        let bonus = getAbilityModifier(this.stats.dexterity);
        if (bonus > 1) bonus = 2;
        armorClass += bonus;
      }
    }
    if (this.equipment.shield) armorClass += this.equipment.shield.armorClass;
    return armorClass;
  }
  addEqipment(type, item) {
    this.equipment[type] = allArmor[item];
    this.armorClass = this.culculateArmorClass();
  }
  calculateHealth() {
    return (
      baseHealth[this.class] + getAbilityModifier(this.stats.constitution) + 
      (perLevelHealth[this.class] + getAbilityModifier(this.stats.constitution)) * (this.level - 1)
    );
  }
  update() {
    this.health = this.calculateHealth();
    this.armorClass = this.culculateArmorClass();
  }
}

class Monster {
  constructor(name, level, health, damageStat, armorClass) {
    this.name = name;
    this.level = level;
    this.health = health;
    this.damageStat = damageStat;
    this.armorClass = armorClass;
  }
}

// DATA

const allArmor: { string: Armor} = {};

allArmor.armor_light_1 = new Armor('Стёганый Доспех', 'light', 11, true, 5);
allArmor.armor_light_2 = new Armor('Кожаный Доспех', 'light', 11, false, 10);
allArmor.armor_light_3 = new Armor('Проклёпанный кожаный Доспех', 'light', 12, false, 45);
allArmor.armor_medium_1 = new Armor('Шкурный Доспех', 'medium', 12, false, 10);
allArmor.armor_medium_2 = new Armor('Кольчужная рубаха', 'medium', 13, false, 50);
allArmor.armor_medium_3 = new Armor('Шкурный Доспех', 'medium', 14, true, 50);
allArmor.armor_medium_4 = new Armor('Шкурный Доспех', 'medium', 14, false, 400);
allArmor.armor_medium_5 = new Armor('Шкурный Доспех', 'medium', 15, false, 750);
allArmor.armor_heavy_1 = new Armor('Колечный Доспех', 'heavy', 14, true, 30);
allArmor.armor_heavy_2 = new Armor('Кольччжный Доспех', 'heavy', 16, true, 75);
allArmor.armor_heavy_3 = new Armor('Составной Доспех', 'heavy', 17, true, 200);
allArmor.armor_heavy_4 = new Armor('Латный Доспех', 'heavy', 18, true, 1500);
allArmor.shield_1 = new Armor('Деревянный щит', 'shield', 2, false, 10);

const baseHealth = {
  human: 8,
  barbarian: 12,
  elf: 8,
  dwarf: 8,
  beastman: 10,
  dragon: 10
}

const perLevelHealth = {
  human: 6,
  barbarian: 10,
  elf: 6,
  dwarf: 6,
  beastman: 8,
  dragon: 8
}

const allMonsters = {};

allArmor.monster_1_1 = new Monster('Goblin', 1, 8, 14, 15);