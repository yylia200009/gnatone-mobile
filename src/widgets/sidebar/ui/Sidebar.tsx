import { Image, Text, TouchableOpacity, View } from 'react-native';
import type { Patient } from '../../../entities/patient';
import type { AppTheme } from '../../../shared/config/theme';
import { SidebarItem } from './SidebarItem';

import ToothIcon from '../../../../assets/tooth.svg';
import BellIcon from '../../../../assets/bell.svg';
import EditIcon from '../../../../assets/edit.svg';
import FileIcon from '../../../../assets/file.svg';
import SettingIcon from '../../../../assets/setting.svg';
import Tooth from '../../../../assets/tooth2.svg';
import CalendarIcon from '../../../../assets/calendar.svg';
import DocumentIcon from '../../../../assets/document.svg';
import ArrowIcon from '../../../../assets/arrowRight.svg';
import SunIcon from '../../../../assets/sun.svg';
import MoonIcon from '../../../../assets/moon.svg';
import PlusIcon from '../../../../assets/plus.svg';

type SidebarProps = {
  patient: Patient;
  theme: AppTheme;
  isDark: boolean;
  onToggleTheme: () => void;
};

export const Sidebar = ({ patient, theme, isDark, onToggleTheme }: SidebarProps) => {

  const iconColor = isDark ? theme.accent : '#000000';

  return (
    <View
      style={{
        width: 260,
        backgroundColor: theme.panel,
        borderRadius: 12,
        padding: 20,
        justifyContent: 'space-between',
      }}
    >
      <View>
        <View
  style={{
    marginBottom: 36,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  }}
>
  <ToothIcon width={27} height={27} />

  <View
    style={{
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
    }}
  >
    <TouchableOpacity
      activeOpacity={0.7}
      onPress={onToggleTheme}
      style={{
        width: 36,
        height: 36,
        borderRadius: 18,
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {isDark ? (
        <SunIcon width={23} height={23} />
      ) : (
        <MoonIcon width={23} height={23} />
      )}
    </TouchableOpacity>

    <TouchableOpacity
      activeOpacity={0.7}
      onPress={() => console.log('Уведомления')}
      style={{
        width: 36,
        height: 36,
        borderRadius: 18,
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <BellIcon width={23} height={23} color={iconColor} />
    </TouchableOpacity>
  </View>
</View>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
  <Image
    source={{ uri: patient.avatarUrl }}
    style={{ width: 56, height: 56, borderRadius: 28 }}
  />

  <View style={{ flex: 1, minWidth: 0 }}>
    <View
      style={{
        flexDirection: 'row',
        flexWrap: 'wrap',
        alignItems: 'center',
        maxWidth: '100%',
      }}
    >
      {patient.name.split(' ').map((word, index) => (
        <Text
          key={`${word}-${index}`}
          style={{
            color: theme.text,
            fontSize: 15,
            fontWeight: '700',
            lineHeight: 20,
            marginRight: 4,
            flexShrink: 1,
          }}
        >
          {word}
        </Text>
      ))}

      <TouchableOpacity
        activeOpacity={0.7}
        onPress={() => console.log('Редактирование')}
        style={{
          width: 22,
          height: 22,
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <EditIcon width={16} height={16} color={iconColor} />
      </TouchableOpacity>
    </View>

    <Text style={{ color: theme.mutedText, fontSize: 12 }}>
      {patient.birthDate} · {patient.gender}
    </Text>
  </View>
</View>

        <View style={{ marginTop: 36, gap: 8 }}>
          <SidebarItem
            label="Карта пациента"
            count={3}
            theme={theme}
            icon={<Tooth width={18} height={18} color={iconColor}/>}
          />

          <SidebarItem
            label="КТ, МРТ"
            count={5}
            theme={theme}
            icon={<CalendarIcon width={18} height={18} color={iconColor}/>}
          />

          <SidebarItem
            label="Диагнозы"
            count={2}
            theme={theme}
            icon={<FileIcon width={18} height={18} color={iconColor}/>}
          />

          <SidebarItem
            label="Планы лечения"
            count={1}
            theme={theme}
            icon={<Tooth width={18} height={18} color={iconColor}/>}
          />

          <SidebarItem
            label="Документы"
            count={2}
            theme={theme}
            icon={<DocumentIcon width={18} height={18} color={iconColor}/>}
          />

          <SidebarItem
            label="Настройки"
            theme={theme}
            icon={<SettingIcon width={18} height={18} color={iconColor}/>}
						  rightIcon={<ArrowIcon width={16} height={16} color={iconColor}/>}

          />
        </View>
      </View>

    <TouchableOpacity
  activeOpacity={0.8}
  style={{
    height: 48,
    borderRadius: 12,
    backgroundColor: theme.accent,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 8,
  }}
>
  <PlusIcon width={16} height={16} color="#17212B" />

  <Text style={{ color: '#17212B', fontWeight: '700' }}>
    Новый приём
  </Text>
</TouchableOpacity>
    </View>
  );
};