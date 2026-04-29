import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import Pill from '../components/Pill';
import PrimaryButton from '../components/PrimaryButton';
import ScreenshotMockup from '../components/ScreenshotMockup';
import TopBar from '../components/TopBar';
import type { Project } from '../data/projects';
import { colors, shadows } from '../theme/colors';
import { radius, spacing } from '../theme/layout';
import { openExternalUrl } from '../utils/openExternalUrl';

type ProjectDetailScreenProps = {
  project: Project;
  onBack: () => void;
  onContact: (projectTitle: string) => void;
};

function ProjectDetailScreen({
  project,
  onBack,
  onContact,
}: ProjectDetailScreenProps) {
  return (
    <SafeAreaView style={styles.safeArea}>
      <TopBar title={project.title} eyebrow="Project detail" onBack={onBack} />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <View style={[styles.heroCard, { borderTopColor: project.accent }]}>
          <View style={styles.heroHeader}>
            <View style={[styles.brandRing, { borderColor: project.accent }]}>
              <View style={[styles.brandDot, { backgroundColor: project.accent }]} />
            </View>
            <View style={styles.heroCopy}>
              <Text style={styles.category}>{project.category}</Text>
              <Text style={styles.title}>{project.title}</Text>
            </View>
          </View>
          <Text style={styles.description}>{project.description}</Text>
          <View style={styles.pillRow}>
            {project.highlights.map(highlight => (
              <Pill key={highlight} label={highlight} tone={project.accent} />
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Screenshots</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.screenshotRow}
          >
            {project.screenshots.map(screenshot => (
              <ScreenshotMockup
                key={screenshot.title}
                screenshot={screenshot}
                accent={project.accent}
              />
            ))}
          </ScrollView>
        </View>

        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Features</Text>
          <View style={styles.featureList}>
            {project.features.map(feature => (
              <View key={feature} style={styles.featureRow}>
                <View
                  style={[styles.featureBullet, { backgroundColor: project.accent }]}
                />
                <Text style={styles.featureText}>{feature}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Tech Stack</Text>
          <View style={styles.stackRow}>
            {project.techStack.map(tech => (
              <View key={tech} style={styles.stackChip}>
                <Text style={styles.stackText}>{tech}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.ctaCard}>
          <Text style={styles.ctaTitle}>Interested in a similar build?</Text>
          <Text style={styles.ctaText}>
            Open the demo search or start a WhatsApp conversation about this
            project.
          </Text>
          <View style={styles.ctaButtons}>
            <PrimaryButton
              label="Open Demo"
              onPress={() => openExternalUrl(project.demoUrl)}
              accent={project.accent}
              style={styles.ctaButton}
            />
            <PrimaryButton
              label="WhatsApp"
              onPress={() => onContact(project.title)}
              variant="outline"
              style={styles.ctaButton}
            />
          </View>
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
    gap: spacing.xl,
  },
  heroCard: {
    padding: spacing.xl,
    borderRadius: radius.xl,
    borderWidth: 1,
    borderTopWidth: 4,
    borderColor: colors.border,
    backgroundColor: colors.panel,
    gap: spacing.lg,
    ...shadows.card,
  },
  heroHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  brandRing: {
    width: 58,
    height: 58,
    borderRadius: radius.lg,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.panelRaised,
  },
  brandDot: {
    width: 28,
    height: 28,
    borderRadius: radius.pill,
  },
  heroCopy: {
    flex: 1,
  },
  category: {
    color: colors.textDim,
    fontSize: 12,
    fontWeight: '800',
    marginBottom: spacing.xs,
  },
  title: {
    color: colors.text,
    fontSize: 30,
    lineHeight: 36,
    fontWeight: '900',
  },
  description: {
    color: colors.textMuted,
    fontSize: 16,
    lineHeight: 24,
  },
  pillRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  section: {
    gap: spacing.md,
  },
  sectionTitle: {
    color: colors.text,
    fontSize: 21,
    fontWeight: '900',
  },
  screenshotRow: {
    gap: spacing.md,
    paddingRight: spacing.lg,
  },
  sectionCard: {
    padding: spacing.lg,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.borderSoft,
    backgroundColor: colors.panel,
    gap: spacing.lg,
  },
  featureList: {
    gap: spacing.md,
  },
  featureRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.md,
  },
  featureBullet: {
    width: 9,
    height: 9,
    marginTop: 7,
    borderRadius: radius.pill,
  },
  featureText: {
    flex: 1,
    color: colors.textMuted,
    fontSize: 15,
    lineHeight: 23,
  },
  stackRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  stackChip: {
    minHeight: 36,
    paddingHorizontal: spacing.md,
    borderRadius: radius.sm,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.panelRaised,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stackText: {
    color: colors.text,
    fontSize: 13,
    fontWeight: '800',
  },
  ctaCard: {
    padding: spacing.xl,
    borderRadius: radius.xl,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.panelRaised,
    gap: spacing.md,
  },
  ctaTitle: {
    color: colors.text,
    fontSize: 22,
    fontWeight: '900',
  },
  ctaText: {
    color: colors.textMuted,
    fontSize: 15,
    lineHeight: 22,
  },
  ctaButtons: {
    flexDirection: 'row',
    gap: spacing.md,
    marginTop: spacing.sm,
  },
  ctaButton: {
    flex: 1,
  },
});

export default ProjectDetailScreen;
