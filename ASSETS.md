# Jiang Group 图片记录

首页的校园背景和研究方向的插图用内置 ImageGen 生成，首页水分子单独用 SVG 绘制。图中以红球表示氧原子、白球表示氢原子。插图用于解释研究主题，晶格、分子位置和建筑相对位置均为艺术示意。Hugo 在构建时生成展示用的 WebP 图片。

## 照片与插图

- 首页默认使用[海蓝晴昼](assets/images/site/xiamen-coast.png)，深色模式使用[深蓝暮色](assets/images/site/xiamen-dusk.png)。
- [原版珊瑚晚霞](assets/images/site/xiamen-interface.png)包含湖面和六角碳晶格，校园前方保留平静的湖水、倒影和完整岸线。双子塔移到校园后方。参考图依次为 Lax119 的 [Sunset at XMU](https://commons.wikimedia.org/wiki/File:Sunset_at_XMU.jpg)（公有领域）和 Mx. Granger 的 [Xiamen scenery](https://commons.wikimedia.org/wiki/File:Xiamen_scenery.jpg)（CC0）。
- [首页水分子图层](assets/images/site/water-network.svg)与背景共用 1944 × 809 的画布，按相同规则裁剪。示意图包含弯曲的三分子链、一对分子和三个分散分子，三处浅色点线从供体 H 指向相邻的受体 O。每个分子的两根 O–H 向量相差 104.5°，参考[水分子的平衡几何结构](https://www.nature.com/articles/s41467-025-58608-6)。图中的比例与位置便于辨认，不代表特定模拟轨迹。
- [厦门实景新闻配图](assets/images/posts/campus.jpg)采用上述第二张照片。
- 三个研究方向的插图依次为[限域水与冰](assets/images/posts/ice.png)、[界面与极端条件](assets/images/posts/surface.png)和[机器学习势能模型](assets/images/posts/model.png)。
- [课题组标志](assets/images/site/molecule.svg)、[限域示意图](assets/images/posts/slit.svg)和[结冰示意图](assets/images/posts/crystal.svg)为手工编写的 SVG，可直接编辑。
- [江健教授头像](assets/images/members/jian-jiang.jpg)来自[厦门大学化学化工学院教师主页](https://chem.xmu.edu.cn/info/1421/123635.htm)。
- [通用头像](assets/images/members/avatar.png)由内置 ImageGen 生成，供预览样例和无照片的成员使用。

## ImageGen 提示词

先生成水分子初稿。编辑首页时依次传入初稿、校园照片和厦门风景照片，保留左半边的标题空间。标题文字由网页单独渲染。

### 首页初稿，仅用于后续编辑

```text
Use case: stylized-concept
Asset type: a panoramic wide, edge-to-edge website hero background for a joyful computational water science lab, 2.4:1 horizontal banner. Artwork only, no text.
Primary request: A beautifully art-directed warm sunlit animated-film style illustration of water molecules dancing just above a shimmering liquid water surface in a peach and apricot sky. CHEMICALLY EXACT SPACE-FILLING H2O MOLECULES: for EACH molecule ONE large saturated cherry-red oxygen sphere and EXACTLY TWO smaller pure bright white hydrogen spheres, directly attached like overlapping round balls with a 104 degree angle. No sticks, no extra atoms. A single large iconic molecule on the RIGHT at x=75%, y=48%, occupies roughly 45 percent of the image HEIGHT: glossy red sphere with two half-sized bright white spheres in a tilted V, soft ambient occlusion and wonderful depth, as though bouncing from water with little splashes and tiny round transparent droplets. Two much smaller distant molecules with the same formula floating only in the right half at different depths. Gently rippling translucent turquoise and cream waves with warm highlights along the lower fifth, light reflected sun glints. Luminous atmospheric background, a few soft puffy peach clouds at edges. Balanced editorial art composition. The LEFT 51% is very pale, warm vanilla sky, smooth and quiet, nearly empty for overlaying large dark text later. Beautiful warm peach, creamy yellow light, coral red and hints of aqua. Playful polished 3D illustration with hand-painted animation background, richly crafted light and details. No people, no faces, no lettering, no labels, no dark vignette, no watermarks, no typography, no black or navy.
```

### 校园风景底图

```text
Use case: stylized-concept. Wide 2.4 to 1 website hero background, cinematic animated 3D illustration. Image 1 is the edit target. Keep image 1's composition of the large glossy red oxygen with exactly two small bright white hydrogen spheres jumping over sparkling turquoise water at x=75%, the splash, a couple smaller distant water molecules, and sunny peach color and lighting. The left 48% of the image must be very soft light buttery peach empty sky with only faint clouds or warm mist, as in image 1, intentionally leaving room for title text to be overlaid later. No text in the artwork.
Change the distant shoreline IN THE LOWER RIGHT half of image 1 to a gorgeous, detailed, cinematic view of Xiamen University and Xiamen, China, at golden hour informed by the two landscape photographs: photo 2 shows the distinctive tiered red roof, upward curled tips and cream tower silhouette of Xiamen University's Jiageng complex and Song'en Building at Furong Lake. Place that clearly visible on the shoreline at x=56%, its roof reaching y=46%, flanked by low clay tiled red roofs and graceful sunlit palm trees; photo 3 is the reference for Xiamen's two curved sail shaped Shimao skyscrapers, place both in the distance at the far right edge x=90%, beyond the main water molecule. Let the architecture be precise and recognizable like the photos while painted in the bright, warm, animated style of image 1 with orderly architectural details. Avoid the dark silhouettes of the photos. Sky remains sunlit and bright. Natural, integrated shadows and reflections on the lake. Keep saturation and contrast in the molecule; don't obscure campus tower with molecule. No logos, no text, no characters, no frames, no collage or little photos.
```

### 固液界面构图

```text
Edit the supplied wide 2.4:1 landscape artwork. This is the new edge-to-edge hero banner for a university research site on molecular dynamics at surfaces and interfaces. No lettering anywhere. Retain the beautiful golden peach Xiamen sunset, the iconic Xiamen University red-roof central tower and palm trees at x=50%, the two sail-shaped Xiamen skyscrapers at the far right, glowing turquoise water and the soft luminous animated-film style of the original. PRESERVE the quiet, pale peach negative space on the left 45% for later web text. The upper left and middle left must be clear of objects, preserve the shape and scale of the central tower.
Completely remove the giant red-and-white molecule, the two airborne molecules and the big splash. The new central subject is the INTERFACE ITSELF. Compose a beautiful close-up in the right foreground, with a single large graphene-like carbon monolayer extending in perspective diagonally from x=49% at the bottom frame edge toward x=96% at y=56%, continuing off the right edge. The carbon sheet is an elegant flat ordered hexagonal honeycomb with distinct tiny dark slate-blue round carbon atoms joined by slim metallic graphite bonds, highlighted in rose gold by the sunset. Many open hexagonal cells, visible through a curling shallow translucent aqua film of liquid that wets part of this sheet. Show the liquid's delicate curved edge resting directly on the lattice, a readable surface-tension meniscus, with refraction, tiny bright glints and ripples along the wet/dry boundary. Some carbon exposed and some submerged. Keep a beautiful clear view of the campus and reflections above and behind it.
Arrange a small handful of 5 or 6 much smaller glossy water molecules right at that contact line on the lattice, several close to one another, natural variation in orientation. Each is a bent V made of one cherry-red oxygen and exactly two smaller white hydrogen balls attached. The largest molecule should be only 10 to 13 percent of image HEIGHT (about one fifth of the size of the old giant molecule), the others smaller in perspective. They are part of the liquid-solid interface. No hero-sized balls, nothing floating high in the sky. The repeating atomic surface and the glimmering liquid edge must be more visually prominent than the molecules. Seamlessly integrated macro science illustration with a hand-painted Xiamen sky and warm cinematic depth, inviting and polished. No technical annotations, no panels, no people, no logos, no watermarks, no text.
```

### 中间版本，突出碳晶格与液体的交界

```text
Edit this panoramic 2.4:1 Xiamen sunset scientific illustration. Make one focused compositional revision to the foreground while preserving the hand-painted peach-gold sky, the tranquil empty space on the left 45%, the Xiamen University red roof campus tower and the Xiamen twin towers. Bring the scientific solid-liquid interface MUCH closer to the viewer so that it is the primary visual subject in the right half. Compose the contact between graphene and liquid as a beautiful cutaway wave that sweeps UP across the right side, taking up the lower HALF of the right side of the banner. The upper crest of this interface should reach y=40% from the top at x=80%, between the central campus tower and the distant twin towers. The viewer can see that the underlying graphene is a real orderly honeycomb lattice with clear open regular hexagons, slate-blue nodes, and elegant thin dark bonds. The lattice sheet should be sweeping up behind a smooth low translucent wave that is flowing across it. Show the turquoise liquid through the lattice and refracting the parts it covers, pearly sunlit highlights at the boundary. Individual carbon atoms subtly shaded by the warm sunlight. The molecules sit at different heights along the rising interface, around y=55-82%, evenly spaced with more natural variety in orientation and position. Please size the nearest couple of water molecules to be about 15 percent of image height, and the distant ones 7 to 9 percent. Keep the water molecules small relative to the sweeping interface. Each one must have exactly one glossy red oxygen and two little white hydrogens. No giant water molecule. Keep image elegant, balanced, rich peach-apricot warm dreamy lighting, sophisticated 3D animated science publication cover artwork in perspective. Leave the left 45 percent of the image untouched, retain the sunny sky in that area for text to be placed later. No text or labels, no arrows, no figures or people.
```

### 将双子塔移动到校园后方

```text
Edit the supplied panoramic 2.4 to 1 Xiamen scientific illustration very precisely. Make ONLY a local background skyline correction. The two tall sail-shaped Shimao towers sitting on the far upper-right edge ABOVE the wave are misplaced. Remove them AND ALL the little buildings along that high right edge completely, replacing the background above the crest of the water with uninterrupted warm pink-peach glowing sky, fine clouds and atmospheric light. There must be no building at all on the rightmost 31 percent of the image.
Reposition the pair of graceful gently curving twin sail skyscrapers on the SAME low distant shoreline as the red-roof Xiamen University campus, immediately to the RIGHT of the central red-roof campus tower, in the gap between the campus tower and the rising foreground wave. The pair should be centered at x=60% from the left, directly BELOW the sun and a little to its left. Their bases should disappear naturally behind the distant red roof buildings and the palm trees on the low shoreline (at y=72% of the picture from the top), with the two tips of the towers at y=48% of the image, similar height in the composition to the red roof of the campus tower. Only two slender towers as a pair very close together, fairly small, in soft atmospheric perspective, pale blue-gray glass with light rose-gold reflections, warm sunlit rims, and lower contrast than the nearer campus. This is distant scenery, subtle and naturally integrated, partly occluded by the nearby red roofs, connected to the shoreline behind them. Keep the instantly recognizable terracotta-roof university tower in the center as the main architectural feature, perfectly preserved and unobscured.
Keep everything else identical to this image including the camera angle, panoramic proportions and scale. Preserve the foreground exactly: the transparent turquoise flowing wave, honeycomb carbon lattice and small red and white water molecules following its contour, with exactly two white H attached to each red O. Preserve the illustrated warm peach light, the sun, campus, lake reflections. Leave the LEFT 46% of the image exactly as it is with ample clean warm sky for the website title to be placed later. No text, no arrows, no additional buildings, no new objects.
```

### 调整湖面与岸线

```text
Edit this wide 2.40:1 cinematic website banner illustration to make it much more peaceful. Eliminate the entire large wave. The campus must be on distinct dry land well ABOVE a perfectly calm, flat lake, with a continuous strip of green trees, palm trees, a walking path and a visible low stone retaining wall between the base of the buildings and the lake. The lake horizon extends in one LEVEL HORIZONTAL line all the way across the image. No wave, no raised water, no swell, no spray or splash, no water over land. In the right middle distance reveal more of the dry green campus shoreline, red roofs and pretty distant softly lit tree-covered hills all the way to the right edge. Relocate the lake horizon to y=67 percent down from the top instead of 81%, by moving the whole campus up a little. Keep the red-roof central Song'en tower in the middle (x=50%) and the paired elegant silver twin sail skyscrapers behind the campus at x=60%, slightly shorter in the frame than the campus tower, exactly as in this reference. No buildings in the upper right. Same warm peach-pink sunny sky with the glowing sun and pink clouds. The whole left 45% above y=60% must be blank pale apricot sky for laying type later. Leave open calm water on the lower left quarter.
Give the campus BREATHING ROOM. There must be a clearly visible unbroken band of calm horizontal reflective water with reflections of the campus, between the distant dry land and the foreground science. Keep the important fascinating solid-liquid interface as an artistic scientific macro close-up in the BOTTOM RIGHT QUARTER ONLY, with lots of shimmering aqua detail. Lay the delicate honeycomb graphene lattice FLAT in realistic perspective across the bottom-right, almost parallel to the picture's bottom edge, extending off the bottom and right edges of the image. The highest point of the lattice stays below y=78% from top. Show graphite spheres joined as regular hexagonal cells with slim bonds sweeping horizontally into the distance. Six small, glossy, bent H2O molecules with exactly one red oxygen attached to two white hydrogens each are clustered just above this flat sheet, a few in the foreground at about 10% of image height and smaller ones in the distance, catching warm rim light. A glistening, transparent, very THIN and level teal water film lightly wets the sheet with fine tiny ripples, some cells submerged, some cells dry. Preserve a vivid readable foreground and its gentle sense of depth. No sloping sea, no ocean waves, no danger, no storm. A serene panorama. Polished hand-painted animated film lighting as in the original. No text, people, logos, arrows, frames, or labels.
```

### 首页中间稿，调整水分子的朝向与水面涟漪

```text
Perform a very precise local edit to this existing 2.4:1 panoramic website illustration. The edit mask is ONLY the tiny individual water molecules in the lower right foreground. The seven existing H2O models are all in the same pose. Make them feel alive in the varied, spontaneous orientations of real molecules in a molecular dynamics snapshot, with a few distinct loose pairs and varied distances. Keep their current SMALL size and keep them all in the bottom quarter of the image, next to the honeycomb carbon lattice at the flat solid/liquid interface. No new large molecules. Keep exactly 1 glossy red sphere (oxygen) and exactly 2 bright WHITE spheres (hydrogen) about half its diameter, nestled directly on the red sphere in a bent V, visible on EVERY molecule. No faces, eyes or sticks.
A CRITICAL visible change: ROTATE THESE TRIANGLES OF THREE SPHERES IN DIFFERENT DIRECTIONS. Vary the angle of the V on each, including upside down and sideways, like tumbling little red-and-white gems. For the largest left foreground molecule near 50% width put one white ball against the UPPER LEFT of the red ball and one at its LOWER LEFT, so the red oxygen faces right. For the other large foreground molecule near 65% width, put both white hydrogens ON TOP at 10 and 2 o'clock, like a tilted upright letter V with OXYGEN AT THE BOTTOM. Rotate another on the right 90 degrees so its two white balls sit against the RIGHT side. Keep one smaller molecule with hydrogens downwards, a few at diagonal angles, foreshorten some in perspective, stagger the small clusters a bit instead of lining them up. Each H is attached to its own oxygen. Every molecule reflects light naturally into the water. Tiny glinting concentric ripples around two of them create a sense of subtle motion.
Preserve the warm 3D animation-style rendering. Preserve EVERYTHING ELSE from the input, including the exact wide panoramic crop, edges and resolution, the left-side empty peach sky for website text, the low FLAT and still lake with unbroken horizontal shoreline and reflections, the carbon honeycomb and water film in front, distant sun, red roof university tower, twin silver sail towers behind the shore, trees, hills and lighting. Do not change colors or make architecture bigger. No waves, no splashes, no molecules above the shoreline. No text, people, watermarks, labels or arrows.
```

### 首页背景定稿，为独立的水分子图层留出空间

```text
Perform a very precise local cleanup edit of this warm animated-film style Xiamen university campus website illustration. It will be the background plate for a physically precise water molecule diagram on the website. ONLY remove all seven small red-and-white molecular models from the water at the very bottom right of the image, including any red shadows or reflections below them. Restore the tranquil reflective turquoise water surface and tiny golden glints in their place. Keep the gently rippling translucent water film and the beautiful hexagonal dark metallic carbon lattice in the foreground. Do NOT remove any of the metallic grey lattice atoms or the lattice bonds. This plate should have ZERO free-floating molecules, ZERO red or white spheres.
Preserve the original scene as closely as possible, the precise wide 2.4:1 aspect ratio, crop, scale, perspective, colors, light, salmon-peach sky, decorative clouds at right, ample plain space at top left for a website title, the sun, university tower and buildings, palms, hills, twin sail towers in the distance, clear raised embankment all the way across with a flat lake well below the campus, still reflections, the foreground carbon interface in the same place. No additions, no text, no people, no waves, no splashes, no diagrams, no watermarks.
```

### 首页配色版本

三张背景均由内置 ImageGen 分别编辑同一张[珊瑚晚霞底图](assets/images/site/xiamen-interface.png)。各自的完整提示词按下列顺序组合，段落之间用空行分隔。原图和三种配色共用同一张水分子 SVG。

**共用开头**

```text
Color edit of the supplied 1944 by 809 pixel widescreen illustrated panoramic BACKGROUND PLATE of Xiamen University, from a research group's website. Repaint ONLY its palette, light, and reflections for an elegant university science publication. Preserve the exact width, height, ultra-wide 2.40:1 aspect ratio, framing, straight shore at 67% image height, clouds' arrangement and positions, all the building geometry and scale including the central campus tower at x=50%, twin sail towers directly behind the buildings, distant hills, trees, the lake with reflections and the existing metallic hexagonal carbon lattice in the bottom right. Keep the crisp, detailed quality and animated-film look. Preserve each shape and leave generous quiet open sky on the LEFT of the center tower, as it is used for website typography later. Do not add any type or graphics.
```

**[海蓝晴昼](assets/images/site/xiamen-coast.png)**

```text
PALETTE: bright, clean coastal daylight, pale clear maritime blue sky in the top left, almost white at the horizon. A deeper mid-blue sky on the far right with clean sunlit white cloud edges, realistic morning sunshine, calm lake in deep and medium ocean blues, subtly turquoise water film on silvery graphite lattice. Retain natural restrained red terracotta tiled roofs, ivory stone facades and subdued green trees, giving the campus some gentle warmth in a fresh daytime scene. No remaining pink, peach, purple, orange sky, or sunset. Keep all of the left sky luminous and very light blue enough for deep navy text to be readable. Beautiful professional scientific illustration with natural contrast, not oversaturated.
```

**[松绿暖金](assets/images/site/xiamen-amber.png)**

```text
PALETTE: a softly sunlit warm ivory, muted antique brass and deep pine-green color harmony inspired by classical Chinese university architecture. Quiet late-afternoon LIGHT parchment-ivory sky with a subtle pale wheat gradient towards a warm champagne gold sun in a few softly rimmed silk white clouds. Natural moss, evergreen and subdued olive trees with ivory and warm GRAY campus buildings, restrained burnt sienna roof tiles. A placid deep jade and muted sage green lake reflecting sunlight and ivory sky, the foreground carbon lattice is dark graphite catching tiny brass gold glints. Refined restrained, warm natural earth colors with a few bright highlights, avoid nostalgic sepia filter. The sky behind future dark headline on left should be very light cream. NO peach or pink sky, no magenta, no saturated red sky or hi-vis colors, no blue sky, no bright cyan.
```

**[深蓝暮色](assets/images/site/xiamen-dusk.png)**

```text
PALETTE: elegant maritime BLUE HOUR just after sunset. Left and upper sky a clean rich DEEP NAVY (#163452 to #234966) dark enough for pure white website text. On right lighter clear blue with light cloud edges; a narrow silver-blue radiance near horizon. The existing disk of the sun should now be a luminous pearl white moon in precisely the same place, natural and small, with NO added stars. Lively ivory and amber light in a handful of campus windows and along the shore reflected as fine lines in the rich Prussian blue lake. Maintain recognizable illuminated terrace, architecture and trees. Clean reflected moonlight picks out the graphite carbon lattice over rich cool petrol-blue water in front. Sophisticated cinematic and legible, restrained glow, nice contrast and open shadows. Avoid black muddy night, pink sky, purples, neon, sci-fi glow and oversaturation.
```

**共用结尾**

```text
This is a website background canvas. ABSOLUTELY NO text, no letters, no UI, no frames, no people, no artboard, no color swatches. No water molecules or extra floating balls. Keep the metallic carbon honeycomb lattice atoms and bonds in place. No changes to crop, no objects removed, no objects added. Only one single edge-to-edge rendition.
```

### 通用成员头像

```text
A single elegant generic profile placeholder icon for an academic molecular simulation website. Square 1:1 avatar, center composed for a round crop. Handcrafted 3D clay render, a completely abstract smooth featureless ivory porcelain spherical head, no face, no eyes, no mouth, and a simplified deep petrol teal rounded torso wearing a neatly folded white shirt collar. A tiny tilted navy academic mortarboard hat with a golden tassel on top. Warm pale peach studio background. One small playful model of a water molecule as a glossy red oxygen bead with exactly two smaller white hydrogen beads near the figure's right shoulder at lower left. The emblem feels friendly and tactile with softly shadowed forms. Head and shoulders portrait, keep hat and face comfortably inside a central circle, shoulders continue down to bottom of the square. A generic student icon, no human likeness. Flat solid soft apricot background edge to edge with no border. No text, no logos, no letters, no lines or clutter.
```

### 限域水与冰

```text
Use case: stylized-concept. A single edge-to-edge landscape format 16:9 scientific editorial illustration for a university chemistry laboratory's research article. An extreme close-up jewel-like oblique view of two honeycomb sheets of ultrathin ice, delicate pale cyan ice lattices slightly twisted relative to each other, a few glossy blue-white atom beads at vertices, transparent ice crystals. Soft turquoise-blue backdrop, sunlight glints, aqua caustics. The focus is a beautifully angled tiered icy honeycomb structure suspended in light. Premium stylized 3D animated movie still with a hand-painted luminous background and rich gradients. Fill the composition, centered subject for wide website card crop, no blank border. Bright, refined, elegant tactile details, soft volumetric lighting, crisp micro highlights and gentle background depth of field. No letters, NO labels, no numbers, no typography, no people, no faces, no text, no watermarks, no panels.
```

### 界面与极端条件

```text
Use case: stylized-concept. A single edge-to-edge landscape format 16:9 scientific editorial illustration for a university chemistry laboratory's research article. Macro view from just above a rippling peach sunlit sea. Three distinct glossy water molecules hover in a curve just above an atomically flat crystalline surface breaking through translucent water. Each H2O is ONE big cherry-red sphere with TWO smaller white spheres overlapping it in a V. Fine warm dotted line connecting neighboring molecules, suggesting interfacial proton motion. Pale creamy yellow and apricot backdrop, soft orange and coral caustics. Premium stylized 3D animated movie still with a hand-painted luminous background and rich gradients. Fill the composition, centered subject for wide website card crop, no blank border. Bright, refined, elegant tactile details, soft volumetric lighting, crisp micro highlights and gentle background depth of field. No letters, NO labels, no numbers, no typography, no people, no faces, no text, no watermarks, no panels.
```

### 机器学习势能模型

```text
Use case: stylized-concept. A single edge-to-edge landscape format 16:9 scientific editorial illustration for a university chemistry laboratory's research article. Close-up of a gorgeous undulating computational energy landscape: a smooth lavender-to-indigo mountain saddle built from a very fine glowing curved triangular wire mesh with small violet luminous nodes, one small glossy H2O molecule (one cherry red sphere with exactly TWO smaller white spheres overlapping it in a V) suspended over the valley. Pale periwinkle and pink sky, soft lavender-blue caustics. Clear, simple silhouette. Premium stylized 3D animated movie still with a hand-painted luminous background and rich gradients. Fill the composition, centered subject for wide website card crop, no blank border. Bright, refined, elegant tactile details, soft volumetric lighting, crisp micro highlights and gentle background depth of field. No letters, NO labels, no numbers, no typography, no people, no faces, no text, no watermarks, no panels.
```
