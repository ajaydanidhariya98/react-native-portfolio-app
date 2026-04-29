import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import Pill from '../components/Pill';
import PrimaryButton from '../components/PrimaryButton';
import TopBar from '../components/TopBar';
import type { ProjectId } from '../data/projects';
import { projects } from '../data/projects';
import { colors, shadows } from '../theme/colors';
import { radius, spacing } from '../theme/layout';

type HomeScreenProps = {
  onViewProjects: () => void;
  onSelectProject: (projectId: ProjectId) => void;
  onContact: () => void;
};

function HomeScreen({
  onViewProjects,
  onSelectProject,
  onContact,
}: HomeScreenProps) {
  return (
    <SafeAreaView style={styles.safeArea}>
      <TopBar title="Portfolio Showcase" eyebrow="React Native Developer" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <View style={styles.hero}>
          <View style={styles.heroTopRow}>
            <View>
              <Text style={styles.kicker}>Mobile portfolio</Text>
              <Text style={styles.title}>Building useful apps with polished UX.</Text>
            </View>
            <View style={styles.statusBadge}>
              <Text style={styles.statusText}>Available</Text>
            </View>
          </View>

          <Text style={styles.intro}>
            I am a React Native developer focused on practical product flows,
            clean interfaces, and reliable Android-ready delivery.
          </Text>

          <View style={styles.pillRow}>
            <Pill label="React Native" tone={colors.green} />
            <Pill label="Android" tone={colors.cyan} />
            <Pill label="Product UI" tone={colors.amber} />
          </View>

          <View style={styles.actionRow}>
            <PrimaryButton
              label="View Projects"
              onPress={onViewProjects}
              accent={colors.green}
              style={styles.actionButton}
            />
            <PrimaryButton
              label="WhatsApp"
              onPress={onContact}
              variant="outline"
              style={styles.actionButton}
            />
          </View>
        </View>

        <View style={styles.statsGrid}>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>3</Text>
            <Text style={styles.statLabel}>Featured builds</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>100%</Text>
            <Text style={styles.statLabel}>React Native</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>Dark</Text>
            <Text style={styles.statLabel}>Modern theme</Text>
          </View>
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Selected Work</Text>
          <Text style={styles.sectionHint}>Tap any project to inspect the build.</Text>
        </View>

        <View style={styles.previewList}>
          {projects.map(project => (
            <View key={project.id} style={styles.previewCard}>
              <View style={[styles.previewBar, { backgroundColor: project.accent }]} />
              <View style={styles.previewCopy}>
                <Text style={styles.previewTitle}>{project.title}</Text>
                <Text style={styles.previewDescription} numberOfLines={2}>
                  {project.shortDescription}
                </Text>
              </View>
              <PrimaryButton
                label="Open"
                onPress={() => onSelectProject(project.id)}
                variant="outline"
                style={styles.previewButton}
              />
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xxl,
    gap: spacing.lg,
  },
  hero: {
    padding: spacing.xl,
    borderRadius: radius.xl,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.panel,
    gap: spacing.lg,
    ...shadows.card,
  },
  heroTopRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: spacing.md,
  },
  kicker: {
    color: colors.green,
    fontSize: 13,
    fontWeight: '900',
    marginBottom: spacing.sm,
    textTransform: 'uppercase',
    letterSpacing: 0,
  },
  title: {
    maxWidth: 270,
    color: colors.text,
    fontSize: 34,
    lineHeight: 40,
    fontWeight: '900',
  },
  statusBadge: {
    minHeight: 32,
    paddingHorizontal: spacing.md,
    borderRadius: radius.pill,
    backgroundColor: colors.green,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statusText: {
    color: colors.black,
    fontSize: 12,
    fontWeight: '900',
  },
  intro: {
    color: colors.textMuted,
    fontSize: 16,
    lineHeight: 24,
  },
  pillRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  actionRow: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  actionButton: {
    flex: 1,
  },
  statsGrid: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  statCard: {
    flex: 1,
    minHeight: 92,
    padding: spacing.md,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.borderSoft,
    backgroundColor: colors.panelRaised,
    justifyContent: 'space-between',
  },
  statValue: {
    color: colors.text,
    fontSize: 22,
    fontWeight: '900',
  },
  statLabel: {
    color: colors.textDim,
    fontSize: 12,
    lineHeight: 16,
    fontWeight: '700',
  },
  sectionHeader: {
    gap: spacing.xs,
  },
  sectionTitle: {
    color: colors.text,
    fontSize: 22,
    fontWeight: '900',
  },
  sectionHint: {
    color: colors.textMuted,
    fontSize: 14,
  },
  previewList: {
    gap: spacing.md,
  },
  previewCard: {
    minHeight: 110,
    padding: spacing.md,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.borderSoft,
    backgroundColor: colors.panel,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  previewBar: {
    width: 6,
    height: '100%',
    borderRadius: radius.pill,
  },
  previewCopy: {
    flex: 1,
    gap: spacing.xs,
  },
  previewTitle: {
    color: colors.text,
    fontSize: 17,
    fontWeight: '900',
  },
  previewDescription: {
    color: colors.textMuted,
    fontSize: 13,
    lineHeight: 18,
  },
  previewButton: {
    minHeight: 42,
    paddingHorizontal: spacing.md,
  },
});

export default HomeScreen;
