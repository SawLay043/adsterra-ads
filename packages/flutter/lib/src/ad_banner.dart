import 'dart:convert';
import 'package:flutter/foundation.dart';
import 'package:flutter/material.dart';
import 'package:webview_flutter/webview_flutter.dart';

import 'ad_config.dart';

class AdBanner extends StatefulWidget {
  final AdFormat format;
  final String provider;
  final String? adKey;
  final String adLabel;
  final bool showAdLabel;
  final AdLabelPosition adLabelPosition;
  final bool showFallbackPlaceholder;
  final String fallbackPlaceholderText;
  final VoidCallback? onLoad;
  final VoidCallback? onError;

  const AdBanner({
    super.key,
    required this.format,
    this.provider = 'adsterra',
    this.adKey,
    this.adLabel = 'Advertisement',
    this.showAdLabel = true,
    this.adLabelPosition = AdLabelPosition.topLeft,
    this.showFallbackPlaceholder = false,
    this.fallbackPlaceholderText = 'Test advertisement',
    this.onLoad,
    this.onError,
  });

  @override
  State<AdBanner> createState() => _AdBannerState();
}

class _AdBannerState extends State<AdBanner> {
  late String _bannerId;
  late AdConfig _config;
  late String _srcDoc;
  WebViewController? _controller;
  bool _adLoaded = false;
  bool _adFailed = false;

  @override
  void initState() {
    super.initState();
    _bannerId = createBannerId();
    _initAd();
  }

  @override
  void didUpdateWidget(covariant AdBanner oldWidget) {
    super.didUpdateWidget(oldWidget);
    if (oldWidget.format != widget.format ||
        oldWidget.adKey != widget.adKey ||
        oldWidget.provider != widget.provider) {
      _initAd();
    }
  }

  void _initAd() {
    _config = resolveAdConfig(widget.format, adKey: widget.adKey);
    _srcDoc = buildSrcDoc(
      format: widget.format,
      provider: widget.provider,
      config: _config,
      bannerId: _bannerId,
    );

    if (!kIsWeb) {
      final controller = WebViewController()
        ..setJavaScriptMode(JavaScriptMode.unrestricted)
        ..setBackgroundColor(Colors.transparent)
        ..addJavaScriptChannel(
          'FlutterChannel',
          onMessageReceived: (JavaScriptMessage message) {
            _handleMessage(message.message);
          },
        )
        ..loadHtmlString(_srcDoc);

      _controller = controller;
    }
  }

  void _handleMessage(String jsonStr) {
    try {
      final data = jsonDecode(jsonStr) as Map<String, dynamic>;
      if (data['bannerId'] != _bannerId) return;

      if (data['type'] == 'ad-load-success') {
        setState(() {
          _adLoaded = true;
        });
        widget.onLoad?.call();
      } else if (data['type'] == 'ad-load-error') {
        setState(() {
          _adFailed = true;
        });
        widget.onError?.call();
      }
    } catch (_) {}
  }

  @override
  Widget build(BuildContext context) {
    if (_adFailed && !widget.showFallbackPlaceholder) {
      return const SizedBox.shrink();
    }

    final isVisible = _adLoaded || (_adFailed && widget.showFallbackPlaceholder);

    return Opacity(
      opacity: isVisible ? 1.0 : 0.0,
      child: Column(
        mainAxisSize: MainAxisSize.min,
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          if (widget.showAdLabel && widget.adLabelPosition.isTop)
            _buildLabel(),
          SizedBox(
            width: _config.width,
            height: _config.height,
            child: _adFailed && widget.showFallbackPlaceholder
                ? _buildFallback()
                : (_controller != null
                    ? WebViewWidget(controller: _controller!)
                    : const Center(child: CircularProgressIndicator.adaptive())),
          ),
          if (widget.showAdLabel && widget.adLabelPosition.isBottom)
            _buildLabel(),
        ],
      ),
    );
  }

  Widget _buildLabel() {
    return Padding(
      padding: const EdgeInsets.symmetric(vertical: 4.0),
      child: Text(
        widget.adLabel.toUpperCase(),
        style: const TextStyle(
          fontSize: 10,
          fontWeight: FontWeight.w600,
          letterSpacing: 1.0,
          color: Colors.grey,
        ),
      ),
    );
  }

  Widget _buildFallback() {
    return Container(
      decoration: BoxDecoration(
        border: Border.all(color: Colors.grey, style: BorderStyle.solid),
        borderRadius: BorderRadius.circular(4),
      ),
      padding: const EdgeInsets.all(12),
      child: Column(
        mainAxisAlignment: MainAxisAlignment.center,
        children: [
          Text(
            widget.fallbackPlaceholderText,
            style: const TextStyle(fontSize: 13, fontWeight: FontWeight.bold),
          ),
          const SizedBox(height: 4),
          Text(
            widget.format.value,
            style: const TextStyle(fontSize: 11, color: Colors.grey),
          ),
        ],
      ),
    );
  }
}
