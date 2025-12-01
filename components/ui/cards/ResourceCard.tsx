import { View, Text, Pressable } from 'react-native';
import { styles } from '@constants/styles';
import { colors } from '@constants/colors';
import { MaterialCommunityIcons, FontAwesome } from '@expo/vector-icons';

interface ResourceCardProps {
  title: string;
  description: string;
  type: 'audio' | 'reading' | 'writing' | 'video';
  meta?: string;
}

export default function ResourceCard({ 
  title, 
  description, 
  type, 
  meta 
}: ResourceCardProps) {
  const getIcon = () => {
    switch (type) {
      case 'audio':
        return <FontAwesome name="headphones" size={24} color={colors.primary} />;
      case 'reading':
        return <MaterialCommunityIcons name="book-open" size={24} color={colors.primary} />;
      case 'writing':
        return <MaterialCommunityIcons name="pencil" size={24} color={colors.primary} />;
      case 'video':
        return <MaterialCommunityIcons name="video" size={24} color={colors.primary} />;
      default:
        return <MaterialCommunityIcons name="lightbulb-on" size={24} color={colors.primary} />;
    }
  };

  return (
    <Pressable style={[styles.card, { flexDirection: 'row', alignItems: 'center' }]}>
      <View style={{
        width: 50,
        height: 50,
        borderRadius: 25,
        backgroundColor: colors.primaryLight,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 16
      }}>
        {getIcon()}
      </View>
      
      <View style={{ flex: 1 }}>
        <Text style={[styles.cardTitle, { fontSize: 16 }]}>{title}</Text>
        <Text style={styles.label}>{description}</Text>
        {meta && (
          <Text style={[styles.label, { color: colors.primary, marginTop: 4 }]}>
            {meta}
          </Text>
        )}
      </View>
      
      <MaterialCommunityIcons 
        name="chevron-right" 
        size={24} 
        color={colors.gray} 
      />
    </Pressable>
  );
}