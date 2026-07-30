# flutter_adsterra_ad

Adsterra banner ad components for Flutter apps on iOS, Android, and Web.

## Installation

Add `flutter_adsterra_ad` to your `pubspec.yaml`:

```yaml
dependencies:
  flutter_adsterra_ad: ^0.1.4
```

## Quick Start

```dart
import 'package:flutter/material.dart';
import 'package:flutter_adsterra_ad/flutter_adsterra_ad.dart';

void main() {
  // Global ad keys configuration
  configureAds({
    '300x250': 'YOUR_300x250_KEY',
    '728x90': 'YOUR_728x90_KEY',
  });

  runApp(const MyApp());
}

class MyApp extends StatelessWidget {
  const MyApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      home: Scaffold(
        appBar: AppBar(title: const Text('Adsterra Ads in Flutter')),
        body: const Center(
          child: Column(
            mainAxisAlignment: MainAxisAlignment.center,
            children: [
              AdBanner(
                format: AdFormat.format300x250,
                showAdLabel: true,
                showFallbackPlaceholder: true,
              ),
              SizedBox(height: 20),
              AdContainer(
                format: AdFormat.format728x90,
                showAdLabel: false,
              ),
            ],
          ),
        ),
      ),
    );
  }
}
```
