<div align="center">

<img src="assets/logo.png" alt="BJ Bank logo" width="120">

# BJ Bank

**Secure mobile banking for the quantum era**

[![Website](https://img.shields.io/badge/Website-Live-2B4EFF?style=flat-square)](https://vagnerbomjesus.github.io/BJBank.COM/)
[![Google Play](https://img.shields.io/badge/Google%20Play-v1.0.0-0E1730?style=flat-square&logo=googleplay&logoColor=white)](https://play.google.com/store/apps/details?id=com.bjbank.ipg&hl=pt_PT)
[![Platform](https://img.shields.io/badge/Android-7.0%2B-3DDC84?style=flat-square&logo=android&logoColor=white)](https://play.google.com/store/apps/details?id=com.bjbank.ipg&hl=pt_PT)
[![Size](https://img.shields.io/badge/Size-24%20MB-555?style=flat-square)](https://play.google.com/store/apps/details?id=com.bjbank.ipg&hl=pt_PT)

[Website](https://vagnerbomjesus.github.io/BJBank.COM/) &nbsp;&middot;&nbsp;
[Google Play](https://play.google.com/store/apps/details?id=com.bjbank.ipg&hl=pt_PT) &nbsp;&middot;&nbsp;
[App source code](https://github.com/VagnerBomJesus/BJBank)

</div>

---

## Overview

This repository contains the official **landing page** for BJ Bank, a mobile banking application protected with **post-quantum cryptography (PQC)**, biometric authentication and email OTP.

The site is a fully static page, hosted on **GitHub Pages**, and is bilingual: **English** (default) and **Portuguese**, switchable from the navigation bar.

## Screenshots

| Home | Transfers | Cards | Statistics |
|:---:|:---:|:---:|:---:|
| <img src="assets/screens/home.png" width="180"> | <img src="assets/screens/transferencia.png" width="180"> | <img src="assets/screens/cartoes.png" width="180"> | <img src="assets/screens/estatisticas.png" width="180"> |

## App highlights

- Fully digital account opening with guided onboarding
- National and international SEPA transfers
- Integrated MB WAY payments
- Bill payments and ATM references
- Virtual cards for online purchases
- Physical card management: block, unblock, set limits
- Automatic transaction history and categorisation
- Real-time notifications for every operation
- Biometric authentication: fingerprint and Face ID

## Security

| | |
|---|---|
| **Post-quantum cryptography** | CRYSTALS-Dilithium signatures on all communications |
| **Multi-factor authentication** | Mandatory, with biometrics and email OTP |
| **Session protection** | Automatic lock after inactivity |
| **Compliance** | PSD2 and GDPR |

## Project structure

```
index.html               main page (landing page, EN/PT)
assets/
  css/style.css          styles
  screens/               app screenshots
  logo.png               BJ Bank icon logo
  logo_bjbank.png        BJ Bank full logo
```

## Built with

- HTML5, CSS3 and vanilla JavaScript (no frameworks)
- [Font Awesome](https://fontawesome.com/) icons
- Hosted on [GitHub Pages](https://pages.github.com/)

## Deployment

The site is published automatically from the `main` branch:

1. Open **Settings > Pages** in the repository
2. Under *Build and deployment*, choose **Deploy from a branch**
3. Select the `main` branch and the `/ (root)` folder
4. Save. The site becomes available at `https://vagnerbomjesus.github.io/BJBank.COM/`

## App details

| Version | Updated | Requires | Size | Rating |
|:---:|:---:|:---:|:---:|:---:|
| 1.0.0 | 06/02/2026 | Android 7.0+ | 24 MB | PEGI 3 |

---

<div align="center">

**BJ Bank** &middot; Academic project, IPG

</div>
