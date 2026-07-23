export type EditorialSection = {
    publication: string;
    title: string;
    images: { url: string; alt: string }[];
  };
  
  export const editorialSections: EditorialSection[] = [
    {
      publication: "Stories",
      title: "Agege",
      images: [
        {
          url: "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=900&q=80",
          alt: "Sunlight breaking through a dense palm canopy",
        },
        {
          url: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=80",
          alt: "Two children sitting together on a porch",
        },
        {
          url: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=900&q=80",
          alt: "Close-up of hands sifting small berries",
        },
      ],
    },
    {
      publication: "Street",
      title: "Mowe",
      images: [
        {
          url: "https://images.unsplash.com/photo-1470770903676-69b98201ea1c?auto=format&fit=crop&w=900&q=80",
          alt: "Wide view of a river meeting the sea at dawn",
        },
        {
          url: "https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?auto=format&fit=crop&w=900&q=80",
          alt: "Dense green riverbank foliage",
        },
        {
          url: "https://images.unsplash.com/photo-1441260038675-7329ab4cc264?auto=format&fit=crop&w=900&q=80",
          alt: "Silhouetted mountain landscape at twilight",
        },
      ],
    },
    {
      publication: "Exhibitions",
      title: "Opic",
      images: [
        {
          url: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=900&q=80",
          alt: "Stilt houses reflected in floodwater",
        },
        {
          url: "https://images.unsplash.com/photo-1490730141103-6cac525144ec?auto=format&fit=crop&w=900&q=80",
          alt: "A boat moving through a flooded waterway at sunset",
        },
        {
          url: "https://images.unsplash.com/photo-1487730116645-74489c95b41b?auto=format&fit=crop&w=900&q=80",
          alt: "Children playing on a submerged walkway",
        },
      ],
    },
    {
      publication: "documentary",
      title: "Tinubu",
      images: [
        {
          url: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=900&q=80",
          alt: "Woven textile detail lit by window light",
        },
        {
          url: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=900&q=80",
          alt: "Portrait of a weaver at her loom",
        },
        {
          url: "https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&w=900&q=80",
          alt: "Natural dye pigments laid out to dry",
        },
      ],
    },
  ];
  