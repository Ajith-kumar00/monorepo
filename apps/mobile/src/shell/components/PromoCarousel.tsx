
import React, { useState } from 'react';
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
} from 'react-native';
import type { PromoBanner } from '../../micro-apps/universal-dining/types';

interface Props {
  banners: PromoBanner[];
  onBannerPress: (deepLink: string) => void;
}

function PromoCarousel({ banners, onBannerPress }: Props) {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false}>
      {banners.map((banner) => (
        <TouchableOpacity
          key={banner.bannerId}
          style={styles.banner}
          onPress={() => onBannerPress(banner.deepLink)}
        >
          {banner.imageUrl && !failedImages[banner.bannerId] ? (
            <Image
              source={{ uri: banner.imageUrl }}
              style={styles.bannerImage}
              resizeMode="cover"
              onError={() =>
                setFailedImages((current) => ({
                  ...current,
                  [banner.bannerId]: true,
                }))
              }
            />
          ) : null}
          <Text style={styles.title}>{banner.title}</Text>
          <Text style={styles.subtitle}>Book your experience →</Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}

export default React.memo(PromoCarousel);

const styles = StyleSheet.create({
  banner: {
    width: 300,
    minHeight: 130,
    backgroundColor: '#263C70',
    borderRadius: 16,
    padding: 20,
    marginRight: 12,
    justifyContent: 'center',
  },
  bannerImage: {
    width: '100%',
    height: 72,
    borderRadius: 10,
    marginBottom: 12,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
  },
  subtitle: {
    color: '#FFFFFF',
    marginTop: 12,
    fontSize: 13,
  },
});
