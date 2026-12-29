// Deep-dive curriculum for the extended Atlas (categories 25 to 46 and Kashmiri studies).
// Lessons are added in batches, one module per batch.
import { DEEP_ADVANCED_A } from './lessonCasimirEffect';
import { DEEP_ADVANCED_B } from './lessonUnruhEffect';
import { DEEP_ADVANCED_C } from './lessonQuantumZenoEffect';
import { DEEP_ADVANCED_D } from './lessonAharonovBohmEffect';
import { DEEP_ADVANCED_E } from './lessonEprParadox';
import { DEEP_ADVANCED_F } from './lessonQuantumTunnelling';
import { DEEP_KASHMIR_A } from './lessonKashmiriSufism';
import { DEEP_KASHMIR_B } from './lessonKashmiriLanguage';
import { DEEP_ADVANCED_G } from './lessonQuantumDecoherence';
import { DEEP_ADVANCED_H } from './lessonHiggsField';
import { DEEP_ADVANCED_I } from './lessonVacuumEnergy';
import { DEEP_ADVANCED_J } from './lessonFalseVacuumDecay';
import { DEEP_ADVANCED_K } from './lessonLandauerPrinciple';
import { DEEP_ADVANCED_L } from './lessonWheelerDewitt';
import { DEEP_ADVANCED_M } from './lessonLoopQuantumGravity';
import { DEEP_ADVANCED_N } from './lessonBekensteinBound';
import { DEEP_ADVANCED_O } from './lessonManyWorlds';
import { DEEP_ADVANCED_P } from './lessonQuantumErrorCorrection';
import { DEEP_ADVANCED_Q } from './lessonErEpr';
import { DEEP_ADVANCED_R } from './lessonCosmicNeutrinoBackground';
import { DEEP_ADVANCED_S } from './lessonMagneticMonopoles';
import { DEEP_ADVANCED_T } from './lessonPlanckEpoch';
import { DEEP_ADVANCED_U } from './lessonCosmicCensorship';
import { DEEP_ADVANCED_V } from './lessonCausalDynamicalTriangulation';
import { DEEP_ADVANCED_W } from './lessonEmergentSpacetime';
import { DEEP_ADVANCED_X } from './lessonFirewallParadox';
import { DEEP_ADVANCED_Y } from './lessonCosmologicalConstantProblem';
import { DEEP_KASHMIR_C } from './lessonKashmiriWazwan';
import { DEEP_KASHMIR_D } from './lessonKashmirShaivism';
import { DEEP_KASHMIR_E } from './lessonLalDed';
import { DEEP_KASHMIR_F } from './lessonRajatarangini';
import { DEEP_KASHMIR_G } from './lessonPashmina';
import { DEEP_KASHMIR_H } from './lessonKashmiriPanditExodus';
import { DEEP_KASHMIR_I } from './lessonKashmiriWoodenArchitecture';
import { DEEP_KASHMIR_J } from './lessonKashmiriChakri';
import { DEEP_KASHMIR_K } from './lessonKangri';
import { DEEP_KASHMIR_L } from './lessonAmarnath';
import { DEEP_COGNITIVE_A } from './lessonPredictiveCoding';
import { DEEP_COGNITIVE_B } from './lessonChangeBlindness';
import { DEEP_COGNITIVE_C } from './lessonInattentionalBlindness';
import { DEEP_COGNITIVE_D } from './lessonRubberHand';
import { DEEP_COGNITIVE_E } from './lessonMcGurkEffect';
import { DEEP_COGNITIVE_F } from './lessonStroopEffect';
import { DEEP_COGNITIVE_G } from './lessonBlindsight';
import { DEEP_COGNITIVE_H } from './lessonSpatialNeglect';
import { DEEP_COGNITIVE_I } from './lessonBindingProblem';
import { DEEP_COGNITIVE_J } from './lessonCocktailPartyEffect';
import { DEEP_COGNITIVE_K } from './lessonPhantomVibration';
import { DEEP_COGNITIVE_L } from './lessonContinuityIllusion';
import { DEEP_COGNITIVE_M } from './lessonAttentionalBlink';
import { DEEP_COGNITIVE_N } from './lessonHapticPerception';
import { DEEP_COGNITIVE_O } from './lessonMemoryConsolidation';
import { DEEP_COGNITIVE_P } from './lessonStateDependentMemory';
import { DEEP_COGNITIVE_Q } from './lessonTipOfTheTongue';
import { DEEP_COGNITIVE_R } from './lessonSourceMonitoring';
import { DEEP_COGNITIVE_S } from './lessonPositivityEffect';
import { DEEP_COGNITIVE_T } from './lessonDoorwayEffect';
import { DEEP_COGNITIVE_U } from './lessonEndowmentEffect';
import { DEEP_COGNITIVE_V } from './lessonPeakEndRule';
import { DEEP_COGNITIVE_W } from './lessonAffectiveForecasting';
import { DEEP_COGNITIVE_X } from './lessonFalseConsensus';
import { DEEP_COGNITIVE_Y } from './lessonExplanatoryDepth';
import { DEEP_BIOLOGY_A } from './lessonHorizontalGeneTransfer';
import { DEEP_BIOLOGY_B } from './lessonHydraImmortality';
import { DEEP_BIOLOGY_C } from './lessonKleptoplasty';
import { DEEP_BIOLOGY_D } from './lessonParasiticManipulation';
import { DEEP_BIOLOGY_E } from './lessonZombieAntFungi';
import { DEEP_BIOLOGY_F } from './lessonBdelloidRotifers';
import { DEEP_BIOLOGY_G } from './lessonEusociality';
import { DEEP_BIOLOGY_H } from './lessonMulticellularity';
import { DEEP_BIOLOGY_I } from './lessonCircadianClocks';
import { DEEP_BIOLOGY_J } from './lessonBioluminescence';
import { DEEP_BIOLOGY_K } from './lessonQuorumSensing';
import { DEEP_BIOLOGY_L } from './lessonWoodWideWeb';
import { DEEP_BIOLOGY_M } from './lessonAnimalNavigation';
import { DEEP_BIOLOGY_N } from './lessonCryptobiosis';
import { DEEP_BIOLOGY_O } from './lessonVenomEvolution';
import { DEEP_BIOLOGY_P } from './lessonAxolotlRegeneration';
import { DEEP_BIOLOGY_Q } from './lessonInsectImmunity';
import { DEEP_BIOLOGY_R } from './lessonExtremeLongevity';
import { DEEP_BIOLOGY_S } from './lessonParthenogenesis';
import { DEEP_BIOLOGY_T } from './lessonBiologicalSex';
import { DEEP_BIOLOGY_U } from './lessonDeepSeaGigantism';
import { DEEP_BIOLOGY_V } from './lessonMimicry';
import { DEEP_BIOLOGY_W } from './lessonAnimalMigration';
import { DEEP_BIOLOGY_X } from './lessonDormancy';
import { DEEP_BIOLOGY_Y } from './lessonAntibioticResistance';
import { DEEP_BIOLOGY_Z } from './lessonCancerEvolution';
import { DEEP_BIOLOGY_AA } from './lessonEvolutionOfEye';
import { DEEP_BIOLOGY_AB } from './lessonMicrobiome';
import { DEEP_BIOLOGY_AC } from './lessonWhaleEvolution';
import { DEEP_BIOLOGY_AD } from './lessonCrispr';
import { DEEP_BIOLOGY_AE } from './lessonLactasePersistence';
import { DEEP_BIOLOGY_AF } from './lessonCephalopodIntelligence';
import { DEEP_BIOLOGY_AG } from './lessonSlimeMould';
import { DEEP_BIOLOGY_AH } from './lessonTransposons';
import { DEEP_BIOLOGY_AI } from './lessonGenomicImprinting';
import { DEEP_BIOLOGY_AJ } from './lessonCarnivorousPlants';
import { DEEP_BIOLOGY_AK } from './lessonEusocialInsects';
import { DEEP_ML_A } from './lessonGradientDescent';
import { DEEP_ML_B } from './lessonBackpropagation';
import { DEEP_ML_C } from './lessonTransformers';
import { DEEP_ML_D } from './lessonAttention';
import { DEEP_ML_E } from './lessonLLM';
import { DEEP_ML_F } from './lessonRL';
import { DEEP_ML_G } from './lessonDeepLearning';
import { DEEP_ML_H } from './lessonComputerVision';
import { DEEP_ML_I } from './lessonNLP';
import { DEEP_ML_J } from './lessonMachineLearning';
import { DEEP_ML_K } from './lessonNeuralNetwork';
import { DEEP_ML_L } from './lessonGenerativeModel';
import { DEEP_ML_M } from './lessonMLOps';
import { DEEP_ML_N } from './lessonAIEthics';
import { DEEP_ML_O } from './lessonModelEvaluation';
import { DEEP_ML_P } from './lessonCapstone';
import { DEEP_ML_Q } from './lessonStatistics';
import { DEEP_ANCIENT_A } from './lessonRomanConcrete';
import { DEEP_ANCIENT_B } from './lessonGreekAutomata';
import { DEEP_ANCIENT_C } from './lessonArchimedesScrew';
import { DEEP_ANCIENT_D } from './lessonBaghdadBattery';
import { DEEP_ANCIENT_E } from './lessonAntikythera';
import { DEEP_ANCIENT_F } from './lessonWaterClocks';
import { DEEP_ANCIENT_G } from './lessonAqueducts';
import { DEEP_ANCIENT_H } from './lessonIncaMasonry';
import { DEEP_ANCIENT_I } from './lessonDamascusSteel';
import { DEEP_ANCIENT_J } from './lessonLostMetallurgy';
import { DEEP_ANCIENT_K } from './lessonIronPillar';
import { DEEP_ANCIENT_L } from './lessonStepwells';
import { DEEP_ANCIENT_M } from './lessonEarthquakeArch';
import { DEEP_ANCIENT_N } from './lessonGobekliTepe';
import { DEEP_ANCIENT_O } from './lessonQanats';
import { DEEP_ANCIENT_P } from './lessonPaper';
import { DEEP_ANCIENT_Q } from './lessonZero';
import { DEEP_ANCIENT_R } from './lessonClocks';
import { DEEP_ANCIENT_S } from './lessonIslamicAstro';
import { DEEP_ANCIENT_T } from './lessonWaterMgmt';
import { DEEP_ANCIENT_U } from './lessonAlchemy';
import { DEEP_ANCIENT_V } from './lessonShipbuilding';
import { DEEP_ANCIENT_W } from './lessonTempleMath';
import { DEEP_LING_A } from './lessonPiraha';
import { DEEP_LING_B } from './lessonWhistled';
import { DEEP_LING_C } from './lessonSentinelese';
import { DEEP_LING_D } from './lessonProtoIE';
import { DEEP_LING_E } from './lessonEtruscan';
import { DEEP_LING_F } from './lessonRongorongo';
import { DEEP_LING_G } from './lessonPhaistos';
import { DEEP_LING_H } from './lessonLinearA';
import { DEEP_LING_I } from './lessonLinearB';
import { DEEP_LING_J } from './lessonSignLang';
import { DEEP_LING_K } from './lessonPidgin';
import { DEEP_LING_L } from './lessonAnimalComm';
import { DEEP_LING_M } from './lessonColour';
import { DEEP_LING_N } from './lessonSapirWhorf';
import { DEEP_LING_O } from './lessonBrahmi';
import { DEEP_LING_P } from './lessonSanskrit';
import { DEEP_LING_Q } from './lessonWriting';
import { DEEP_LING_R } from './lessonNicaraguan';
import { DEEP_LING_S } from './lessonEuphemism';
import { DEEP_LING_T } from './lessonCodeSwitch';
import { DEEP_LING_U } from './lessonInternetSlang';
import { DEEP_LING_V } from './lessonAlphabet';
import { DEEP_LING_W } from './lessonEndangered';
import { DEEP_LING_X } from './lessonKlingon';
import { DEEP_LING_Y } from './lessonVoynich';
import { DEEP_ANCIENT_REMAINING } from './lessonAncientRemaining'
import { DEEP_LING_REMAINING } from './lessonLingRemaining'
import { DEEP_LAW_REMAINING } from './lessonLawForensicsRemaining'
import { DEEP_OCEAN_REMAINING } from './lessonOceanRemaining'
import { DEEP_ARCH_REMAINING } from './lessonArchRemaining'
import { DEEP_FOOD_REMAINING } from './lessonFoodRemaining'
import { DEEP_EDU_REMAINING } from './lessonEduRemaining'
import { DEEP_HUMANORIGINS_REMAINING } from './lessonHumanOriginsRemaining'
import { DEEP_MEDIA_REMAINING } from './lessonMediaRemaining'
import { DEEP_SPACE_REMAINING } from './lessonSpaceRemaining'
import { DEEP_PHIL_REMAINING } from './lessonPhilRemaining'
import { DEEP_HIDDENHIST_REMAINING } from './lessonHiddenHistRemaining'
import { DEEP_NATURAL_REMAINING } from './lessonNaturalRemaining'
import { DEEP_ECON_REMAINING } from './lessonEconRemaining'
import { DEEP_CS_REMAINING } from './lessonCsRemaining'
import { DEEP_TIMEMEM_REMAINING } from './lessonTimeMemRemaining'
import { DEEP_CIV_REMAINING } from './lessonCivRemaining'
import { DEEP_OBSCURE_REMAINING } from './lessonObscureRemaining'
import { DEEP_STRANGE_REMAINING } from './lessonStrangeRemaining'

export const DEEP_DIVES_CURRICULUM = {
  name: 'Deep Dives',
  description: 'Specialised topics across advanced physics, cognition, life, history, culture and more.',
  modules: [
    DEEP_ADVANCED_A,
    DEEP_ADVANCED_B,
    DEEP_ADVANCED_C,
    DEEP_ADVANCED_D,
    DEEP_ADVANCED_E,
    DEEP_ADVANCED_F,
    DEEP_KASHMIR_A,
    DEEP_KASHMIR_B,
    DEEP_ADVANCED_G,
    DEEP_ADVANCED_H,
    DEEP_ADVANCED_I,
    DEEP_ADVANCED_J,
    DEEP_ADVANCED_K,
    DEEP_ADVANCED_L,
    DEEP_ADVANCED_M,
    DEEP_ADVANCED_N,
    DEEP_ADVANCED_O,
    DEEP_ADVANCED_P,
    DEEP_ADVANCED_Q,
    DEEP_ADVANCED_R,
    DEEP_ADVANCED_S,
    DEEP_ADVANCED_T,
    DEEP_ADVANCED_U,
    DEEP_ADVANCED_V,
    DEEP_ADVANCED_W,
    DEEP_ADVANCED_X,
    DEEP_ADVANCED_Y,
    DEEP_KASHMIR_C,
    DEEP_KASHMIR_D,
    DEEP_KASHMIR_E,
    DEEP_KASHMIR_F,
    DEEP_KASHMIR_G,
    DEEP_KASHMIR_H,
    DEEP_KASHMIR_I,
    DEEP_KASHMIR_J,
    DEEP_KASHMIR_K,
    DEEP_KASHMIR_L,
    DEEP_COGNITIVE_A,
    DEEP_COGNITIVE_B,
    DEEP_COGNITIVE_C,
    DEEP_COGNITIVE_D,
    DEEP_COGNITIVE_E,
    DEEP_COGNITIVE_F,
    DEEP_COGNITIVE_G,
    DEEP_COGNITIVE_H,
    DEEP_COGNITIVE_I,
    DEEP_COGNITIVE_J,
    DEEP_COGNITIVE_K,
    DEEP_COGNITIVE_L,
    DEEP_COGNITIVE_M,
    DEEP_COGNITIVE_N,
    DEEP_COGNITIVE_O,
    DEEP_COGNITIVE_P,
    DEEP_COGNITIVE_Q,
    DEEP_COGNITIVE_R,
    DEEP_COGNITIVE_S,
    DEEP_COGNITIVE_T,
    DEEP_COGNITIVE_U,
    DEEP_COGNITIVE_V,
    DEEP_COGNITIVE_W,
    DEEP_COGNITIVE_X,
    DEEP_COGNITIVE_Y,
    DEEP_BIOLOGY_A,
    DEEP_BIOLOGY_B,
    DEEP_BIOLOGY_C,
    DEEP_BIOLOGY_D,
    DEEP_BIOLOGY_E,
    DEEP_BIOLOGY_F,
    DEEP_BIOLOGY_G,
    DEEP_BIOLOGY_H,
    DEEP_BIOLOGY_I,
    DEEP_BIOLOGY_J,
    DEEP_BIOLOGY_K,
    DEEP_BIOLOGY_L,
    DEEP_BIOLOGY_M,
    DEEP_BIOLOGY_N,
    DEEP_BIOLOGY_O,
    DEEP_BIOLOGY_P,
    DEEP_BIOLOGY_Q,
    DEEP_BIOLOGY_R,
    DEEP_BIOLOGY_S,
    DEEP_BIOLOGY_T,
    DEEP_BIOLOGY_U,
    DEEP_BIOLOGY_V,
    DEEP_BIOLOGY_W,
    DEEP_BIOLOGY_X,
    DEEP_BIOLOGY_Y,
    DEEP_BIOLOGY_Z,
    DEEP_BIOLOGY_AA,
    DEEP_BIOLOGY_AB,
    DEEP_BIOLOGY_AC,
    DEEP_BIOLOGY_AD,
    DEEP_BIOLOGY_AE,
    DEEP_BIOLOGY_AF,
    DEEP_BIOLOGY_AG,
    DEEP_BIOLOGY_AH,
    DEEP_BIOLOGY_AI,
    DEEP_BIOLOGY_AJ,
    DEEP_BIOLOGY_AK,
    DEEP_ML_A,
    DEEP_ML_B,
    DEEP_ML_C,
    DEEP_ML_D,
    DEEP_ML_E,
    DEEP_ML_F,
    DEEP_ML_G,
    DEEP_ML_H,
    DEEP_ML_I,
    DEEP_ML_J,
    DEEP_ML_K,
    DEEP_ML_L,
    DEEP_ML_M,
    DEEP_ML_N,
    DEEP_ML_O,
    DEEP_ML_P,
    DEEP_ML_Q,
    DEEP_ANCIENT_A,
    DEEP_ANCIENT_B,
    DEEP_ANCIENT_C,
    DEEP_ANCIENT_D,
    DEEP_ANCIENT_E,
    DEEP_ANCIENT_F,
    DEEP_ANCIENT_G,
    DEEP_ANCIENT_H,
    DEEP_ANCIENT_I,
    DEEP_ANCIENT_J,
    DEEP_ANCIENT_K,
    DEEP_ANCIENT_L,
    DEEP_ANCIENT_M,
    DEEP_ANCIENT_N,
    DEEP_ANCIENT_O,
    DEEP_ANCIENT_P,
    DEEP_ANCIENT_Q,
    DEEP_ANCIENT_R,
    DEEP_ANCIENT_S,
    DEEP_ANCIENT_T,
    DEEP_ANCIENT_U,
    DEEP_ANCIENT_V,
    DEEP_ANCIENT_W,
    DEEP_LING_A,
    DEEP_LING_B,
    DEEP_LING_C,
    DEEP_LING_D,
    DEEP_LING_E,
    DEEP_LING_F,
    DEEP_LING_G,
    DEEP_LING_H,
    DEEP_LING_I,
    DEEP_LING_J,
    DEEP_LING_K,
    DEEP_LING_L,
    DEEP_LING_M,
    DEEP_LING_N,
    DEEP_LING_O,
    DEEP_LING_P,
    DEEP_LING_Q,
    DEEP_LING_R,
    DEEP_LING_S,
    DEEP_LING_T,
    DEEP_LING_U,
    DEEP_LING_V,
    DEEP_LING_W,
    DEEP_LING_X,
    DEEP_LING_Y,
    DEEP_ANCIENT_REMAINING,
    DEEP_LING_REMAINING,
    DEEP_LAW_REMAINING,
    DEEP_OCEAN_REMAINING,
    DEEP_ARCH_REMAINING,
    DEEP_FOOD_REMAINING,
    DEEP_EDU_REMAINING,
    DEEP_HUMANORIGINS_REMAINING,
    DEEP_MEDIA_REMAINING,
    DEEP_SPACE_REMAINING,
    DEEP_PHIL_REMAINING,
    DEEP_HIDDENHIST_REMAINING,
    DEEP_NATURAL_REMAINING,
    DEEP_ECON_REMAINING,
    DEEP_CS_REMAINING,
    DEEP_TIMEMEM_REMAINING,
    DEEP_CIV_REMAINING,
    DEEP_OBSCURE_REMAINING,
    DEEP_STRANGE_REMAINING,
  ],
};
