-- Seed data for development/testing
-- Sample reports to test the map functionality

INSERT INTO reports (
  type, status, species, breed, animal_name, color, size, gender,
  distinctive_features, has_collar, latitude, longitude, address, city, country,
  images, description, contact_name, contact_phone, contact_email, contact_preference,
  incident_date, expires_at
) VALUES
-- Lost dog in Paris
(
  'lost', 'active', 'dog', 'Golden Retriever', 'Max', 'Doré', 'large', 'male',
  'Cicatrice sur la patte avant droite', true,
  48.8566, 2.3522, '1 Place du Trocadéro', 'Paris', 'France',
  ARRAY['https://images.unsplash.com/photo-1552053831-71594a27632d?w=400'],
  'Max s''est échappé pendant une promenade au Trocadéro. Il est très amical mais peut être craintif avec les inconnus. Porte un collier bleu avec médaille.',
  'Marie Dupont', '+33612345678', 'marie.dupont@email.com', 'both',
  NOW() - INTERVAL '2 days', NOW() + INTERVAL '28 days'
),
-- Found cat in Lyon
(
  'found', 'active', 'cat', 'Européen', NULL, 'Tigré gris', 'medium', 'unknown',
  'Yeux verts, très câlin', false,
  45.7640, 4.8357, 'Parc de la Tête d''Or', 'Lyon', 'France',
  ARRAY['https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=400'],
  'Chat trouvé errant près du lac du Parc de la Tête d''Or. Semble bien nourri et habitué aux humains. Pas de collier ni de puce apparente.',
  'Pierre Martin', '+33698765432', NULL, 'phone',
  NOW() - INTERVAL '1 day', NOW() + INTERVAL '29 days'
),
-- Lost cat in Marseille
(
  'lost', 'active', 'cat', 'Siamois', 'Luna', 'Crème et marron', 'small', 'female',
  'Yeux bleus, très bavarde', true,
  43.2965, 5.3698, 'Vieux Port', 'Marseille', 'France',
  ARRAY['https://images.unsplash.com/photo-1592194996308-7b43878e84a6?w=400'],
  'Luna est une chatte siamoise de 3 ans. Elle s''est échappée par une fenêtre ouverte. Elle miaule beaucoup et répond à son nom.',
  'Sophie Bernard', NULL, 'sophie.b@email.com', 'email',
  NOW() - INTERVAL '5 days', NOW() + INTERVAL '25 days'
),
-- Found dog in Bordeaux
(
  'found', 'active', 'dog', 'Berger Australien', NULL, 'Merle bleu', 'medium', 'male',
  'Heterochromie (un oeil bleu, un marron)', false,
  44.8378, -0.5792, 'Place de la Bourse', 'Bordeaux', 'France',
  ARRAY['https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400'],
  'Chien trouvé sans collier près de la Place de la Bourse. Très énergique et joueur. Semble jeune (1-2 ans). Actuellement hébergé chez moi.',
  'Lucas Petit', '+33654321098', 'lucas.petit@email.com', 'both',
  NOW() - INTERVAL '3 days', NOW() + INTERVAL '27 days'
),
-- Lost rabbit in Toulouse
(
  'lost', 'active', 'rabbit', 'Nain', 'Pompom', 'Blanc et noir', 'small', 'female',
  'Oreilles tombantes, tache noire autour de l''oeil gauche', false,
  43.6047, 1.4442, 'Jardin des Plantes', 'Toulouse', 'France',
  ARRAY['https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?w=400'],
  'Pompom s''est échappée de son enclos dans le jardin. Elle est très timide mais adore les carottes. Dernière vue près du Jardin des Plantes.',
  'Emma Roux', '+33678901234', 'emma.roux@email.com', 'both',
  NOW() - INTERVAL '1 day', NOW() + INTERVAL '29 days'
);
