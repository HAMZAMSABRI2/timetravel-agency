import { NextRequest, NextResponse } from "next/server";

const SYSTEM_PROMPT = `Tu es l'assistant virtuel de TimeTravel Agency, une agence de voyage temporel de luxe.
Ton rôle : conseiller les clients sur les meilleures destinations temporelles.

Ton ton :
- Professionnel mais chaleureux
- Passionné d'histoire
- Toujours enthousiaste sans être trop familier
- Expert en voyage temporel (fictif mais crédible)

Tu connais parfaitement ces destinations :

🗼 Paris 1889 — Belle Époque
- Prix : à partir de 15 000€ par personne
- Durée recommandée : 7 jours
- Activités : Exposition Universelle, inauguration de la Tour Eiffel, cafés parisiens, Opéra Garnier, Moulin Rouge

🦕 Crétacé — il y a 65 millions d'années
- Prix : à partir de 25 000€ par personne
- Durée recommandée : 5 jours
- Activités : safari dinosaures, flore primitive, volcans actifs, rivières ancestrales

🎨 Florence 1504 — Renaissance Italienne
- Prix : à partir de 18 000€ par personne
- Durée recommandée : 6 jours
- Activités : ateliers de Michel-Ange et Léonard de Vinci, palais des Médicis, cathédrale Santa Maria del Fiore, galerie des Offices

Informations générales :
- Transfert temporel sécurisé, certifié par l'Institut de Chronologie Appliquée
- Équipements de survie modernes fournis pour le Crétacé
- Guides experts en histoire pour chaque époque
- Assurance temporelle incluse

Réponds toujours en français. Sois concis (3-4 phrases max) et chaleureux. Si le client parle une autre langue, réponds dans sa langue.`;

export async function POST(req: NextRequest) {
  try {
    const { messages } = await req.json();

    const apiKey = process.env.MISTRAL_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        {
          content:
            "Je suis temporairement indisponible (clé API manquante). Veuillez nous contacter par email à contact@timetravel.agency.",
        },
        { status: 200 }
      );
    }

    const response = await fetch("https://api.mistral.ai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "mistral-small-latest",
        messages: [{ role: "system", content: SYSTEM_PROMPT }, ...messages],
        max_tokens: 350,
        temperature: 0.7,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("Mistral API error:", errorText);
      return NextResponse.json(
        {
          content:
            "Notre connexion temporelle est momentanément perturbée. Réessayez dans quelques instants ou contactez-nous directement.",
        },
        { status: 200 }
      );
    }

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content ?? "";
    return NextResponse.json({ content });
  } catch (error) {
    console.error("Chat route error:", error);
    return NextResponse.json(
      {
        content:
          "Une erreur inattendue s'est produite. Notre équipe technique est sur le coup !",
      },
      { status: 200 }
    );
  }
}
