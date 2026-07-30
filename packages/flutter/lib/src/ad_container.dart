import 'package:flutter/material.dart';
import 'ad_banner.dart';
import 'ad_config.dart';

class AdContainer extends StatefulWidget {
  final AdFormat format;
  final String provider;
  final String? adKey;
  final String adLabel;
  final bool showAdLabel;
  final AdLabelPosition adLabelPosition;
  final bool showFallbackPlaceholder;
  final String fallbackPlaceholderText;
  final EdgeInsetsGeometry? margin;
  final EdgeInsetsGeometry? padding;

  const AdContainer({
    super.key,
    required this.format,
    this.provider = 'adsterra',
    this.adKey,
    this.adLabel = 'Advertisement',
    this.showAdLabel = true,
    this.adLabelPosition = AdLabelPosition.topLeft,
    this.showFallbackPlaceholder = false,
    this.fallbackPlaceholderText = 'Test advertisement',
    this.margin,
    this.padding,
  });

  @override
  State<AdContainer> createState() => _AdContainerState();
}

class _AdContainerState extends State<AdContainer> {
  bool _adLoaded = false;
  bool _adFailed = false;

  @override
  Widget build(BuildContext context) {
    if (_adFailed && !widget.showFallbackPlaceholder) {
      return const SizedBox.shrink();
    }

    return Container(
      margin: widget.margin,
      padding: widget.padding,
      child: AdBanner(
        format: widget.format,
        provider: widget.provider,
        adKey: widget.adKey,
        adLabel: widget.adLabel,
        showAdLabel: widget.showAdLabel,
        adLabelPosition: widget.adLabelPosition,
        showFallbackPlaceholder: widget.showFallbackPlaceholder,
        fallbackPlaceholderText: widget.fallbackPlaceholderText,
        onLoad: () {
          setState(() {
            _adLoaded = true;
          });
        },
        onError: () {
          setState(() {
            _adFailed = true;
          });
        },
      ),
    );
  }
}
