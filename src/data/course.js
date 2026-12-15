export const COURSE_TITLE = 'Graphic Design Foundations';

export const MODULES = [
  {
    id: 'what-is-design',
    number: 1,
    title: 'What is Graphic Design?',
    minutes: 8,
    goal: 'Understand how design communicates one clear message to a specific audience.',
    steps: [
      'Every design starts with a purpose: what should the viewer know or do?',
      'Know your audience: choose words and visuals they understand quickly.',
      'Pick one main message so your poster does not feel crowded.',
      'Use simple shapes and clear text to guide the reader’s eye.',
    ],
    fullText: [
      'Graphic design is visual communication. Instead of writing a long essay, you combine text, color, and shapes to share an idea in seconds.',
      'Before placing anything on a page, ask three questions: What is the purpose? Who is the audience? What is the single most important message?',
      'When a poster tries to say five things at once, people read none of them. Great beginner design is about removing clutter until only the essential message remains.',
    ],
    simpleSummary:
      'Graphic design means using words, colors, and shapes to share one clear idea. Always ask: who is this for, and what do I want them to do?',
    visualCard: {
      title: 'The 3 Pillars of a Poster',
      caption: 'Purpose, Audience, and One Main Message work together to create clarity.',
      svgType: 'pillars',
    },
    audioDescription:
      'Visual diagram description: Three navy rounded cards sit side by side. The first card is labeled Purpose with a target icon. The second card is labeled Audience with a people icon. The third card is labeled One Main Message with a bright yellow star icon pointing to a clean poster layout.',
    transcript: [
      {
        slideTitle: 'Slide 1: Design is Communication',
        slideVisualText: 'Words + Shapes + Color = Clear Message',
        line: 'Welcome to Graphic Design Foundations. Graphic design is simply sharing a clear message using words, shapes, and color.',
      },
      {
        slideTitle: 'Slide 2: Ask Three Questions',
        slideVisualText: '1. Purpose  2. Audience  3. Main Message',
        line: 'Before you start designing, ask three questions: What is the purpose, who is the audience, and what is the one main message?',
      },
      {
        slideTitle: 'Slide 3: Keep It Simple',
        slideVisualText: 'Less Clutter = Faster Reading',
        line: 'Leave breathing room on your page. A clean poster with one strong headline is much easier to read than a crowded page.',
      },
    ],
    quiz: [
      {
        question: 'What is the main goal of graphic design?',
        options: [
          'To fill every inch of the page with decorations',
          'To communicate a clear message to a specific audience',
          'To use as many fonts as possible',
        ],
        correctIndex: 1,
        feedback: 'Graphic design is visual communication focused on clarity and audience.',
      },
      {
        question: 'How many main messages should a beginner poster focus on?',
        options: ['One clear main message', 'Five unrelated messages', 'Zero messages'],
        correctIndex: 0,
        feedback: 'Focusing on one main message helps viewers understand your poster in seconds.',
      },
      {
        question: 'Which question should you ask before designing?',
        options: [
          'Who is my audience and what should they do?',
          'How can I hide the headline?',
          'Can I remove all spacing?',
        ],
        correctIndex: 0,
        feedback: 'Knowing your audience guides every choice you make in a design.',
      },
    ],
    practiceTask: {
      prompt: 'Open the Poster Editor and load the "Event Poster" template. Change the headline to match a clear purpose.',
      ctaLabel: 'Practice in Poster Editor',
    },
  },
  {
    id: 'layout-alignment',
    number: 2,
    title: 'Layout and Alignment',
    minutes: 10,
    goal: 'Use grids, alignment, and white space to make designs feel calm and organized.',
    steps: [
      'Alignment means lining up edges of text and shapes along invisible straight lines.',
      'White space (empty space) is not wasted space—it gives eyes room to rest.',
      'Group related items close together so viewers see they belong together.',
      'Keep equal margins around the edges of your poster.',
    ],
    fullText: [
      'When elements are placed randomly, a poster feels chaotic. Alignment connects elements visually by lining up their left edges, centers, or tops.',
      'White space—also called negative space—is the empty area around your text and shapes. Generous spacing makes your design look professional and much easier to read for people with cognitive or visual fatigue.',
      'A simple two-column or centered grid keeps your margins consistent and prevents elements from touching the edge of the page.',
    ],
    simpleSummary:
      'Line things up neatly and leave empty space around them. Put related things close together, and keep space between different groups.',
    visualCard: {
      title: 'Aligned Grid vs. Cluttered Layout',
      caption: 'Left-aligned text with even margins is faster to scan than scattered boxes.',
      svgType: 'alignment',
    },
    audioDescription:
      'Visual diagram description: Two poster outlines side by side. The left outline shows Unaligned boxes scattered at different angles. The right outline shows Aligned boxes lined up neatly along a vertical dashed guide line with even outer margins.',
    transcript: [
      {
        slideTitle: 'Slide 1: Invisible Lines',
        slideVisualText: 'Align Left Edges or Centers',
        line: 'Alignment means lining up your text and shapes along invisible straight lines so the page feels calm and intentional.',
      },
      {
        slideTitle: 'Slide 2: Respect White Space',
        slideVisualText: 'Empty Space = Breathing Room',
        line: 'Do not fill every corner. Empty space around your headline draws attention right to it.',
      },
      {
        slideTitle: 'Slide 3: Group Related Items',
        slideVisualText: 'Title + Date Together | Details Separate',
        line: 'Place related information close together, like an event title and its date, while leaving space between separate sections.',
      },
    ],
    quiz: [
      {
        question: 'Why is white space important in a poster?',
        options: [
          'It makes the poster look unfinished',
          'It gives the viewer’s eyes room to rest and improves readability',
          'It is only used when you run out of ideas',
        ],
        correctIndex: 1,
        feedback: 'White space reduces visual clutter and makes key content stand out.',
      },
      {
        question: 'What does alignment do?',
        options: [
          'Lines up elements along shared edges or centers',
          'Makes every word a different color',
          'Rotates text upside down',
        ],
        correctIndex: 0,
        feedback: 'Alignment creates visual order and makes layouts easy to scan.',
      },
      {
        question: 'How should related items be placed?',
        options: [
          'In opposite corners of the page',
          'Close together in a clear group',
          'Hidden behind shapes',
        ],
        correctIndex: 1,
        feedback: 'Grouping related items helps viewers understand relationships immediately.',
      },
    ],
    practiceTask: {
      prompt: 'In the Poster Editor, align your headline and body text to the same left edge or center.',
      ctaLabel: 'Try Alignment in Editor',
    },
  },
  {
    id: 'typography',
    number: 3,
    title: 'Typography',
    minutes: 10,
    goal: 'Choose readable fonts, clear size hierarchy, and accessible line spacing.',
    steps: [
      'Use at most 2 fonts in one poster: one for headings, one for body text.',
      'Make your main headline at least twice as large as your body text.',
      'Avoid all-caps for long paragraphs because it slows down reading.',
      'Keep lines short and left-aligned for easy reading.',
    ],
    fullText: [
      'Typography is the art of arranging text so it is both attractive and easy to read. Readable typography is one of the most important parts of accessible design.',
      'Size creates hierarchy: the biggest text is read first, medium text second, and small text last. Use size and bold weight to show what matters most.',
      'Sans-serif fonts like Inter, Verdana, or Arial are clean and clear on screens. Avoid using decorative or script fonts for small body text.',
    ],
    simpleSummary:
      'Pick clean fonts that are easy to read. Make your title big, your details smaller, and avoid typing long sentences in ALL CAPS.',
    visualCard: {
      title: 'Type Hierarchy Ladder',
      caption: 'Headline (42px Bold) -> Subheading (24px) -> Body Details (16px).',
      svgType: 'typography',
    },
    audioDescription:
      'Visual diagram description: Three stacked text blocks showing size hierarchy. Top block says "Main Event" in 42px bold navy. Middle block says "Saturday, May 12" in 24px medium blue. Bottom block says "Free community workshop at City Hall." in 16px regular text.',
    transcript: [
      {
        slideTitle: 'Slide 1: Hierarchy Guides the Eye',
        slideVisualText: 'Big = Read First | Small = Read Later',
        line: 'Size tells the reader where to look first. Always make your main headline much larger than your supporting details.',
      },
      {
        slideTitle: 'Slide 2: Stick to 1 or 2 Fonts',
        slideVisualText: '1 Clean Sans-Serif + 1 Accent Weight',
        line: 'Using too many fonts looks messy. One clean sans-serif font in bold and regular weights is often all you need.',
      },
      {
        slideTitle: 'Slide 3: Readable Body Text',
        slideVisualText: 'Left-Aligned + Normal Case',
        line: 'Left-aligned, normal-case text is easiest to read for everyone, including people with dyslexia or low vision.',
      },
    ],
    quiz: [
      {
        question: 'How many font families should a beginner poster usually use?',
        options: ['1 or 2 clean fonts', '5 or 6 different fonts', 'A different font for every word'],
        correctIndex: 0,
        feedback: 'Limiting to 1 or 2 fonts keeps your design cohesive and readable.',
      },
      {
        question: 'What is visual hierarchy in typography?',
        options: [
          'Making all text the exact same size',
          'Using size and weight so the most important text is read first',
          'Putting body text at the top in tiny letters',
        ],
        correctIndex: 1,
        feedback: 'Hierarchy uses size and weight to guide the reader from headline to details.',
      },
      {
        question: 'Why should you avoid long paragraphs in ALL CAPS?',
        options: [
          'All caps reduces word-shape recognition and slows reading',
          'All caps cannot be printed',
          'All caps uses more ink only',
        ],
        correctIndex: 0,
        feedback: 'Mixed-case letters have distinct shapes that are much easier to read.',
      },
    ],
    practiceTask: {
      prompt: 'In the Poster Editor, create a title at 40px+ and a detail line at 18px to practice hierarchy.',
      ctaLabel: 'Practice Typography',
    },
  },
  {
    id: 'color-contrast',
    number: 4,
    title: 'Color and Contrast',
    minutes: 12,
    goal: 'Build a balanced color palette and verify WCAG AA text contrast.',
    steps: [
      'Pick 1 main dark or light background, 1 primary color, and 1 accent color.',
      'Text must have strong contrast against its background (at least 4.5:1 for normal text).',
      'Never rely on color alone to show meaning—pair color with text or icons.',
      'Use the Contrast Checker in the Poster Editor to test your colors.',
    ],
    fullText: [
      'Color sets the mood of your design, but contrast makes it readable. If light gray text sits on a white background, many people—including anyone viewing a screen in sunlight or with low vision—cannot read it.',
      'WCAG (Web Content Accessibility Guidelines) recommends a contrast ratio of at least 4.5:1 for normal text and 3:1 for large headings.',
      'Also remember color blindness: never use red and green alone to mean "stop" or "go". Always add a clear label or icon alongside color.',
    ],
    simpleSummary:
      'Use dark text on light backgrounds, or light text on dark backgrounds. Use our Contrast Checker to make sure everyone can read your words.',
    visualCard: {
      title: 'Contrast Comparison',
      caption: 'Navy #0B1F44 on White #FFFFFF passes at 16.4:1. Light gray fails.',
      svgType: 'contrast',
    },
    audioDescription:
      'Visual diagram description: Two color swatches side by side. The left card shows white background with dark navy text reading "Pass 16.4:1" and a checkmark. The right card shows light gray background with medium gray text reading "Fail 2.1:1" and an X mark.',
    transcript: [
      {
        slideTitle: 'Slide 1: Contrast Means Readability',
        slideVisualText: 'WCAG AA: 4.5:1 Normal Text | 3:1 Large Text',
        line: 'Contrast is the difference in brightness between text and background. Aim for at least 4.5 to 1 for normal text.',
      },
      {
        slideTitle: 'Slide 2: Simple 3-Color Palette',
        slideVisualText: 'Background + Primary + 1 Warm Accent',
        line: 'A great beginner palette uses a clean background, one primary brand color like navy, and one bright accent like gold.',
      },
      {
        slideTitle: 'Slide 3: Never Color Alone',
        slideVisualText: 'Color + Icon + Text Label',
        line: 'Always pair color with an icon or word so people who are colorblind never miss the meaning.',
      },
    ],
    quiz: [
      {
        question: 'What is the minimum WCAG AA contrast ratio for normal-sized text?',
        options: ['1.5:1', '4.5:1', '10:1'],
        correctIndex: 1,
        feedback: 'WCAG AA requires at least 4.5:1 for normal text and 3:1 for large text.',
      },
      {
        question: 'Why should you avoid relying on color alone for status?',
        options: [
          'People with color vision deficiency may not distinguish the colors',
          'Color does not show up on laptops',
          'Icons are illegal in posters',
        ],
        correctIndex: 0,
        feedback: 'Pairing color with icons and text ensures everyone understands the message.',
      },
      {
        question: 'Which pair has the strongest contrast?',
        options: [
          'Yellow text on a white background',
          'Dark navy text on a white background',
          'Light blue text on a medium blue background',
        ],
        correctIndex: 1,
        feedback: 'Dark navy on white gives very high contrast (over 16:1).',
      },
    ],
    practiceTask: {
      prompt: 'Open the Poster Editor, select a text box, and test the live Contrast Checker and "Fix contrast" button.',
      ctaLabel: 'Test Contrast in Editor',
    },
  },
  {
    id: 'images-shapes',
    number: 5,
    title: 'Images and Shapes',
    minutes: 9,
    goal: 'Use simple shapes, icons, and framing to organize and highlight content.',
    steps: [
      'Use rectangles as background cards or banners behind headlines.',
      'Use circles or icons to draw attention to key numbers or calls to action.',
      'Keep shapes behind text by adjusting layer order.',
      'Always add alt text or descriptions so screen-reader users know what is shown.',
    ],
    fullText: [
      'You do not need complex photography to make a great poster. Simple geometric shapes—rectangles, circles, and clean icons—can frame your text and create visual interest.',
      'Layer order matters: place background shapes behind your text so words stay crisp and readable. Check contrast between your text and the shape behind it.',
      'In inclusive design, every visual element has a purpose and a text description so no one is left out.',
    ],
    simpleSummary:
      'Use rectangles to frame text and circles or icons to highlight important spots. Keep background shapes behind your words.',
    visualCard: {
      title: 'Shape Framing & Layers',
      caption: 'A navy banner rectangle behind white headline text creates instant focus.',
      svgType: 'shapes',
    },
    audioDescription:
      'Visual diagram description: A layered poster illustration showing a wide navy rectangle at the top, a bright yellow circle badge on the right, and crisp white text sitting on top of the navy rectangle.',
    transcript: [
      {
        slideTitle: 'Slide 1: Shapes Create Structure',
        slideVisualText: 'Rectangles Frame | Circles Highlight',
        line: 'Rectangles act like shelves for your text, while circles and stars highlight key details like dates or prices.',
      },
      {
        slideTitle: 'Slide 2: Layer Order',
        slideVisualText: 'Background -> Shapes -> Text on Top',
        line: 'Always keep decorative shapes behind your text so nothing covers your words.',
      },
      {
        slideTitle: 'Slide 3: Describe Your Visuals',
        slideVisualText: 'Every Visual Has Alt Text',
        line: 'Adding a clear description of your poster makes your artwork accessible to blind and low-vision readers.',
      },
    ],
    quiz: [
      {
        question: 'How can a rectangle shape help a poster layout?',
        options: [
          'It can act as a banner or card to frame text',
          'It should cover up the main title',
          'It replaces all words',
        ],
        correctIndex: 0,
        feedback: 'Rectangles help group and highlight important sections of text.',
      },
      {
        question: 'Where should background shapes sit in layer order?',
        options: ['In front of the text', 'Behind the text', 'Outside the canvas'],
        correctIndex: 1,
        feedback: 'Background shapes belong behind text so words remain readable.',
      },
      {
        question: 'Why do we generate a poster description (alt text)?',
        options: [
          'So screen-reader users can understand the layout and visuals',
          'To make the file larger',
          'To hide the poster',
        ],
        correctIndex: 0,
        feedback: 'Alt text ensures blind and low-vision users can experience the design.',
      },
    ],
    practiceTask: {
      prompt: 'Add a rectangle banner and an icon (star, heart, or arrow) in the Poster Editor, then move the rectangle behind your text.',
      ctaLabel: 'Build with Shapes',
    },
  },
  {
    id: 'final-project',
    number: 6,
    title: 'Final Project: Create a Poster',
    minutes: 15,
    goal: 'Combine purpose, layout, typography, contrast, and shapes into a finished poster.',
    steps: [
      'Choose a topic (community event, awareness campaign, or workshop).',
      'Add at least 3 elements: a headline, supporting details, and a shape or icon.',
      'Check that every text element passes the WCAG AA Contrast Checker.',
      'Save your poster to your Portfolio and export it as a PNG image.',
    ],
    fullText: [
      'Now it is time to bring everything together. In this final project, you will design a complete, accessible poster from scratch or from a starter template.',
      'Make sure your poster has one clear message, clean alignment, strong typography hierarchy, and passing color contrast.',
      'When you finish, click "Save to Portfolio" with at least 3 elements on your canvas. You can also use "Describe my poster" to hear or read an accessible summary of your work.',
    ],
    simpleSummary:
      'Make your own poster with at least 3 parts (like a title, details, and a shape). Check the contrast, then save it to your Portfolio!',
    visualCard: {
      title: 'Final Project Checklist',
      caption: '3+ Elements, Clear Hierarchy, Passing Contrast, Saved to Portfolio.',
      svgType: 'checklist',
    },
    audioDescription:
      'Visual diagram description: A vertical checklist with four green checkmarks: 1. Clear headline, 2. Clean alignment, 3. Passing contrast, 4. Saved to Portfolio.',
    transcript: [
      {
        slideTitle: 'Slide 1: Your Design Checklist',
        slideVisualText: 'Message + Layout + Type + Contrast + Shapes',
        line: 'You have learned all five core skills of graphic design. Now combine them in one finished poster.',
      },
      {
        slideTitle: 'Slide 2: Minimum 3 Elements',
        slideVisualText: 'Headline + Details + Shape or Icon',
        line: 'Add at least three elements to your canvas, check your contrast ratio, and align your edges neatly.',
      },
      {
        slideTitle: 'Slide 3: Save and Export',
        slideVisualText: 'Save to Portfolio + Export PNG',
        line: 'Save your poster to your portfolio to complete the final project, and export a PNG to share anywhere.',
      },
    ],
    quiz: [
      {
        question: 'How many elements are required to complete the Final Project in the editor?',
        options: ['At least 3 elements', 'Exactly 25 elements', '0 elements'],
        correctIndex: 0,
        feedback: 'Saving a poster with at least 3 elements completes the final project task.',
      },
      {
        question: 'What should you check before saving your final poster?',
        options: [
          'Contrast ratio, alignment, and clear hierarchy',
          'That all text is invisible',
          'That elements overlap randomly',
        ],
        correctIndex: 0,
        feedback: 'Checking contrast, alignment, and hierarchy ensures an accessible, polished poster.',
      },
      {
        question: 'What formats can you save or download from the Poster Editor?',
        options: [
          'Save to Portfolio and Export as PNG',
          'Only plain audio',
          'Nothing can be saved',
        ],
        correctIndex: 0,
        feedback: 'You can save directly to your local portfolio and export a PNG image.',
      },
    ],
    practiceTask: {
      prompt: 'Create a poster with at least 3 elements, verify contrast passes, and click "Save to Portfolio".',
      ctaLabel: 'Start Final Project',
    },
  },
];
