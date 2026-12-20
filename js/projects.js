/* Portfolio configuration — all 16 projects and 47 verified Drive media files.
   Changes to this file automatically update the project grid and galleries.
   Add a Drive video: {type:"drive-video", id:"FILE_ID", title:"My demo", name:"demo.mp4"}
   Add a Drive photo: {type:"drive-image", id:"FILE_ID", title:"My photo", name:"photo.jpg"}
   Add a local video: {type:"file", src:"assets/videos/demo.mp4", title:"Demo"}
   Add a local photo: {type:"image", src:"assets/thumbnails/photo.webp", title:"Photo"}
   YouTube and Vimeo: {type:"youtube", id:"VIDEO_ID", title:"Demo"} or {type:"vimeo", id:"VIDEO_ID", title:"Demo"}
   Keep Drive files accessible to the people who will view your website.
*/
window.PORTFOLIO = {
  "contact": {
    "email": "3004yogeshgiri02@gmail.com",
    "github": "",
    "linkedin": ""
  },
  "projects": [
    {
      "id": "biped",
      "title": "Bipedal Robot (PPO)",
      "subtitle": "Simulation & physical prototype",
      "category": "Robotics",
      "art": "biped",
      "description": "A bipedal robotics project combining MuJoCo simulation and a physical prototype. Recent reinforcement learning experiments investigate dynamic balancing and rhythmic point-foot stepping using PPO. The gallery documents simulator tests and a hardware demonstration.",
      "tags": [
        "PPO",
        "MuJoCo",
        "Python",
        "Dynamic balance"
      ],
      "folder": "https://drive.google.com/drive/folders/1uomaq3YWywGQdTfKbuFXCijwAgEzc7ye",
      "media": [
        {
          "type": "drive-video",
          "id": "1QlfpCU6xnJeR9RA-uNgB93eBxD80Peya",
          "name": "VID-20261208-WA0002.mp4",
          "title": "MuJoCo · recent test"
        },
        {
          "type": "drive-video",
          "id": "1K4xCwKVAgROv6HHVHcfsmg7Ie0SJqKZI",
          "name": "VID-20240917-WA0008.mp4",
          "title": "MuJoCo · early test"
        },
        {
          "type": "drive-video",
          "id": "1WCSNZfIgkGmItfXJxMFS4l08wB1TyN1Q",
          "name": "VID20250522153105.mp4",
          "title": "Physical prototype"
        }
      ]
    },
    {
      "id": "fleet",
      "title": "Futuristic Bots",
      "subtitle": "Coordinated mobile robots",
      "category": "Robotics",
      "art": "fleet",
      "description": "A multi-robot mobile-platform demonstration. The footage shows two wheeled robots operating in a marked indoor area, with onboard electronics and visual status indicators. The broader project explores fleet-level coordination.",
      "tags": [
        "Mobile robotics",
        "Fleet coordination",
        "System integration"
      ],
      "folder": "https://drive.google.com/drive/folders/1JKoP1eB0Rr2Vyn637yNhdQNN3z5dGsc_",
      "media": [
        {
          "type": "drive-video",
          "id": "1jFDAKqqjw3veW1p879UZKcSrEv02OEqS",
          "name": "VID-20250531-WA0000.mp4",
          "title": "Multi-robot demonstration"
        }
      ]
    },
    {
      "id": "cartesian",
      "title": "Cartesian Robotic Arm",
      "subtitle": "Programmable motion & gripper",
      "category": "Automation",
      "art": "cartesian",
      "description": "An ESP32-based Cartesian robotic platform with stepper-driven axes and a gripper. The mobile web interface records and reorders movement commands, supports dwell times and replays programmed sequences. The video shows both the sequence interface and the physical arm.",
      "tags": [
        "ESP32",
        "C++",
        "Stepper control",
        "Web interface"
      ],
      "folder": "https://drive.google.com/drive/folders/1ni6qlWVZ_owcBwcVhHHonKEdSNhLzxR7",
      "media": [
        {
          "type": "drive-video",
          "id": "1TKO-3btRJNmx7ARlImAaZTkC0cEaRRYM",
          "name": "VID-20260918-WA0001.mp4",
          "title": "Sequence programming & arm demo"
        }
      ]
    },
    {
      "id": "evit",
      "title": "EVIT — Embedded System Kit",
      "subtitle": "Energy, propulsion & auxiliary systems",
      "category": "Embedded systems",
      "art": "evit",
      "description": "A modular electric-vehicle embedded-systems kit illustrating energy-source, electric-propulsion and auxiliary subsystems. The collection includes labeled subsystem boards, displays, sensors, DC and servo motors, and communications hardware with cellular and Ethernet interfaces.",
      "tags": [
        "Embedded systems",
        "EV systems",
        "PCB",
        "4G communication"
      ],
      "folder": "https://drive.google.com/drive/folders/1rl2ZQ3LtAh5ghAw42zBoYD5CIWG5qnW4",
      "media": [
        {
          "type": "drive-image",
          "id": "1rrvBcbOvarAKRxe0-s0vI0kW_FlV71xb",
          "name": "IMG20240831153029.jpg",
          "title": "Complete EV system kit"
        },
        {
          "type": "drive-image",
          "id": "1QaXkwokGrkbTBmHpobL4ETZAHjojeLe2",
          "name": "IMG_20240704_155703.jpg",
          "title": "Communications PCB"
        },
        {
          "type": "drive-video",
          "id": "1QUQmuc5DMTOGVl_uKg2E960RfuQbkhQy",
          "name": "VID-20240621-WA0018.mp4",
          "title": "Demonstration 1"
        },
        {
          "type": "drive-video",
          "id": "1QTzNMhiu3YygzJBdaf7xCPWa9twaqRa6",
          "name": "VID20240628173300.mp4",
          "title": "Demonstration 2"
        },
        {
          "type": "drive-image",
          "id": "1Qcdf-8WrRbXxjjPCy0Wxa1ks_nXJsu_L",
          "name": "IMG20240530180502.jpg",
          "title": "Hardware photo 1"
        },
        {
          "type": "drive-image",
          "id": "1QVWS3fyo-9VRL63xMNIp7OM66YZypNN0",
          "name": "IMG20240530180720.jpg",
          "title": "Hardware photo 2"
        },
        {
          "type": "drive-image",
          "id": "1QV0mcLe_EfdoerQso5-rRdKSrtPfXUgQ",
          "name": "IMG20240530181027.jpg",
          "title": "Hardware photo 3"
        },
        {
          "type": "drive-image",
          "id": "1r677RKVnhjDagOEOvi5sFqqOHMdDb9vB",
          "name": "Copy of IMG20240530180502.jpg",
          "title": "Hardware photo 4 (Drive copy)"
        }
      ]
    },
    {
      "id": "stepper",
      "title": "Custom Stepper Motor Driver",
      "subtitle": "Motor driver & hardware interface",
      "category": "Embedded systems",
      "art": "stepper",
      "description": "A custom stepper-motor control hardware prototype. Its assembled boards expose the control electronics, connections and manual controls, with a companion demonstration clip.",
      "tags": [
        "Motor control",
        "Embedded hardware",
        "Electronics"
      ],
      "folder": "https://drive.google.com/drive/folders/1uvl2zqduT7c_LxBj0xbB-DwQV714ZsqW",
      "media": [
        {
          "type": "drive-image",
          "id": "1t5xR3b04WPqmg0ItHuveADAvtFVQpeIJ",
          "name": "Custom stepper driver.jpg",
          "title": "Driver assembly"
        },
        {
          "type": "drive-video",
          "id": "1JwJ4ywnQZvv46vCYs0xliTiAuJzuhT87",
          "name": "VID-20240923-WA0015.mp4",
          "title": "Driver demonstration"
        }
      ]
    },
    {
      "id": "potentiostat",
      "title": "CV Potentiostat",
      "subtitle": "Electrochemical instrumentation",
      "category": "Embedded systems",
      "art": "potentiostat",
      "description": "A cyclic-voltammetry potentiostat prototype for electrochemical instrumentation. The project media documents assembled electronic hardware and bench demonstrations. Circuit topology and measurement specifications are not stated in the collection.",
      "tags": [
        "Instrumentation",
        "Analog electronics",
        "Electrochemistry"
      ],
      "folder": "https://drive.google.com/drive/folders/1b1m8UdFcaKj3QTumDSxbarKnIru_07J8",
      "media": [
        {
          "type": "drive-video",
          "id": "1b2i9V4EzVDa_KXBKDTKTFV60HtKMYa05",
          "name": "VID-20240707-WA0002.mp4",
          "title": "Prototype demonstration 1"
        },
        {
          "type": "drive-video",
          "id": "1b6AjdKL1qIFnsj6w1f4mfFlCtBnxoQ8k",
          "name": "VID-20240707-WA0004.mp4",
          "title": "Prototype demonstration 2"
        }
      ]
    },
    {
      "id": "balance",
      "title": "Self-Balancing Car",
      "subtitle": "Two-wheel balancing robot",
      "category": "Robotics",
      "art": "balance",
      "description": "A two-wheeled balancing platform built around a stacked chassis, onboard controller and motor driver. The gallery includes hardware photographs and two demonstration recordings.",
      "tags": [
        "Feedback control",
        "Motor control",
        "Embedded robotics"
      ],
      "folder": "https://drive.google.com/drive/folders/1utwL2i0iBuC0ZZ9OSvaFqOhy1yIJQxSu",
      "media": [
        {
          "type": "drive-video",
          "id": "1twqcTWpgbt5lf9qUbYX3O3gnes9SIO1I",
          "name": "Self balancing car a.mp4",
          "title": "Balancing demo A"
        },
        {
          "type": "drive-video",
          "id": "1tnHGf3NE9b6iK7pKuFcxD4u9uh9m3smy",
          "name": "Self balancing car b.mp4",
          "title": "Balancing demo B"
        },
        {
          "type": "drive-image",
          "id": "1tNtP1a60UU32DNguPC0YUeUuNwNUk-_B",
          "name": "Self balancing car b.jpg",
          "title": "Robot hardware B"
        },
        {
          "type": "drive-image",
          "id": "1tJNrlo-rsPgEO_30C4Qb3GicXkCRFEgm",
          "name": "Self balancing car c.jpg",
          "title": "Robot hardware C"
        },
        {
          "type": "drive-image",
          "id": "1tNYGitqTVXrMIlF9WR9SvuuyHL68AS_y",
          "name": "Self balancing d.jpg",
          "title": "Robot hardware D"
        }
      ]
    },
    {
      "id": "vision",
      "title": "ESP32-CAM Object Detection",
      "subtitle": "Camera interface & real-time vision",
      "category": "Embedded systems",
      "art": "vision",
      "description": "An ESP32-CAM project exploring object detection using camera footage and a computer-side interface. The recording documents the camera-system demonstration. The exact detection model is not specified in the media.",
      "tags": [
        "ESP32-CAM",
        "Computer vision",
        "Camera interfacing"
      ],
      "folder": "https://drive.google.com/drive/folders/1K533696f3-ECLYUh2euVD18GsCEPS4qP",
      "media": [
        {
          "type": "drive-video",
          "id": "1KAlYt25mAjq4Kpqf03mX0WkfFT2E8rR7",
          "name": "VID-20241001-WA0000.mp4",
          "title": "Camera experiment"
        }
      ]
    },
    {
      "id": "segments",
      "title": "Custom Seven-Segment Display",
      "subtitle": "Shift-register driven LED display",
      "category": "Embedded systems",
      "art": "segments",
      "description": "A large seven-segment display constructed from individually illuminated segments and driven through shift-register-based control. The videos show the assembled display and its operation.",
      "tags": [
        "Shift registers",
        "Digital electronics",
        "LED control"
      ],
      "folder": "https://drive.google.com/drive/folders/1bACqyewLO4r6OFa1ETBM-6ghfED8uIqL",
      "media": [
        {
          "type": "drive-video",
          "id": "1bO4tjJ_cYbadft28fmydPmQFa0fprSja",
          "name": "VID-20241030-WA0002.mp4",
          "title": "Display demonstration 1"
        },
        {
          "type": "drive-video",
          "id": "1bPAnIeWN4-FH-yj91u01E13un2bNLWLV",
          "name": "VID20241030164210.mp4",
          "title": "Display demonstration 2"
        }
      ]
    },
    {
      "id": "espnow",
      "title": "ESP-NOW RX/TX",
      "subtitle": "Wireless embedded communication",
      "category": "Embedded systems",
      "art": "espnow",
      "description": "An ESP-NOW transmitter-and-receiver project exploring local wireless communication between embedded devices. The recording shows assembled hardware and a handheld electronics prototype.",
      "tags": [
        "ESP32",
        "ESP-NOW",
        "Wireless communication"
      ],
      "folder": "https://drive.google.com/drive/folders/1JmVz_mha4nXn4FgxH6VmadBYyKhJ5bze",
      "media": [
        {
          "type": "drive-video",
          "id": "1JuSNfsCsIdfPFenPL2m0qbQWpBdy17jz",
          "name": "VID-20241014-WA0008.mp4",
          "title": "Wireless communication demo"
        }
      ]
    },
    {
      "id": "line",
      "title": "Line Follower Robot",
      "subtitle": "Autonomous route tracking",
      "category": "Robotics",
      "art": "line",
      "description": "A small wheeled robot that follows a marked path. Three recordings document the mobile platform and its line-following tests.",
      "tags": [
        "Autonomous navigation",
        "Motor control",
        "Robotics"
      ],
      "folder": "https://drive.google.com/drive/folders/1vEWZ2BX5DP-r73mgoqYMPzO5C1xx2Z_b",
      "media": [
        {
          "type": "drive-video",
          "id": "1tnqzxRCsiXubtiJSCQogxb4dynrgHBD_",
          "name": "Line follower a.mp4",
          "title": "Track demo A"
        },
        {
          "type": "drive-video",
          "id": "1toFNSkb__JmdDojXUl7MxYJxzoa-SWDE",
          "name": "Line follower b.mp4",
          "title": "Track demo B"
        },
        {
          "type": "drive-video",
          "id": "1tp4tFEOVYcbha1NMHgOzx2xiJJHLhgd",
          "name": "Line follower c.mp4",
          "title": "Track demo C"
        }
      ]
    },
    {
      "id": "obstacle",
      "title": "Obstacle Avoidance Car",
      "subtitle": "Ultrasonic sensing & mobility",
      "category": "Robotics",
      "art": "obstacle",
      "description": "A four-wheeled obstacle-avoidance robot featuring a servo-mounted ultrasonic ranging sensor and onboard electronics. The gallery shows the assembled chassis and a demonstration recording.",
      "tags": [
        "Ultrasonic sensor",
        "Servo control",
        "Mobile robotics"
      ],
      "folder": "https://drive.google.com/drive/folders/1v2eNpaWmVm4HUsOuF12QubZRpCSGm5bi",
      "media": [
        {
          "type": "drive-image",
          "id": "1t84Qa97cuyEpa0D_o6Abr-o07798tRJ2",
          "name": "Obstacle avoidance car.jpg",
          "title": "Robot assembly"
        },
        {
          "type": "drive-video",
          "id": "1u3JCC_tsG1wc-JCnPiGK_e0ALE8scntj",
          "name": "Obstacle avoidance car.mp4",
          "title": "Obstacle avoidance demo"
        }
      ]
    },
    {
      "id": "solar",
      "title": "Solar Motorized Sand Cleaner",
      "subtitle": "Solar-assisted cleaning mechanism",
      "category": "Automation",
      "art": "solar",
      "description": "A solar-powered motorized sand-cleaner prototype with a framed solar panel, wheels and a cleaning mechanism. Four photographs document the assembled system.",
      "tags": [
        "Solar energy",
        "Mechanisms",
        "Automation"
      ],
      "folder": "https://drive.google.com/drive/folders/1FXmZkwmz2H0PGzBj_i_-jnJyt7DTexNt",
      "media": [
        {
          "type": "drive-image",
          "id": "1Fb_0wPrbBGJxomZSlROf7GE8WwTi-gYi",
          "name": "IMG-20241007-WA0009.jpg",
          "title": "Project photo 1"
        },
        {
          "type": "drive-image",
          "id": "1FetWBHvzo2yuvllHvkpQErG3bRXfwo7s",
          "name": "IMG-20241007-WA0010.jpg",
          "title": "Project photo 2"
        },
        {
          "type": "drive-image",
          "id": "1Fo-avSphpxQgiXfha-JZYjqc377-zbUP",
          "name": "IMG-20241007-WA0011.jpg",
          "title": "Project photo 3"
        },
        {
          "type": "drive-image",
          "id": "1FvtfE9uBUrXKnCAaWQ47LppJnj9s4JMd",
          "name": "IMG-20241007-WA0012.jpg",
          "title": "Project photo 4"
        }
      ]
    },
    {
      "id": "weather",
      "title": "Weather Monitoring System",
      "subtitle": "Environmental sensing & display",
      "category": "Embedded systems",
      "art": "weather",
      "description": "An enclosed weather-monitoring device with environmental sensors and an onboard LCD. Photographs show the rain-sensing plate, temperature/humidity sensor, wiring and display assembly.",
      "tags": [
        "Sensors",
        "LCD",
        "Environmental monitoring"
      ],
      "folder": "https://drive.google.com/drive/folders/1v-0EAWe61TvWY-Zh-Pz2UGxQE_G-PPsV",
      "media": [
        {
          "type": "drive-image",
          "id": "1thn747ktUG7VmImMLwOxJ_x4Cfvy5q2k",
          "name": "Weather monitoring station a.jpg",
          "title": "Station photo A"
        },
        {
          "type": "drive-image",
          "id": "1tdHvC483UB90vbzyyzHz0mGH82tGv-jm",
          "name": "Weather monitoring system b.jpg",
          "title": "Station photo B"
        },
        {
          "type": "drive-image",
          "id": "1tVfY2ZHvI6eQF6nq0QIaGN0EFD92ZDfA",
          "name": "Weather monitoring station c.jpg",
          "title": "Station photo C"
        },
        {
          "type": "drive-image",
          "id": "1tVz_Px9lHjUQkQNtMys8dBukG3uBkO_f",
          "name": "Weather monitoring station d.jpg",
          "title": "Station photo D"
        },
        {
          "type": "drive-image",
          "id": "1tSoorOCJ0ez4l-kwVQymOAk6aJfKIUM9",
          "name": "Weather monitoring station e.jpg",
          "title": "Station photo E"
        }
      ]
    },
    {
      "id": "wifi",
      "title": "Wi-Fi RC Car",
      "subtitle": "Wireless vehicle control",
      "category": "Robotics",
      "art": "wifi",
      "description": "A small Wi-Fi-controlled wheeled platform. The demonstration video shows the physical vehicle operating indoors.",
      "tags": [
        "Wi-Fi",
        "Remote control",
        "Mobile robotics"
      ],
      "folder": "https://drive.google.com/drive/folders/1vHX9ATSPCp39utHKYIjE42N_qiHdbIJ5",
      "media": [
        {
          "type": "drive-video",
          "id": "1tiYx_d7n_aUeqJjwJYmlnP_-DTrKglmk",
          "name": "WiFi RC car.mp4",
          "title": "RC car demonstration"
        }
      ]
    },
    {
      "id": "surveillance",
      "title": "Wi-Fi Surveillance Car",
      "subtitle": "Camera streaming & remote control",
      "category": "Robotics",
      "art": "surveillance",
      "description": "A camera-equipped remotely operated robot with a browser-based interface. Screenshots show the live camera feed, directional controls, speed adjustment and light control; additional photos and video document the vehicle.",
      "tags": [
        "Wi-Fi",
        "Video streaming",
        "Web interface",
        "Mobile robotics"
      ],
      "folder": "https://drive.google.com/drive/folders/1v2WscsTQo2WOHENPhMz53NwiylKOALpu",
      "media": [
        {
          "type": "drive-video",
          "id": "1u6LkVfDg4Ykg62cbQXWSdW0Jid6MjYFA",
          "name": "WiFi Surveillance car.mp4",
          "title": "Vehicle demo"
        },
        {
          "type": "drive-image",
          "id": "1thePd34scg4WMdSIaOo1yXOmOMyUgsqE",
          "name": "WiFi surveillance car a.jpg",
          "title": "Control interface A"
        },
        {
          "type": "drive-image",
          "id": "1tbjmuIhD4chdAWXYEqWIVrntzSOnnc7N",
          "name": "WiFi surveillance car b.jpg",
          "title": "Project photo B"
        },
        {
          "type": "drive-image",
          "id": "1t_gcUchq5jplB9yyABknIH8X-BzwRIlg",
          "name": "WiFi surveillance car d.jpg",
          "title": "Project photo D"
        },
        {
          "type": "drive-image",
          "id": "1tXG03-Z2HWHbxphH9FiXpEP-v0bL6nVu",
          "name": "WiFi surveillance car e.jpg",
          "title": "Project photo E"
        },
        {
          "type": "drive-image",
          "id": "1t_9jFKJX4miaWntpOUvyj-XFeXOXBrx7",
          "name": "WiFi surveillance car f.jpg",
          "title": "Project photo F"
        }
      ]
    }
  ]
};
