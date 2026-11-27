//api-1.0
// Batch script for videos

const the_videos = [
    {
        label: "1. The Drowned Payphone",
        value: "A red payphone sits inside a glass booth at an empty desert rest stop at night. A fluorescent tube lights the booth, and the pavement outside is dry. A fixed front view shows the entire booth. Inside, a dark, level waterline rises steadily from ankle height until it covers the red handset. The water stays inside the booth."
    },
    {
        label: "2. The Breathing Wall",
        value: "A locked shot of an empty 1970s motel room under amber bedside light. Faded floral wallpaper covers the wall above the bed. A shallow bulge in the wall slowly swells outward, then settles back in one deep breath. The printed flowers stretch with the bulge and return to their original positions."
    },
    {
        label: "3. The Helmet Blink",
        value: "A battered astronaut helmet rests on a spacecraft repair bench under a cold fluorescent lamp. A fixed close shot frames the whole helmet. One enormous amber eye fills the oval visor opening and stares straight ahead. The fleshy eyelids close and reopen in one slow blink. The metal visor rim stays rigid."
    },
    {
        label: "4. The Wrong Floor",
        value: "An empty supermarket aisle under pale fluorescent lights, viewed from a locked camera low to the floor. One square tile in the foreground sits slightly ajar, with stars visible through the gap. The tile slowly pivots upward along its far edge like a trapdoor, revealing deep space beneath the aisle. The tile stays rigid as it opens."
    },
    {
        label: "5. The Last Leaf",
        value: "A small bonsai sits on a stainless steel table in an abandoned lab. A single translucent green glass leaf hangs from a bare branch, backlit by a nearby window. In a fixed close shot, the leaf slowly softens and stretches into a long emerald droplet. Its tip elongates while its base stays attached to the same branch."
    },
    {
        label: "6. The Detached Shadow",
        value: "A yellow plastic chair stands in the drained basin of an indoor swimming pool. An overhead lamp casts a crisp shadow across the pale blue tiles. A fixed, slightly elevated shot shows the chair and its full shadow. The shadow slides sideways by one tile’s width while the chair stays still. The gaps between the legs remain visible in the moving shadow."
    },
    {
        label: "7. The Unspooling Moon",
        value: "A charcoal-gray sphere hovers above a pedestal in a dark observatory. Warm side light reveals that it’s made of tightly wound yarn. A loose strand extends from the top out of frame. The camera holds as the strand draws upward, pulling yarn directly off the sphere. The sphere steadily shrinks as it unravels."
    },
    {
        label: "8. The Midnight Printout",
        value: "A beige office printer sits on a desk under a single lamp. A flat sheet in its output tray shows a photograph of a tiny staircase. From a fixed angle just above desk height, the printed steps gradually rise from their positions on the page, forming a solid miniature staircase. The sheet stays flat in the tray."
    },
    {
        label: "9. The Gravity Orchard",
        value: "In a foggy orchard, a silver apple hangs from a low branch above a rusty horseshoe magnet. A fixed side view frames the branch, apple, and magnet together. The apple sinks slowly toward the magnet, drawing its stem into a long, thin metal wire. The wire stays connected at both ends and the apple keeps its shape."
    },
    {
        label: "10. The Salt Passenger",
        value: "A life-size figure made of coarse white salt sits on a bus shelter bench at blue twilight. A fixed close shot frames its face against a dark back panel. A breeze strips grains from one cheek in a steady stream. As the grains blow away, the outline of the cheek recedes and exposes more of the dark panel."
    },
    {
        label: "11. The Corridor on a Spool",
        value: "A locked camera faces a front-loading washer in an empty laundromat. Through its round glass door, a brightly lit yellow hallway recedes toward a red door. The whole hallway slowly rotates clockwise by a quarter turn inside the circular opening. Its floor, ceiling, and red door rotate together while the washer casing stays still."
    },
    {
        label: "12. The Lunch That Left",
        value: "A crusty bread roll rests on a stainless steel tray in an empty school cafeteria. At tray level, a fixed close shot reveals a pale snail’s foot underneath the roll. Small muscular ripples travel along the foot as it crawls a few inches across the tray, carrying the bread like a shell and leaving a thin slick behind."
    },
    {
        label: "13. The Peeling Sky",
        value: "A quiet suburban cul-de-sac sits beneath a flat blue sky, in the faded colors of an old neighborhood photograph. From a fixed street-level view, a triangular corner of the sky above one rooftop curls forward. The corner slowly peels down as a single flap with a visible underside, revealing riveted steel behind it."
    },
    {
        label: "14. The Rust Smile",
        value: "A smiling chrome service android stands behind the counter of an abandoned diner. Pink neon reflects across its polished face. As the camera slowly pushes in, a small patch of orange rust spreads from one corner of its mouth across the cheek. The pink reflection disappears wherever the chrome turns to rough, matte rust."
    },
    {
        label: "15. The Glass Escape",
        value: "A small aquarium sits on a white pedestal in a dark museum. A fixed three-quarter view shows a silver fish facing the right wall of the tank and the empty air beyond it. The fish swims slowly through the intact glass, head first, with its tail still underwater for a moment. It keeps swimming in the air as the water stays inside the tank."
    }
];

async function generateBatch() {
    canvas.clear();

    let config = JSON.parse(
        JSON.stringify(pipeline.configuration)
    );

    config.model = "minimax_h3_fl2va_i4x.ckpt";

    config.width = 512
    config.height = 384

    config.batchCount = 1;
    config.batchSize = 1;

    config.seed = -1;

    config.loras = [
        {
            mode: "all",
            file: "minimax_h3_turbo_v4_step600_ema_lora_f16.ckpt",
            weight: 1.0
        }
    ]

    // =============================
    // GENERATE
    // =============================

    for (const the_video of the_videos) {
        const videoPrompt = the_video.value

        console.log("Generating" + the_video.label);

        await pipeline.run({
            configuration: config,
            prompt: videoPrompt
        });

        console.log("Completed" + the_video.label);
    }
}

await function runBatch() {
    await generateBatch();
    console.log("Batch finished!");
}

runBatch();















Daily Draw Things ExperimentThe Last Quarter

A closed arcade at night, lit by a single violet neon tube.In a tight side view, a chrome ramp rises diagonally across the frame.A tarnished quarter balances on its edge against the underside of the ramp near the low end.The camera stays locked as the quarter slowly rolls uphill along the underside, hanging below the metal the whole way.The neon casts a thin purple highlight along its ridged edge.

What to watch for.Track the point where the quarter meets the ramp.Its rim should stay in contact as it rolls uphill, with no visible gap.













Daily Draw Things ExperimentThe Closed Wishbone

A locked overhead close - up of a white dinner plate on a red plaid tablecloth after Thanksgiving dinner.A single dry wishbone lies flat in the center, its two tips pointing toward the bottom of the frame.Warm pendant light casts a soft shadow beneath it.In one continuous shot, the two tips slowly curve inward until they touch and fuse, forming a closed loop of bone.

What to watch for.Follow the gap between the tips.It should narrow smoothly to a single point of contact before the bone fuses.













Daily Draw Things ExperimentThe Mannequin’s Pulse

One continuous, locked close - up of a cream - colored department store mannequin in a Black Friday window display before dawn.Frame its chin, neck, and shoulders from the side.A cold display lamp grazes the glossy plastic, and a red sale placard sits out of focus behind it.The mannequin holds perfectly still as a small, rhythmic pulse becomes visible just beneath the plastic at the side of its throat.

Watch the lamp’s reflection on the neck.Does it shift with each pulse while the mannequin’s head stays still ?
]