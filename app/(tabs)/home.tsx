import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Image,
  FlatList,
  Modal,
  Pressable
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Ionicons, MaterialIcons, FontAwesome, Feather } from '@expo/vector-icons';
import { styles } from '@constants/styles';
import { colors } from '@constants/colors';

const HomeScreen = () => {
  const navigation = useNavigation();
  const [showMenu, setShowMenu] = useState<number | null>(null);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [posts, setPosts] = useState([
    {
      id: 1,
      author: "Dr. Michael Thompson",
      time: "2h ago",
      content: "Remember that it's okay to take breaks and prioritize your mental health. Small steps toward self-care can make a big difference in your overall well-being.",
      likes: 24,
      comments: 8,
      liked: false,
      commentsList: [
        { id: 1, author: "Anonymous User", content: "Thank you for the reminder, doctor! This really helped me today." },
        { id: 2, author: "Anonymous User", time: "¾h ago", content: "I've been practicing meditation for a week now, and I'm already feeling more centered. Anyone else had similar experiences?" }
      ]
    },
    {
      id: 2,
      author: "User",
      time: "4h ago",
      content: "Just completed my morning mindfulness routine. Feeling refreshed and ready for the day!",
      likes: 42,
      comments: 15,
      liked: false,
      commentsList: []
    }
  ]);
  const [newPostContent, setNewPostContent] = useState('');
  const [newComment, setNewComment] = useState("");
  const [activePost, setActivePost] = useState<number | null>(null);

  const toggleMenu = (postId: number) => {
    setShowMenu(showMenu === postId ? null : postId);
  };

  const handleEdit = (postId: number) => {
    console.log("Edit post", postId);
    setShowMenu(null);
  };

  const handleDelete = (postId: number) => {
    setPosts(posts.filter(post => post.id !== postId));
    setShowMenu(null);
  };

  const handleLike = (postId: number) => {
    setPosts(posts.map(post => 
      post.id === postId ? { ...post, likes: post.liked ? post.likes - 1 : post.likes + 1, liked: !post.liked } : post
    ));
  };

  const handleAddComment = (postId: number) => {
    if (!newComment.trim()) return;
    
    const updatedPosts = posts.map(post => {
      if (post.id === postId) {
        const newCommentObj = {
          id: Date.now(),
          author: "You",
          content: newComment,
          time: "Just now"
        };
        
        return {
          ...post,
          comments: post.comments + 1,
          commentsList: [...(post.commentsList || []), newCommentObj]
        };
      }
      return post;
    });
    
    setPosts(updatedPosts);
    setNewComment("");
    setActivePost(null);
  };

  const handleCreatePost = () => {
    if (!newPostContent.trim()) return;

    const newPost = {
      id: Date.now(),
      author: "You",
      time: "Just now",
      content: newPostContent,
      likes: 0,
      comments: 0,
      commentsList: [],
      liked: false,
    };

    setPosts([newPost, ...posts]);
    setNewPostContent('');
  };

  const renderPost = ({ item }: { item: typeof posts[0] }) => (
    <View style={styles.card}>
      {/* Post Header */}
      <View style={[styles.row, { justifyContent: 'space-between', marginBottom: 12 }]}>
        <View style={styles.row}>
          <Image 
            source={require('@assets/images/profile.png')} 
            style={{ width: 40, height: 40, borderRadius: 20, marginRight: 10 }}
          />
          <View>
            <Text style={{ fontWeight: 'bold' }}>{item.author}</Text>
            <Text style={{ color: colors.gray, fontSize: 12 }}>{item.time}</Text>
          </View>
        </View>
        
        <TouchableOpacity onPress={() => toggleMenu(item.id)}>
          <Ionicons name="ellipsis-horizontal" size={20} color={colors.dark} />
          
          {showMenu === item.id && (
            <View style={styles.dropdownMenu}>
              <TouchableOpacity 
                style={styles.dropdownItem}
                onPress={() => handleEdit(item.id)}
              >
                <Feather name="edit" size={16} color={colors.dark} />
                <Text style={{ marginLeft: 8 }}>Edit</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={[styles.dropdownItem, { borderTopWidth: 1, borderTopColor: colors.lightGray }]}
                onPress={() => handleDelete(item.id)}
              >
                <Feather name="trash-2" size={16} color={colors.error} />
                <Text style={{ marginLeft: 8, color: colors.error }}>Delete</Text>
              </TouchableOpacity>
            </View>
          )}
        </TouchableOpacity>
      </View>

      {/* Post Content */}
      <Text style={{ marginBottom: 16 }}>{item.content}</Text>

      {/* Post Actions */}
      <View style={[styles.row, { justifyContent: 'space-around', marginBottom: 16 }]}>
        <TouchableOpacity 
          style={styles.row}
          onPress={() => handleLike(item.id)}
        >
          <FontAwesome 
            name="heart" 
            size={20} 
            color={item.liked ? colors.primary : colors.gray} 
          />
          <Text style={{ marginLeft: 5, color: item.liked ? colors.primary : colors.gray }}>
            {item.likes} likes
          </Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={styles.row}
          onPress={() => setActivePost(activePost === item.id ? null : item.id)}
        >
          <FontAwesome name="comment" size={20} color={colors.gray} />
          <Text style={{ marginLeft: 5, color: colors.gray }}>{item.comments} Comments</Text>
        </TouchableOpacity>
      </View>

      {/* Comments Section */}
      {activePost === item.id && (
        <View style={{ borderTopWidth: 1, borderTopColor: colors.lightGray, paddingTop: 12 }}>
          {item.commentsList?.map(comment => (
            <View key={comment.id} style={{ marginBottom: 12 }}>
              <View style={styles.row}>
                <Text style={{ fontWeight: 'bold' }}>{comment.author}</Text>
                {comment.time && <Text style={{ color: colors.gray, fontSize: 12, marginLeft: 8 }}>{comment.time}</Text>}
              </View>
              <Text>{comment.content}</Text>
            </View>
          ))}

          {/* Add Comment */}
          <View style={[styles.row, { marginTop: 12 }]}>
            <TextInput
              style={[styles.textInput, { flex: 1, marginRight: 8 }]}
              placeholder="Write a comment..."
              value={newComment}
              onChangeText={setNewComment}
              onSubmitEditing={() => handleAddComment(item.id)}
            />
            <TouchableOpacity
              style={[styles.primaryButton, { paddingHorizontal: 12, paddingVertical: 8 }]}
              onPress={() => handleAddComment(item.id)}
            >
              <Text style={styles.buttonText}>Post</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
    </View>
  );

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      {/* Header */}
      <View style={[styles.header, { paddingHorizontal: 16, paddingVertical: 12 }]}>
        <Text style={{ fontSize: 24, fontWeight: 'bold' }}>MindWell</Text>
        
        <View style={styles.row}>
          <TouchableOpacity style={{ marginRight: 20 }}>
            <Ionicons name="notifications-outline" size={24} color={colors.dark} />
          </TouchableOpacity>
          
          <View style={{ position: 'relative' }}>
            <TouchableOpacity onPress={() => setShowProfileMenu(!showProfileMenu)}>
              <Image 
                source={require('@assets/images/profile.png')} 
                style={{ width: 40, height: 40, borderRadius: 20 }}
              />
            </TouchableOpacity>
            
            {showProfileMenu && (
              <View style={styles.profileMenu}>
                <TouchableOpacity 
                  style={styles.menuItem}
                  onPress={() => {
                    setShowProfileMenu(false);
                    navigation.navigate('Profile');
                  }}
                >
                  <MaterialIcons name="person" size={20} color={colors.dark} />
                  <Text style={{ marginLeft: 8 }}>Profile</Text>
                </TouchableOpacity>
                <TouchableOpacity 
                  style={[styles.menuItem, { borderTopWidth: 1, borderTopColor: colors.lightGray }]}
                  onPress={() => {
                    setShowProfileMenu(false);
                    navigation.navigate('Exercices');
                  }}
                >
                  <FontAwesome name="heartbeat" size={20} color={colors.dark} />
                  <Text style={{ marginLeft: 8 }}>Exercises</Text>
                </TouchableOpacity>
                <TouchableOpacity 
                  style={[styles.menuItem, { borderTopWidth: 1, borderTopColor: colors.lightGray }]}
                  onPress={() => {
                    setShowProfileMenu(false);
                    navigation.navigate('EditUser');
                  }}
                >
                  <MaterialIcons name="edit" size={20} color={colors.dark} />
                  <Text style={{ marginLeft: 8 }}>Edit Profile</Text>
                </TouchableOpacity>
                <TouchableOpacity 
                  style={[styles.menuItem, { borderTopWidth: 1, borderTopColor: colors.lightGray }]}
                  onPress={() => {
                    setShowProfileMenu(false);
                    navigation.navigate('Daily');
                  }}
                >
                  <MaterialIcons name="calendar-today" size={20} color={colors.dark} />
                  <Text style={{ marginLeft: 8 }}>Daily Check</Text>
                </TouchableOpacity>
                <TouchableOpacity 
                  style={[styles.menuItem, { borderTopWidth: 1, borderTopColor: colors.lightGray }]}
                  onPress={() => {
                    setShowProfileMenu(false);
                    navigation.navigate('landing');
                  }}
                >
                  <MaterialIcons name="logout" size={20} color={colors.dark} />
                  <Text style={{ marginLeft: 8 }}>Logout</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>
        </View>
      </View>

      {/* Daily Assessment Button */}
      <TouchableOpacity
        style={[styles.primaryButton, { margin: 16 }]}
        onPress={() => navigation.navigate('Daily')}
      >
        <Text style={styles.buttonText}>TAKE YOUR DAILY ASSESSMENT 🚀</Text>
      </TouchableOpacity>

      {/* Create Post */}
      <View style={[styles.card, { margin: 16 }]}>
        <View style={[styles.row, { alignItems: 'center' }]}>
          <Image 
            source={require('@assets/images/profile.png')} 
            style={{ width: 40, height: 40, borderRadius: 20, marginRight: 10 }}
          />
          <TextInput
            style={[styles.textInput, { flex: 1, marginRight: 10 }]}
            placeholder="Share your thoughts..."
            value={newPostContent}
            onChangeText={setNewPostContent}
            multiline
          />
          <TouchableOpacity
            style={[styles.primaryButton, { paddingHorizontal: 16 }]}
            onPress={handleCreatePost}
          >
            <Text style={styles.buttonText}>Post</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Posts Feed */}
      <FlatList
        data={posts}
        renderItem={renderPost}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={{ paddingBottom: 20 }}
        ListFooterComponent={
          <TouchableOpacity style={[styles.outlineButton, { marginHorizontal: 16 }]}>
            <Text style={[styles.buttonText, { color: colors.primary }]}>Load More Posts</Text>
          </TouchableOpacity>
        }
      />
    </View>
  );
};

export default HomeScreen;