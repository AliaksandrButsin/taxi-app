import React, { useMemo, useRef } from 'react';
import { StyleSheet, View } from 'react-native';
import { WebView as NativeWebView } from 'react-native-webview';

const WebView = NativeWebView as unknown as React.ComponentType<any>;
import type { LatLng } from '../types';
import { buildMapHtml, type MapMarker } from './mapHtml';

export function CashMap({
  center,
  markers,
  route,
}: {
  center: LatLng;
  markers: MapMarker[];
  route?: LatLng[];
}) {
  const ref = useRef<{ injectJavaScript: (script: string) => void } | null>(null);
  const html = useMemo(
    () => buildMapHtml({ center, markers, route }),
    // initial HTML only; updates go through injectJavaScript
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  );

  React.useEffect(() => {
    const payload = JSON.stringify({ center, markers, route: route ?? [], zoom: 13 });
    ref.current?.injectJavaScript(`window.updateMap && window.updateMap(${payload}); true;`);
  }, [center, markers, route]);

  return (
    <View style={styles.wrap}>
      <WebView
        ref={ref}
        originWhitelist={['*']}
        source={{ html }}
        style={styles.map}
        javaScriptEnabled
        scrollEnabled={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, overflow: 'hidden', zIndex: 0 },
  map: { flex: 1, backgroundColor: '#d9e2d3' },
});
