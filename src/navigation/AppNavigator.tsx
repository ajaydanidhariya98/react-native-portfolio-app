import React, { useEffect, useState } from 'react';
import {
  LayoutAnimation,
  Platform,
  StyleSheet,
  UIManager,
  View,
} from 'react-native';

import { getWhatsAppUrl } from '../config/contact';
import { getProjectById, projects, type ProjectId } from '../data/projects';
import HomeScreen from '../screens/HomeScreen';
import ProjectDetailScreen from '../screens/ProjectDetailScreen';
import ProjectsScreen from '../screens/ProjectsScreen';
import { colors } from '../theme/colors';
import { openExternalUrl } from '../utils/openExternalUrl';

type Route =
  | { name: 'Home' }
  | { name: 'Projects' }
  | { name: 'ProjectDetail'; projectId: ProjectId };

function enableAndroidLayoutAnimation() {
  if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
    UIManager.setLayoutAnimationEnabledExperimental(true);
  }
}

function animateTo(nextRoute: Route, setRoute: (route: Route) => void) {
  LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
  setRoute(nextRoute);
}

function AppNavigator() {
  const [route, setRoute] = useState<Route>({ name: 'Home' });

  useEffect(() => {
    enableAndroidLayoutAnimation();
  }, []);

  const navigateHome = () => animateTo({ name: 'Home' }, setRoute);
  const navigateProjects = () => animateTo({ name: 'Projects' }, setRoute);
  const navigateProjectDetail = (projectId: ProjectId) =>
    animateTo({ name: 'ProjectDetail', projectId }, setRoute);

  const openContact = (projectTitle?: string) => {
    openExternalUrl(getWhatsAppUrl(projectTitle));
  };

  let screen = (
    <HomeScreen
      onViewProjects={navigateProjects}
      onSelectProject={navigateProjectDetail}
      onContact={() => openContact()}
    />
  );

  if (route.name === 'Projects') {
    screen = (
      <ProjectsScreen onBack={navigateHome} onSelectProject={navigateProjectDetail} />
    );
  }

  if (route.name === 'ProjectDetail') {
    const project = getProjectById(route.projectId) ?? projects[0];

    screen = (
      <ProjectDetailScreen
        project={project}
        onBack={navigateProjects}
        onContact={openContact}
      />
    );
  }

  return <View style={styles.container}>{screen}</View>;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
});

export default AppNavigator;
