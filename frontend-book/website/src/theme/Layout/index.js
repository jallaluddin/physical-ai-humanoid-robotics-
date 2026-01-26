// ./src/theme/Layout/index.js - Layout wrapper to provide user preferences context

import React from 'react';
import OriginalLayout from '@theme-original/Layout';
import { UserPreferencesProvider } from '@site/src/contexts/UserPreferences';

export default function Layout(props) {
  return (
    <UserPreferencesProvider>
      <OriginalLayout {...props} />
    </UserPreferencesProvider>
  );
}