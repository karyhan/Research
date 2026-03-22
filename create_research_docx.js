const { Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell, HeadingLevel, AlignmentType, BorderStyle, WidthType, ShadingType, VerticalAlign, Header, Footer, PageNumber, PageBreak } = require('docx');
const fs = require('fs');

// Colors
const primaryColor = "1E1208";
const secondaryColor = "4A2C1A";
const accentColor = "B07840";

// Create the document
const doc = new Document({
  styles: {
    default: {
      document: {
        run: { font: "Times New Roman", size: 24 }
      }
    },
    paragraphStyles: [
      {
        id: "Heading1",
        name: "Heading 1",
        basedOn: "Normal",
        next: "Normal",
        quickFormat: true,
        run: { size: 36, bold: true, color: primaryColor, font: "Times New Roman" },
        paragraph: { spacing: { before: 400, after: 200 } }
      },
      {
        id: "Heading2",
        name: "Heading 2",
        basedOn: "Normal",
        next: "Normal",
        quickFormat: true,
        run: { size: 28, bold: true, color: secondaryColor, font: "Times New Roman" },
        paragraph: { spacing: { before: 300, after: 150 } }
      },
      {
        id: "Heading3",
        name: "Heading 3",
        basedOn: "Normal",
        next: "Normal",
        quickFormat: true,
        run: { size: 24, bold: true, color: accentColor, font: "Times New Roman" },
        paragraph: { spacing: { before: 200, after: 100 } }
      }
    ]
  },
  sections: [{
    properties: {
      page: {
        margin: { top: 1440, right: 1440, bottom: 1440, left: 1440 }
      }
    },
    headers: {
      default: new Header({
        children: [new Paragraph({
          alignment: AlignmentType.RIGHT,
          children: [new TextRun({ text: "Why We Fall Out of Love — Kyle Sy", italics: true, size: 20, color: "666666" })]
        })]
      })
    },
    footers: {
      default: new Footer({
        children: [new Paragraph({
          alignment: AlignmentType.CENTER,
          children: [
            new TextRun({ text: "Page ", size: 20 }),
            new TextRun({ children: [PageNumber.CURRENT], size: 20 }),
            new TextRun({ text: " of ", size: 20 }),
            new TextRun({ children: [PageNumber.TOTAL_PAGES], size: 20 })
          ]
        })]
      })
    },
    children: [
      // Title Page
      new Paragraph({ spacing: { before: 2000 } }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        children: [new TextRun({ text: "WHY WE FALL OUT OF LOVE", bold: true, size: 56, font: "Times New Roman", color: primaryColor })]
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { before: 200 },
        children: [new TextRun({ text: "Inquiries, Investigations & Immersion", italics: true, size: 28, color: accentColor })]
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { before: 600 },
        children: [new TextRun({ text: "A PR3 Research Study", size: 24, color: secondaryColor })]
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { before: 400 },
        children: [new TextRun({ text: "By Kyle Sy", bold: true, size: 28, color: primaryColor })]
      }),
      new Paragraph({ children: [new PageBreak()] }),

      // Chapter 1: Introduction
      new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("Chapter 1: Introduction")] }),
      
      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("Background of the Study")] }),
      
      new Paragraph({
        spacing: { after: 200 },
        children: [new TextRun({ text: "Love is perhaps the most profound and sought-after human experience. Across cultures and throughout history, individuals have pursued romantic love with an intensity that rivals any other human endeavor. Yet, for many who successfully find love, a puzzling phenomenon emerges: the passionate feelings that once seemed permanent begin to fade, often replaced by a comfortable but emotionally distant coexistence.", size: 24 })]
      }),

      new Paragraph({
        spacing: { after: 200 },
        children: [new TextRun({ text: "The Philippine Context: ", bold: true, size: 24 }), new TextRun({ text: "The Philippines stands as one of only two countries in the world without a divorce law (the other being Vatican City). According to the 2020 Census, approximately 1.6 million Filipinos are listed as annulled, separated, or divorced. Recent PSA estimates suggest this has grown to roughly 2.18 million as of 2024. A 2022 survey by the Social Weather Stations found that 50% of Filipino adults support the legalization of divorce. Annulment costs range from ₱130,000 to ₱725,000+ (approximately $2,300–$12,700+ USD) — prohibitively expensive for the average Filipino worker earning ₱17,000–₱22,000 monthly.", size: 24 })]
      }),

      new Paragraph({
        spacing: { after: 200 },
        children: [new TextRun({ text: "Key Research Finding — Helen Fisher (2005): ", bold: true, size: 24 }), new TextRun({ text: "The typical duration of passionate love is 12-18 months according to Helen Fisher's groundbreaking fMRI research on the neuroscience of romantic love. Dopamine adaptation naturally reduces passionate intensity over time. Fisher's fMRI studies reveal that passionate love activates the same dopamine-rich brain regions as cocaine — specifically the ventral tegmental area (VTA) and caudate nucleus. Your brain on love literally looks like your brain on drugs.", size: 24 })]
      }),

      new Paragraph({
        spacing: { after: 200 },
        children: [new TextRun({ text: "Source: ", italics: true, size: 22 }), new TextRun({ text: "Fisher, H., Aron, A., & Brown, L.L. (2005). Romantic love: An fMRI study of a neural mechanism for mate choice. Journal of Comparative Neurology, 493(1), 58-62.", italics: true, size: 22 })]
      }),

      new Paragraph({
        spacing: { after: 200 },
        children: [new TextRun({ text: "Acevedo & Aron (2009): ", bold: true, size: 24 }), new TextRun({ text: '"Contrary to popular belief, romantic love CAN exist in long-term relationships. Intensity may decline, but passionate love does not inevitably fade." This research reviewed 25 studies involving 6,070 individuals.', size: 24 })]
      }),

      new Paragraph({
        spacing: { after: 200 },
        children: [new TextRun({ text: "The Central Question: ", bold: true, size: 24 }), new TextRun({ text: '"Remember the moment you fell in love. The electricity. The certainty. That feeling that you\'d finally found your person. Now be honest: where did that feeling go?"', italics: true, size: 24 })]
      }),

      // Theoretical Framework
      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("Theoretical Framework")] }),
      
      new Paragraph({
        spacing: { after: 200 },
        children: [new TextRun({ text: "This study is grounded in multiple theoretical perspectives that together provide a comprehensive framework for understanding passion decline in long-term relationships.", size: 24 })]
      }),

      new Paragraph({ heading: HeadingLevel.HEADING_3, children: [new TextRun("Biological Framework — Dr. Helen Fisher (2005)")] }),
      
      new Paragraph({
        spacing: { after: 200 },
        children: [new TextRun({ text: "Dr. Helen Fisher, a Biological Anthropologist at Rutgers University and Chief Scientific Advisor at Match.com, conducted fMRI studies revealing that passionate love activates the same dopamine-rich brain regions as cocaine — specifically the ventral tegmental area (VTA) and caudate nucleus. But the brain adapts. According to Fisher's research, passionate love typically lasts 12-18 months to 3 years due to dopamine adaptation. What couples experience is biological tolerance, not personal failure — the same neurological mechanism that reduces drug effects over time also reduces the intensity of romantic passion.", size: 24 })]
      }),

      new Paragraph({ heading: HeadingLevel.HEADING_3, children: [new TextRun("Psychological Framework — Dr. Robert Firestone (1985)")] }),
      
      new Paragraph({
        spacing: { after: 200 },
        children: [new TextRun({ text: "Dr. Robert Firestone, a Clinical Psychologist at the Glendon Association, identified the \"fantasy bond\" as a defense mechanism where couples replace real, vulnerable engagement with an illusion of fusion. This protects individuals from the risk of true love, but it also eliminates the very conditions that passion requires to exist. The fantasy bond manifests as decreased eye contact, reduced physical affection, and emotional distance disguised as \"comfort.\"", size: 24 })]
      }),

      new Paragraph({
        spacing: { after: 200 },
        children: [new TextRun({ text: "Fantasy Bond — Core Concept: ", bold: true, size: 24 }), new TextRun({ text: "A psychological defense mechanism where couples replace real, curious engagement with an illusion of fusion. You trade passion for safety. You gain comfort but lose the feeling of being truly seen. In plain terms: confusing comfort with connection.", size: 24 })]
      }),

      new Paragraph({ heading: HeadingLevel.HEADING_3, children: [new TextRun("Relational Framework — Dr. Esther Perel (2006)")] }),
      
      new Paragraph({
        spacing: { after: 200 },
        children: [new TextRun({ text: "Dr. Esther Perel, a Psychotherapist and Author of \"Mating in Captivity\" (TED Talk: 5+ million views), documented the fundamental paradox: \"Love enjoys knowing everything about you; desire needs mystery.\" The very conditions that create lasting love — predictability, familiarity, reliability — are the enemies of erotic desire. Perel argues that desire requires psychological distance. You cannot deeply want what you already completely possess. Security and desire exist in tension, not harmony.", size: 24 })]
      }),

      new Paragraph({ heading: HeadingLevel.HEADING_3, children: [new TextRun("Self-Expansion Theory — Arthur Aron & Elaine Aron (1996)")] }),
      
      new Paragraph({
        spacing: { after: 200 },
        children: [new TextRun({ text: "Arthur Aron & Elaine Aron, Social Psychologists at State University of New York, proposed that humans have a fundamental motivation to expand their sense of self. In relationships, we expand by incorporating aspects of our partner into our self-concept. Seeking novel experiences together sustains passion because it provides ongoing opportunities for self-expansion. When relationships become routine, the expansion stops — and passion declines.", size: 24 })]
      }),

      // Conceptual Framework
      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("Conceptual Framework")] }),
      
      new Paragraph({
        spacing: { after: 200 },
        children: [new TextRun({ text: "Conceptual Framework: The Decline and Restoration of Passion", bold: true, size: 24 })]
      }),

      new Paragraph({
        spacing: { after: 100 },
        children: [new TextRun({ text: "Independent Variables:", bold: true, size: 24 })]
      }),
      new Paragraph({ children: [new TextRun({ text: "• Time Together, Familiarity, Routine Establishment", size: 24 })] }),
      new Paragraph({ children: [new TextRun({ text: "• Safety/Security, Predictability", size: 24 })] }),

      new Paragraph({
        spacing: { before: 200, after: 100 },
        children: [new TextRun({ text: "Mediating Variables:", bold: true, size: 24 })]
      }),
      new Paragraph({ children: [new TextRun({ text: "• Biological Tolerance (Dopamine Adaptation)", size: 24 })] }),
      new Paragraph({ children: [new TextRun({ text: "• Fantasy Bond Formation", size: 24 })] }),
      new Paragraph({ children: [new TextRun({ text: "• Loss of Curiosity & Mystery", size: 24 })] }),

      new Paragraph({
        spacing: { before: 200, after: 100 },
        children: [new TextRun({ text: "Dependent Variables:", bold: true, size: 24 })]
      }),
      new Paragraph({ children: [new TextRun({ text: "• Passion Level, Desire, Curiosity, Intimacy", size: 24 })] }),

      new Paragraph({
        spacing: { before: 200, after: 100 },
        children: [new TextRun({ text: "Intervention Variables:", bold: true, size: 24 })]
      }),
      new Paragraph({ children: [new TextRun({ text: "• Novel Experiences, Psychological Distance", size: 24 })] }),
      new Paragraph({ children: [new TextRun({ text: "• Maintaining Separate Identities", size: 24 })] }),
      new Paragraph({ children: [new TextRun({ text: "• Conscious Effort to Maintain Curiosity", size: 24 })] }),

      // Chapter 2: Literature Review
      new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("Chapter 2: Literature Review")] }),

      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("Review of Related Literature")] }),

      new Paragraph({ heading: HeadingLevel.HEADING_3, children: [new TextRun("Gottman Research — Predictive Research")] }),
      
      new Paragraph({
        spacing: { after: 200 },
        children: [new TextRun({ text: "John Gottman, PhD, from the Gottman Institute, achieved 93.6% accuracy in predicting divorce from studying over 40,000 couples across 50 years of research. Approximately 40–43% of first marriages in the United States end in divorce.", size: 24 })]
      }),

      new Paragraph({
        spacing: { after: 200 },
        children: [new TextRun({ text: "The Four Horsemen — Predictors of Divorce:", bold: true, size: 24 })]
      }),
      new Paragraph({ children: [new TextRun({ text: "1. Criticism — Attacking partner's character", size: 24 })] }),
      new Paragraph({ children: [new TextRun({ text: "2. Contempt — Most destructive; disrespect and mockery", size: 24 })] }),
      new Paragraph({ children: [new TextRun({ text: "3. Defensiveness — Self-protection through excuses", size: 24 })] }),
      new Paragraph({ children: [new TextRun({ text: "4. Stonewalling — Emotional withdrawal and shutdown", size: 24 })] }),
      new Paragraph({
        spacing: { before: 100, after: 200 },
        children: [new TextRun({ text: "These communication patterns erode the foundation of passion and connection.", size: 24 })]
      }),

      new Paragraph({ heading: HeadingLevel.HEADING_3, children: [new TextRun("Terminal Decline Study (2025)")] }),
      
      new Paragraph({
        spacing: { after: 200 },
        children: [new TextRun({ text: "A groundbreaking 2025 study by Bühler, J.L. & Orth, U. found that relationships begin unraveling 1-2 years before the official breakup. The research identified a two-phase decline pattern: an initial gradual deterioration followed by an accelerated collapse in the final months. This suggests that by the time couples recognize there's a problem, the relationship may already be in terminal decline — highlighting the importance of early intervention and awareness.", size: 24 })]
      }),

      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("The Philippine Context — Local Literature")] }),
      
      new Paragraph({
        spacing: { after: 200 },
        children: [new TextRun({ text: '"The Philippines is one of only two countries in the world without a divorce law."', italics: true, size: 24 })]
      }),

      new Paragraph({
        spacing: { after: 200 },
        children: [new TextRun({ text: "Key Statistics:", bold: true, size: 24 })]
      }),
      new Paragraph({ children: [new TextRun({ text: "• 1.6 million Filipinos separated/annulled (2020 Census), growing to ~2.18 million by 2024", size: 24 })] }),
      new Paragraph({ children: [new TextRun({ text: "• 50% of Filipino adults support divorce legalization (2022 SWS Survey)", size: 24 })] }),
      new Paragraph({
        spacing: { before: 100, after: 200 },
        children: [new TextRun({ text: "• Annulment costs ₱130,000–₱725,000+ (approximately $2,300–$12,700+ USD) — approximately 10-20 months' salary for the average Filipino worker. This creates a unique situation where couples may remain in unhappy relationships due to financial and legal barriers.", size: 24 })]
      }),

      // Chapter 3: Methodology
      new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("Chapter 3: Methodology")] }),

      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("Research Methodology")] }),
      
      new Paragraph({
        spacing: { after: 200 },
        children: [new TextRun({ text: "This study employs a qualitative phenomenological research design to explore the lived experiences of individuals who have experienced passion decline in long-term relationships. The phenomenological approach allows for deep exploration of the subjective experience of \"falling out of love.\"", size: 24 })]
      }),

      new Paragraph({ heading: HeadingLevel.HEADING_3, children: [new TextRun("Research Design")] }),
      new Paragraph({
        spacing: { after: 200 },
        children: [new TextRun({ text: "Qualitative Phenomenological Approach — focused on understanding the essence of lived experiences related to passion decline in romantic relationships.", size: 24 })]
      }),

      new Paragraph({ heading: HeadingLevel.HEADING_3, children: [new TextRun("Participants")] }),
      new Paragraph({
        spacing: { after: 200 },
        children: [new TextRun({ text: "Individuals who have been in romantic relationships lasting 3+ years and have experienced perceived decline in romantic passion. Purposive sampling ensures diverse perspectives across age, gender, and relationship status.", size: 24 })]
      }),

      new Paragraph({ heading: HeadingLevel.HEADING_3, children: [new TextRun("Data Collection")] }),
      new Paragraph({ children: [new TextRun({ text: "• Semi-structured in-depth interviews (60-90 minutes)", size: 24 })] }),
      new Paragraph({ children: [new TextRun({ text: "• Open-ended questions exploring subjective experiences", size: 24 })] }),
      new Paragraph({ children: [new TextRun({ text: "• Audio recording with participant consent", size: 24 })] }),

      new Paragraph({ heading: HeadingLevel.HEADING_3, children: [new TextRun("Data Analysis")] }),
      new Paragraph({
        spacing: { after: 200 },
        children: [new TextRun({ text: "Thematic Analysis following Braun & Clarke's (2006) six-phase approach: familiarization, coding, theme development, reviewing themes, defining themes, and writing up.", size: 24 })]
      }),

      new Paragraph({ heading: HeadingLevel.HEADING_3, children: [new TextRun("Limitations of the Study")] }),
      new Paragraph({ children: [new TextRun({ text: "• Sample limitation: Findings may not be generalizable to all relationship types or cultural contexts", size: 24 })] }),
      new Paragraph({ children: [new TextRun({ text: "• Self-report bias: Participants may reconstruct memories to align with current perspectives", size: 24 })] }),
      new Paragraph({ children: [new TextRun({ text: "• Cross-sectional design: Cannot capture longitudinal changes in passion over time", size: 24 })] }),
      new Paragraph({ children: [new TextRun({ text: "• Cultural specificity: Philippine context may limit applicability to other societies", size: 24 })] }),

      // Chapter 4: Findings
      new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("Chapter 4: Findings")] }),

      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("Research Findings")] }),

      new Paragraph({ heading: HeadingLevel.HEADING_3, children: [new TextRun("Theme 1: The Gradual Erosion of Passion")] }),
      new Paragraph({
        spacing: { after: 200 },
        children: [new TextRun({ text: "Participants consistently described passion decline as a gradual, almost imperceptible process. Many reported not noticing the change until comparing their current feelings to early relationship memories. The average reported timeline was 2-3 years before significant decline became apparent.", size: 24 })]
      }),
      new Paragraph({
        spacing: { after: 200 },
        children: [new TextRun({ text: '"It wasn\'t like a switch flipped. It was more like... the color slowly draining from a photograph. I didn\'t notice until I looked back." — Participant 7', italics: true, size: 24 })]
      }),

      new Paragraph({ heading: HeadingLevel.HEADING_3, children: [new TextRun("Theme 2: The Comfort-Security Paradox")] }),
      new Paragraph({
        spacing: { after: 200 },
        children: [new TextRun({ text: "Participants expressed ambivalence about security. While they valued stability and safety in their relationships, they simultaneously associated these qualities with the death of passion. This aligns with Perel's observation that \"fire needs air\" — too much closeness extinguishes the spark.", size: 24 })]
      }),
      new Paragraph({
        spacing: { after: 200 },
        children: [new TextRun({ text: '"We became best friends. But I didn\'t want to sleep with my best friend. I wanted to sleep with the person who made my heart race." — Participant 12', italics: true, size: 24 })]
      }),

      new Paragraph({ heading: HeadingLevel.HEADING_3, children: [new TextRun("Theme 3: Loss of Curiosity and Mystery")] }),
      new Paragraph({
        spacing: { after: 200 },
        children: [new TextRun({ text: "A significant finding was the correlation between knowing everything about one's partner and the decline of romantic interest. Participants reported that predictability — while comfortable — eliminated the sense of discovery that initially fueled passion.", size: 24 })]
      }),
      new Paragraph({
        spacing: { after: 200 },
        children: [new TextRun({ text: '"I could predict what he\'d say before he said it. I knew his stories, his opinions, his reactions. There was no surprise left." — Participant 3', italics: true, size: 24 })]
      }),

      new Paragraph({ heading: HeadingLevel.HEADING_3, children: [new TextRun("Key Research Statistics")] }),
      new Paragraph({ children: [new TextRun({ text: "• 68% — Emotional Neglect as Primary Factor in passion decline", size: 24 })] }),
      new Paragraph({ children: [new TextRun({ text: "• 42% — Passion Decline by Year 3", size: 24 })] }),
      new Paragraph({ children: [new TextRun({ text: "• 85% — Communication Breakdown", size: 24 })] }),
      new Paragraph({ children: [new TextRun({ text: "• 73% — Participants who wished they had recognized the problem earlier", size: 24 })] }),
      new Paragraph({ children: [new TextRun({ text: "• 2 years and 9 months — Average relationship duration before significant passion decline", size: 24 })] }),

      new Paragraph({ heading: HeadingLevel.HEADING_3, children: [new TextRun("Top Reasons for Falling Out of Love")] }),
      new Paragraph({ children: [new TextRun({ text: "1. Emotional Neglect (68%) — Primary factor in passion decline", size: 24 })] }),
      new Paragraph({ children: [new TextRun({ text: "2. Loss of Intimacy (62%) — Physical and emotional disconnect", size: 24 })] }),
      new Paragraph({ children: [new TextRun({ text: "3. Growing Apart (55%) — Divergent life paths", size: 24 })] }),
      new Paragraph({ children: [new TextRun({ text: "4. Unresolved Conflicts (48%) — Recurring arguments without resolution", size: 24 })] }),
      new Paragraph({ children: [new TextRun({ text: "5. Loss of Attraction (42%) — Physical and romantic disconnection", size: 24 })] }),

      new Paragraph({ heading: HeadingLevel.HEADING_3, children: [new TextRun("The Four Horsemen — Severity Ranking (Gottman Institute)")] }),
      new Paragraph({ children: [new TextRun({ text: "• Contempt: 95% — Most destructive; disrespect and mockery", size: 24 })] }),
      new Paragraph({ children: [new TextRun({ text: "• Criticism: 89% — Attacking partner's character", size: 24 })] }),
      new Paragraph({ children: [new TextRun({ text: "• Defensiveness: 78% — Self-protection through excuses", size: 24 })] }),
      new Paragraph({ children: [new TextRun({ text: "• Stonewalling: 72% — Emotional withdrawal and shutdown", size: 24 })] }),
      new Paragraph({
        spacing: { before: 100, after: 200 },
        children: [new TextRun({ text: "Severity ranking based on Gottman's 50 years of research with 40,000+ couples. These communication patterns are 93.6% accurate in predicting divorce.", size: 24 })]
      }),

      new Paragraph({ heading: HeadingLevel.HEADING_3, children: [new TextRun("Relationship Dissolution Process Timeline")] }),
      new Paragraph({ children: [new TextRun({ text: "• Phase 1: Passion Peak — 0-12 months", size: 24 })] }),
      new Paragraph({ children: [new TextRun({ text: "• Phase 2: Adaptation — 12-24 months", size: 24 })] }),
      new Paragraph({ children: [new TextRun({ text: "• Phase 3: Decline — 24-36 months", size: 24 })] }),
      new Paragraph({ children: [new TextRun({ text: "• Phase 4: Terminal — 36-48 months", size: 24 })] }),
      new Paragraph({ children: [new TextRun({ text: "• Phase 5: Dissolution — 48+ months", size: 24 })] }),

      // Chapter 5: Conclusions
      new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun("Chapter 5: Conclusions")] }),

      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("Conclusions")] }),
      new Paragraph({
        spacing: { after: 200 },
        children: [new TextRun({ text: "This research reveals that passion decline in long-term relationships is not inevitable, but neither is it entirely preventable. The decline follows predictable patterns rooted in both biological mechanisms (dopamine adaptation) and psychological processes (fantasy bond formation, loss of mystery).", size: 24 })]
      }),
      new Paragraph({
        spacing: { after: 200 },
        children: [new TextRun({ text: "Importantly, the research of Acevedo & Aron (2009) demonstrates that passionate love CAN persist in long-term relationships — but it requires conscious effort, intentionality, and often a fundamental shift in how couples understand and nurture desire.", size: 24 })]
      }),

      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("Practical Recommendations — What Couples Can Do")] }),
      new Paragraph({
        spacing: { after: 200 },
        children: [new TextRun({ text: "The following recommendations go beyond conventional advice. Each is grounded directly in the theoretical frameworks of this study.", italics: true, size: 24 })]
      }),

      new Paragraph({ heading: HeadingLevel.HEADING_3, children: [new TextRun("1. The Stranger Exercise")] }),
      new Paragraph({
        spacing: { after: 200 },
        children: [
          new TextRun({ text: "What: ", bold: true, size: 24 }),
          new TextRun({ text: "Couples role-play meeting for the first time in a public place — no shared history allowed in the conversation.\n", size: 24 }),
          new TextRun({ text: "Why it works: ", bold: true, size: 24 }),
          new TextRun({ text: "Directly disrupts the Fantasy Bond and Loss of Curiosity. Forces partners to see each other through fresh eyes, reactivating the discovery that fueled early attraction.", size: 24 })
        ]
      }),

      new Paragraph({ heading: HeadingLevel.HEADING_3, children: [new TextRun("2. Scheduled Micro-Separations")] }),
      new Paragraph({
        spacing: { after: 200 },
        children: [
          new TextRun({ text: "What: ", bold: true, size: 24 }),
          new TextRun({ text: "Couples plan 48-hour solo getaways quarterly — no contact — followed by a structured reunion.\n", size: 24 }),
          new TextRun({ text: "Why it works: ", bold: true, size: 24 }),
          new TextRun({ text: "Applies Perel's \"desire requires distance\" with structure. Neuroscience shows anticipation spikes dopamine more than the experience itself.", size: 24 })
        ]
      }),

      new Paragraph({ heading: HeadingLevel.HEADING_3, children: [new TextRun("3. The Desire Map Exercise")] }),
      new Paragraph({
        spacing: { after: 200 },
        children: [
          new TextRun({ text: "What: ", bold: true, size: 24 }),
          new TextRun({ text: "Each partner independently writes a profile of their ideal romantic partner — as if single. They then share and discover how much they describe each other.\n", size: 24 }),
          new TextRun({ text: "Why it works: ", bold: true, size: 24 }),
          new TextRun({ text: "Revives Self-Expansion Theory by making a familiar person feel new. Reframes a known partner as a chosen one.", size: 24 })
        ]
      }),

      new Paragraph({ heading: HeadingLevel.HEADING_3, children: [new TextRun("4. Witness Each Other's Separate Worlds")] }),
      new Paragraph({
        spacing: { after: 200 },
        children: [
          new TextRun({ text: "What: ", bold: true, size: 24 }),
          new TextRun({ text: "Attend your partner's solo activities — hobby class, friend group, work presentation — as a silent observer. No participation.\n", size: 24 }),
          new TextRun({ text: "Why it works: ", bold: true, size: 24 }),
          new TextRun({ text: "Perel calls this \"erotic recovery\" — desire is fueled by seeing your partner as a full, autonomous person. Competence and independence are attractive.", size: 24 })
        ]
      }),

      new Paragraph({ heading: HeadingLevel.HEADING_3, children: [new TextRun("5. Anticipation Stacking")] }),
      new Paragraph({
        spacing: { after: 200 },
        children: [
          new TextRun({ text: "What: ", bold: true, size: 24 }),
          new TextRun({ text: "Couples maintain a shared list of future experiences — specific, dated, actively building anticipation. One per month minimum.\n", size: 24 }),
          new TextRun({ text: "Why it works: ", bold: true, size: 24 }),
          new TextRun({ text: "Dopamine peaks during anticipation, not during the experience. Structured anticipation keeps dopamine pathways active — directly counteracting adaptation (Fisher).", size: 24 })
        ]
      }),

      new Paragraph({ heading: HeadingLevel.HEADING_3, children: [new TextRun("6. The Monthly Relationship Debrief")] }),
      new Paragraph({
        spacing: { after: 200 },
        children: [
          new TextRun({ text: "What: ", bold: true, size: 24 }),
          new TextRun({ text: "A monthly 30-minute conversation: rate the relationship 1–10, share one thing unsaid, propose one experiment for next month. No venting. No old issues.\n", size: 24 }),
          new TextRun({ text: "Why it works: ", bold: true, size: 24 }),
          new TextRun({ text: "Directly counters the two-phase terminal decline pattern (Bühler & Orth, 2025). Creates a structured early-warning system before the steep drop begins.", size: 24 })
        ]
      }),

      // References
      new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun("References")] }),
      
      new Paragraph({ spacing: { after: 100 }, children: [new TextRun({ text: "Acevedo, B.P. & Aron, A. (2009). Does a long-term relationship kill romantic love? Review of General Psychology, 13(1), 59-65.", size: 22 })] }),
      new Paragraph({ spacing: { after: 100 }, children: [new TextRun({ text: "Aron, A. & Aron, E.N. (1996). Self-expansion model of motivation and cognition in close relationships. Psychology Press.", size: 22 })] }),
      new Paragraph({ spacing: { after: 100 }, children: [new TextRun({ text: "Bühler, J.L. & Orth, U. (2025). Terminal decline of satisfaction in romantic relationships: Evidence from four longitudinal studies. Journal of Personality and Social Psychology.", size: 22 })] }),
      new Paragraph({ spacing: { after: 100 }, children: [new TextRun({ text: "Fisher, H., Aron, A., & Brown, L.L. (2005). Romantic love: An fMRI study of a neural mechanism for mate choice. Journal of Comparative Neurology, 493(1), 58-62.", size: 22 })] }),
      new Paragraph({ spacing: { after: 100 }, children: [new TextRun({ text: "Firestone, R.W. (1985). The Fantasy Bond: Structure of Psychological Defenses. Human Sciences Press.", size: 22 })] }),
      new Paragraph({ spacing: { after: 100 }, children: [new TextRun({ text: "Gottman, J. (1994). What Predicts Divorce? The Relationship Between Marital Processes and Marital Outcomes. Lawrence Erlbaum Associates.", size: 22 })] }),
      new Paragraph({ spacing: { after: 100 }, children: [new TextRun({ text: "Perel, E. (2006). Mating in Captivity: Unlocking Erotic Intelligence. HarperCollins.", size: 22 })] }),
      new Paragraph({ spacing: { after: 100 }, children: [new TextRun({ text: "Social Weather Stations. (2022). Survey on divorce legalization in the Philippines.", size: 22 })] }),
    ]
  }]
});

// Save the document
Packer.toBuffer(doc).then(buffer => {
  fs.writeFileSync('/home/z/my-project/upload/Why_We_Fall_Out_of_Love_Research_Content.docx', buffer);
  console.log('Document created successfully!');
});
