import {DevSettings, Pressable, ScrollView, Text, View} from 'react-native';
import {AccountForm} from './Form';
import AccountSyncTrigger from './AccountSyncTrigger';
import {useAlert, useProfile} from '@/hooks';
import {ChevronRight, LogOutIcon} from 'lucide-react-native';
import {supabase} from '@/lib';
import {ReactNode} from 'react';

export const AccountSettings: React.FC = () => {
  const {user} = useProfile();
  const {alert} = useAlert();

  const buttons: IItemProps[] = [
    {
      label: 'Sign Out',
      icon: <LogOutIcon color="red" />,
      action: () => handleSignOut(),
    },
  ];

  const handleSignOut = () => {
    alert({
      title: 'Sign Out',
      description: 'Are you sure you want to Sign Out?',
      onConfirm: () => {
        supabase.auth.signOut({scope: 'local'}).then(() => {
          DevSettings.reload();
        });
      },
    });
  };

  return (
    <ScrollView className="flex flex-col gap-5 flex-1 p-4">
      <View className="flex flex-col gap-5">
        <View className="flex-1 justify-center mb-3">
          <Text className="font-medium text-xl text-center">Account Preferences</Text>
        </View>
        <View className="flex flex-col gap-3">
          <AccountForm />
          {user?.isGuest && <AccountSyncTrigger />}
        </View>
        <View className="flex flex-col gap-2">
          {buttons.map(btn => (
            <Item {...btn} key={btn.label} />
          ))}
        </View>
      </View>
    </ScrollView>
  );
};

interface IItemProps {
  icon: ReactNode;
  label: string;
  action: () => void;
}

const Item: React.FC<IItemProps> = ({label, icon, action}) => {
  return (
    <Pressable className="flex flex-row px-3 py-5 justify-between items-center bg-white rounded-xl" onPress={action}>
      <View className="flex flex-row gap-2 items-center">
        {icon}
        <Text className="font-medium text-base">{label}</Text>
      </View>
      <ChevronRight color={'black'} size={24} />
    </Pressable>
  );
};
