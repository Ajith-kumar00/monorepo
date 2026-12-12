
import React from 'react';
import { Text, View } from 'react-native';
import type { ShellWidget } from '../../micro-apps/universal-dining/types';
import PromoCarousel from './PromoCarousel';
import MicroAppGrid from './MicroAppGrid';

interface Props {
  widget: ShellWidget;
  onBannerPress: (deepLink: string) => void;
  onAppPress: (appId: string) => void;
}

function DynamicWidgetRenderer({
  widget,
  onBannerPress,
  onAppPress,
}: Props) {
  switch (widget.type) {
    case 'PROMO_CAROUSEL':
      return (
        <PromoCarousel
          banners={widget.data ?? []}
          onBannerPress={onBannerPress}
        />
      );

    case 'MICRO_APP_GRID':
      return (
        <MicroAppGrid
          apps={widget.apps ?? []}
          onAppPress={onAppPress}
        />
      );

    default:
      return (
        <View>
          <Text>Unsupported widget: {widget.type}</Text>
        </View>
      );
  }
}

export default React.memo(DynamicWidgetRenderer);
