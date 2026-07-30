import 'package:flutter/material.dart';
import 'package:flutter_adsterra_ad/flutter_adsterra_ad.dart';

void main() {
  configureAds({
    '300x250': 'a63df507acd2eab9674d17bcafcb2514',
    '728x90': '608c40ac4f99ec5b1f15de546417ccba',
  });

  runApp(const AdsterraExampleApp());
}

class AdsterraExampleApp extends StatelessWidget {
  const AdsterraExampleApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Adsterra Flutter Example',
      theme: ThemeData.dark(),
      home: Scaffold(
        appBar: AppBar(
          title: const Text('Adsterra Ads in Flutter'),
        ),
        body: SingleChildScrollView(
          padding: const EdgeInsets.all(16.0),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.center,
            children: [
              const Text(
                '300x250 Banner Ad',
                style: TextStyle(fontSize: 18, fontWeight: FontWeight.bold),
              ),
              const SizedBox(height: 12),
              const AdBanner(
                format: AdFormat.format300x250,
                showAdLabel: true,
                showFallbackPlaceholder: true,
              ),
              const SizedBox(height: 32),
              const Text(
                '728x90 Container Ad',
                style: TextStyle(fontSize: 18, fontWeight: FontWeight.bold),
              ),
              const SizedBox(height: 12),
              const AdContainer(
                format: AdFormat.format728x90,
                showAdLabel: false,
                showFallbackPlaceholder: true,
              ),
            ],
          ),
        ),
      ),
    );
  }
}
