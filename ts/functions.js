function roll20() {
  return Math.floor(Math.random() * 20) + 1;
}

function getAbilityModifier(stat) {
  return Math.floor((stat - 10) / 2);
}

function isAttackSuccessful(attackermodifier, defender) {
  const roll = roll20();
  if (roll === 20) return true;
  if (defender.armorClass <= roll + attackermodifier) return true;
  return false;
}