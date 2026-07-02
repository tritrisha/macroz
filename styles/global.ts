import { StyleSheet } from 'react-native';

export const colors = {
  background: '#03414b',
  header: '#053941',
  surface: '#00606b',
  primary: '#9affe7',
  text: '#ffffff',
  textSecondary: '#9fe7ff',
  alert: '#ff5252',
};

export const globalStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    paddingTop: 65,
    paddingHorizontal: 20,
  },
  title: {
    fontFamily: 'Futura',
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.text,
    
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.textSecondary,
    marginTop: 30,
    marginBottom: 16,
  },
  empty: {
    color: colors.textSecondary,
    fontSize: 14,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
});