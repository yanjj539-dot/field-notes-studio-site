---
title: FIELD NOTES STUDIO image generation prompts
created: 2026-07-06
usage: Reusable prompts for regenerating the real-life editorial photography assets.
---

# FIELD NOTES STUDIO Image Prompts

The website visuals were generated with the built-in Codex `image_gen` tool as editorial contact sheets, then cropped and optimized into individual WebP assets under `public/assets`. The direction is documentary, independent magazine, real-life lifestyle content. No source-site images, logos, client materials, phone mockups, futuristic UI, or copied brand assets are used.

Unified negative prompt for all images:

```text
no smartphone mockup, no futuristic UI, no cyberpunk, no neon light, no hologram, no 3D render, no sci-fi, no AI concept art, no floating interface, no technology dashboard, no glossy product render, no watermark, no logo, no readable text
```

## Hero Images

### `/public/assets/hero-table.webp`

Use: Hero collage restaurant table image  
Size: 900x680  
Style keywords: realistic lifestyle photography, restaurant table, warm natural light, editorial magazine, subtle film grain  
Positive prompt EN: Realistic lifestyle photography of a small restaurant table, warm natural light, blank menu paper with no readable text, glassware, plates, linen, subtle film grain, muted colors, premium independent magazine feeling.  
正向提示词 CN: 真实生活方式摄影，小餐馆餐桌，暖色自然光，无可读文字的空白菜单纸，玻璃杯、餐具、亚麻布，轻微胶片颗粒，低饱和，高级独立杂志感。  

### `/public/assets/hero-street.webp`

Use: Hero collage local street image  
Size: 900x680  
Style keywords: documentary street photography, local shop, old wall texture, muted tones, real life  
Positive prompt EN: Documentary photography of a quiet local street, small shop entrance, old wall texture, one passerby slightly blurred, morning or evening natural light, local life atmosphere, muted tones, subtle film grain.  
正向提示词 CN: 真实街巷纪录片摄影，清晨或傍晚，小店门口，旧墙面，一个路人轻微虚化经过，地方生活感，低饱和，胶片颗粒。  

### `/public/assets/hero-notes.webp`

Use: Hero collage studio notes image  
Size: 900x680  
Style keywords: studio table, paper notes, contact sheets, analog texture, editorial  
Positive prompt EN: Editorial photography of a studio tabletop with paper notes, pencils, contact sheet fragments, linen cloth, natural window light, analog texture, no readable writing.  
正向提示词 CN: 工作室桌面编辑摄影，纸张笔记、铅笔、胶片 contact sheet 碎片、亚麻布、自然窗光、手工材料质感，无可读文字。  

### `/public/assets/hero-hands.webp`

Use: Hero collage hands and material image  
Size: 900x680  
Style keywords: hands, tactile material, natural light, real-life detail, documentary  
Positive prompt EN: Close-up documentary lifestyle photo of human hands arranging paper, fabric, or food props on a studio table, natural light, real texture, muted warm tones.  
正向提示词 CN: 人物手部特写纪录片生活方式摄影，在工作室桌面整理纸张、布料或食物道具，自然光，真实材质，温暖克制低饱和。  

## Case 01 Restaurant

### `/public/assets/case-restaurant-01.webp`

Use: Restaurant case dining room image  
Size: 940x720  
Positive prompt EN: Realistic documentary photo of a small restaurant dining room with wooden tables, linen napkins, warm evening light, lived-in atmosphere, editorial food culture photography.  
正向提示词 CN: 真实纪录片摄影，小餐馆用餐空间，木桌、亚麻餐巾、暖色傍晚光、有人味的日常氛围，编辑式餐饮文化摄影。  

### `/public/assets/case-restaurant-02.webp`

Use: Restaurant case prep image  
Size: 940x720  
Positive prompt EN: Realistic documentary photo of a restaurant kitchen prep scene, chef hands only, fresh ingredients, plates, warm light, quiet daily rhythm, editorial food culture photography.  
正向提示词 CN: 真实餐馆后厨备餐场景，只出现厨师手部，食材、餐盘、暖光，忙碌但安静的日常感，杂志纪实摄影。  

### `/public/assets/case-restaurant-03.webp`

Use: Restaurant case tabletop detail image  
Size: 940x720  
Positive prompt EN: Warm restaurant tabletop detail, blank menu paper without readable text, candlelight, glassware, plates, intimate editorial food story feeling.  
正向提示词 CN: 温暖餐桌细节，无可读文字的空白菜单纸，烛光、玻璃杯、餐盘，亲密的编辑式餐饮故事感。  

## Case 02 Local Route

### `/public/assets/case-route-01.webp`

Use: Local route case street image  
Size: 940x720  
Positive prompt EN: Realistic travel editorial photography of an old local street, weathered walls, small shops, morning light, a soft blurred passerby, city route magazine feeling.  
正向提示词 CN: 地方旅行路线摄影，老街、旧墙、小店、晨光、轻微虚化路人，像城市旅行杂志内页照片。  

### `/public/assets/case-route-02.webp`

Use: Local route case food stall image  
Size: 940x720  
Positive prompt EN: Realistic documentary street market detail, local food stall, hands preparing or exchanging food, natural light, authentic street life, muted tones.  
正向提示词 CN: 真实市集纪录片细节，小吃摊、手部准备或递交食物、自然光、地方街头生活感、低饱和。  

### `/public/assets/case-route-03.webp`

Use: Local route case old building image  
Size: 940x720  
Positive prompt EN: Aged building texture, narrow alley, blank signboard with no readable text, warm late afternoon light, quiet local travel atmosphere.  
正向提示词 CN: 旧建筑纹理、窄巷、无可读文字的空白路牌，暖色下午光，安静地方旅行氛围。  

## Case 03 Maker

### `/public/assets/case-maker-01.webp`

Use: Maker case workbench image  
Size: 940x720  
Positive prompt EN: Realistic editorial photo of a maker's workbench, hands crafting an object, paper, fabric, wood or ceramic materials, natural light, quiet authentic atmosphere.  
正向提示词 CN: 手作工作台，手部正在制作物件，纸张、布料、木材或陶瓷材料，自然光，安静真实，细节丰富。  

### `/public/assets/case-maker-02.webp`

Use: Maker case packaging image  
Size: 940x720  
Positive prompt EN: Hands wrapping or packaging a handmade object with paper and string, natural window light, tactile material detail, muted colors, subtle film grain.  
正向提示词 CN: 手部用纸张和细绳包装手作物件，自然窗光，材料触感细节，低饱和，轻微胶片颗粒。  

### `/public/assets/case-maker-03.webp`

Use: Maker case material image  
Size: 940x720  
Positive prompt EN: Material detail on a studio table, cloth, wood, ceramic, paper scraps, visible imperfections, premium product-story photography.  
正向提示词 CN: 工作室桌面上的材料细节，布料、木头、陶瓷、纸片、真实瑕疵，高级产品故事摄影。  

## Field Notes Gallery

Use the same negative prompt. All gallery images are 760x560.

- `/public/assets/note-menu.webp`: blank handmade menu paper on a restaurant table, glassware and linen / 餐桌上的空白手工菜单纸、玻璃杯和亚麻布。
- `/public/assets/note-market.webp`: morning market produce baskets and hands / 清晨市集、蔬果篮和手部细节。
- `/public/assets/note-table.webp`: studio table with papers, pencils, fabric, contact sheets / 工作室桌面、纸张、铅笔、布料和胶片小样。
- `/public/assets/note-corner.webp`: quiet street corner with weathered wall and shop edge / 安静街角、旧墙和小店边缘。
- `/public/assets/note-coffee.webp`: coffee being poured into a cup under warm light / 暖光下咖啡倒入杯中。
- `/public/assets/note-hands.webp`: maker's hands with fabric, clay, or paper material / 手作人的手与布料、陶土或纸张材料。

## Texture

### `/public/assets/paper-grain.png`

Use: subtle page texture  
Size: 120x120 seamless tile  
Positive prompt EN: Seamless transparent paper grain texture, very fine warm monochrome noise, low opacity, no visible pattern, no stains, no text.  
正向提示词 CN: 可平铺透明纸张颗粒纹理，极细暖色单色噪点，低不透明度，无明显图案、无污渍、无文字。
