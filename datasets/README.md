# CipherScope Datasets Directory

This directory is designated for storing raw network packet captures (PCAP/PCAPNG format) and structured dataset matrices (e.g., CSV feature maps) used for AI/ML training and testing.

## Git Ignored Files
To prevent repository bloat, all binary packet files and large capture datasets are excluded from version control via `.gitignore`.

## Layout Specifications
When deploying raw capture traces locally, place them in this folder using the following format:
* `/datasets/raw/` - Raw trace packets (e.g. `gateway_ingress_voip.pcap`).
* `/datasets/processed/` - Extracted timing matrices and feature vectors.

## Public Repositories
For testing, you can download standardized training captures from:
* [MAWI Working Group Traffic Archive](https://mawi.wide.ad.jp/mawi/)
* [CICIDS Network Security Datasets](https://www.unb.ca/cic/datasets/index.html)
