import type { ReactNode } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import type { AppTheme } from '../../../shared/config/theme';

type SidebarItemProps = {
  label: string;
  count?: number;
  theme: AppTheme;
  icon?: ReactNode;
  rightIcon?: ReactNode;
};

export const SidebarItem = ({
  label,
  count,
  theme,
  icon,
  rightIcon,
}: SidebarItemProps) => {
  return (
    <TouchableOpacity
      activeOpacity={0.7}
      style={{
        height: 44,
        paddingHorizontal: 16,
        borderRadius: 12,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}
    >
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
        {icon ? (
          <View
            style={{
              width: 20,
              height: 20,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {icon}
          </View>
        ) : null}

        <Text style={{ color: theme.text, fontSize: 14 }}>{label}</Text>
      </View>

      {count !== undefined ? (
        <View
          style={{
            minWidth: 22,
            height: 22,
            paddingHorizontal: 6,
            borderRadius: 11,
            backgroundColor: '#EEF1F4',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Text
            style={{
              color: '#7D8794',
              fontSize: 12,
              fontWeight: '700',
            }}
          >
            {count}
          </Text>
        </View>
      ) : rightIcon ? (
        <View
          style={{
            width: 22,
            height: 22,
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {rightIcon}
        </View>
      ) : null}
    </TouchableOpacity>
  );
};