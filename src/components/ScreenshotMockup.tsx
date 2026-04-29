import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import type { ProjectScreenshot } from '../data/projects';
import { colors } from '../theme/colors';
import { radius, spacing } from '../theme/layout';

type ScreenshotMockupProps = {
  screenshot: ProjectScreenshot;
  accent: string;
};

function ScreenshotMockup({ screenshot, accent }: ScreenshotMockupProps) {
  return (
    <View style={styles.frame}>
      <View style={styles.phone}>
        <View style={styles.statusRow}>
          <View style={styles.camera} />
          <View style={styles.statusLines}>
            <View style={styles.statusLine} />
            <View style={[styles.statusLine, styles.statusLineShort]} />
          </View>
        </View>

        <View style={[styles.heroMetric, { borderColor: accent }]}>
          <Text style={styles.metric}>{screenshot.metric}</Text>
          <Text style={styles.metricLabel}>{screenshot.title}</Text>
        </View>

        <View style={styles.chartRow}>
          {screenshot.bars.map((bar, index) => (
            <View key={`${screenshot.title}-${index}`} style={styles.barTrack}>
              <View
                style={[
                  styles.bar,
                  { height: `${bar}%`, backgroundColor: index % 2 ? colors.cyan : accent },
                ]}
              />
            </View>
          ))}
        </View>

        <View style={styles.listBlock}>
          <View style={[styles.listDot, { backgroundColor: accent }]} />
          <View style={styles.listCopy}>
            <Text style={styles.captionTitle}>{screenshot.caption}</Text>
            <View style={styles.captionLine} />
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  frame: {
    width: 212,
    height: 330,
    padding: spacing.sm,
    borderRadius: radius.xl,
    backgroundColor: colors.panelRaised,
    borderWidth: 1,
    borderColor: colors.border,
  },
  phone: {
    flex: 1,
    borderRadius: radius.lg,
    backgroundColor: colors.background,
    padding: spacing.md,
    overflow: 'hidden',
  },
  statusRow: {
    height: 28,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  camera: {
    width: 52,
    height: 8,
    borderRadius: radius.pill,
    backgroundColor: colors.panelSoft,
  },
  statusLines: {
    gap: 4,
    alignItems: 'flex-end',
  },
  statusLine: {
    width: 34,
    height: 5,
    borderRadius: radius.pill,
    backgroundColor: colors.border,
  },
  statusLineShort: {
    width: 22,
  },
  heroMetric: {
    marginTop: spacing.md,
    padding: spacing.md,
    borderRadius: radius.md,
    borderWidth: 1,
    backgroundColor: colors.panel,
  },
  metric: {
    color: colors.text,
    fontSize: 28,
    fontWeight: '900',
  },
  metricLabel: {
    color: colors.textMuted,
    fontSize: 12,
    fontWeight: '700',
    marginTop: 4,
  },
  chartRow: {
    height: 96,
    marginTop: spacing.lg,
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: spacing.sm,
  },
  barTrack: {
    flex: 1,
    height: '100%',
    justifyContent: 'flex-end',
    borderRadius: radius.pill,
    backgroundColor: colors.panel,
    overflow: 'hidden',
  },
  bar: {
    width: '100%',
    borderRadius: radius.pill,
  },
  listBlock: {
    marginTop: spacing.lg,
    padding: spacing.md,
    borderRadius: radius.md,
    backgroundColor: colors.panel,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  listDot: {
    width: 12,
    height: 12,
    borderRadius: radius.pill,
  },
  listCopy: {
    flex: 1,
    gap: 8,
  },
  captionTitle: {
    color: colors.text,
    fontSize: 12,
    fontWeight: '800',
  },
  captionLine: {
    width: '82%',
    height: 6,
    borderRadius: radius.pill,
    backgroundColor: colors.border,
  },
});

export default ScreenshotMockup;
