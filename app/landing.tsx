import React, { useState } from 'react';
import { View, Text, Image, Pressable, ScrollView, Modal } from 'react-native';
import { Link, useRouter } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons';
import { styles } from '@constants/styles';
import { colors } from '@constants/colors';

type Feature = {
  icon: string;
  title: string;
  description: string;
};

type Step = {
  number: string;
  title: string;
  description: string;
};

type Testimonial = {
  quote: string;
  author: string;
};

export default function LandingScreen() {
  const [showSignupModal, setShowSignupModal] = useState(false);
  const router = useRouter();

  const features: Feature[] = [
    {
      icon: 'emoji-emotions',
      title: 'Mood Tracking',
      description: 'Monitor your emotional patterns'
    },
    {
      icon: 'book',
      title: 'Journal',
      description: 'Record your thoughts daily'
    },
    {
      icon: 'lightbulb',
      title: 'Resources',
      description: 'Get personalized recommendations'
    },
    {
      icon: 'people',
      title: 'Community',
      description: 'Connect with others'
    }
  ];

  const steps: Step[] = [
    {
      number: '1',
      title: 'Track Your Mood',
      description: 'Use our daily mood tracker'
    },
    {
      number: '2',
      title: 'Receive Insights',
      description: 'Get personalized analysis'
    },
    {
      number: '3',
      title: 'Access Resources',
      description: 'Discover tailored tools'
    }
  ];

  const testimonials: Testimonial[] = [
    {
      quote: "MindWell helped me understand my anxiety patterns",
      author: "Sarah K."
    },
    {
      quote: "The mood tracker is so simple yet powerful",
      author: "David M."
    }
  ];

  return (
    <ScrollView style={styles.container}>
      {/* Hero Section */}
      <View style={styles.heroSection}>
        <View style={styles.heroContent}>
          <Text style={styles.heroTitle}>MindWell</Text>
          <Text style={styles.heroSubtitle}>Your personalized mental health companion</Text>
          <View style={styles.ctaButtons}>
            <Pressable 
              style={styles.primaryButton}
              onPress={() => setShowSignupModal(true)}>
              <Text style={styles.buttonText}>Get Started</Text>
            </Pressable>
            <Link href="/about" asChild>
              <Pressable style={styles.outlineButton}>
                <Text style={styles.outlineButtonText}>Learn More</Text>
              </Pressable>
            </Link>
          </View>
        </View>
        <Image 
          source={require('@assets/images/mentalHealth-Illustration.jpg')} 
          style={styles.heroImage}
        />
      </View>

      {/* Features Section */}
      <View style={styles.featuresSection}>
        <Text style={styles.sectionTitle}>How MindWell Helps You</Text>
        <View style={styles.featuresGrid}>
          {features.map((feature, index) => (
            <View key={index} style={styles.featureCard}>
              <MaterialIcons 
                name={feature.icon as any} 
                size={32} 
                color={colors.primary} 
              />
              <Text style={styles.featureTitle}>{feature.title}</Text>
              <Text style={styles.featureDescription}>{feature.description}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* How It Works */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Simple Steps to Better Mental Health</Text>
        <View style={styles.stepsContainer}>
          {steps.map((step, index) => (
            <View key={index} style={styles.step}>
              <View style={styles.stepNumber}>
                <Text style={styles.stepNumberText}>{step.number}</Text>
              </View>
              <View style={styles.stepContent}>
                <Text style={styles.stepTitle}>{step.title}</Text>
                <Text style={styles.stepDescription}>{step.description}</Text>
              </View>
            </View>
          ))}
        </View>
      </View>

      {/* Testimonials */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>What Our Users Say</Text>
        <View style={styles.testimonialsContainer}>
          {testimonials.map((testimonial, index) => (
            <View key={index} style={styles.testimonialCard}>
              <Text style={styles.testimonialText}>"{testimonial.quote}"</Text>
              <Text style={styles.testimonialAuthor}>- {testimonial.author}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* Final CTA */}
      <View style={styles.finalCta}>
        <Text style={styles.sectionTitle}>Start Your Mental Health Journey Today</Text>
        <Text style={styles.ctaSubtitle}>Join thousands of users who have improved their wellbeing</Text>
        <Pressable 
          style={styles.primaryButton}
          onPress={() => setShowSignupModal(true)}>
          <Text style={styles.buttonText}>Sign Up</Text>
        </Pressable>
      </View>

      {/* Signup Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={showSignupModal}
        onRequestClose={() => setShowSignupModal(false)}>
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Join MindWell</Text>
            <Text style={styles.modalSubtitle}>Are you a...</Text>
            
            <Pressable 
              style={styles.modalPrimaryButton}
              onPress={() => {
                setShowSignupModal(false);
                router.push('/auth/signup/user');
              }}>
              <MaterialIcons name="person" size={20} color="white" />
              <Text style={styles.buttonText}>User / Client</Text>
            </Pressable>
            
            <Pressable 
              style={styles.modalOutlineButton}
              onPress={() => {
                setShowSignupModal(false);
                router.push('/professional/verification/Personal');
              }}>
              <MaterialIcons name="medical-services" size={20} color={colors.primary} />
              <Text style={[styles.buttonText, { color: colors.primary }]}>Therapist</Text>
            </Pressable>
            
            <Text style={styles.modalFooter}>
              Already have an account?{' '}
              <Text 
                style={{color: colors.primary}}
                onPress={() => {
                  setShowSignupModal(false);
                  router.push('/auth/login');
                }}>
                Log in
              </Text>
            </Text>
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
}