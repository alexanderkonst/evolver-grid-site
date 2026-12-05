import BiologicClock from "@/components/game/BiologicClock";

/**
 * The clock in the character sheet header: the same BiologicClock as the village watch (dial, Year and Day rings on a tap, the
 * «Open Equilibrium →» door under it), with its own remembered view.
 */
export const ProfileClock = ({ className, size }: { className?: string; size?: number }) => (
  <BiologicClock className={className} place="profile" size={size} />
);

export default ProfileClock;
