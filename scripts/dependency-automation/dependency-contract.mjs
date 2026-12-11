export function intakeContractSlot(policy) {
  return `<!-- dependency-intake:${policy.slot}:start -->\n\nDependency versions and integrity are verified from manifests and lockfiles.\nRoutine version updates do not require changes to this specification contract.\n\n<!-- dependency-intake:${policy.slot}:end -->`;
}
