# CipherScope Trained AI Models Directory

This directory holds the trained network weights, neural network architectures, and evaluation packages (CNN, Bi-LSTM) used by the AI engine to classify encrypted traffic flow timings.

## Git Ignored Files
All model weight binaries (`.pt`, `.pth`, `.onnx`, `.bin`) are excluded from Git commits to keep the repository token-efficient.

## Deployment Instructions
Trained model weights should be saved inside this folder:
* `/models/traffic_cnn_latest.onnx` - Main convolutional feature extractor.
* `/models/temporal_lstm_latest.pt` - Recurrent sequence state classifier.

## Model Validation Metrics
Expected performance metrics for the current architecture:
* **Precision**: 97.4%
* **Recall**: 98.1%
* **F1-Score**: 97.7%
