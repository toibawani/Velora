export const DEEP_ML_H = {
  id: 'extra-machine-learning-h',
  title: 'Machine Learning: Computer Vision',
  intro:
    'Computer vision is the branch of machine learning that gives machines the ability to interpret images and video. It is the field that produced the deep learning breakthrough and the field where deep learning has had its most dramatic impact.',
  topics: [
    {
      id: 'computer-vision',
      title: 'Computer Vision',
      kicker: 'Machine Learning',
      minutes: 24,
      reviewed: false,
      story:
        'In 2012, AlexNet won the ImageNet competition by a margin so large that it ended the classical era of computer vision. The system was a [[convolutional neural network]] trained on 1.2 million labelled images, and it achieved a top-5 error rate of 15.3 percent compared with 26.2 percent for the second-place traditional system. Within five years, deep learning had surpassed human performance on the ImageNet benchmark, and [[computer vision]] had been transformed from a field of hand-engineered features to a field of learned representations.\n\nToday, computer vision powers everything from smartphone photography to medical imaging to autonomous vehicles. The progress has been astonishing, but the field still struggles with the fundamental challenge that made it hard in the first place: understanding what an image actually shows, not just what patterns it contains.',
      sections: [
        {
          heading: 'The core tasks',
          body:
            'Computer vision encompasses several distinct tasks, each with its own evaluation methodology and failure modes. Image classification assigns a label to an entire image: "this is a cat." Object detection finds and localises multiple objects: "there is a cat in the top-left corner and a dog in the bottom-right." Semantic segmentation assigns a label to every pixel: "these pixels are cat, these are background." Instance segmentation distinguishes individual objects of the same class.\n\nEach task builds on the previous. Detection requires classification plus localisation. Segmentation requires detection plus pixel-level precision. The [[CNN|convolutional neural network]] architectures that solved classification were extended to detection and segmentation through variations like region-based networks, single-shot detectors and fully convolutional networks.\n\nThe modern [[transformer]] architecture has begun to displace CNNs even in vision. Vision Transformers treat image patches as tokens and apply the same attention mechanism that revolutionised NLP. This unified architecture is simpler and more general than the specialised CNN designs it replaces, though it requires more data to train.',
        },
        {
          heading: 'Why images are hard',
          body:
            'Images are high-dimensional and redundant. A 224×224 colour image has over 150,000 pixel values, but the information content is much lower because neighbouring pixels are highly correlated. Classical computer vision exploited this with hand-engineered features: SIFT for keypoints, HOG for object shapes, colour histograms for appearance. These features were designed by humans who understood what mattered; they worked but hit a ceiling.\n\nDeep learning removed the ceiling by learning features directly from data. A [[convolutional neural network]] learns its own filters: early layers detect edges and textures, middle layers detect parts and shapes, late layers detect objects. This hierarchical feature learning is why deep networks can work on raw pixels without domain-specific preprocessing.\n\nThe challenge is that images are also ambiguous and context-dependent. A photograph of a chihuahua and a muffin can be nearly identical to a pixel-level analysis; only context and world knowledge distinguish them. This is why pure pattern recognition fails on adversarial examples and why computer vision still struggles with scenes that require reasoning rather than recognition.',
        },
        {
          heading: 'The architectures that matter',
          body:
            'The [[convolutional neural network]] is the foundational architecture of modern computer vision. Its key innovation is weight sharing: the same filter slides across the entire image, detecting the same pattern everywhere. This makes CNNs translation-invariant (a cat is a cat regardless of position) and parameter-efficient (the same weights are reused at every location).\n\nResNet, introduced by Kaiming He and colleagues in 2015, solved the vanishing gradient problem in deep CNNs through residual connections: instead of learning a direct mapping, each layer learns the residual (the difference from the input). This allowed networks hundreds of layers deep and produced the first systems to surpass human performance on ImageNet.\n\nThe [[transformer]] architecture has since been adapted for vision. Vision Transformers divide images into patches, treat each patch as a token, and apply self-attention across all patches. This is less efficient than CNNs for small datasets but scales better and enables unified architectures that handle multiple modalities. The field is currently in transition from CNN-dominance to transformer-dominance, mirroring what happened in NLP.',
        },
        {
          heading: 'Applications and their limits',
          body:
            'Computer vision has produced real-world systems that are genuinely useful. Medical imaging systems can detect diabetic retinopathy, skin cancer and chest X-ray abnormalities with accuracy comparable to specialists. Autonomous vehicles use vision for lane detection, object recognition and scene understanding. Manufacturing uses vision for quality control and defect detection. Surveillance uses it for face recognition and activity recognition.\n\nBut these systems have serious limitations. Medical imaging models trained on one hospital\'s data often fail on another\'s because of differences in equipment, patient populations and imaging protocols. Autonomous vehicles still struggle with unusual situations that were rare in training data. Face recognition systems have documented accuracy disparities across demographic groups, raising serious equity concerns.\n\nThe fundamental limitation is that computer vision systems learn patterns, not understanding. They can recognise that an image contains a stop sign but cannot understand what a stop sign means or why it matters. This is why they fail on out-of-distribution examples and why they are unreliable in safety-critical applications without human oversight.',
        },
        {
          heading: 'The evaluation problem',
          body:
            'Evaluating computer vision systems is harder than evaluating text systems because the outputs are spatial and continuous. For classification, standard metrics like accuracy and [[f1 score|F1 score]] work. For detection and segmentation, the field uses [[IoU|intersection over union]] to measure overlap between predicted and ground-truth regions, and mean average precision (mAP) to summarise detection performance across confidence thresholds.\n\nBenchmark datasets like ImageNet, COCO and Cityscapes have driven progress by providing standardised evaluation, but they have also created problems. Models trained on ImageNet learn to recognise ImageNet\'s particular distribution of images, not the full diversity of visual reality. The benchmark scores that appear in papers often do not translate to real-world performance.\n\nThis is why the field is moving toward more realistic evaluation: out-of-distribution testing, adversarial robustness, fairness metrics across demographic groups, and human evaluation of edge cases. The gap between benchmark performance and real-world reliability is the central challenge facing computer vision deployment.',
        },
        {
          heading: 'Where computer vision is going',
          body:
            'Computer vision is converging with NLP through multimodal [[transformer|Transformer]] models that process images, text and audio together. Systems like GPT-4V and Claude can describe images, answer questions about them and even generate code from visual input. This unified approach is more powerful than specialised vision systems but raises new questions about evaluation and safety.\n\nThe field is also moving toward video understanding, 3D vision and embodied AI. Understanding video requires temporal reasoning that still-image models lack. 3D vision requires reasoning about geometry and spatial relationships. Embodied AI requires connecting visual perception to physical action, which is the frontier of robotics.\n\nFor practitioners, the practical questions are: which architecture for which task, how to evaluate beyond benchmarks, how to handle distribution shift, and how to deploy safely in high-stakes applications. The mathematics is accessible; the engineering is where the difficulty lives; and the safety is where the responsibility lies. Computer vision is the field where machine learning meets the physical world most directly, which is why its failures — a misread sign, a missed pedestrian, a biased face recognition — have consequences that no benchmark score can capture.',
        },
      ],
      connections: [
        'Computer vision is [[machine learning]] applied to images, and it produced the [[deep learning]] breakthrough.',
        'The [[transformer]] architecture that powers modern NLP is now being applied to vision.',
        'AI ethics applies directly: face recognition bias, surveillance concerns and autonomous vehicle safety are all computer vision ethics problems.',
      ],
      uncertainty:
        'Whether computer vision will achieve human-level scene understanding or remain a sophisticated pattern recogniser is an open question. The current evidence supports pattern recognition; the trajectory is unclear.',
      career:
        'Computer vision engineer, ML researcher, autonomous systems engineer. The field is growing faster than the supply of people who understand both the mathematics and the applications.',
      sources: [
        { label: 'He et al., "Deep Residual Learning for Image Recognition", CVPR 2016', url: 'https://arxiv.org/abs/1512.03385' },
        { label: 'Krizhevsky, Sutskever & Hinton, "ImageNet Classification with Deep Convolutional Neural Networks", NeurIPS 2012', url: 'https://proceedings.neurips.cc/paper/2012/hash/c399862d3b9d6b76c8436e924a68c45b-Abstract.html' },
        { label: 'Deng et al., "ImageNet: A Large-Scale Hierarchical Image Database", CVPR 2009', url: 'https://ieeexplore.ieee.org/document/5206848' },
      ],
    },
  ],
};
