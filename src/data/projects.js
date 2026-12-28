const basePath = import.meta.env.BASE_URL

export const projects = [
  {
    slug: "mcmaster-chem-e-car",
    title: "McMaster Chem-E-Car",
    category: "clubs and teams",
    description:
      "Designed and tested a hydrogen fuel-cell car with a turbidity-based stopping system and rack-and-pinion steering.",
    image: `${basePath}projects/chem-e-car/Chem-E-Car.jpg`,
    tags: ["ChemEng", "Club", "McMaster"],
    gallery: [
      {
        image: `${basePath}projects/chem-e-car/Chem-E-Car-Front.png`,
        caption: "Front view of the Chem-E-Car at the regional competition.",
      },
      {
        image: `${basePath}projects/chem-e-car/Chem-E-Car-Rear.png`,
        caption: "Rear view of the Chem-E-Car at the regional competition.",
      },
    ],
    sections: [
      {
        heading: "Project Summary",
        paragraphs: [
          'Our team designed a hydrogen fuel-cell car for the 2026 Eckhardt Northeast Student Regional Conference. The car was themed "MAC to the Future" and modeled after the DeLorean from the Back to the Future movies.',
          "The project combined a PEM fuel cell for propulsion, a chemical turbidity reaction to determine when to stop, and rack-and-pinion steering to correct the car's heading.",
        ],
      },
      {
        heading: "Hydrogen Fuel-Cell Power",
        paragraphs: [
          "Hydrogen gas is produced by reacting magnesium with sulfuric acid. The hydrogen enters the anode of a PEM fuel cell, while air enters the cathode. The electrochemical process drives electrons through an external circuit to power the car's motor.",
        ],
      },
      {
        heading: "Turbidity-Based Stopping System",
        paragraphs: [
          "A reaction between cinnamaldehyde and acetone, catalyzed by hydroxide ions, produces dicinnamalacetone precipitate. As the solution becomes turbid, an LED and photoresistor measure the change in light transmission from outside the reaction beaker.",
          "When measured turbidity reaches the setpoint, a solid-state relay disconnects power to the motor. For a given competition distance, multivariate basis-function regression and a neural-network model are used to estimate an acetone volume and KOH concentration for the desired stopping distance.",
        ],
      },
      {
        heading: "Steering",
        paragraphs: [
          "A rack-and-pinion mechanism adjusts the front-wheel angle to compensate for drift and keep the car on course.",
        ],
      },
      {
        heading: "Competition Results",
        paragraphs: [
          "At the regional competition on April 18, 2026, hosted by Rochester Institute of Technology, the team placed fourth in the car competition and received second place in the poster competition.",
          "The car also placed 19th at the 2026 AIChE National Conference in Boston.",
        ],
      },
    ],
  },
  {
    slug: "robotic-arm-end-effector",
    title: "Robotic Arm End-Effector",
    category: "course work",
    description:
      "Designed, developed, and tested a lightweight, high-precision end-effector for the Quanser Q-Arm to automate warehouse package handling",
    image: `${basePath}projects/robotic-arm-end-effector/End-Effector.png`,
    tags: ["CAD", "Python", "McMaster"],
    gallery: [
      {
        image: `${basePath}projects/robotic-arm-end-effector/End-Effector.png`,
        caption: "Final CAD design for the end-effector mechanism.",
      },
      {
        image:
          "https://tricky-havarti-5bc.notion.site/image/attachment%3A1e9d9031-1e0d-4b22-a23a-6807b80845bc%3APXL_20251230_0136321513.jpg?table=block&id=307bd76b-1e9f-8156-a1cc-e12f62ec8a6f&spaceId=337bd76b-1e9f-81fe-be66-0003a6371a38&width=1770&userId=&cache=v2&imgBuildSrc=requestProxiedImageUrl",
        caption: "Fabricated mechanism and test setup (shared by my project teammate).",
      },
      {
        image:
          "https://tricky-havarti-5bc.notion.site/image/attachment%3A814d0f3e-d833-4c3e-baab-e2472beed768%3Aimage.png?table=block&id=307bd76b-1e9f-81f6-b97a-d92a13459e6d&spaceId=337bd76b-1e9f-81fe-be66-0003a6371a38&width=1770&userId=&cache=v2&imgBuildSrc=requestProxiedImageUrl",
        caption: "Assembly and mechanism detail used during project documentation.",
      },
      {
        image:
          "https://tricky-havarti-5bc.notion.site/image/attachment%3Aaf32cd1c-2dbe-4a79-93f5-9a9c1dd9140f%3Aimage.png?table=block&id=307bd76b-1e9f-817b-be60-d307f99650b9&spaceId=337bd76b-1e9f-81fe-be66-0003a6371a38&width=1770&userId=&cache=v2&imgBuildSrc=requestProxiedImageUrl",
        caption: "One stage of the mechanism design and CAD progression.",
      },
      {
        image:
          "https://tricky-havarti-5bc.notion.site/image/attachment%3Abd07f47f-af88-4ffd-a540-a4e4a95d2d55%3Aimage.png?table=block&id=307bd76b-1e9f-8125-bd87-c07a17eb04cc&spaceId=337bd76b-1e9f-81fe-be66-0003a6371a38&width=1770&userId=&cache=v2&imgBuildSrc=requestProxiedImageUrl",
        caption: "Refined CAD stage in the mechanism's design progression.",
      },
      {
        image:
          "https://tricky-havarti-5bc.notion.site/image/attachment%3A05f4bf88-390c-46d2-9db2-d271cd2665fe%3Aimage.png?table=block&id=307bd76b-1e9f-8173-9912-e95d2be4390e&spaceId=337bd76b-1e9f-81fe-be66-0003a6371a38&width=1770&userId=&cache=v2&imgBuildSrc=requestProxiedImageUrl",
        caption: "Later CAD revision showing changes made during refinement.",
      },
      {
        image:
          "https://tricky-havarti-5bc.notion.site/image/attachment%3A23f463ea-d5bf-4c97-8e47-296568862f2f%3Aimage.png?table=block&id=307bd76b-1e9f-8154-bd3e-edfc8da2076c&spaceId=337bd76b-1e9f-81fe-be66-0003a6371a38&width=1770&userId=&cache=v2&imgBuildSrc=requestProxiedImageUrl",
        caption: "Further CAD iteration in the documented design process.",
      },
      {
        image:
          "https://tricky-havarti-5bc.notion.site/image/attachment%3A8ad988b0-6842-4324-849e-c9604c616db9%3Aimage.png?table=block&id=307bd76b-1e9f-819e-8275-dc8201f5864f&spaceId=337bd76b-1e9f-81fe-be66-0003a6371a38&width=1770&userId=&cache=v2&imgBuildSrc=requestProxiedImageUrl",
        caption: "Final CAD view used in project documentation.",
      },
    ],
    sections: [
      {
        heading: "Project Narrative",
        paragraphs: [
          "Our team was tasked with designing a robotic end-effector system for warehouse automation using the Quanser Q-Arm. The goal was to reduce manual labor while improving the safety and reliability of package handling.",
          "We developed a lightweight, precise mechanism together with an integrated Python system for identifying, processing, and gripping objects of different shapes. The system included barcode scanning, product verification, order processing, and coordinate-based arm movement.",
          "The project ran from October 7 to December 2, 2025. The Q-Arm successfully picked up a majority of the test objects, and the Python program operated smoothly without errors.",
        ],
      },
      {
        heading: "Design and System",
        paragraphs: [
          "The mechanical design was developed as a rack-and-pinion robotic end-effector. CAD models were refined against the project constraints, including keeping the mechanism under 100 g, improving durability, and increasing grip strength.",
          "Mechanical and software components were tested repeatedly as the system came together. Barcode and product-processing functions were integrated with the order workflow and coordinate-based Q-Arm movement.",
        ],
      },
      {
        heading: "Team and Personal Contributions",
        paragraphs: [
          "The team designed and refined a rack-and-pinion robotic end-effector. CAD revisions addressed the 100 g constraint, durability, and grip strength, while repeated mechanical and software testing was used to improve object handling and interface performance.",
        ],
        items: [
          "Developed and implemented lookup_products(), allowing barcode input to be matched against a CSV product database.",
          "Tested and debugged the combined individual and main functions, including Q-Arm motion.",
        ],
      },
      {
        heading: "Reflection",
        paragraphs: [
          "A significant setback occurred when the Q-Arm coordinates became misaligned and could no longer pick up objects. At first, we assumed the error was in our code and began rewriting and adjusting coordinates. We later found that the arm had been accidentally shifted, making all coordinate-based movement inaccurate.",
          "The project taught me to pause and assess a situation before making major changes during testing. Considering alternative explanations can use time and resources more effectively. Identifying the physical issue sooner would have given the team more time to test additional objects and potentially improve the mechanism's overall success.",
        ],
      },
    ],
  },
  {
    slug: "accessible-storage-apparatus",
    title: "Accessible Storage Apparatus",
    category: "course work",
    description:
      "Designed and iterated a wheelchair-compatible storage system for a client with limited dexterity.",
    image: `${basePath}projects/accessible-storage-apparatus/Storage-Apparatus-Isometric.png`,
    tags: ["Design", "Prototyping", "Accessibility", "McMaster"],
    gallery: [
      {
        image: `${basePath}projects/accessible-storage-apparatus/Storage-Apparatus-Isometric.png`,
        caption: "Final Project Isometric View",
      },
      {
        image: `${basePath}projects/accessible-storage-apparatus/Storage-Apparatus-Mind-Map.png`,
        caption: "Mind Map",
      },
      {
        image: `${basePath}projects/accessible-storage-apparatus/Storage-Apparatus-Dimensioned-Drawing.png`,
        caption: "Final Prototype Dimensioned Drawing",
      },
      {
        image: `${basePath}projects/accessible-storage-apparatus/Storage-Apparatus-Initial-Concept-Sketch.png`,
        caption: "Initial Concept Sketch",
      },
      {
        image: `${basePath}projects/accessible-storage-apparatus/Storage-Apparatus-Initial-Concept-Sketch-1.png`,
        caption: "Initial Concept Sketch",
      },
      {
        image: `${basePath}projects/accessible-storage-apparatus/Storage-Apparatus-Initial-Concept-Sketch-2.png`,
        caption: "Initial Concept Sketch",
      },
      {
        image: `${basePath}projects/accessible-storage-apparatus/Storage-Apparatus-Initial-Prototype.png`,
        caption: "Initial Prototype",
      },
      {
        image: `${basePath}projects/accessible-storage-apparatus/Storage-Apparatus-Refined-Prototype.png`,
        caption: "Refined Prototype",
      },
      {
        image: `${basePath}projects/accessible-storage-apparatus/Storage-Apparatus-Top-View.png`,
        caption: "Final Prototype Top View",
      },
    ],
    sections: [
      {
        heading: "Project Summary",
        paragraphs: [
          "Our team was tasked with developing an engineered storage solution that would improve a client's daily living. The project followed a structured design process that included problem framing, ideation, prototyping, testing, feedback, and iteration.",
          "The refined problem was to create a storage system that allowed a client with limited dexterity to access their belongings more easily. The system needed to fit the wheelchair, remain secure and accessible, be lightweight and durable, and be usable regardless of where the client traveled.",
        ],
      },
      {
        heading: "Objectives and Constraints",
        paragraphs: [
          "Accessibility, security, low weight, durability, and cost were the primary objectives. The design needed to improve access without making valuables too easy for others to reach, while avoiding added weight that could affect wheelchair comfort or movement.",
          "Size was an important constraint: the storage apparatus could not interfere with the spaces the client regularly moved through. The project ran from January to April 2026.",
        ],
      },
      {
        heading: "Problem Framing",
        paragraphs: [
          "The team began by sharing and analyzing client notes, defining objectives and constraints, and developing a refined problem statement. Early sketches helped visualize possible directions before the team committed to a prototype.",
          "My individual contributions included creating client notes, researching existing solutions and patents, and developing initial concept sketches.",
        ],
      },
      {
        heading: "Prototype Iteration",
        paragraphs: [
          "The team developed several low-fidelity concepts and evaluated them against the design objectives using a decision matrix. Peer feedback and a design review with the TA informed the next prototype revisions.",
          "I developed my own low-fidelity prototype and a preliminary testing plan based on team objectives and metrics. I also contributed to design evaluation, gave feedback on teammates' prototypes, presented concepts during the design review, and helped build and modify the refined prototype.",
        ],
      },
      {
        heading: "Final Prototype and Testing",
        paragraphs: [
          "The team developed a final plywood-based prototype after feedback and testing exposed weaknesses in an earlier duffel-bag implementation. The final design was more rigid and provided a more reliable basis for the locking and storage concept.",
          "We finalized the objectives, constraints, and testing plan, then executed tests and compared results with expectations. I contributed to refining the testing methods, participated in the design-review presentation, and assisted with test execution and documentation.",
        ],
      },
      {
        heading: "Reflection",
        paragraphs: [
          "A major turning point came when an initially successful cardboard prototype was adapted to a duffel bag. The flexible bag shifted the mechanism unpredictably and made the locking behavior unreliable. Although I had concerns about the material change, I did not raise them clearly enough at the time.",
          "After the failure, the team reconsidered earlier directions and moved toward a structurally rigid plywood solution. The experience showed me that early testing success can be misleading when it does not represent realistic use conditions.",
          "I learned to communicate concerns early, test closer to the final use case, and treat material behavior as a core design factor rather than an implementation detail. Confident communication and realistic testing will be especially important as I work under time constraints in future engineering projects.",
        ],
      },
    ],
  },
  {
    slug: "blink-to-brain",
    title: "Blink to Brain: Building from Scratch",
    category: "personal projects",
    description:
      "A personal electronics journey from simple LED control to motor actuation and the foundations of an autonomous robot.",
    image: `${basePath}projects/blink-to-brain/H-Bridge-Motor-Driver.JPEG`,
    tags: ["Arduino", "Electronics", "PWM", "Motor Control"],
    imageSlots: [
      null,
      null,
      {
        src: `${basePath}projects/blink-to-brain/H-Bridge-Motor-Driver.JPEG`,
        caption: "TB6612FNG H-Bridge motor-control setup",
      },
    ],
    timeline: [
      {
        date: "Session 1",
        title: "Building a foundation with LEDs and buttons",
        items: [
          "Programmed an LED to smoothly fade on and off.",
          "Experimented with several blink frequencies to understand timing.",
          "Used button input in software to determine whether the LED should turn on or off.",
          "Practiced writing and using basic functions.",
        ],
      },
      {
        date: "Session 2",
        title: "Connecting Analog Input to Output with a Potentiometer",
        items: [
          "Read analog values from a potentiometer.",
          "Used potentiometer input to vary LED behavior.",
          "Mapped potentiometer readings to motor control.",
        ],
      },
      {
        date: "Session 3",
        title: "Understanding motor control with a TB6612FNG",
        items: [
          "Used a TB6612FNG H-Bridge motor driver to interface with a DC motor.",
          "Controlled motor speed through PWM signals.",
          "Used the H-Bridge to reverse motor direction.",
          "Controlled motor output through keyboard input.",
        ],
      },
    ],
    sections: [
      {
        heading: "Project Goal",
        paragraphs: [
          "Blink to Brain is my personal project to learn electronics and autonomous robotics from the ground up. The goal is to build intuition one system at a time: LEDs and buttons first, then analog input and motor control, with the longer-term goal of creating an autonomous moving robot.",
          "Rather than starting with a complete robot, this project focuses on understanding the individual components and behaviors that make motion and control possible.",
        ],
      },
      {
        heading: "Why it Matters",
        paragraphs: [
          "This project is helping me move from following instructions to understanding how signals, code, and hardware interact. Each milestone provides a building block for later robot behaviors such as sensing, deciding, and actuating.",
        ],
      },
    ],
  },
  {
    slug: "lunar-ice-recovery-rover",
    title: "Lunar Ice Recovery Rover",
    category: "personal projects",
    description:
      "A rover-based concept for extracting water from lunar ice by drilling, heating ice-bearing regolith, and capturing the resulting vapor.",
    image: `${basePath}projects/lunar-ice-recovery-rover/Lunar-Ice-Rover-Front.png`,
    tags: ["CAD", "Arduino", "MEC", "McMaster"],
    gallery: [
      {
        image: `${basePath}projects/lunar-ice-recovery-rover/Lunar-Ice-Rover-Front.png`,
        caption: "Lunar Ice Recovery Rover CAD Model Prototype - Front View.",
      },
      {
        image: `${basePath}projects/lunar-ice-recovery-rover/Lunar-Ice-Rover-Back.png`,
        caption: "Lunar Ice Recovery Rover CAD Model Prototype - Rear View.",
      },
      {
        image: `${basePath}projects/lunar-ice-recovery-rover/MPI-1.png`,
        caption: "MPI for Drill Material Selection",
      },
      {
        image: `${basePath}projects/lunar-ice-recovery-rover/MPI-2.png`,
        caption: "MPI for Heating Chamber Material Selection",
      },
      {
        image: `${basePath}projects/lunar-ice-recovery-rover/MEC-Presentation.png`,
        caption: "MEC Project Presentation.",
      },
      {
        image: `${basePath}projects/lunar-ice-recovery-rover/Flare-Photo-1.JPG`,
        caption: "The MEC Team with Flare",
      },
    ],
    video: {
      src: `${basePath}projects/lunar-ice-recovery-rover/MEC-Demo-Vid.mp4`,
      caption: "Prototype Demonstration of the Lunar Ice Recovery Rover Concept.",
    },
    resources: [
      {
        label: "View the MEC project slides",
        url: "https://docs.google.com/presentation/d/1fsh-0PioD9fvKWG7xdqFDXQkKWk9oaCB2pN5eN2lT2U/edit?usp=sharing",
      },
    ],
    sections: [
      {
        heading: "MEC 2026 Innovative Design Challenge - Project Summary",
        paragraphs: [
          "Our team of 4 students participated in the 2026 McMaster Engineering Competition (MEC) Innovative Design Challenge. This year's challenge was to identify one critical dependency on Earth and develop an innovative engineering solution that would allow a permanent lunar settlement to become more self-sufficient. ",
          "In about 5 hours, we went from brainstorming and research to working prototypes, using SolidWorks for CAD and an Arduino kit for the electronics.",
          "We placed in the top five finalists and presented our design to industry professionals. The judges praised our design process and how we iterated on our prototype."
        ],
      },
      {
        heading: "Problem Definition",
        paragraphs: [
          "A permanent lunar base needs a reliable water supply for its crew and future development. This project explores how a rover could self-sustainably recover water from the Moon and reduce the base's dependence on supplies from Earth.",
        ],
      },
      {
        heading: "Proposed System",
        paragraphs: [
          "Our proposed solution combines a rover-mounted drilling and extraction mechanism using a motor-driven auger which is then attached with a heating chamber and a cold trap. The motor-driven auger gathers ice-bearing regolith; heating releases water vapor, which the cold trap collects and condenses as ice.",
          "To sense regolith and help identify where to begin extraction, our solution incorporates a wheel-based sensor that measures the capacitance to detect differences between ice and lunar regolith."
        ],
      },
      {
        heading: "Engineering Decisions",
        paragraphs: [
          "Material selection was a heavy part of the design process. The auger material must be stiff, hard, crack-resistant and dense, while the heating chamber material must have high fracture toughness and low thermal expansion. Thus we derived the appropriate MPI's and used Granta to select the top 5 materials for each component.",
          "Deciding appropriate power supplies and energy sources was also a significant part of the design process. We decided on solar panels as the primary power source during lunar daylight, while a hydrogen-oxygen fuel cell acted as the auxiliary or backup power."
        ],
      },
      {
        heading: "Prototypes and Demonstration",
        paragraphs: [
          "The project materials include software and hardware prototype demonstrations, CAD model imagery, and a rover demonstration video. The images and video above show the project materials and prototype views.",
        ],
      },
    ],
  },
]

const blinkToBrainIndex = projects.findIndex(
  (project) => project.slug === "blink-to-brain"
)

if (blinkToBrainIndex > 0) {
  projects.unshift(projects.splice(blinkToBrainIndex, 1)[0])
}
