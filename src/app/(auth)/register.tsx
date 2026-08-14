import { Link } from "expo-router";
import { Text, View } from "react-native";

export default function RegisterScreen() {
  return (
    <View className="flex-1 items-center justify-center">
      <Text className="text-2xl font-bold">Register</Text>

      <Link href="/login" className="mt-4">
        <Text>Đã có tài khoản? Đăng nhập</Text>
      </Link>
    </View>
  );
}
