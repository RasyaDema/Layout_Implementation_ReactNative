import React, {useState} from 'react';
import {
  StyleSheet,
  View,
  Text,
  Image,
  TouchableOpacity,
  Alert,
  ScrollView,
} from 'react-native';

const Index = () => {
  const [activeTab, setActiveTab] = useState('tab1');

  const handleTabPress = (tabName: string) => {
    setActiveTab(tabName);
    Alert.alert('Tab Pressed', `You pressed ${tabName}`);
  };

  const handleBottomButtonPress = () => {
    Alert.alert('Action', 'Bottom button pressed!');
  };

  return (
    <ScrollView style={styles.container}>
      {/* Profile Section */}
      <View style={styles.profileSection}>
        <Image
          source={require('../../assets/images/icon.png')}
          style={styles.profileImage}
        />
        <Text style={styles.profileName}>Rasya</Text>
        <Text style={styles.profileSubtitle}>Mobile Developer</Text>
      </View>

      {/* Tab Section - Two Buttons */}
      <View style={styles.tabSection}>
        <TouchableOpacity
          style={[
            styles.tabButton,
            activeTab === 'tab1' && styles.activeTabButton,
          ]}
          onPress={() => handleTabPress('Tab 1')}>
          <Text
            style={[
              styles.tabButtonText,
              activeTab === 'tab1' && styles.activeTabButtonText,
            ]}>
            Gallery
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.tabButton,
            activeTab === 'tab2' && styles.activeTabButton,
          ]}
          onPress={() => handleTabPress('Tab 2')}>
          <Text
            style={[
              styles.tabButtonText,
              activeTab === 'tab2' && styles.activeTabButtonText,
            ]}>
            Favorites
          </Text>
        </TouchableOpacity>
      </View>

      {/* Content Section - 6 Images in 2 rows x 3 columns */}
      <View style={styles.contentSection}>
        <Text style={styles.sectionTitle}>Photo Collection</Text>
        
        {/* Row 1 */}
        <View style={styles.imageRow}>
          <View style={styles.imageContainer}>
            <Image
              source={require('../../assets/images/react-logo.png')}
              style={styles.contentImage}
            />
          </View>
          <View style={styles.imageContainer}>
            <Image
              source={require('../../assets/images/icon.png')}
              style={styles.contentImage}
            />
          </View>
          <View style={styles.imageContainer}>
            <Image
              source={require('../../assets/images/favicon.png')}
              style={styles.contentImage}
            />
          </View>
        </View>

        {/* Row 2 */}
        <View style={styles.imageRow}>
          <View style={styles.imageContainer}>
            <Image
              source={require('../../assets/images/partial-react-logo.png')}
              style={styles.contentImage}
            />
          </View>
          <View style={styles.imageContainer}>
            <Image
              source={require('../../assets/images/splash-icon.png')}
              style={styles.contentImage}
            />
          </View>
          <View style={styles.imageContainer}>
            <Image
              source={require('../../assets/images/android-icon-foreground.png')}
              style={styles.contentImage}
            />
          </View>
        </View>
      </View>

      {/* Bottom Section - Full Width Button */}
      <View style={styles.bottomSection}>
        <TouchableOpacity
          style={styles.bottomButton}
          onPress={handleBottomButtonPress}>
          <Text style={styles.bottomButtonText}>View All Photos</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  // Profile Section Styles
  profileSection: {
    alignItems: 'center',
    paddingVertical: 30,
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  profileImage: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 15,
    borderWidth: 3,
    borderColor: '#4a90e2',
  },
  profileName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  profileSubtitle: {
    fontSize: 16,
    color: '#666',
  },
  // Tab Section Styles
  tabSection: {
    flexDirection: 'row',
    padding: 15,
    gap: 10,
    backgroundColor: '#ffffff',
  },
  tabButton: {
    flex: 1,
    paddingVertical: 15,
    backgroundColor: '#e0e0e0',
    borderRadius: 8,
    alignItems: 'center',
  },
  activeTabButton: {
    backgroundColor: '#4a90e2',
  },
  tabButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#666',
  },
  activeTabButtonText: {
    color: '#ffffff',
  },
  // Content Section Styles
  contentSection: {
    padding: 15,
    backgroundColor: '#ffffff',
    marginTop: 10,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  imageRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  imageContainer: {
    width: '31%',
    aspectRatio: 1,
    backgroundColor: '#f0f0f0',
    borderRadius: 8,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  contentImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  // Bottom Section Styles
  bottomSection: {
    padding: 15,
    marginTop: 10,
    marginBottom: 30,
  },
  bottomButton: {
    backgroundColor: '#4a90e2',
    paddingVertical: 18,
    borderRadius: 10,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  bottomButtonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default Index;