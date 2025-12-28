export function roll20(): number {
  return Math.floor(Math.random() * 20) + 1;
}

export function getAbilityModifier(stat: number): number {
  return Math.floor((stat - 10) / 2);
}

export function isAttackSuccessful(attackermodifier: number, defender: any) {
  const roll = roll20();
  if (roll === 20) return true;
  if (defender.armorClass <= roll + attackermodifier) return true;
  return false;
}