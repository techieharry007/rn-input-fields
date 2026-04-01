import { Text, View } from "react-native";

function RightDrawerContent() {
    return (
      <View style={{ flex: 1, padding: 20 }}>
        
        {/* Profile */}
        <Text style={{ fontSize: 18, fontWeight: 'bold' }a}>
          Harish Arora
        </Text>
        <Text style={{ color: 'gray', marginBottom: 20 }}>
          harish@email.com
        </Text>
  
        {/* Settings */}
        <Text>🌙 Dark Mode</Text>
        <Text>🔔 Notifications</Text>
        <Text>🌍 Language</Text>
  
        {/* Divider */}
        <View style={{ height: 1, backgroundColor: '#ccc', marginVertical: 20 }} />
  
        {/* Actions */}
        <Text>➕ Add New</Text>
        <Text>⚙️ Settings</Text>
  
        {/* Bottom */}
        <View style={{ marginTop: 'auto' }}>
          <Text style={{ color: 'red' }}>Logout</Text>
        </View>
      </View>
    );
  }
export default RightDrawerContent  