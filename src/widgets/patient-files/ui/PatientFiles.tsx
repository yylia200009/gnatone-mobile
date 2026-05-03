import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import type { PatientFile, PatientFileGroup } from '../../../entities/patient-file';
import type { AppTheme } from '../../../shared/config/theme';
import { FilesGroup } from './FilesGroup';

type PatientFilesProps = {
  groups: PatientFileGroup[];
  theme: AppTheme;
  onFilePress: (file: PatientFile) => void;
};

export const PatientFiles = ({
  groups,
  theme,
  onFilePress,
}: PatientFilesProps) => {
  return (
    <View style={{ flex: 1 }}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 24 }}
      >
        {groups.map((group) => (
          <FilesGroup
            key={group.id}
            group={group}
            theme={theme}
            onFilePress={onFilePress}
          />
        ))}

        <TouchableOpacity
          activeOpacity={0.75}
          style={{
            height: 76,
            borderRadius: 16,
            borderWidth: 1,
            borderColor: theme.border,
            borderStyle: 'dashed',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Text style={{ color: theme.text, fontWeight: '700' }}>
            ☁ Добавить файлы
          </Text>

          <Text style={{ color: theme.mutedText, fontSize: 12, marginTop: 6 }}>
            Перетащите файлы или нажмите для выбора
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};