-- ============================================================
-- Meadow & Paw — seed catalog (run after migrations)
-- Adjust prices/names to your real stock. Image path is the
-- filename inside the `product-images` storage bucket, or a
-- full https:// URL.
-- ============================================================

insert into public.categories (name, slug, description, image_url) values
  ('Dry Food', 'dry-food', 'Complete kibble for everyday nutrition and dental health.', 'dry.svg'),
  ('Wet Food', 'wet-food', 'Rich, moisture-packed meals cats adore.', 'wet.svg'),
  ('Treats & Snacks', 'treats-snacks', 'Small rewards for good cats (which is all of them).', 'treats.svg'),
  ('Kitten Food', 'kitten-food', 'Growth-stage formulas for little whiskers.', 'kitten.svg'),
  ('Health & Care', 'health-care', 'Herbs, supplements and care essentials.', 'health.svg');

insert into public.products
  (name, slug, description, price, compare_at_price, category_id, images, stock, is_active, tags)
select
  v.name, v.slug, v.description, v.price, v.compare_at_price,
  c.id, v.images, v.stock, v.is_active, v.tags
from (values
  ('Chicken Feast Dry Food 1.5kg', 'chicken-feast-dry-1-5kg',
   'Farm-sourced chicken kibble packed with protein. Crisp texture helps clean teeth while your cat enjoys every bowl.',
   1150, 1350, 'dry-food', array['dry.svg'], 40, true, array['chicken','high-protein','best-seller']),
  ('Ocean Fish Adult Kibble 2kg', 'ocean-fish-adult-kibble-2kg',
   'Fresh ocean fish blend with omega-3 for a glossy coat and healthy skin.',
   1290, null, 'dry-food', array['dry-2.svg'], 35, true, array['fish','omega-3']),
  ('Grain-Free Turkey Recipe 1kg', 'grain-free-turkey-recipe-1kg',
   'Grain-free turkey recipe, gentle on sensitive tummies. No fillers, no compromise.',
   980, 1240, 'dry-food', array['dry-3.svg'], 28, true, array['grain-free','turkey']),
  ('Salmon Pate in Gravy 85g', 'salmon-pate-in-gravy-85g',
   'Silky salmon pate in a savoury gravy. Six elegant little tins per pack.',
   130, 160, 'wet-food', array['wet.svg'], 60, true, array['salmon','pate','popular']),
  ('Chicken & Duck Trio 80g', 'chicken-duck-trio-80g',
   'A gourmet trio of chicken varieties your cat will demand again and again.',
   140, null, 'wet-food', array['wet-2.svg'], 45, true, array['chicken','duck']),
  ('Wholesome Veggie Stew 70g', 'wholesome-veggie-stew-70g',
   'Slow-cooked stew with tender cuts and gentle vegetables for delicate cats.',
   120, null, 'wet-food', array['wet-3.svg'], 32, true, array['veg','light']),
  ('Freeze-Dried Chicken Treats 100g', 'freeze-dried-chicken-treats-100g',
   '100% real chicken, freeze-dried to a satisfying crunch. One ingredient only.',
   450, 520, 'treats-snacks', array['treats.svg'], 50, true, array['chicken','high-value']),
  ('Tuna Flakes Snack 60g', 'tuna-flakes-snack-60g',
   'Gentle tuna flakes for training and spoiling. The perfect pocket-sized reward.',
   260, null, 'treats-snacks', array['treats-2.svg'], 55, true, array['tuna','training']),
  ('Crunchy Catnip Bites 90g', 'crunchy-catnip-bites-90g',
   'Crunchy bites filled with catnip for happy, playful afternoons.',
   210, 250, 'treats-snacks', array['treats-3.svg'], 48, true, array['catnip','play']),
  ('Kitten Growth Formula 1kg', 'kitten-growth-formula-1kg',
   'Calcium and DHA enriched starter formula for kittens up to 12 months.',
   990, 1190, 'kitten-food', array['kitten.svg'], 30, true, array['kitten','dha','best-seller']),
  ('Junior Kitten Wet Meal 85g', 'junior-kitten-wet-meal-85g',
   'Soft, easy-to-eat morsels for growing kittens with tiny teeth.',
   120, null, 'kitten-food', array['kitten-2.svg'], 44, true, array['kitten','wet']),
  ('Hairball Control Formula 1.5kg', 'hairball-control-formula-1-5kg',
   'Fibre-rich formula that helps reduce hairballs while keeping coats silky.',
   1120, 1320, 'health-care', array['health.svg'], 26, true, array['hairball','fibre']),
  ('Salmon Oil Skin & Coat 250ml', 'salmon-oil-skin-coat-250ml',
   'Cold-pressed salmon oil for dandruff-free skin and a shine that turns heads.',
   620, null, 'health-care', array['health-2.svg'], 38, true, array['oil','skin']),
  ('Calming Herbal Blend 150g', 'calming-herbal-blend-150g',
   'A soothing mix of valerian, chamomile and catnip for nervous felines.',
   380, 440, 'health-care', array['health-3.svg'], 42, true, array['calming','herbal'])
) as v(name, slug, description, price, compare_at_price, cat_slug, images, stock, is_active, tags)
join public.categories c on c.slug = v.cat_slug;