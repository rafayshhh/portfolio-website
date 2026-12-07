import { MetadataRoute } from "next";
import { ANDROID_APPS } from "@/data/apps";
import { MINECRAFT_MODS, MINECRAFT_PLUGINS, MINECRAFT_RESOURCE_PACKS } from "@/data/mods";
import { SOFTWARE_PROJECTS } from "@/data/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://rafayshhh.site").replace(/\/+$/, "");

  const toAbsUrl = (path?: string) => {
    if (!path) return null;
    if (path.startsWith("http")) return path;
    return `${baseUrl}${path.startsWith("/") ? path : `/${path}`}`;
  };

  const uniqueImages = (paths: Array<string | undefined>): string[] | undefined => {
    const urls = Array.from(
      new Set(paths.map(toAbsUrl).filter((u): u is string => Boolean(u)))
    );
    return urls.length > 0 ? urls : undefined;
  };

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}`,
      changeFrequency: "weekly",
      priority: 1.0,
      images: [`${baseUrl}/images/banner.jpg`, `${baseUrl}/images/avatar.jpg`],
    },
    {
      url: `${baseUrl}/minecraft`,
      changeFrequency: "weekly",
      priority: 0.95,
      images: [`${baseUrl}/images/minecraft/mods/shhh-builder/banner.jpg`],
    },
    {
      url: `${baseUrl}/minecraft/mods`,
      changeFrequency: "weekly",
      priority: 0.95,
      images: [`${baseUrl}/images/minecraft/mods/shhh-brightness-toggle/1.jpg`],
    },
    {
      url: `${baseUrl}/apps`,
      changeFrequency: "weekly",
      priority: 0.9,
      images: [`${baseUrl}/images/apps/calculator/hero_showcase.png`],
    },
    {
      url: `${baseUrl}/projects`,
      changeFrequency: "weekly",
      priority: 0.9,
      images: [`${baseUrl}/images/banner.jpg`],
    },
    {
      url: `${baseUrl}/experience`,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${baseUrl}/socials`,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/contact`,
      changeFrequency: "monthly",
      priority: 0.75,
    },
  ];

  // Include Plugins / Resource Packs hubs only when real entries exist
  if (MINECRAFT_PLUGINS.length > 0) {
    staticRoutes.push({
      url: `${baseUrl}/minecraft/plugins`,
      changeFrequency: "monthly",
      priority: 0.75,
    });
  }

  if (MINECRAFT_RESOURCE_PACKS.length > 0) {
    staticRoutes.push({
      url: `${baseUrl}/minecraft/resource-packs`,
      changeFrequency: "monthly",
      priority: 0.75,
    });
  }

  const modRoutes: MetadataRoute.Sitemap = MINECRAFT_MODS.map((mod) => ({
    url: `${baseUrl}/minecraft/mods/${mod.id}`,
    changeFrequency: "weekly",
    priority: 0.9,
    images: uniqueImages([mod.icon, ...(mod.gallery?.map((g) => g.src) ?? [])]),
  }));

  const pluginRoutes: MetadataRoute.Sitemap = MINECRAFT_PLUGINS.map((plugin) => ({
    url: `${baseUrl}/minecraft/plugins/${plugin.id}`,
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  const packRoutes: MetadataRoute.Sitemap = MINECRAFT_RESOURCE_PACKS.map((pack) => ({
    url: `${baseUrl}/minecraft/resource-packs/${pack.id}`,
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  const appRoutes: MetadataRoute.Sitemap = ANDROID_APPS.map((app) => ({
    url: `${baseUrl}/apps/${app.id}`,
    changeFrequency: "weekly",
    priority: 0.88,
    images: uniqueImages([app.image, ...(app.gallery?.map((g) => g.src) ?? [])]),
  }));

  const projectRoutes: MetadataRoute.Sitemap = SOFTWARE_PROJECTS.map((project) => ({
    url: `${baseUrl}/projects/${project.id}`,
    changeFrequency: "weekly",
    priority: 0.85,
    images: uniqueImages([project.image, ...(project.gallery?.map((g) => g.src) ?? [])]),
  }));

  return [
    ...staticRoutes,
    ...modRoutes,
    ...pluginRoutes,
    ...packRoutes,
    ...appRoutes,
    ...projectRoutes,
  ];
}
