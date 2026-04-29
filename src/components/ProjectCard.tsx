import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import type { Project } from '../data/projects';
import { colors, shadows } from '../theme/colors';
import { radius, spacing } from '../theme/layout';
import Pill from './Pill';

type ProjectCardProps = {
  project: Project;
  onPress: () => void;
};

function ProjectCard({ project, onPress }: ProjectCardProps) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        { borderTopColor: project.accent },
        pressed && styles.pressed,
      ]}
    >
      <View style={styles.headerRow}>
        <View style={[styles.accentBadge, { backgroundColor: project.accent }]}>
          <Text style={styles.accentText}>{project.title.charAt(0)}</Text>
        </View>
        <View style={styles.headerCopy}>
          <Text style={styles.category}>{project.category}</Text>
          <Text style={styles.title}>{project.title}</Text>
        </View>
      </View>

      <Text style={styles.description}>{project.shortDescription}</Text>

      <View style={styles.pillRow}>
        {project.highlights.map(highlight => (
          <Pill key={highlight} label={highlight} tone={project.accent} />
        ))}
      </View>

      <View style={styles.footerRow}>
        <Text style={styles.timeline}>{project.timeline}</Text>
        <Text style={[styles.action, { color: project.accent }]}>View details</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: spacing.lg,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderTopWidth: 4,
    borderColor: colors.borderSoft,
    backgroundColor: colors.panel,
    gap: spacing.md,
    ...shadows.card,
  },
  pressed: {
    opacity: 0.82,
    transform: [{ scale: 0.99 }],
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  accentBadge: {
    width: 48,
    height: 48,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  accentText: {
    color: colors.black,
    fontSize: 18,
    fontWeight: '900',
  },
  headerCopy: {
    flex: 1,
  },
  category: {
    color: colors.textDim,
    fontSize: 12,
    fontWeight: '700',
    marginBottom: 4,
  },
  title: {
    color: colors.text,
    fontSize: 22,
    fontWeight: '900',
  },
  description: {
    color: colors.textMuted,
    fontSize: 15,
    lineHeight: 22,
  },
  pillRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  footerRow: {
    minHeight: 34,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.md,
  },
  timeline: {
    color: colors.textDim,
    fontSize: 13,
    fontWeight: '700',
  },
  action: {
    fontSize: 13,
    fontWeight: '900',
  },
});

export default ProjectCard;
