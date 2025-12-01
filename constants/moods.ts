export const moodOptions = [
    {
      value: 'happy',
      label: 'Happy',
      icon: 'emoticon-happy',
      color: '#C8E6C9'
    },
    {
      value: 'sad',
      label: 'Sad',
      icon: 'emoticon-sad',
      color: '#AED6F1'
    },
    {
      value: 'angry',
      label: 'Angry',
      icon: 'emoticon-angry',
      color: '#FFD5CE'
    },
    {
      value: 'neutral',
      label: 'Neutral',
      icon: 'emoticon-neutral',
      color: '#F5E5C8'
    },
    {
      value: 'excited',
      label: 'Excited',
      icon: 'emoticon-excited',
      color: '#E8C8F0'
    }
  ] as const;
  
  export type MoodType = typeof moodOptions[number]['value'];