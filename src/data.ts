import { roll20, isAttackSuccessful, getAbilityModifier } from './functions';


type armorType = 'light' | 'medium' | 'heavy';
type race = 'Barbarian' | 'Elf' | 'Human' | 'Dwarf' | 'Dragon' | 'Beastman';
type equipment = Armor | Weapon | Shield;
type equipmentType = 'Armor' | 'Weapon' | 'Shield';
type entity = Character | Monster;
type weaponType = 'sword' | 'mace' | 'greatsword' | 'warhammer' | 'spear' | 'dagger';

class Weapon {
  name: string;
  equipmentType: equipmentType;
  type: weaponType;
  // armorClass: number;
  price: number;

  constructor(name: string, type: weaponType, price: number) {
    this.name = name;
    this.type = type;
    // this.armorClass = armorClass;
    this.price = price;
    this.equipmentType = 'Weapon';
  }
}

class Armor {
  name: string;
  equipmentType: equipmentType;
  type: armorType;
  armorClass: number;
  noise: boolean;
  price: number;

  constructor(name: string, type: armorType, armorClass: number, noise: boolean, price: number) {
    this.name = name;
    this.type = type;
    this.armorClass = armorClass;
    this.noise = noise;
    this.price = price;
    this.equipmentType = 'Armor';
  }
}

class Shield {
  name: string;
  type: string;
  armorClass: number;
  price: number;
  equipmentType: equipmentType;

  constructor(name: string, armorClass: number, price: number) {
    this.name = name;
    this.type = 'shield';
    this.armorClass = armorClass;
    this.price = price;
    this.equipmentType = 'Shield';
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
    this.strength = arr[i++] || 10;
    this.dexterity = arr[i++] || 10;
    this.constitution = arr[i++] || 10;
    this.intelligence = arr[i++] || 10;
    this.wisdom = arr[i++] || 10;
    this.charisma = arr[i++] || 10;
  }
}

class Equipment {
  rightWeapon: Weapon | null;
  leftWeapon: Weapon | Shield | null;
  helmet: any;
  armor: Armor | null;
  gloves: any;
  boots: any;
  shield: Shield | null;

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
  name: string;
  race: race;
  level: number;
  stats: Stats;
  health: number;
  armorClass: number;
  equipment: Equipment;

  constructor(name: string, race: race, level: number, stats: Stats) {
    this.name = name;
    this.race = race;
    this.level = level;
    this.stats = stats;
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
  addEqipment(item: equipment) {
    if (item.equipmentType === 'Armor') this.equipment.armor = item;
    if (item.equipmentType === 'Shield') this.equipment.shield = item;
    if (item.equipmentType === 'Weapon') this.equipment.rightWeapon = item;
    this.armorClass = this.culculateArmorClass();
  }
  calculateHealth() {
    return (
      baseHealth[this.race] + getAbilityModifier(this.stats.constitution) + 
      (perLevelHealth[this.race] + getAbilityModifier(this.stats.constitution)) * (this.level - 1)
    );
  }
  update() {
    this.health = this.calculateHealth();
    this.armorClass = this.culculateArmorClass();
  }
}

class Monster {
  name: string;
  level: number;
  health: number;
  armorClass: number;
  damageStat: number;

  constructor(name: string, level: number, health: number, damageStat: number, armorClass: number) {
    this.name = name;
    this.level = level;
    this.health = health;
    this.damageStat = damageStat;
    this.armorClass = armorClass;
  }
}

// DATA
const baseHealth = {
  Human: 8,
  Barbarian: 12,
  Elf: 8,
  Dwarf: 8,
  Beastman: 10,
  Dragon: 10
}

const perLevelHealth = {
  Human: 6,
  Barbarian: 10,
  Elf: 6,
  Dwarf: 6,
  Beastman: 8,
  Dragon: 8
}

const allArmor: Record<string, Armor> = {};
const allShields: Record<string, Shield> = {};
const allMonsters: Record<string, Monster> = {};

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

allShields.shield_1 = new Shield('Деревянный щит', 2, 10);

allMonsters.monster_1_1 = new Monster('Goblin', 1, 8, 14, 15);