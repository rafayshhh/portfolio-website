import { permanentRedirect } from "next/navigation";

export default function LegacyModsRedirectPage() {
  permanentRedirect("/minecraft/mods");
}
