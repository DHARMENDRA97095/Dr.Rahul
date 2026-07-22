export const animalSymptomsMap = {
  Cow: [
    {
      id: "cow-1",
      symptom: "Fever & Skin Nodules / Bumps (Lumpy Skin Symptoms)",
      severity: "High",
      urgent: true,
      cause: "Possible Lumpy Skin Disease (LSD) or Viral Infection",
      action: "Isolate the cow immediately from other herd members. Apply Neem paste or antiseptic spray on nodules. Book a vet consult for antiviral and anti-inflammatory prescriptions.",
      firstAid: "Keep clean drinking water with electrolytes. Do not share milking equipment."
    },
    {
      id: "cow-2",
      symptom: "Swollen Udder, Hard Teats & Clotted Milk (Mastitis)",
      severity: "Urgent",
      urgent: true,
      cause: "Bacterial Udder Infection (Acute or Sub-clinical Mastitis)",
      action: "Milking should be done completely; strip milk into a separate container. Avoid using raw milk. Consult vet immediately for intramammary infusion and antibiotic regimen.",
      firstAid: "Apply cold compress to reduce udder swelling."
    },
    {
      id: "cow-3",
      symptom: "Bloated Abdomen (Left Side), Discomfort & Panting",
      severity: "Critical",
      urgent: true,
      cause: "Frothy Rumen Bloat / Indigestion",
      action: "Keep the cow standing with head elevated. Do not allow lying down. Give 100ml mustard oil mixed with turpentine or anti-bloat solution as emergency aid. Consult vet urgently.",
      firstAid: "Walk the cow gently; keep mouth open with a wooden tube if needed."
    },
    {
      id: "cow-4",
      symptom: "Loss of Appetite, Reduced Milk Yield & Lethargy",
      severity: "Medium",
      urgent: false,
      cause: "Simple Indigestion, Mineral Deficiency, or Worm Burden",
      action: "Check temperature. Offer fresh green fodder and mineral mixture. Schedule a non-emergency video consult.",
      firstAid: "Provide yeast bolus or herbal digestive tonic."
    }
  ],
  Dog: [
    {
      id: "dog-1",
      symptom: "Vomiting, Foul-Smelling Bloody Diarrhea & Lethargy",
      severity: "Critical",
      urgent: true,
      cause: "High risk of Canine Parvovirus or Severe Gastroenteritis",
      action: "Do not offer solid food. Withhold water for 1 hour and administer ORS/electrolytes in tiny sips. Seek immediate vet consultation for IV fluid administration.",
      firstAid: "Keep puppy warm and isolated from other dogs."
    },
    {
      id: "dog-2",
      symptom: "Frequent Scratching, Hair Loss & Red Skin Patches",
      severity: "Medium",
      urgent: false,
      cause: "Flea/Tick Allergy, Mange, or Fungal Dermatitis",
      action: "Check for ticks behind ears and paws. Use anti-tick shampoo and consult vet for spot-on oral medication.",
      firstAid: "Wipe with mild chlorhexidine wipe; avoid human soap."
    },
    {
      id: "dog-3",
      symptom: "Head Shaking, Bad Odor from Ear & Dark Discharge",
      severity: "Medium",
      urgent: false,
      cause: "Ear Mites or Otitis Externa Bacterial Infection",
      action: "Do not insert cotton buds inside ear canal. Book a vet consult for ear drop prescription.",
      firstAid: "Clean outer ear flap with cotton wool soaked in warm saline."
    },
    {
      id: "dog-4",
      symptom: "Persistent Coughing, Gagging & Wheezing",
      severity: "High",
      urgent: false,
      cause: "Kennel Cough (Infectious Tracheobronchitis) or Cardiac issue",
      action: "Isolate from other dogs. Avoid collar pressure on throat (use harness). Consult vet for cough syrup & anti-inflammatory.",
      firstAid: "Humidify room air or keep in warm well-ventilated space."
    }
  ],
  Cat: [
    {
      id: "cat-1",
      symptom: "Straining in Litter Box, Crying or Inability to Urinate",
      severity: "Critical",
      urgent: true,
      cause: "Feline Lower Urinary Tract Disease (FLUTD) / Urinary Blockage",
      action: "EMERGENCY: Blockage in male cats can be fatal within 24-48h. Connect with emergency vet immediately.",
      firstAid: "Keep cat calm; prepare for clinic visit."
    },
    {
      id: "cat-2",
      symptom: "Watery Eyes, Sneezing, Runny Nose & Loss of Appetite",
      severity: "Medium",
      urgent: false,
      cause: "Feline Upper Respiratory Infection (Cat Flu / Herpesvirus)",
      action: "Wipe eye crust with warm moist cloth. Offer warm wet food with strong aroma. Schedule vet video call.",
      firstAid: "Steam inhalation in bathroom for 10 minutes."
    }
  ],
  Goat: [
    {
      id: "goat-1",
      symptom: "Mouth Sores, High Fever & Diarrhea (PPR Symptoms)",
      severity: "Critical",
      urgent: true,
      cause: "Peste des Petits Ruminants (PPR) / Goat Plague",
      action: "Isolate affected goats immediately. Clean mouth lesions with potassium permanganate solution. Consult vet for antibiotic cover.",
      firstAid: "Provide soft gruel and clean water."
    },
    {
      id: "goat-2",
      symptom: "Pale Eye Mucosa & Weight Loss despite good feeding",
      severity: "High",
      urgent: false,
      cause: "Haemonchus contortus (Barber Pole Worm) Heavy Parasitism",
      action: "Administer targeted dewormer prescribed by vet according to weight.",
      firstAid: "Provide iron supplement and high-protein fodder."
    }
  ],
  Poultry: [
    {
      id: "poultry-1",
      symptom: "Blisters on Comb & Wattle, Gasping & Sudden Mortality",
      severity: "Critical",
      urgent: true,
      cause: "Fowl Pox or Newcastle Disease (Ranikhet Virus)",
      action: "Isolate sick birds immediately. Disinfect farm premises with lime and bleaching powder. Consult poultry specialist.",
      firstAid: "Add Vitamin C and electrolytes to flock drinking water."
    }
  ]
};
