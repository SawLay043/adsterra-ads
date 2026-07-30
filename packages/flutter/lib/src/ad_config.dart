import 'dart:math';

enum AdFormat {
  format300x250,
  format160x300,
  format728x90,
  format468x60,
  format320x50,
  format160x600,
  native;

  String get value {
    switch (this) {
      case AdFormat.format300x250:
        return '300x250';
      case AdFormat.format160x300:
        return '160x300';
      case AdFormat.format728x90:
        return '728x90';
      case AdFormat.format468x60:
        return '468x60';
      case AdFormat.format320x50:
        return '320x50';
      case AdFormat.format160x600:
        return '160x600';
      case AdFormat.native:
        return 'native';
    }
  }

  static AdFormat fromString(String val) {
    return AdFormat.values.firstWhere(
      (e) => e.value == val,
      orElse: () => AdFormat.format300x250,
    );
  }
}

enum AdLabelPosition {
  topLeft,
  topCenter,
  topRight,
  bottomLeft,
  bottomCenter,
  bottomRight;

  bool get isTop =>
      this == AdLabelPosition.topLeft ||
      this == AdLabelPosition.topCenter ||
      this == AdLabelPosition.topRight;

  bool get isBottom => !isTop;
}

class AdConfig {
  final String key;
  final double width;
  final double height;
  final bool isFluid;

  const AdConfig({
    required this.key,
    required this.width,
    required this.height,
    this.isFluid = false,
  });
}

final Map<String, AdConfig> defaultAdConfigs = {
  '300x250': const AdConfig(key: 'a63df507acd2eab9674d17bcafcb2514', width: 300, height: 250),
  '160x300': const AdConfig(key: '83f5b4a71b8b75054de5c9410db5ec31', width: 160, height: 300),
  '728x90': const AdConfig(key: '608c40ac4f99ec5b1f15de546417ccba', width: 728, height: 90),
  '468x60': const AdConfig(key: 'c85b776db3a5e6ded7f73f9f205dda69', width: 468, height: 60),
  '320x50': const AdConfig(key: '8d6509c38d17a8bb29933c4ef9cd4327', width: 320, height: 50),
  '160x600': const AdConfig(key: 'b609dd6697e15c82d9600af75401fbcc', width: 160, height: 600),
  'native': const AdConfig(key: 'a03627a5221f2054c614d3cc3e9ab09c', width: 300, height: 250, isFluid: true),
};

Map<String, String> _runtimeAdKeys = {};

void configureAds(Map<String, String> keys) {
  _runtimeAdKeys.addAll(keys);
}

void resetAdsConfig() {
  _runtimeAdKeys.clear();
}

AdConfig resolveAdConfig(AdFormat format, {String? adKey}) {
  final base = defaultAdConfigs[format.value]!;
  final resolvedKey = adKey ?? _runtimeAdKeys[format.value] ?? base.key;
  return AdConfig(
    key: resolvedKey,
    width: base.width,
    height: base.height,
    isFluid: base.isFluid,
  );
}

String createBannerId() {
  final rand = Random();
  final codeUnits = List.generate(7, (index) => rand.nextInt(26) + 97);
  return String.fromCharCodes(codeUnits);
}

String buildSrcDoc({
  required AdFormat format,
  required String provider,
  required AdConfig config,
  required String bannerId,
}) {
  const sOpen = '<script';
  const sClose = '</script>';
  final formatStr = format.value;

  final reporterScript = '''
$sOpen>
function report(type, reason) {
  if (window.FlutterChannel) {
    window.FlutterChannel.postMessage(JSON.stringify({ type: type, bannerId: '$bannerId', format: '$formatStr', provider: '$provider', reason: reason }));
  }
}
var observer = new MutationObserver(function() {
  var body = document.body;
  if (body) {
    var hasAdElement = body.querySelector('iframe') || body.querySelector('a') || body.querySelector('img');
    if (hasAdElement) {
      report('ad-load-success');
      observer.disconnect();
      clearTimeout(timeoutId);
    }
  }
});
observer.observe(document.documentElement, { childList: true, subtree: true });
var timeoutId = setTimeout(function() {
  report('ad-load-error', 'timeout');
  observer.disconnect();
}, 3000);
$sClose''';

  final slotStyle = 'width:${config.isFluid ? '100%' : '${config.width.toInt()}px'};height:${config.isFluid ? '100%' : '${config.height.toInt()}px'};';
  final docStyle = 'margin:0;padding:0;overflow:hidden;$slotStyle';

  if (formatStr == 'native') {
    return '''
<!DOCTYPE html>
<html style="$slotStyle"><head>$reporterScript</head>
<body style="$docStyle">
$sOpen async="async" data-cfasync="false" src="https://pl28807911.effectivegatecpm.com/${config.key}/invoke.js">$sClose
<div id="container-${config.key}"></div>
</body></html>''';
  }

  return '''
<!DOCTYPE html>
<html style="$slotStyle"><head>$reporterScript</head>
<body style="$docStyle">
$sOpen type="text/javascript">
atOptions = { 'key': '${config.key}', 'format': 'iframe', 'height': ${config.height.toInt()}, 'width': ${config.width.toInt()}, 'params': {} };
$sClose
$sOpen type="text/javascript" src="https://www.highperformanceformat.com/${config.key}/invoke.js">$sClose
</body></html>''';
}
