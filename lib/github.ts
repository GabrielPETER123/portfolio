import { Repo } from "@/types/github";

export async function getRepos(): Promise<Repo[]> {
  const username = "GabrielPETER123";
  const token = process.env.GITHUB_TOKEN;

  try {
    const res = await fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=6`, {
      headers: token ? { Authorization: `token ${token}` } : {},
      next: { revalidate: 3600 }
    });

    if (!res.ok) {
      const errorData = await res.json().catch(() => ({}));
      console.error("ERREUR GITHUB DETECTÉE :");
      console.error("Code Statut :", res.status); // C'est ce chiffre qui nous dira tout
      console.error("Message :", errorData.message || res.statusText);
      return []; // Retourne un tableau vide au lieu de faire crasher le site
    }

    return res.json();
  } catch (error) {
    console.error("Erreur de connexion réseau :", error);
    return [];
  }
}