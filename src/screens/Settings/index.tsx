import {useTheme} from '@/hooks';
import {RootNavigationProp} from '@/types';
import {useNavigation} from '@react-navigation/native';
import {ChevronRight, CircleUser, LucideIcon, WalletCardsIcon} from 'lucide-react-native';
import {Pressable, ScrollView, Text, View} from 'react-native';

interface ISettingRoute {
  label: string;
  icon: LucideIcon;
  route: string;
}

const settingRoutes: ISettingRoute[] = [
  {
    label: 'Wallet',
    icon: WalletCardsIcon,
    route: 'WalletSettings',
  },
  {
    label: 'Account',
    icon: CircleUser,
    route: 'AccountSettings',
  },
];

export const Settings: React.FC = () => {
  const navigation = useNavigation<RootNavigationProp>();
  const {isDarkTheme} = useTheme();

  return (
    <ScrollView className={`flex-1 flex flex-col p-4 ${isDarkTheme ? 'bg-main-dark' : 'bg-main'}`}>
      <View className="flex-1 justify-center mb-3">
        <Text className={`font-medium text-xl text-center ${isDarkTheme && 'text-main-dark'}`}>Preferences</Text>
      </View>
      <View className="flex flex-col gap-2">
        {settingRoutes.map(setting => (
          <Item item={setting} navigation={navigation} key={setting.route} isDarkTheme={isDarkTheme} />
        ))}
      </View>
    </ScrollView>
  );
};

interface IItemProps {
  item: ISettingRoute;
  navigation: RootNavigationProp;
  isDarkTheme: boolean;
}

const Item: React.FC<IItemProps> = ({item, navigation, isDarkTheme}) => {
  const {icon, label, route} = item;
  const Icon = icon;
  return (
    <Pressable
      className={`flex flex-row px-3 py-5 justify-between items-center rounded-xl ${
        isDarkTheme ? 'bg-sub-dark' : 'bg-sub'
      }`}
      onPress={() => navigation.navigate(route)}>
      <View className="flex flex-row gap-2 items-center">
        <Icon color={isDarkTheme ? 'white' : 'black'} />
        <Text className={`font-medium text-base ${isDarkTheme && 'text-main-dark'}`}>{label}</Text>
      </View>
      <ChevronRight color={isDarkTheme ? 'white' : 'black'} size={24} />
    </Pressable>
  );
};
