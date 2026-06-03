-- ============================================================
-- OSMIUM — seed the 14 launch products
-- Run AFTER schema.sql (SQL Editor → New query → Run)
-- ============================================================
insert into public.products
  (slug, name, price, compare_at, gender, category, colorway, description, sizes, image, drop, sold_out, featured, sort)
values
  ('sandstorm-suede-jacket','Sandstorm Suede Jacket',32000,null,'Men','Outerwear','Rust',
   'Goat-suede blouson in a deep rust, garment-dyed for depth. Snap placket, side-entry pockets, and a clean collarless neckline.',
   ARRAY['M','L','XL'],'/images/look-suede.jpg','VOL. 04',false,true,1),

  ('highland-wool-overcoat','Highland Wool Overcoat',38000,45000,'Men','Outerwear','Vermilion',
   'A single-breasted overcoat in pressed virgin wool, dyed a deep vermilion. Spread collar, welted pockets, knee-grazing length.',
   ARRAY['S','M','L','XL'],'/images/look-overcoat.jpg','VOL. 04',false,false,2),

  ('seafoam-fisherman-knit','Seafoam Fisherman Knit',18900,null,'Men','Knitwear','Undyed Cream',
   'A heavy-gauge fisherman''s rib in undyed wool. Oversized through the body with a high funnel neck. Dense, weighted, warm.',
   ARRAY['S','M','L','XL'],'/images/look-knit-men.jpg','VOL. 04',false,true,3),

  ('essential-poplin-shirt','Essential Poplin Shirt',9800,null,'Men','Shirts','Optic White',
   'A relaxed poplin shirt in a fluid cotton-cupro. Hidden placket, soft collar, and a clean drape that catches the light.',
   ARRAY['S','M','L','XL'],'/images/look-poplin.jpg','VOL. 04',false,false,4),

  ('jacquard-co-ord-jacket','Jacquard Co-ord Jacket',21500,null,'Men','Outerwear','Fern',
   'A boxy work jacket in a tonal monogram jacquard. Cut to wear with the matching trouser, or broken up across the wardrobe.',
   ARRAY['S','M','L','XL'],'/images/look-jacquard.jpg','VOL. 04',false,false,5),

  ('crochet-camp-shirt','Crochet Camp Shirt',11200,null,'Men','Shirts','Ecru',
   'An open hand-crochet camp shirt in ecru cotton. Worn over a tank or bare — a hot-weather heritage piece.',
   ARRAY['S','M','L'],'/images/look-crochet.jpg','VOL. 03',false,false,6),

  ('field-pleated-trouser','Field Pleated Trouser',14500,null,'Men','Pants','Charcoal',
   'Double-pleated wool trouser with a relaxed leg and a clean break. Extended tab closure, slant pockets, unfinished hem.',
   ARRAY['28','30','32','34','36'],'/images/look-trouser.jpg','VOL. 04',false,false,7),

  ('noir-camp-collar-shirt','Noir Camp-Collar Shirt',9800,null,'Men','Shirts','Washed Black',
   'Garment-washed cotton camp-collar shirt with a relaxed body and tonal buttons. Wears open as a light overshirt or closed.',
   ARRAY['S','M','L','XL'],'/images/look-shirt.jpg','VOL. 03',true,false,8),

  ('cocoon-wool-coat','Cocoon Wool Coat',36000,null,'Women','Outerwear','Burgundy',
   'An oversized cocoon coat in pressed wool, dyed deep burgundy. Dropped shoulder, exaggerated sleeve, single concealed closure.',
   ARRAY['XS','S','M','L'],'/images/women-coat.jpg','VOL. 04',false,true,9),

  ('sculpted-wool-blazer','Sculpted Wool Blazer',27500,null,'Women','Outerwear','Ivory',
   'A double-breasted blazer with a sculpted, rounded shoulder in ivory wool. Worn with the matching column skirt or alone.',
   ARRAY['XS','S','M','L'],'/images/women-blazer.jpg','VOL. 04',false,false,10),

  ('powder-trench-coat','Powder Trench Coat',31000,null,'Women','Outerwear','Powder Blue',
   'A relaxed double-breasted trench in powder-blue cotton gabardine. Self-belt, storm flap, and a fluid below-knee length.',
   ARRAY['XS','S','M','L'],'/images/women-trench.jpg','VOL. 04',false,false,11),

  ('pointelle-knit-top','Pointelle Knit Top',12900,16500,'Women','Knitwear','Rose',
   'A fine-gauge ribbed top with a high neck and a pointelle texture. Worn here with the open-knit column skirt.',
   ARRAY['XS','S','M','L'],'/images/women-knit.jpg','VOL. 03',false,true,12),

  ('block-print-shirt-jacket','Block-Print Shirt Jacket',17800,null,'Women','Shirts','Garden',
   'An overshirt cut from patchwork block-printed cotton — an archive of South Asian florals reassembled into one piece.',
   ARRAY['XS','S','M','L'],'/images/women-blockprint.jpg','VOL. 04',false,false,13),

  ('crimson-silk-trouser','Crimson Silk Trouser',13500,null,'Women','Pants','Crimson',
   'A fluid wide-leg trouser in crimson sandwashed silk. High rise, deep pleat, and a liquid drape. Pairs with the silk tunic.',
   ARRAY['XS','S','M','L'],'/images/women-silk.jpg','VOL. 04',false,false,14)
on conflict (slug) do nothing;
