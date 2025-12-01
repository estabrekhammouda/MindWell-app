import { StyleSheet } from 'react-native';
import { colors } from '@constants/colors';

export const styles = StyleSheet.create({
  // Layout
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: 16,
  },
  card: {
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  heroSection: {
    flexDirection: 'column',
    alignItems: 'center',
    marginBottom: 32,
    paddingHorizontal: 16,
  },
  heroContent: {
    width: '100%',
    alignItems: 'center',
    marginBottom: 24,
  },
  featuresSection: {
    marginVertical: 32,
    paddingHorizontal: 16,
  },
  featuresGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 16,
  },
  section: {
    marginVertical: 32,
    paddingHorizontal: 16,
  },
  stepsContainer: {
    gap: 16,
  },
  testimonialsContainer: {
    gap: 16,
  },
  finalCta: {
    marginVertical: 32,
    paddingHorizontal: 16,
    alignItems: 'center',
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  modalContent: {
    backgroundColor: colors.white,
    padding: 24,
    borderRadius: 12,
    width: '90%',
  },

  // Typography
  heroTitle: {
    fontSize: 36,
    fontWeight: 'bold',
    color: colors.primary,
    marginBottom: 8,
    textAlign: 'center',
  },
  heroSubtitle: {
    fontSize: 18,
    color: colors.gray,
    marginBottom: 24,
    textAlign: 'center',
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: colors.dark,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.dark,
    marginBottom: 24,
    textAlign: 'center',
  },
  label: {
    fontSize: 14,
    color: colors.gray,
    marginBottom: 8,
    marginTop: 16,
  },
  buttonText: {
    color: colors.white,
    fontWeight: '600',
    fontSize: 16,
  },
  outlineButtonText: {
    color: colors.primary,
    fontWeight: '600',
    fontSize: 16,
  },
  modalTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.dark,
    marginBottom: 8,
    textAlign: 'center',
  },
  modalSubtitle: {
    fontSize: 16,
    color: colors.gray,
    marginBottom: 24,
    textAlign: 'center',
  },
  modalFooter: {
    textAlign: 'center',
    color: colors.gray,
    marginTop: 16,
  },
  featureTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.dark,
    marginTop: 12,
    textAlign: 'center',
  },
  featureDescription: {
    fontSize: 14,
    color: colors.gray,
    marginTop: 8,
    textAlign: 'center',
  },
  stepTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.dark,
  },
  stepDescription: {
    fontSize: 14,
    color: colors.gray,
    marginTop: 4,
  },
  testimonialText: {
    fontSize: 16,
    color: colors.dark,
    fontStyle: 'italic',
  },
  testimonialAuthor: {
    fontSize: 14,
    color: colors.primary,
    marginTop: 8,
    fontWeight: '600',
  },
  ctaSubtitle: {
    fontSize: 16,
    color: colors.gray,
    marginBottom: 24,
    textAlign: 'center',
  },
  optionText: {
    fontSize: 14,
    color: colors.dark,
  },

  // Buttons & Inputs
  primaryButton: {
    backgroundColor: colors.primary,
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 16,
  },
  outlineButton: {
    borderWidth: 1,
    borderColor: colors.primary,
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 16,
  },
  modalPrimaryButton: {
    backgroundColor: colors.primary,
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 12,
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
  },
  modalOutlineButton: {
    borderWidth: 1,
    borderColor: colors.primary,
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 16,
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
  },
  textInput: {
    borderWidth: 1,
    borderColor: colors.lightGray,
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    color: colors.dark,
  },

  // Images & Icons
  heroImage: {
    width: '100%',
    height: 250,
    borderRadius: 16,
    marginBottom: 24,
  },featureCard: {
    width: '45%', // Makes cards responsive while maintaining aspect
    minWidth: 200, // Ensures cards don't get too small
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  step: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 16,
  },
  stepNumber: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  stepNumberText: {
    color: colors.white,
    fontWeight: 'bold',
    fontSize: 18,
  },
  stepContent: {
    flex: 1,
  },
  testimonialCard: {
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 16,
  },

  // Mood Components
  moodEntry: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
    backgroundColor: colors.lightGray,
  },
  moodText: {
    fontSize: 14,
    color: colors.dark,
    marginLeft: 12,
  },
  moodNotes: {
    fontSize: 12,
    color: colors.gray,
    marginTop: 4,
    marginLeft: 12,
  },

  // Utility Classes
  ctaButtons: {
    flexDirection: 'row',
    gap: 16,
    justifyContent: 'center',
    width: '100%',
  },
  optionsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: 8,
  },
  option: {
    alignItems: 'center',
    padding: 12,
    borderRadius: 16,
    width: '30%',
    aspectRatio: 1,
    justifyContent: 'center',
    backgroundColor: colors.lightGray,
  },chatHeader: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.lightGray,
    backgroundColor: colors.white,
    alignItems: 'center'
  },
  chatTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.primary
  },
  chatContainer: {
    flex: 1,
    backgroundColor: colors.background
  },
  messageBubble: {
    maxWidth: '80%',
    padding: 12,
    borderRadius: 16,
    marginBottom: 8
  },
  userMessage: {
    alignSelf: 'flex-end',
    backgroundColor: colors.primary,
    borderBottomRightRadius: 4
  },
  botMessage: {
    alignSelf: 'flex-start',
    backgroundColor: colors.white,
    borderBottomLeftRadius: 4
  },
  userMessageText: {
    color: colors.white,
    fontSize: 16
  },
  botMessageText: {
    color: colors.dark,
    fontSize: 16
  },
  typingIndicator: {
    alignSelf: 'flex-start',
    padding: 8
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: colors.lightGray,
    backgroundColor: colors.white
  },
  chatInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: colors.lightGray,
    borderRadius: 24,
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginRight: 8,
    fontSize: 16
  },
  sendButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center'
  },
  header:{
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderBottomWidth: 1,
    borderBottomColor: colors.lightGray,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dropdownMenu: {
    position: 'absolute',
    right: 0,
    top: 25,
    backgroundColor: colors.white,
    borderRadius: 8,
    padding: 8,
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 5,
    zIndex: 10,
    width: 120,
  },
  dropdownItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 8,
  },
  profileMenu: {
    position: 'absolute',
    right: 0,
    top: 50,
    backgroundColor: colors.white,
    borderRadius: 8,
    padding: 8,
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 5,
    zIndex: 10,
    width: 150,
  },
  menuItem: {
    paddingVertical: 10,
    paddingHorizontal: 12,
  },
  disabledButton: {
    backgroundColor: colors.lightGray,
    opacity: 0.7,
  },
  danger: {
    color: '#dc3545',
  },
  
});