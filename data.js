const LICENCES = [
  {
    "name": "Mining Licence Level 1",
    "family": "Mining",
    "level": 1,
    "summary": "Buy a pickaxe to break rocks and ore deposits.",
    "cost": 250,
    "skillNeeded": null,
    "licenceNeededRaw": null,
    "prereqs": [],
    "whatItDoes": "Buy pickaxes and break rocks and ore deposits.",
    "newRecipes": [],
    "itemsUnlocked": [
      "Basic Pickaxe"
    ]
  },
  {
    "name": "Mining Licence Level 2",
    "family": "Mining",
    "level": 2,
    "summary": "Adds the Copper Pickaxe recipe and unlocks the Candy Pickaxe.",
    "cost": 1000,
    "skillNeeded": "Mining level 10",
    "licenceNeededRaw": "Mining Licence Level 1",
    "prereqs": [
      "Mining Licence Level 1"
    ],
    "whatItDoes": "Craft a better pickaxe.",
    "newRecipes": [
      "Copper Pickaxe"
    ],
    "itemsUnlocked": [
      "Copper Pickaxe",
      "Candy Pickaxe"
    ]
  },
  {
    "name": "Mining Licence Level 3",
    "family": "Mining",
    "level": 3,
    "summary": "Adds the Iron Pickaxe recipe and unlocks the Jack Hammer variants.",
    "cost": 3000,
    "skillNeeded": "Mining level 20",
    "licenceNeededRaw": "Mining Licence Level 2",
    "prereqs": [
      "Mining Licence Level 2"
    ],
    "whatItDoes": "Craft a better pickaxe.",
    "newRecipes": [
      "Iron Pickaxe"
    ],
    "itemsUnlocked": [
      "Iron Pickaxe",
      "Jack Hammer",
      "Improved Jack Hammer",
      "Empty Improved Jack Hammer"
    ]
  },
  {
    "name": "Deep Mining Licence Level 1",
    "family": "Deep Mining",
    "level": 1,
    "summary": "Unlocks the Mine Deed so you can enter the Mine.",
    "cost": 3500,
    "skillNeeded": "Mining level 10",
    "licenceNeededRaw": "Mining Licence Level 2",
    "prereqs": [
      "Mining Licence Level 2"
    ],
    "whatItDoes": "Unlocks the Mine Deed and access to the Mine.",
    "newRecipes": [],
    "itemsUnlocked": []
  },
  {
    "name": "Logging Licence Level 1",
    "family": "Logging",
    "level": 1,
    "summary": "Lets you buy axes and chop trees for wood.",
    "cost": 250,
    "skillNeeded": null,
    "licenceNeededRaw": null,
    "prereqs": [],
    "whatItDoes": "Buy axes and chop trees.",
    "newRecipes": [],
    "itemsUnlocked": [
      "Basic Axe",
      "Copper Axe",
      "Iron Axe",
      "Candy Axe"
    ]
  },
  {
    "name": "Logging Licence Level 2",
    "family": "Logging",
    "level": 2,
    "summary": "Adds the Copper Axe recipe and opens the Brewing Licence.",
    "cost": 1000,
    "skillNeeded": "Foraging level 10",
    "licenceNeededRaw": "Logging Licence Level 1",
    "prereqs": [
      "Logging Licence Level 1"
    ],
    "whatItDoes": "Craft a better axe and open the Brewing Licence.",
    "newRecipes": [
      "Copper Axe"
    ],
    "itemsUnlocked": []
  },
  {
    "name": "Logging Licence Level 3",
    "family": "Logging",
    "level": 3,
    "summary": "Adds the Iron Axe recipe and unlocks the Chainsaw variants.",
    "cost": 3000,
    "skillNeeded": "Foraging level 20",
    "licenceNeededRaw": "Logging Licence Level 2",
    "prereqs": [
      "Logging Licence Level 2"
    ],
    "whatItDoes": "Craft a better axe.",
    "newRecipes": [
      "Iron Axe"
    ],
    "itemsUnlocked": [
      "Chainsaw",
      "Improved Chainsaw",
      "Empty Improved Chainsaw"
    ]
  },
  {
    "name": "Fishing Licence Level 1",
    "family": "Fishing",
    "level": 1,
    "summary": "Lets you buy a fishing rod and catch fish.",
    "cost": 250,
    "skillNeeded": null,
    "licenceNeededRaw": null,
    "prereqs": [],
    "whatItDoes": "Buy fishing rods and catch fish.",
    "newRecipes": [],
    "itemsUnlocked": [
      "Fishing Rod",
      "Copper Fishing Rod",
      "Iron Fishing Rod"
    ]
  },
  {
    "name": "Fishing Licence Level 2",
    "family": "Fishing",
    "level": 2,
    "summary": "Shows underwater creature bubbles and adds the Copper Fishing Rod recipe.",
    "cost": 1000,
    "skillNeeded": "Fishing level 5",
    "licenceNeededRaw": "Fishing Licence Level 1",
    "prereqs": [
      "Fishing Licence Level 1"
    ],
    "whatItDoes": "See bubbles made by underwater creatures.",
    "newRecipes": [
      "Copper Fishing Rod"
    ],
    "itemsUnlocked": []
  },
  {
    "name": "Fishing Licence Level 3",
    "family": "Fishing",
    "level": 3,
    "summary": "Adds the Iron Fishing Rod and Crab Pot recipes.",
    "cost": 3000,
    "skillNeeded": "Fishing level 10",
    "licenceNeededRaw": "Fishing Licence Level 2",
    "prereqs": [
      "Fishing Licence Level 2"
    ],
    "whatItDoes": "Craft Crab Pots.",
    "newRecipes": [
      "Iron Fishing Rod",
      "Crab Pot"
    ],
    "itemsUnlocked": []
  },
  {
    "name": "Fish Farming Licence Level 1",
    "family": "Fish Farming",
    "level": 1,
    "summary": "Adds the Fish Pond recipe for raising fish.",
    "cost": 2500,
    "skillNeeded": null,
    "licenceNeededRaw": "Fishing Licence Level 3 and Water Scaping Licence Level 1",
    "prereqs": [
      "Fishing Licence Level 3",
      "Water Scaping Licence Level 1"
    ],
    "whatItDoes": "Unlocks the Fish Pond recipe for breeding and farming fish.",
    "newRecipes": [
      "Fish Pond"
    ],
    "itemsUnlocked": []
  },
  {
    "name": "Excavation Licence Level 1",
    "family": "Excavation",
    "level": 1,
    "summary": "Lets you buy and use a shovel for digging.",
    "cost": 500,
    "skillNeeded": null,
    "licenceNeededRaw": null,
    "prereqs": [],
    "whatItDoes": "Buy and use shovels.",
    "newRecipes": [],
    "itemsUnlocked": [
      "Shovel"
    ]
  },
  {
    "name": "Metal Detecting Licence Level 1",
    "family": "Metal Detecting",
    "level": 1,
    "summary": "Lets you buy a Metal Detector to search for buried treasure.",
    "cost": 500,
    "skillNeeded": null,
    "licenceNeededRaw": "Excavation Licence Level 1",
    "prereqs": [
      "Excavation Licence Level 1"
    ],
    "whatItDoes": "Buy a Metal Detector and search for treasure around the island.",
    "newRecipes": [],
    "itemsUnlocked": [
      "Metal Detector"
    ]
  },
  {
    "name": "Metal Detecting Licence Level 2",
    "family": "Metal Detecting",
    "level": 2,
    "summary": "Sometimes reveals a buried item with an X, though not every treasure is marked.",
    "cost": 2000,
    "skillNeeded": null,
    "licenceNeededRaw": "Metal Detecting Licence Level 1",
    "prereqs": [
      "Metal Detecting Licence Level 1"
    ],
    "whatItDoes": "Sometimes spot buried items as an X on the ground; not every buried item is marked.",
    "newRecipes": [],
    "itemsUnlocked": []
  },
  {
    "name": "Hunting Licence Level 1",
    "family": "Hunting",
    "level": 1,
    "summary": "Adds basic weapon recipes, including spears, hammers and Berley Boxes.",
    "cost": 250,
    "skillNeeded": null,
    "licenceNeededRaw": null,
    "prereqs": [],
    "whatItDoes": "Craft basic weapons.",
    "newRecipes": [
      "Basic Spear",
      "Basic Hammer",
      "Wooden Bat",
      "Croco Berley Box",
      "Devil Berley Box",
      "Shark Berley Box"
    ],
    "itemsUnlocked": []
  },
  {
    "name": "Hunting Licence Level 2",
    "family": "Hunting",
    "level": 2,
    "summary": "Adds stronger weapon recipes and opens Trapping Licence and Ted Selly visits.",
    "cost": 1000,
    "skillNeeded": "Hunting level 5",
    "licenceNeededRaw": "Hunting Licence Level 1",
    "prereqs": [
      "Hunting Licence Level 1"
    ],
    "whatItDoes": "Unlocks the Trapping Licence and Ted Selly visits.",
    "newRecipes": [
      "Copper Spear",
      "Copper Hammer",
      "Croc Teeth Bat"
    ],
    "itemsUnlocked": []
  },
  {
    "name": "Hunting Licence Level 3",
    "family": "Hunting",
    "level": 3,
    "summary": "Adds advanced weapon recipes and improves useful drops from hunted animals.",
    "cost": 3000,
    "skillNeeded": "Hunting level 10",
    "licenceNeededRaw": "Hunting Licence Level 2",
    "prereqs": [
      "Hunting Licence Level 2"
    ],
    "whatItDoes": "Hunted animals have a higher chance to drop other useful items.",
    "newRecipes": [
      "Iron Spear",
      "Iron Hammer",
      "Flaming Bat",
      "Battle Shovel",
      "Bone Bow",
      "Bone Arrow",
      "Bat Zapper"
    ],
    "itemsUnlocked": []
  },
  {
    "name": "Trapping Licence Level 1",
    "family": "Trapping",
    "level": 1,
    "summary": "Adds the Animal Collection Point and Simple Animal Trap recipes for animal rescue rewards.",
    "cost": 500,
    "skillNeeded": null,
    "licenceNeededRaw": "Hunting Licence Level 1",
    "prereqs": [
      "Hunting Licence Level 1"
    ],
    "whatItDoes": "Craft and use Animal Collection Points and Simple Animal Traps to earn rewards for safely dropping off animals.",
    "newRecipes": [
      "Animal Collection Point",
      "Simple Animal Trap"
    ],
    "itemsUnlocked": []
  },
  {
    "name": "Trapping Licence Level 2",
    "family": "Trapping",
    "level": 2,
    "summary": "Adds the advanced Animal Trap recipe and makes Domesti-Crates available.",
    "cost": 1000,
    "skillNeeded": null,
    "licenceNeededRaw": "Trapping Licence Level 1",
    "prereqs": [
      "Trapping Licence Level 1"
    ],
    "whatItDoes": "Craft advanced Animal Traps and buy Domesti-Crates.",
    "newRecipes": [
      "Animal Trap"
    ],
    "itemsUnlocked": [
      "Domesti-Crate"
    ]
  },
  {
    "name": "Farming Licence Level 1",
    "family": "Farming",
    "level": 1,
    "summary": "Opens seed and equipment purchases, plus the Grain Mill and Scarecrow recipes.",
    "cost": 250,
    "skillNeeded": null,
    "licenceNeededRaw": null,
    "prereqs": [],
    "whatItDoes": "Buy farming equipment and seeds.",
    "newRecipes": [
      "Grain Mill",
      "Scythe",
      "Scarecrow",
      "Melon Scarecrow"
    ],
    "itemsUnlocked": [
      "Hoe",
      "Watering Can",
      "Copper Watering Can",
      "Iron Watering Can",
      "Iron Hoe"
    ]
  },
  {
    "name": "Farming Licence Level 2",
    "family": "Farming",
    "level": 2,
    "summary": "Adds fertilizer making and copper farming tool recipes.",
    "cost": 1000,
    "skillNeeded": "Farming level 10",
    "licenceNeededRaw": "Farming Licence Level 1",
    "prereqs": [
      "Farming Licence Level 1"
    ],
    "whatItDoes": "Craft fertilizer.",
    "newRecipes": [
      "Copper Watering Can",
      "Copper Hoe",
      "Compost Bin",
      "Copper Scythe"
    ],
    "itemsUnlocked": []
  },
  {
    "name": "Farming Licence Level 3",
    "family": "Farming",
    "level": 3,
    "summary": "Adds iron farming tool recipes and opens the Irrigation Licence.",
    "cost": 3000,
    "skillNeeded": "Farming level 20",
    "licenceNeededRaw": "Farming Licence Level 2",
    "prereqs": [
      "Farming Licence Level 2"
    ],
    "whatItDoes": "Unlocks the Irrigation Licence.",
    "newRecipes": [
      "Iron Watering Can",
      "Iron Hoe",
      "Iron Scythe"
    ],
    "itemsUnlocked": []
  },
  {
    "name": "Irrigation Licence Level 1",
    "family": "Irrigation",
    "level": 1,
    "summary": "Adds the Sprinkler, Water Tank and Animal Shower recipes.",
    "cost": 1000,
    "skillNeeded": null,
    "licenceNeededRaw": "Farming Licence Level 3",
    "prereqs": [
      "Farming Licence Level 3"
    ],
    "whatItDoes": "Craft Sprinklers, Water Tanks and an Animal Shower.",
    "newRecipes": [
      "Sprinkler",
      "Water Tank",
      "Animal Shower"
    ],
    "itemsUnlocked": []
  },
  {
    "name": "Irrigation Licence Level 2",
    "family": "Irrigation",
    "level": 2,
    "summary": "Adds the Advanced Sprinkler recipe.",
    "cost": 4000,
    "skillNeeded": null,
    "licenceNeededRaw": "Irrigation Licence Level 1",
    "prereqs": [
      "Irrigation Licence Level 1"
    ],
    "whatItDoes": "Craft an Advanced Sprinkler.",
    "newRecipes": [
      "Advanced Sprinkler"
    ],
    "itemsUnlocked": []
  },
  {
    "name": "Handling Licence Level 1",
    "family": "Handling",
    "level": 1,
    "summary": "Lets you buy Chooks and build a Bird Coop.",
    "cost": 250,
    "skillNeeded": null,
    "licenceNeededRaw": "Farming Licence Level 1",
    "prereqs": [
      "Farming Licence Level 1"
    ],
    "whatItDoes": "Buy and raise Chooks.",
    "newRecipes": [
      "Bird Coop"
    ],
    "itemsUnlocked": []
  },
  {
    "name": "Handling Licence Level 2",
    "family": "Handling",
    "level": 2,
    "summary": "Lets you buy Vombats and build an Animal Stall.",
    "cost": 1000,
    "skillNeeded": null,
    "licenceNeededRaw": "Handling Licence Level 1",
    "prereqs": [
      "Handling Licence Level 1"
    ],
    "whatItDoes": "Buy and raise Vombats.",
    "newRecipes": [
      "Animal Stall"
    ],
    "itemsUnlocked": []
  },
  {
    "name": "Handling Licence Level 3",
    "family": "Handling",
    "level": 3,
    "summary": "Lets you buy Pleep and build an Animal Den and Silo.",
    "cost": 3000,
    "skillNeeded": null,
    "licenceNeededRaw": "Handling Licence Level 2",
    "prereqs": [
      "Handling Licence Level 2"
    ],
    "whatItDoes": "Buy and raise Pleep.",
    "newRecipes": [
      "Animal Den",
      "Silo"
    ],
    "itemsUnlocked": []
  },
  {
    "name": "Animal Processing Licence Level 1",
    "family": "Animal Processing",
    "level": 1,
    "summary": "Adds the Cheese Maker recipe for turning milk into cheese.",
    "cost": 500,
    "skillNeeded": null,
    "licenceNeededRaw": "Handling Licence Level 2",
    "prereqs": [
      "Handling Licence Level 2"
    ],
    "whatItDoes": "Unlocks the Cheese Maker recipe for processing milk.",
    "newRecipes": [
      "Cheese Maker"
    ],
    "itemsUnlocked": []
  },
  {
    "name": "Animal Processing Licence Level 2",
    "family": "Animal Processing",
    "level": 2,
    "summary": "Adds the Spinning Wheel recipe for processing wool.",
    "cost": 1000,
    "skillNeeded": null,
    "licenceNeededRaw": "Animal Processing Licence Level 1",
    "prereqs": [
      "Animal Processing Licence Level 1"
    ],
    "whatItDoes": "Unlocks the Spinning Wheel recipe for processing wool.",
    "newRecipes": [
      "Spinning Wheel"
    ],
    "itemsUnlocked": []
  },
  {
    "name": "Animal Breeding Licence Level 1",
    "family": "Animal Breeding",
    "level": 1,
    "summary": "Adds the Egg Incubator recipe for breeding Chooks.",
    "cost": 500,
    "skillNeeded": null,
    "licenceNeededRaw": "Handling Licence Level 3 and Animal Processing Licence Level 2",
    "prereqs": [
      "Handling Licence Level 3",
      "Animal Processing Licence Level 2"
    ],
    "whatItDoes": "Unlocks the Egg Incubator recipe for breeding Chooks.",
    "newRecipes": [
      "Egg Incubator"
    ],
    "itemsUnlocked": []
  },
  {
    "name": "Animal Breeding Licence Level 2",
    "family": "Animal Breeding",
    "level": 2,
    "summary": "Makes Duff Dust available to encourage animal breeding.",
    "cost": 1000,
    "skillNeeded": null,
    "licenceNeededRaw": "Animal Breeding Licence Level 1",
    "prereqs": [
      "Animal Breeding Licence Level 1"
    ],
    "whatItDoes": "Lets you buy Duff Dust, which is given to male animals to encourage breeding.",
    "newRecipes": [],
    "itemsUnlocked": []
  },
  {
    "name": "Cargo Licence Level 1",
    "family": "Cargo",
    "level": 1,
    "summary": "Adds three inventory pocket slots.",
    "cost": 500,
    "skillNeeded": null,
    "licenceNeededRaw": "Toolbelt Licence Level 1",
    "prereqs": [
      "Toolbelt Licence Level 1"
    ],
    "whatItDoes": "Adds 3 pocket slots.",
    "newRecipes": [],
    "itemsUnlocked": []
  },
  {
    "name": "Cargo Licence Level 2",
    "family": "Cargo",
    "level": 2,
    "summary": "Adds three more inventory pocket slots.",
    "cost": 2000,
    "skillNeeded": null,
    "licenceNeededRaw": "Cargo Licence Level 1",
    "prereqs": [
      "Cargo Licence Level 1"
    ],
    "whatItDoes": "Adds 3 pocket slots.",
    "newRecipes": [],
    "itemsUnlocked": []
  },
  {
    "name": "Cargo Licence Level 3",
    "family": "Cargo",
    "level": 3,
    "summary": "Adds three more inventory pocket slots.",
    "cost": 6000,
    "skillNeeded": null,
    "licenceNeededRaw": "Cargo Licence Level 2",
    "prereqs": [
      "Cargo Licence Level 2"
    ],
    "whatItDoes": "Adds 3 pocket slots.",
    "newRecipes": [],
    "itemsUnlocked": []
  },
  {
    "name": "Toolbelt Licence Level 1",
    "family": "Toolbelt",
    "level": 1,
    "summary": "Adds one toolbelt slot.",
    "cost": 250,
    "skillNeeded": null,
    "licenceNeededRaw": "Mining, Logging, Fishing and Hunting Licence Level 1",
    "prereqs": [
      "Mining Licence Level 1",
      "Logging Licence Level 1",
      "Fishing Licence Level 1",
      "Hunting Licence Level 1"
    ],
    "whatItDoes": "Adds 1 toolbelt slot.",
    "newRecipes": [],
    "itemsUnlocked": []
  },
  {
    "name": "Toolbelt Licence Level 2",
    "family": "Toolbelt",
    "level": 2,
    "summary": "Adds one more toolbelt slot.",
    "cost": 1000,
    "skillNeeded": null,
    "licenceNeededRaw": "Toolbelt Licence Level 1",
    "prereqs": [
      "Toolbelt Licence Level 1"
    ],
    "whatItDoes": "Adds 1 toolbelt slot.",
    "newRecipes": [],
    "itemsUnlocked": []
  },
  {
    "name": "Toolbelt Licence Level 3",
    "family": "Toolbelt",
    "level": 3,
    "summary": "Adds one more toolbelt slot.",
    "cost": 3000,
    "skillNeeded": null,
    "licenceNeededRaw": "Toolbelt Licence Level 2",
    "prereqs": [
      "Toolbelt Licence Level 2"
    ],
    "whatItDoes": "Adds 1 toolbelt slot.",
    "newRecipes": [],
    "itemsUnlocked": []
  },
  {
    "name": "Landscaping Licence Level 1",
    "family": "Landscaping",
    "level": 1,
    "summary": "Adds paths, steps and ramps for shaping routes around your island.",
    "cost": 250,
    "skillNeeded": null,
    "licenceNeededRaw": "Logging Licence Level 1",
    "prereqs": [
      "Logging Licence Level 1"
    ],
    "whatItDoes": "Craft paths and steps.",
    "newRecipes": [
      "Brick Path",
      "Brick Steps",
      "Cement Path",
      "Cement Steps",
      "Gum Wood Path",
      "Gum Wood Steps",
      "Hard Wood Path",
      "Hard Wood Steps",
      "Palm Wood Path",
      "Palm Wood Steps",
      "Ramp",
      "Matching Steps"
    ],
    "itemsUnlocked": []
  },
  {
    "name": "Landscaping Licence Level 2",
    "family": "Landscaping",
    "level": 2,
    "summary": "Adds several fence and gate recipes for enclosing areas.",
    "cost": 500,
    "skillNeeded": null,
    "licenceNeededRaw": "Landscaping Licence Level 1",
    "prereqs": [
      "Landscaping Licence Level 1"
    ],
    "whatItDoes": "Craft fences and gates.",
    "newRecipes": [
      "Brick Fence",
      "Cement Fence",
      "Gum Wood Fence",
      "Hard Wood Fence",
      "Palm Wood Fence",
      "Tin Fence",
      "Gum Wood Gate",
      "Hard Wood Gate",
      "Palm Wood Gate",
      "Tin Gate"
    ],
    "itemsUnlocked": []
  },
  {
    "name": "Building Licence Level 1",
    "family": "Building",
    "level": 1,
    "summary": "Adds simple bridge recipes for crossing water.",
    "cost": 250,
    "skillNeeded": null,
    "licenceNeededRaw": "Logging Licence Level 1",
    "prereqs": [
      "Logging Licence Level 1"
    ],
    "whatItDoes": "Craft bridges.",
    "newRecipes": [
      "Brick Bridge",
      "Cement Bridge",
      "Gum Wood Bridge",
      "Hard Wood Bridge",
      "Iron Bridge",
      "Palm Wood Bridge",
      "Rope Bridge",
      "Wide Brick Bridge",
      "Wide Cement Bridge",
      "Wide Gum Wood Bridge",
      "Wide Hard Wood Bridge",
      "Wide Iron Bridge",
      "Wide Palm Wood Bridge",
      "Wide Rope Bridge"
    ],
    "itemsUnlocked": []
  },
  {
    "name": "Building Licence Level 2",
    "family": "Building",
    "level": 2,
    "summary": "Adds the Windmill recipe to speed up production tasks.",
    "cost": 1000,
    "skillNeeded": null,
    "licenceNeededRaw": "Building Licence Level 1",
    "prereqs": [
      "Building Licence Level 1"
    ],
    "whatItDoes": "Build Windmills to speed up production tasks.",
    "newRecipes": [
      "Windmill"
    ],
    "itemsUnlocked": []
  },
  {
    "name": "Building Licence Level 3",
    "family": "Building",
    "level": 3,
    "summary": "Adds advanced crafting and cooking table recipes.",
    "cost": 3000,
    "skillNeeded": null,
    "licenceNeededRaw": "Building Licence Level 2",
    "prereqs": [
      "Building Licence Level 2"
    ],
    "whatItDoes": "Unlocks the Advanced Crafting Table and Advanced Cooking Table recipes.",
    "newRecipes": [
      "Advanced Crafting Table",
      "Advanced Cooking Table"
    ],
    "itemsUnlocked": []
  },
  {
    "name": "Vehicle Licence Level 1",
    "family": "Vehicle",
    "level": 1,
    "summary": "Opens water vehicles, including the Rowboat, Sail Boat and Jet Ski.",
    "cost": 1200,
    "skillNeeded": null,
    "licenceNeededRaw": null,
    "prereqs": [],
    "whatItDoes": "Buy and pilot water vehicles. The Jet Ski can be commissioned from Franklyn's Lab.",
    "newRecipes": [
      "Rowboat"
    ],
    "itemsUnlocked": [
      "Rowboat",
      "Sail Boat",
      "Jet Ski"
    ]
  },
  {
    "name": "Vehicle Licence Level 2",
    "family": "Vehicle",
    "level": 2,
    "summary": "Opens the Motor Bike and Ute for land travel.",
    "cost": 2400,
    "skillNeeded": null,
    "licenceNeededRaw": "Vehicle Licence Level 1",
    "prereqs": [
      "Vehicle Licence Level 1"
    ],
    "whatItDoes": "Buy and drive land vehicles. The Motor Bike and Ute can be commissioned from Franklyn's Lab.",
    "newRecipes": [],
    "itemsUnlocked": [
      "Motor Bike",
      "Ute"
    ]
  },
  {
    "name": "Vehicle Licence Level 3",
    "family": "Vehicle",
    "level": 3,
    "summary": "Opens the Helicopter and Hot Air Balloon for air travel.",
    "cost": 7200,
    "skillNeeded": null,
    "licenceNeededRaw": "Vehicle Licence Level 2",
    "prereqs": [
      "Vehicle Licence Level 2"
    ],
    "whatItDoes": "Buy and pilot flying vehicles. The Helicopter and Hot Air Balloon can be commissioned from Franklyn's Lab.",
    "newRecipes": [],
    "itemsUnlocked": [
      "Helicopter",
      "Hot Air Balloon"
    ]
  },
  {
    "name": "Locomotive Licence Level 1",
    "family": "Locomotive",
    "level": 1,
    "summary": "Opens the Train and recipes for building railway lines.",
    "cost": 250,
    "skillNeeded": null,
    "licenceNeededRaw": "Vehicle Licence Level 2",
    "prereqs": [
      "Vehicle Licence Level 2"
    ],
    "whatItDoes": "Buy trains and craft railway pieces. The Train can be commissioned from Franklyn's Lab.",
    "newRecipes": [
      "Railway Track",
      "Curved Railway Track",
      "Railway Bridge",
      "Switch Railway Track"
    ],
    "itemsUnlocked": [
      "Train"
    ]
  },
  {
    "name": "Commerce Licence Level 1",
    "family": "Commerce",
    "level": 1,
    "summary": "Raises sale returns by 5% and opens the Gacha Machine commission.",
    "cost": 750,
    "skillNeeded": null,
    "licenceNeededRaw": "Mining, Logging, Fishing and Hunting Licence Level 2",
    "prereqs": [
      "Mining Licence Level 2",
      "Logging Licence Level 2",
      "Fishing Licence Level 2",
      "Hunting Licence Level 2"
    ],
    "whatItDoes": "Receive 5% more when selling items. The Gacha Machine can be commissioned from Franklyn's Lab.",
    "newRecipes": [],
    "itemsUnlocked": [
      "Gacha Machine"
    ]
  },
  {
    "name": "Commerce Licence Level 2",
    "family": "Commerce",
    "level": 2,
    "summary": "Raises sale returns by 10%.",
    "cost": 3000,
    "skillNeeded": null,
    "licenceNeededRaw": "Commerce Licence Level 1",
    "prereqs": [
      "Commerce Licence Level 1"
    ],
    "whatItDoes": "Receive 10% more when selling items.",
    "newRecipes": [],
    "itemsUnlocked": []
  },
  {
    "name": "Commerce Licence Level 3",
    "family": "Commerce",
    "level": 3,
    "summary": "Raises sale returns by 15%.",
    "cost": 9000,
    "skillNeeded": null,
    "licenceNeededRaw": "Commerce Licence Level 2",
    "prereqs": [
      "Commerce Licence Level 2"
    ],
    "whatItDoes": "Receive 15% more when selling items.",
    "newRecipes": [],
    "itemsUnlocked": []
  },
  {
    "name": "Agriculture Vehicle Licence Level 1",
    "family": "Agriculture Vehicle",
    "level": 1,
    "summary": "Opens the Tractor and its Harvesting Attachment.",
    "cost": 2000,
    "skillNeeded": null,
    "licenceNeededRaw": "Farming Licence Level 3, Vehicle Licence Level 2 and Irrigation Licence Level 2",
    "prereqs": [
      "Farming Licence Level 3",
      "Vehicle Licence Level 2",
      "Irrigation Licence Level 2"
    ],
    "whatItDoes": "Buy Agricultural Vehicles and use the Harvesting Attachment. The Tractor can be commissioned from Franklyn's Lab.",
    "newRecipes": [],
    "itemsUnlocked": [
      "Tractor"
    ]
  },
  {
    "name": "Agriculture Vehicle Licence Level 2",
    "family": "Agriculture Vehicle",
    "level": 2,
    "summary": "Unlocks the Ploughing Attachment for Agricultural Vehicles.",
    "cost": 4000,
    "skillNeeded": null,
    "licenceNeededRaw": "Agriculture Vehicle Licence Level 1",
    "prereqs": [
      "Agriculture Vehicle Licence Level 1"
    ],
    "whatItDoes": "Use the Ploughing Attachment on Agricultural Vehicles.",
    "newRecipes": [],
    "itemsUnlocked": []
  },
  {
    "name": "Agriculture Vehicle Licence Level 3",
    "family": "Agriculture Vehicle",
    "level": 3,
    "summary": "Unlocks the Planting Attachment for Agricultural Vehicles.",
    "cost": 6000,
    "skillNeeded": null,
    "licenceNeededRaw": "Agriculture Vehicle Licence Level 2",
    "prereqs": [
      "Agriculture Vehicle Licence Level 2"
    ],
    "whatItDoes": "Use the Planting Attachment on Agricultural Vehicles.",
    "newRecipes": [],
    "itemsUnlocked": []
  },
  {
    "name": "Sign Writing Licence Level 1",
    "family": "Sign Writing",
    "level": 1,
    "summary": "Adds the Signwriting Table, pen and simple sign recipes.",
    "cost": 500,
    "skillNeeded": null,
    "licenceNeededRaw": "Landscaping Licence Level 2",
    "prereqs": [
      "Landscaping Licence Level 2"
    ],
    "whatItDoes": "Unlocks the Signwriting Table and simple sign recipes.",
    "newRecipes": [
      "Signwriting Table",
      "Signwriting Pen",
      "Item Sign",
      "Hand Written Sign",
      "Stone Sign",
      "Sandwich Chalkboard",
      "Floor Plaque"
    ],
    "itemsUnlocked": []
  },
  {
    "name": "Sign Writing Licence Level 2",
    "family": "Sign Writing",
    "level": 2,
    "summary": "Adds advanced signs for lettering and directions.",
    "cost": 1000,
    "skillNeeded": null,
    "licenceNeededRaw": "Sign Writing Licence Level 1",
    "prereqs": [
      "Sign Writing Licence Level 1"
    ],
    "whatItDoes": "Unlocks advanced sign recipes.",
    "newRecipes": [
      "Letter Statue (A-Z)",
      "Iron Sign",
      "Gum Wood Direction Sign",
      "Palm Wood Direction Sign",
      "Hard Wood Direction Sign",
      "Tin Direction Sign",
      "Jackaroo Crossing Sign",
      "Octagon Sign",
      "Yellow Item Sign",
      "Blue Sign",
      "White Sign"
    ],
    "itemsUnlocked": []
  },
  {
    "name": "Water Scaping Licence Level 1",
    "family": "Water Scaping",
    "level": 1,
    "summary": "Adds the Waterbed recipe for building waterfalls.",
    "cost": 1000,
    "skillNeeded": null,
    "licenceNeededRaw": "Landscaping Licence Level 2",
    "prereqs": [
      "Landscaping Licence Level 2"
    ],
    "whatItDoes": "Unlocks the Waterbed recipe, which is used to create waterfalls.",
    "newRecipes": [
      "Waterbed"
    ],
    "itemsUnlocked": []
  },
  {
    "name": "Brewing Licence Level 1",
    "family": "Brewing",
    "level": 1,
    "summary": "Adds the Billy Can Kit recipe for brewing drinks and jams.",
    "cost": 500,
    "skillNeeded": null,
    "licenceNeededRaw": "Logging Licence Level 2",
    "prereqs": [
      "Logging Licence Level 2"
    ],
    "whatItDoes": "Unlocks the Billy Can Kit recipe for brewing drinks and jams.",
    "newRecipes": [
      "Billy Can Kit"
    ],
    "itemsUnlocked": []
  },
  {
    "name": "Brewing Licence Level 2",
    "family": "Brewing",
    "level": 2,
    "summary": "Adds the Keg recipe for brewing advanced drinks.",
    "cost": 2000,
    "skillNeeded": null,
    "licenceNeededRaw": "Brewing Licence Level 1",
    "prereqs": [
      "Brewing Licence Level 1"
    ],
    "whatItDoes": "Unlocks the Keg recipe for brewing advanced drinks.",
    "newRecipes": [
      "Keg"
    ],
    "itemsUnlocked": []
  }
];

// Resolve the full prerequisite chain for a goal licence: every licence that
// must be owned first (recursively, each counted once), in the order a player
// would buy them. Returns the goal itself as the last entry in `chain`.
// A prerequisite that cannot be matched to a parsed licence (should not happen
// for any name in LICENCES, since every resolvable prereq was matched against
// the parsed set at build time) is reported in `unresolved` as text and never
// guessed into a chain entry.
function resolveChain(goalName) {
  var byName = {};
  LICENCES.forEach(function (l) { byName[l.name] = l; });

  var visited = {};
  var chain = [];
  var unresolved = [];

  function visit(name) {
    if (visited[name]) return;
    var lic = byName[name];
    if (!lic) {
      unresolved.push(name);
      return;
    }
    visited[name] = true;
    lic.prereqs.forEach(function (p) {
      if (typeof p === "string") {
        visit(p);
      } else {
        unresolved.push(p.text);
      }
    });
    chain.push(lic);
  }

  visit(goalName);

  var totalCost = chain.reduce(function (sum, l) { return sum + l.cost; }, 0);
  var skills = [];
  chain.forEach(function (l) {
    if (l.skillNeeded && skills.indexOf(l.skillNeeded) === -1) skills.push(l.skillNeeded);
  });

  return { chain: chain, totalCost: totalCost, skills: skills, unresolved: unresolved };
}

if (typeof module !== "undefined") module.exports = { LICENCES: LICENCES, resolveChain: resolveChain };
