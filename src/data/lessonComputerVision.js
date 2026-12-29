export const DEEP_ML_H = {
  id: 'extra-machine-learning-h',
  title: 'Machine Learning: Computer Vision',
  intro:
    'Computer vision is the field of study that enables computers to interpret and understand visual information from images, videos, and other visual inputs. Computer vision tasks include image classification, object detection, and image segmentation.',
  topics: [
    {
      id: 'computer-vision',
      title: 'Computer Vision',
      kicker: 'Machine Learning',
      minutes: 24,
      reviewed: false,
      story:
        'Computer vision is about teaching machines to see. [[computer vision]] systems process visual information and extract meaning. From recognizing faces in photos to detecting objects in self-driving cars, computer vision systems process visual information and extract meaning. The field has been transformed by deep learning, which has made it possible to achieve human-level performance on many visual tasks. The key challenge is that images are just arrays of numbers to a computer, and the model must learn to recognize patterns in those numbers that correspond to real-world objects.',
      sections: [
        {
          heading: 'Image classification',
          body:
            'Image classification is the task of assigning a label to an image. Given a picture of a cat, the model outputs "cat". Convolutional neural networks (CNNs) are the standard architecture for this task. They learn hierarchical features: early layers detect edges and textures, while later layers detect shapes and objects. Training requires labeled images, and the model learns by minimizing the classification error.',
        },
        {
          heading: 'Object detection',
          body:
            'Object detection goes beyond classification by also locating objects in an image. The model outputs bounding boxes around each object and a class label for each box. Popular architectures include YOLO (You Only Look Once) and Faster R-CNN. These models use anchor boxes or region proposals to find objects efficiently.',
        },
        {
          heading: 'Image segmentation',
          body:
            'Image segmentation assigns a class label to every pixel in an image. Semantic segmentation labels each pixel by its object class. Instance segmentation additionally distinguishes between different instances of the same class. U-Net and Mask R-CNN are popular architectures for segmentation tasks.',
        },
      ],
      connections: [
        'Computer vision relies heavily on deep learning and CNNs.',
        'It enables applications like self-driving cars and medical imaging.',
      ],
      uncertainty:
        'The optimal balance between accuracy and speed is still an active research area.',
      career:
        'Computer vision researchers, machine learning engineers, and anyone working on visual AI systems.',
      sources: [
        { label: 'Wikipedia, "Computer vision"', url: 'https://en.wikipedia.org/wiki/Computer_vision' },
        { label: 'Krizhevsky et al., ImageNet Classification with Deep CNNs', url: 'https://proceedings.neurips.cc/paper/2012/file/c399862d3b9d6b76c8436e924a6e845b-Paper.pdf' },
      ],
    },
  ],
};