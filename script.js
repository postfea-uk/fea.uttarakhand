// script.js — Updated with FEA-SD, FEA-VX, FEA-CN, FEA-CG, FEA-MT, FEA-FX, FEA-EC, FEA-GC & Full Dossiers
document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                window.scrollTo({ top: targetElement.offsetTop - 70, behavior: 'smooth' });
            }
        });
    });

    const memberRegistry = [
        // Core Committee (FEA-CC)
        { id: "FEA-CC2951", name: "Narendra Negi", role: "President", directorate: "Core Committee", exp: "7+ Years" },
        { id: "FEA-CC6234", name: "Ronish", role: "Vice President", directorate: "Core Committee", exp: "5 Years" },
        { id: "FEA-CC9233", name: "Sarvesh Kushwaha", role: "Executive Director", directorate: "Executive Council / Editorial", exp: "5+ Years" },
        { id: "FEA-CC5418", name: "Karanveer Rawat", role: "Secretary", directorate: "Core Committee", exp: "4 Years" },
        { id: "FEA-CC9385", name: "Hemchand Pandey", role: "Joint Secretary", directorate: "Core Committee", exp: "5 Years" },
        { id: "FEA-CC2681", name: "Sumit", role: "General Secretary", directorate: "Core Committee", exp: "5 Years" },
        { id: "FEA-CC9042", name: "Priya Rawat", role: "Chief Legal Advisor", directorate: "Core Committee", exp: "4 Years" },
        { id: "FEA-CC8226", name: "Rohit Chauhan", role: "Membership Director", directorate: "Core Committee", exp: "3 Years" },
        { id: "FEA-CC4931", name: "Vivek Singh", role: "Event Logistics Head", directorate: "Core Committee", exp: "4 Years" },
        { id: "FEA-CC1041", name: "Neha Karki", role: "PR Head", directorate: "Core Committee", exp: "3 Years" },

        // Editorial Directorate (FEA-ED)
        { id: "FEA-ED2322", name: "Sarvesh Kushwaha", role: "Executive Director", directorate: "Editorial Directorate / Executive Council", exp: "5+ Years" },
        { id: "FEA-ED4109", name: "Raghavendra Negi", role: "Deputy Executive Director", directorate: "Editorial Directorate", exp: "5 Years" },
        { id: "FEA-ED2814", name: "Deepak", role: "Post-Production Supervisor", directorate: "Editorial Directorate", exp: "4+ Years" },
        { id: "FEA-ED5294", name: "Tanmay Pant", role: "Chief Grading Architect", directorate: "Editorial Directorate", exp: "5 Years" },
        { id: "FEA-ED5706", name: "Ankit Khanduri", role: "Lead Narrative Editor", directorate: "Editorial Directorate", exp: "4 Years" },
        { id: "FEA-ED2606", name: "Anurag Shukla", role: "Trailer Supervisor", directorate: "Editorial Directorate", exp: "4 Years" },
        { id: "FEA-ED8367", name: "Meenakshi Bhatt", role: "Documentary Lead Editor", directorate: "Editorial Directorate", exp: "4 Years" },
        { id: "FEA-ED1188", name: "Abhishek Yadav", role: "Conform Supervisor", directorate: "Editorial Directorate", exp: "3 Years" },
        { id: "FEA-ED9032", name: "Saurabh Panwar", role: "Multi-Cam Editorial Lead", directorate: "Editorial Directorate", exp: "4 Years" },
        { id: "FEA-ED6148", name: "Ritu Srivastava", role: "QC Supervisor", directorate: "Editorial Directorate", exp: "4 Years" },
        { id: "FEA-ED4444", name: "Niharika", role: "Associate Editor", directorate: "Editorial Directorate", exp: "4+ Years" },
        { id: "FEA-ED7508", name: "Payal Rawat", role: "Post-Producer", directorate: "Editorial Directorate", exp: "4+ Years" },
        { id: "FEA-ED5120", name: "Varun", role: "Project Coordinator", directorate: "Editorial Directorate", exp: "4+ Years" },
        { id: "FEA-ED6696", name: "Pranit Bisht", role: "Resource Person", directorate: "Editorial Directorate", exp: "3+ Years" },
        { id: "FEA-ED6843", name: "Prerna", role: "Colorist / DI", directorate: "Editorial Directorate", exp: "3+ Years" },
        { id: "FEA-ED7492", name: "Ritika Bisht", role: "Junior Colorist", directorate: "Editorial Directorate", exp: "3 Years" },
        { id: "FEA-ED2469", name: "Nandini Nautiyal", role: "Supervising Editor", directorate: "Editorial Directorate", exp: "4+ Years" },
        { id: "FEA-ED9815", name: "Neha Sharma", role: "Assistant Editor", directorate: "Editorial Directorate", exp: "2+ Years" },

        // Editing Craft Directorate (FEA-EC) - 12 posts
        { id: "FEA-EC7101", name: "Devansh Bhatt", role: "Cut Director", directorate: "Editing Craft Directorate", exp: "5 Years", preVerified2027: true },
        { id: "FEA-EC7102", name: "Kavya Rawat", role: "Pacing Editor", directorate: "Editing Craft Directorate", exp: "5 Years", preVerified2027: true },
        { id: "FEA-EC7103", name: "Siddharth Joshi", role: "Rhythm Editor", directorate: "Editing Craft Directorate", exp: "4+ Years", preVerified2027: true },
        { id: "FEA-EC7104", name: "Megha Bisht", role: "DI Finishing Lead", directorate: "Editing Craft Directorate", exp: "5 Years", preVerified2027: true },
        { id: "FEA-EC7105", name: "Rohan Kandpal", role: "LookDev Colorist", directorate: "Editing Craft Directorate", exp: "4 Years", preVerified2027: true },
        { id: "FEA-EC7106", name: "Aarohi Negi", role: "Sync Integrator", directorate: "Editing Craft Directorate", exp: "4+ Years", preVerified2027: true },
        { id: "FEA-EC7108", name: "Ishita Chauhan", role: "Conform Lead", directorate: "Editing Craft Directorate", exp: "4 Years", preVerified2027: true },
        { id: "FEA-EC7109", name: "Prateek Uniyal", role: "Promo Cut Lead", directorate: "Editing Craft Directorate", exp: "4 Years", preVerified2027: true },
        { id: "FEA-EC7110", name: "Tanvi Dobhal", role: "Finishing QC", directorate: "Editing Craft Directorate", exp: "3+ Years", preVerified2027: true },
        { id: "FEA-EC7111", name: "Deepak", role: "Post Supervisor", directorate: "Editing Craft Directorate", exp: "4+ Years", preVerified2027: true },
        { id: "FEA-EC7112", name: "Ankit Khanduri", role: "Assembly Editor", directorate: "Editing Craft Directorate", exp: "4 Years", preVerified2027: true },
        { id: "FEA-EC7113", name: "Prerna", role: "Colorist", directorate: "Editing Craft Directorate", exp: "3+ Years", preVerified2027: true },

        // Audio & Sound Directorate (FEA-SD)
        { id: "FEA-SD2250", name: "Mallika Arora", role: "Wing Director", directorate: "Audio & Sound Directorate", exp: "3+ Years", preVerified2027: true },
        { id: "FEA-SD3418", name: "Raghavendra Joshi", role: "Sound Designer", directorate: "Audio & Sound Directorate", exp: "5 Years", preVerified2027: true },
        { id: "FEA-SD4892", name: "Devansh Nautiyal", role: "Foley Artist", directorate: "Audio & Sound Directorate", exp: "4 Years", preVerified2027: true },
        { id: "FEA-SD5174", name: "Shreya Semwal", role: "ADR Editor", directorate: "Audio & Sound Directorate", exp: "4 Years", preVerified2027: true },
        { id: "FEA-SD6309", name: "Manish Kandari", role: "Surround Mixer", directorate: "Audio & Sound Directorate", exp: "5 Years", preVerified2027: true },
        { id: "FEA-SD7425", name: "Aarav Uniyal", role: "BGM Composer", directorate: "Audio & Sound Directorate", exp: "4 Years", preVerified2027: true },
        { id: "FEA-SD8156", name: "Kanika Bahuguna", role: "Mastering Lead", directorate: "Audio & Sound Directorate", exp: "4 Years", preVerified2027: true },
        { id: "FEA-SD8941", name: "Siddharth Gairola", role: "Spatial Mixer", directorate: "Audio & Sound Directorate", exp: "4 Years", preVerified2027: true },
        { id: "FEA-SD9523", name: "Yashika Dobhal", role: "Location Sound", directorate: "Audio & Sound Directorate", exp: "3 Years", preVerified2027: true },

        // Cinematics Directorate (FEA-CN) - 12 posts
        { id: "FEA-CN7166", name: "Sarthak", role: "Cinematics Lead", directorate: "Cinematics Directorate", exp: "3+ Years", preVerified2027: true },
        { id: "FEA-CN6956", name: "Divyansh", role: "Pre-Viz Lead", directorate: "Cinematics Directorate", exp: "3+ Years", preVerified2027: true },
        { id: "FEA-CN8293", name: "Devendra Joshi", role: "Virtual Stage Lead", directorate: "Cinematics Directorate", exp: "4 Years", preVerified2027: true },
        { id: "FEA-CN2907", name: "Kavita Rautela", role: "Shot Planner", directorate: "Cinematics Directorate", exp: "4 Years", preVerified2027: true },
        { id: "FEA-CN4120", name: "Raghav Rawat", role: "Camera Blocking", directorate: "Cinematics Directorate", exp: "3 Years", preVerified2027: true },
        { id: "FEA-CN4121", name: "Neha Bisht", role: "Storyboard Artist", directorate: "Cinematics Directorate", exp: "3 Years", preVerified2027: true },
        { id: "FEA-CN4122", name: "Karan Mehra", role: "Animatics Editor", directorate: "Cinematics Directorate", exp: "4 Years", preVerified2027: true },
        { id: "FEA-CN4123", name: "Pooja Pandey", role: "Scene Flow Lead", directorate: "Cinematics Directorate", exp: "3+ Years", preVerified2027: true },
        { id: "FEA-CN4124", name: "Aman Joshi", role: "Lens & Framing", directorate: "Cinematics Directorate", exp: "4 Years", preVerified2027: true },
        { id: "FEA-CN4125", name: "Shruti Negi", role: "Action Pre-Viz", directorate: "Cinematics Directorate", exp: "3 Years", preVerified2027: true },
        { id: "FEA-CN4126", name: "Vikram Kandpal", role: "Layout Artist", directorate: "Cinematics Directorate", exp: "4 Years", preVerified2027: true },
        { id: "FEA-CN4127", name: "Riya Semwal", role: "Continuity Lead", directorate: "Cinematics Directorate", exp: "3 Years", preVerified2027: true },

        // VFX Directorate (FEA-VX) - 12 posts
        { id: "FEA-VX6577", name: "Sunita Dandriyal", role: "VFX Director", directorate: "VFX Directorate", exp: "3+ Years", preVerified2027: true },
        { id: "FEA-VX6381", name: "Keshav Rawat", role: "Matchmove Lead", directorate: "VFX Directorate", exp: "4 Years", preVerified2027: true },
        { id: "FEA-VX2847", name: "Vikrant Rawat", role: "Compositor Lead", directorate: "VFX Directorate", exp: "5 Years", preVerified2027: true },
        { id: "FEA-VX3915", name: "Tanya Bisht", role: "Roto Lead", directorate: "VFX Directorate", exp: "4 Years", preVerified2027: true },
        { id: "FEA-VX4762", name: "Harshita Negi", role: "AI VFX Lead", directorate: "VFX Directorate", exp: "3 Years", preVerified2027: true },
        { id: "FEA-VX5101", name: "Mayank Pant", role: "Paint & Prep", directorate: "VFX Directorate", exp: "3 Years", preVerified2027: true },
        { id: "FEA-VX5102", name: "Sonal Rawat", role: "Keying Artist", directorate: "VFX Directorate", exp: "4 Years", preVerified2027: true },
        { id: "FEA-VX5103", name: "Deepak Joshi", role: "Cleanup Artist", directorate: "VFX Directorate", exp: "3+ Years", preVerified2027: true },
        { id: "FEA-VX5104", name: "Anjali Bhatt", role: "Nuke Artist", directorate: "VFX Directorate", exp: "4 Years", preVerified2027: true },
        { id: "FEA-VX5105", name: "Prateek Bisht", role: "Plate Supervisor", directorate: "VFX Directorate", exp: "4 Years", preVerified2027: true },
        { id: "FEA-VX5106", name: "Komal Nautiyal", role: "Deep Compositor", directorate: "VFX Directorate", exp: "3 Years", preVerified2027: true },
        { id: "FEA-VX5107", name: "Rohit Gairola", role: "VFX Coordinator", directorate: "VFX Directorate", exp: "3 Years", preVerified2027: true },

        // CGI Directorate (FEA-CG) - 12 posts
        { id: "FEA-CG6062", name: "Arjun Bisht", role: "CGI Lead", directorate: "CGI Directorate", exp: "5 Years", preVerified2027: true },
        { id: "FEA-CG7194", name: "Nitin Bhatt", role: "FX Artist", directorate: "CGI Directorate", exp: "4 Years", preVerified2027: true },
        { id: "FEA-CG8630", name: "Saurav Joshi", role: "CG Lighting Lead", directorate: "CGI Directorate", exp: "4 Years", preVerified2027: true },
        { id: "FEA-CG4825", name: "Harshit Kandpal", role: "Shader Artist", directorate: "CGI Directorate", exp: "4 Years", preVerified2027: true },
        { id: "FEA-CG7970", name: "Amit Rajput", role: "Texture Artist", directorate: "CGI Directorate", exp: "3 Years", preVerified2027: true },
        { id: "FEA-CG5201", name: "Gaurav Negi", role: "3D Modeler", directorate: "CGI Directorate", exp: "4 Years", preVerified2027: true },
        { id: "FEA-CG5202", name: "Meera Chauhan", role: "Rigging Artist", directorate: "CGI Directorate", exp: "3+ Years", preVerified2027: true },
        { id: "FEA-CG5203", name: "Yashwant Rawat", role: "Environment 3D", directorate: "CGI Directorate", exp: "4 Years", preVerified2027: true },
        { id: "FEA-CG5204", name: "Khushi Pant", role: "LookDev Artist", directorate: "CGI Directorate", exp: "3 Years", preVerified2027: true },
        { id: "FEA-CG5205", name: "Pankaj Bisht", role: "Houdini FX", directorate: "CGI Directorate", exp: "4 Years", preVerified2027: true },
        { id: "FEA-CG5206", name: "Swati Joshi", role: "Render Engineer", directorate: "CGI Directorate", exp: "3+ Years", preVerified2027: true },
        { id: "FEA-CG5207", name: "Nikhil Rana", role: "Groom & Cloth", directorate: "CGI Directorate", exp: "3 Years", preVerified2027: true },

        // Motion Directorate (FEA-MT) - 12 posts
        { id: "FEA-MT5712", name: "Prashant", role: "Motion Lead", directorate: "Motion Directorate", exp: "5+ Years", preVerified2027: true },
        { id: "FEA-MT7107", name: "Harshvardhan Pant", role: "Kinetic Type Lead", directorate: "Motion Directorate", exp: "4 Years", preVerified2027: true },
        { id: "FEA-MT8110", name: "Dhruv Gairola", role: "Title Motion Lead", directorate: "Motion Directorate", exp: "3+ Years", preVerified2027: true },
        { id: "FEA-MT5301", name: "Lakshya Rawat", role: "2D Animator", directorate: "Motion Directorate", exp: "3 Years", preVerified2027: true },
        { id: "FEA-MT5302", name: "Palak Joshi", role: "3D Motion Lead", directorate: "Motion Directorate", exp: "4 Years", preVerified2027: true },
        { id: "FEA-MT5303", name: "Ankur Negi", role: "Keyframe Artist", directorate: "Motion Directorate", exp: "3+ Years", preVerified2027: true },
        { id: "FEA-MT5304", name: "Surbhi Bhatt", role: "Logo Animator", directorate: "Motion Directorate", exp: "3 Years", preVerified2027: true },
        { id: "FEA-MT5305", name: "Chirag Pandey", role: "Transition Lead", directorate: "Motion Directorate", exp: "3 Years", preVerified2027: true },
        { id: "FEA-MT5306", name: "Muskan Rawat", role: "Promo Motion", directorate: "Motion Directorate", exp: "3 Years", preVerified2027: true },
        { id: "FEA-MT5307", name: "Sahil Bisht", role: "Rhythm Animator", directorate: "Motion Directorate", exp: "3 Years", preVerified2027: true },
        { id: "FEA-MT5308", name: "Ankita Joshi", role: "Sting Designer", directorate: "Motion Directorate", exp: "3 Years", preVerified2027: true },
        { id: "FEA-MT5309", name: "Tushar Pant", role: "Motion Finisher", directorate: "Motion Directorate", exp: "4 Years", preVerified2027: true },

        // GFX Directorate (FEA-FX) - 12 posts
        { id: "FEA-FX9414", name: "Aryan", role: "GFX Lead", directorate: "GFX Directorate", exp: "3+ Years", preVerified2027: true },
        { id: "FEA-FX7533", name: "Simran Bisht", role: "Screen UI Lead", directorate: "GFX Directorate", exp: "3 Years", preVerified2027: true },
        { id: "FEA-FX6957", name: "Divyansh", role: "Animatics Lead", directorate: "GFX Directorate", exp: "3+ Years", preVerified2027: true },
        { id: "FEA-FX5401", name: "Jhanvi Rawat", role: "HUD Designer", directorate: "GFX Directorate", exp: "3 Years", preVerified2027: true },
        { id: "FEA-FX5402", name: "Prakhar Tiwari", role: "Lower-Thirds", directorate: "GFX Directorate", exp: "3 Years", preVerified2027: true },
        { id: "FEA-FX5403", name: "Shalini Bhatt", role: "Broadcast GFX", directorate: "GFX Directorate", exp: "4 Years", preVerified2027: true },
        { id: "FEA-FX5404", name: "Abhinav Rana", role: "Template Artist", directorate: "GFX Directorate", exp: "3 Years", preVerified2027: true },
        { id: "FEA-FX5405", name: "Garima Negi", role: "Data Visuals", directorate: "GFX Directorate", exp: "3 Years", preVerified2027: true },
        { id: "FEA-FX5406", name: "Hardik Joshi", role: "Title Card GFX", directorate: "GFX Directorate", exp: "3 Years", preVerified2027: true },
        { id: "FEA-FX5407", name: "Poonam Rana", role: "FUI Artist", directorate: "GFX Directorate", exp: "3 Years", preVerified2027: true },
        { id: "FEA-FX5408", name: "Utkarsh Bisht", role: "Reel Graphics", directorate: "GFX Directorate", exp: "3 Years", preVerified2027: true },
        { id: "FEA-FX5409", name: "Nidhi Tiwari", role: "GFX QC Lead", directorate: "GFX Directorate", exp: "3 Years", preVerified2027: true },

        // Creative Directorate (FEA-GD)
        { id: "FEA-GD5786", name: "Shivani Joshi", role: "Creative Director", directorate: "Creative Directorate", exp: "5+ Years" },
        { id: "FEA-GD3190", name: "Sneha Rana", role: "Deputy Director", directorate: "Creative Directorate", exp: "5 Years" },
        { id: "FEA-GD8494", name: "Sachin", role: "Print Artist", directorate: "Creative Directorate", exp: "5+ Years" },
        { id: "FEA-GD3308", name: "Devika Bora", role: "Design Lead", directorate: "Creative Directorate", exp: "5+ Years" },
        { id: "FEA-GD1405", name: "Priyanshi Joshi", role: "Concept Artist", directorate: "Creative Directorate", exp: "4+ Years" },
        { id: "FEA-GD7043", name: "Udit Sharma", role: "Env Artist", directorate: "Creative Directorate", exp: "4+ Years" },
        { id: "FEA-GD8554", name: "Sanyam", role: "Brand Designer", directorate: "Creative Directorate", exp: "3+ Years" },
        { id: "FEA-GD7917", name: "Shailendra Singh", role: "Retouch Artist", directorate: "Creative Directorate", exp: "3+ Years" },
        { id: "FEA-GD2485", name: "Rohan Mishra", role: "Matte Painter", directorate: "Creative Directorate", exp: "4 Years" },
        { id: "FEA-GD9166", name: "Kunal Pandey", role: "Calligrapher", directorate: "Creative Directorate", exp: "4 Years" },
        { id: "FEA-GD2907", name: "Kavita Rautela", role: "Storyboarder", directorate: "Creative Directorate", exp: "4 Years" },
        { id: "FEA-GD6147", name: "Ananya Nautiyal", role: "Layout Designer", directorate: "Creative Directorate", exp: "3 Years" },

        // Graphic Craft Directorate (FEA-GC)
        { id: "FEA-GC8101", name: "Ritika Nautiyal", role: "Wing Director", directorate: "Graphic Craft Directorate", exp: "5 Years", preVerified2027: true },
        { id: "FEA-GC8102", name: "Aryan Semwal", role: "Key Art Lead", directorate: "Graphic Craft Directorate", exp: "5 Years", preVerified2027: true },
        { id: "FEA-GC8103", name: "Nandini Pant", role: "Campaign Lead", directorate: "Graphic Craft Directorate", exp: "4+ Years", preVerified2027: true },
        { id: "FEA-GC8104", name: "Karan Bisht", role: "Type Lead", directorate: "Graphic Craft Directorate", exp: "5 Years", preVerified2027: true },
        { id: "FEA-GC8105", name: "Shruti Kandari", role: "Identity Lead", directorate: "Graphic Craft Directorate", exp: "4 Years", preVerified2027: true },
        { id: "FEA-GC8106", name: "Manan Joshi", role: "Grid Lead", directorate: "Graphic Craft Directorate", exp: "4 Years", preVerified2027: true },
        { id: "FEA-GC8107", name: "Pallavi Rawat", role: "Illustration Lead", directorate: "Graphic Craft Directorate", exp: "4 Years", preVerified2027: true },
        { id: "FEA-GC8108", name: "Yashvardhan Negi", role: "Composite Lead", directorate: "Graphic Craft Directorate", exp: "4 Years", preVerified2027: true },
        { id: "FEA-GC8109", name: "Ankita Bahuguna", role: "Pre-Press Lead", directorate: "Graphic Craft Directorate", exp: "4 Years", preVerified2027: true },
        { id: "FEA-GC8110", name: "Dhruv Gairola", role: "Title Card Lead", directorate: "Graphic Craft Directorate", exp: "3+ Years", preVerified2027: true }
    ];
    window.FEA_MEMBER_REGISTRY = memberRegistry;

    const secToPrefix = {
        "committee": "FEA-CC",
        "video-editing": "FEA-ED",
        "editing-craft": "FEA-EC",
        "audio-sound": "FEA-SD",
        "cinematics-dir": "FEA-CN",
        "vfx-dir": "FEA-VX",
        "cgi-dir": "FEA-CG",
        "motion-dir": "FEA-MT",
        "gfx-dir": "FEA-FX",
        "graphic-design": "FEA-GD",
        "graphic-craft": "FEA-GC"
    };

    function findMemberRecord(memberName, sectionId = "") {
        const cleanName = String(memberName || "").trim();
        const pref = secToPrefix[sectionId] || "";
        if (pref) {
            const exact = memberRegistry.find(m => m.name === cleanName && m.id.startsWith(pref));
            if (exact) return exact;
        }
        return memberRegistry.find(m => m.name === cleanName) || null;
    }

    function findMemberId(memberName, sectionId = "") {
        const rec = findMemberRecord(memberName, sectionId);
        return rec ? rec.id : "FEA-MEMBER";
    }

    const memberProfiles = {
// --- NEW MEMBERS (4-5 LINE BIOS) ---
        "Raghav Rawat": {
            role: "Camera Blocking",
            moniker: "CB, FEAU • Camera Blocking Specialist",
            skills: ["Camera Blocking", "Scene Staging", "Shot Flow"],
            awards: "🏆 Precision Camera Blocking 2026, 🏆 Visual Craft 2026",
            experience: "3 years",
            bio: "Raghav Rawat serves as a Camera Blocking specialist in the Cinematics Directorate at FEA Uttarakhand with 3 years of experience. He plans actor movement, camera paths, and spatial staging so scenes shoot efficiently and cut seamlessly in editorial. By aligning director intent with practical lens and frame geometry, he prevents continuity errors before principal photography begins. His pre-production layouts help regional crews save set time while elevating visual storytelling quality."
        },
        "Neha Bisht": {
            role: "Storyboard Artist",
            moniker: "SB, FEAU • Sequential Storyboarder",
            skills: ["Storyboards", "Scene Panels", "Framing"],
            awards: "🏆 Narrative Storyboarding 2026, 🏆 Storyboard Honor 2026",
            experience: "3 years",
            bio: "Neha Bisht works as a Storyboard Artist in the Cinematics Directorate at FEA Uttarakhand with 3 years of visual storytelling experience. She translates scripts into clear frame-by-frame panels capturing lighting mood, camera angles, and dramatic beats. Her storyboards give cinematographers, directors, and editors a shared visual blueprint prior to shooting. She brings disciplined composition and narrative clarity to regional films, music videos, and commercials."
        },
        "Karan Mehra": {
            role: "Animatics Editor",
            moniker: "ANI, FEAU • Animatics Timing Cutter",
            skills: ["Animatics", "Timing", "Story Cut"],
            awards: "🏆 Animatics Timing Honor 2026, 🏆 Pre-Viz Cut 2026",
            experience: "4 years",
            bio: "Karan Mehra serves as an Animatics Editor in the Cinematics Directorate at FEA Uttarakhand with 4 years of post-production experience. He combines storyboard frames, temp dialogue, and sound cues into timed animatics to test pacing before filming begins. This allows directors to refine scene rhythm, trim unnecessary shots, and lock visual transitions early. His work reduces costly on-set guesswork and strengthens final narrative flow."
        },
        "Pooja Pandey": {
            role: "Scene Flow Lead",
            moniker: "SFL, FEAU • Scene Flow Director",
            skills: ["Scene Flow", "Shot Order", "Visual Continuity"],
            awards: "🏆 Scene Continuity Mastery 2026, 🏆 Flow Craft 2026",
            experience: "3+ years",
            bio: "Pooja Pandey leads Scene Flow planning in the Cinematics Directorate at FEA Uttarakhand with over 3 years of experience. She oversees shot progression, visual rhythm, and emotional transitions across complex narrative sequences. By mapping eyelines, screen direction, and pacing arcs early, she ensures scenes connect naturally during offline assembly. Her attention to visual storytelling helps productions maintain cohesive cinematic language from script to screen."
        },
        "Aman Joshi": {
            role: "Lens & Framing",
            moniker: "LF, FEAU • Optical Framing Specialist",
            skills: ["Lens Choice", "Framing", "Depth Composition"],
            awards: "🏆 Optical Framing Distinction 2026, 🏆 Framing Honor 2026",
            experience: "4 years",
            bio: "Aman Joshi specializes in Lens & Framing within the Cinematics Directorate at FEA Uttarakhand with 4 years of industry experience. He advises on focal lengths, aspect ratios, and depth-of-field framing to match each scene's emotional tone. Collaborating closely with pre-viz and editing teams, he maintains visual consistency across multi-location shoots. His craft elevates the theatrical feel and spatial depth of Uttarakhand's regional productions."
        },
        "Shruti Negi": {
            role: "Action Pre-Viz",
            moniker: "APV, FEAU • Action Pre-Viz Designer",
            skills: ["Action Blocking", "Timing", "Pre-Viz"],
            awards: "🏆 Dynamic Pre-Viz Craft 2026, 🏆 Action Pre-Viz 2026",
            experience: "3 years",
            bio: "Shruti Negi serves as Action Pre-Viz lead in the Cinematics Directorate at FEA Uttarakhand with 3 years of experience. She designs choreographed pre-visualization sequences for stunts, chases, and high-energy scenes before cameras roll. Her timed camera mockups help stunt coordinators, cinematographers, and editors plan safe, dynamic angles. This structured preparation gives action sequences crisp rhythm and cinematic impact."
        },
        "Vikram Kandpal": {
            role: "Layout Artist",
            moniker: "LAY, FEAU • Spatial Layout Artist",
            skills: ["Scene Layout", "Staging", "Camera"],
            awards: "🏆 Spatial Layout Excellence 2026, 🏆 Layout Craft 2026",
            experience: "4 years",
            bio: "Vikram Kandpal works as a Layout Artist in the Cinematics Directorate at FEA Uttarakhand with 4 years of experience in visual staging. He builds 3D camera layouts and set approximations so directors can explore framing and movement virtually. By locking shot geometry ahead of production, he streamlines handoffs between cinematography and VFX teams. His technical precision keeps complex scenes organized and shoot-ready."
        },
        "Riya Semwal": {
            role: "Continuity Lead",
            moniker: "CL, FEAU • Continuity Guardian",
            skills: ["Shot Continuity", "Screen Direction", "Match"],
            awards: "🏆 Continuity Supervision 2026, 🏆 Continuity Honor 2026",
            experience: "3 years",
            bio: "Riya Semwal leads Continuity in the Cinematics Directorate at FEA Uttarakhand with 3 years of hands-on experience. She tracks screen direction, prop placement, lighting consistency, and visual matching across multi-day shoots. Her detailed continuity logs protect editors from jarring jump cuts or mismatched eyelines during assembly. She plays a key role in keeping narrative immersion intact throughout every scene."
        },
        "Mayank Pant": {
            role: "Paint & Prep",
            moniker: "PP, FEAU • Clean-Plate Prep Specialist",
            skills: ["Paint", "Plate Prep", "Cleanup"],
            awards: "🏆 Seamless Paint & Prep 2026, 🏆 Plate Prep 2026",
            experience: "3 years",
            bio: "Mayank Pant serves as a Paint & Prep artist in the VFX Directorate at FEA Uttarakhand with 3 years of experience. He removes rigging, tracking markers, and unwanted background distractions to deliver spotless clean plates for compositors. Using frame-accurate cloning and planar reconstruction, he preserves natural film grain and camera texture. His meticulous prep work forms the invisible foundation of seamless visual effects."
        },
        "Sonal Rawat": {
            role: "Keying Artist",
            moniker: "KEY, FEAU • Chroma Keying Master",
            skills: ["Green/Blue Key", "Edges", "Compositing"],
            awards: "🏆 Chroma Keying Mastery 2026, 🏆 Keying Craft 2026",
            experience: "4 years",
            bio: "Sonal Rawat specializes as a Keying Artist in the VFX Directorate at FEA Uttarakhand with 4 years of compositing experience. She extracts clean mattes from green and blue screen footage while retaining fine hair, motion blur, and semi-transparent edges. Her spill-suppression and edge-blending techniques ensure subjects sit naturally inside new digital environments. She helps regional productions achieve crisp, theatrical-grade chroma composites."
        },
        "Deepak Joshi": {
            role: "Cleanup Artist",
            moniker: "CLN, FEAU • Invisible Rig Remover",
            skills: ["Cleanup", "Rig Removal", "Plates"],
            awards: "🏆 Invisible Rig Removal 2026, 🏆 Cleanup Honor 2026",
            experience: "3+ years",
            bio: "Deepak Joshi works as a Cleanup Artist in the VFX Directorate at FEA Uttarakhand with over 3 years of experience. He executes frame-by-frame beauty cleanup, wire removal, and set-defect fixes across demanding live-action shots. By balancing speed with pixel-level accuracy, he delivers clean, artifact-free plates ready for final DI grading. His work ensures audiences stay immersed in the story without visual distractions."
        },
        "Anjali Bhatt": {
            role: "Nuke Artist",
            moniker: "NK, FEAU • Node Compositing Artist",
            skills: ["Nuke", "Compositing", "Node Tree"],
            awards: "🏆 Node Compositing Honor 2026, 🏆 Nuke Craft 2026",
            experience: "4 years",
            bio: "Anjali Bhatt serves as a Nuke Artist in the VFX Directorate at FEA Uttarakhand with 4 years of node-based compositing experience. She integrates CG elements, matte paintings, atmospheric haze, and live plates using clean, color-managed Nuke scripts. Her structured node trees allow fast revisions for directors and seamless handoffs to senior supervisors. She consistently delivers balanced, photorealistic final frames."
        },
        "Prateek Bisht": {
            role: "Plate Supervisor",
            moniker: "PSUP, FEAU • VFX Plate Supervisor",
            skills: ["Plates", "Calibration", "VFX QC"],
            awards: "🏆 VFX Plate Integrity 2026, 🏆 Plate Supervision 2026",
            experience: "4 years",
            bio: "Prateek Bisht leads Plate Supervision in the VFX Directorate at FEA Uttarakhand with 4 years of pipeline experience. He oversees camera plate ingest, lens-distortion grids, color-space calibration, and metadata tracking for VFX shots. By catching technical issues early, he prevents downstream bottlenecks between editorial and compositing. His discipline ensures smooth roundtrips from raw camera footage to final VFX delivery."
        },
        "Komal Nautiyal": {
            role: "Deep Compositor",
            moniker: "DC, FEAU • Deep-Image Compositor",
            skills: ["Deep Comp", "Z-Depth", "Integration"],
            awards: "🏆 Deep-Image Compositing 2026, 🏆 Deep Comp 2026",
            experience: "3 years",
            bio: "Komal Nautiyal works as a Deep Compositor in the VFX Directorate at FEA Uttarakhand with 3 years of experience. She handles multi-depth CG integration, Z-depth atmospherics, and volumetric fog blending for complex layered shots. Her technical command over deep data eliminates harsh edge artifacts when objects intersect smoke, mist, or particles. She adds realistic depth and cinema polish to VFX-heavy sequences."
        },
        "Rohit Gairola": {
            role: "VFX Coordinator",
            moniker: "VFXC, FEAU • Shot Pipeline Tracker",
            skills: ["Shot Tracking", "VFX Logs", "Delivery"],
            awards: "🏆 Shot Pipeline Tracking 2026, 🏆 VFX Coordination 2026",
            experience: "3 years",
            bio: "Rohit Gairola serves as VFX Coordinator in the VFX Directorate at FEA Uttarakhand with 3 years of production coordination experience. He manages shot tracking sheets, artist assignments, director feedback notes, and version deliveries across VFX teams. By keeping deadlines transparent and communication clear, he helps studios deliver complex sequences on schedule. His organizational support keeps the entire VFX pipeline running smoothly."
        },
        "Gaurav Negi": {
            role: "3D Modeler",
            moniker: "3DM, FEAU • Hard-Surface Modeler",
            skills: ["3D Modeling", "Props", "Hard Surface"],
            awards: "🏆 Hard-Surface Modeling 2026, 🏆 3D Modeling 2026",
            experience: "4 years",
            bio: "Gaurav Negi serves as a 3D Modeler in the CGI Directorate at FEA Uttarakhand with 4 years of experience. He builds detailed hard-surface props, architectural assets, and hero 3D models with clean, production-ready topology. His UV layouts and scalable geometry streamline texturing, rigging, and real-time rendering for downstream teams. He brings strong structural realism to regional films, teasers, and title sequences."
        },
        "Meera Chauhan": {
            role: "Rigging Artist",
            moniker: "RIG, FEAU • Character Rigging Artist",
            skills: ["3D Rigging", "Controls", "Deformation"],
            awards: "🏆 Character Rigging Honor 2026, 🏆 Rigging Craft 2026",
            experience: "3+ years",
            bio: "Meera Chauhan works as a Rigging Artist in the CGI Directorate at FEA Uttarakhand with over 3 years of experience. She creates intuitive control rigs, skeletal setups, and natural deformation systems for 3D characters and mechanical assets. Her clean rigs empower animators to work faster with lifelike motion and precise facial or limb control. She bridges technical problem-solving with artistic flexibility in the CGI pipeline."
        },
        "Yashwant Rawat": {
            role: "Environment 3D",
            moniker: "ENV, FEAU • 3D Environment Builder",
            skills: ["3D Environments", "Sets", "Terrain"],
            awards: "🏆 Digital Worldbuilding 2026, 🏆 Environment 3D 2026",
            experience: "4 years",
            bio: "Yashwant Rawat specializes in Environment 3D within the CGI Directorate at FEA Uttarakhand with 4 years of experience. He constructs expansive digital landscapes, Himalayan terrains, and architectural set extensions for cinema and pre-viz. Balancing scene scale with render efficiency, he builds believable worlds that blend naturally with live-action footage. His environments elevate production value for ambitious regional storytelling."
        },
        "Khushi Pant": {
            role: "LookDev Artist",
            moniker: "LDV, FEAU • LookDev & Shading Artist",
            skills: ["LookDev", "Shaders", "Rendering"],
            awards: "🏆 Shading & LookDev Craft 2026, 🏆 LookDev Honor 2026",
            experience: "3 years",
            bio: "Khushi Pant serves as a LookDev Artist in the CGI Directorate at FEA Uttarakhand with 3 years of experience. She refines material reflectance, surface wear, and lighting response so 3D assets look physically believable under real-world lighting. Working closely with texture and lighting leads, she locks consistent visual aesthetics across entire sequences. Her eye for detail ensures CG elements feel tactile and grounded."
        },
        "Pankaj Bisht": {
            role: "Houdini FX",
            moniker: "HFX, FEAU • Procedural FX Specialist",
            skills: ["Houdini", "Simulations", "FX"],
            awards: "🏆 Procedural FX Mastery 2026, 🏆 Houdini FX 2026",
            experience: "4 years",
            bio: "Pankaj Bisht works as a Houdini FX artist in the CGI Directorate at FEA Uttarakhand with 4 years of simulation experience. He creates procedural smoke, fire, snow, water, and destruction effects tailored for cinematic storytelling. By building reusable simulation setups and efficient caches, he delivers high-impact dynamics within studio deadlines. His work adds dramatic energy and environmental realism to feature shots."
        },
        "Swati Joshi": {
            role: "Render Engineer",
            moniker: "RND, FEAU • Render Pipeline Engineer",
            skills: ["Render Passes", "AOVs", "Optimization"],
            awards: "🏆 Render Farm Optimization 2026, 🏆 Render Craft 2026",
            experience: "3+ years",
            bio: "Swati Joshi serves as a Render Engineer in the CGI Directorate at FEA Uttarakhand with over 3 years of experience. She optimizes 3D scenes, manages multi-AOV render passes, and troubleshoots farm bottlenecks to ensure crisp, noise-free outputs. Her technical workflows reduce render times while preserving full dynamic range for Nuke compositors. She keeps CGI finishing predictable, efficient, and delivery-ready."
        },
        "Nikhil Rana": {
            role: "Groom & Cloth",
            moniker: "SIM, FEAU • Cloth & Groom Simulator",
            skills: ["Cloth Sim", "Groom", "Dynamics"],
            awards: "🏆 Cloth & Groom Dynamics 2026, 🏆 Simulation Craft 2026",
            experience: "3 years",
            bio: "Nikhil Rana specializes in Groom & Cloth in the CGI Directorate at FEA Uttarakhand with 3 years of experience. He develops realistic fabric draping, secondary cloth motion, and detailed groom systems for digital characters and props. His dynamic simulations react naturally to wind, gravity, and character movement across shots. He brings subtle organic realism that elevates final CGI storytelling."
        },
        "Lakshya Rawat": {
            role: "2D Animator",
            moniker: "2DA, FEAU • Fluid 2D Animator",
            skills: ["2D Motion", "Keyframes", "Animation"],
            awards: "🏆 Fluid 2D Motion Craft 2026, 🏆 2D Motion 2026",
            experience: "3 years",
            bio: "Lakshya Rawat serves as a 2D Animator in the Motion Directorate at FEA Uttarakhand with 3 years of experience. He designs fluid 2D motion sequences, explainer animations, and rhythmic graphic transitions for films and digital campaigns. Focusing on clean timing, easing, and visual clarity, he transforms static assets into engaging screen motion. His work adds polish and energy to promotional cuts and title packages."
        },
        "Palak Joshi": {
            role: "3D Motion Lead",
            moniker: "3DM, FEAU • 3D Motion Lead",
            skills: ["3D Motion", "Title Motion", "Camera"],
            awards: "🏆 3D Motion Direction 2026, 🏆 3D Motion 2026",
            experience: "4 years",
            bio: "Palak Joshi leads 3D Motion in the Motion Directorate at FEA Uttarakhand with 4 years of industry experience. She crafts dynamic 3D opening titles, metallic logo reveals, and camera-driven motion sequences for theatrical and OTT releases. Blending lighting aesthetics with smooth keyframe choreography, she sets a high visual bar for modern motion design. Her sequences give regional productions a distinct, big-screen identity."
        },
        "Ankur Negi": {
            role: "Keyframe Artist",
            moniker: "KF, FEAU • Keyframe Curve Specialist",
            skills: ["Keyframes", "Graph Editor", "Timing"],
            awards: "🏆 Keyframe Curve Precision 2026, 🏆 Keyframe Craft 2026",
            experience: "3+ years",
            bio: "Ankur Negi works as a Keyframe Artist in the Motion Directorate at FEA Uttarakhand with over 3 years of experience. He fine-tunes animation curves, graph-editor easing, and beat-synced timing so every movement feels natural and intentional. Whether animating kinetic titles or subtle UI accents, he brings precision and flow to timelines. His craft turns simple graphics into expressive, cinematic motion."
        },
        "Surbhi Bhatt": {
            role: "Logo Animator",
            moniker: "LA, FEAU • Kinetic Logo Animator",
            skills: ["Logo Motion", "Brand Stings", "Titles"],
            awards: "🏆 Kinetic Brand Motion 2026, 🏆 Logo Motion 2026",
            experience: "3 years",
            bio: "Surbhi Bhatt serves as a Logo Animator in the Motion Directorate at FEA Uttarakhand with 3 years of experience. She creates memorable production-house idents, animated brand logos, and sleek opening stings for film and YouTube releases. Balancing sound-sync hits with clean visual pacing, she builds instant brand recall in the opening seconds of a video. Her stings give creators and studios a refined signature look."
        },
        "Chirag Pandey": {
            role: "Transition Lead",
            moniker: "TRL, FEAU • Seamless Transition Lead",
            skills: ["Transitions", "Motion Cuts", "Flow"],
            awards: "🏆 Seamless Transition Design 2026, 🏆 Transition Craft 2026",
            experience: "3 years",
            bio: "Chirag Pandey leads Transition design in the Motion Directorate at FEA Uttarakhand with 3 years of experience. He builds seamless whip, matte, and geometric motion transitions that connect scenes without breaking viewer momentum. Collaborating closely with offline editors, he tailors custom transition kits for trailers, music videos, and reels. His work keeps pacing fluid, modern, and visually engaging."
        },
        "Muskan Rawat": {
            role: "Promo Motion",
            moniker: "PM, FEAU • Promo Motion Designer",
            skills: ["Promo Titles", "Motion", "Teasers"],
            awards: "🏆 Promo Packaging Honor 2026, 🏆 Promo Motion 2026",
            experience: "3 years",
            bio: "Muskan Rawat specializes in Promo Motion in the Motion Directorate at FEA Uttarakhand with 3 years of experience. She designs bold animated callouts, teaser titles, and high-retention motion accents tailored for trailers and social promos. Her fast-paced visual style helps announcements and releases capture audience attention immediately. She keeps promotional motion aligned with each project's core visual identity."
        },
        "Sahil Bisht": {
            role: "Rhythm Animator",
            moniker: "RA, FEAU • Beat-Sync Animator",
            skills: ["Beat Motion", "Timing", "Animation"],
            awards: "🏆 Beat-Sync Motion Art 2026, 🏆 Rhythm Motion 2026",
            experience: "3 years",
            bio: "Sahil Bisht works as a Rhythm Animator in the Motion Directorate at FEA Uttarakhand with 3 years of experience. He synchronizes kinetic typography, graphic reveals, and motion accents precisely to musical beats and dialogue cadence. His musical sense of timing brings high energy to lyrical reels, teasers, and concert promos. He ensures motion graphics enhance the emotional pulse of the edit."
        },
        "Ankita Joshi": {
            role: "Sting Designer",
            moniker: "STD, FEAU • Broadcast Sting Designer",
            skills: ["Motion Stings", "End Cards", "Branding"],
            awards: "🏆 Broadcast Sting Excellence 2026, 🏆 Sting Design 2026",
            experience: "3 years",
            bio: "Ankita Joshi serves as a Sting Designer in the Motion Directorate at FEA Uttarakhand with 3 years of experience. She crafts concise motion stings, bumper frames, and polished end-cards for streaming shows and digital channels. By keeping typography crisp and transitions clean, she helps productions maintain consistent branding across episodes. Her designs deliver strong visual closure on every release."
        },
        "Tushar Pant": {
            role: "Motion Finisher",
            moniker: "MF, FEAU • Motion Polish Finisher",
            skills: ["Motion Polish", "Renders", "Exports"],
            awards: "🏆 Motion Polish & Finishing 2026, 🏆 Motion Finish 2026",
            experience: "4 years",
            bio: "Tushar Pant leads Motion Finishing in the Motion Directorate at FEA Uttarakhand with 4 years of experience. He applies final grain matching, motion-blur polish, color checks, and clean alpha-channel exports on completed motion sequences. Before assets reach offline editors or broadcast teams, he ensures crisp edges and spec-compliant delivery. His quality checks keep motion graphics sharp across all screen sizes."
        },
        "Jhanvi Rawat": {
            role: "HUD Designer",
            moniker: "HUD, FEAU • Tactical HUD Designer",
            skills: ["HUD Graphics", "Screen GFX", "UI"],
            awards: "🏆 Tactical HUD Interface 2026, 🏆 HUD Design 2026",
            experience: "3 years",
            bio: "Jhanvi Rawat serves as a HUD Designer in the GFX Directorate at FEA Uttarakhand with 3 years of experience. She designs crisp heads-up displays, tactical overlays, and futuristic screen graphics for thrillers, tech videos, and cinema. Her clean visual hierarchy keeps dense on-screen information readable without cluttering the frame. She adds modern visual polish and storytelling detail to screen-heavy sequences."
        },
        "Prakhar Tiwari": {
            role: "Lower-Thirds",
            moniker: "L3, FEAU • Broadcast Lower-Thirds",
            skills: ["Lower-Thirds", "Broadcast GFX", "Titles"],
            awards: "🏆 Broadcast Lower-Thirds 2026, 🏆 Broadcast GFX 2026",
            experience: "3 years",
            bio: "Prakhar Tiwari specializes in Lower-Thirds in the GFX Directorate at FEA Uttarakhand with 3 years of experience. He builds refined name plates, location tags, and informational lower-thirds for documentaries, interviews, and broadcast shows. By balancing typography, spacing, and subtle animation, he ensures names and credits remain clear and unobtrusive. His packages give multi-episode productions a consistent, professional look."
        },
        "Shalini Bhatt": {
            role: "Broadcast GFX",
            moniker: "BGX, FEAU • Live Broadcast GFX",
            skills: ["Broadcast GFX", "Packages", "Layouts"],
            awards: "🏆 Live Graphics Packaging 2026, 🏆 Broadcast Craft 2026",
            experience: "4 years",
            bio: "Shalini Bhatt works in Broadcast GFX in the GFX Directorate at FEA Uttarakhand with 4 years of experience. She develops complete on-air graphic packages including tickers, bugs, split-screen frames, and promo slates. Understanding broadcast safe margins and fast turnaround demands, she delivers reliable, modular templates for production teams. Her graphics elevate clarity and visual authority across regional media."
        },
        "Abhinav Rana": {
            role: "Template Artist",
            moniker: "MOG, FEAU • Modular MOGRT Architect",
            skills: ["GFX Templates", "Presets", "Workflow"],
            awards: "🏆 Modular MOGRT Systems 2026, 🏆 Template Craft 2026",
            experience: "3 years",
            bio: "Abhinav Rana serves as a Template Artist in the GFX Directorate at FEA Uttarakhand with 3 years of experience. He creates customizable MOGRT and After Effects templates so editors can update titles, captions, and cards in seconds. His clean control rigs save hours of repetitive post-production work while keeping brand rules locked. He enables fast, consistent graphic delivery across teams."
        },
        "Garima Negi": {
            role: "Data Visuals",
            moniker: "DV, FEAU • Editorial Data Visualizer",
            skills: ["Charts", "Info GFX", "Visuals"],
            awards: "🏆 Editorial Infographic Art 2026, 🏆 Data GFX 2026",
            experience: "3 years",
            bio: "Garima Negi specializes in Data Visuals within the GFX Directorate at FEA Uttarakhand with 3 years of experience. She transforms statistics, timelines, and complex facts into clear animated charts, maps, and infographic callouts. Her structured visual storytelling makes documentary and explainer content easy for audiences to follow. She combines clean layout design with crisp, purposeful motion."
        },
        "Hardik Joshi": {
            role: "Title Card GFX",
            moniker: "TCG, FEAU • Title Card Typographer",
            skills: ["Title Cards", "GFX", "Typography"],
            awards: "🏆 Opening Title Typography 2026, 🏆 Title GFX 2026",
            experience: "3 years",
            bio: "Hardik Joshi works on Title Card GFX in the GFX Directorate at FEA Uttarakhand with 3 years of experience. He designs chapter slates, quote cards, and theatrical title cards tailored to each project's color grade and mood. With careful attention to kerning, contrast, and placement, he ensures every card reads effortlessly on mobile and cinema screens. His graphics anchor the pacing and structure of long-form edits."
        },
        "Poonam Rana": {
            role: "FUI Artist",
            moniker: "FUI, FEAU • Sci-Fi Interface Artist",
            skills: ["FUI", "Interface GFX", "Screens"],
            awards: "🏆 Futuristic UI Design 2026, 🏆 FUI Craft 2026",
            experience: "3 years",
            bio: "Poonam Rana serves as an FUI Artist in the GFX Directorate at FEA Uttarakhand with 3 years of experience. She creates fictional user interfaces, custom phone screens, and dashboard monitors seen on set and in post-production. Her believable interface layouts support narrative realism without pulling focus from actor performances. She delivers sharp, layered screen assets ready for tracking and compositing."
        },
        "Utkarsh Bisht": {
            role: "Reel Graphics",
            moniker: "RGX, FEAU • Showreel GFX Packager",
            skills: ["Short Form GFX", "Captions", "Cards"],
            awards: "🏆 Showreel Packaging Craft 2026, 🏆 Reel GFX 2026",
            experience: "3 years",
            bio: "Utkarsh Bisht focuses on Reel Graphics in the GFX Directorate at FEA Uttarakhand with 3 years of experience. He designs high-impact vertical title hooks, stylized captions, and callout graphics tailored for Instagram Reels and YouTube Shorts. Keeping safe zones and fast mobile readability in mind, he helps creators boost viewer retention. His clean aesthetic brings cinema-level polish to short-form content."
        },
        "Nidhi Tiwari": {
            role: "GFX QC Lead",
            moniker: "GQC, FEAU • GFX Quality Inspector",
            skills: ["GFX QC", "Safe Margins", "Specs"],
            awards: "🏆 Broadcast GFX Quality 2026, 🏆 GFX QC 2026",
            experience: "3 years",
            bio: "Nidhi Tiwari leads GFX QC in the GFX Directorate at FEA Uttarakhand with 3 years of quality assurance experience. She inspects spelling, alignment, broadcast safe margins, color contrast, and alpha export integrity on every graphic deliverable. By catching subtle glitches before final picture lock, she protects productions from last-minute release errors. Her thorough checks keep the GFX Directorate's output consistently dependable."
        },
        "Narendra Negi": { contributions: ["Foundational Establishment (2021): Founded FEA Uttarakhand to unite post-production professionals across Garhwal and Kumaon.", "State-Wide Policy & Governance: Led institutional representation and guild recognition across all 13 districts of Uttarakhand."],
            role: "President",
            moniker: "PRES, FEAU • Guild Statesman",
            skills: ["Leadership", "Guild Strategy", "Film Direction", "Industry Policy"],
            awards: "🏆 Apex Guild Statesman 2026, 🏆 Best Leadership 2025, 🏆 Best Leadership 2024, 🏆 Creative Mindset 2023, 🏆 Visionary Founder 2022, 🏆 State Cinema Guardian 2021",
            experience: "7+ years",
            bio: "With over 7 years of dedicated experience in regional and national cinema, Narendra founded the Film Editor's Association (FEA), Uttarakhand in 2021. Recognizing the need for organized post-production representation across Garhwal and Kumaon, he built FEA to unite editors and visual artists, protect workplace rights, and strengthen Uttarakhand's creative ecosystem."
        },
        "Ronish": { contributions: ["Commercial Pay Standardization: Structured standardized studio rate cards and fair freelance payment terms.", "Inter-Directorate Operations: Streamlined operational coordination between Core Committee and all technical wings."],
            role: "Vice President",
            moniker: "VP, FEAU • Operations Strategist",
            skills: ["Studio Management", "Operations", "Client Relations", "Contract Frameworks"],
            awards: "🏆 Strategic Operations Honor 2026, 🏆 Operational Excellence 2025, 🏆 Excellence in Management 2024, 🏆 Studio Strategist 2023, 🏆 Master of Operations 2022",
            experience: "5 years",
            bio: "Ronish brings 5 years of hands-on experience in commercial video production, agency relations, and studio management. As Vice President of FEA Uttarakhand, he oversees operational governance and ensures freelance artists across the state have access to fair, standardized contracts and transparent pay scales."
        },
        "Sumit": { contributions: ["FEA Office Governance: Managed executive guild resolutions, official directives, and inter-wing alignment.", "Institutional Audits: Streamlined annual compliance records and administrative documentation protocols."],
            role: "General Secretary",
            moniker: "GS, FEAU • Governance Pillar",
            skills: ["Guild Administration", "Policy Drafting", "Executive Coordination"],
            awards: "🏆 Secretarial Governance 2026, 🏆 Outstanding Contribution 2025, 🏆 Administrative Pillar 2024, 🏆 Master Administrator 2023",
            experience: "5 years",
            bio: "With 5 years of administrative leadership, Sumit serves as General Secretary of FEA Uttarakhand, overseeing executive resolutions, official FEA Office directives, and state-wide event coordination across Garhwal and Kumaon."
        },
        "Hemchand Pandey": { contributions: ["Kumaon Chapter Expansion: Connected regional Kumaon studios and grassroots artists into the main FEA network.", "Member Onboarding & Support: Facilitated regional verification drives and mentorship onboarding for emerging editors."],
            role: "Joint Secretary",
            moniker: "JS, FEAU • Chapter Expansion Lead",
            skills: ["Regional Outreach", "Chapter Coordination", "Member Relations"],
            awards: "🏆 State Chapter Expansion 2026, 🏆 Regional Leadership 2025, 🏆 Community Outreach 2024, 🏆 Grassroots Networker 2023",
            experience: "5 years",
            bio: "With 5 years of grassroots community leadership, Hemchand serves as Joint Secretary of FEA Uttarakhand, connecting studios and independent editors across Kumaon and Garhwal into the association network."
        },
        "Karanveer Rawat": { contributions: ["FEA Office & Documentation Governance: Manages official Core Committee minutes, correspondence, and formal association circulars.", "All-Wing FEA Office Alignment: Streamlined official circular issuance and administrative communication across all 11 wings and the Executive Council."],
            role: "Secretary",
            moniker: "SEC, FEAU • Registry Coordinator",
            skills: ["FEA Office Operations", "Official Circulars", "Guild Coordination"],
            awards: "🏆 Executive Registry Honor 2026, 🏆 FEA Office Excellence 2026, 🏆 Administrative Coordination Honor 2025",
            experience: "4 years",
            bio: "With 4 years of organizational management, Karanveer serves as Secretary of the Core Committee at FEA Uttarakhand, overseeing official correspondence, meeting records, and FEA Office coordination across all wings."
        },
        "Sarvesh Kushwaha": { contributions: ["Exponential Network Growth: Expanded FEA's network from 600 to 6,000 members in January 2025, scaled to 10,000 by December 2025, and surpassed 15,000+ active members by September 2026.", "170 GB Resource Library: Contributed his complete personal archive (170 GB of editing assets, LUTs, VFX packs, SFX libraries, and production workflows) to the association."],
            role: "Executive Director",
            moniker: "VC & ED, FEAU • Timeline Architect",
            skills: ["Film Editing", "VFX Supervision", "Board Strategy", "Supervising Leader"],
            awards: "🏆 Master Editor 2026, 🏆 Best Video Editor 2025, 🏆 Master of VFX 2025, 🏆 Best Video Editor 2024, 🏆 Community Builder 2026, 🏆 Supervising Leader 2026",
            experience: "5+ years",
            bio: "Sarvesh stands as the senior-most video editor of the Film Editor's Association, bringing unparalleled expertise and creative vision to the post-production industry of Uttarakhand. Serving as Executive Director of the Editorial Directorate and Vice Chairperson of the Executive Council, he oversees technical workflows, council initiatives, and state-wide post-production standards."
        },
        "Raghavendra Negi": { contributions: ["Studio Pipeline Coordination: Standardized multi-editor timeline handoffs and deputy editorial governance across Dehradun and Kumaon post-houses.", "Editorial Quality Audits: Mentored emerging offline editors to meet feature and commercial delivery benchmarks."],
            role: "Deputy Executive Director",
            moniker: "DED, FEAU • Pipeline Commander",
            skills: ["Editorial Operations", "Post-Pipeline Strategy", "Team Leadership"],
            awards: "🏆 Editorial Pipeline Command 2026, 🏆 Editorial Leadership 2026, 🏆 Senior Pipeline Architect 2025, 🏆 Feature Assembly Excellence 2024",
            experience: "5 years",
            bio: "Raghavendra serves as the Deputy Executive Director of the Editorial Directorate, working alongside the Executive Director to oversee studio workflows, multi-editor project coordination, and technical quality benchmarks across Uttarakhand."
        },
        "Tanmay Pant": { contributions: ["ACEScct & HDR Pipeline Architecture: Designed end-to-end wide-gamut color workflows for regional features and OTT originals.", "Custom Show LUT Engineering: Built camera-matched LUT libraries across ARRI, RED, and Sony RAW sensors."],
            role: "Chief Grading Architect",
            moniker: "CGA, FEAU • ACES Color Scientist",
            skills: ["ACES Color Science", "Dolby Vision HDR", "Look Development"],
            awards: "🏆 ACES Color Science Honor 2026, 🏆 Master Color Scientist 2026, 🏆 Best HDR DI Grade 2025",
            experience: "5 years",
            bio: "Tanmay architects end-to-end ACEScct and HDR color pipelines for theatrical features, music videos, and streaming originals across ARRI, RED, and Sony RAW formats."
        },
        "Ritika Bisht": { contributions: ["Multi-Camera Shot Matching: Standardized primary exposure balancing and skin-tone isolation across commercial timelines.", "Rec.709 Finishing Support: Assisted senior DI colorists in maintaining consistent tonal continuity across episodes."],
            role: "Junior Colorist",
            moniker: "JC, FEAU • Rising Palette Artist",
            skills: ["Shot Matching", "Skin Tone Isolation", "Rec.709 Grading"],
            awards: "🏆 Rising DI Talent 2026, 🏆 Emerging Colorist 2026",
            experience: "3 years",
            bio: "Ritika handles primary exposure balancing, multi-camera color matching, and vectorscope skin-tone isolation under the Senior DI team."
        },
        "Deepak": { contributions: ["Post-Production Workflow Design: Streamlined data ingestion, edit-bay storage, and cross-department handoffs in Dehradun studios.", "Technical Troubleshooting: Resolved complex codec, frame-rate, and conform bottlenecks across high-pressure release slates."], role: "Post-Production Supervisor",
            moniker: "PPS, FEAU • Workflow Supervisor", skills: ["Workflow Design", "Troubleshooting", "Data Management"], awards: "🏆 Post Supervision Distinction 2026, 🏆 Best Supervisor 2025, 🏆 Workflow Master 2024", experience: "4+ years", bio: "Deepak is the ultimate technical troubleshooter, ensuring flawless workflows between the editing, VFX, and audio mixing departments across Dehradun studios." },
        "Payal Rawat": { contributions: ["Post-Production Scheduling & Budgeting: Built milestone delivery calendars and anti-burnout shift protocols for regional productions.", "Client & Studio Coordination: Managed deliverable sign-offs between directors, editors, and finishing teams."], role: "Post-Producer",
            moniker: "PP, FEAU • Delivery Producer", skills: ["Scheduling", "Budgeting", "Producing"], awards: "🏆 Post-Production Stewardship 2026, 🏆 Schedule Master 2025, 🏆 Outstanding Producer 2024", experience: "4+ years", bio: "Payal is the master of timelines, client deliverables, and post-production budgets, shielding the creative team from external pressures while hitting release deadlines." },
        "Varun": { contributions: ["Timeline Versioning Control: Instituted strict cut-tracking and reel-naming discipline across multi-editor projects.", "Client Review Logs: Organized timecoded director feedback passes for rapid editorial turnarounds."], role: "Project Coordinator",
            moniker: "PC, FEAU • Schedule Anchor", skills: ["Timeline Versioning", "Logistics", "Client Logs"], awards: "🏆 Delivery Schedule Precision 2026, 🏆 Timeline Manager 2025, 🏆 Workflow Coordination 2024", experience: "4+ years", bio: "Varun handles daily timeline versioning, complex handoffs between the editing and VFX departments, and meticulous client review logs." },
        "Pranit Bisht": { contributions: ["Plugin & LUT Resource Curation: Benchmarked and distributed verified editing plugins, presets, and AI workflow guides to FEA members.", "Edit-Bay Technical Support: Assisted regional editors with workstation optimization and software troubleshooting."], role: "Resource Person",
            moniker: "RP, FEAU • Tech Resource Mentor", skills: ["Asset Management", "Tech Support", "Plugins"], awards: "🏆 Guild Tech Mentorship 2026, 🏆 Resourcefulness Award 2025, 🏆 Tech Guru 2024", experience: "3+ years", bio: "Pranit acquires, benchmarks, and distributes high-quality digital assets, industry-standard plugins, and AI editing workflows to FEA members." },
        "Prerna": { contributions: ["Theatrical DI Color Grading: Crafted signature visual looks and emotional tonal grades using advanced DaVinci Resolve node trees.", "HDR & SDR Mastering: Delivered calibrated theatrical and streaming color grades for Uttarakhand films and music videos."], role: "Colorist / DI",
            moniker: "DI, FEAU • Theatrical Colorist", skills: ["DaVinci Resolve", "HDR", "Look Development"], awards: "🏆 Theatrical Color Artistry 2026, 🏆 Best Color Grade 2025, 🏆 DI Specialist of the Year 2024", experience: "3+ years", bio: "An absolute master of DaVinci Resolve, Prerna crafts the final visual mood and emotional tone of the region's top films using advanced node trees." },
        "Sarthak": { contributions: ["Cinematic Framing & Visual Flow: Guided shot composition and visual continuity from camera capture through final cut.", "Director-Editor Alignment: Bridged cinematography intent with editorial pacing on narrative features."], role: "Cinematics Supervisor",
            moniker: "CS, FEAU • Cinematic Visionary", skills: ["Composition", "Cinematography", "Visual Flow"], awards: "🏆 Cinematic Direction Honor 2026, 🏆 Visual Storyteller 2025, 🏆 Best Cinematic Eye 2024", experience: "3+ years", bio: "Sarthak ensures that visual framing, shot composition, and cinematic language remain consistent from camera capture to final render." },
        "Aryan": { contributions: ["Dynamic Motion Graphics & Title Packages: Designed broadcast lower-thirds, kinetic typography, and opening title sequences.", "GFX Template Standardization: Built reusable After Effects motion kits for regional commercial and film teams."], role: "GFX Supervisor",
            moniker: "GFXS, FEAU • Graphics Director", skills: ["After Effects", "Title Sequences", "Motion Design"], awards: "🏆 GFX Direction Distinction 2026, 🏆 Best Motion Graphics 2025, 🏆 Creative Tech Award 2024", experience: "3+ years", bio: "Aryan oversees dynamic motion graphics, complex title sequences, and kinetic typography for regional cinema and commercial campaigns." },
        "Nandini Nautiyal": { contributions: ["Feature-Length Narrative Supervision: Oversaw macro-level story arcs, continuity, and pacing across long-form cinema.", "Editorial Mentorship: Guided associate and assistant editors on dramatic scene structuring."], role: "Supervising Editor",
            moniker: "SE, FEAU • Master Cut Supervisor", skills: ["Continuity", "Narrative Structure", "Supervision"], awards: "🏆 Master Cut Supervision 2026, 🏆 Top Supervising Editor 2025, 🏆 Continuity Award 2024", experience: "4+ years", bio: "Nandini oversees macro-level editorial timelines, ensuring narrative continuity and emotional pacing across feature-length projects." },
        "Niharika": { contributions: ["High-Paced Commercial & Narrative Assembly: Shaped rhythmic offline assemblies for regional ads, music videos, and features.", "Junior Editor Onboarding: Supported new FEA editors in mastering modern assembly workflows."], role: "Associate Editor",
            moniker: "AE, FEAU • Narrative Associate", skills: ["Commercials", "Assembly", "Detail Oriented"], awards: "🏆 Associate Editorial Honor 2026, 🏆 Rising Star Editor 2025, 🏆 Best Assistant Edit 2024", experience: "4+ years", bio: "Niharika brings fresh, modern pacing styles to commercial edits and narrative assemblies while mentoring younger FEA members." },
        "Neha Sharma": { contributions: ["Media Ingestion & Proxy Pipelines: Managed camera card checksums, metadata tagging, and multi-cam audio syncing.", "Assembly Cut Preparation: Built organized stringouts and first-assembly timelines for senior editors."], role: "Assistant Editor",
            moniker: "ASST, FEAU • Sync & Ingest Pro", skills: ["Media Management", "Proxies", "Assembly Cuts"], awards: "🏆 Assembly & Sync Excellence 2026, 🏆 Dedication in Editing 2025, 🏆 Fast Pacer Award 2024", experience: "2+ years", bio: "Neha handles project ingestion, metadata organization, proxy generation, and multi-cam audio syncing for the senior editing team." },
        "Shivani Joshi": { contributions: ["Executive Council Chair & Creative Governance: Presides over the FEA Executive Council while setting unified design and visual identity standards across Uttarakhand.", "Visual Identity & Key Art: Designed FEA's official visual architecture, theatrical poster standards, and showcase branding."],
            role: "Creative Director",
            moniker: "CHAIR & CD, FEAU • Visual Identity Architect",
            skills: ["Board Leadership", "Brand Identity", "Typography", "Creative Direction"],
            awards: "🏆 Master Designer 2026, 🏆 Best Brand Identity 2026, 🏆 Creative Design Excellence 2025, 🏆 Best Brand Identity 2024, 🏆 Master Designer 2023",
            experience: "5+ years",
            bio: "Shivani serves as the Chairperson of the Executive Council and Creative Director of FEA Uttarakhand, leading executive council governance alongside setting the ultimate standard for cinematic posters, digital campaigns, and brand identities."
        },
        "Sneha Rana": { contributions: ["Multi-Platform Campaign Execution: Directed digital poster rollouts, festival lookbooks, and promotional visual systems.", "Creative Pipeline Coordination: Streamlined collaborative artist reviews across the Creative Directorate."],
            role: "Deputy Creative Director",
            moniker: "DCD, FEAU • Campaign Art Director",
            skills: ["Campaign Architecture", "Visual Systems", "Art Direction"],
            awards: "🏆 Creative Campaign Command 2026, 🏆 Deputy Design Leadership 2026, 🏆 Visual Campaign Excellence 2025, 🏆 Master Art Director 2024",
            experience: "5 years",
            bio: "Sneha serves as the Deputy Creative Director of the FEA, co-leading multi-platform theatrical campaigns, design governance, and creative mentorship across the Creative Directorate."
        },
        "Harshit Kandpal": { contributions: ["Procedural PBR Shader Libraries: Created physically accurate weathered surface materials and node shaders in Blender and Octane.", "3D LookDev Standardization: Elevated tactile realism across 3D title sequences and virtual assets."], role: "Shader Artist",
            moniker: "SA, FEAU • Procedural Shader Craft", skills: ["PBR Materials", "Procedural Nodes", "Octane & Cycles"], awards: "🏆 Material Shader Artistry 2026, 🏆 Best Procedural Shader 2026, 🏆 3D Surface Excellence 2025", experience: "4 years", bio: "Harshit builds physically accurate procedural shaders, weathered surface textures, and photorealistic lighting materials in Blender, Substance, and Octane." },
        "Ananya Nautiyal": { contributions: ["Editorial Grids & Festival Lookbooks: Designed structured Swiss-grid pitch decks, billing blocks, and production treatments.", "Typographic Hierarchy Systems: Standardized multi-page visual presentation layouts across the Creative Directorate."], role: "Layout Designer",
            moniker: "LD, FEAU • Editorial Grid Designer", skills: ["Editorial Grids", "Pitch Decks", "Typography Systems"], awards: "🏆 Publication Grid Craft 2026, 🏆 Best Editorial Layout 2026", experience: "3 years", bio: "Ananya crafts structured Swiss-grid film pitch decks, festival lookbooks, theatrical billing blocks, and multi-page visual treatments." },
        "Devendra Joshi": { contributions: ["Unreal Engine 5 Virtual Sets: Built real-time Himalayan exterior and interior stages for LED volume virtual production.", "3D Pre-Visualization Environments: Enabled directors to block camera angles prior to physical location shoots."], role: "Virtual Set Designer",
            moniker: "VSD, FEAU • Virtual Stage Architect", skills: ["Unreal Engine 5", "LED Volume Stages", "3D Environments"], awards: "🏆 LED Volume Stagecraft 2026, 🏆 Virtual Production Pioneer 2026, 🏆 Best 3D Stage Design 2025", experience: "4 years", bio: "Devendra designs real-time 3D architectural interiors and Himalayan exterior environments in Unreal Engine 5 for LED volume virtual production and pre-visualization." },
        "Sachin": { contributions: ["CMYK Pre-Press & Outdoor Print Standards: Calibrated 300-DPI theatrical one-sheets, billboards, and festival print collateral.", "Vector Output Optimization: Ensured zero-defect print production across large-format film campaigns."], role: "Production Artist",
            moniker: "PA, FEAU • Theatrical Print Master", skills: ["Print Optimization", "Vector Art", "Layouts"], awards: "🏆 Theatrical Print Mastery 2026, 🏆 Print Excellence 2025, 🏆 Best Output Art 2024", experience: "5+ years", bio: "Sachin ensures all digital designs—from highway billboards to theatrical packaging—are optimized in CMYK for flawless physical print." },
        "Devika Bora": { contributions: ["FEA Design Asset Vault Curation: Organized shared texture packs, overlays, and design templates for Creative Directorate artists.", "Final Artwork Polish: Led finishing retouches and visual quality checks on key theatrical campaigns."], role: "Post-Production Resource",
            moniker: "PPR, FEAU • Creative Pipeline Mentor", skills: ["Asset Curation", "Final Polish", "Tool Mastery"], awards: "🏆 Creative Pipeline Mentorship 2026, 🏆 Design Educator 2025, 🏆 Tool Master 2024", experience: "5+ years", bio: "Devika manages the FEA design asset library and applies final cinematic polish to major post-production artwork." },
        "Priyanshi Joshi": { contributions: ["Script-to-Screen Concept Art: Translated early screenplays into evocative character designs and atmospheric lighting studies.", "Visual Moodboard Direction: Established cohesive color and costume palettes during pre-production."], role: "Concept Artist",
            moniker: "CA, FEAU • Keyframe Concept Artist", skills: ["Digital Painting", "Character Design", "Storyboarding"], awards: "🏆 Keyframe Concept Artistry 2026, 🏆 Original Concept 2025, 🏆 Digital Canvas Award 2024", experience: "4+ years", bio: "Priyanshi turns raw script pages into vivid digital sketches, lighting studies, and character concepts." },
        "Udit Sharma": { contributions: ["Himalayan World-Building & Environment Art: Designed expansive digital landscapes and architectural concepts for regional cinema.", "Matte Concept Blueprints: Collaborated with VFX teams to establish consistent environmental scale."], role: "Concept Artist",
            moniker: "WCA, FEAU • Environment Concept Lead", skills: ["Environment Art", "World Building", "Matte Painting"], awards: "🏆 World Concept Architecture 2026, 🏆 Best Environment Art 2025, 🏆 Concept Visionary 2024", experience: "4+ years", bio: "Udit builds expansive, detailed environments and world designs using advanced matte painting techniques." },
        "Divyansh": { contributions: ["3D Pre-Visualization Animatics: Created camera-blocked animatics helping directors test scene pacing before shoot days.", "Action Sequence Mockups: Built rapid 3D spatial layouts for complex stunt and VFX setups."], role: "Visualizer",
            moniker: "VIZ, FEAU • Visual Pitch Strategist", skills: ["Pre-Viz", "Animatics", "3D Mockups"], awards: "🏆 Visual Pitch & Pre-Viz 2026, 🏆 Best Pre-Viz 2025, 🏆 Idea Generator 2024", experience: "3+ years", bio: "Divyansh generates dynamic 3D pre-visualization animatics and camera mockups before production crews arrive on set." },
        "Sanyam": { contributions: ["Digital Campaign & Social Identity Systems: Crafted cohesive poster rollouts and typographic social kits for film releases.", "Custom Display Typography: Developed high-impact promotional lettering treatments for regional music and cinema."], role: "Associate Graphic Designer",
            moniker: "AGD, FEAU • Contemporary Graphic Lead", skills: ["Social Media Assets", "Layouts", "Typography"], awards: "🏆 Contemporary Graphic Craft 2026, 🏆 Promising Designer 2025, 🏆 Best Typography 2024", experience: "3+ years", bio: "Sanyam creates high-impact promotional graphics, social media assets, and custom typography treatments." },
        "Shailendra Singh": { contributions: ["High-Precision Retouching & Masking: Executed complex subject extractions, skin retouching, and clean plate prep for key art.", "Vector Cleanup & Asset Prep: Standardized layered PSD and vector deliverables for multi-format campaign resizing."], role: "Assistant Graphic Designer",
            moniker: "ASGD, FEAU • Vector Precision Artist", skills: ["Retouching", "Masking", "Vector Cleanup"], awards: "🏆 Vector Production Precision 2026, 🏆 Outstanding Support 2025, 🏆 Vector Art Award 2024", experience: "3+ years", bio: "Shailendra executes high-end photo retouching, complex subject masking, and vector cleanups for the Creative Directorate." },
        "Priya Rawat": { contributions: ["Freelance Contract Charter: Authored FEA's standard agreement protecting milestone payouts and guaranteed on-screen credits.", "Workprint Security Protocols: Established NDA and intellectual property safeguards for post-production studios."], role: "Chief Legal Advisor",
            moniker: "CLA, FEAU • Creator Rights Shield", skills: ["Freelance Contracts", "Copyright Law", "Dispute Resolution"], awards: "🏆 Creator Rights Guardian 2026, 🏆 Legal Shield Award 2026, 🏆 Freelance Advocate 2025", experience: "4 years", bio: "Priya protects FEA members with standardized entertainment contracts, copyright enforcement, and payment dispute resolution." },
        "Rohit Chauhan": { contributions: ["Verified Member ID System: Built and audited FEA's authenticated credential database for studios and agencies.", "13-District Verification Drives: Led annual registry validation and membership onboarding across Uttarakhand."], role: "Membership Director",
            moniker: "MD, FEAU • Network Builder", skills: ["Member Onboarding", "Grievance Redressal", "Regional Outreach"], awards: "🏆 Membership Growth Architect 2026, 🏆 Community Builder 2026, 🏆 Top Regional Networker 2025", experience: "3 years", bio: "Rohit manages member onboarding across all 13 districts of Uttarakhand, connecting rural artists with Dehradun studios." },
        "Vivek Singh": { contributions: ["Annual Awards Gala Execution: Orchestrated red-carpet showreel screenings and venue logistics in Dehradun.", "State-Wide Editing Clinics: Organized hands-on technical workshops and post-production summits."], role: "Event Logistics Head",
            moniker: "ELH, FEAU • Summit Commander", skills: ["Venue Management", "Hardware Procurement", "Gala Logistics"], awards: "🏆 Gala & Summit Logistics 2026, 🏆 Master of Logistics 2026, 🏆 Best Event Coordinator 2025", experience: "4 years", bio: "Vivek orchestrates venue management, hardware procurement, and red-carpet logistics for FEA workshops and the Annual Awards Gala." },
        "Neha Karki": { contributions: ["Production House Partnerships: Forged media and talent collaborations with regional and national film banners.", "Public & Press Outreach: Amplified FEA's initiatives, awards, and member achievements across media channels."], role: "PR Head",
            moniker: "PRH, FEAU • Media Strategist", skills: ["Press Releases", "Studio Partnerships", "Media Strategy"], awards: "🏆 Public Relations Excellence 2026, 🏆 Top Media Strategist 2026, 🏆 PR Campaign of the Year 2025", experience: "3 years", bio: "Neha leads press releases, studio partnerships, and national media outreach for FEA Uttarakhand." },
        "Ankit Khanduri": { contributions: ["Theatrical Offline Narrative Assembly: Sculpted emotionally resonant feature cuts and dramatic scene transitions.", "Story Structure & Pacing Clinics: Led editorial workshops on narrative rhythm and tension building."], role: "Lead Narrative Editor",
            moniker: "LNE, FEAU • Narrative Flow Master", skills: ["Narrative Film Editing", "Offline Assembly", "Scene Pacing"], awards: "🏆 Feature Narrative Craft 2026, 🏆 Master of Narrative Flow 2026, 🏆 Assembly Editor of the Year 2025", experience: "4 years", bio: "Ankit shapes raw production takes into emotionally resonant offline narrative assemblies." },
        "Anurag Shukla": { contributions: ["High-Retention Theatrical Trailers & Teasers: Crafted three-act promotional trailers and dual-format 16:9 / 9:16 teaser cuts.", "Promotional Pacing Benchmarks: Set structural trailer guidelines for Uttarakhand film releases."], role: "Trailer Supervisor",
            moniker: "TS, FEAU • Trailer Architect", skills: ["Theatrical Trailers", "High-Retention Teasers", "Promotional Dynamics"], awards: "🏆 Theatrical Trailer Mastery 2026, 🏆 Best Trailer Cut 2026, 🏆 Teaser Architect Award 2025", experience: "4 years", bio: "Anurag crafts high-energy theatrical trailers and rhythmic promotional teasers." },
        "Meenakshi Bhatt": { contributions: ["Himalayan Documentary & Archival Restoration: Digitized, stabilized, and structured long-form non-fiction heritage films.", "Cultural Preservation Indexing: Cataloged regional archival reels with timecoded transcripts and metadata."], role: "Documentary Lead Editor",
            moniker: "DLE, FEAU • Doc Storyteller", skills: ["Long-Form Non-Fiction", "Archival Restoration", "Unscripted Structuring"], awards: "🏆 Non-Fiction Editing Honor 2026, 🏆 Documentary Storyteller 2026", experience: "4 years", bio: "Meenakshi shapes long-form documentary footage and archival Himalayan media into compelling non-fiction stories." },
        "Abhishek Yadav": { contributions: ["Online RAW Conform & Multiplex DCP Mastering: Executed frame-accurate XML/AAF roundtrips and zero-error DCP deliverables.", "VFX Plate Roundtrip Governance: Streamlined color-managed plate exchanges between editorial and compositing."], role: "Conform Supervisor",
            moniker: "CSUP, FEAU • Picture-Lock Conformist", skills: ["Online Conform", "DCP Mastering", "XML/EDL Roundtripping"], awards: "🏆 Online Conform Precision 2026, 🏆 Picture Lock Excellence 2026, 🏆 Technical Conform Master 2025", experience: "3 years", bio: "Abhishek handles online RAW conform, VFX plate handoffs, and theatrical DCP mastering." },
        "Saurabh Panwar": { contributions: ["Multi-Cam Live Concert & Event Syncing: Engineered timecode-locked multi-camera workflows for cultural festivals and live shows.", "Live Broadcast Editorial Turnarounds: Delivered rapid multi-angle highlights for regional broadcast."], role: "Multi-Cam Lead",
            moniker: "MCL, FEAU • Multi-Cam Sync Specialist", skills: ["Multi-Camera Syncing", "Live Concert Editing", "Timecode Routing"], awards: "🏆 Multi-Camera Sync Mastery 2026, 🏆 Multi-Cam Sync Specialist 2025", experience: "4 years", bio: "Saurabh leads multi-camera timecode syncing and live concert/event editorial workflows." },
        "Ritu Srivastava": { contributions: ["Zero-Artifact QC Audit Framework: Enforced broadcast/OTT compliance, lip-sync tolerance, and color-space verification.", "Festival Screener Certification: Cleared regional features for national film festival submissions."], role: "QC Supervisor",
            moniker: "QCS, FEAU • Zero-Artifact Guardian", skills: ["Broadcast Standards", "Sync Drift Auditing", "Codec Architecture"], awards: "🏆 Mastering QC Distinction 2026, 🏆 Zero-Artifact QC Lead 2026, 🏆 Pipeline Integrity Award 2025", experience: "4 years", bio: "Ritu enforces broadcast and OTT delivery compliance, color-space tagging, and frame-accurate QC audits." },
        "Rohan Mishra": { contributions: ["Photorealistic 2.5D Matte Painting: Crafted seamless Himalayan mountain-ridge and architectural set extensions in Photoshop and Nuke.", "Atmospheric Depth Matching: Standardized lens distortion and haze integration across matte plates."], role: "Lead Matte Painter",
            moniker: "LMP, FEAU • Photoreal Matte Painter", skills: ["Set Extensions", "Photorealism", "2.5D Projections"], awards: "🏆 Photoreal Matte Painting 2026, 🏆 Digital Landscape Award 2026, 🏆 Environment Art Master 2025", experience: "4 years", bio: "Rohan creates photorealistic matte paintings and 2.5D set extensions using Photoshop and Nuke." },
        "Simran Bisht": { contributions: ["FUI & Holographic Screen Interfaces: Designed diegetic HUDs, mobile screens, and futuristic UI graphics for cinema and web series.", "Interactive Data Visualization Graphics: Built clean on-screen motion interfaces tailored to narrative context."], role: "UI/UX Screen Designer",
            moniker: "FUI, FEAU • Diegetic Screen Designer", skills: ["Futuristic HUDs", "Holographic UI", "Data Visualization"], awards: "🏆 Diegetic Screen UI Craft 2026, 🏆 FUI Visionary 2026, 🏆 Sci-Fi Interface Design 2025", experience: "3 years", bio: "Simran designs futuristic HUDs, holographic screens, and Fictional User Interfaces (FUI) for cinema." },
        "Kunal Pandey": { contributions: ["Devanagari & Regional Script Calligraphy: Created bespoke Garhwali, Kumaoni, and Hindi theatrical title calligraphy.", "Regional Typography Stylebook: Authored FEA's display lettering standards for cinema and digital thumbnails."], role: "Cinematic Calligrapher",
            moniker: "CCAL, FEAU • Bespoke Title Calligrapher", skills: ["Custom Fonts", "Regional Scripts", "Title Aesthetics"], awards: "🏆 Bespoke Title Calligraphy 2026, 🏆 Best Custom Typography 2026", experience: "4 years", bio: "Kunal crafts bespoke cinematic calligraphy and regional script title treatments." },
        "Kavita Rautela": { contributions: ["Shot-Blocking Storyboards & Animatics: Translated complex action and VFX scenes into frame-by-frame visual blueprints.", "Pre-Production Director Alignment: Enabled cinematographers and VFX leads to lock framing before shoot day."], role: "Storyboard Illustrator",
            moniker: "SBI, FEAU • Shot-Blocking Illustrator", skills: ["Pre-production Sketches", "Shot Blocking", "Animatics"], awards: "🏆 Sequential Shot Illustration 2026, 🏆 Shot Blocking Master 2026, 🏆 Visual Blueprint Award 2025", experience: "4 years", bio: "Kavita translates scripts into detailed shot-blocking storyboards and pre-production animatics." },
        "Amit Rajput": { contributions: ["PBR 3D Texturing & LookDev: Built realistic surface materials and weathered textures in Substance Painter for CG assets.", "Material Consistency Standards: Unified shader and texture maps across collaborative 3D production pipelines."], role: "Texture Artist",
            moniker: "TA, FEAU • PBR Surface Artist", skills: ["3D Asset Texturing", "Material Generation", "PBR Workflows"], awards: "🏆 PBR Texturing Excellence 2026, 🏆 Best Surface Artist 2026", experience: "3 years", bio: "Amit builds physically based 3D textures and surface materials in Substance Painter." },
        "Mallika Arora": { contributions: ["Audio & Sound Directorate Launch: Unified regional foley artists, dialogue editors, BGM composers, and surround mixing engineers under FEA-SD.", "Broadcast Loudness Standards: Instituted LUFS and theatrical surround mastering benchmarks for Uttarakhand films."],
            role: "Audio & Sound Director",
            moniker: "ASD, FEAU • Sonic Architect",
            skills: ["Audio Mixing", "Foley Direction", "Dolby Atmos", "Sound Design"],
            awards: "🏆 Master Sound Direction 2026, 🏆 Sonic Architect of the Year 2026, 🏆 Best Sound Design 2025, 🏆 Audio Excellence 2024",
            experience: "3+ years",
            bio: "Mallika leads the Audio & Sound Directorate (FEA-SD), uniting independent musicians, foley artists, dialogue editors, and mixing engineers across Uttarakhand under cinema-calibrated loudness and surround standards."
        },
        "Raghavendra Joshi": { contributions: ["Theatrical Soundscape Architecture: Designed layered ambient beds, cinematic impacts, and signature SFX for regional features.", "Pro Tools SFX Libraries: Built curated Himalayan environmental sound packs for FEA-SD members."],
            role: "Lead Sound Designer",
            moniker: "LSD, FEAU • Soundscape Designer",
            skills: ["Pro Tools HD", "Cinematic SFX", "Ambience Layering"],
            awards: "🏆 Immersive Sound Design 2026, 🏆 Best Soundscape Architecture 2026",
            experience: "5 years",
            bio: "Raghavendra crafts bespoke theatrical soundscapes, atmospheric beds, and high-impact sonic transitions for Uttarakhand feature films and web originals."
        },
        "Devansh Nautiyal": { contributions: ["Organic Foley Staging & Acoustic Sync: Recorded frame-accurate footsteps, prop interactions, and natural mountain textures.", "Studio Foley Pit Standards: Elevated physical sonic realism across Uttarakhand post-production."],
            role: "Senior Foley Artist",
            moniker: "SFA, FEAU • Organic Foley Craftsman",
            skills: ["Organic Foley", "Prop Recording", "Acoustic Sync"],
            awards: "🏆 Organic Foley Artistry 2026, 🏆 Precision Foley Craft 2026",
            experience: "4 years",
            bio: "Devansh brings physical realism to screen performances through frame-accurate footsteps, cloth movement, and natural Himalayan environmental foley."
        },
        "Shreya Semwal": { contributions: ["Location Dialogue Restoration & ADR: Cleaned outdoor wind/noise artifacts using iZotope RX and integrated seamless ADR loops.", "Vocal Clarity Standards: Preserved natural actor performances recorded across challenging outdoor terrains."],
            role: "ADR Editor",
            moniker: "ADR, FEAU • Dialogue & ADR Restorer",
            skills: ["iZotope RX", "ADR Looping", "Dialogue Restoration"],
            awards: "🏆 Dialogue & ADR Restoration 2026, 🏆 Acoustic Hygiene Excellence 2026",
            experience: "4 years",
            bio: "Shreya specializes in location dialogue cleanup, noise isolation, and seamless ADR lip-sync integration for outdoor shoots across challenging mountain terrain."
        },
        "Manish Kandari": { contributions: ["5.1 / 7.1 Theatrical Surround Mixing: Balanced dialogue, foley, SFX, and scores to -24 LKFS broadcast and cinema standards.", "Final Stem Mastering: Delivered multiplex-ready and OTT-compliant final audio mixes."],
            role: "Surround Mixer",
            moniker: "SMX, FEAU • Theatrical Surround Mixer",
            skills: ["5.1 / 7.1 Surround", "Final Mixdown", "Dynamic Balancing"],
            awards: "🏆 5.1 / 7.1 Theatrical Mix 2026, 🏆 Theatrical Mix Master 2026",
            experience: "5 years",
            bio: "Manish balances dialogue, foley, SFX, and background scores into cohesive theatrical and OTT final mixes compliant with -24 LKFS broadcast standards."
        },
        "Aarav Uniyal": { contributions: ["Original Theatrical Background Scores: Composed orchestral and Garhwali-Kumaoni folk-hybrid scores for regional films.", "Independent Composer Onboarding: Helped unite regional music producers under FEA-SD."],
            role: "BGM Composer",
            moniker: "BGM, FEAU • Original Score Composer",
            skills: ["Orchestral Scoring", "Folk-Hybrid BGM", "Logic Pro"],
            awards: "🏆 Cinematic Score Composition 2026, 🏆 Best Original Background Score 2026",
            experience: "4 years",
            bio: "Aarav composes emotionally resonant film scores blending modern orchestral arrangements with authentic Garhwali and Kumaoni acoustic instrumentation."
        },
        "Kanika Bahuguna": { contributions: ["Broadcast & OTT Loudness Mastering: Verified integrated LUFS, true-peak limits, and stem integrity for digital releases.", "Streaming Audio Compliance: Eliminated loudness rejection issues across YouTube cinema and OTT platforms."],
            role: "Audio Mastering Engineer",
            moniker: "AME, FEAU • Broadcast Mastering Engineer",
            skills: ["LUFS Compliance", "Stem Mastering", "Streaming Specs"],
            awards: "🏆 Loudness & Mastering Honor 2026, 🏆 Broadcast Mastering Seal 2026",
            experience: "4 years",
            bio: "Kanika executes final loudness mastering and stem verification for theatrical DCPs, YouTube cinema releases, and national OTT platforms."
        },
        "Siddharth Gairola": { contributions: ["Dolby Atmos & 3D Spatial Audio Mixing: Engineered object-based surround mixes and binaural headphone fold-downs.", "Next-Gen Spatial Workflows: Introduced immersive audio positioning to Uttarakhand studios."],
            role: "Dolby Atmos Specialist",
            moniker: "ATMOS, FEAU • Spatial Atmos Pioneer",
            skills: ["Dolby Atmos", "3D Object Panning", "Binaural Mix"],
            awards: "🏆 Atmos Spatial Mixing 2026, 🏆 Spatial Audio Pioneer 2026",
            experience: "4 years",
            bio: "Siddharth builds immersive 3D spatial audio environments and Dolby Atmos object mixes for next-generation theatrical and headphone listening."
        },
        "Yashika Dobhal": { contributions: ["Multi-Track Location Sound & Timecode Sync: Captured clean production dialogue and jammed timecode on set for zero-drift edits.", "Field Recording Protocols: Standardized on-set mic placement and sound report logs."],
            role: "Location Sound Lead",
            moniker: "LSL, FEAU • Location Sound Lead",
            skills: ["Boom Operation", "Timecode Sync", "Field Recording"],
            awards: "🏆 Production Sound Capture 2026, 🏆 Best Location Sound Capture 2026",
            experience: "3 years",
            bio: "Yashika captures clean production dialogue and multi-track timecode audio on set, ensuring zero sync drift during offline editorial handoffs."
        },
        "Sunita Dandriyal": { contributions: ["VFX & CGI Wing Architecture: Established standardized Nuke compositing, 3D matchmove, and AI visual workflow protocols across Uttarakhand.", "Regional VFX Mentorship: Trained emerging compositors and rotoscoping artists for theatrical and OTT deliverables."],
            role: "VFX Director",
            moniker: "VFXD, FEAU • Visual Alchemy Chief",
            skills: ["Nuke", "VFX Supervision", "Compositing", "Pipeline Architecture"],
            awards: "🏆 Apex VFX Supervision 2026, 🏆 VFX Directorate Pioneer 2026, 🏆 Best Visual Effects 2025, 🏆 VFX Pioneer 2024",
            experience: "3+ years",
            bio: "Sunita spearheads the VFX, CGI & Motion Directorate (FEA-VX), establishing standardized node-based compositing, 3D integration, and AI visual workflow benchmarks across Uttarakhand."
        },
        "Prashant": { contributions: ["Theatrical Opening Title Animation: Directed high-impact 2D/3D title sequences and kinetic motion packages under FEA-VX.", "Keyframe Choreography Standards: Mentored motion artists on smooth graph-editor easing and visual rhythm."],
            role: "Lead Motion Animator",
            moniker: "LMA, FEAU • Kinetic Motion Director",
            skills: ["After Effects", "Title Sequences", "Kinetic Typography", "Keyframing"],
            awards: "🏆 Kinetic Motion Direction 2026, 🏆 Best Title Sequence 2026, 🏆 Best Keyframing 2025, 🏆 Smooth Transitions 2024",
            experience: "5+ years",
            bio: "Prashant leads theatrical opening title animation, dynamic motion packages, and fluid keyframe choreography within the VFX & Motion Directorate."
        },
        "Arjun Bisht": { contributions: ["3D CGI Asset & Environment Production: Built photorealistic 3D models, volumetric scenes, and CGI shots in Blender and Unreal.", "CGI Pipeline Mentorship: Trained regional artists in 3D scene optimization and rendering."],
            role: "Lead 3D Generalist",
            moniker: "L3DG, FEAU • 3D World Architect",
            skills: ["Blender", "Cinema 4D", "Unreal Engine", "3D Modeling"],
            awards: "🏆 3D Generalist Distinction 2026, 🏆 3D CGI Master 2026, 🏆 3D Innovator 2025, 🏆 Motion Excellence 2024",
            experience: "5+ years",
            bio: "Arjun creates photorealistic 3D assets, volumetric environments, and CGI sequences for regional features, teasers, and broadcast campaigns."
        },
        "Keshav Rawat": { contributions: ["Sub-Pixel 3D Camera Matchmove: Solved complex handheld camera tracks and planar inserts in SynthEyes and Mocha Pro.", "VFX Tracking Precision: Enabled seamless 3D CGI and set-extension locking on live-action plates."],
            role: "Camera Matchmove Lead",
            moniker: "MM, FEAU • 3D Camera Matchmover",
            skills: ["3D Camera Matchmove", "Planar Tracking", "SynthEyes & Mocha"],
            awards: "🏆 3D Camera Tracking Craft 2026, 🏆 Precision Matchmove Award 2026, 🏆 VFX Tracking Lead 2025",
            experience: "4 years",
            bio: "Keshav solves complex handheld camera trajectories, object tracking, and planar surface inserts with sub-pixel accuracy for seamless CGI compositing."
        },
        "Vikrant Rawat": { contributions: ["Senior Nuke Node Compositing: Integrated multi-pass CG renders, chroma-key plates, and atmospheric depth into final shots.", "Compositing Quality Benchmarks: Standardized ACES color-managed Nuke scripts across FEA-VX."],
            role: "Senior Nuke Compositor",
            moniker: "SNC, FEAU • Feature Nuke Finisher",
            skills: ["NukeX", "Deep Compositing", "Green Screen Keying"],
            awards: "🏆 Feature Nuke Finishing 2026, 🏆 Seamless Compositing Honor 2026",
            experience: "5 years",
            bio: "Vikrant integrates multi-pass CGI renders, atmospheric set extensions, and complex chroma-key plates into photorealistic final film shots."
        },
        "Tanya Bisht": { contributions: ["Frame-Accurate Rotoscoping & Wire Removal: Led Silhouette roto mattes, rig clean-ups, and invisible clean-plate reconstruction.", "Clean-Plate Prep Workflows: Delivered hair-detail mattes for complex compositing shots."],
            role: "Rotoscoping Lead",
            moniker: "ROTO, FEAU • Sub-Pixel Roto Lead",
            skills: ["Silhouette Roto", "Wire Removal", "Paint & Prep"],
            awards: "🏆 Sub-Pixel Roto Precision 2026, 🏆 Invisible Clean-Plate Award 2026",
            experience: "4 years",
            bio: "Tanya leads frame-accurate rotoscoping, rig and wire removal, and invisible clean-plate reconstruction for high-stakes VFX sequences."
        },
        "Harshita Negi": { contributions: ["Ethical AI Visual & ComfyUI Workflows: Integrated neural upscaling, AI pre-viz, and assisted roto into modern VFX pipelines.", "AI Tool Benchmarking: Trained FEA-VX members on responsible generative visual tools."],
            role: "AI VFX Specialist",
            moniker: "AIVFX, FEAU • Neural VFX Innovator",
            skills: ["Generative VFX", "AI Upscaling", "ComfyUI Pipelines"],
            awards: "🏆 Neural VFX Workflow Honor 2026, 🏆 AI Visual Innovation Seal 2026",
            experience: "3 years",
            bio: "Harshita integrates ethical generative AI pre-visualization, neural upscaling, and automated rotoscoping tools into Uttarakhand's modern VFX pipelines."
        },
        "Nitin Bhatt": { contributions: ["Procedural Houdini FX Simulations: Created realistic mountain mist, snow, fire, and particle simulations for cinema.", "Dynamic FX Caching: Optimized VDB simulation pipelines for studio workstations."],
            role: "Houdini FX Artist",
            moniker: "FXS, FEAU • Pyro & Fluid Simulator",
            skills: ["Houdini FX", "Pyro & Smoke", "Particle Simulations"],
            awards: "🏆 Pyro & Fluid Simulation 2026, 🏆 Best FX Simulation 2026",
            experience: "4 years",
            bio: "Nitin builds procedural fire, mist, snow, and destruction simulations in Houdini tailored for Himalayan cinematic storytelling."
        },
        "Saurav Joshi": { contributions: ["HDRI CG Lighting & ACES LookDev: Matched on-set HDRI lighting probes with 3D renders for photorealistic integration.", "Render Pass Optimization: Streamlined multi-AOV lighting deliverables for Nuke compositors."],
            role: "CG Lighting Lead",
            moniker: "CGL, FEAU • Photoreal CG Lighter",
            skills: ["HDRI Lighting", "ACES LookDev", "Render Optimization"],
            awards: "🏆 Cinematic CG Lighting 2026, 🏆 Photorealistic CG Lighting 2026",
            experience: "4 years",
            bio: "Saurav matches on-set HDRI lighting environments with 3D CGI renders so digital elements blend naturally into live-action footage."
        },
        "Devansh Bhatt": { contributions: ["Top-3 Editing Pillars Architecture: United Narrative Cut & Pacing, Color Grading & DI Finishing, and Sound & Motion Integration under FEA-EC.", "Finishing Pipeline Discipline: Standardized cut-to-grade and final delivery handoffs for regional productions."], role: "Editing Craft Director",
            moniker: "ECD, FEAU • Editorial Standards Chief", skills: ["Narrative Pacing", "DI Color Finishing", "Post Finishing"], awards: "🏆 Editorial Standards Honor 2026, 🏆 Editing Craft Leadership 2026", experience: "5 years", bio: "Devansh leads the Editing Craft & Finishing Directorate (FEA-EC), aligning narrative cutting, color grading, and sound/motion finishing across all 10 posts." },
        "Kavya Rawat": { contributions: ["Narrative Cut & Pacing: Sculpted emotional arc, scene rhythm, and dramatic tension across feature and short timelines.", "Rough-to-Fine Cut Precision: Refined pacing beats so every cut serves story momentum."], role: "Narrative Pacing Editor",
            moniker: "NPE, FEAU • Dramatic Pacing Specialist", skills: ["Narrative Cut", "Scene Pacing", "Story Structure"], awards: "🏆 Dramatic Pacing Mastery 2026, 🏆 Narrative Rhythm Honor 2026", experience: "5 years", bio: "Kavya oversees narrative cut and pacing, shaping raw footage into emotionally cohesive story progression." },
        "Siddharth Joshi": { contributions: ["Story & Rhythm Assembly: Built tight scene assemblies and dialogue/action tempo across multi-reel edits.", "Cut Continuity: Maintained clean dramatic beats from assembly through picture lock."], role: "Rhythm Assembly Editor",
            moniker: "RAE, FEAU • Montage Rhythm Cutter", skills: ["Story Assembly", "Rhythm Editing", "Cut Continuity"], awards: "🏆 Montage Rhythm Excellence 2026, 🏆 Assembly Craft 2026", experience: "4+ years", bio: "Siddharth focuses on story assembly and editorial rhythm, establishing clean pacing before color and sound finishing." },
        "Megha Bisht": { contributions: ["Color Grading & DI Finishing: Crafted cinema-grade tonal palettes, skin-tone balance, and mood consistency in DI.", "Finishing Look Control: Delivered calibrated visual looks across theatrical and digital masters."], role: "Lead DI Colorist",
            moniker: "LDI, FEAU • Feature DI Finisher", skills: ["DI Color Grading", "Tonal Balance", "DaVinci Resolve"], awards: "🏆 Feature DI Grading Honor 2026, 🏆 DI Finishing Excellence 2026", experience: "5 years", bio: "Megha leads color grading and DI finishing, shaping mood, contrast, and visual consistency across final frames." },
        "Rohan Kandpal": { contributions: ["HDR / SDR LookDev: Built camera-matched look profiles and highlight/shadow roll-off across HDR and SDR deliverables.", "Finishing Consistency: Ensured unified color response across sequences and camera sources."], role: "HDR LookDev Colorist",
            moniker: "HDR, FEAU • HDR Look Engineer", skills: ["LookDev", "HDR / SDR Grading", "Color Finishing"], awards: "🏆 HDR Palette Engineering 2026, 🏆 LookDev Precision 2026", experience: "4 years", bio: "Rohan handles look development and HDR/SDR color finishing so visual tone stays faithful across screens." },
        "Aarohi Negi": { contributions: ["Sound Sync & Mix Integration: Aligned dialogue sync, SFX stems, and music levels with picture cuts before final export.", "Sonic Clarity Check: Prevented phase, sync, or level jumps during timeline finishing."], role: "Sound Sync Lead",
            moniker: "SSL, FEAU • Audio-Cut Synchronizer", skills: ["Audio Sync", "Stem Integration", "Mix Finishing"], awards: "🏆 Precision Audio-Video Sync 2026, 🏆 Audio-Cut Integration 2026", experience: "4+ years", bio: "Aarohi coordinates sound sync and mix stem integration so audio and picture lock together cleanly." },
        "Harshvardhan Pant": { contributions: ["Motion Titles & Kinetic Typography: Designed clean title cards, lower-thirds, and motion accents integrated with edit pacing.", "Title Finishing: Kept motion graphics crisp and readable over graded picture."], role: "Kinetic Type Lead",
            moniker: "KTL, FEAU • Kinetic Type Choreographer", skills: ["Motion Titles", "Kinetic Typography", "Title Finishing"], awards: "🏆 Kinetic Title Choreography 2026, 🏆 Title & Motion Craft 2026", experience: "4 years", bio: "Harshvardhan leads motion titles and typography integration within the Editing Craft & Finishing Directorate." },
        "Ishita Chauhan": { contributions: ["Cut-to-Color Conform: Executed accurate EDL/XML roundtrips and frame-accurate conform between edit and grade.", "Version Tracking: Kept reel timings and shot counts synchronized across finishing stages."], role: "XML Conform Specialist",
            moniker: "XML, FEAU • EDL/XML Conformist", skills: ["Conform & XML", "Timeline Sync", "Post Finishing"], awards: "🏆 EDL/XML Conform Craft 2026, 🏆 Conform Accuracy 2026", experience: "4 years", bio: "Ishita manages cut-to-color conform and timeline roundtrips so editorial changes transfer without frame drift." },
        "Prateek Uniyal": { contributions: ["Trailer, Teaser & Promo Cuts: Built punchy hook structures, pacing builds, and sound/title hits for promo releases.", "Promotional Finishing: Tuned high-impact cutdowns tailored for audience retention."], role: "Promo Cut Specialist",
            moniker: "PCS, FEAU • High-Impact Promo Cutter", skills: ["Trailer Cuts", "Promo Pacing", "Hook Structure"], awards: "🏆 High-Impact Promo Editing 2026, 🏆 Promo Cut Craft 2026", experience: "4 years", bio: "Prateek crafts trailers, teasers, and promo cutdowns focused on pacing, hooks, and finish polish." },
        "Tanvi Dobhal": { contributions: ["Master QC & Delivery: Checked frame rates, loudness, resolution, and export integrity prior to final release.", "Delivery Standards: Maintained clean master checklists across finishing deliverables."], role: "QC Delivery Engineer",
            moniker: "QCE, FEAU • DCP & OTT Delivery Engineer", skills: ["Master QC", "Export Delivery", "Finishing Standards"], awards: "🏆 DCP & OTT Delivery QC 2026, 🏆 Delivery Quality 2026", experience: "3+ years", bio: "Tanvi oversees master quality checks and final export delivery for the Editing Craft & Finishing Directorate." },
        "Ritika Nautiyal": { contributions: ["Top-3 Graphic Pillars Architecture: United Key Art & Poster Design, Typography & Brand Identity, and Layout & Visual Composition under FEA-GC.", "Visual System Standards: Established cohesive poster, title, and layout guidelines across regional releases."], role: "Graphic Craft Director",
            moniker: "GCD, FEAU • Visual Heritage Chief", skills: ["Key Art Direction", "Brand Systems", "Visual Composition"], awards: "🏆 Visual Heritage Direction 2026, 🏆 Graphic Craft Leadership 2026", experience: "5 years", bio: "Ritika leads the Graphic Craft & Visual Identity Directorate (FEA-GC), guiding key art, typography, and layout standards across all 10 posts." },
        "Aryan Semwal": { contributions: ["Key Art & Theatrical Posters: Designed flagship theatrical one-sheets, teaser posters, and digital key art.", "Visual Hook Composition: Crafted iconic focal hierarchy for film and web releases."], role: "Key Art Lead",
            moniker: "KAL, FEAU • Theatrical Key-Art Lead", skills: ["Key Art", "Theatrical Posters", "Visual Storytelling"], awards: "🏆 Theatrical Key-Art Craft 2026, 🏆 Key Art Excellence 2026", experience: "5 years", bio: "Aryan leads theatrical poster and key art creation, translating story themes into high-impact visual hooks." },
        "Nandini Pant": { contributions: ["Campaign & Cover Art: Produced cohesive promotional rollouts, album covers, and digital banners.", "Multi-Format Adaptation: Maintained visual consistency across vertical and widescreen formats."], role: "Campaign Art Designer",
            moniker: "CAD, FEAU • Integrated Campaign Artist", skills: ["Campaign Design", "Cover Art", "Digital Key Art"], awards: "🏆 Integrated Campaign Design 2026, 🏆 Campaign Visuals 2026", experience: "4+ years", bio: "Nandini designs multi-platform campaign graphics and cover art under the Graphic Craft & Visual Identity Directorate." },
        "Karan Bisht": { contributions: ["Typography & Custom Lettering: Crafted bespoke Hindi, Garhwali, Kumaoni, and English title logotypes.", "Type Hierarchy: Defined expressive display typography for theatrical and digital titles."], role: "Lead Typography Artist",
            moniker: "LTA, FEAU • Display Type Master", skills: ["Custom Typography", "Title Lettering", "Script Styling"], awards: "🏆 Display Typography Mastery 2026, 🏆 Typography Craft 2026", experience: "5 years", bio: "Karan leads typography and custom lettering, creating distinctive title marks and regional script treatments." },
        "Shruti Kandari": { contributions: ["Brand Identity & Visual Systems: Built unified logos, color palettes, and style guides for studios and productions.", "Identity Governance: Ensured consistent visual language across print and digital touchpoints."], role: "Brand Identity Architect",
            moniker: "BIA, FEAU • Brand Systems Architect", skills: ["Brand Identity", "Design Systems", "Color & Type Rules"], awards: "🏆 Guild Brand Systems Honor 2026, 🏆 Visual Identity Honor 2026", experience: "4 years", bio: "Shruti architects brand identities and visual design systems across FEA-GC." },
        "Manan Joshi": { contributions: ["Editorial Layout & Grid Systems: Structured clean multi-page lookbooks, pitch decks, and festival brochures.", "Balanced Grid Precision: Applied Swiss-grid spacing and alignment across visual publications."], role: "Editorial Layout Lead",
            moniker: "ELL, FEAU • Spread Layout Architect", skills: ["Editorial Layout", "Grid Systems", "Lookbook Design"], awards: "🏆 Editorial Spread Architecture 2026, 🏆 Layout Precision 2026", experience: "4 years", bio: "Manan oversees editorial layouts and grid architecture for lookbooks, decks, and print collateral." },
        "Pallavi Rawat": { contributions: ["Digital Illustration & Concept Art: Created custom vector and painted illustrations for posters and title sequences.", "Visual Storytelling Art: Developed bespoke character and scenic artwork."], role: "Digital Illustration Lead",
            moniker: "DIL, FEAU • Digital Illustration Lead", skills: ["Digital Illustration", "Vector Art", "Concept Visuals"], awards: "🏆 Concept Illustration Honor 2026, 🏆 Illustration Craft 2026", experience: "4 years", bio: "Pallavi leads custom digital illustration and visual concept artwork within FEA-GC." },
        "Yashvardhan Negi": { contributions: ["Visual Composition & Photo-Manipulation: Blended multi-layer composites, lighting grades, and atmospheric depth for key art.", "Retouching Polish: Delivered clean high-resolution composite artwork."], role: "Photo Composition Artist",
            moniker: "PCA, FEAU • Retouch & Composite Artist", skills: ["Photo-Manipulation", "Composite Key Art", "Lighting & Color"], awards: "🏆 High-End Photo Retouching 2026, 🏆 Visual Composition 2026", experience: "4 years", bio: "Yashvardhan specializes in multi-layer visual composition and photo-manipulation for key art and posters." },
        "Ankita Bahuguna": { contributions: ["Packaging, Print & Pre-Press: Prepared CMYK print-ready files, bleed margins, and physical collateral specs.", "Print Quality Assurance: Ensured color accuracy across physical banners, cards, and sleeves."], role: "Pre-Press Specialist",
            moniker: "PPS, FEAU • Pre-Press Color Specialist", skills: ["Print & Pre-Press", "CMYK Color", "Packaging Layout"], awards: "🏆 Print Color Calibration 2026, 🏆 Print Craft 2026", experience: "4 years", bio: "Ankita manages packaging, print layout, and pre-press readiness for FEA-GC deliverables." },
        "Dhruv Gairola": { contributions: ["Motion Graphic & Title Card Styling: Translated static key art and typography into animated title cards.", "Visual Continuity: Kept animated graphic stings aligned with poster brand identity."], role: "Title Card Stylist",
            moniker: "TCS, FEAU • End-Credit Title Stylist", skills: ["Title Card Styling", "Brand Motion", "Graphic Animation"], awards: "🏆 End-Credit Title Styling 2026, 🏆 Graphic Motion 2026", experience: "3+ years", bio: "Dhruv bridges static graphic design and animated title cards within FEA-GC." }
    };
    window.FEA_MEMBER_PROFILES = memberProfiles;

    const profileModal = document.getElementById('profile-modal');

    function openProfileForMember(memberName, sectionId = "") {
        if (!profileModal) return;
        const cleanName = String(memberName || "").trim();
        const data = memberProfiles[cleanName];
        if (!data) return;

        const record = findMemberRecord(cleanName, sectionId);
        const memberId = record ? record.id : "FEA-MEMBER";
        const displayRole = (record && record.role) || data.role;

        const idEl = document.getElementById('profile-modal-id');
        if (idEl) {
            idEl.style.display = 'inline-block';
            idEl.innerText = memberId;
        }

        const verBadge = document.getElementById('profile-modal-verified-badge');
        if (verBadge) {
            verBadge.style.display = 'inline-block';
            verBadge.innerText = record?.preVerified2027 ? '✓ Verified Upto 2027 (New Wing)' : '✓ Verified Upto 2027';
        }

        document.getElementById('profile-modal-name').innerText = cleanName;
        document.getElementById('profile-modal-role').innerText = displayRole;
        const monikerWrap = document.getElementById('profile-modal-moniker-wrap');
        const monikerEl = document.getElementById('profile-modal-moniker');
        if (monikerWrap && monikerEl) {
            if (data.moniker) {
                monikerEl.innerText = `✦ ${data.moniker}`;
                monikerWrap.style.display = 'block';
            } else {
                monikerWrap.style.display = 'none';
            }
        }
        document.getElementById('profile-modal-bio').innerText = data.bio;

        const expElement = document.getElementById('profile-modal-exp-val');
        if (expElement) {
            expElement.innerText = data.experience ? String(data.experience).replace(/[^0-9.]/g, '') + '+' : "N/A";
        }

        const EC_COUNCIL_SET = new Set([
            "Shivani Joshi", "Sarvesh Kushwaha", "Narendra Negi", "Ronish",
            "Sneha Rana", "Priya Rawat", "Devansh Bhatt", "Sarthak",
            "Arjun Bisht", "Prashant", "Aryan", "Ritika Nautiyal"
        ]);
        const cleanMemberName = String(memberName || "").trim();
        let status = "Pro";
        if (EC_COUNCIL_SET.has(cleanMemberName)) {
            status = "Council";
        } else {
            const regMatch = (typeof FEA_MEMBER_REGISTRY !== "undefined" && Array.isArray(FEA_MEMBER_REGISTRY))
                ? FEA_MEMBER_REGISTRY.find(m => m.name.toLowerCase() === cleanMemberName.toLowerCase())
                : null;
            const dirRaw = String((regMatch && regMatch.directorate) || "").toLowerCase();
            const roleString = String(data.role || (regMatch && regMatch.role) || "").toLowerCase();
            const expNum = parseFloat(String(data.experience || (regMatch && regMatch.exp) || "0").replace(/[^0-9.]/g, "")) || 0;

            let dirTag = "Guild";
            if (dirRaw.includes("core committee")) dirTag = "Core";
            else if (dirRaw.includes("editorial") || dirRaw.includes("editing")) dirTag = "Edit";
            else if (dirRaw.includes("audio") || dirRaw.includes("sound")) dirTag = "Audio";
            else if (dirRaw.includes("cinematics")) dirTag = "Cinema";
            else if (dirRaw.includes("vfx")) dirTag = "VFX";
            else if (dirRaw.includes("cgi")) dirTag = "CGI";
            else if (dirRaw.includes("motion")) dirTag = "Motion";
            else if (dirRaw.includes("gfx")) dirTag = "GFX";
            else if (dirRaw.includes("creative") || dirRaw.includes("graphic")) dirTag = "Design";

            if (dirTag === "Core") {
                if (expNum >= 5 || roleString.includes("president") || roleString.includes("director") || roleString.includes("secretary")) status = "Core Exec";
                else if (expNum >= 4) status = "Core Lead";
                else status = "Core Member";
            } else {
                if (expNum >= 5 || roleString.includes("director") || roleString.includes("chief") || roleString.includes("supervisor")) status = `Senior ${dirTag}`;
                else if (expNum >= 4 || roleString.includes("lead")) status = `${dirTag} Pro`;
                else if (expNum >= 3) status = `${dirTag} Craft`;
                else status = `${dirTag} Assoc.`;
            }
        }
        const statusTarget = document.getElementById('profile-modal-status');
        if (statusTarget) statusTarget.innerText = status;

        const skillsContainer = document.getElementById('profile-modal-skills');
        if (skillsContainer) {
            skillsContainer.innerHTML = '';
            (data.skills || []).forEach(skill => {
                skillsContainer.innerHTML += `<span style="background: rgba(234, 179, 8, 0.1); border: 1px solid rgba(234, 179, 8, 0.2); color: var(--accent-gold); padding: 6px 14px; border-radius: 20px; font-size: 0.75rem; font-weight: bold; letter-spacing: 1px;">${String(skill).trim()}</span>`;
            });
        }

        const contribWrap = document.getElementById('profile-modal-contrib-wrap');
        const contribBox = document.getElementById('profile-modal-contributions');
        if (contribWrap && contribBox) {
            if (Array.isArray(data.contributions) && data.contributions.length > 0) {
                contribBox.innerHTML = data.contributions.map(text => {
                    const [title, ...rest] = String(text).split(':');
                    return `<p style="color: var(--text-muted); font-size: 0.85rem; line-height: 1.5; margin: 0;">• <strong style="color: #fff;">${title}:</strong>${rest.join(':')}</li>`;
                }).join('');
                contribWrap.style.display = 'block';
            } else {
                contribWrap.style.display = 'none';
                contribBox.innerHTML = '';
            }
        }

        const awardsContainer = document.getElementById('profile-modal-awards');
        if (awardsContainer) {
            awardsContainer.innerHTML = '';
            if (data.awards) {
                String(data.awards).split(',').forEach(award => {
                    const text = award.replace(/🏆/g, '').trim();
                    if (text) {
                        awardsContainer.innerHTML += `
                        <div style="display: flex; align-items: center; gap: 10px; background: rgba(212, 175, 55, 0.08); border: 1px solid rgba(212, 175, 55, 0.25); padding: 6px 12px; border-radius: 8px;">
                            <span style="font-size: 1rem;">🏆</span>
                            <span style="color: #f8fafc; font-size: 0.82rem; font-weight: 600;">${text}</span>
                        </div>`;
                    }
                });
            }
        }

        profileModal.style.display = 'flex';
        profileModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    document.addEventListener('click', (e) => {
        const card = e.target.closest('.profile-trigger');
        if (!card) return;
        e.preventDefault();
        const memberName = card.getAttribute('data-member') || card.querySelector('p')?.innerText;
        const sectionId = card.closest('section')?.id || '';
        openProfileForMember(memberName, sectionId);
    });

    document.getElementById('close-profile-modal')?.addEventListener('click', () => {
        if (!profileModal) return;
        profileModal.classList.remove('active');
        profileModal.style.display = 'none';
        document.body.style.overflow = 'auto';
    });
    profileModal?.addEventListener('click', (e) => {
        if (e.target === profileModal) {
            profileModal.classList.remove('active');
            profileModal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && profileModal) {
            profileModal.classList.remove('active');
            profileModal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });


    // --- EXECUTIVE COUNCIL (board.html) CARD POST HANDLER ---
    const EXECUTIVE_COUNCIL_POSTS = {
        "Shivani Joshi": { councilRole: "Chairperson (Executive Council)", councilId: "FEA-GD5786" },
        "Sarvesh Kushwaha": { councilRole: "Vice Chairperson (Executive Council)", councilId: "FEA-ED2322" },
        "Narendra Negi": { councilRole: "Director of Founding & Policy (Executive Council)", councilId: "FEA-CC2951" },
        "Ronish": { councilRole: "Director of Operations (Executive Council)", councilId: "FEA-CC6234" },
        "Sneha Rana": { councilRole: "Director of Outreach & Programs (Executive Council)", councilId: "FEA-GD3190" },
        "Priya Rawat": { councilRole: "Director of Legal & Rights Governance (Executive Council)", councilId: "FEA-CC9042" },
        "Devansh Bhatt": { councilRole: "Council Director of Standards (Executive Council)", councilId: "FEA-EC7101" },
        "Sarthak": { councilRole: "Council Director of Vision (Executive Council)", councilId: "FEA-CN7166" },
        "Arjun Bisht": { councilRole: "Council Director of Innovation (Executive Council)", councilId: "FEA-CG6062" },
        "Prashant": { councilRole: "Council Director of Programs (Executive Council)", councilId: "FEA-MT5712" },
        "Aryan": { councilRole: "Council Director of Quality (Executive Council)", councilId: "FEA-FX9414" },
        "Ritika Nautiyal": { councilRole: "Council Director of Heritage (Executive Council)", councilId: "FEA-GC8847" },
        "Sunita Dandriyal": { councilRole: "Council Director of Compliance (Executive Council)", councilId: "FEA-EC2027" },
        "Mallika Arora": { councilRole: "Council Director of Ethics (Executive Council)", councilId: "FEA-EC2027" },
        "Sumit": { councilRole: "Council Secretary (Executive Council)", councilId: "FEA-CC1022" },
        "Hemchand Pandey": { councilRole: "Council Director of Chapters (Executive Council)", councilId: "FEA-EC2027" },
        "Rohit Chauhan": { councilRole: "Council Director of Registry (Executive Council)", councilId: "FEA-EC2027" },
        "Vivek Singh": { councilRole: "Council Director of Events (Executive Council)", councilId: "FEA-EC2027" },
        "Neha Karki": { councilRole: "Council Director of PR (Executive Council)", councilId: "FEA-EC2027" },
    };

    document.addEventListener('click', (e) => {
        const card = e.target.closest('.profile-trigger');
        if (!card) return;

        const isCouncilPage =
            Boolean(card.closest('#board-list')) ||
            Boolean(card.closest('#council-list')) ||
            card.classList.contains('board-card') ||
            card.classList.contains('council-card') ||
            window.location.pathname.toLowerCase().includes('board') ||
            window.location.pathname.toLowerCase().includes('council');

        if (!isCouncilPage) return;

        const mName = String(card.getAttribute('data-member') || card.querySelector('p')?.innerText || '').trim();
        if (!mName) return;

        const councilEntry = EXECUTIVE_COUNCIL_POSTS[mName];
        const cardRoleText = String(card.getAttribute('data-board-role') || card.getAttribute('data-council-role') || card.querySelector('h3')?.innerText || '').trim();
        const prof = (window.FEA_MEMBER_PROFILES && window.FEA_MEMBER_PROFILES[mName]) || {};
        const regRec = Array.isArray(window.FEA_MEMBER_REGISTRY)
            ? window.FEA_MEMBER_REGISTRY.find(r => r.name === mName)
            : null;

        const councilRole =
            (councilEntry && councilEntry.councilRole) ||
            (cardRoleText && cardRoleText.toLowerCase().includes('council') ? cardRoleText : (cardRoleText ? `${cardRoleText} (Executive Council)` : (prof.role || 'Executive Council Member')));

        const councilId =
            (councilEntry && councilEntry.councilId) ||
            (regRec && regRec.id) ||
            'FEA-EC2027';

        setTimeout(() => {
            const modal = document.getElementById('profile-modal');
            if (!modal) return;

            const idEl = document.getElementById('profile-modal-id');
            const roleEl = document.getElementById('profile-modal-role');
            const nameEl = document.getElementById('profile-modal-name');
            const statusEl = document.getElementById('profile-modal-status');

            if (idEl) {
                idEl.style.display = 'inline-block';
                idEl.innerText = councilId;
            }
            if (nameEl) nameEl.innerText = mName;
            if (roleEl) roleEl.innerText = councilRole;
            if (statusEl) statusEl.innerText = 'Council';
            const monikerWrap = document.getElementById('profile-modal-moniker-wrap');
            const monikerEl = document.getElementById('profile-modal-moniker');
            const mData = memberProfiles[mName];
            if (monikerWrap && monikerEl && mData && mData.moniker) {
                monikerEl.innerText = `✦ ${mData.moniker}`;
                monikerWrap.style.display = 'block';
            }

            modal.style.display = 'flex';
            modal.classList.add('active');
            document.body.style.overflow = 'hidden';
        }, 0);
    }, true);


    function getInitials(name) {
        return String(name || '').trim().split(/\s+/).map(w => w[0]).join('').slice(0, 2).toUpperCase();
    }

    const HOME_ONLY_ROLES = {
        "Sarvesh Kushwaha": "Executive Director",
        "Shivani Joshi": "Creative Director"
    };
    function getHomeCardRole(name, fallback) {
        if (HOME_ONLY_ROLES[name]) return HOME_ONLY_ROLES[name];
        const r = String(memberProfiles[name]?.role || fallback || "").replace(/\s*\(Executive Council\)\s*/gi, "").trim();
        return r || fallback;
    }
    document.querySelectorAll('.card.profile-trigger:not(.spotlight-card)').forEach(card => {
        const roleEl = card.querySelector('h3');
        const nameEl = card.querySelector('p');
        if (roleEl && nameEl && !card.querySelector('.card-identity')) {
            const nameText = nameEl.innerText.trim();
            const roleText = getHomeCardRole(nameText, roleEl.innerText.trim());
            const sectionId = card.closest('section')?.id || '';
            const memberId = findMemberId(nameText, sectionId);
            card.innerHTML = `
                <div class="card-identity">
                    <div class="nominee-avatar">${getInitials(nameText)}</div>
                    <div>
                        <h3>${roleText}</h3>
                        <p>${nameText}</p>
                    </div>
                </div>
                <div class="card-footer-cta">
                    
                    <span>View Dossier ↗</span>
                </div>
            `;
        }
    });
});
