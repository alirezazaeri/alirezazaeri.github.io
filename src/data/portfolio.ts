import dogBreedImage from '../assets/projects/dog-breed-model-comparison.png'
import flowerImage from '../assets/projects/flower-model-comparison.png'
import adhdDataImage from '../assets/projects/adhd-model-comparison.png'
import adhdXaiImage from '../assets/projects/adhd-shap-summary.png'
import dogHome from '../assets/apps/dog-home.png'
import dogResult from '../assets/apps/dog-result.png'
import flowerHome from '../assets/apps/flower-home.png'
import flowerResult from '../assets/apps/flower-result.png'

export type PortfolioItem = {
  title: string
  category: 'Machine learning' | 'Explainable AI' | 'Android application'
  description: string
  tags: string[]
  repositoryUrl: string
  googlePlayUrl?: string
  images: { src: string; alt: string }[]
  sourceRepository: string
}

export const projects: PortfolioItem[] = [
  {
    title: 'Dog Breed Recognition',
    category: 'Machine learning',
    description: 'A computer vision project comparing classical and deep learning approaches, including Random Forest, EfficientNetB0, MobileNetV2 and NASNetMobile, with TensorFlow Lite deployment preparation.',
    tags: ['Python', 'TensorFlow', 'MobileNetV2', 'EfficientNetB0', 'TensorFlow Lite'],
    repositoryUrl: 'https://github.com/alirezazaeri/Dog-Breed-Recognition',
    images: [{ src: dogBreedImage, alt: 'Model performance comparison from the Dog Breed Recognition repository' }],
    sourceRepository: 'Dog-Breed-Recognition',
  },
  {
    title: 'Flower Classification',
    category: 'Machine learning',
    description: 'A 102-class flower recognition framework using transfer learning, CNN feature extraction, MobileNetV2, NASNetMobile, VGG16, XGBoost and TensorFlow Lite conversion.',
    tags: ['Python', 'Keras', 'XGBoost', 'Transfer Learning', 'TensorFlow Lite'],
    repositoryUrl: 'https://github.com/alirezazaeri/Flower-Classification',
    images: [{ src: flowerImage, alt: 'Model comparison chart from the Flower Classification repository' }],
    sourceRepository: 'Flower-Classification',
  },
  {
    title: 'ADHD Data Science & Machine Learning',
    category: 'Machine learning',
    description: 'Developed a Data Science and Machine Learning solution for ADHD classification using neuroimaging and demographic data, focusing on model evaluation, hyperparameter optimization, cross-validation, and fairness analysis.',
    tags: ['Python', 'Scikit-learn', 'CatBoost', 'Cross-validation', 'Neuroimaging'],
    repositoryUrl: 'https://github.com/alirezazaeri/ADHD-Data-Science-ML',
    images: [{ src: adhdDataImage, alt: 'Model comparison heatmap from the ADHD Data Science and Machine Learning repository' }],
    sourceRepository: 'ADHD-Data-Science-ML',
  },
  {
    title: 'ADHD Explainable AI',
    category: 'Explainable AI',
    description: 'An explainable machine learning framework for ADHD classification using neuroimaging, psychometric and demographic data, with SHAP, Kernel PCA, model evaluation and subgroup analysis.',
    tags: ['Python', 'SHAP', 'Kernel PCA', 'XGBoost', 'LightGBM'],
    repositoryUrl: 'https://github.com/alirezazaeri/ADHD-Explainable-AI',
    images: [{ src: adhdXaiImage, alt: 'SHAP feature summary from the ADHD Explainable AI repository' }],
    sourceRepository: 'ADHD-Explainable-AI',
  },
]

export const applications: PortfolioItem[] = [
  {
    title: 'Dog Breed Identifier',
    category: 'Android application',
    description: 'An Android dog breed identification application using Kotlin, Jetpack Compose and TensorFlow Lite for on-device inference, with model preprocessing, label mapping, latency measurement and NNAPI support.',
    tags: ['Kotlin', 'Jetpack Compose', 'TensorFlow Lite', 'NNAPI', 'On-device Inference'],
    repositoryUrl: 'https://github.com/alirezazaeri/Dog-Breed-Identifier-Android',
    googlePlayUrl: 'https://play.google.com/store/apps/details?id=com.zaeri.sabourinia.dogbreedidentifier',
    images: [
      { src: dogHome, alt: 'Dog Breed Identifier Android application home screen' },
      { src: dogResult, alt: 'Dog Breed Identifier prediction result screen' },
    ],
    sourceRepository: 'Dog-Breed-Identifier-Android',
  },
  {
    title: 'Flower App',
    category: 'Android application',
    description: 'An offline Android flower identification application using Kotlin, Jetpack Compose, MobileNetV2 and TensorFlow Lite for 102-class on-device flower recognition.',
    tags: ['Kotlin', 'Android', 'Jetpack Compose', 'MobileNetV2', 'Offline Inference'],
    repositoryUrl: 'https://github.com/alirezazaeri/FlowerApp',
    googlePlayUrl: 'https://play.google.com/store/apps/details?id=com.zaeri.sabourinia.flowerapp',
    images: [
      { src: flowerHome, alt: 'Flower App Android application welcome screen' },
      { src: flowerResult, alt: 'Flower App identification result screen' },
    ],
    sourceRepository: 'FlowerApp',
  },
]

export const skillGroups = [
  { title: 'Programming', skills: ['Python', 'Kotlin', 'Java', 'PHP', 'SQL'] },
  { title: 'AI & Machine Learning', skills: ['TensorFlow', 'PyTorch', 'Keras', 'Scikit-learn', 'XGBoost', 'LightGBM', 'CatBoost', 'SHAP'] },
  { title: 'Data Science', skills: ['Pandas', 'NumPy', 'Matplotlib', 'Plotly'] },
  { title: 'Computer Vision & Mobile AI', skills: ['Computer Vision', 'Deep Learning', 'Transfer Learning', 'TensorFlow Lite', 'MobileNetV2', 'On-device Inference'] },
  { title: 'Android', skills: ['Android', 'Jetpack Compose', 'ViewModel', 'StateFlow', 'NNAPI'] },
  { title: 'Development Tools', skills: ['Git', 'GitHub', 'VS Code', 'Android Studio', 'Jupyter Notebook'] },
]

export const education = [
  { institution: 'University of Essex', qualification: 'MSc Computer Science', period: 'October 2024 – November 2025' },
  { institution: 'Azad University', qualification: 'Bachelor’s Degree in Accounting', period: 'September 2014 – July 2018' },
]

export const certifications = [
  ['Java Developer', 'February 2015'],
  ['Python Programming Language', 'December 2015'],
  ['PHP & MySQL', 'August 2016'],
  ['Laravel', 'February 2017'],
  ['ICDL / Microsoft Software', 'November 2018'],
  ['Web Design Fundamentals: HTML5 and CSS3', 'December 2021'],
]
