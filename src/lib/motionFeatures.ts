/**
 * Framer Motion animation features, loaded on demand by <LazyMotion> in
 * AppProviders. domAnimation covers everything the site uses (animate, variants,
 * exit, hover/tap, whileInView). If a component ever needs `layout` or `drag`,
 * switch this to domMax.
 */
import { domAnimation } from "framer-motion";

export default domAnimation;
