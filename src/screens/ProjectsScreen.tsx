import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import Pill from '../components/Pill';
import ProjectCard from '../components/ProjectCard';
import TopBar from '../components/TopBar';
import type { ProjectId } from '../data/projects';
import { projects } from '../data/projects';
import { colors } from '../theme/colors';
import { spacing } from '../theme/layout';

type ProjectsScreenProps = {
  onBack: () => void;
  onSelectProject: (projectId: ProjectId) => void;
};

function ProjectsScreen({ onBack, onSelectProject }: ProjectsScreenProps) {
  return (
    <SafeAreaView style={styles.safeArea}>
      <TopBar title="Projects" eyebrow="Case studies" onBack={onBack} />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <View style={styles.header}>
          <Text style={styles.title}>Three polished mobile builds.</Text>
          <Text style={styles.description}>
            Each card focuses on product behavior, user flow, and implementation
            details that matter in a production Android app.
          </Text>
          <View style={styles.pillRow}>
            <Pill label="Cards" tone={colors.cyan} />
            <Pill label="Details" tone={colors.amber} />
            <Pill label="Demos" tone={colors.rose} />
          </View>
        </View>

        <View style={styles.list}>
          {projects.map(project => (
            <ProjectCard
              key={project.id}
              project={project}
              onPress={() => onSelectProject(project.id)}
            />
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
    gap: spacing.xl,
  },
  header: {
    gap: spacing.md,
  },
  title: {
    color: colors.text,
    fontSize: 30,
    lineHeight: 36,
    fontWeight: '900',
  },
  description: {
    color: colors.textMuted,
    fontSize: 15,
    lineHeight: 23,
  },
  pillRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  list: {
    gap: spacing.lg,
  },
});

export default ProjectsScreen;
