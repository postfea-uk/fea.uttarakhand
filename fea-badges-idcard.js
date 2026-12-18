// fea-badges-idcard.js — Shaped Tiered Member Badges & Dual EC+Wing Dossier Badges (No ID Card Download)
(function () {
  if (window.__FEA_BADGES_IDCARD_INIT__) return;
  window.__FEA_BADGES_IDCARD_INIT__ = true;

  const BADGES = {
  "Aarav Uniyal": {
    "id": "FEA-SD1995",
    "role": "BGM Composer",
    "directorate": "Audio & Sound Directorate",
    "badge": "Audio & Sound Mastering",
    "badges": [
      "Audio & Sound Mastering"
    ],
    "level": "Tier II",
    "levels": [
      "Tier II"
    ]
  },
  "Aarohi Negi": {
    "id": "FEA-EC5410",
    "role": "Sync Integrator",
    "directorate": "Editing Craft Directorate",
    "badge": "Narrative Editorial",
    "badges": [
      "Narrative Editorial"
    ],
    "level": "Tier III",
    "levels": [
      "Tier III"
    ]
  },
  "Abhinav Rana": {
    "id": "FEA-FX7560",
    "role": "Template Artist",
    "directorate": "GFX Directorate",
    "badge": "Narrative Editorial",
    "badges": [
      "Narrative Editorial"
    ],
    "level": "Tier III",
    "levels": [
      "Tier III"
    ]
  },
  "Abhishek Yadav": {
    "id": "FEA-ED3829",
    "role": "Conform Lead",
    "directorate": "Editorial Directorate",
    "badge": "Post Finishing & QC",
    "badges": [
      "Post Finishing & QC"
    ],
    "level": "Tier II",
    "levels": [
      "Tier II"
    ]
  },
  "Aman Joshi": {
    "id": "FEA-CN7175",
    "role": "Lens & Framing",
    "directorate": "Cinematics Directorate",
    "badge": "Narrative Editorial",
    "badges": [
      "Narrative Editorial"
    ],
    "level": "Tier III",
    "levels": [
      "Tier III"
    ]
  },
  "Amit Rajput": {
    "id": "FEA-CG3790",
    "role": "Texture Artist",
    "directorate": "CGI Directorate",
    "badge": "CGI & LookDev",
    "badges": [
      "CGI & LookDev"
    ],
    "level": "Tier III",
    "levels": [
      "Tier III"
    ]
  },
  "Ananya Nautiyal": {
    "id": "FEA-GD8224",
    "role": "Layout Designer",
    "directorate": "Creative Directorate",
    "badge": "Key Art & Identity",
    "badges": [
      "Key Art & Identity"
    ],
    "level": "Tier III",
    "levels": [
      "Tier III"
    ]
  },
  "Anjali Bhatt": {
    "id": "FEA-VX3716",
    "role": "Nuke Artist",
    "directorate": "VFX Directorate",
    "badge": "VFX Compositing",
    "badges": [
      "VFX Compositing"
    ],
    "level": "Tier III",
    "levels": [
      "Tier III"
    ]
  },
  "Ankit Khanduri": {
    "id": "FEA-ED5648",
    "role": "Lead Editor",
    "directorate": "Editorial Directorate",
    "badge": "Narrative Editorial",
    "badges": [
      "Narrative Editorial"
    ],
    "level": "Tier II",
    "levels": [
      "Tier II"
    ]
  },
  "Ankita Bahuguna": {
    "id": "FEA-GC4777",
    "role": "Pre-Press Lead",
    "directorate": "Graphic Craft Directorate",
    "badge": "Narrative Editorial",
    "badges": [
      "Narrative Editorial"
    ],
    "level": "Tier II",
    "levels": [
      "Tier II"
    ]
  },
  "Ankita Joshi": {
    "id": "FEA-MT7209",
    "role": "Sting Designer",
    "directorate": "Motion Directorate",
    "badge": "Motion Choreography",
    "badges": [
      "Motion Choreography"
    ],
    "level": "Tier III",
    "levels": [
      "Tier III"
    ]
  },
  "Ankur Negi": {
    "id": "FEA-MT6082",
    "role": "Keyframe Artist",
    "directorate": "Motion Directorate",
    "badge": "Motion Choreography",
    "badges": [
      "Motion Choreography"
    ],
    "level": "Tier III",
    "levels": [
      "Tier III"
    ]
  },
  "Anurag Shukla": {
    "id": "FEA-ED5554",
    "role": "Promo Lead",
    "directorate": "Editorial Directorate",
    "badge": "Trailer & Promo Cuts",
    "badges": [
      "Trailer & Promo Cuts"
    ],
    "level": "Tier II",
    "levels": [
      "Tier II"
    ]
  },
  "Arjun Bisht": {
    "id": "FEA-CG1066",
    "role": "CGI Lead",
    "directorate": "CGI Directorate",
    "badge": "CGI & LookDev",
    "badges": [
      "Executive Council",
      "CGI & LookDev"
    ],
    "level": "Tier II",
    "levels": [
      "Tier I",
      "Tier II"
    ]
  },
  "Aryan": {
    "id": "FEA-FX6026",
    "role": "GFX Lead",
    "directorate": "GFX Directorate",
    "badge": "Broadcast GFX",
    "badges": [
      "Executive Council",
      "Broadcast GFX"
    ],
    "level": "Tier II",
    "levels": [
      "Tier I",
      "Tier II"
    ]
  },
  "Aryan Semwal": {
    "id": "FEA-GC4928",
    "role": "Key Art Lead",
    "directorate": "Graphic Craft Directorate",
    "badge": "Key Art & Identity",
    "badges": [
      "Key Art & Identity"
    ],
    "level": "Tier II",
    "levels": [
      "Tier II"
    ]
  },
  "Chirag Pandey": {
    "id": "FEA-MT3999",
    "role": "Transition Lead",
    "directorate": "Motion Directorate",
    "badge": "Narrative Editorial",
    "badges": [
      "Narrative Editorial"
    ],
    "level": "Tier II",
    "levels": [
      "Tier II"
    ]
  },
  "Deepak": {
    "id": "FEA-ED6999",
    "role": "Post Supervisor",
    "directorate": "Editorial Directorate",
    "badge": "Post Finishing & QC",
    "badges": [
      "Post Finishing & QC"
    ],
    "level": "Tier II",
    "levels": [
      "Tier II"
    ]
  },
  "Deepak Joshi": {
    "id": "FEA-VX4987",
    "role": "Cleanup Artist",
    "directorate": "VFX Directorate",
    "badge": "VFX Compositing",
    "badges": [
      "VFX Compositing"
    ],
    "level": "Tier III",
    "levels": [
      "Tier III"
    ]
  },
  "Devansh Bhatt": {
    "id": "FEA-EC5993",
    "role": "Cut Director",
    "directorate": "Editing Craft Directorate",
    "badge": "Narrative Editorial",
    "badges": [
      "Executive Council",
      "Narrative Editorial"
    ],
    "level": "Tier I",
    "levels": [
      "Tier I",
      "Tier I"
    ]
  },
  "Devansh Nautiyal": {
    "id": "FEA-SD7067",
    "role": "Foley Artist",
    "directorate": "Audio & Sound Directorate",
    "badge": "Audio & Sound Mastering",
    "badges": [
      "Audio & Sound Mastering"
    ],
    "level": "Tier III",
    "levels": [
      "Tier III"
    ]
  },
  "Devendra Joshi": {
    "id": "FEA-CN4327",
    "role": "Virtual Stage Lead",
    "directorate": "Cinematics Directorate",
    "badge": "Narrative Editorial",
    "badges": [
      "Narrative Editorial"
    ],
    "level": "Tier II",
    "levels": [
      "Tier II"
    ]
  },
  "Devika Bora": {
    "id": "FEA-GD4475",
    "role": "Design Lead",
    "directorate": "Creative Directorate",
    "badge": "Key Art & Identity",
    "badges": [
      "Key Art & Identity"
    ],
    "level": "Tier II",
    "levels": [
      "Tier II"
    ]
  },
  "Dhruv Gairola": {
    "id": "FEA-MT7672",
    "role": "Title Motion Lead",
    "directorate": "Motion Directorate",
    "badge": "Motion Choreography",
    "badges": [
      "Motion Choreography"
    ],
    "level": "Tier II",
    "levels": [
      "Tier II"
    ]
  },
  "Divyansh": {
    "id": "FEA-CN9643",
    "role": "Pre-Viz Lead",
    "directorate": "Cinematics Directorate",
    "badge": "Narrative Editorial",
    "badges": [
      "Narrative Editorial"
    ],
    "level": "Tier II",
    "levels": [
      "Tier II"
    ]
  },
  "Garima Negi": {
    "id": "FEA-FX2768",
    "role": "Data Visuals",
    "directorate": "GFX Directorate",
    "badge": "Narrative Editorial",
    "badges": [
      "Narrative Editorial"
    ],
    "level": "Tier III",
    "levels": [
      "Tier III"
    ]
  },
  "Gaurav Negi": {
    "id": "FEA-CG3816",
    "role": "3D Modeler",
    "directorate": "CGI Directorate",
    "badge": "CGI & LookDev",
    "badges": [
      "CGI & LookDev"
    ],
    "level": "Tier III",
    "levels": [
      "Tier III"
    ]
  },
  "Hardik Joshi": {
    "id": "FEA-FX7324",
    "role": "Title Card GFX",
    "directorate": "GFX Directorate",
    "badge": "Broadcast GFX",
    "badges": [
      "Broadcast GFX"
    ],
    "level": "Tier III",
    "levels": [
      "Tier III"
    ]
  },
  "Harshit Kandpal": {
    "id": "FEA-CG8933",
    "role": "Shader Artist",
    "directorate": "CGI Directorate",
    "badge": "CGI & LookDev",
    "badges": [
      "CGI & LookDev"
    ],
    "level": "Tier III",
    "levels": [
      "Tier III"
    ]
  },
  "Harshita Negi": {
    "id": "FEA-VX3310",
    "role": "AI VFX Lead",
    "directorate": "VFX Directorate",
    "badge": "VFX Compositing",
    "badges": [
      "VFX Compositing"
    ],
    "level": "Tier II",
    "levels": [
      "Tier II"
    ]
  },
  "Harshvardhan Pant": {
    "id": "FEA-MT1278",
    "role": "Kinetic Type Lead",
    "directorate": "Motion Directorate",
    "badge": "Motion Choreography",
    "badges": [
      "Motion Choreography"
    ],
    "level": "Tier II",
    "levels": [
      "Tier II"
    ]
  },
  "Hemchand Pandey": {
    "id": "FEA-CC9385",
    "role": "Joint Secretary",
    "directorate": "Core Committee",
    "badge": "Regional Chapters",
    "badges": [
      "Regional Chapters"
    ],
    "level": "Tier I",
    "levels": [
      "Tier I"
    ]
  },
  "Ishita Chauhan": {
    "id": "FEA-EC6265",
    "role": "Conform Lead",
    "directorate": "Editing Craft Directorate",
    "badge": "Post Finishing & QC",
    "badges": [
      "Post Finishing & QC"
    ],
    "level": "Tier II",
    "levels": [
      "Tier II"
    ]
  },
  "Jhanvi Rawat": {
    "id": "FEA-FX2823",
    "role": "HUD Designer",
    "directorate": "GFX Directorate",
    "badge": "Broadcast GFX",
    "badges": [
      "Broadcast GFX"
    ],
    "level": "Tier III",
    "levels": [
      "Tier III"
    ]
  },
  "Kanika Bahuguna": {
    "id": "FEA-SD5379",
    "role": "Mastering Lead",
    "directorate": "Audio & Sound Directorate",
    "badge": "Audio & Sound Mastering",
    "badges": [
      "Audio & Sound Mastering"
    ],
    "level": "Tier II",
    "levels": [
      "Tier II"
    ]
  },
  "Karan Bisht": {
    "id": "FEA-GC3963",
    "role": "Type Lead",
    "directorate": "Graphic Craft Directorate",
    "badge": "Key Art & Identity",
    "badges": [
      "Key Art & Identity"
    ],
    "level": "Tier II",
    "levels": [
      "Tier II"
    ]
  },
  "Karan Mehra": {
    "id": "FEA-CN4912",
    "role": "Animatics Editor",
    "directorate": "Cinematics Directorate",
    "badge": "Narrative Editorial",
    "badges": [
      "Narrative Editorial"
    ],
    "level": "Tier III",
    "levels": [
      "Tier III"
    ]
  },
  "Karanveer Rawat": {
    "id": "FEA-CC4377",
    "role": "Secretary",
    "directorate": "Core Committee",
    "badge": "Governance & Policy",
    "badges": [
      "Governance & Policy"
    ],
    "level": "Tier I",
    "levels": [
      "Tier I"
    ]
  },
  "Kavita Rautela": {
    "id": "FEA-CN9140",
    "role": "Shot Planner",
    "directorate": "Cinematics Directorate",
    "badge": "Narrative Editorial",
    "badges": [
      "Narrative Editorial"
    ],
    "level": "Tier III",
    "levels": [
      "Tier III"
    ]
  },
  "Kavya Rawat": {
    "id": "FEA-EC6712",
    "role": "Pacing Editor",
    "directorate": "Editing Craft Directorate",
    "badge": "Narrative Editorial",
    "badges": [
      "Narrative Editorial"
    ],
    "level": "Tier III",
    "levels": [
      "Tier III"
    ]
  },
  "Keshav Rawat": {
    "id": "FEA-VX7314",
    "role": "Matchmove Lead",
    "directorate": "VFX Directorate",
    "badge": "VFX Compositing",
    "badges": [
      "VFX Compositing"
    ],
    "level": "Tier II",
    "levels": [
      "Tier II"
    ]
  },
  "Khushi Pant": {
    "id": "FEA-CG1349",
    "role": "LookDev Artist",
    "directorate": "CGI Directorate",
    "badge": "Narrative Editorial",
    "badges": [
      "Narrative Editorial"
    ],
    "level": "Tier III",
    "levels": [
      "Tier III"
    ]
  },
  "Komal Nautiyal": {
    "id": "FEA-VX1791",
    "role": "Deep Compositor",
    "directorate": "VFX Directorate",
    "badge": "Narrative Editorial",
    "badges": [
      "Narrative Editorial"
    ],
    "level": "Tier III",
    "levels": [
      "Tier III"
    ]
  },
  "Kunal Pandey": {
    "id": "FEA-GD3700",
    "role": "Calligrapher",
    "directorate": "Creative Directorate",
    "badge": "Key Art & Identity",
    "badges": [
      "Key Art & Identity"
    ],
    "level": "Tier III",
    "levels": [
      "Tier III"
    ]
  },
  "Lakshya Rawat": {
    "id": "FEA-MT4859",
    "role": "2D Animator",
    "directorate": "Motion Directorate",
    "badge": "Motion Choreography",
    "badges": [
      "Motion Choreography"
    ],
    "level": "Tier III",
    "levels": [
      "Tier III"
    ]
  },
  "Mallika Arora": {
    "id": "FEA-SD2250",
    "role": "Wing Director",
    "directorate": "Audio & Sound Directorate",
    "badge": "Audio & Sound Mastering",
    "badges": [
      "Audio & Sound Mastering"
    ],
    "level": "Tier I",
    "levels": [
      "Tier I"
    ]
  },
  "Manan Joshi": {
    "id": "FEA-GC3647",
    "role": "Grid Lead",
    "directorate": "Graphic Craft Directorate",
    "badge": "Narrative Editorial",
    "badges": [
      "Narrative Editorial"
    ],
    "level": "Tier II",
    "levels": [
      "Tier II"
    ]
  },
  "Manish Kandari": {
    "id": "FEA-SD2541",
    "role": "Surround Mixer",
    "directorate": "Audio & Sound Directorate",
    "badge": "Audio & Sound Mastering",
    "badges": [
      "Audio & Sound Mastering"
    ],
    "level": "Tier II",
    "levels": [
      "Tier II"
    ]
  },
  "Mayank Pant": {
    "id": "FEA-VX5762",
    "role": "Paint & Prep",
    "directorate": "VFX Directorate",
    "badge": "VFX Compositing",
    "badges": [
      "VFX Compositing"
    ],
    "level": "Tier III",
    "levels": [
      "Tier III"
    ]
  },
  "Meenakshi Bhatt": {
    "id": "FEA-ED3388",
    "role": "Docu Editor",
    "directorate": "Editorial Directorate",
    "badge": "Narrative Editorial",
    "badges": [
      "Narrative Editorial"
    ],
    "level": "Tier III",
    "levels": [
      "Tier III"
    ]
  },
  "Meera Chauhan": {
    "id": "FEA-CG3975",
    "role": "Rigging Artist",
    "directorate": "CGI Directorate",
    "badge": "CGI & LookDev",
    "badges": [
      "CGI & LookDev"
    ],
    "level": "Tier III",
    "levels": [
      "Tier III"
    ]
  },
  "Megha Bisht": {
    "id": "FEA-EC3682",
    "role": "DI Finishing Lead",
    "directorate": "Editing Craft Directorate",
    "badge": "DI & Color Grading",
    "badges": [
      "DI & Color Grading"
    ],
    "level": "Tier II",
    "levels": [
      "Tier II"
    ]
  },
  "Muskan Rawat": {
    "id": "FEA-MT9204",
    "role": "Promo Motion",
    "directorate": "Motion Directorate",
    "badge": "Motion Choreography",
    "badges": [
      "Motion Choreography"
    ],
    "level": "Tier III",
    "levels": [
      "Tier III"
    ]
  },
  "Nandini Nautiyal": {
    "id": "FEA-ED8650",
    "role": "Supervising Editor",
    "directorate": "Editorial Directorate",
    "badge": "Narrative Editorial",
    "badges": [
      "Narrative Editorial"
    ],
    "level": "Tier III",
    "levels": [
      "Tier III"
    ]
  },
  "Nandini Pant": {
    "id": "FEA-GC1460",
    "role": "Campaign Lead",
    "directorate": "Graphic Craft Directorate",
    "badge": "Narrative Editorial",
    "badges": [
      "Narrative Editorial"
    ],
    "level": "Tier II",
    "levels": [
      "Tier II"
    ]
  },
  "Narendra Negi": {
    "id": "FEA-CC2951",
    "role": "President",
    "directorate": "Core Committee",
    "badge": "Governance & Policy",
    "badges": [
      "Executive Council",
      "Governance & Policy"
    ],
    "level": "Apex",
    "levels": [
      "Apex",
      "Apex"
    ]
  },
  "Neha Bisht": {
    "id": "FEA-CN9918",
    "role": "Storyboard Artist",
    "directorate": "Cinematics Directorate",
    "badge": "Narrative Editorial",
    "badges": [
      "Narrative Editorial"
    ],
    "level": "Tier III",
    "levels": [
      "Tier III"
    ]
  },
  "Neha Karki": {
    "id": "FEA-CC1041",
    "role": "PR Head",
    "directorate": "Core Committee",
    "badge": "PR & Partnerships",
    "badges": [
      "PR & Partnerships"
    ],
    "level": "Tier I",
    "levels": [
      "Tier I"
    ]
  },
  "Neha Sharma": {
    "id": "FEA-ED2615",
    "role": "Assistant Editor",
    "directorate": "Editorial Directorate",
    "badge": "Narrative Editorial",
    "badges": [
      "Narrative Editorial"
    ],
    "level": "Tier III",
    "levels": [
      "Tier III"
    ]
  },
  "Nidhi Tiwari": {
    "id": "FEA-FX5076",
    "role": "GFX QC Lead",
    "directorate": "GFX Directorate",
    "badge": "Broadcast GFX",
    "badges": [
      "Broadcast GFX"
    ],
    "level": "Tier II",
    "levels": [
      "Tier II"
    ]
  },
  "Niharika": {
    "id": "FEA-ED4093",
    "role": "Associate Editor",
    "directorate": "Editorial Directorate",
    "badge": "Narrative Editorial",
    "badges": [
      "Narrative Editorial"
    ],
    "level": "Tier III",
    "levels": [
      "Tier III"
    ]
  },
  "Nikhil Rana": {
    "id": "FEA-CG2577",
    "role": "Groom & Cloth",
    "directorate": "CGI Directorate",
    "badge": "Narrative Editorial",
    "badges": [
      "Narrative Editorial"
    ],
    "level": "Tier III",
    "levels": [
      "Tier III"
    ]
  },
  "Nitin Bhatt": {
    "id": "FEA-CG5796",
    "role": "FX Artist",
    "directorate": "CGI Directorate",
    "badge": "Narrative Editorial",
    "badges": [
      "Narrative Editorial"
    ],
    "level": "Tier III",
    "levels": [
      "Tier III"
    ]
  },
  "Palak Joshi": {
    "id": "FEA-MT8973",
    "role": "3D Motion Lead",
    "directorate": "Motion Directorate",
    "badge": "CGI & LookDev",
    "badges": [
      "CGI & LookDev"
    ],
    "level": "Tier II",
    "levels": [
      "Tier II"
    ]
  },
  "Pallavi Rawat": {
    "id": "FEA-GC1947",
    "role": "Illustration Lead",
    "directorate": "Graphic Craft Directorate",
    "badge": "Narrative Editorial",
    "badges": [
      "Narrative Editorial"
    ],
    "level": "Tier II",
    "levels": [
      "Tier II"
    ]
  },
  "Pankaj Bisht": {
    "id": "FEA-CG8523",
    "role": "Houdini FX",
    "directorate": "CGI Directorate",
    "badge": "CGI & LookDev",
    "badges": [
      "CGI & LookDev"
    ],
    "level": "Tier III",
    "levels": [
      "Tier III"
    ]
  },
  "Payal Rawat": {
    "id": "FEA-ED4287",
    "role": "Post Producer",
    "directorate": "Editorial Directorate",
    "badge": "Post Finishing & QC",
    "badges": [
      "Post Finishing & QC"
    ],
    "level": "Tier III",
    "levels": [
      "Tier III"
    ]
  },
  "Pooja Pandey": {
    "id": "FEA-CN9521",
    "role": "Scene Flow Lead",
    "directorate": "Cinematics Directorate",
    "badge": "Narrative Editorial",
    "badges": [
      "Narrative Editorial"
    ],
    "level": "Tier II",
    "levels": [
      "Tier II"
    ]
  },
  "Poonam Rana": {
    "id": "FEA-FX5063",
    "role": "FUI Artist",
    "directorate": "GFX Directorate",
    "badge": "Broadcast GFX",
    "badges": [
      "Broadcast GFX"
    ],
    "level": "Tier III",
    "levels": [
      "Tier III"
    ]
  },
  "Prakhar Tiwari": {
    "id": "FEA-FX8292",
    "role": "Lower-Thirds",
    "directorate": "GFX Directorate",
    "badge": "Broadcast GFX",
    "badges": [
      "Broadcast GFX"
    ],
    "level": "Tier III",
    "levels": [
      "Tier III"
    ]
  },
  "Pranit Bisht": {
    "id": "FEA-ED7100",
    "role": "Asset Lead",
    "directorate": "Editorial Directorate",
    "badge": "Narrative Editorial",
    "badges": [
      "Narrative Editorial"
    ],
    "level": "Tier II",
    "levels": [
      "Tier II"
    ]
  },
  "Prashant": {
    "id": "FEA-MT5078",
    "role": "Motion Lead",
    "directorate": "Motion Directorate",
    "badge": "Motion Choreography",
    "badges": [
      "Executive Council",
      "Motion Choreography"
    ],
    "level": "Tier II",
    "levels": [
      "Tier I",
      "Tier II"
    ]
  },
  "Prateek Bisht": {
    "id": "FEA-VX9140",
    "role": "Plate Supervisor",
    "directorate": "VFX Directorate",
    "badge": "Post Finishing & QC",
    "badges": [
      "Post Finishing & QC"
    ],
    "level": "Tier II",
    "levels": [
      "Tier II"
    ]
  },
  "Prateek Uniyal": {
    "id": "FEA-EC5598",
    "role": "Promo Cut Lead",
    "directorate": "Editing Craft Directorate",
    "badge": "Trailer & Promo Cuts",
    "badges": [
      "Trailer & Promo Cuts"
    ],
    "level": "Tier II",
    "levels": [
      "Tier II"
    ]
  },
  "Prerna": {
    "id": "FEA-ED1519",
    "role": "DI Colorist",
    "directorate": "Editorial Directorate",
    "badge": "DI & Color Grading",
    "badges": [
      "DI & Color Grading"
    ],
    "level": "Tier II",
    "levels": [
      "Tier II"
    ]
  },
  "Priya Rawat": {
    "id": "FEA-CC9042",
    "role": "Legal Head",
    "directorate": "Core Committee",
    "badge": "Legal & Rights",
    "badges": [
      "Executive Council",
      "Legal & Rights"
    ],
    "level": "Tier I",
    "levels": [
      "Tier I",
      "Tier I"
    ]
  },
  "Priyanshi Joshi": {
    "id": "FEA-GD3462",
    "role": "Concept Artist",
    "directorate": "Creative Directorate",
    "badge": "Key Art & Identity",
    "badges": [
      "Key Art & Identity"
    ],
    "level": "Tier III",
    "levels": [
      "Tier III"
    ]
  },
  "Raghav Rawat": {
    "id": "FEA-CN3598",
    "role": "Camera Blocking",
    "directorate": "Cinematics Directorate",
    "badge": "Narrative Editorial",
    "badges": [
      "Narrative Editorial"
    ],
    "level": "Tier III",
    "levels": [
      "Tier III"
    ]
  },
  "Raghavendra Joshi": {
    "id": "FEA-SD2128",
    "role": "Sound Designer",
    "directorate": "Audio & Sound Directorate",
    "badge": "Audio & Sound Mastering",
    "badges": [
      "Audio & Sound Mastering"
    ],
    "level": "Tier III",
    "levels": [
      "Tier III"
    ]
  },
  "Raghavendra Negi": {
    "id": "FEA-ED9244",
    "role": "Deputy Director",
    "directorate": "Editorial Directorate",
    "badge": "Narrative Editorial",
    "badges": [
      "Narrative Editorial"
    ],
    "level": "Tier I",
    "levels": [
      "Tier I"
    ]
  },
  "Ritika Bisht": {
    "id": "FEA-ED9994",
    "role": "Colorist",
    "directorate": "Editorial Directorate",
    "badge": "DI & Color Grading",
    "badges": [
      "DI & Color Grading"
    ],
    "level": "Tier II",
    "levels": [
      "Tier II"
    ]
  },
  "Ritika Nautiyal": {
    "id": "FEA-GC3782",
    "role": "Wing Director",
    "directorate": "Graphic Craft Directorate",
    "badge": "Narrative Editorial",
    "badges": [
      "Executive Council",
      "Narrative Editorial"
    ],
    "level": "Tier I",
    "levels": [
      "Tier I",
      "Tier I"
    ]
  },
  "Ritu Srivastava": {
    "id": "FEA-ED3300",
    "role": "QC Lead",
    "directorate": "Editorial Directorate",
    "badge": "Post Finishing & QC",
    "badges": [
      "Post Finishing & QC"
    ],
    "level": "Tier II",
    "levels": [
      "Tier II"
    ]
  },
  "Riya Semwal": {
    "id": "FEA-CN9282",
    "role": "Continuity Lead",
    "directorate": "Cinematics Directorate",
    "badge": "Broadcast GFX",
    "badges": [
      "Broadcast GFX"
    ],
    "level": "Tier II",
    "levels": [
      "Tier II"
    ]
  },
  "Rohan Kandpal": {
    "id": "FEA-EC8508",
    "role": "LookDev Colorist",
    "directorate": "Editing Craft Directorate",
    "badge": "DI & Color Grading",
    "badges": [
      "DI & Color Grading"
    ],
    "level": "Tier II",
    "levels": [
      "Tier II"
    ]
  },
  "Rohan Mishra": {
    "id": "FEA-GD3332",
    "role": "Matte Painter",
    "directorate": "Creative Directorate",
    "badge": "VFX Compositing",
    "badges": [
      "VFX Compositing"
    ],
    "level": "Tier III",
    "levels": [
      "Tier III"
    ]
  },
  "Rohit Chauhan": {
    "id": "FEA-CC8226",
    "role": "Registry Head",
    "directorate": "Core Committee",
    "badge": "Registry & Audits",
    "badges": [
      "Registry & Audits"
    ],
    "level": "Tier I",
    "levels": [
      "Tier I"
    ]
  },
  "Rohit Gairola": {
    "id": "FEA-VX8369",
    "role": "VFX Coordinator",
    "directorate": "VFX Directorate",
    "badge": "VFX Compositing",
    "badges": [
      "VFX Compositing"
    ],
    "level": "Tier III",
    "levels": [
      "Tier III"
    ]
  },
  "Ronish": {
    "id": "FEA-CC6234",
    "role": "Vice President",
    "directorate": "Core Committee",
    "badge": "Operations & Charter",
    "badges": [
      "Executive Council",
      "Operations & Charter"
    ],
    "level": "Tier I",
    "levels": [
      "Tier I",
      "Tier I"
    ]
  },
  "Sachin": {
    "id": "FEA-GD3598",
    "role": "Print Artist",
    "directorate": "Creative Directorate",
    "badge": "Key Art & Identity",
    "badges": [
      "Key Art & Identity"
    ],
    "level": "Tier III",
    "levels": [
      "Tier III"
    ]
  },
  "Sahil Bisht": {
    "id": "FEA-MT3613",
    "role": "Rhythm Animator",
    "directorate": "Motion Directorate",
    "badge": "Motion Choreography",
    "badges": [
      "Motion Choreography"
    ],
    "level": "Tier III",
    "levels": [
      "Tier III"
    ]
  },
  "Sanyam": {
    "id": "FEA-GD8155",
    "role": "Brand Designer",
    "directorate": "Creative Directorate",
    "badge": "Key Art & Identity",
    "badges": [
      "Key Art & Identity"
    ],
    "level": "Tier III",
    "levels": [
      "Tier III"
    ]
  },
  "Sarthak": {
    "id": "FEA-CN1480",
    "role": "Cinematics Lead",
    "directorate": "Cinematics Directorate",
    "badge": "Narrative Editorial",
    "badges": [
      "Executive Council",
      "Narrative Editorial"
    ],
    "level": "Tier II",
    "levels": [
      "Tier I",
      "Tier II"
    ]
  },
  "Sarvesh Kushwaha": {
    "id": "FEA-ED2322",
    "role": "Executive Director",
    "directorate": "Editorial Directorate",
    "badge": "VFX Supervision",
    "badges": [
      "Executive Council",
      "VFX Supervision"
    ],
    "level": "Apex",
    "levels": [
      "Apex",
      "Apex"
    ]
  },
  "Saurabh Panwar": {
    "id": "FEA-ED2251",
    "role": "Multi-Cam Lead",
    "directorate": "Editorial Directorate",
    "badge": "Narrative Editorial",
    "badges": [
      "Narrative Editorial"
    ],
    "level": "Tier II",
    "levels": [
      "Tier II"
    ]
  },
  "Saurav Joshi": {
    "id": "FEA-CG5975",
    "role": "CG Lighting Lead",
    "directorate": "CGI Directorate",
    "badge": "CGI & LookDev",
    "badges": [
      "CGI & LookDev"
    ],
    "level": "Tier II",
    "levels": [
      "Tier II"
    ]
  },
  "Shailendra Singh": {
    "id": "FEA-GD4894",
    "role": "Retouch Artist",
    "directorate": "Creative Directorate",
    "badge": "Narrative Editorial",
    "badges": [
      "Narrative Editorial"
    ],
    "level": "Tier III",
    "levels": [
      "Tier III"
    ]
  },
  "Shalini Bhatt": {
    "id": "FEA-FX8034",
    "role": "Broadcast GFX",
    "directorate": "GFX Directorate",
    "badge": "Broadcast GFX",
    "badges": [
      "Broadcast GFX"
    ],
    "level": "Tier III",
    "levels": [
      "Tier III"
    ]
  },
  "Shivani Joshi": {
    "id": "FEA-GD5786",
    "role": "Creative Director",
    "directorate": "Creative Directorate",
    "badge": "Key Art & Identity",
    "badges": [
      "Executive Council",
      "Key Art & Identity"
    ],
    "level": "Apex",
    "levels": [
      "Apex",
      "Apex"
    ]
  },
  "Shreya Semwal": {
    "id": "FEA-SD9641",
    "role": "ADR Editor",
    "directorate": "Audio & Sound Directorate",
    "badge": "Audio & Sound Mastering",
    "badges": [
      "Audio & Sound Mastering"
    ],
    "level": "Tier III",
    "levels": [
      "Tier III"
    ]
  },
  "Shruti Kandari": {
    "id": "FEA-GC9690",
    "role": "Identity Lead",
    "directorate": "Graphic Craft Directorate",
    "badge": "Key Art & Identity",
    "badges": [
      "Key Art & Identity"
    ],
    "level": "Tier II",
    "levels": [
      "Tier II"
    ]
  },
  "Shruti Negi": {
    "id": "FEA-CN5777",
    "role": "Action Pre-Viz",
    "directorate": "Cinematics Directorate",
    "badge": "Narrative Editorial",
    "badges": [
      "Narrative Editorial"
    ],
    "level": "Tier III",
    "levels": [
      "Tier III"
    ]
  },
  "Siddharth Gairola": {
    "id": "FEA-SD9684",
    "role": "Spatial Mixer",
    "directorate": "Audio & Sound Directorate",
    "badge": "Audio & Sound Mastering",
    "badges": [
      "Audio & Sound Mastering"
    ],
    "level": "Tier II",
    "levels": [
      "Tier II"
    ]
  },
  "Siddharth Joshi": {
    "id": "FEA-EC9544",
    "role": "Rhythm Editor",
    "directorate": "Editing Craft Directorate",
    "badge": "Narrative Editorial",
    "badges": [
      "Narrative Editorial"
    ],
    "level": "Tier III",
    "levels": [
      "Tier III"
    ]
  },
  "Simran Bisht": {
    "id": "FEA-FX3357",
    "role": "Screen UI Lead",
    "directorate": "GFX Directorate",
    "badge": "Broadcast GFX",
    "badges": [
      "Broadcast GFX"
    ],
    "level": "Tier II",
    "levels": [
      "Tier II"
    ]
  },
  "Sneha Rana": {
    "id": "FEA-GD7626",
    "role": "Deputy Director",
    "directorate": "Creative Directorate",
    "badge": "Creative Direction",
    "badges": [
      "Executive Council",
      "Creative Direction"
    ],
    "level": "Tier I",
    "levels": [
      "Tier I",
      "Tier I"
    ]
  },
  "Sonal Rawat": {
    "id": "FEA-VX4420",
    "role": "Keying Artist",
    "directorate": "VFX Directorate",
    "badge": "VFX Compositing",
    "badges": [
      "VFX Compositing"
    ],
    "level": "Tier III",
    "levels": [
      "Tier III"
    ]
  },
  "Sumit": {
    "id": "FEA-CC2681",
    "role": "General Secretary",
    "directorate": "Core Committee",
    "badge": "Office Governance",
    "badges": [
      "Office Governance"
    ],
    "level": "Tier I",
    "levels": [
      "Tier I"
    ]
  },
  "Sunita Dandriyal": {
    "id": "FEA-VX6577",
    "role": "VFX Director",
    "directorate": "VFX Directorate",
    "badge": "VFX Compositing",
    "badges": [
      "VFX Compositing"
    ],
    "level": "Tier I",
    "levels": [
      "Tier I"
    ]
  },
  "Surbhi Bhatt": {
    "id": "FEA-MT1920",
    "role": "Logo Animator",
    "directorate": "Motion Directorate",
    "badge": "Motion Choreography",
    "badges": [
      "Motion Choreography"
    ],
    "level": "Tier III",
    "levels": [
      "Tier III"
    ]
  },
  "Swati Joshi": {
    "id": "FEA-CG6946",
    "role": "Render Engineer",
    "directorate": "CGI Directorate",
    "badge": "Narrative Editorial",
    "badges": [
      "Narrative Editorial"
    ],
    "level": "Tier III",
    "levels": [
      "Tier III"
    ]
  },
  "Tanmay Pant": {
    "id": "FEA-ED5382",
    "role": "Grading Lead",
    "directorate": "Editorial Directorate",
    "badge": "DI & Color Grading",
    "badges": [
      "DI & Color Grading"
    ],
    "level": "Tier II",
    "levels": [
      "Tier II"
    ]
  },
  "Tanvi Dobhal": {
    "id": "FEA-EC6503",
    "role": "Finishing QC",
    "directorate": "Editing Craft Directorate",
    "badge": "Post Finishing & QC",
    "badges": [
      "Post Finishing & QC"
    ],
    "level": "Tier III",
    "levels": [
      "Tier III"
    ]
  },
  "Tanya Bisht": {
    "id": "FEA-VX6133",
    "role": "Roto Lead",
    "directorate": "VFX Directorate",
    "badge": "VFX Compositing",
    "badges": [
      "VFX Compositing"
    ],
    "level": "Tier II",
    "levels": [
      "Tier II"
    ]
  },
  "Tushar Pant": {
    "id": "FEA-MT3591",
    "role": "Motion Finisher",
    "directorate": "Motion Directorate",
    "badge": "Motion Choreography",
    "badges": [
      "Motion Choreography"
    ],
    "level": "Tier III",
    "levels": [
      "Tier III"
    ]
  },
  "Udit Sharma": {
    "id": "FEA-GD6708",
    "role": "Env Artist",
    "directorate": "Creative Directorate",
    "badge": "Narrative Editorial",
    "badges": [
      "Narrative Editorial"
    ],
    "level": "Tier III",
    "levels": [
      "Tier III"
    ]
  },
  "Utkarsh Bisht": {
    "id": "FEA-FX4951",
    "role": "Reel Graphics",
    "directorate": "GFX Directorate",
    "badge": "Trailer & Promo Cuts",
    "badges": [
      "Trailer & Promo Cuts"
    ],
    "level": "Tier III",
    "levels": [
      "Tier III"
    ]
  },
  "Varun": {
    "id": "FEA-ED8671",
    "role": "Coordinator",
    "directorate": "Editorial Directorate",
    "badge": "Post Finishing & QC",
    "badges": [
      "Post Finishing & QC"
    ],
    "level": "Tier III",
    "levels": [
      "Tier III"
    ]
  },
  "Vikram Kandpal": {
    "id": "FEA-CN6610",
    "role": "Layout Artist",
    "directorate": "Cinematics Directorate",
    "badge": "Narrative Editorial",
    "badges": [
      "Narrative Editorial"
    ],
    "level": "Tier III",
    "levels": [
      "Tier III"
    ]
  },
  "Vikrant Rawat": {
    "id": "FEA-VX9840",
    "role": "Compositor Lead",
    "directorate": "VFX Directorate",
    "badge": "Narrative Editorial",
    "badges": [
      "Narrative Editorial"
    ],
    "level": "Tier II",
    "levels": [
      "Tier II"
    ]
  },
  "Vivek Singh": {
    "id": "FEA-CC4931",
    "role": "Events Head",
    "directorate": "Core Committee",
    "badge": "Events & Gala",
    "badges": [
      "Events & Gala"
    ],
    "level": "Tier I",
    "levels": [
      "Tier I"
    ]
  },
  "Yashika Dobhal": {
    "id": "FEA-SD7857",
    "role": "Location Sound",
    "directorate": "Audio & Sound Directorate",
    "badge": "Audio & Sound Mastering",
    "badges": [
      "Audio & Sound Mastering"
    ],
    "level": "Tier III",
    "levels": [
      "Tier III"
    ]
  },
  "Yashvardhan Negi": {
    "id": "FEA-GC7039",
    "role": "Composite Lead",
    "directorate": "Graphic Craft Directorate",
    "badge": "Narrative Editorial",
    "badges": [
      "Narrative Editorial"
    ],
    "level": "Tier II",
    "levels": [
      "Tier II"
    ]
  },
  "Yashwant Rawat": {
    "id": "FEA-CG2703",
    "role": "Environment 3D",
    "directorate": "CGI Directorate",
    "badge": "CGI & LookDev",
    "badges": [
      "CGI & LookDev"
    ],
    "level": "Tier III",
    "levels": [
      "Tier III"
    ]
  }
};

  const LEVEL_META = {
    "Apex":    { rank: "LVL IV • APEX",   fill: "url(#feaGradApex)",   stroke: "#fef08a", text: "#fef9c3", shape: "crest" },
    "Tier I":  { rank: "LVL III • TIER I", fill: "url(#feaGradGold)",   stroke: "#f6e27a", text: "#fffbeb", shape: "shield" },
    "Tier II": { rank: "LVL II • TIER II", fill: "url(#feaGradTeal)",   stroke: "#7dd3fc", text: "#e0f2fe", shape: "hex" },
    "Tier III":{ rank: "LVL I • TIER III", fill: "url(#feaGradSilver)", stroke: "#cbd5e1", text: "#f1f5f9", shape: "tag" }
  };

  function escHtml(s) {
    return String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getMemberMeta(nameOrId) {
    const raw = String(nameOrId || "").trim();
    if (!raw) return null;
    if (BADGES[raw]) return { name: raw, ...BADGES[raw] };
    const upper = raw.toUpperCase();
    for (const [n, meta] of Object.entries(BADGES)) {
      if (n.toLowerCase() === raw.toLowerCase() || (meta.id || "").toUpperCase() === upper) {
        return { name: n, ...meta };
      }
    }
    return null;
  }

  function renderShapedBadgeSVG(label, level, idx) {
    const cfg = LEVEL_META[level] || LEVEL_META["Tier II"];
    const safeLabel = escHtml(label);
    const safeLevel = escHtml(cfg.rank);
    const isCouncil = idx === 0 && /executive council/i.test(label);
    const gid = `feaRibbonGrad_${idx}_${Math.random().toString(36).slice(2, 7)}`;

    // Per-level ribbon-seal styling inspired by the uploaded rosette/ribbon badge
    const levelStyles = {
      "Apex": {
        outerGradA: "#fde047", outerGradB: "#b45309",
        innerFill: "#1b1204", bannerGradA: "#f6e27a", bannerGradB: "#c59b27",
        bannerText: "#090b14", rankText: "#fde047", starColor: "#090b14",
        stars: "♛ ✦ ♛", tailFill: "#92400e", badgeLabel: "APEX"
      },
      "Tier I": {
        outerGradA: "#f6e27a", outerGradB: "#8a6510",
        innerFill: "#171307", bannerGradA: "#d4af37", bannerGradB: "#8a6510",
        bannerText: "#fffbeb", rankText: "#f6e27a", starColor: "#fef3c7",
        stars: "★ ★ ★", tailFill: "#78550a", badgeLabel: "TIER I"
      },
      "Tier II": {
        outerGradA: "#7dd3fc", outerGradB: "#0284c7",
        innerFill: "#071f33", bannerGradA: "#38bdf8", bannerGradB: "#0369a1",
        bannerText: "#f0f9ff", rankText: "#7dd3fc", starColor: "#e0f2fe",
        stars: "★ ★", tailFill: "#0369a1", badgeLabel: "TIER II"
      },
      "Tier III": {
        outerGradA: "#e2e8f0", outerGradB: "#475569",
        innerFill: "#0f172a", bannerGradA: "#64748b", bannerGradB: "#334155",
        bannerText: "#f8fafc", rankText: "#cbd5e1", starColor: "#f8fafc",
        stars: "★", tailFill: "#334155", badgeLabel: "TIER III"
      }
    };

    const st = levelStyles[level] || levelStyles["Tier II"];
    const displayLabel = isCouncil ? "EXECUTIVE COUNCIL" : safeLabel;

    // Rosette / ribbon-tail seal SVG per level, with a clean readable banner strip across the center
    return `
      <span class="fea-rosette-badge" data-level="${escHtml(level)}" style="display:inline-flex;align-items:center;gap:10px;padding:6px 14px 6px 6px;border-radius:14px;background:rgba(9,11,20,0.85);border:1.5px solid ${st.outerGradA};box-shadow:0 8px 20px rgba(0,0,0,0.38);max-width:100%;box-sizing:border-box;">
        <span style="position:relative;width:54px;height:62px;flex:0 0 54px;display:inline-flex;align-items:center;justify-content:center;">
          <svg viewBox="0 0 80 96" style="width:100%;height:100%;display:block;overflow:visible;">
            <defs>
              <linearGradient id="${gid}_ring" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="${st.outerGradA}"/>
                <stop offset="100%" stop-color="${st.outerGradB}"/>
              </linearGradient>
              <linearGradient id="${gid}_band" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stop-color="${st.bannerGradA}"/>
                <stop offset="100%" stop-color="${st.bannerGradB}"/>
              </linearGradient>
            </defs>
            <!-- Ribbon tails -->
            <polygon points="18,56 8,92 24,84 34,94 38,60" fill="${st.tailFill}"/>
            <polygon points="62,56 72,92 56,84 46,94 42,60" fill="${st.tailFill}"/>
            <!-- Outer rosette ring -->
            <circle cx="40" cy="38" r="32" fill="url(#${gid}_ring)"/>
            <circle cx="40" cy="38" r="24" fill="${st.innerFill}" stroke="${st.outerGradA}" stroke-width="2"/>
            <!-- Stars inside rosette -->
            <text x="40" y="23" text-anchor="middle" fill="${st.rankText}" font-size="8.5" font-weight="900" letter-spacing="1.5">${st.stars}</text>
            <!-- Center ribbon sash -->
            <rect x="4" y="27" width="72" height="22" rx="6" fill="url(#${gid}_band)" stroke="${st.outerGradA}" stroke-width="1.4"/>
            <text x="40" y="41.5" text-anchor="middle" fill="${st.bannerText}" font-size="9.5" font-weight="900" letter-spacing="0.8">${st.badgeLabel}</text>
          </svg>
        </span>
        <span style="display:flex;flex-direction:column;gap:2px;min-width:0;line-height:1.18;text-align:left;">
          <span style="font-size:0.58rem;font-weight:900;letter-spacing:1.2px;color:${st.rankText};text-transform:uppercase;white-space:nowrap;">${safeLevel}</span>
          <span style="font-size:0.78rem;font-weight:800;letter-spacing:0.4px;color:#ffffff;text-transform:uppercase;white-space:nowrap;">${displayLabel}</span>
        </span>
      </span>
    `;
  }

  function ensureDossierBadgeContainer() {
    const idEl = document.getElementById("profile-modal-id");
    if (!idEl || !idEl.parentElement) return null;
    let wrap = document.getElementById("profile-modal-badges-wrap");
    if (!wrap) {
      wrap = document.createElement("div");
      wrap.id = "profile-modal-badges-wrap";
      wrap.style.cssText = "display:inline-flex;flex-wrap:wrap;align-items:center;gap:8px;margin-top:4px;";
      idEl.parentElement.appendChild(wrap);
    }
    return wrap;
  }

  function syncDossierBadge() {
    const nameEl = document.getElementById("profile-modal-name");
    const wrap = ensureDossierBadgeContainer();
    if (!nameEl || !wrap) return;
    const meta = getMemberMeta(nameEl.textContent);
    const list = (meta && Array.isArray(meta.badges) && meta.badges.length)
      ? meta.badges
      : (meta && meta.badge ? [meta.badge] : []);
    if (!list.length) {
      wrap.innerHTML = "";
      wrap.style.display = "none";
      return;
    }
    const levels = (meta && Array.isArray(meta.levels) && meta.levels.length)
      ? meta.levels
      : list.map((_, i) => (i === 0 && meta.level ? meta.level : "Tier II"));
    wrap.style.display = "inline-flex";
    wrap.innerHTML = list.map((b, idx) => renderShapedBadgeSVG(b, levels[idx] || "Tier II", idx)).join("");

    // Ensure ID card download button is removed from dossier modal if previously injected
    const dlBtn = document.getElementById("profile-modal-idcard-dl-btn");
    if (dlBtn) dlBtn.remove();
  }

  window.FEA_MEMBER_BADGES = BADGES;
  window.FEA_BADGE_LEVELS = LEVEL_META;
  window.FEA_BADGES_UI = {
    get: getMemberMeta,
    renderSVG: renderShapedBadgeSVG,
    syncDossier: syncDossierBadge
  };

  document.addEventListener("DOMContentLoaded", () => {
    const legacyBox = document.getElementById("fea-verify-idcard-box");
    if (legacyBox) legacyBox.remove();
    const modalName = document.getElementById("profile-modal-name");
    if (modalName) {
      const obs = new MutationObserver(syncDossierBadge);
      obs.observe(modalName, { childList: true, characterData: true, subtree: true });
    }
    document.addEventListener("click", () => setTimeout(syncDossierBadge, 50));
  });
})();
